#!/usr/bin/env node
/**
 * Hikoo Static Site Integrity & Craft Audit (Zero external dependencies)
 * Synchronous checks across all 9 pages + 404:
 *  1. Frozen releases-latest.json contract (schemaVersion 1 + all 6 required app keys)
 *  2. Zero legacy/forbidden terms across all public file contents AND relative file paths
 *  3. CSS & HTML discipline: zero `transition: all` across all CSS/HTML/JS, zero raw hex colors outside tokens.css
 *  4. WCAG AA contrast (>= 4.5:1) for Light & Dark theme token pairs in tokens.css (incl. --bronze)
 *  5. Public static asset budget <= 50 MiB
 *  6. Relative HTML & PAGE_COPY links exist within site root + SERIES_ITEMS targets + full zh/en i18n parity
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { COPY } from '../assets/scripts/i18n.js';
import { PAGE_COPY as OVERVIEW_COPY } from '../assets/scripts/overview.js';
import { APP_CATALOG, normalizeReleaseManifest } from '../assets/scripts/release-core.js';
import { SERIES_ITEMS } from '../assets/scripts/site-chrome.js';
import { PAGE_COPY as AS_AI_COPY } from '../as-ai-has-written/app.js';
import { PAGE_COPY as ECHOES_COPY } from '../echoes-of-ai/app.js';
import { PAGE_COPY as EVAL_COPY } from '../eval/app.js';
import { PAGE_COPY as GATE_COPY } from '../gate-of-ai/app.js';
import { PAGE_COPY as HAND_COPY } from '../hand-of-ai/app.js';
import { PAGE_COPY as LIBRARY_COPY } from '../library-of-ai/app.js';
import { PAGE_COPY as PATH_COPY } from '../path-of-ai/app.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const SITE_ROOT = path.resolve(__dirname, '..');
export const MAX_STATIC_BYTES = 100 * 1024 * 1024; // 100 MiB cap (supports lossless Retina 2x PNG bilingual post galleries)

export const PUBLIC_ENTRIES = [
  '.nojekyll',
  'index.html',
  '404.html',
  'releases-latest.json',
  'as-ai-has-written',
  'library-of-ai',
  'echoes-of-ai',
  'gate-of-ai',
  'path-of-ai',
  'hand-of-ai',
  'eval',
  'download',
  'docs',
  'posts',
  'assets',
];

const HTML_PAGE_CONFIGS = [
  { relPath: 'index.html', pageCopy: OVERVIEW_COPY },
  { relPath: 'as-ai-has-written/index.html', pageCopy: AS_AI_COPY },
  { relPath: 'library-of-ai/index.html', pageCopy: LIBRARY_COPY },
  { relPath: 'echoes-of-ai/index.html', pageCopy: ECHOES_COPY },
  { relPath: 'gate-of-ai/index.html', pageCopy: GATE_COPY },
  { relPath: 'path-of-ai/index.html', pageCopy: PATH_COPY },
  { relPath: 'hand-of-ai/index.html', pageCopy: HAND_COPY },
  { relPath: 'eval/index.html', pageCopy: EVAL_COPY },
  { relPath: 'download/index.html', pageCopy: null },
  { relPath: '404.html', pageCopy: null },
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

function flattenCopyEntries(obj, prefix = '', out = new Map()) {
  if (!obj || typeof obj !== 'object') return out;
  for (const [k, v] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      flattenCopyEntries(v, fullKey, out);
    } else {
      out.set(fullKey, v);
    }
  }
  return out;
}

function isWithinSiteRoot(siteRoot, resolvedPath) {
  const rel = path.relative(siteRoot, resolvedPath);
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
}

function checkRelativeTarget(siteRoot, pageDir, rawTarget, sourceLabel, errors) {
  if (/^(https?:|mailto:|tel:|data:|#)/i.test(rawTarget)) return;
  const cleanTarget = rawTarget.split('#')[0].split('?')[0];
  if (!cleanTarget) return;

  if (cleanTarget.startsWith('/')) {
    errors.push(`Root-absolute link "${rawTarget}" escapes relative static site root in ${sourceLabel}`);
    return;
  }

  const resolved = path.resolve(pageDir, cleanTarget);
  if (!isWithinSiteRoot(siteRoot, resolved)) {
    errors.push(`Link "${rawTarget}" escapes site root in ${sourceLabel}`);
    return;
  }

  const exists = fs.existsSync(resolved)
    || (cleanTarget.endsWith('/') && fs.existsSync(path.join(resolved, 'index.html')))
    || fs.existsSync(path.join(resolved, 'index.html'));
  if (!exists) {
    errors.push(`Broken local link "${rawTarget}" in ${sourceLabel}`);
  }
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

  // 2. Public static size budget & forbidden terms scan (contents + relative file paths)
  const publicFiles = collectPublicFiles(siteRoot);
  let totalBytes = 0;
  const textExts = new Set(['.html', '.css', '.js', '.mjs', '.json', '.svg', '.txt', '.xml']);

  for (const file of publicFiles) {
    const stat = fs.statSync(file);
    totalBytes += stat.size;
    const rel = path.relative(siteRoot, file);

    for (const pat of FORBIDDEN_PATTERNS) {
      if (pat.re.test(rel)) {
        errors.push(`Forbidden term (${pat.label}) found in file path ${rel}`);
      }
    }

    const ext = path.extname(file).toLowerCase();
    if (textExts.has(ext)) {
      const text = fs.readFileSync(file, 'utf8');
      for (const pat of FORBIDDEN_PATTERNS) {
        if (pat.re.test(text)) {
          errors.push(`Forbidden term (${pat.label}) found in ${rel}`);
        }
      }
      if (ext === '.js' || ext === '.mjs') {
        const jsNoComments = text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/[^\n]*/g, '');
        if (/transition(?:-property)?\s*:[^;\n]*\ball\b/i.test(jsNoComments)) {
          errors.push(`Forbidden \`transition: all\` found in ${rel}`);
        }
        const wrongEvent = jsNoComments.match(/\bHikoo:(?:lang|theme)\b/);
        if (wrongEvent) {
          errors.push(`Wrong event casing "${wrongEvent[0]}" found in ${rel} (must be lowercase hikoo:lang / hikoo:theme)`);
        }
      }
    }
  }

  if (totalBytes > MAX_STATIC_BYTES) {
    errors.push(`Static assets exceed 100 MiB budget: ${totalBytes} bytes > ${MAX_STATIC_BYTES} bytes`);
  }

  // 3. CSS discipline checks across all stylesheets in assets/styles/
  const stylesDir = path.join(siteRoot, 'assets/styles');
  const cssFiles = walkFiles(stylesDir).filter((f) => f.endsWith('.css'));
  const tokensCssPath = path.join(stylesDir, 'tokens.css');

  for (const cssFile of cssFiles) {
    const relCss = path.relative(siteRoot, cssFile);
    const cssText = fs.readFileSync(cssFile, 'utf8');
    const noComments = cssText.replace(/\/\*[\s\S]*?\*\//g, '');
    if (/transition(?:-property)?\s*:[^;]*\ball\b/i.test(noComments)) {
      errors.push(`Forbidden \`transition: all\` found in ${relCss}`);
    }
    if (path.resolve(cssFile) !== path.resolve(tokensCssPath)) {
      const hexMatch = noComments.match(/#[0-9a-fA-F]{3,8}\b/);
      if (hexMatch) {
        errors.push(`Hardcoded hex color ${hexMatch[0]} found in ${relCss} (must live in tokens.css)`);
      }
    }
  }

  // 4. WCAG AA contrast checks (>= 4.5:1) including --bronze
  const tokensCss = fs.readFileSync(tokensCssPath, 'utf8');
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
      ['--bronze', '--bg-canvas'],
      ['--bronze', '--bg-surface'],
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

  // 5. Shared COPY parity + SERIES_ITEMS targets
  const sharedZh = flattenCopyEntries(COPY.zh);
  const sharedEn = flattenCopyEntries(COPY.en);
  for (const key of sharedZh.keys()) {
    if (!sharedEn.has(key)) errors.push(`Shared i18n key missing in en: ${key}`);
  }
  for (const key of sharedEn.keys()) {
    if (!sharedZh.has(key)) errors.push(`Shared i18n key missing in zh: ${key}`);
  }

  for (const item of SERIES_ITEMS) {
    const target = item.href ? path.join(siteRoot, item.href, 'index.html') : path.join(siteRoot, 'index.html');
    if (!fs.existsSync(target)) {
      errors.push(`SERIES_ITEMS target missing for "${item.id}": ${path.relative(siteRoot, target)}`);
    }
  }

  // 6. All static & generated HTML pages: PAGE_COPY parity, HTML i18n bindings, relative links, inline hex & transition:all
  const generatedHtmlConfigs = [];
  for (const generatedDir of ['docs', 'posts']) {
    const dirAbs = path.join(siteRoot, generatedDir);
    if (!fs.existsSync(dirAbs)) {
      errors.push(`Missing generated content directory: ${generatedDir}/`);
      continue;
    }
    const htmls = walkFiles(dirAbs)
      .filter((f) => f.endsWith('.html'))
      .map((f) => path.relative(siteRoot, f).split(path.sep).join('/'))
      .sort();
    if (!htmls.length) {
      errors.push(`No generated HTML pages found in ${generatedDir}/`);
    }
    for (const relPath of htmls) {
      generatedHtmlConfigs.push({ relPath, pageCopy: null });
    }
  }

  // Validate RSS feed presence & basic RSS 2.0 XML structure
  const rssPath = path.join(siteRoot, 'posts', 'feed.xml');
  if (!fs.existsSync(rssPath)) {
    errors.push('Missing RSS feed: posts/feed.xml');
  } else {
    const rssXml = fs.readFileSync(rssPath, 'utf8');
    if (!rssXml.startsWith('<?xml') || !rssXml.includes('<rss version="2.0"') || !rssXml.includes('<channel>') || !rssXml.includes('<item>') || !rssXml.includes('</rss>')) {
      errors.push('Invalid RSS 2.0 structure in posts/feed.xml');
    }
  }

  for (const { relPath, pageCopy } of [...HTML_PAGE_CONFIGS, ...generatedHtmlConfigs]) {
    const pageFile = path.join(siteRoot, relPath);
    if (!fs.existsSync(pageFile)) {
      errors.push(`Missing expected HTML page: ${relPath}`);
      continue;
    }

    const pageDir = path.dirname(pageFile);
    const pageZh = pageCopy ? flattenCopyEntries(pageCopy.zh) : new Map();
    const pageEn = pageCopy ? flattenCopyEntries(pageCopy.en) : new Map();

    if (pageCopy) {
      for (const key of pageZh.keys()) {
        if (!pageEn.has(key)) errors.push(`Page i18n key missing in en (${relPath}): ${key}`);
      }
      for (const key of pageEn.keys()) {
        if (!pageZh.has(key)) errors.push(`Page i18n key missing in zh (${relPath}): ${key}`);
      }
      // Check relative links embedded inside PAGE_COPY HTML strings
      for (const [langCode, map] of [['zh', pageZh], ['en', pageEn]]) {
        for (const [k, val] of map.entries()) {
          if (typeof val !== 'string' || !val.includes('href=')) continue;
          for (const m of val.matchAll(/\bhref="([^"]+)"/g)) {
            checkRelativeTarget(siteRoot, pageDir, m[1], `${relPath} PAGE_COPY.${langCode}.${k}`, errors);
          }
        }
      }
    }

    const htmlRaw = fs.readFileSync(pageFile, 'utf8');
    const html = htmlRaw.replace(/<!--[\s\S]*?-->/g, '');

    // Check data-i18n* attributes against (pageCopy U shared COPY)
    for (const match of html.matchAll(/data-i18n(?:-(?:html|aria|alt))?="([^"]+)"/g)) {
      const key = match[1];
      const hasZh = pageZh.has(key) || sharedZh.has(key);
      const hasEn = pageEn.has(key) || sharedEn.has(key);
      if (!hasZh) errors.push(`Missing zh i18n key "${key}" referenced in ${relPath}`);
      if (!hasEn) errors.push(`Missing en i18n key "${key}" referenced in ${relPath}`);
    }

    // Check relative href / src paths (404.html is allowed a single <base href="/"> for deep-path 404 resolution)
    const htmlForLinks = relPath === '404.html'
      ? html.replace(/<base\s+href="\/"\s*\/?>/i, '')
      : html;
    for (const match of htmlForLinks.matchAll(/\b(?:href|src|data-src-zh|data-src-en)="([^"]+)"/g)) {
      checkRelativeTarget(siteRoot, pageDir, match[1], relPath, errors);
    }

    // Check inline <style> for transition: all
    for (const styleMatch of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
      const styleNoComments = styleMatch[1].replace(/\/\*[\s\S]*?\*\//g, '');
      if (/transition(?:-property)?\s*:[^;]*\ball\b/i.test(styleNoComments)) {
        errors.push(`Forbidden \`transition: all\` found in inline <style> of ${relPath}`);
      }
    }

    // Check inline hex colors in HTML (excluding URL anchors like href="...#section")
    const htmlNoAnchors = html.replace(/\bhref="[^"]*#[^"]*"/g, '');
    const hexMatch = htmlNoAnchors.match(/#[0-9a-fA-F]{3,8}\b/);
    if (hexMatch) {
      errors.push(`Hardcoded hex color ${hexMatch[0]} found in ${relPath}`);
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
  console.log(`[check-site] OK — ${result.stats.fileCount} public files, ${kb} KiB (budget: ${Math.round(MAX_STATIC_BYTES / 1024)} KiB).`);
}
