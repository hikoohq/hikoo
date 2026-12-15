import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { test } from "node:test";
import { buildGitAuthEnv, PINNED_REPOS, validatePinsDoc } from "./checkout-pinned-repos.mjs";

const cli = fileURLToPath(new URL("./checkout-pinned-repos.mjs", import.meta.url));
const gitEnv = {
  ...process.env,
  GIT_AUTHOR_NAME: "Release fixture", GIT_AUTHOR_EMAIL: "fixture@example.com",
  GIT_COMMITTER_NAME: "Release fixture", GIT_COMMITTER_EMAIL: "fixture@example.com",
};
const git = (args, env = gitEnv) => execFileSync("git", args, { env, encoding: "utf8" }).trim();

test("pins must match the eight source repositories and use literal lowercase SHAs", () => {
  const doc = { schemaVersion: 1, repos: Object.fromEntries(PINNED_REPOS.map((repo) => [repo, "a".repeat(40)])) };
  assert.deepEqual(validatePinsDoc(doc), doc.repos);
  assert.throws(() => validatePinsDoc({ ...doc, schemaVersion: 2 }), /schemaVersion/);
  assert.throws(() => validatePinsDoc({ ...doc, repos: [] }), /repos object/);
  const { "market-of-ai": market, ...missing } = doc.repos;
  assert.throws(() => validatePinsDoc({ ...doc, repos: missing }), /market-of-ai/);
  assert.throws(() => validatePinsDoc({ ...doc, repos: { ...doc.repos, extra: market } }), /extra/);
  for (const invalid of [market.toUpperCase(), `${market}\n`, market.slice(1), [market]]) {
    assert.throws(() => validatePinsDoc({ ...doc, repos: { ...missing, "market-of-ai": invalid } }), /market-of-ai/);
  }
});

