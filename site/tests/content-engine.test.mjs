import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  DEFAULT_SITE_ROOT,
  buildRssFeed,
  formatCalendarMeta,
  parseFrontmatter,
  parseGalleryEntries,
  parseImageDimensionsFromBuffer,
  parsePlatformEntries,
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
  // First 3 cover cards decode eagerly (no loading="lazy") to avoid above-the-fold blank flashes
  assert.match(listHtml, /class="post-card-cover"[\s\S]*src="\.\.\/assets\/showcase\/path-standalone-day\.webp"[\s\S]*data-alt-en="English cover caption" width="\d+" height="\d+" decoding="async"/);
  assert.doesNotMatch(listHtml, /class="post-card-cover"[\s\S]*loading="lazy"/);
  // No-cover post keeps pure typographic card without empty cover box
  assert.match(listHtml, /class="post-card" data-post-card data-post-kind="article" data-post-cat="studio"/);

  // 4th cover card opts into loading="lazy"
  const fourCovers = [0, 1, 2, 3].map((i) => ({ ...withCover, slug: `cover-${i}`, date: `2026-12-2${i}` }));
  const lazyListHtml = renderPostsIndexPage(fourCovers);
  assert.equal((lazyListHtml.match(/loading="lazy"/g) || []).length, 1);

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

