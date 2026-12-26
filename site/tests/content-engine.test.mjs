import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  DEFAULT_SITE_ROOT,
  buildRssFeed,
  parseFrontmatter,
  parseImageDimensionsFromBuffer,
  readImageDimensions,
  renderContent,
  renderInline,
  renderMarkdown,
  renderPostDetailPage,
  renderPostsIndexPage,
  resolveAbsoluteAssetUrl,
  splitBilingualBody,
} from '../scripts/render-content.mjs';

test('parseFrontmatter and splitBilingualBody parse valid bilingual markdown', () => {
  const sample = `---
slug: demo
title_zh: 示例标题
title_en: Demo Title
---

中文段落

<!-- lang:en -->

English paragraph
`;
  const { meta, body } = parseFrontmatter(sample, 'sample.md');
  assert.equal(meta.slug, 'demo');
  assert.equal(meta.title_zh, '示例标题');
  assert.equal(meta.title_en, 'Demo Title');

  const { zh, en } = splitBilingualBody(body, 'sample.md');
  assert.equal(zh, '中文段落');
  assert.equal(en, 'English paragraph');
});

test('renderMarkdown handles heading anchors, code copy blocks, scrollable tables, callouts, and link policies', () => {
  const md = `## 安装步骤 {#install-steps}

点击 [下载中心](/download/) 或 [开源市场](https://hikoohq.com/market) 或 [GitHub](https://github.com/hikoohq/hikoo)。

> [!TIP]
> 本机目录 \`~/.hikoo\` 可随时备份。

| 项目 | 值 |
| --- | --- |
| 版本 | \`v0.1.3\` |

\`\`\`bash
shasum -a 256 Hikoo-darwin-arm64.dmg
\`\`\`
`;
  const { html, headings } = renderMarkdown(md, { relRoot: '../../', lang: 'zh' });
  assert.equal(headings.length, 1);
  assert.deepEqual(headings[0], { level: 2, id: 'install-steps', text: '安装步骤' });

  // Explicit heading anchor
  assert.match(html, /<h2 id="install-steps">/);
  assert.match(html, /class="doc-heading-anchor" href="#install-steps"/);

  // Relative internal link resolved cleanly
  assert.match(html, /<a href="\.\.\/\.\.\/download\/">下载中心<\/a>/);
  // Cross-site hikoohq.com link stays in current tab (no target="_blank")
  assert.match(html, /<a href="https:\/\/hikoohq\.com\/market">开源市场<\/a>/);
  // External GitHub link opens safely in new tab
  assert.match(html, /<a href="https:\/\/github\.com\/hikoohq\/hikoo" target="_blank" rel="noopener noreferrer">GitHub<\/a>/);

  // Callout, scrollable table, code block copy button
  assert.match(html, /class="doc-callout doc-callout--tip"/);
  assert.match(html, /class="doc-table-wrap"><table class="doc-table">/);
  assert.match(html, /class="doc-copy-btn" type="button" data-copy-code>复制<\/button>/);
});

test('buildRssFeed emits valid RSS 2.0 XML with escaped fields', () => {
  const xml = buildRssFeed([
    {
      slug: 'test-post',
      date: '2026-12-20',
      category: 'release',
      title_zh: 'Hikoo & v0.1.3 <Release>',
      summary_zh: '中文摘要',
      summary_en: 'English summary',
    },
  ]);
  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(xml, /<rss version="2\.0" xmlns:atom="http:\/\/www\.w3\.org\/2005\/Atom">/);
  assert.match(xml, /<title>Hikoo &amp; v0\.1\.3 &lt;Release&gt;<\/title>/);
  assert.match(xml, /<link>https:\/\/asai\.ink\/posts\/test-post\/<\/link>/);
  assert.match(xml, /<guid isPermaLink="true">https:\/\/asai\.ink\/posts\/test-post\/<\/guid>/);
  assert.match(xml, /<pubDate>Sun, 20 Dec 2026 00:00:00 GMT<\/pubDate>/);
});