function makeRemoteFixture(t) {
  const root = mkdtempSync(join(tmpdir(), "hikoo-pinned-git-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const source = join(root, "source");
  const remoteRoot = join(root, "remotes");
  mkdirSync(remoteRoot);
  git(["init", "-q", "-b", "main", source]);
  git(["-C", source, "commit", "--allow-empty", "-qm", "Pinned commit"]);
  const base = git(["-C", source, "rev-parse", "HEAD"]);
  git(["-C", source, "commit", "--allow-empty", "-qm", "Remote head"]);
  const head = git(["-C", source, "rev-parse", "HEAD"]);
  for (const repo of PINNED_REPOS) git(["clone", "-q", "--bare", source, join(remoteRoot, `${repo}.git`)]);
  const pins = Object.fromEntries(PINNED_REPOS.map((repo) => [repo, repo === "market-of-ai" ? head : base]));
  const pinsFile = join(root, "release-pins.json");
  writeFileSync(pinsFile, JSON.stringify({ schemaVersion: 1, repos: pins }));
  const config = join(root, "gitconfig");
  const rewrite = pathToFileURL(remoteRoot + "/").href;
  git(["config", "--file", config, `url.${rewrite}.insteadOf`, "https://github.com/fixture/"]);
  const env = { ...gitEnv, GIT_CONFIG_GLOBAL: config, GIT_CONFIG_NOSYSTEM: "1", GITHUB_ACTIONS: "false", HIKOO_ORG_READ_TOKEN: "" };
  const run = (args, extraEnv = {}) => spawnSync(process.execPath, [cli, "--org", "fixture", "--pins", pinsFile, ...args], {
    cwd: root, env: { ...env, ...extraEnv }, encoding: "utf8",
  });
  return { root, pins, remoteRoot, run, pinsFile, env };
}

test("anonymous probe and checkout fetch the pinned commits into shallow repositories", (t) => {
  const { root, pins, run, env } = makeRemoteFixture(t);
  const probe = run(["--mode", "probe"]);
  assert.equal(probe.status, 0, probe.stderr);
  const out = join(root, "checked out");
  const checkout = run(["--mode", "checkout", "--dest", out]);
  assert.equal(checkout.status, 0, checkout.stderr);
  for (const [repo, sha] of Object.entries(pins)) {
    const dir = join(out, repo);
    assert.equal(git(["-C", dir, "rev-parse", "HEAD"], env), sha);
    assert.equal(git(["-C", dir, "rev-parse", "--is-shallow-repository"], env), "true");
  }
});

test("probe names all unavailable repositories and checkout never persists its credential", (t) => {
  const { root, pins, remoteRoot, run, pinsFile, env } = makeRemoteFixture(t);
  for (const repo of ["market-of-ai", "echoes-of-ai"]) rmSync(join(remoteRoot, `${repo}.git`), { recursive: true });
  const blocked = run(["--mode", "probe"]);
  assert.equal(blocked.status, 1);
  assert.match(blocked.stderr, /fixture\/market-of-ai/);
  assert.match(blocked.stderr, /fixture\/echoes-of-ai/);
  assert.match(blocked.stderr, /HIKOO_ORG_READ_TOKEN/);

  const out = join(root, "vortex only");
  const token = "fixture-read-token";
  const encoded = Buffer.from(`x-access-token:${token}`).toString("base64");
  const checkout = run(["--mode", "checkout", "--only", "vortex-of-ai", "--dest", out], {
    HIKOO_ORG_READ_TOKEN: token, GITHUB_ACTIONS: "true",
  });
  assert.equal(checkout.status, 0, checkout.stderr);
  assert.equal(git(["-C", out, "rev-parse", "HEAD"], env), pins["vortex-of-ai"]);
  assert.match(checkout.stdout, new RegExp(`^::add-mask::${encoded}`, "m"));
  const config = readFileSync(join(out, ".git", "config"), "utf8");
  assert.equal(git(["-C", out, "config", "--local", "--get", "remote.origin.url"], env), "https://github.com/fixture/vortex-of-ai.git");
  for (const candidate of [token, encoded, "extraheader"]) assert.ok(!config.includes(candidate));

  writeFileSync(pinsFile, JSON.stringify({ schemaVersion: 1, repos: { ...pins, "vortex-of-ai": "f".repeat(40) } }));
  const badPin = run(["--mode", "checkout", "--only", "vortex-of-ai", "--dest", join(root, "bad pin")], { HIKOO_ORG_READ_TOKEN: token });
  assert.equal(badPin.status, 1);
  assert.match(badPin.stderr, /fixture\/vortex-of-ai/);
  for (const candidate of [token, encoded]) assert.ok(!(badPin.stdout + badPin.stderr).includes(candidate));
});

test("authentication is passed via GIT_CONFIG_* env vars and never exposed in git argv", (t) => {
  const token = "secret-org-token-123";
  const { env: authEnv, encoded } = buildGitAuthEnv({
    PATH: process.env.PATH,
    HIKOO_ORG_READ_TOKEN: token,
    GIT_ASKPASS: "/bin/true",
    GIT_CONFIG_COUNT: "9",
    GIT_CONFIG_KEY_0: "stale.key",
    GIT_CONFIG_VALUE_0: "stale-value",
  }, token);
  assert.equal(authEnv.HIKOO_ORG_READ_TOKEN, undefined);
  assert.equal(authEnv.GIT_ASKPASS, undefined);
  assert.equal(authEnv.GIT_CONFIG_COUNT, "4");
  assert.equal(authEnv.GIT_CONFIG_KEY_0, "credential.helper");
  assert.equal(authEnv.GIT_CONFIG_VALUE_0, "");
  assert.equal(authEnv.GIT_CONFIG_KEY_1, "core.askPass");
  assert.equal(authEnv.GIT_CONFIG_VALUE_1, "");
  assert.equal(authEnv.GIT_CONFIG_KEY_2, "http.https://github.com/.extraheader");
  assert.equal(authEnv.GIT_CONFIG_VALUE_2, "");
  assert.equal(authEnv.GIT_CONFIG_KEY_3, "http.https://github.com/.extraheader");
  assert.equal(authEnv.GIT_CONFIG_VALUE_3, `AUTHORIZATION: basic ${encoded}`);

  if (process.platform === "win32") return;
  const { root, pins, run, env } = makeRemoteFixture(t);
  const realGit = execFileSync("/usr/bin/which", ["git"], { env, encoding: "utf8" }).trim();
  const shimDir = join(root, "bin");
  const logFile = join(root, "git-argv.log");
  mkdirSync(shimDir);
  const shimPath = join(shimDir, "git");
  writeFileSync(shimPath, [
    "#!/bin/sh",
    'has_auth=no',
    'case "${GIT_CONFIG_VALUE_3:-}" in "AUTHORIZATION: basic "*) has_auth=yes ;; esac',
    `printf 'ARGV:%s|COUNT:%s|KEY3:%s|HAS_AUTH:%s\\n' "$*" "\${GIT_CONFIG_COUNT:-}" "\${GIT_CONFIG_KEY_3:-}" "$has_auth" >> "${logFile}"`,
    `exec "${realGit}" "$@"`,
  ].join("\n") + "\n");
  chmodSync(shimPath, 0o755);

  const out = join(root, "env-auth-checkout");
  const res = run(["--mode", "checkout", "--only", "vortex-of-ai", "--dest", out], {
    HIKOO_ORG_READ_TOKEN: token,
    PATH: `${shimDir}${delimiter}${env.PATH ?? ""}`,
  });
  assert.equal(res.status, 0, res.stderr);
  assert.equal(git(["-C", out, "rev-parse", "HEAD"], env), pins["vortex-of-ai"]);
  const logged = readFileSync(logFile, "utf8");
  const argvLines = logged.trim().split("\n").map((line) => line.split("|")[0]);
  for (const leaked of [token, encoded, "extraheader", "AUTHORIZATION"]) {
    assert.ok(!argvLines.some((line) => line.includes(leaked)), `git argv must not contain ${leaked}`);
  }
  assert.match(logged, /ARGV:fetch .*\|COUNT:4\|KEY3:http\.https:\/\/github\.com\/\.extraheader\|HAS_AUTH:yes/);
  assert.match(logged, /ARGV:init .*\|COUNT:\|KEY3:\|HAS_AUTH:no/);
});