test('timeline groups by date, supports kind=moment galleries & safe platform links, and hides empty filter bars', () => {
  const sample = `---
slug: ai-debate
date: 2026-12-25
order: 20
kind: moment
category: moment
title_zh: 群里吵起来了
title_en: The AI Group Debate
summary_zh: 大龙女和猫猫在群里互怼实录
summary_en: Dragon and Hachimi debating in the group chat
platforms_zh:
  - 小红书 | https://www.xiaohongshu.com/explore/demo
  - 微信公众号
  - 恶意平台 | javascript:alert(1)
platforms_en:
  - Reddit | https://www.reddit.com/r/LocalLLaMA/
gallery:
  - /assets/showcase/hikoo-main-day.webp | 现场截图
---

中文切片

<!-- lang:en -->

English moment
`;
  const { meta } = parseFrontmatter(sample, 'moment.md');
  assert.deepEqual(meta.platforms_zh, [
    '小红书 | https://www.xiaohongshu.com/explore/demo',
    '微信公众号',
    '恶意平台 | javascript:alert(1)',
  ]);

  const parsedPlatforms = parsePlatformEntries(meta.platforms_zh);
  assert.deepEqual(parsedPlatforms, [
    { label: '小红书', url: 'https://www.xiaohongshu.com/explore/demo' },
    { label: '微信公众号', url: '' },
    { label: '恶意平台', url: '' },
  ]);

  const parsedGallery = parseGalleryEntries(meta.gallery);
  assert.deepEqual(parsedGallery, [{ src: '/assets/showcase/hikoo-main-day.webp', caption: '现场截图' }]);

  const momentPost = {
    slug: 'ai-debate',
    date: '2026-12-25',
    order: 20,
    kind: 'moment',
    category: 'moment',
    reading_min: 2,
    cover: '',
    cover_en: '',
    cover_alt_zh: '',
    cover_alt_en: '',
    platforms_zh: parsedPlatforms,
    platforms_en: parsePlatformEntries(meta.platforms_en),
    gallery: parsedGallery,
    gallery_en: [],
    title_zh: '群里吵起来了',
    title_en: 'The AI Group Debate',
    summary_zh: '大龙女和猫猫在群里互怼实录',
    summary_en: 'Dragon and Hachimi debating in the group chat',
    body_zh: '中文切片',
    body_en: 'English moment',
  };
  const articleSameDay = {
    slug: 'same-day-article',
    date: '2026-12-25',
    order: 10,
    kind: 'article',
    category: 'social',
    reading_min: 6,
    cover: '/assets/showcase/path-standalone-day.webp',
    cover_en: '',
    cover_alt_zh: '',
    cover_alt_en: '',
    platforms_zh: [],
    platforms_en: [],
    gallery: [],
    gallery_en: [],
    title_zh: '同日长文',
    title_en: 'Same Day Longform',
    summary_zh: '长文摘要',
    summary_en: 'Longform summary',
    body_zh: '正文',
    body_en: 'Body',
  };

  // Single category hides redundant filter bar
  const singleCatHtml = renderPostsIndexPage([articleSameDay]);
  assert.doesNotMatch(singleCatHtml, /id="posts-filter-bar"/);

  // Two posts on same date collapse into 1 timeline-day group: article full-width above, moments grouped below
  const secondMoment = { ...momentPost, slug: 'm2', media_type: 'video', order: 15 };
  const timelineHtml = renderPostsIndexPage([momentPost, secondMoment, articleSameDay]);
  assert.equal((timelineHtml.match(/data-timeline-day="2026-12-25"/g) || []).length, 1);
  assert.match(timelineHtml, /data-zh="3 条" data-en="3 posts"/);
  assert.match(timelineHtml, /class="timeline-moments-grid" data-timeline-moments/);
  assert.match(timelineHtml, /class="post-media-pill"/);
  assert.match(timelineHtml, /data-filter-cat="social"/);
  assert.match(timelineHtml, /data-filter-cat="moment"/);
  assert.doesNotMatch(timelineHtml, /data-filter-cat="studio"/);
  assert.match(timelineHtml, /class="post-card post-card--moment"/);
  assert.match(timelineHtml, /class="post-moment-gallery post-moment-gallery--n1"/);
  assert.match(timelineHtml, /href="https:\/\/www\.xiaohongshu\.com\/explore\/demo"/);
  assert.match(timelineHtml, /href="https:\/\/www\.reddit\.com\/r\/LocalLLaMA\/"/);
  assert.doesNotMatch(timelineHtml, /javascript:alert/);

  // Moment detail falls back og:image to gallery[0] when cover is omitted
  const momentDetail = renderPostDetailPage(momentPost, [momentPost, articleSameDay], 0);
  assert.match(momentDetail, /property="og:image" content="https:\/\/asai\.ink\/assets\/showcase\/hikoo-main-day\.webp"/);

  // Calendar weekday & optional struck date formatting (UTC deterministic)
  const mon = formatCalendarMeta('2026-12-28');
  assert.equal(mon.weekdayZh, '周一');
  assert.equal(mon.weekdayEn, 'Mon');
  const wed = formatCalendarMeta('2026-12-23');
  assert.equal(wed.weekdayZh, '周三');
  assert.equal(wed.weekdayEn, 'Wed');
  const struckHtml = renderPostsIndexPage([{ ...articleSameDay, date: '2026-12-23', date_struck: '2026-12-21' }]);
  assert.match(struckHtml, /data-zh="2026 · 周三" data-en="2026 · Wed"/);
  assert.match(struckHtml, /<time class="timeline-md" datetime="2026-12-23">12 \/ 23<\/time>\s*<del class="timeline-struck-date" datetime="2026-12-21">12 \/ 21<\/del>/);
});

test('generated site/docs and site/posts are strictly in sync with site/content sources', () => {
  const result = renderContent({ checkOnly: true });
  assert.equal(result.ok, true, `Content drift detected:\n${result.diffs.join('\n')}`);
  assert.equal(result.docCount, 7);
  assert.equal(result.postCount, 2);
  assert.equal(result.totalPostCount, 26);
  assert.equal(result.hiddenPostCount, 24);
});