test('renderMarkdown and renderInline render standalone figures, inline images before links, and reject unsafe schemes', () => {
  const md = `## 图文示例 {#visual-demo}

![主应用实景](/assets/showcase/hikoo-main-day.webp "如AI所书实机画面")

![外链图](https://asai.ink/assets/showcase/gate-standalone-day.webp)

![恶意图](javascript:alert(1))

行内徽章 ![小图](/assets/favicon.png) 与 [普通链接](/download/) 同行。
`;
  const { html } = renderMarkdown(md, { relRoot: '../../', lang: 'zh' });
  // Standalone figure with title caption, intrinsic width/height, eager decode (no lazy) & lightbox hook
  assert.match(html, /<figure class="doc-figure"><button class="doc-figure-trigger" type="button" data-lightbox-trigger/);
  assert.match(html, /<img class="doc-figure-img" src="\.\.\/\.\.\/assets\/showcase\/hikoo-main-day\.webp" alt="主应用实景" width="\d+" height="\d+" decoding="async" data-lightbox-img>/);
  assert.doesNotMatch(html, /class="doc-figure-img"[^>]*loading="lazy"/);
  assert.match(html, /<figcaption class="doc-figcaption">如AI所书实机画面<\/figcaption><\/figure>/);

  // External https image allowed
  assert.match(html, /src="https:\/\/asai\.ink\/assets\/showcase\/gate-standalone-day\.webp"/);
  // Unsafe javascript: scheme stripped
  assert.doesNotMatch(html, /javascript:alert/);

  // Inline image parsed BEFORE link regex (zero "!<a href" corruption)
  assert.doesNotMatch(html, /!<a\b/);
  assert.match(html, /<img class="doc-inline-img" src="\.\.\/\.\.\/assets\/favicon\.png" alt="小图" width="\d+" height="\d+" decoding="async" data-lightbox-img>/);
  assert.match(html, /<a href="\.\.\/\.\.\/download\/">普通链接<\/a>/);

  // Direct renderInline check
  const inlineOut = renderInline('见 ![示例](/assets/favicon.png) 和 [文档](/docs/)', { relRoot: '../' });
  assert.doesNotMatch(inlineOut, /!<a\b/);
  assert.match(inlineOut, /src="\.\.\/assets\/favicon\.png"/);
  assert.match(inlineOut, /href="\.\.\/docs\/"/);

  // Pure-buffer dimension parser: real WebP/PNG + synthetic JPEG SOF0
  const webpDims = readImageDimensions('/assets/showcase/hikoo-main-day.webp');
  assert.ok(webpDims && webpDims.width > 0 && webpDims.height > 0);
  const pngDims = readImageDimensions('/assets/favicon.png');
  assert.deepEqual(pngDims, { width: 64, height: 64 });
  const fakeJpeg = Buffer.from([
    0xff, 0xd8, 0xff, 0xe0, 0x00, 0x04, 0x00, 0x00,
    0xff, 0xc0, 0x00, 0x0b, 0x08, 0x02, 0x58, 0x03, 0x20, 0x03, 0x01, 0x11, 0x00,
    0xff, 0xd9,
  ]);
  assert.deepEqual(parseImageDimensionsFromBuffer(fakeJpeg), { width: 800, height: 600 });
});

