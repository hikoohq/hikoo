#!/usr/bin/env node
/**
 * Hikoo Static Site Builder (Zero external dependencies)
 * Validates site integrity via check-site.mjs, then stages only public static assets
 * into the target output directory (excluding scripts/ and tests/).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PUBLIC_ENTRIES, SITE_ROOT, runSiteChecks } from './check-site.mjs';
import { renderContent } from './render-content.mjs';

function parseOutArg(argv) {
  const idx = argv.indexOf('--out');
  if (idx !== -1 && argv[idx + 1]) {
    return path.resolve(process.cwd(), argv[idx + 1]);
  }
  return path.resolve(SITE_ROOT, '..', '.tmp-site-dist');
}

function copyEntry(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
      if (entry.name === '.DS_Store') continue;
      copyEntry(path.join(src, entry.name), path.join(dest, entry.name));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

export function buildSite(outDir) {
  renderContent({ siteRoot: SITE_ROOT });
  const check = runSiteChecks(SITE_ROOT);
  if (!check.ok) {
    const detail = check.errors.map((e) => `  - ${e}`).join('\n');
    throw new Error(`Site check failed:\n${detail}`);
  }

  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  for (const entry of PUBLIC_ENTRIES) {
    const src = path.join(SITE_ROOT, entry);
    if (fs.existsSync(src)) {
      copyEntry(src, path.join(outDir, entry));
    }
  }

  return check.stats;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const outDir = parseOutArg(process.argv.slice(2));
  const stats = buildSite(outDir);
  const kb = (stats.totalBytes / 1024).toFixed(1);
  console.log(`[build-site] Staged ${stats.fileCount} public files (${kb} KiB) -> ${outDir}`);
}
