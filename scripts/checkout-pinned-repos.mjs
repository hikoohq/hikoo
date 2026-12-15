import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

// This bootstrap runs before vortex-of-ai has been fetched.
export const PINNED_REPOS = Object.freeze([
  "vortex-of-ai", "as-ai-has-written", "gate-of-ai", "hand-of-ai",
  "path-of-ai", "library-of-ai", "echoes-of-ai", "market-of-ai",
]);

export function validatePinsDoc(doc) {
  if (doc?.schemaVersion !== 1) throw new Error("release-pins.json requires schemaVersion 1.");
  const repos = doc.repos;
  if (!repos || Object.getPrototypeOf(repos) !== Object.prototype) throw new Error("release-pins.json requires a repos object.");
  for (const repo of Object.keys(repos)) {
    if (!PINNED_REPOS.includes(repo)) throw new Error(`Unexpected repository pin: ${repo}`);
  }
  for (const repo of PINNED_REPOS) {
    const sha = repos[repo];
    if (!Object.hasOwn(repos, repo) || typeof sha !== "string" || !/^[0-9a-f]{40}$/.test(sha)) {
      throw new Error(`Invalid or missing commit pin for ${repo}.`);
    }
  }
  return repos;
}

function stripGitAuthEnv(baseEnv) {
  const env = { ...baseEnv, GIT_TERMINAL_PROMPT: "0" };
  delete env.HIKOO_ORG_READ_TOKEN;
  delete env.GIT_ASKPASS;
  delete env.GIT_CONFIG_PARAMETERS;
  delete env.GIT_CONFIG_COUNT;
  for (const key of Object.keys(env)) {
    if (/^GIT_CONFIG_(?:KEY|VALUE)_\d+$/.test(key)) delete env[key];
  }
  return env;
}

export function buildGitAuthEnv(baseEnv, token) {
  const env = stripGitAuthEnv(baseEnv);
  const entries = [
    ["credential.helper", ""],
    ["core.askPass", ""],
    ["http.https://github.com/.extraheader", ""],
  ];
  let encoded;
  if (token) {
    encoded = Buffer.from(`x-access-token:${token}`).toString("base64");
    entries.push(["http.https://github.com/.extraheader", `AUTHORIZATION: basic ${encoded}`]);
  }
  env.GIT_CONFIG_COUNT = String(entries.length);
  entries.forEach(([key, value], index) => {
    env[`GIT_CONFIG_KEY_${index}`] = key;
    env[`GIT_CONFIG_VALUE_${index}`] = value;
  });
  return { env, encoded };
}

function git(args, { cwd, env, operation }) {
  try {
    return execFileSync("git", args, {
      cwd, env, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"],
    }).trim();
  } catch (error) {
    throw new Error(`${operation} failed (git ${error.status ?? error.code ?? "error"}).`);
  }
}

function main() {
  const { values } = parseArgs({ options: {
    pins: { type: "string", default: "release-pins.json" },
    mode: { type: "string" },
    org: { type: "string", default: process.env.HIKOO_GITHUB_ORG || "hikoohq" },
    dest: { type: "string" },
    only: { type: "string" },
  } });
  if (!["probe", "checkout"].includes(values.mode)) throw new Error("Pass --mode probe or --mode checkout.");
  if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(values.org)) throw new Error("Invalid HIKOO_GITHUB_ORG.");
  const pins = validatePinsDoc(JSON.parse(readFileSync(values.pins, "utf8")));
  const token = process.env.HIKOO_ORG_READ_TOKEN?.trim();
  const localEnv = stripGitAuthEnv(process.env);
  const { env: authEnv, encoded } = buildGitAuthEnv(process.env, token);
  if (encoded && authEnv.GITHUB_ACTIONS === "true") console.log(`::add-mask::${encoded}`);

  const fullName = (repo) => `${values.org}/${repo}`;
  const url = (repo) => `https://github.com/${fullName(repo)}.git`;
  if (values.mode === "probe") {
    const unreachable = [];
    for (const repo of PINNED_REPOS) {
      try {
        git(["ls-remote", "--exit-code", url(repo), "HEAD"], { env: authEnv, operation: `Probe ${fullName(repo)}` });
      } catch {
        unreachable.push(fullName(repo));
      }
    }
    if (unreachable.length) {
      throw new Error(`Cannot access pinned repositories: ${unreachable.join(", ")}. For private repositories, configure HIKOO_ORG_READ_TOKEN with read access.`);
    }
    console.log("All pinned repositories are reachable.");
    return;
  }

  if (values.only && !Object.hasOwn(pins, values.only)) throw new Error("--only must name a pinned repository.");
  const dest = resolve(values.dest ?? values.only ?? ".");
  for (const repo of values.only ? [values.only] : PINNED_REPOS) {
    const cwd = values.only ? dest : join(dest, repo);
    mkdirSync(dirname(cwd), { recursive: true });
    mkdirSync(cwd);
    const local = { cwd, env: localEnv, operation: `Checkout ${fullName(repo)}` };
    try {
      git(["init", "--quiet", "--object-format=sha1"], local);
      git(["remote", "add", "origin", url(repo)], local);
      git(["fetch", "--quiet", "--no-tags", "--depth=1", "origin", pins[repo]], { ...local, env: authEnv });
      git(["checkout", "--quiet", "--detach", "FETCH_HEAD"], local);
      const actual = git(["rev-parse", "HEAD"], local);
      if (actual !== pins[repo]) throw new Error(`Commit pin mismatch for ${fullName(repo)}: expected ${pins[repo]}, got ${actual}.`);
      console.log(`Checked out ${fullName(repo)} at ${actual}.`);
    } catch (error) {
      rmSync(cwd, { recursive: true, force: true });
      throw error;
    }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { main(); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