test('post cover frontmatter renders 16:9 thumbnail, detail cover, and og:image while degrading cleanly without cover', () => {
  const withCover = {
    slug: 'with-cover',
    date: '2026-12-20',
    category: 'release',
    reading_min: 4,
    cover: '/assets/showcase/path-standalone-day.webp',
    cover_alt_zh: '中文封面图注',
    cover_alt_en: 'English cover caption',
    title_zh: '带封面文章',
    title_en: 'Post With Cover',
    summary_zh: '摘要',
    summary_en: 'Summary',
    body_zh: '正文',
    body_en: 'Body',
  };
  const withoutCover = {
    slug: 'no-cover',
    date: '2026-12-18',
    category: 'studio',
    reading_min: 3,
    cover: '',
    cover_alt_zh: '',
    cover_alt_en: '',
    title_zh: '纯文字文章',
    title_en: 'Text Only Post',
    summary_zh: '纯文字摘要',
    summary_en: 'Text only summary',
    body_zh: '正文',
    body_en: 'Body',
  };

  const listHtml = renderPostsIndexPage([withCover, withoutCover]);
  assert.match(listHtml, /class="post-card post-card--has-cover"/);
  assert.match(listHtml, /class="post-card-cover"[\s\S]*src="\.\.\/assets\/showcase\/path-standalone-day\.webp"[\s\S]*data-alt-en="English cover caption" width="\d+" height="\d+" loading="lazy" decoding="async"/);
  // No-cover post keeps pure typographic card without empty cover box
  assert.match(listHtml, /class="post-card" data-post-card data-post-cat="studio"/);

  const detailWith = renderPostDetailPage(withCover, [withCover, withoutCover], 0);
  assert.match(detailWith, /property="og:image" content="https:\/\/asai\.ink\/assets\/showcase\/path-standalone-day\.webp"/);
  assert.match(detailWith, /name="twitter:image" content="https:\/\/asai\.ink\/assets\/showcase\/path-standalone-day\.webp"/);
  assert.match(detailWith, /class="post-cover-figure"[\s\S]*src="\.\.\/\.\.\/assets\/showcase\/path-standalone-day\.webp"[\s\S]*width="\d+" height="\d+" decoding="async"/);

  const detailWithout = renderPostDetailPage(withoutCover, [withCover, withoutCover], 1);
  assert.match(detailWithout, /property="og:image" content="https:\/\/asai\.ink\/assets\/showcase\/hikoo-main-day\.webp"/);
  assert.doesNotMatch(detailWithout, /class="post-cover-figure"/);
  assert.equal(resolveAbsoluteAssetUrl(''), 'https://asai.ink/assets/showcase/hikoo-main-day.webp');

  // Optional cover_en emits data-src-zh / data-src-en on both index & detail without breaking posts lacking cover_en
  assert.doesNotMatch(listHtml, /data-src-en=/);
  assert.doesNotMatch(detailWith, /data-src-en=/);

  const withBilingualCover = {
    ...withCover,
    cover_en: '/assets/showcase/hikoo-main-day.webp',
  };
  const biListHtml = renderPostsIndexPage([withBilingualCover, withoutCover]);
  assert.match(biListHtml, /src="\.\.\/assets\/showcase\/path-standalone-day\.webp" data-src-zh="\.\.\/assets\/showcase\/path-standalone-day\.webp" data-src-en="\.\.\/assets\/showcase\/hikoo-main-day\.webp"/);

  const biDetailHtml = renderPostDetailPage(withBilingualCover, [withBilingualCover, withoutCover], 0);
  assert.match(biDetailHtml, /src="\.\.\/\.\.\/assets\/showcase\/path-standalone-day\.webp" data-src-zh="\.\.\/\.\.\/assets\/showcase\/path-standalone-day\.webp" data-src-en="\.\.\/\.\.\/assets\/showcase\/hikoo-main-day\.webp"/);
});

test('generated site/docs and site/posts are strictly in sync with site/content sources', () => {
  const result = renderContent({ checkOnly: true });
  assert.equal(result.ok, true, `Content drift detected:\n${result.diffs.join('\n')}`);
  assert.equal(result.docCount, 7);
  assert.equal(result.postCount, 5);
});

test('all bilingual docs and posts maintain identical heading anchors across zh and en (with synthetic drift counterexample)', () => {
  const collectHeadingSignature = (md, lang) => {
    const { headings } = renderMarkdown(md, { relRoot: '../../', lang });
    return headings.map((h) => `${h.level}:${h.id}`);
  };

  const docsDir = path.join(DEFAULT_SITE_ROOT, 'content', 'docs');
  const postsDir = path.join(DEFAULT_SITE_ROOT, 'content', 'posts');
  const docFiles = fs.readdirSync(docsDir).filter((f) => f.endsWith('.md')).sort();
  const postFiles = fs.readdirSync(postsDir).filter((f) => f.endsWith('.md')).sort();

  assert.equal(docFiles.length, 7);
  assert.equal(postFiles.length, 5);

  for (const [dir, files] of [[docsDir, docFiles], [postsDir, postFiles]]) {
    for (const file of files) {
      const raw = fs.readFileSync(path.join(dir, file), 'utf8');
      const { body } = parseFrontmatter(raw, file);
      const { zh, en } = splitBilingualBody(body, file);
      const zhSig = collectHeadingSignature(zh, 'zh');
      const enSig = collectHeadingSignature(en, 'en');
      assert.ok(zhSig.length > 0, `Expected at least one heading in ${file}`);
      assert.deepEqual(zhSig, enSig, `Bilingual heading anchor mismatch in ${file}`);
    }
  }

  // Synthetic counterexample: omitting or misspelling an explicit {#anchor} on one side breaks parity
  const driftedZh = collectHeadingSignature('## 安装说明\n\n### 核对摘要 {#verify}', 'zh');
  const driftedEn = collectHeadingSignature('## Install Guide {#install}\n\n### Verify Hash {#verify-typo}', 'en');
  assert.notDeepEqual(driftedZh, driftedEn);
});

