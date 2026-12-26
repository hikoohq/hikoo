import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const workflow = (await readFile(new URL("../.github/workflows/release.yml", import.meta.url), "utf8")).replace(/\r\n/g, "\n");
const releaseMaterials = /\b(?:HIKOO_RELEASE_(?:PRIVATE|PUBLIC)_KEY_PEM|APPLE_API_KEY(?:_P8|_ID)?|APPLE_API_ISSUER|MACOS_CERTIFICATE_(?:P12|PASSWORD)|MACOS_SIGN_IDENTITY|WIN_CSC_(?:LINK|KEY_PASSWORD)|release-key\.pem|AuthKey\.p8|cert\.p12)\b/i;
const signingInstall = /\b(?:(?:pnpm|npm|yarn|bun)\s+(?:install|ci|add|exec|dlx|run\s+build)|npx|pnpm\/action-setup|(?:choco|winget|brew|apt(?:-get)?)\s+install)\b/i;

function validateReleaseWorkflow(source) {
  // This repository uses top-level jobs and single-line needs declarations.
  const jobsStart = source.indexOf("\njobs:\n");
  assert.ok(jobsStart >= 0, "Missing release jobs");
  const header = source.slice(0, jobsStart);
  assert.doesNotMatch(header, /\bsecrets(?:[.\s]|\[)/, "Workflow-wide secrets would reach build");
  const body = source.slice(jobsStart + "\njobs:\n".length);
  const definitions = [...body.matchAll(/^  ([\w-]+):[ \t]*$/gm)];
  const jobs = new Map(definitions.map((job, i) => [job[1], body.slice(job.index, definitions[i + 1]?.index)]));

  const build = jobs.get("build") ?? "";
  assert.ok(!/^    environment:/m.test(build), "Build must not use a deployment environment");
  assert.ok(!releaseMaterials.test(build), "Build must not handle signing material");
  for (const step of build.split(/^      - /m)) {
    if (!/\bsecrets\b/.test(step)) continue;
    assert.match(step, /--mode checkout/, "Build read credentials may only be used for source checkout");
    assert.doesNotMatch(step.replace(/\bsecrets\.HIKOO_ORG_READ_TOKEN\b/g, ""), /\bsecrets\b/, "Build may only use the repository read credential");
  }

  assert.deepEqual([...jobs.keys()], ["preflight", "build", "sign", "publish"]);
  const sign = jobs.get("sign");
  assert.doesNotMatch(sign, signingInstall, "Sign must not install packages or build source");
  const downloadSteps = sign.split(/^      - /m).filter(step => /\b(?:curl(?:\.exe)?|Invoke-WebRequest)\b/i.test(step));
  assert.equal(downloadSteps.length, 1, "Only the Windows toolchain step may download tools in sign");
  const [tools] = downloadSteps;
  assert.match(tools, /^name: Locate the Windows installer toolchain\n/);
  assert.ok(!/\bsecrets\b/.test(tools), "The Windows toolchain step must not receive secrets");
  assert.match(tools, /\$expectedSha256 = '[a-f0-9]{64}'/, "Pin the NSIS archive SHA-256");
  const expand = tools.indexOf("Expand-Archive");
  const check = /\$actualSha256 = \(Get-FileHash -LiteralPath \$zip -Algorithm SHA256\)\.Hash\.ToLowerInvariant\(\)\s+if \(\$actualSha256 -cne \$expectedSha256\) \{\s+throw\b/.exec(tools);
  assert.ok(check && expand > check.index, "Check NSIS SHA-256 and reject mismatches before extraction");
  for (const [job, dependencies] of Object.entries({ preflight: [], build: ["preflight"], sign: ["preflight", "build"], publish: ["preflight", "sign"] })) {
    const block = jobs.get(job);
    const needs = /^    needs:[ \t]*(.+)$/m.exec(block)?.[1];
    const actual = needs ? needs.replace(/^\[|\]$/g, "").split(",").map(value => value.trim()) : [];
    assert.deepEqual(actual, dependencies, job + " dependencies");
    if (job !== "build") assert.match(block, /^    environment: release$/m, job + " uses the release environment");
  }
  assert.match(build, /assemble-release\.mjs --stage-unsigned/);
  assert.match(build, /\btar -cf unsigned-stage\.tar -C unsigned-stage unsigned-stage\.json plugins desktop/);
  assert.match(build, /retention-days: 1\b/);
  assert.match(sign, /\btar -xf _unsigned\/unsigned-stage\.tar -C unsigned-stage/);
  assert.match(sign, /sign-and-pack-release\.mjs/);
  assert.match(jobs.get("publish"), /publish-release\.mjs/);
}

test("release workflow separates build, signing and publication", () => {
  validateReleaseWorkflow(workflow);
});

test("release workflow gate catches signing material introduced into build", () => {
  const invalid = workflow.replace("  build:\n", "  build:\n    env:\n      WIN_CSC_LINK: " + "$" + "{{ secrets.WIN_CSC_LINK }}\n");
  assert.notEqual(invalid, workflow);
  assert.throws(() => validateReleaseWorkflow(invalid), /Build must not handle signing material/);
});

test("release workflow gate catches dependency installation introduced into sign", () => {
  const invalid = workflow.replace("      - name: Sign staged release\n",
    "      - run: pnpm install --frozen-lockfile\n      - name: Sign staged release\n");
  assert.notEqual(invalid, workflow);
  assert.throws(() => validateReleaseWorkflow(invalid), /Sign must not install packages or build source/);
});

test("release workflow gate catches an NSIS download without the pre-extraction hash check", () => {
  const invalid = workflow.replace(/^.*\$actualSha256 = .*Get-FileHash.*\n/m, "");
  assert.notEqual(invalid, workflow);
  assert.throws(() => validateReleaseWorkflow(invalid), /Check NSIS SHA-256/);
});

test("release workflow gate catches a secret added to the Windows toolchain step", () => {
  const invalid = workflow.replace("          WINDOWS_SIGNED: " + "$" + "{{ needs.preflight.outputs.windows_signed }}\n        run: |\n          $nsis",
    "          WINDOWS_SIGNED: " + "$" + "{{ needs.preflight.outputs.windows_signed }}\n          TOKEN: " + "$" + "{{ secrets.FIXTURE }}\n        run: |\n          $nsis");
  assert.notEqual(invalid, workflow);
  assert.throws(() => validateReleaseWorkflow(invalid), /The Windows toolchain step must not receive secrets/);
});

const githubNsisMirror = "https://github.com/tauri-apps/binary-releases/releases/download/nsis-3.11/nsis-3.11.zip";
const sourceForgeNsisMirror = "https://downloads.sourceforge.net/project/nsis/NSIS%203/3.11/nsis-3.11.zip";

function validateNsisMirrorFallback(source) {
  const jobsStart = source.indexOf("\njobs:\n");
  assert.ok(jobsStart >= 0, "Missing release jobs");
  const body = source.slice(jobsStart + "\njobs:\n".length);
  const definitions = [...body.matchAll(/^  ([\w-]+):[ \t]*$/gm)];
  const jobs = new Map(definitions.map((job, i) => [job[1], body.slice(job.index, definitions[i + 1]?.index)]));
  const tools = (jobs.get("sign") ?? "").split(/^      - /m).find(step => step.startsWith("name: Locate the Windows installer toolchain\n"));
  assert.ok(tools, "Missing Windows installer toolchain step");

  const expand = tools.indexOf("Expand-Archive");
  assert.ok(expand > 0, "Missing NSIS Expand-Archive step");

  const preExpand = tools.slice(0, expand);
  const githubIndex = preExpand.indexOf(githubNsisMirror);
  const sourceForgeIndex = preExpand.indexOf(sourceForgeNsisMirror);
  assert.ok(githubIndex >= 0 && sourceForgeIndex > githubIndex, "Prioritize GitHub mirror before SourceForge for NSIS download");

  const mirrorsMatch = /\$mirrors\s*=\s*@\(([\s\S]*?)\)/.exec(preExpand);
  assert.ok(mirrorsMatch, "Define NSIS mirror list before extraction");
  assert.ok(
    mirrorsMatch[1].indexOf(githubNsisMirror) >= 0 &&
    mirrorsMatch[1].indexOf(sourceForgeNsisMirror) > mirrorsMatch[1].indexOf(githubNsisMirror),
    "Order GitHub mirror before SourceForge in the NSIS mirror list",
  );

  const loopStart = preExpand.indexOf("foreach ($mirror in $mirrors)");
  const finalCheck = /\$actualSha256 = \(Get-FileHash -LiteralPath \$zip -Algorithm SHA256\)\.Hash\.ToLowerInvariant\(\)\s+if \(\$actualSha256 -cne \$expectedSha256\) \{\s+throw\b/.exec(preExpand);
  assert.ok(loopStart >= 0 && loopStart > mirrorsMatch.index && finalCheck && loopStart < finalCheck.index, "Verify mirrors in a loop before final SHA-256 gate and extraction");

  const betweenLoopAndFinal = preExpand.slice(loopStart, finalCheck.index);
  assert.match(betweenLoopAndFinal, /Invoke-WebRequest\s+-Uri\s+\$mirror\s+-OutFile\s+\$zip\b[\s\S]*?-ErrorAction\s+Stop/, "Download each NSIS mirror with terminating errors");
  assert.match(betweenLoopAndFinal, /Get-FileHash\s+-LiteralPath\s+\$zip\s+-Algorithm\s+SHA256[\s\S]*?-ceq\s+\$expectedSha256[\s\S]*?\bbreak\b[\s\S]*?Write-Warning\b/, "Verify SHA-256 per mirror and warn before falling back on mismatch");
  assert.match(betweenLoopAndFinal, /\bcatch\s*\{[\s\S]*?Write-Warning\b[\s\S]*?Remove-Item\s+-LiteralPath\s+\$zip\s+-Force/, "Catch NSIS mirror download failures with a warning and clean up residual archive");
  assert.match(betweenLoopAndFinal, /Test-Path\s+-LiteralPath\s+\$zip\s+-PathType\s+Leaf[\s\S]*?\bthrow\b/, "Require a verified NSIS archive to exist before extraction");
}

test("NSIS download prioritizes GitHub mirror and verifies SHA-256 with fallback before extraction", () => {
  validateReleaseWorkflow(workflow);
  validateNsisMirrorFallback(workflow);
});

test("NSIS mirror gate catches SourceForge-first ordering and missing in-loop hash fallback", () => {
  const reversedMirrors = workflow
    .replace(githubNsisMirror, "__TMP_MIRROR__")
    .replace(sourceForgeNsisMirror, githubNsisMirror)
    .replace("__TMP_MIRROR__", sourceForgeNsisMirror);
  assert.notEqual(reversedMirrors, workflow);
  assert.throws(() => validateNsisMirrorFallback(reversedMirrors), /Prioritize GitHub mirror before SourceForge/);

  const withoutLoopHash = workflow.replace(/^.*\$mirrorSha256 = .*Get-FileHash.*\n/m, "");
  assert.notEqual(withoutLoopHash, workflow);
  assert.throws(() => validateNsisMirrorFallback(withoutLoopHash), /Verify SHA-256 per mirror/);
});
