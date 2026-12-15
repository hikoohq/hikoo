#!/usr/bin/env node
/**
 * Hikoo Static Site Integrity & Craft Audit (Zero external dependencies)
 * Checks:
 *  1. Frozen releases-latest.json contract (schemaVersion 1 + all 6 required app keys)
 *  2. Zero legacy/forbidden terms across all site files
 *  3. CSS rules: zero `transition: all`, zero raw hex colors in main.css
 *  4. WCAG AA contrast (>= 4.5:1) for Light & Dark theme token pairs in tokens.css
 *  5. Public static asset budget <= 4 MiB
 *  6. Relative HTML asset/route links exist + i18n key parity (zh & en)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { COPY } from '../assets/scripts/i18n.js';
import { APP_CATALOG, normalizeReleaseManifest } from '../assets/scripts/release-core.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const SITE_ROOT = path.resolve(__dirname, '..');
export const MAX_STATIC_BYTES = 4 * 1024 * 1024; // 4 MiB hard cap

export const PUBLIC_ENTRIES = [
  '.nojekyll',
  'index.html',
  '404.html',
  'releases-latest.json',
  'download',
  'assets',
];

const FORBIDDEN_PATTERNS = [
  { label: 'legacy-brand-1', re: new RegExp(String.fromCharCode(115, 104, 105, 107, 111), 'i') },
  { label: 'legacy-brand-2', re: new RegExp(String.fromCharCode(97, 115, 97, 105, 119, 114, 105, 116, 101), 'i') },
  { label: 'legacy-repo', re: new RegExp(String.fromCharCode(104, 105, 107, 111, 111, 45, 114, 101, 108, 101, 97, 115, 101, 115), 'i') },
  { label: 'legacy-nav-1', re: new RegExp(String.fromCharCode(0x53f2, 0x5b98)) },
  { label: 'legacy-nav-2', re: new RegExp(String.fromCharCode(0x667a, 0x5e93)) },
];

function walkFiles(dirPath, out = []) {
  if (!fs.existsSync(dirPath)) return out;
  const stat = fs.statSync(dirPath);
  if (stat.isFile()) {
    out.push(dirPath);
    return out;
  }
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    if (entry.name === '.DS_Store') continue;
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, out);
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out;
}

export function collectPublicFiles(siteRoot = SITE_ROOT) {
  const files = [];
  for (const entry of PUBLIC_ENTRIES) {
    walkFiles(path.join(siteRoot, entry), files);
  }
  return files;
}

function parseHexColor(hex) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean.slice(0, 6);
  const n = Number.parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function relativeLuminance([r, g, b]) {
  const toLinear = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function contrastRatio(hexA, hexB) {
  const lumA = relativeLuminance(parseHexColor(hexA));
  const lumB = relativeLuminance(parseHexColor(hexB));
  const bright = Math.max(lumA, lumB);
  const dark = Math.min(lumA, lumB);
  return (bright + 0.05) / (dark + 0.05);
}

function extractCssVars(cssBlock) {
  const vars = {};
  for (const match of cssBlock.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
    vars[match[1]] = match[2].trim();
  }
  return vars;
}

export function runSiteChecks(siteRoot = SITE_ROOT) {
  const errors = [];

  // 1. Contract validation on releases-latest.json
  const manifestPath = path.join(siteRoot, 'releases-latest.json');
  if (!fs.existsSync(manifestPath)) {
    errors.push('Missing site/releases-latest.json');
  } else {
    try {
      const raw = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      if (raw.schemaVersion !== 1) {
        errors.push(`releases-latest.json schemaVersion must be 1, got ${raw.schemaVersion}`);
      }
      if (!raw.apps || typeof raw.apps !== 'object') {
        errors.push('releases-latest.json missing apps object');
      } else {
        for (const app of APP_CATALOG) {
          if (!Object.prototype.hasOwnProperty.call(raw.apps, app.id)) {
            errors.push(`releases-latest.json missing required app key: ${app.id}`);
          } else if (!Array.isArray(raw.apps[app.id].artifacts)) {
            errors.push(`releases-latest.json app ${app.id} artifacts must be an array`);
          }
        }
      }
      normalizeReleaseManifest(raw);
    } catch (err) {
      errors.push(`Invalid JSON in releases-latest.json: ${err.message}`);
    }
  }

  // 2. Public static size budget & forbidden terms scan
  const publicFiles = collectPublicFiles(siteRoot);
  let totalBytes = 0;
  const textExts = new Set(['.html', '.css', '.js', '.mjs', '.json', '.svg', '.txt']);

  for (const file of publicFiles) {
    const stat = fs.statSync(file);
    totalBytes += stat.size;
    const rel = path.relative(siteRoot, file);
    if (textExts.has(path.extname(file).toLowerCase())) {
      const text = fs.readFileSync(file, 'utf8');
      for (const pat of FORBIDDEN_PATTERNS) {
        if (pat.re.test(text)) {
          errors.push(`Forbidden term (${pat.label}) found in ${rel}`);
        }
      }
    }
  }

  if (totalBytes > MAX_STATIC_BYTES) {
    errors.push(`Static assets exceed 4 MiB budget: ${totalBytes} bytes > ${MAX_STATIC_BYTES} bytes`);
  }

  // 3. CSS discipline checks
  const mainCssPath = path.join(siteRoot, 'assets/styles/main.css');
  const tokensCssPath = path.join(siteRoot, 'assets/styles/tokens.css');
  const mainCss = fs.readFileSync(mainCssPath, 'utf8');
  const tokensCss = fs.readFileSync(tokensCssPath, 'utf8');

  const mainCssNoComments = mainCss.replace(/\/\*[\s\S]*?\*\//g, '');
  const tokensCssNoComments = tokensCss.replace(/\/\*[\s\S]*?\*\//g, '');

  if (/transition(?:-property)?\s*:[^;]*\ball\b/i.test(mainCssNoComments)) {
    errors.push('Forbidden `transition: all` found in assets/styles/main.css');
  }
  if (/transition(?:-property)?\s*:[^;]*\ball\b/i.test(tokensCssNoComments)) {
    errors.push('Forbidden `transition: all` found in assets/styles/tokens.css');
  }

  const hexMatch = mainCssNoComments.match(/#[0-9a-fA-F]{3,8}\b/);
  if (hexMatch) {
    errors.push(`Hardcoded hex color ${hexMatch[0]} found in main.css (must live in tokens.css)`);
  }

  // 4. WCAG AA contrast checks (>= 4.5:1)
  const rootBlockMatch = tokensCss.match(/:root\s*\{([\s\S]*?)\}/);
  const darkBlockMatch = tokensCss.match(/\[data-theme="dark"\]\s*\{([\s\S]*?)\}/);
  if (!rootBlockMatch || !darkBlockMatch) {
    errors.push('Could not parse :root and [data-theme="dark"] blocks in tokens.css');
  } else {
    const lightVars = extractCssVars(rootBlockMatch[1]);
    const darkVars = extractCssVars(darkBlockMatch[1]);
    const pairs = [
      ['--ink-primary', '--bg-canvas'],
      ['--ink-primary', '--bg-surface'],
      ['--ink-secondary', '--bg-canvas'],
      ['--ink-secondary', '--bg-surface'],
      ['--ink-muted', '--bg-canvas'],
      ['--ink-muted', '--bg-surface'],
      ['--accent', '--bg-canvas'],
      ['--accent', '--bg-surface'],
      ['--accent-on', '--accent'],
      ['--accent-alt', '--bg-canvas'],
      ['--accent-alt', '--bg-surface'],
    ];

    for (const [themeName, vars] of [['light', lightVars], ['dark', darkVars]]) {
      for (const [fg, bg] of pairs) {
        const fgVal = vars[fg];
        const bgVal = vars[bg];
        if (!fgVal?.startsWith('#') || !bgVal?.startsWith('#')) {
          errors.push(`Missing hex token for contrast check (${themeName}: ${fg} / ${bg})`);
          continue;
        }
        const ratio = contrastRatio(fgVal, bgVal);
        if (ratio < 4.5) {
          errors.push(`WCAG AA contrast fail (${themeName}): ${fg} (${fgVal}) on ${bg} (${bgVal}) = ${ratio.toFixed(2)} < 4.5`);
        }
      }
    }
  }

  // 5. HTML relative links & i18n key parity
  const htmlPages = [
    path.join(siteRoot, 'index.html'),
    path.join(siteRoot, 'download/index.html'),
    path.join(siteRoot, '404.html'),
  ];

  const zhKeys = new Set(Object.keys(COPY.zh));
  const enKeys = new Set(Object.keys(COPY.en));
  for (const key of zhKeys) {
    if (!enKeys.has(key)) errors.push(`i18n key missing in en: ${key}`);
  }
  for (const key of enKeys) {
    if (!zhKeys.has(key)) errors.push(`i18n key missing in zh: ${key}`);
  }

  for (const pageFile of htmlPages) {
    const relPage = path.relative(siteRoot, pageFile);
    const html = fs.readFileSync(pageFile, 'utf8');
    const pageDir = path.dirname(pageFile);

    // Check data-i18n keys
    for (const match of html.matchAll(/data-i18n(?:-aria)?="([^"]+)"/g)) {
      const key = match[1];
      if (!zhKeys.has(key)) errors.push(`Missing zh i18n key "${key}" referenced in ${relPage}`);
      if (!enKeys.has(key)) errors.push(`Missing en i18n key "${key}" referenced in ${relPage}`);
    }

    // Check relative href / src paths
    for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const rawTarget = match[1];
      if (/^(https?:|mailto:|#)/i.test(rawTarget)) continue;
      const cleanTarget = rawTarget.split('#')[0].split('?')[0];
      if (!cleanTarget) continue;
      const resolved = path.resolve(pageDir, cleanTarget);
      const exists = fs.existsSync(resolved)
        || (cleanTarget.endsWith('/') && fs.existsSync(path.join(resolved, 'index.html')))
        || fs.existsSync(path.join(resolved, 'index.html'));
      if (!exists) {
        errors.push(`Broken local link "${rawTarget}" in ${relPage}`);
      }
    }

    // Check inline hex colors in HTML
    const htmlNoSvgHead = html;
    if (/#[0-9a-fA-F]{3,8}\b/.test(htmlNoSvgHead.replace(/href="#[^"]*"/g, ''))) {
      errors.push(`Hardcoded hex color found in ${relPage}`);
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    stats: {
      fileCount: publicFiles.length,
      totalBytes,
      maxBytes: MAX_STATIC_BYTES,
    },
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = runSiteChecks();
  const kb = (result.stats.totalBytes / 1024).toFixed(1);
  if (!result.ok) {
    console.error(`[check-site] FAILED (${result.errors.length} issue(s)):`);
    for (const err of result.errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }
  console.log(`[check-site] OK — ${result.stats.fileCount} public files, ${kb} KiB (budget: 4096 KiB).`);
}
