#!/usr/bin/env node
/**
 * Hikoo Zero-Dependency Static Content Engine (/docs/, /posts/, /posts/feed.xml)
 * Reads single-file bilingual Markdown sources under site/content/{docs,posts}/*.md
 * and idempotently renders static HTML + RSS 2.0 XML into site/docs/ and site/posts/.
 *
 * Usage:
 *   node site/scripts/render-content.mjs          # generate/refresh site/docs & site/posts
 *   node site/scripts/render-content.mjs --check  # verify zero drift without writing
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DEFAULT_SITE_ROOT = path.resolve(__dirname, '..');
export const SITE_ORIGIN = 'https://asai.ink';

export const DOC_GROUPS = [
  { id: 'getting-started', zh: '快速上手', en: 'Getting Started' },
  { id: 'core-collaboration', zh: '核心协作', en: 'Core Collaboration' },
  { id: 'advanced-security', zh: '进阶与安全', en: 'Advanced & Security' },
];

export const POST_CATEGORIES = {
  social: { id: 'social', zh: '深度长文', en: 'Longform' },
  moment: { id: 'moment', zh: '趣味切片', en: 'Moments' },
  release: { id: 'release', zh: '产品发布', en: 'Release' },
  engineering: { id: 'engineering', zh: '工程手记', en: 'Engineering' },
  studio: { id: 'studio', zh: '工作室动态', en: 'Studio' },
};

export const POST_KINDS = new Set(['article', 'moment']);

const WEEKDAYS_ZH = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatCalendarMeta(dateStr) {
  const m = String(dateStr || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) {
    return { year: '', month: '', day: '', mdLabel: String(dateStr || ''), weekdayZh: '', weekdayEn: '', shortZh: String(dateStr || ''), shortEn: String(dateStr || '') };
  }
  const year = m[1];
  const month = m[2];
  const day = m[3];
  const monthNum = Number.parseInt(month, 10);
  const dayNum = Number.parseInt(day, 10);
  const dt = new Date(Date.UTC(Number.parseInt(year, 10), monthNum - 1, dayNum));
  const dow = dt.getUTCDay();
  return {
    year,
    month,
    day,
    mdLabel: `${month} / ${day}`,
    weekdayZh: WEEKDAYS_ZH[dow] || '',
    weekdayEn: WEEKDAYS_EN[dow] || '',
    shortZh: `${monthNum}月${dayNum}日`,
    shortEn: `${MONTHS_EN[monthNum - 1] || month} ${dayNum}`,
  };
}

const CALLOUT_LABELS = {
  NOTE: { cls: 'note', zh: 'NOTE · 说明', en: 'NOTE' },
  TIP: { cls: 'tip', zh: 'TIP · 提示', en: 'TIP' },
  IMPORTANT: { cls: 'important', zh: 'IMPORTANT · 重要', en: 'IMPORTANT' },
  WARNING: { cls: 'warning', zh: 'WARNING · 注意', en: 'WARNING' },
};

export function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function escapeXml(str) {
  return escapeHtml(str).replaceAll("'", '&apos;');
}

export function parseFrontmatter(raw, sourceLabel = 'markdown') {
  const normalized = String(raw || '').replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    throw new Error(`Missing YAML frontmatter in ${sourceLabel}`);
  }
  const meta = {};
  let activeListKey = null;
  for (const rawLine of match[1].split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const listMatch = rawLine.match(/^\s+-\s+(.*)$/);
    if (listMatch && activeListKey) {
      let item = listMatch[1].trim();
      if ((item.startsWith('"') && item.endsWith('"')) || (item.startsWith("'") && item.endsWith("'"))) {
        item = item.slice(1, -1);
      }
      if (item) meta[activeListKey].push(item);
      continue;
    }
    activeListKey = null;
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) {
      throw new Error(`Invalid frontmatter line "${line}" in ${sourceLabel}`);
    }
    const key = line.slice(0, colonIdx).trim();
    let val = line.slice(colonIdx + 1).trim();
    if (val === '') {
      meta[key] = [];
      activeListKey = key;
      continue;
    }
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    meta[key] = val;
  }
  return { meta, body: match[2].trim() };
}

export function splitBilingualBody(body, sourceLabel = 'markdown') {
  const parts = String(body || '').split(/^\s*<!--\s*lang:en\s*-->\s*$/m);
  if (parts.length !== 2) {
    throw new Error(`Expected exactly one "<!-- lang:en -->" separator in ${sourceLabel}`);
  }
  const zh = parts[0].trim();
  const en = parts[1].trim();
  if (!zh || !en) {
    throw new Error(`Both zh and en bodies must be non-empty in ${sourceLabel}`);
  }
  return { zh, en };
}

function slugifyHeading(text, usedIds) {
  const base = text
    .toLowerCase()
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[^a-z0-9\u4e00-\u9fa5\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-') || 'section';
  let candidate = base;
  let n = 2;
  while (usedIds.has(candidate)) {
    candidate = `${base}-${n}`;
    n += 1;
  }
  usedIds.add(candidate);
  return candidate;
}

function resolveHref(rawHref, relRoot) {
  const href = String(rawHref || '').trim();
  if (!href) return { href: '#', external: false };
  if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return { href, external: false };
  }
  if (href.startsWith('/')) {
    const clean = href === '/' ? relRoot : `${relRoot}${href.slice(1)}`;
    return { href: clean, external: false };
  }
  if (/^https?:\/\//i.test(href)) {
    try {
      const u = new URL(href);
      const isHikooDomain = u.hostname === 'hikoohq.com' || u.hostname === 'asai.ink';
      return { href, external: !isHikooDomain };
    } catch {
      return { href, external: true };
    }
  }
  return { href, external: false };
}

const IMAGE_DIM_CACHE = new Map();

export function parseImageDimensionsFromBuffer(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 16) return null;

  // PNG: 8-byte signature + IHDR width/height (big-endian uint32 at offsets 16 and 20)
  if (
    buf.length >= 24
    && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47
    && buf[4] === 0x0d && buf[5] === 0x0a && buf[6] === 0x1a && buf[7] === 0x0a
  ) {
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    return width > 0 && height > 0 ? { width, height } : null;
  }

  // WebP: RIFF....WEBP (VP8X / VP8L / VP8 )
  if (
    buf.length >= 26
    && buf.toString('ascii', 0, 4) === 'RIFF'
    && buf.toString('ascii', 8, 12) === 'WEBP'
  ) {
    const chunk = buf.toString('ascii', 12, 16);
    if (chunk === 'VP8X' && buf.length >= 30) {
      const width = 1 + buf.readUIntLE(24, 3);
      const height = 1 + buf.readUIntLE(27, 3);
      return width > 0 && height > 0 ? { width, height } : null;
    }
    if (chunk === 'VP8L' && buf.length >= 25 && buf[20] === 0x2f) {
      const bits = buf.readUInt32LE(21);
      const width = (bits & 0x3fff) + 1;
      const height = ((bits >> 14) & 0x3fff) + 1;
      return width > 0 && height > 0 ? { width, height } : null;
    }
    if (chunk === 'VP8 ' && buf.length >= 30 && buf[23] === 0x9d && buf[24] === 0x01 && buf[25] === 0x2a) {
      const width = buf.readUInt16LE(26) & 0x3fff;
      const height = buf.readUInt16LE(28) & 0x3fff;
      return width > 0 && height > 0 ? { width, height } : null;
    }
  }

  // JPEG: FF D8 followed by SOF0..SOF15 (excluding DHT 0xC4, JPG 0xC8, DAC 0xCC)
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    while (offset + 4 < buf.length) {
      while (offset < buf.length && buf[offset] !== 0xff) offset += 1;
      while (offset < buf.length && buf[offset] === 0xff) offset += 1;
      if (offset >= buf.length) break;
      const marker = buf[offset];
      offset += 1;
      if (marker === 0xd9 || marker === 0xda) break;
      if ((marker >= 0xd0 && marker <= 0xd7) || marker === 0x01) continue;
      if (offset + 2 > buf.length) break;
      const segLen = buf.readUInt16BE(offset);
      if (segLen < 2 || offset + segLen > buf.length) break;
      const isSof = (marker >= 0xc0 && marker <= 0xc3)
        || (marker >= 0xc5 && marker <= 0xc7)
        || (marker >= 0xc9 && marker <= 0xcb)
        || (marker >= 0xcd && marker <= 0xcf);
      if (isSof && segLen >= 7) {
        const height = buf.readUInt16BE(offset + 3);
        const width = buf.readUInt16BE(offset + 5);
        return width > 0 && height > 0 ? { width, height } : null;
      }
      offset += segLen;
    }
  }

  return null;
}

export function readImageDimensions(rawSrc, siteRoot = DEFAULT_SITE_ROOT) {
  const src = String(rawSrc || '').trim();
  if (!src || /^https?:\/\//i.test(src) || /^[a-z][a-z0-9+.-]*:/i.test(src)) return null;
  const clean = src.split('#')[0].split('?')[0];
  if (!clean.startsWith('/')) return null;
  const absPath = path.resolve(siteRoot, clean.slice(1));
  if (!absPath.startsWith(`${path.resolve(siteRoot)}${path.sep}`)) return null;
  if (IMAGE_DIM_CACHE.has(absPath)) return IMAGE_DIM_CACHE.get(absPath);
  if (!fs.existsSync(absPath) || !fs.statSync(absPath).isFile()) return null;
  try {
    const fd = fs.openSync(absPath, 'r');
    try {
      const size = Math.min(fs.fstatSync(fd).size, 65536);
      const buf = Buffer.alloc(size);
      fs.readSync(fd, buf, 0, size, 0);
      const dims = parseImageDimensionsFromBuffer(buf);
      IMAGE_DIM_CACHE.set(absPath, dims);
      return dims;
    } finally {
      fs.closeSync(fd);
    }
  } catch {
    return null;
  }
}

function formatImgDimAttrs(rawSrc, siteRoot = DEFAULT_SITE_ROOT) {
  const dims = readImageDimensions(rawSrc, siteRoot);
  return dims ? ` width="${dims.width}" height="${dims.height}"` : '';
}

function resolveImageSrc(rawSrc, relRoot) {
  const src = String(rawSrc || '').trim();
  if (!src) return '';
  if (src.startsWith('/')) {
    return `${relRoot}${src.slice(1)}`;
  }
  if (/^https?:\/\//i.test(src)) {
    return src;
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(src)) {
    return '';
  }
  return src;
}

export function resolveAbsoluteAssetUrl(rawSrc, siteOrigin = SITE_ORIGIN) {
  const src = String(rawSrc || '').trim();
  if (!src) return `${siteOrigin}/assets/showcase/hikoo-main-day.webp`;
  if (/^https?:\/\//i.test(src)) return src;
  if (src.startsWith('/')) return `${siteOrigin}${src}`;
  return `${siteOrigin}/${src.replace(/^\.?\//, '')}`;
}

export function renderInline(text, { relRoot = '../', siteRoot = DEFAULT_SITE_ROOT } = {}) {
  const codeTokens = [];
  const withCodePlaceholders = String(text ?? '').replace(/`([^`\n]+)`/g, (_m, code) => {
    const idx = codeTokens.length;
    codeTokens.push(`<code>${escapeHtml(code)}</code>`);
    return `\u0000CODE${idx}\u0000`;
  });

  // Inline images BEFORE links so ![alt](src) never turns into !<a href>
  const imgTokens = [];
  const withPlaceholders = withCodePlaceholders.replace(
    /!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,
    (_m, altRaw, rawSrc, titleRaw) => {
      const resolved = resolveImageSrc(rawSrc, relRoot);
      if (!resolved) return escapeHtml(altRaw || '');
      const idx = imgTokens.length;
      const titleAttr = titleRaw ? ` title="${escapeHtml(titleRaw)}"` : '';
      const dimAttrs = formatImgDimAttrs(rawSrc, siteRoot);
      imgTokens.push(
        `<img class="doc-inline-img" src="${escapeHtml(resolved)}" alt="${escapeHtml(altRaw)}"${titleAttr}${dimAttrs} decoding="async" data-lightbox-img>`,
      );
      return `\u0000IMG${idx}\u0000`;
    },
  );

  let html = escapeHtml(withPlaceholders);

  // Links: [label](url)
  html = html.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label, rawUrl) => {
    const { href, external } = resolveHref(rawUrl, relRoot);
    const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${escapeHtml(href)}"${attrs}>${label}</a>`;
  });

  // Strong & emphasis
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');

  // Restore inline images & inline code
  html = html.replace(/\u0000IMG(\d+)\u0000/g, (_m, idx) => imgTokens[Number(idx)] || '');
  html = html.replace(/\u0000CODE(\d+)\u0000/g, (_m, idx) => codeTokens[Number(idx)] || '');
  return html;
}

function parseTableRow(line) {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  const cells = [];
  let current = '';
  let escaped = false;
  for (let i = 0; i < trimmed.length; i += 1) {
    const ch = trimmed[i];
    if (escaped) {
      current += ch;
      escaped = false;
    } else if (ch === '\\') {
      escaped = true;
    } else if (ch === '|') {
      cells.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

function isTableSeparator(line) {
  const trimmed = line.trim();
  if (!trimmed.includes('|') || !trimmed.includes('-')) return false;
  const cells = parseTableRow(trimmed);
  return cells.length > 0 && cells.every((c) => /^:?-{3,}:?$/.test(c));
}

function stripInlineFormattingForPlain(text) {
  return String(text ?? '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .trim();
}

export function renderMarkdown(md, { relRoot = '../', lang = 'zh', siteRoot = DEFAULT_SITE_ROOT } = {}) {
  const lines = String(md || '').replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  const headings = [];
  const usedIds = new Set();
  const isEn = lang === 'en';
  const copyLabel = isEn ? 'Copy' : '复制';
  const anchorAriaPrefix = isEn ? 'Link to section: ' : '定位到章节：';

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    // Blank line
    if (!line.trim()) {
      i += 1;
      continue;
    }

    // Fenced code block
    const fenceMatch = line.match(/^```([a-zA-Z0-9_-]*)\s*$/);
    if (fenceMatch) {
      const codeLang = fenceMatch[1] || 'text';
      const codeLines = [];
      i += 1;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1; // consume closing ```
      blocks.push(
        `<div class="doc-code-block">`
        + `<div class="doc-code-head">`
        + `<span class="doc-code-lang">${escapeHtml(codeLang)}</span>`
        + `<button class="doc-copy-btn" type="button" data-copy-code>${copyLabel}</button>`
        + `</div>`
        + `<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`
        + `</div>`,
      );
      continue;
    }

    // Standalone image line -> semantic <figure> with zoom lightbox button + <figcaption>
    const standaloneImgMatch = line.trim().match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/);
    if (standaloneImgMatch) {
      const altRaw = standaloneImgMatch[1].trim();
      const srcRaw = standaloneImgMatch[2].trim();
      const titleRaw = (standaloneImgMatch[3] || '').trim();
      const resolvedSrc = resolveImageSrc(srcRaw, relRoot);
      if (resolvedSrc) {
        const altText = altRaw || titleRaw;
        const captionText = titleRaw || altRaw;
        const zoomLabel = isEn
          ? `Enlarge image${captionText ? `: ${captionText}` : ''}`
          : `点击放大查看图片${captionText ? `：${captionText}` : ''}`;
        const dimAttrs = formatImgDimAttrs(srcRaw, siteRoot);
        const captionHtml = captionText
          ? `<figcaption class="doc-figcaption">${escapeHtml(captionText)}</figcaption>`
          : '';
        blocks.push(
          `<figure class="doc-figure">`
          + `<button class="doc-figure-trigger" type="button" data-lightbox-trigger aria-label="${escapeHtml(zoomLabel)}">`
          + `<img class="doc-figure-img" src="${escapeHtml(resolvedSrc)}" alt="${escapeHtml(altText)}"${dimAttrs} decoding="async" data-lightbox-img>`
          + `</button>`
          + captionHtml
          + `</figure>`,
        );
      }
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^(?:---+|\*\*\*+)\s*$/.test(line.trim())) {
      blocks.push('<hr>');
      i += 1;
      continue;
    }

    // Heading (h2 - h4)
    const headingMatch = line.match(/^(#{2,4})\s+(.+?)\s*$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      let rawText = headingMatch[2].trim();
      let id = '';
      const idMatch = rawText.match(/\s*\{#([a-zA-Z0-9_-]+)\}\s*$/);
      if (idMatch) {
        id = idMatch[1];
        rawText = rawText.slice(0, idMatch.index).trim();
        usedIds.add(id);
      } else {
        id = slugifyHeading(rawText, usedIds);
      }
      const plainText = stripInlineFormattingForPlain(rawText);
      const renderedText = renderInline(rawText, { relRoot });
      if (level === 2 || level === 3) {
        headings.push({ level, id, text: plainText });
      }
      const anchorHtml = level <= 3
        ? `<a class="doc-heading-anchor" href="#${escapeHtml(id)}" aria-label="${escapeHtml(anchorAriaPrefix + plainText)}">#</a>`
        : '';
      blocks.push(`<h${level} id="${escapeHtml(id)}">${renderedText}${anchorHtml}</h${level}>`);
      i += 1;
      continue;
    }

    // Blockquote or GitHub-style Callout
    if (/^>\s?/.test(line)) {
      const quoteLines = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^>\s?/, ''));
        i += 1;
      }
      const calloutMatch = quoteLines[0]?.trim().match(/^\[!(NOTE|TIP|IMPORTANT|WARNING)\]$/i);
      if (calloutMatch) {
        const kind = calloutMatch[1].toUpperCase();
        const cfg = CALLOUT_LABELS[kind];
        const bodyLines = quoteLines.slice(1).join('\n').trim();
        const paras = bodyLines
          ? bodyLines.split(/\n\s*\n/).map((p) => `<p>${renderInline(p.replace(/\n/g, ' '), { relRoot })}</p>`).join('')
          : '';
        blocks.push(
          `<div class="doc-callout doc-callout--${cfg.cls}" role="note">`
          + `<p class="doc-callout-title">${escapeHtml(isEn ? cfg.en : cfg.zh)}</p>`
          + `<div class="doc-callout-body">${paras}</div>`
          + `</div>`,
        );
      } else {
        const paras = quoteLines
          .join('\n')
          .trim()
          .split(/\n\s*\n/)
          .map((p) => `<p>${renderInline(p.replace(/\n/g, ' '), { relRoot })}</p>`)
          .join('');
        blocks.push(`<blockquote>${paras}</blockquote>`);
      }
      continue;
    }

    // GFM Table
    if (line.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = parseTableRow(line);
      i += 2; // skip header & separator
      const rows = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
        rows.push(parseTableRow(lines[i]));
        i += 1;
      }
      const thead = `<thead><tr>${headers.map((h) => `<th>${renderInline(h, { relRoot })}</th>`).join('')}</tr></thead>`;
      const tbody = `<tbody>${rows.map((r) => `<tr>${headers.map((_, idx) => `<td>${renderInline(r[idx] ?? '', { relRoot })}</td>`).join('')}</tr>`).join('')}</tbody>`;
      blocks.push(`<div class="doc-table-wrap"><table class="doc-table">${thead}${tbody}</table></div>`);
      continue;
    }

    // Unordered list
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, '').trim());
        i += 1;
      }
      blocks.push(`<ul>${items.map((item) => `<li>${renderInline(item, { relRoot })}</li>`).join('')}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, '').trim());
        i += 1;
      }
      blocks.push(`<ol>${items.map((item) => `<li>${renderInline(item, { relRoot })}</li>`).join('')}</ol>`);
      continue;
    }

    // Paragraph
    const paraLines = [];
    while (
      i < lines.length
      && lines[i].trim()
      && !/^```/.test(lines[i])
      && !/^!\[[^\]]*\]\([^)\s]+(?:\s+"[^"]*")?\)$/.test(lines[i].trim())
      && !/^#{2,4}\s+/.test(lines[i])
      && !/^>\s?/.test(lines[i])
      && !/^\s*[-*]\s+/.test(lines[i])
      && !/^\s*\d+\.\s+/.test(lines[i])
      && !/^(?:---+|\*\*\*+)\s*$/.test(lines[i].trim())
      && !(lines[i].includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    blocks.push(`<p>${renderInline(paraLines.join(' '), { relRoot })}</p>`);
  }

  return {
    html: blocks.join('\n'),
    headings,
  };
}

function estimateReadingMinutes(zhBody, enBody) {
  const cjk = (zhBody.match(/[\u4e00-\u9fa5]/g) || []).length;
  const words = (enBody.match(/[a-zA-Z0-9]+/g) || []).length;
  return Math.max(2, Math.round(Math.max(cjk / 380, words / 220)));
}

function renderBrandSvg(relRoot = './') {
  return `<img class="brand-mark" src="${relRoot}assets/brand-hikoo.webp" alt="Hikoo" width="28" height="28">`;
}

function renderHeader({ relRoot, activeHubTab, showChapterDrawerBtn }) {
  const isGuide = activeHubTab === 'guide';
  const isPosts = activeHubTab === 'posts';

  const subbarRight = showChapterDrawerBtn
    ? `<div class="docs-subbar-actions">
        <button class="docs-drawer-btn" type="button" data-docs-drawer-toggle aria-expanded="false" aria-controls="docs-chapter-drawer">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3.5 5.5H16.5M3.5 10H13M3.5 14.5H16.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          <span data-i18n="docs_chapters_btn">章节目录</span>
        </button>
      </div>`
    : `<div class="docs-subbar-actions">
        <a class="docs-rss-link" href="${relRoot}posts/feed.xml">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4.5 15.5A1 1 0 1 0 4.5 13.5A1 1 0 0 0 4.5 15.5Z" fill="currentColor"/><path d="M4 9.5A6.5 6.5 0 0 1 10.5 16M4 4.5A11.5 11.5 0 0 1 15.5 16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          <span>RSS</span>
        </a>
      </div>`;

  return `  <header class="site-header" id="top">
    <div class="container header-inner">
      <a class="brand-link" href="${relRoot}" aria-label="Hikoo">
        ${renderBrandSvg(relRoot)}
        <span class="brand-name">Hikoo</span>
      </a>

      <nav class="primary-nav" aria-label="Primary">
        <a class="nav-link" href="${relRoot}" data-i18n="nav_product">产品</a>
        <a class="nav-link is-current" aria-current="page" href="${relRoot}docs/" data-i18n="nav_docs">文档</a>
        <a class="nav-link" href="${relRoot}download/" data-i18n="nav_download">下载</a>
        <a class="nav-link" href="https://hikoohq.com/market" data-i18n="nav_market">市场</a>
        <a class="nav-link" href="https://hikoohq.com/eval" data-i18n="nav_eval">评测</a>
        <a class="nav-link" href="https://hikoohq.com/" data-i18n="nav_company">公司</a>
      </nav>

      <div class="header-controls">
        <div class="utility-links">
          <a class="nav-link" href="https://github.com/hikoohq/hikoo" target="_blank" rel="noopener noreferrer" data-i18n="nav_github">GitHub</a>
        </div>

        <button class="control-btn" type="button" data-lang-toggle data-i18n-aria="lang_toggle_label" aria-label="切换为英文">
          <span data-i18n="lang_toggle_text">EN</span>
        </button>

        <button class="control-btn" type="button" data-theme-toggle aria-pressed="false" aria-label="切换至夜间墨色主题">
          <svg class="theme-icon-sun" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <circle cx="10" cy="10" r="3.5" stroke="currentColor" stroke-width="1.6"/>
            <path d="M10 2.5V4.2M10 15.8V17.5M2.5 10H4.2M15.8 10H17.5M4.7 4.7L5.9 5.9M14.1 14.1L15.3 15.3M15.3 4.7L14.1 5.9M5.9 14.1L4.7 15.3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <svg class="theme-icon-moon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M15.8 12.6A6.5 6.5 0 0 1 7.4 4.2A6.5 6.5 0 1 0 15.8 12.6Z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span data-theme-label>日</span>
        </button>

        <button class="control-btn menu-toggle-btn" type="button" data-menu-toggle aria-expanded="false" aria-controls="mobile-nav-drawer" data-i18n-aria="nav_menu_open" aria-label="打开导航菜单">
          <svg class="icon menu-icon-open" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M3.5 6H16.5M3.5 10H16.5M3.5 14H16.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
          <svg class="icon menu-icon-close" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    </div>

    <div class="series-bar docs-subbar">
      <div class="container series-inner docs-subbar-inner">
        <span class="series-kicker" data-i18n="docs_hub_kicker">HIKOO 文档中心</span>
        <nav class="series-links" data-i18n-aria="docs_hub_nav_aria" aria-label="文档中心导航">
          <a href="${relRoot}docs/"${isGuide ? ' class="is-current" aria-current="page"' : ''} data-i18n="docs_tab_guide">说明书</a>
          <a href="${relRoot}posts/"${isPosts ? ' class="is-current" aria-current="page"' : ''} data-i18n="docs_tab_posts">官方推送</a>
        </nav>
        ${subbarRight}
      </div>
    </div>

    <div id="mobile-nav-drawer" class="mobile-drawer" hidden>
      <div class="mobile-drawer-section" data-mobile-global>
        <p class="mobile-drawer-heading" data-i18n="nav_drawer_global">全站导航</p>
        <div class="mobile-drawer-list">
          <a class="mobile-drawer-link" href="${relRoot}" data-i18n="nav_product">产品</a>
          <a class="mobile-drawer-link is-current" aria-current="page" href="${relRoot}docs/" data-i18n="nav_docs">文档</a>
          <a class="mobile-drawer-link" href="${relRoot}download/" data-i18n="nav_download">下载</a>
          <a class="mobile-drawer-link" href="https://hikoohq.com/market" data-i18n="nav_market">市场</a>
          <a class="mobile-drawer-link" href="https://hikoohq.com/eval" data-i18n="nav_eval">评测</a>
          <a class="mobile-drawer-link" href="https://hikoohq.com/" data-i18n="nav_company">公司</a>
        </div>
      </div>
      <div class="mobile-drawer-section">
        <p class="mobile-drawer-heading" data-i18n="docs_hub_kicker">HIKOO 文档中心</p>
        <div class="mobile-drawer-list">
          <a class="mobile-drawer-link${isGuide ? ' is-current' : ''}"${isGuide ? ' aria-current="page"' : ''} href="${relRoot}docs/" data-i18n="docs_tab_guide">说明书</a>
          <a class="mobile-drawer-link${isPosts ? ' is-current' : ''}"${isPosts ? ' aria-current="page"' : ''} href="${relRoot}posts/" data-i18n="docs_tab_posts">官方推送</a>
        </div>
      </div>
      <div class="mobile-drawer-section">
        <p class="mobile-drawer-heading" data-i18n="nav_drawer_external">社区与源码</p>
        <div class="mobile-drawer-list">
          <a class="mobile-drawer-link" href="https://github.com/hikoohq/hikoo" target="_blank" rel="noopener noreferrer" data-i18n="nav_github">GitHub</a>
          <a class="mobile-drawer-link" href="https://github.com/hikoohq/hikoo/issues" target="_blank" rel="noopener noreferrer" data-i18n="footer_link_issues">开源问题反馈</a>
        </div>
      </div>
    </div>
  </header>`;
}

function renderFooter(relRoot) {
  return `  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="brand-link" href="${relRoot}" aria-label="Hikoo">
            ${renderBrandSvg(relRoot)}
            <span class="brand-name">Hikoo</span>
          </a>
          <p class="footer-tagline" data-i18n="footer_tagline">本地优先的多 Agent 协作桌面工作台。开放格式 ~/.hikoo，开源透明。</p>
          <a class="footer-studio-link" href="https://hikoohq.com/" data-i18n="footer_studio_link">希可工作室（hikoohq.com）</a>
        </div>

        <div>
          <h3 class="footer-col-title" data-i18n="footer_col_product">产品分册与下载</h3>
          <ul class="footer-links">
            <li><a href="${relRoot}" data-i18n="footer_link_home">全系总览</a></li>
            <li><a href="${relRoot}as-ai-has-written/" data-i18n="footer_link_main_app">如AI所书（主应用）</a></li>
            <li><a href="${relRoot}docs/" data-i18n="footer_link_docs">说明书（使用手册）</a></li>
            <li><a href="${relRoot}download/" data-i18n="footer_link_download">六应用下载页</a></li>
            <li><a href="https://github.com/hikoohq/hikoo/releases" target="_blank" rel="noopener noreferrer" data-i18n="footer_link_releases">GitHub Releases</a></li>
          </ul>
        </div>

        <div>
          <h3 class="footer-col-title" data-i18n="footer_col_ecosystem">平台、推送与公司</h3>
          <ul class="footer-links">
            <li><a href="${relRoot}posts/" data-i18n="footer_link_posts">官方推送</a></li>
            <li><a href="https://hikoohq.com/market" data-i18n="footer_link_market">平台市场</a></li>
            <li><a href="https://hikoohq.com/eval" data-i18n="footer_link_eval">评测大厅</a></li>
            <li><a href="${relRoot}eval/" data-i18n="footer_link_eval_page">情景评测理念</a></li>
            <li><a href="https://hikoohq.com/" data-i18n="footer_link_company">关于希可工作室</a></li>
          </ul>
        </div>

        <div>
          <h3 class="footer-col-title" data-i18n="footer_col_community">社区与联系</h3>
          <ul class="footer-links">
            <li><a href="https://github.com/hikoohq/hikoo" target="_blank" rel="noopener noreferrer" data-i18n="footer_link_repo">GitHub 主仓库</a></li>
            <li><a href="https://github.com/hikoohq/market-of-ai" target="_blank" rel="noopener noreferrer" data-i18n="footer_link_market_repo">开源市场仓 (market-of-ai)</a></li>
            <li><a href="https://github.com/hikoohq/hikoo/issues" target="_blank" rel="noopener noreferrer" data-i18n="footer_link_issues">开源问题反馈</a></li>
            <li><a href="mailto:hikoohq@gmail.com" data-i18n="footer_link_contact">hikoohq@gmail.com</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span data-i18n="footer_copyright">© 2026 希可工作室 · Hikoo Studio</span>
        <span data-i18n="footer_legal_note">各组件正式许可条款以对应 GitHub 仓库根目录 LICENSE / NOTICE / LICENSING.md / PRIVACY.md 为准。</span>
      </div>
    </div>
  </footer>`;
}

function renderTocList(headings) {
  if (!headings.length) return '';
  return `<ul class="doc-toc-list">${headings
    .map(
      (h) => `<li><a class="doc-toc-link${h.level === 3 ? ' doc-toc-link--h3' : ''}" href="#${escapeHtml(h.id)}">${escapeHtml(h.text)}</a></li>`,
    )
    .join('')}</ul>`;
}

function docHref(relRoot, slug) {
  return slug === 'index' ? `${relRoot}docs/` : `${relRoot}docs/${slug}/`;
}

function renderDocsTree(docs, currentSlug, relRoot) {
  return DOC_GROUPS.map((group) => {
    const items = docs.filter((d) => d.group === group.id);
    if (!items.length) return '';
    const listHtml = items
      .map((item) => {
        const current = item.slug === currentSlug;
        return `<li><a class="docs-nav-link${current ? ' is-current' : ''}"${current ? ' aria-current="page"' : ''} href="${docHref(relRoot, item.slug)}" data-zh="${escapeHtml(item.title_zh)}" data-en="${escapeHtml(item.title_en)}">${escapeHtml(item.title_zh)}</a></li>`;
      })
      .join('\n          ');
    return `<div class="docs-nav-group">
        <p class="docs-nav-group-title" data-zh="${escapeHtml(group.zh)}" data-en="${escapeHtml(group.en)}">${escapeHtml(group.zh)}</p>
        <ul class="docs-nav-list">
          ${listHtml}
        </ul>
      </div>`;
  })
    .filter(Boolean)
    .join('\n      ');
}

function renderDocPage(doc, docs, index, siteRoot = DEFAULT_SITE_ROOT) {
  const relRoot = doc.slug === 'index' ? '../' : '../../';
  const groupObj = DOC_GROUPS.find((g) => g.id === doc.group) || DOC_GROUPS[0];
  const zhRendered = renderMarkdown(doc.body_zh, { relRoot, lang: 'zh', siteRoot });
  const enRendered = renderMarkdown(doc.body_en, { relRoot, lang: 'en', siteRoot });
  const prevDoc = index > 0 ? docs[index - 1] : null;
  const nextDoc = index < docs.length - 1 ? docs[index + 1] : null;
  const canonicalPath = doc.slug === 'index' ? '/docs/' : `/docs/${doc.slug}/`;
  const titleZh = `${doc.title_zh} — Hikoo 说明书`;
  const titleEn = `${doc.title_en} — Hikoo User Guide`;
  const treeHtml = renderDocsTree(docs, doc.slug, relRoot);

  const pagerHtml = (prevDoc || nextDoc)
    ? `<nav class="doc-pager" aria-label="Chapter pagination">
            ${prevDoc ? `<a class="doc-pager-card" href="${docHref(relRoot, prevDoc.slug)}"><span class="doc-pager-dir">← <span data-i18n="docs_prev_label">上一篇</span></span><span class="doc-pager-title" data-zh="${escapeHtml(prevDoc.title_zh)}" data-en="${escapeHtml(prevDoc.title_en)}">${escapeHtml(prevDoc.title_zh)}</span></a>` : ''}
            ${nextDoc ? `<a class="doc-pager-card doc-pager-card--next" href="${docHref(relRoot, nextDoc.slug)}"><span class="doc-pager-dir"><span data-i18n="docs_next_label">下一篇</span> →</span><span class="doc-pager-title" data-zh="${escapeHtml(nextDoc.title_zh)}" data-en="${escapeHtml(nextDoc.title_en)}">${escapeHtml(nextDoc.title_zh)}</span></a>` : ''}
          </nav>`
    : '';

  return `<!DOCTYPE html>
<html lang="zh-CN" data-theme="light" data-lang="zh">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(titleZh)}</title>
  <meta name="description" content="${escapeHtml(doc.summary_zh)}">
  <link rel="canonical" href="${SITE_ORIGIN}${canonicalPath}">
  <link rel="alternate" type="application/rss+xml" title="Hikoo Official Posts" href="${relRoot}posts/feed.xml">
  <link rel="icon" type="image/png" sizes="64x64" href="${relRoot}assets/favicon.png">
  <link rel="icon" type="image/svg+xml" href="${relRoot}assets/favicon.svg">
  <link rel="apple-touch-icon" sizes="180x180" href="${relRoot}assets/apple-touch-icon.png">
  <script src="${relRoot}assets/scripts/theme-init.js"></script>
  <link rel="stylesheet" href="${relRoot}assets/styles/tokens.css">
  <link rel="stylesheet" href="${relRoot}assets/styles/main.css">
  <link rel="stylesheet" href="${relRoot}assets/styles/docs-posts.css">
</head>
<body data-page="doc" data-title-zh="${escapeHtml(titleZh)}" data-title-en="${escapeHtml(titleEn)}" data-desc-zh="${escapeHtml(doc.summary_zh)}" data-desc-en="${escapeHtml(doc.summary_en)}">
  <a class="skip-link" href="#main-content" data-i18n="nav_skip">跳至正文内容</a>

${renderHeader({ relRoot, activeHubTab: 'guide', showChapterDrawerBtn: true })}

  <div id="docs-drawer-backdrop" class="docs-drawer-backdrop" hidden></div>
  <aside id="docs-chapter-drawer" class="docs-chapter-drawer" tabindex="-1" hidden data-i18n-aria="docs_sidebar_aria" aria-label="说明书章节目录">
    <div class="docs-drawer-head">
      <p class="docs-drawer-heading" data-i18n="docs_drawer_title">说明书目录</p>
      <button class="docs-drawer-close" type="button" data-docs-drawer-close data-i18n-aria="docs_drawer_close" aria-label="关闭目录">
        <svg class="icon" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 5L15 15M15 5L5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
      </button>
    </div>
    <div class="docs-drawer-body">
      ${treeHtml}
    </div>
  </aside>

  <main id="main-content" class="docs-shell">
    <div class="docs-container">
      <div class="docs-grid">
        <aside class="docs-sidebar" data-i18n-aria="docs_sidebar_aria" aria-label="说明书章节目录">
          ${treeHtml}
        </aside>

        <div class="doc-main-col">
          <article class="doc-article-sheet">
            <header class="doc-header">
              <div class="doc-breadcrumb">
                <a href="${relRoot}docs/" data-i18n="docs_breadcrumb_guide">说明书</a>
                <span class="doc-breadcrumb-sep" aria-hidden="true">/</span>
                <span data-zh="${escapeHtml(groupObj.zh)}" data-en="${escapeHtml(groupObj.en)}">${escapeHtml(groupObj.zh)}</span>
              </div>
              <h1 class="doc-title" data-zh="${escapeHtml(doc.title_zh)}" data-en="${escapeHtml(doc.title_en)}">${escapeHtml(doc.title_zh)}</h1>
              <p class="doc-summary" data-zh="${escapeHtml(doc.summary_zh)}" data-en="${escapeHtml(doc.summary_en)}">${escapeHtml(doc.summary_zh)}</p>
            </header>

            <div id="doc-prose" class="doc-prose">
${zhRendered.html}
            </div>
          </article>

          ${pagerHtml}
        </div>

        <aside class="doc-toc-aside" data-i18n-aria="docs_toc_aria" aria-label="本页大纲目录">
          <p class="doc-toc-heading" data-i18n="docs_toc_heading">本页目录</p>
          <nav id="doc-toc-nav" data-i18n-aria="docs_toc_aria" aria-label="本页大纲目录">
            ${renderTocList(zhRendered.headings)}
          </nav>
        </aside>
      </div>
    </div>

    <template id="tpl-en-prose">${enRendered.html}</template>
    <template id="tpl-en-toc">${renderTocList(enRendered.headings)}</template>
  </main>
  <script src="${relRoot}assets/scripts/content-lang-init.js"></script>

${renderFooter(relRoot)}

  <script type="module" src="${relRoot}assets/scripts/site-chrome.js"></script>
  <script type="module" src="${relRoot}assets/scripts/docs-posts.js"></script>
</body>
</html>
`;
}

function normalizeScalarMeta(val) {
  return typeof val === 'string' ? val.trim() : '';
}

export function parsePlatformEntries(raw) {
  const items = Array.isArray(raw)
    ? raw
    : (typeof raw === 'string' && raw.trim() ? raw.split(';').map((s) => s.trim()) : []);
  const out = [];
  for (const entry of items) {
    if (typeof entry !== 'string') continue;
    const trimmed = entry.trim();
    if (!trimmed) continue;
    const pipeIdx = trimmed.indexOf('|');
    const label = (pipeIdx === -1 ? trimmed : trimmed.slice(0, pipeIdx)).trim();
    const rawUrl = pipeIdx === -1 ? '' : trimmed.slice(pipeIdx + 1).trim();
    if (!label) continue;
    let safeUrl = '';
    if (rawUrl && /^https?:\/\//i.test(rawUrl)) {
      try {
        const parsed = new URL(rawUrl);
        if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
          safeUrl = parsed.toString();
        }
      } catch {
        safeUrl = '';
      }
    }
    out.push({ label, url: safeUrl });
  }
  return out;
}

export function parseGalleryEntries(raw) {
  const items = Array.isArray(raw)
    ? raw
    : (typeof raw === 'string' && raw.trim() ? raw.split(';').map((s) => s.trim()) : []);
  const out = [];
  for (const entry of items) {
    if (typeof entry !== 'string') continue;
    const trimmed = entry.trim();
    if (!trimmed) continue;
    const pipeIdx = trimmed.indexOf('|');
    const src = (pipeIdx === -1 ? trimmed : trimmed.slice(0, pipeIdx)).trim();
    const caption = pipeIdx === -1 ? '' : trimmed.slice(pipeIdx + 1).trim();
    if (!src || !resolveImageSrc(src, '../')) continue;
    out.push({ src, caption });
  }
  return out;
}

function renderPlatformPills(platforms, lang) {
  if (!platforms || !platforms.length) return '';
  const labelText = lang === 'en' ? 'Published on' : '发布平台';
  const chips = platforms
    .map((p) => (p.url
      ? `<a class="post-platform-chip post-platform-chip--link" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(p.label)}</span><span class="post-platform-ext" aria-hidden="true">↗</span></a>`
      : `<span class="post-platform-chip">${escapeHtml(p.label)}</span>`))
    .join('');
  return `<div class="post-platforms-row" data-lang-only="${escapeHtml(lang)}">`
    + `<span class="post-platforms-label">${escapeHtml(labelText)}</span>`
    + `<div class="post-platforms-list">${chips}</div>`
    + `</div>`;
}

function renderBilingualPlatforms(post) {
  const zhList = Array.isArray(post.platforms_zh) ? post.platforms_zh : [];
  const enList = Array.isArray(post.platforms_en) && post.platforms_en.length ? post.platforms_en : zhList;
  if (!zhList.length && !enList.length) return '';
  return `${renderPlatformPills(zhList, 'zh')}${renderPlatformPills(enList, 'en')}`;
}

function renderMomentGallery(entries, lang, relRoot, siteRoot) {
  if (!entries || !entries.length) return '';
  const items = entries.slice(0, 4);
  const countClass = `post-moment-gallery--n${items.length}`;
  const figs = items
    .map((item) => {
      const resolved = resolveImageSrc(item.src, relRoot);
      if (!resolved) return '';
      const dims = formatImgDimAttrs(item.src, siteRoot);
      const cap = item.caption || '';
      const zoomAria = lang === 'en'
        ? `Enlarge image${cap ? `: ${cap}` : ''}`
        : `点击放大查看图片${cap ? `：${cap}` : ''}`;
      return `<figure class="post-moment-fig">`
        + `<button class="doc-figure-trigger post-moment-trigger" type="button" data-lightbox-trigger aria-label="${escapeHtml(zoomAria)}">`
        + `<img class="post-moment-img" src="${escapeHtml(resolved)}" alt="${escapeHtml(cap)}"${dims} decoding="async" data-lightbox-img>`
        + `</button>`
        + (cap ? `<figcaption class="post-moment-cap">${escapeHtml(cap)}</figcaption>` : '')
        + `</figure>`;
    })
    .filter(Boolean)
    .join('');
  if (!figs) return '';
  return `<div class="post-moment-gallery ${countClass}" data-lang-only="${escapeHtml(lang)}">${figs}</div>`;
}

function renderTimelineCard(post, coverIndex, relRoot, siteRoot) {
  const cat = POST_CATEGORIES[post.category] || POST_CATEGORIES.social;
  const kind = post.kind === 'moment' ? 'moment' : 'article';
  const readZh = `约 ${post.reading_min} 分钟阅读`;
  const readEn = `${post.reading_min} min read`;
  const platformsHtml = renderBilingualPlatforms(post);

  if (kind === 'moment') {
    const galleryZh = Array.isArray(post.gallery) ? post.gallery : [];
    const galleryEn = Array.isArray(post.gallery_en) && post.gallery_en.length ? post.gallery_en : galleryZh;
    const galleryHtml = (galleryZh.length || galleryEn.length)
      ? `${renderMomentGallery(galleryZh, 'zh', relRoot, siteRoot)}${renderMomentGallery(galleryEn, 'en', relRoot, siteRoot)}`
      : '';
    const mediaBadgeHtml = post.media_type === 'video'
      ? `<span class="post-media-pill" data-zh="▶ 视频" data-en="▶ Video">▶ 视频</span>`
      : '';
    return `<article class="post-card post-card--moment" data-post-card data-post-kind="moment" data-post-cat="${escapeHtml(post.category)}">
            <div class="post-card-body">
              <div class="post-meta-row">
                <span class="post-cat-badge post-cat-badge--${escapeHtml(cat.id)}" data-zh="${escapeHtml(cat.zh)}" data-en="${escapeHtml(cat.en)}">${escapeHtml(cat.zh)}</span>
                ${mediaBadgeHtml}
                <time class="post-date post-date--inline" datetime="${escapeHtml(post.date)}">${escapeHtml(post.date)}</time>
              </div>
              <h2 class="post-card-title post-card-title--moment">
                <a href="./${escapeHtml(post.slug)}/" data-zh="${escapeHtml(post.title_zh)}" data-en="${escapeHtml(post.title_en)}">${escapeHtml(post.title_zh)}</a>
              </h2>
              <p class="post-card-summary" data-zh="${escapeHtml(post.summary_zh)}" data-en="${escapeHtml(post.summary_en)}">${escapeHtml(post.summary_zh)}</p>
              ${galleryHtml}
              ${platformsHtml}
              <div class="post-card-foot">
                <span class="post-read-more" data-i18n="posts_view_detail">查看详情 →</span>
              </div>
            </div>
          </article>`;
  }

  const coverSrc = post.cover ? resolveImageSrc(post.cover, relRoot) : '';
  const coverEnSrc = (post.cover && post.cover_en) ? resolveImageSrc(post.cover_en, relRoot) : '';
  const coverSrcAttrs = coverEnSrc
    ? ` data-src-zh="${escapeHtml(coverSrc)}" data-src-en="${escapeHtml(coverEnSrc)}"`
    : '';
  const coverDims = post.cover ? formatImgDimAttrs(post.cover, siteRoot) : '';
  const coverAltZh = post.cover_alt_zh || post.title_zh;
  const coverAltEn = post.cover_alt_en || post.title_en;
  const lazyAttr = coverIndex >= 3 ? ' loading="lazy"' : '';
  const coverHtml = coverSrc
    ? `<div class="post-card-cover">
              <img src="${escapeHtml(coverSrc)}"${coverSrcAttrs} alt="${escapeHtml(coverAltZh)}" data-alt-zh="${escapeHtml(coverAltZh)}" data-alt-en="${escapeHtml(coverAltEn)}"${coverDims}${lazyAttr} decoding="async">
            </div>`
    : '';
  return `<article class="post-card${coverSrc ? ' post-card--has-cover' : ''}" data-post-card data-post-kind="article" data-post-cat="${escapeHtml(post.category)}">
            ${coverHtml}
            <div class="post-card-body">
              <div class="post-meta-row">
                <span class="post-cat-badge post-cat-badge--${escapeHtml(cat.id)}" data-zh="${escapeHtml(cat.zh)}" data-en="${escapeHtml(cat.en)}">${escapeHtml(cat.zh)}</span>
                <span class="post-reading-time" data-zh="${escapeHtml(readZh)}" data-en="${escapeHtml(readEn)}">${escapeHtml(readZh)}</span>
                <time class="post-date post-date--inline" datetime="${escapeHtml(post.date)}">${escapeHtml(post.date)}</time>
              </div>
              <h2 class="post-card-title">
                <a href="./${escapeHtml(post.slug)}/" data-zh="${escapeHtml(post.title_zh)}" data-en="${escapeHtml(post.title_en)}">${escapeHtml(post.title_zh)}</a>
              </h2>
              <p class="post-card-summary" data-zh="${escapeHtml(post.summary_zh)}" data-en="${escapeHtml(post.summary_en)}">${escapeHtml(post.summary_zh)}</p>
              ${platformsHtml}
              <div class="post-card-foot">
                <span class="post-read-more" data-i18n="posts_read_more">阅读全文 →</span>
              </div>
            </div>
          </article>`;
}

export function renderPostsIndexPage(posts, siteRoot = DEFAULT_SITE_ROOT) {
  const relRoot = '../';
  const titleZh = '官方推送与社媒作品集 — Hikoo';
  const titleEn = 'Official Posts & Social Archive — Hikoo';
  const descZh = '按时间线收录希可工作室在各平台发布的深度长文、产品动态与多 AI 趣味实录，中英双语同步归档，支持 RSS 订阅。';
  const descEn = 'A chronological archive of Hikoo Studio’s longform articles, product updates, and multi-AI moments across platforms, in Chinese and English with RSS support.';

  // Group posts by date while preserving input order
  const dayGroups = [];
  const dayMap = new Map();
  for (const post of posts) {
    let group = dayMap.get(post.date);
    if (!group) {
      group = { date: post.date, items: [] };
      dayMap.set(post.date, group);
      dayGroups.push(group);
    }
    group.items.push(post);
  }

  let coverCounter = 0;
  const timelineHtml = dayGroups
    .map((group) => {
      const cal = formatCalendarMeta(group.date);
      const articles = group.items.filter((p) => p.kind !== 'moment');
      const moments = group.items.filter((p) => p.kind === 'moment');
      const countZh = moments.length ? `${group.items.length} 条` : `${group.items.length} 篇`;
      const countEn = `${group.items.length} ${group.items.length === 1 ? 'post' : 'posts'}`;
      const yearWeekZh = cal.weekdayZh ? `${cal.year} · ${cal.weekdayZh}` : cal.year;
      const yearWeekEn = cal.weekdayEn ? `${cal.year} · ${cal.weekdayEn}` : cal.year;
      const struckDates = [];
      for (const item of group.items) {
        if (item.date_struck && !struckDates.includes(item.date_struck)) {
          struckDates.push(item.date_struck);
        }
      }
      const struckHtml = struckDates
        .map((rawStruck) => {
          const sCal = formatCalendarMeta(rawStruck);
          return `<del class="timeline-struck-date" datetime="${escapeHtml(rawStruck)}">${escapeHtml(sCal.mdLabel)}</del>`;
        })
        .join('');
      const articleCardsHtml = articles
        .map((post) => {
          const idx = post.cover ? coverCounter++ : -1;
          return renderTimelineCard(post, idx, relRoot, siteRoot);
        })
        .join('\n          ');
      const momentsGridHtml = moments.length
        ? `<div class="timeline-moments-grid${moments.length === 1 ? ' timeline-moments-grid--single' : ''}" data-timeline-moments>
            ${moments.map((post) => renderTimelineCard(post, -1, relRoot, siteRoot)).join('\n            ')}
          </div>`
        : '';
      const dayBodyHtml = [articleCardsHtml, momentsGridHtml].filter(Boolean).join('\n          ');
      return `<section class="timeline-day" data-timeline-day="${escapeHtml(group.date)}" aria-label="${escapeHtml(group.date)}">
          <div class="timeline-date-col">
            <div class="timeline-date-sticky">
              <span class="timeline-dot" aria-hidden="true"></span>
              <div class="timeline-date-text">
                <time class="timeline-md" datetime="${escapeHtml(group.date)}">${escapeHtml(cal.mdLabel)}</time>
                ${struckHtml}
                <span class="timeline-year-row">
                  <span class="timeline-year" data-zh="${escapeHtml(yearWeekZh)}" data-en="${escapeHtml(yearWeekEn)}">${escapeHtml(yearWeekZh)}</span>
                  <span class="timeline-day-count" data-zh="${escapeHtml(countZh)}" data-en="${escapeHtml(countEn)}">${escapeHtml(countZh)}</span>
                </span>
              </div>
            </div>
          </div>
          <div class="timeline-day-cards">
            ${dayBodyHtml}
          </div>
        </section>`;
    })
    .join('\n        ');

  // Dynamic category filters: render only categories that have posts, and hide bar when <= 1 category exists
  const presentCats = Object.keys(POST_CATEGORIES).filter((id) => posts.some((p) => p.category === id));
  const filterHtml = presentCats.length >= 2
    ? `      <div class="posts-toolbar">
        <div id="posts-filter-bar" class="posts-filter-bar" role="group" data-i18n-aria="posts_filter_aria" aria-label="按类型筛选官方推送与作品">
          <button class="posts-filter-btn is-active" type="button" data-filter-cat="all" aria-pressed="true" data-i18n="posts_filter_all">全部</button>
          ${presentCats.map((id) => `<button class="posts-filter-btn" type="button" data-filter-cat="${escapeHtml(id)}" aria-pressed="false" data-i18n="posts_cat_${escapeHtml(id)}">${escapeHtml(POST_CATEGORIES[id].zh)}</button>`).join('\n          ')}
        </div>
      </div>

`
    : '';

  const totalCountZh = `共 ${posts.length} 篇作品 · ${dayGroups.length} 个发布日`;
  const totalCountEn = `${posts.length} ${posts.length === 1 ? 'post' : 'posts'} · ${dayGroups.length} ${dayGroups.length === 1 ? 'date' : 'dates'}`;

  return `<!DOCTYPE html>
<html lang="zh-CN" data-theme="light" data-lang="zh">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(titleZh)}</title>
  <meta name="description" content="${escapeHtml(descZh)}">
  <link rel="canonical" href="${SITE_ORIGIN}/posts/">
  <link rel="alternate" type="application/rss+xml" title="Hikoo Official Posts" href="./feed.xml">
  <link rel="icon" type="image/png" sizes="64x64" href="${relRoot}assets/favicon.png">
  <link rel="icon" type="image/svg+xml" href="${relRoot}assets/favicon.svg">
  <link rel="apple-touch-icon" sizes="180x180" href="${relRoot}assets/apple-touch-icon.png">
  <script src="${relRoot}assets/scripts/theme-init.js"></script>
  <link rel="stylesheet" href="${relRoot}assets/styles/tokens.css">
  <link rel="stylesheet" href="${relRoot}assets/styles/main.css">
  <link rel="stylesheet" href="${relRoot}assets/styles/docs-posts.css">
</head>
<body data-page="posts-index" data-title-zh="${escapeHtml(titleZh)}" data-title-en="${escapeHtml(titleEn)}" data-desc-zh="${escapeHtml(descZh)}" data-desc-en="${escapeHtml(descEn)}">
  <a class="skip-link" href="#main-content" data-i18n="nav_skip">跳至正文内容</a>

${renderHeader({ relRoot, activeHubTab: 'posts', showChapterDrawerBtn: false })}

  <main id="main-content" class="posts-shell">
    <div class="container">
      <header class="posts-masthead">
        <div class="posts-masthead-copy">
          <p class="section-kicker" data-i18n="posts_kicker">OFFICIAL ARCHIVE · 官方推送与作品集</p>
          <h1 class="posts-title" data-i18n="posts_title">官方推送与社媒作品集</h1>
          <p class="section-sub" data-i18n="posts_sub">按时间线收录希可工作室在各平台发布的深度长文、产品动态与多 AI 趣味实录，中英双语同步归档。</p>
        </div>
        <div class="posts-masthead-actions">
          <span class="posts-archive-stat" data-zh="${escapeHtml(totalCountZh)}" data-en="${escapeHtml(totalCountEn)}">${escapeHtml(totalCountZh)}</span>
          <a class="btn btn-secondary btn-sm" href="./feed.xml">
            <svg class="icon" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4.5 15.5A1 1 0 1 0 4.5 13.5A1 1 0 0 0 4.5 15.5Z" fill="currentColor"/><path d="M4 9.5A6.5 6.5 0 0 1 10.5 16M4 4.5A11.5 11.5 0 0 1 15.5 16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
            <span data-i18n="posts_rss_subscribe">订阅 RSS</span>
          </a>
        </div>
      </header>

${filterHtml}      <section class="posts-timeline" aria-label="Official posts timeline">
        ${timelineHtml}
      </section>

      <section id="posts-empty-state" class="posts-empty-card" hidden>
        <h2 class="posts-empty-title" data-i18n="posts_empty_title">该分类暂未发布作品</h2>
        <p class="posts-empty-desc" data-i18n="posts_empty_desc">可以先浏览全部时间线内容，或通过 RSS 订阅后续更新。</p>
        <button id="posts-empty-reset" class="btn btn-secondary btn-sm" type="button" data-i18n="posts_empty_reset">查看全部作品</button>
      </section>
    </div>
  </main>
  <script src="${relRoot}assets/scripts/content-lang-init.js"></script>

${renderFooter(relRoot)}

  <script type="module" src="${relRoot}assets/scripts/site-chrome.js"></script>
  <script type="module" src="${relRoot}assets/scripts/docs-posts.js"></script>
</body>
</html>
`;
}

export function renderPostDetailPage(post, posts, index, siteRoot = DEFAULT_SITE_ROOT) {
  const relRoot = '../../';
  const cat = POST_CATEGORIES[post.category];
  const zhRendered = renderMarkdown(post.body_zh, { relRoot, lang: 'zh', siteRoot });
  const enRendered = renderMarkdown(post.body_en, { relRoot, lang: 'en', siteRoot });
  const newerPost = index > 0 ? posts[index - 1] : null;
  const olderPost = index < posts.length - 1 ? posts[index + 1] : null;
  const canonicalUrl = `${SITE_ORIGIN}/posts/${post.slug}/`;
  const ogImage = resolveAbsoluteAssetUrl(post.cover || post.gallery?.[0]?.src || '', SITE_ORIGIN);
  const titleZh = `${post.title_zh} — Hikoo 官方推送`;
  const titleEn = `${post.title_en} — Hikoo Official Posts`;
  const readZh = `约 ${post.reading_min} 分钟阅读`;
  const readEn = `${post.reading_min} min read`;
  const coverSrc = post.cover ? resolveImageSrc(post.cover, relRoot) : '';
  const coverEnSrc = (post.cover && post.cover_en) ? resolveImageSrc(post.cover_en, relRoot) : '';
  const coverSrcAttrs = coverEnSrc
    ? ` data-src-zh="${escapeHtml(coverSrc)}" data-src-en="${escapeHtml(coverEnSrc)}"`
    : '';
  const coverDims = post.cover ? formatImgDimAttrs(post.cover, siteRoot) : '';
  const coverAltZh = post.cover_alt_zh || post.title_zh;
  const coverAltEn = post.cover_alt_en || post.title_en;
  const cal = formatCalendarMeta(post.date);
  const detailDateZh = cal.weekdayZh ? `${post.date} ${cal.weekdayZh}` : post.date;
  const detailDateEn = cal.weekdayEn ? `${post.date} ${cal.weekdayEn}` : post.date;
  const detailStruckHtml = post.date_struck
    ? `<del class="timeline-struck-date timeline-struck-date--inline" datetime="${escapeHtml(post.date_struck)}">${escapeHtml(post.date_struck)}</del>`
    : '';
  const coverFigureHtml = coverSrc
    ? `<figure class="post-cover-figure">
              <button class="doc-figure-trigger" type="button" data-lightbox-trigger data-i18n-aria="docs_lightbox_zoom" aria-label="点击放大查看图片">
                <img class="post-cover-img" src="${escapeHtml(coverSrc)}"${coverSrcAttrs} alt="${escapeHtml(coverAltZh)}" data-alt-zh="${escapeHtml(coverAltZh)}" data-alt-en="${escapeHtml(coverAltEn)}"${coverDims} decoding="async" data-lightbox-img>
              </button>
              <figcaption class="doc-figcaption" data-zh="${escapeHtml(coverAltZh)}" data-en="${escapeHtml(coverAltEn)}">${escapeHtml(coverAltZh)}</figcaption>
            </figure>`
    : '';
  const detailPlatformsHtml = renderBilingualPlatforms(post);
  const detailGalleryZh = post.kind === 'moment' && Array.isArray(post.gallery) ? post.gallery : [];
  const detailGalleryEn = post.kind === 'moment'
    ? (Array.isArray(post.gallery_en) && post.gallery_en.length ? post.gallery_en : detailGalleryZh)
    : [];
  const detailGalleryHtml = (detailGalleryZh.length || detailGalleryEn.length)
    ? `${renderMomentGallery(detailGalleryZh, 'zh', relRoot, siteRoot)}${renderMomentGallery(detailGalleryEn, 'en', relRoot, siteRoot)}`
    : '';
  const videoZhSrc = post.video ? resolveImageSrc(post.video, relRoot) : '';
  const videoEnSrc = post.video_en ? resolveImageSrc(post.video_en, relRoot) : videoZhSrc;
  const videoPosterSrc = post.video_poster ? resolveImageSrc(post.video_poster, relRoot) : '';
  const posterAttr = videoPosterSrc ? ` poster="${escapeHtml(videoPosterSrc)}"` : '';
  const videoCapZh = post.video_caption_zh || '';
  const videoCapEn = post.video_caption_en || videoCapZh;
  const detailVideoHtml = (videoZhSrc || videoEnSrc)
    ? [
        videoZhSrc
          ? `<figure class="post-video-figure" data-lang-only="zh">
              <video class="post-video-player" controls playsinline preload="metadata"${posterAttr} src="${escapeHtml(videoZhSrc)}"></video>
              ${videoCapZh ? `<figcaption class="doc-figcaption">${escapeHtml(videoCapZh)}</figcaption>` : ''}
            </figure>`
          : '',
        videoEnSrc
          ? `<figure class="post-video-figure" data-lang-only="en">
              <video class="post-video-player" controls playsinline preload="metadata"${posterAttr} src="${escapeHtml(videoEnSrc)}"></video>
              ${videoCapEn ? `<figcaption class="doc-figcaption">${escapeHtml(videoCapEn)}</figcaption>` : ''}
            </figure>`
          : '',
      ].filter(Boolean).join('\n            ')
    : '';

  const pagerHtml = (newerPost || olderPost)
    ? `<nav class="doc-pager" aria-label="Post pagination">
            ${newerPost ? `<a class="doc-pager-card" href="../${escapeHtml(newerPost.slug)}/"><span class="doc-pager-dir">← <span data-i18n="docs_prev_label">上一篇</span></span><span class="doc-pager-title" data-zh="${escapeHtml(newerPost.title_zh)}" data-en="${escapeHtml(newerPost.title_en)}">${escapeHtml(newerPost.title_zh)}</span></a>` : ''}
            ${olderPost ? `<a class="doc-pager-card doc-pager-card--next" href="../${escapeHtml(olderPost.slug)}/"><span class="doc-pager-dir"><span data-i18n="docs_next_label">下一篇</span> →</span><span class="doc-pager-title" data-zh="${escapeHtml(olderPost.title_zh)}" data-en="${escapeHtml(olderPost.title_en)}">${escapeHtml(olderPost.title_zh)}</span></a>` : ''}
          </nav>`
    : '';

  return `<!DOCTYPE html>
<html lang="zh-CN" data-theme="light" data-lang="zh">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(titleZh)}</title>
  <meta name="description" content="${escapeHtml(post.summary_zh)}">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <link rel="alternate" type="application/rss+xml" title="Hikoo Official Posts" href="../feed.xml">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Hikoo">
  <meta property="og:title" content="${escapeHtml(post.title_zh)}">
  <meta property="og:description" content="${escapeHtml(post.summary_zh)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${escapeHtml(ogImage)}">
  <meta property="article:published_time" content="${escapeHtml(post.date)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(post.title_zh)}">
  <meta name="twitter:description" content="${escapeHtml(post.summary_zh)}">
  <meta name="twitter:image" content="${escapeHtml(ogImage)}">
  <link rel="icon" type="image/png" sizes="64x64" href="${relRoot}assets/favicon.png">
  <link rel="icon" type="image/svg+xml" href="${relRoot}assets/favicon.svg">
  <link rel="apple-touch-icon" sizes="180x180" href="${relRoot}assets/apple-touch-icon.png">
  <script src="${relRoot}assets/scripts/theme-init.js"></script>
  <link rel="stylesheet" href="${relRoot}assets/styles/tokens.css">
  <link rel="stylesheet" href="${relRoot}assets/styles/main.css">
  <link rel="stylesheet" href="${relRoot}assets/styles/docs-posts.css">
</head>
<body data-page="post" data-title-zh="${escapeHtml(titleZh)}" data-title-en="${escapeHtml(titleEn)}" data-desc-zh="${escapeHtml(post.summary_zh)}" data-desc-en="${escapeHtml(post.summary_en)}">
  <a class="skip-link" href="#main-content" data-i18n="nav_skip">跳至正文内容</a>

${renderHeader({ relRoot, activeHubTab: 'posts', showChapterDrawerBtn: false })}

  <main id="main-content" class="docs-shell">
    <div class="docs-container">
      <div class="post-detail-grid">
        <div class="doc-main-col">
          <article class="doc-article-sheet">
            <div class="post-top-bar">
              <a class="post-back-link" href="../" data-i18n="posts_back_list">← 返回官方推送</a>
              <button id="btn-copy-post-link" class="post-copy-link-btn" type="button">
                <svg class="icon" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8.5 11.5L11.5 8.5M7 13L5.5 14.5A2.5 2.5 0 0 1 2 11L4.5 8.5A2.5 2.5 0 0 1 8 8.5M13 7L14.5 5.5A2.5 2.5 0 0 1 18 9L15.5 11.5A2.5 2.5 0 0 1 12 11.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
                <span data-copy-link-label data-i18n="posts_copy_link">复制原文链接</span>
              </button>
            </div>

            <header class="doc-header">
              <div class="post-meta-row">
                <time class="post-date" datetime="${escapeHtml(post.date)}" data-zh="${escapeHtml(detailDateZh)}" data-en="${escapeHtml(detailDateEn)}">${escapeHtml(detailDateZh)}</time>
                ${detailStruckHtml}
                <span class="post-cat-badge post-cat-badge--${escapeHtml(cat.id)}" data-zh="${escapeHtml(cat.zh)}" data-en="${escapeHtml(cat.en)}">${escapeHtml(cat.zh)}</span>
                <span class="post-reading-time" data-zh="${escapeHtml(readZh)}" data-en="${escapeHtml(readEn)}">${escapeHtml(readZh)}</span>
              </div>
              <h1 class="doc-title" data-zh="${escapeHtml(post.title_zh)}" data-en="${escapeHtml(post.title_en)}">${escapeHtml(post.title_zh)}</h1>
              <p class="doc-summary" data-zh="${escapeHtml(post.summary_zh)}" data-en="${escapeHtml(post.summary_en)}">${escapeHtml(post.summary_zh)}</p>
              ${detailPlatformsHtml}
            </header>

            ${coverFigureHtml}
            ${detailVideoHtml}
            ${detailGalleryHtml}

            <div id="doc-prose" class="doc-prose">
${zhRendered.html}
            </div>
          </article>

          ${pagerHtml}

          <aside class="post-cta-card">
            <p class="post-cta-kicker" data-i18n="posts_cta_kicker">GET STARTED · 立即体验与共建</p>
            <h2 class="post-cta-title" data-i18n="posts_cta_title">在本地桌面体验 Hikoo 桌面工作台，或逛逛开源配置市场</h2>
            <p class="post-cta-desc" data-i18n="posts_cta_desc">下载主应用与五大独立插件（含 SHA256 校验），或在开源市场直接取用现成的项目组蓝图、Skill 与 MCP 工具包。</p>
            <div class="post-cta-actions">
              <a class="btn btn-primary" href="${relRoot}download/" data-i18n="posts_cta_download">下载 Hikoo 桌面端 →</a>
              <a class="btn btn-secondary" href="https://hikoohq.com/market" data-i18n="posts_cta_market">浏览开源配置市场</a>
            </div>
          </aside>
        </div>

        <aside class="doc-toc-aside" data-i18n-aria="docs_toc_aria" aria-label="本页大纲目录">
          <p class="doc-toc-heading" data-i18n="docs_toc_heading">本页目录</p>
          <nav id="doc-toc-nav" data-i18n-aria="docs_toc_aria" aria-label="本页大纲目录">
            ${renderTocList(zhRendered.headings)}
          </nav>
        </aside>
      </div>
    </div>

    <template id="tpl-en-prose">${enRendered.html}</template>
    <template id="tpl-en-toc">${renderTocList(enRendered.headings)}</template>
  </main>
  <script src="${relRoot}assets/scripts/content-lang-init.js"></script>

${renderFooter(relRoot)}

  <script type="module" src="${relRoot}assets/scripts/site-chrome.js"></script>
  <script type="module" src="${relRoot}assets/scripts/docs-posts.js"></script>
</body>
</html>
`;
}

export function buildRssFeed(posts, siteOrigin = SITE_ORIGIN) {
  const selfUrl = `${siteOrigin}/posts/feed.xml`;
  const listUrl = `${siteOrigin}/posts/`;
  const lastBuild = posts.length
    ? new Date(`${posts[0].date}T00:00:00Z`).toUTCString()
    : new Date().toUTCString();

  const itemsXml = posts
    .map((post) => {
      const cat = POST_CATEGORIES[post.category];
      const url = `${siteOrigin}/posts/${post.slug}/`;
      const pubDate = new Date(`${post.date}T00:00:00Z`).toUTCString();
      const desc = `${post.summary_zh} / ${post.summary_en}`;
      return `    <item>
      <title>${escapeXml(post.title_zh)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <pubDate>${escapeXml(pubDate)}</pubDate>
      <category>${escapeXml(cat.zh)}</category>
      <description>${escapeXml(desc)}</description>
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Hikoo 官方推送 · Official Posts</title>
    <link>${escapeXml(listUrl)}</link>
    <description>Hikoo 桌面工作台版本发布、工程手记与工作室动态 / Release announcements, engineering notes, and updates from Hikoo.</description>
    <language>zh-CN</language>
    <lastBuildDate>${escapeXml(lastBuild)}</lastBuildDate>
    <atom:link href="${escapeXml(selfUrl)}" rel="self" type="application/rss+xml"/>
${itemsXml}
  </channel>
</rss>
`;
}

function loadDocs(siteRoot) {
  const dir = path.join(siteRoot, 'content', 'docs');
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort();
  const validGroups = new Set(DOC_GROUPS.map((g) => g.id));
  const seenSlugs = new Set();
  const docs = [];

  for (const filename of entries) {
    const full = path.join(dir, filename);
    const { meta, body } = parseFrontmatter(fs.readFileSync(full, 'utf8'), `content/docs/${filename}`);
    const { zh, en } = splitBilingualBody(body, `content/docs/${filename}`);
    for (const reqKey of ['slug', 'group', 'order', 'title_zh', 'title_en', 'summary_zh', 'summary_en']) {
      if (!meta[reqKey]) {
        throw new Error(`Missing required frontmatter "${reqKey}" in content/docs/${filename}`);
      }
    }
    if (!validGroups.has(meta.group)) {
      throw new Error(`Invalid doc group "${meta.group}" in content/docs/${filename}`);
    }
    if (seenSlugs.has(meta.slug)) {
      throw new Error(`Duplicate doc slug "${meta.slug}" in content/docs/${filename}`);
    }
    seenSlugs.add(meta.slug);
    docs.push({
      filename,
      slug: meta.slug,
      group: meta.group,
      order: Number.parseInt(meta.order, 10) || 0,
      title_zh: meta.title_zh,
      title_en: meta.title_en,
      summary_zh: meta.summary_zh,
      summary_en: meta.summary_en,
      body_zh: zh,
      body_en: en,
    });
  }

  const groupIndex = new Map(DOC_GROUPS.map((g, idx) => [g.id, idx]));
  docs.sort((a, b) => {
    const gDiff = (groupIndex.get(a.group) ?? 99) - (groupIndex.get(b.group) ?? 99);
    if (gDiff !== 0) return gDiff;
    if (a.order !== b.order) return a.order - b.order;
    return a.filename.localeCompare(b.filename);
  });

  return docs;
}

function parseBooleanMeta(val) {
  const normalized = normalizeScalarMeta(val).toLowerCase();
  return normalized === 'true' || normalized === 'yes' || normalized === '1';
}

function loadPosts(siteRoot) {
  const dir = path.join(siteRoot, 'content', 'posts');
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort();
  const seenSlugs = new Set();
  const posts = [];

  for (const filename of entries) {
    const full = path.join(dir, filename);
    const { meta, body } = parseFrontmatter(fs.readFileSync(full, 'utf8'), `content/posts/${filename}`);
    const { zh, en } = splitBilingualBody(body, `content/posts/${filename}`);
    for (const reqKey of ['slug', 'date', 'category', 'title_zh', 'title_en', 'summary_zh', 'summary_en']) {
      if (!normalizeScalarMeta(meta[reqKey])) {
        throw new Error(`Missing required frontmatter "${reqKey}" in content/posts/${filename}`);
      }
    }
    const slug = normalizeScalarMeta(meta.slug);
    const date = normalizeScalarMeta(meta.date);
    const dateStruck = normalizeScalarMeta(meta.date_struck);
    const category = normalizeScalarMeta(meta.category);
    const kind = normalizeScalarMeta(meta.kind) || 'article';
    const hidden = parseBooleanMeta(meta.hidden);
    const cover = normalizeScalarMeta(meta.cover);
    const coverEn = normalizeScalarMeta(meta.cover_en);

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new Error(`Invalid post date "${date}" in content/posts/${filename} (expected YYYY-MM-DD)`);
    }
    if (dateStruck && !/^\d{4}-\d{2}-\d{2}$/.test(dateStruck)) {
      throw new Error(`Invalid post date_struck "${dateStruck}" in content/posts/${filename} (expected YYYY-MM-DD)`);
    }
    if (!Object.prototype.hasOwnProperty.call(POST_CATEGORIES, category)) {
      throw new Error(`Invalid post category "${category}" in content/posts/${filename}`);
    }
    if (!POST_KINDS.has(kind)) {
      throw new Error(`Invalid post kind "${kind}" in content/posts/${filename} (expected article or moment)`);
    }
    if (seenSlugs.has(slug)) {
      throw new Error(`Duplicate post slug "${slug}" in content/posts/${filename}`);
    }
    seenSlugs.add(slug);
    if (cover && !resolveImageSrc(cover, '../')) {
      throw new Error(`Invalid cover URL "${cover}" in content/posts/${filename}`);
    }
    if (coverEn && !resolveImageSrc(coverEn, '../')) {
      throw new Error(`Invalid cover_en URL "${coverEn}" in content/posts/${filename}`);
    }
    const parsedMin = Number.parseInt(normalizeScalarMeta(meta.reading_min), 10);
    const parsedOrder = Number.parseInt(normalizeScalarMeta(meta.order), 10);
    posts.push({
      filename,
      slug,
      date,
      date_struck: dateStruck,
      order: Number.isFinite(parsedOrder) ? parsedOrder : 0,
      hidden,
      kind,
      media_type: normalizeScalarMeta(meta.media_type),
      category,
      reading_min: Number.isFinite(parsedMin) && parsedMin > 0 ? parsedMin : estimateReadingMinutes(zh, en),
      cover,
      cover_en: coverEn,
      cover_alt_zh: normalizeScalarMeta(meta.cover_alt_zh),
      cover_alt_en: normalizeScalarMeta(meta.cover_alt_en),
      video: normalizeScalarMeta(meta.video),
      video_en: normalizeScalarMeta(meta.video_en),
      video_poster: normalizeScalarMeta(meta.video_poster),
      video_caption_zh: normalizeScalarMeta(meta.video_caption_zh),
      video_caption_en: normalizeScalarMeta(meta.video_caption_en),
      platforms_zh: parsePlatformEntries(meta.platforms_zh),
      platforms_en: parsePlatformEntries(meta.platforms_en),
      gallery: parseGalleryEntries(meta.gallery),
      gallery_en: parseGalleryEntries(meta.gallery_en),
      title_zh: normalizeScalarMeta(meta.title_zh),
      title_en: normalizeScalarMeta(meta.title_en),
      summary_zh: normalizeScalarMeta(meta.summary_zh),
      summary_en: normalizeScalarMeta(meta.summary_en),
      body_zh: zh,
      body_en: en,
    });
  }

  // Reverse chronological by date, then descending same-day order, then reverse filename
  posts.sort((a, b) => {
    const dDiff = b.date.localeCompare(a.date);
    if (dDiff !== 0) return dDiff;
    const oDiff = (b.order ?? 0) - (a.order ?? 0);
    if (oDiff !== 0) return oDiff;
    return b.filename.localeCompare(a.filename);
  });

  return posts;
}

function collectDiskFiles(rootDir, baseRel, out = new Set()) {
  if (!fs.existsSync(rootDir)) return out;
  for (const entry of fs.readdirSync(rootDir, { withFileTypes: true })) {
    if (entry.name === '.DS_Store') continue;
    const rel = path.posix.join(baseRel, entry.name);
    const full = path.join(rootDir, entry.name);
    if (entry.isDirectory()) {
      collectDiskFiles(full, rel, out);
    } else if (entry.isFile()) {
      out.add(rel);
    }
  }
  return out;
}

export function renderContent({ siteRoot = DEFAULT_SITE_ROOT, checkOnly = false } = {}) {
  const docs = loadDocs(siteRoot);
  const posts = loadPosts(siteRoot);
  const visiblePosts = posts.filter((p) => !p.hidden);
  const expected = new Map();

  for (let i = 0; i < docs.length; i += 1) {
    const doc = docs[i];
    const relOut = doc.slug === 'index' ? 'docs/index.html' : `docs/${doc.slug}/index.html`;
    expected.set(relOut, renderDocPage(doc, docs, i, siteRoot));
  }

  expected.set('posts/index.html', renderPostsIndexPage(visiblePosts, siteRoot));
  for (let i = 0; i < visiblePosts.length; i += 1) {
    const post = visiblePosts[i];
    expected.set(`posts/${post.slug}/index.html`, renderPostDetailPage(post, visiblePosts, i, siteRoot));
  }
  expected.set('posts/feed.xml', buildRssFeed(visiblePosts));

  if (checkOnly) {
    const diffs = [];
    const diskFiles = new Set();
    collectDiskFiles(path.join(siteRoot, 'docs'), 'docs', diskFiles);
    collectDiskFiles(path.join(siteRoot, 'posts'), 'posts', diskFiles);

    for (const [relPath, content] of expected.entries()) {
      const fullPath = path.join(siteRoot, relPath);
      if (!fs.existsSync(fullPath)) {
        diffs.push(`Missing generated file: ${relPath}`);
      } else if (fs.readFileSync(fullPath, 'utf8') !== content) {
        diffs.push(`Out-of-date generated file: ${relPath}`);
      }
      diskFiles.delete(relPath);
    }
    for (const extra of diskFiles) {
      diffs.push(`Stale generated file on disk: ${extra}`);
    }
    return {
      ok: diffs.length === 0,
      diffs,
      docCount: docs.length,
      postCount: visiblePosts.length,
      totalPostCount: posts.length,
      hiddenPostCount: posts.length - visiblePosts.length,
      fileCount: expected.size,
    };
  }

  fs.rmSync(path.join(siteRoot, 'docs'), { recursive: true, force: true });
  fs.rmSync(path.join(siteRoot, 'posts'), { recursive: true, force: true });

  for (const [relPath, content] of expected.entries()) {
    const fullPath = path.join(siteRoot, relPath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content, 'utf8');
  }

  return {
    ok: true,
    diffs: [],
    docCount: docs.length,
    postCount: visiblePosts.length,
    totalPostCount: posts.length,
    hiddenPostCount: posts.length - visiblePosts.length,
    fileCount: expected.size,
    files: Array.from(expected.keys()),
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const checkOnly = process.argv.includes('--check');
  const res = renderContent({ checkOnly });
  if (!res.ok) {
    console.error(`[render-content] DRIFT DETECTED (${res.diffs.length} issue(s)):`);
    for (const diff of res.diffs) {
      console.error(`  - ${diff}`);
    }
    process.exit(1);
  }
  const verb = checkOnly ? 'OK (in sync)' : 'Generated';
  const hiddenSuffix = res.hiddenPostCount > 0 ? ` (${res.totalPostCount} total, ${res.hiddenPostCount} hidden)` : '';
  console.log(`[render-content] ${verb} — ${res.docCount} docs, ${res.postCount} visible posts${hiddenSuffix} + feed.xml (${res.fileCount} files).`);
}
