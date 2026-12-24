import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import * as buildMod from '../scripts/build.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BUILD_SCRIPT = path.resolve(__dirname, '..', 'scripts', 'build.mjs');

function makeTempOutDir(prefix) {
  const base = fs.realpathSync(os.tmpdir());
  return fs.mkdtempSync(path.join(base, prefix));
}

describe('#175 hikoo site subpath 404 base build', () => {
  it('normalizes valid base paths and rejects protocol-relative, scheme, query/hash, traversal, or HTML-unsafe inputs', () => {
    assert.equal(typeof buildMod.normalizeBasePath, 'function', 'build.mjs must export normalizeBasePath');
    assert.equal(buildMod.normalizeBasePath(undefined), '/');
    assert.equal(buildMod.normalizeBasePath(''), '/');
    assert.equal(buildMod.normalizeBasePath('/'), '/');
    assert.equal(buildMod.normalizeBasePath('hikoo'), '/hikoo/');
    assert.equal(buildMod.normalizeBasePath('/hikoo'), '/hikoo/');
    assert.equal(buildMod.normalizeBasePath('/hikoo/'), '/hikoo/');
    assert.equal(buildMod.normalizeBasePath('/docs/hikoo'), '/docs/hikoo/');

    for (const bad of [
      '//evil.com',
      '//evil.com/hikoo/',
      'https://evil.com/hikoo/',
      'javascript:alert(1)',
      '/hikoo?x=1',
      '/hikoo#frag',
      '/hikoo/"><script>',
      "/hikoo/'",
      '/hikoo\\sub',
      '/hikoo/../etc',
      '/./hikoo',
      '/hikoo bar/',
      '/hikoo//sub/',
    ]) {
      assert.throws(() => buildMod.normalizeBasePath(bad), `expected invalid base ${JSON.stringify(bad)} to throw`);
    }
  });

  it('keeps <base href="/"> on default build and rewrites dist/404.html <base> on --base or HIKOO_SITE_BASE without touching source 404.html', () => {
    const outDefault = makeTempOutDir('hikoo-site-root-');
    const outSubpath = makeTempOutDir('hikoo-site-subpath-');
    const outEnv = makeTempOutDir('hikoo-site-env-');
    const src404Path = path.resolve(__dirname, '..', '404.html');
    const src404Before = fs.readFileSync(src404Path, 'utf8');
    try {
      buildMod.buildSite(outDefault);
      const rootHtml = fs.readFileSync(path.join(outDefault, '404.html'), 'utf8');
      assert.match(rootHtml, /<base href="\/">/);

      execFileSync(process.execPath, [BUILD_SCRIPT, '--out', outSubpath, '--base', '/hikoo/'], {
        stdio: 'pipe',
      });
      const subpathHtml = fs.readFileSync(path.join(outSubpath, '404.html'), 'utf8');
      assert.match(subpathHtml, /<base href="\/hikoo\/">/);
      assert.doesNotMatch(subpathHtml, /<base href="\/">/);

      execFileSync(process.execPath, [BUILD_SCRIPT, '--out', outEnv], {
        stdio: 'pipe',
        env: { ...process.env, HIKOO_SITE_BASE: 'preview/hikoo' },
      });
      const envHtml = fs.readFileSync(path.join(outEnv, '404.html'), 'utf8');
      assert.match(envHtml, /<base href="\/preview\/hikoo\/">/);

      assert.throws(
        () =>
          execFileSync(process.execPath, [BUILD_SCRIPT, '--out', outSubpath, '--base', '//evil.com'], {
            stdio: 'pipe',
          }),
        'CLI must reject invalid --base',
      );

      // Source site/404.html must remain untouched for root-domain checks
      assert.equal(fs.readFileSync(src404Path, 'utf8'), src404Before);
      assert.match(src404Before, /<base href="\/">/);
    } finally {
      fs.rmSync(outDefault, { recursive: true, force: true });
      fs.rmSync(outSubpath, { recursive: true, force: true });
      fs.rmSync(outEnv, { recursive: true, force: true });
    }
  });
});