test('malformed frontmatter, invalid bilingual separators, missing required fields, and duplicate slugs throw deterministically', () => {
  assert.throws(
    () => parseFrontmatter('Plain markdown without frontmatter', 'no-fm.md'),
    /Missing YAML frontmatter/,
  );

  assert.throws(
    () => splitBilingualBody('只有中文正文，缺少英文分隔符', 'missing-sep.md'),
    /Expected exactly one "<!-- lang:en -->" separator/,
  );

  assert.throws(
    () => splitBilingualBody('中文\n\n<!-- lang:en -->\n\nEnglish\n\n<!-- lang:en -->\n\nExtra', 'double-sep.md'),
    /Expected exactly one "<!-- lang:en -->" separator/,
  );

  // Fixture 1: missing required frontmatter field in renderContent()
  const missingFieldRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'hikoo-content-missing-'));
  try {
    const docsDir = path.join(missingFieldRoot, 'content', 'docs');
    fs.mkdirSync(docsDir, { recursive: true });
    fs.writeFileSync(
      path.join(docsDir, '01-missing.md'),
      `---
slug: missing-field
group: getting-started
order: 10
title_zh: 缺少字段
title_en: Missing Field
summary_zh: 仅有中文摘要
---

中文正文

<!-- lang:en -->

English body
`,
      'utf8',
    );
    assert.throws(
      () => renderContent({ siteRoot: missingFieldRoot, checkOnly: true }),
      /Missing required frontmatter "summary_en"/,
    );
  } finally {
    fs.rmSync(missingFieldRoot, { recursive: true, force: true });
  }

  // Fixture 2: duplicate doc slug in renderContent()
  const dupDocRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'hikoo-content-dupdoc-'));
  try {
    const docsDir = path.join(dupDocRoot, 'content', 'docs');
    fs.mkdirSync(docsDir, { recursive: true });
    const makeDoc = (order) => `---
slug: duplicate-doc
group: getting-started
order: ${order}
title_zh: 重复文档
title_en: Duplicate Doc
summary_zh: 摘要
summary_en: Summary
---

## 标题 {#same}

<!-- lang:en -->

## Heading {#same}
`;
    fs.writeFileSync(path.join(docsDir, '01-a.md'), makeDoc(10), 'utf8');
    fs.writeFileSync(path.join(docsDir, '02-b.md'), makeDoc(20), 'utf8');
    assert.throws(
      () => renderContent({ siteRoot: dupDocRoot, checkOnly: true }),
      /Duplicate doc slug "duplicate-doc"/,
    );
  } finally {
    fs.rmSync(dupDocRoot, { recursive: true, force: true });
  }

  // Fixture 3: duplicate post slug in renderContent()
  const dupPostRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'hikoo-content-duppost-'));
  try {
    const postsDir = path.join(dupPostRoot, 'content', 'posts');
    fs.mkdirSync(postsDir, { recursive: true });
    const makePost = (date) => `---
slug: duplicate-post
date: ${date}
category: engineering
title_zh: 重复文章
title_en: Duplicate Post
summary_zh: 摘要
summary_en: Summary
---

## 章节 {#sec}

<!-- lang:en -->

## Section {#sec}
`;
    fs.writeFileSync(path.join(postsDir, '2026-12-24-a.md'), makePost('2026-12-24'), 'utf8');
    fs.writeFileSync(path.join(postsDir, '2026-12-25-b.md'), makePost('2026-12-25'), 'utf8');
    assert.throws(
      () => renderContent({ siteRoot: dupPostRoot, checkOnly: true }),
      /Duplicate post slug "duplicate-post"/,
    );
  } finally {
    fs.rmSync(dupPostRoot, { recursive: true, force: true });
  }
});
