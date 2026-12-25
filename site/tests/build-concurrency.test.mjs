import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { promisify } from 'node:util';
import { SITE_ROOT } from '../scripts/check-site.mjs';

const execFileAsync = promisify(execFile);

test('concurrent site builds leave generated inputs alone and fail if they drift', async t => {
  const root = fs.mkdtempSync(path.join(fs.realpathSync(tmpdir()), 'hikoo-site-build-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const source = path.join(root, 'site');
  fs.cpSync(SITE_ROOT, source, { recursive: true });
  const build = name => execFileAsync(process.execPath, [
    path.join(source, 'scripts', 'build.mjs'), '--out', path.join(root, name), '--base', '/',
  ]);

  const docsIndex = path.join(source, 'docs', 'index.html');
  const generatedFiles = [docsIndex, path.join(source, 'posts', 'index.html')];
  const modifiedTimes = () => generatedFiles.map(file => fs.statSync(file, { bigint: true }).mtimeNs);
  for (const file of generatedFiles) fs.utimesSync(file, 0, 0);
  const before = modifiedTimes();
  const builds = await Promise.allSettled([build('dist-one'), build('dist-two')]);
  for (const result of builds) if (result.status === 'rejected') throw result.reason;
  assert.ok(fs.existsSync(path.join(root, 'dist-one', 'docs', 'index.html')));
  assert.ok(fs.existsSync(path.join(root, 'dist-two', 'posts', 'index.html')));
  assert.deepEqual(modifiedTimes(), before, 'building the site must preserve generated inputs');

  fs.appendFileSync(docsIndex, '\n<!-- drift -->\n');
  await assert.rejects(build('dist-drift'), /Out-of-date generated file: docs\/index\.html/);
  assert.match(fs.readFileSync(docsIndex, 'utf8'), /<!-- drift -->/);
  assert.equal(fs.existsSync(path.join(root, 'dist-drift')), false);
});