test('hidden: true excludes posts from index, detail pages, prev/next pager, and feed while still validating source metadata and slugs', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'hikoo-content-hidden-'));
  try {
    const postsDir = path.join(tmpRoot, 'content', 'posts');
    fs.mkdirSync(postsDir, { recursive: true });
    const makePost = ({ slug, date, hidden = '' }) => `---
slug: ${slug}
date: ${date}
${hidden ? `hidden: ${hidden}\n` : ''}category: social
title_zh: 标题 ${slug}
title_en: Title ${slug}
summary_zh: 摘要 ${slug}
summary_en: Summary ${slug}
---

## 章节 {#sec}

中文正文 ${slug}

<!-- lang:en -->

## Section {#sec}

English body ${slug}
`;
    fs.writeFileSync(path.join(postsDir, '2026-12-23-01.md'), makePost({ slug: '1', date: '2026-12-23' }), 'utf8');
    fs.writeFileSync(path.join(postsDir, '2026-12-28-02.md'), makePost({ slug: '2', date: '2026-12-28' }), 'utf8');
    fs.writeFileSync(path.join(postsDir, '2026-12-28-m1.md'), makePost({ slug: 'm1', date: '2026-12-28', hidden: 'true' }), 'utf8');
    fs.writeFileSync(path.join(postsDir, '2026-12-29-03.md'), makePost({ slug: '3', date: '2026-12-29', hidden: 'yes' }), 'utf8');
    fs.writeFileSync(path.join(postsDir, '2026-12-30-04.md'), makePost({ slug: '4', date: '2026-12-30', hidden: '1' }), 'utf8');

    // Seed stale rendered hidden post directory to verify cleanup
    const staleDir = path.join(tmpRoot, 'posts', 'm1');
    fs.mkdirSync(staleDir, { recursive: true });
    fs.writeFileSync(path.join(staleDir, 'index.html'), 'stale', 'utf8');

    const rendered = renderContent({ siteRoot: tmpRoot });
    assert.equal(rendered.ok, true);
    assert.equal(rendered.postCount, 2);
    assert.equal(rendered.totalPostCount, 5);
    assert.equal(rendered.hiddenPostCount, 3);

    // Only index.html, feed.xml, 1/index.html, and 2/index.html exist under posts/
    assert.equal(fs.existsSync(path.join(tmpRoot, 'posts', '1', 'index.html')), true);
    assert.equal(fs.existsSync(path.join(tmpRoot, 'posts', '2', 'index.html')), true);
    assert.equal(fs.existsSync(path.join(tmpRoot, 'posts', 'm1')), false);
    assert.equal(fs.existsSync(path.join(tmpRoot, 'posts', '3')), false);
    assert.equal(fs.existsSync(path.join(tmpRoot, 'posts', '4')), false);

    const indexHtml = fs.readFileSync(path.join(tmpRoot, 'posts', 'index.html'), 'utf8');
    const detail2Html = fs.readFileSync(path.join(tmpRoot, 'posts', '2', 'index.html'), 'utf8');
    const feedXml = fs.readFileSync(path.join(tmpRoot, 'posts', 'feed.xml'), 'utf8');

    assert.match(indexHtml, /href="\.\/2\/"/);
    assert.match(indexHtml, /href="\.\/1\/"/);
    assert.doesNotMatch(indexHtml, /href="\.\/(?:m1|3|4)\/"/);
    assert.doesNotMatch(feedXml, /\/posts\/(?:m1|3|4)\//);

    // Prev/next pagination links only visible posts (post 2 has next -> post 1 and no hidden newer post)
    assert.match(detail2Html, /href="\.\.\/1\/"/);
    assert.doesNotMatch(detail2Html, /href="\.\.\/(?:m1|3|4)\/"/);

    // Duplicate slug colliding with a hidden post still throws deterministically
    fs.writeFileSync(path.join(postsDir, '2026-12-31-dup.md'), makePost({ slug: 'm1', date: '2026-12-31' }), 'utf8');
    assert.throws(
      () => renderContent({ siteRoot: tmpRoot, checkOnly: true }),
      /Duplicate post slug "m1"/,
    );
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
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
  assert.equal(postFiles.length, 26);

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
