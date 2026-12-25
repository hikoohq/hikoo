# Hikoo 文档与官方推送源目录

- 新增说明书章节：在 `site/content/docs/` 放入 `NN-slug.md`（frontmatter 含 `slug / group / order / title_zh / title_en / summary_zh / summary_en`）。
- 新增官方推送：在 `site/content/posts/` 放入 `YYYY-MM-DD-slug.md`（frontmatter 含 `slug / date / category / reading_min / title_zh / title_en / summary_zh / summary_en`，可选 `cover / cover_en / cover_alt_zh / cover_alt_en`）。
- `category` 可选：`release`（产品发布）｜ `engineering`（工程手记）｜ `studio`（工作室动态）。
- 封面与正文配图：推荐 WebP 放入 `site/assets/posts/<slug>/`（或复用 `site/assets/showcase/`），正文独立行写 `![图注](/assets/posts/<slug>/fig.webp)`（支持 `"标题"` 与点击灯箱放大）；不填 `cover` 时卡片与详情页纯排版降级且 `og:image` 自动回落默认图。
- 单文件双语：正文默认写简体中文，使用单独一行 `<!-- lang:en -->` 切入英文正文；双语章节标题请共用相同 `{#anchor}`。
- 站内路径统一以 `/` 开头（如 `/download/`、`/assets/showcase/...`），构建时自动转为相对路径；`https://hikoohq.com/...` 自动当前页跨站同步主题与语言。
- 写完执行 `node site/scripts/render-content.mjs` 生成 `site/docs/`、`site/posts/` 与 `site/posts/feed.xml`。
- 提交前运行 `node --test site/tests/*.test.mjs && node site/scripts/check-site.mjs` 确保零漂移、零断链且总产物 ≤ 10 MiB。
