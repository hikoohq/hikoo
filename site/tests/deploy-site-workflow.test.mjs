import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const workflow = readFileSync(new URL("../../.github/workflows/deploy-site.yml", import.meta.url), "utf8")
  .replaceAll("\r\n", "\n");

function job(name) {
  const heading = `\n  ${name}:\n`;
  const start = workflow.indexOf(heading);
  assert.notEqual(start, -1, `missing ${name} job`);
  return workflow.slice(start + heading.length).split(/\n  [\w-]+:\n/, 1)[0];
}

test("W1-7b the site build checks out the commit that triggered the workflow", () => {
  assert.match(job("build"), /^        uses: actions\/checkout@[^\n]+\n        with:\n          ref: \$\{\{ github\.sha \}\}$/m);
});

test("W1-7b the site build receives the configured base with a root default", () => {
  const build = job("build");
  assert.match(build, /^          SITE_BASE_PATH: \$\{\{ vars\.SITE_BASE_PATH \|\| '\/' \}\}$/m);
  assert.match(build, /^        run: node site\/scripts\/build\.mjs --out dist\/site --base "\$\{SITE_BASE_PATH\}"$/m);
});

test("W1-7b the private dispatch sends the built commit as its input ref", () => {
  const dispatch = job("dispatch-deploy");
  assert.match(dispatch, /^    needs: build$/m);
  assert.match(dispatch, /^          SOURCE_SHA: \$\{\{ github\.sha \}\}$/m);
  assert.match(dispatch, /PAYLOAD="\$\(jq -nc --arg sha "\$\{SOURCE_SHA\}" '\{ref:"main",inputs:\{ref:\$sha\}\}'\)"/);
  assert.match(dispatch, /-d "\$\{PAYLOAD\}"/);
});
