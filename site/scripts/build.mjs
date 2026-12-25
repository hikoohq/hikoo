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

const BASE_TAG_RE = /<base\s+href="\/"\s*\/?>/i;
const BASE_INIT_SCRIPT_RE = /\n?[ \t]*<script\s+src="\.\/assets\/scripts\/base-init\.js"\s*><\/script>/i;
const FORBIDDEN_BASE_CHARS_RE = /[\s:?#"'<>\\\x00-\x1f\x7f]/;

/**
 * Normalizes a deployment base path for static 404 `<base href="...">` injection.
 * Accepts "/" (default), "hikoo", "/hikoo", "/hikoo/", or nested "/a/b/" and rejects
 * protocol-relative URLs ("//..."), schemes (":"), query/hash, traversal segments, and HTML-unsafe chars.
 */
export function normalizeBasePath(raw) {
  if (raw === undefined || raw === null) return '/';
  if (typeof raw !== 'string') {
    throw new Error(`Invalid site base path: expected string, got ${typeof raw}`);
  }
  const trimmed = raw.trim();
  if (!trimmed || trimmed === '/') return '/';
  if (trimmed.includes('//')) {
    throw new Error(`Invalid site base path "${raw}": empty or protocol-relative segments are not allowed.`);
  }
  if (FORBIDDEN_BASE_CHARS_RE.test(trimmed)) {
    throw new Error(`Invalid site base path "${raw}": contains disallowed characters.`);
  }
  const segments = trimmed.replace(/^\/+|\/+$/g, '').split('/');
  if (segments.length === 0 || segments.some((seg) => !seg || seg === '.' || seg === '..')) {
    throw new Error(`Invalid site base path "${raw}": dot or empty segments are not allowed.`);
  }
  return `/${segments.join('/')}/`;
}

function parseBuildArgs(argv) {
  let outDir = path.resolve(SITE_ROOT, '..', '.tmp-site-dist');
  let base = process.env.HIKOO_SITE_BASE;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--out') {
      const value = argv[i + 1];
      if (!value || value.startsWith('--')) {
        throw new Error('Missing value for --out');
      }
      outDir = path.resolve(process.cwd(), value);
      i += 1;
    } else if (arg.startsWith('--out=')) {
      const value = arg.slice('--out='.length);
      if (!value) throw new Error('Missing value for --out');
      outDir = path.resolve(process.cwd(), value);
    } else if (arg === '--base') {
      const value = argv[i + 1];
      if (!value || value.startsWith('--')) {
        throw new Error('Missing value for --base');
      }
      base = value;
      i += 1;
    } else if (arg.startsWith('--base=')) {
      base = arg.slice('--base='.length);
    }
  }
  return { outDir, base: normalizeBasePath(base) };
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

export function buildSite(outDir, options = {}) {
  const basePath = normalizeBasePath(options.base ?? process.env.HIKOO_SITE_BASE);
  const content = renderContent({ siteRoot: SITE_ROOT, checkOnly: true });
  if (!content.ok) {
    const detail = content.diffs.map((diff) => `  - ${diff}`).join('\n');
    throw new Error(`Generated content check failed:\n${detail}`);
  }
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

  const built404Path = path.join(outDir, '404.html');
  if (fs.existsSync(built404Path)) {
    const html = fs.readFileSync(built404Path, 'utf8');
    if (!BASE_TAG_RE.test(html)) {
      throw new Error('Built 404.html is missing expected <base href="/"> placeholder.');
    }
    let nextHtml = basePath !== '/' ? html.replace(BASE_TAG_RE, `<base href="${basePath}">`) : html;
    // Built 404.html carries an authoritative build-time <base>; strip the runtime github.io fallback script
    // so root "/" and multi-segment "/a/b/" builds are never rewritten to "/<first-seg>/" at runtime.
    nextHtml = nextHtml.replace(BASE_INIT_SCRIPT_RE, '');
    if (nextHtml !== html) {
      fs.writeFileSync(built404Path, nextHtml, 'utf8');
    }
  }

  return check.stats;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { outDir, base } = parseBuildArgs(process.argv.slice(2));
  const stats = buildSite(outDir, { base });
  const kb = (stats.totalBytes / 1024).toFixed(1);
  console.log(`[build-site] Staged ${stats.fileCount} public files (${kb} KiB, base=${base}) -> ${outDir}`);
}
