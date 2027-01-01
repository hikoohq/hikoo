/**
 * Hikoo Static Site — Bilingual Copy Engine (Simplified Chinese / English)
 * Pure ESM (isomorphic in Node & Browser). Supports shared chrome/download/404 COPY
 * plus per-page ESM PAGE_COPY registered via registerPageCopy().
 */

export const COPY = {
  zh: {
    meta_home_title: 'Hikoo — 开源我们内部的 AI 研发与协作流程',
    meta_home_desc: 'Hikoo 是本地优先的多 Agent 协作桌面工作台：首席秘书、多 Agent 项目组、多身份隔离、本机模型网关与开放目录 ~/.hikoo。',
    meta_download_title: '下载 Hikoo — 全量六大桌面应用发布页',
    meta_download_desc: '下载 Hikoo 主应用与五大独立插件桌面应用（网关、工具、身份、工作区、历史会话），支持 macOS、Windows 与 Linux。',
    meta_404_title: '页面未找到 — Hikoo',

    nav_skip: '跳至正文内容',
    nav_product: '产品',
    nav_docs: '文档',
    nav_overview: '概览',
    nav_modules: '能力模块',
    nav_ecosystem: '开放生态',
    nav_download: '下载',
    nav_market: '市场',
    nav_eval: '评测',
    nav_company: '公司',
    nav_github: 'GitHub',
    nav_menu_open: '打开导航菜单',
    nav_menu_close: '关闭导航菜单',
    nav_drawer_global: '全站导航',
    nav_drawer_sections: '本页章节',
    nav_drawer_pages: 'HIKOO 全系分册',
    nav_drawer_external: '社区与源码',
    chapter_nav_aria: '本页章节导览',
    chapter_kicker: '本页章节',
    series_kicker: 'HIKOO 全系',
    series_nav_aria: 'Hikoo 全系产品与页面导航',
    docs_hub_kicker: 'HIKOO 文档中心',
    docs_hub_nav_aria: '文档中心导航',
    docs_tab_guide: '说明书',
    docs_tab_posts: '官方推送',
    docs_chapters_btn: '章节目录',
    docs_drawer_title: '说明书目录',
    docs_drawer_close: '关闭目录',
    docs_toc_heading: '本页目录',
    docs_toc_aria: '本页大纲目录',
    docs_sidebar_aria: '说明书章节目录',
    docs_copy_code: '复制',
    docs_copied_code: '已复制',
    docs_lightbox_aria: '图片放大预览',
    docs_lightbox_close: '关闭 (ESC)',
    docs_lightbox_zoom: '点击放大查看图片',
    docs_prev_label: '上一篇',
    docs_next_label: '下一篇',
    docs_breadcrumb_guide: '说明书',
    posts_kicker: 'OFFICIAL ARCHIVE · 官方推送与作品集',
    posts_title: '官方推送与社媒作品集',
    posts_sub: '按时间线收录希可工作室在各平台发布的深度长文、产品动态与多 AI 趣味实录，中英双语同步归档。',
    posts_rss_subscribe: '订阅 RSS',
    posts_filter_aria: '按类型筛选官方推送与作品',
    posts_filter_all: '全部',
    posts_cat_release: '产品发布',
    posts_cat_engineering: '工程手记',
    posts_cat_social: '深度长文',
    posts_cat_moment: '趣味切片',
    posts_cat_studio: '工作室动态',
    posts_read_more: '阅读全文 →',
    posts_view_detail: '查看详情 →',
    posts_platforms_label: '发布平台',
    posts_empty_title: '该分类暂未发布作品',
    posts_empty_desc: '可以先浏览全部时间线内容，或通过 RSS 订阅后续更新。',
    posts_empty_reset: '查看全部作品',
    posts_back_list: '← 返回官方推送',
    posts_copy_link: '复制原文链接',
    posts_copied_link: '已复制链接',
    posts_link_copied_toast: '已复制文章链接',
    posts_cta_kicker: 'GET STARTED · 立即体验与共建',
    posts_cta_title: '在本地桌面体验 Hikoo 桌面工作台，或逛逛开源配置市场',
    posts_cta_desc: '下载主应用与五大独立插件（含 SHA256 校验），或在开源市场直接取用现成的项目组蓝图、Skill 与 MCP 工具包。',
    posts_cta_download: '下载 Hikoo 桌面端 →',
    posts_cta_market: '浏览开源配置市场',
    lang_toggle_label: '切换为英文',
    lang_toggle_text: 'EN',
    theme_to_dark: '切换至夜间墨色主题',
    theme_to_light: '切换至日间纸页主题',
    theme_day: '日',
    theme_night: '夜',

    /* Footer */
    footer_tagline: '本地优先的多 Agent 协作桌面工作台。开放格式 ~/.hikoo，开源透明。',
    footer_studio_link: '希可工作室（hikoohq.com）',
    footer_col_product: '产品分册与下载',
    footer_col_ecosystem: '平台、推送与公司',
    footer_col_community: '社区与联系',
    footer_link_home: '全系总览',
    footer_link_main_app: '如AI所书（主应用）',
    footer_link_docs: '说明书（使用手册）',
    footer_link_posts: '官方推送',
    footer_link_download: '六应用下载页',
    footer_link_releases: 'GitHub Releases',
    footer_link_eval_page: '情景评测理念',
    footer_link_market: '平台市场',
    footer_link_eval: '评测大厅',
    footer_link_company: '关于希可工作室',
    footer_link_arch: '八仓开源架构',
    footer_link_repo: 'GitHub 主仓库',
    footer_link_market_repo: '开源市场仓 (market-of-ai)',
    footer_link_issues: '开源问题反馈',
    footer_link_contact: 'hikoohq@gmail.com',
    footer_link_contributing: '贡献指南',
    footer_link_security: '安全政策',
    footer_copyright: '© 2026 希可工作室 · Hikoo Studio',
    footer_legal_note: '各组件正式许可条款以对应 GitHub 仓库根目录 LICENSE / NOTICE / LICENSING.md / PRIVACY.md 为准。',

    /* Download Page */
    dl_kicker: 'WEB 发布下载中心 · 六大桌面应用',
    dl_heading: '下载 Hikoo 桌面工作台与独立插件',
    dl_sub: '自动识别当前系统与架构；macOS 官方签名公证，内置更新默认走稳定版（Stable）并自动核验 SHA256 完整性，也可一键核查 GitHub 最新版本。',
    dl_back_home: '返回产品首页',
    dl_refresh_btn: '检查 GitHub 最新版本',
    dl_refreshing: '正在检查 GitHub Releases…',
    dl_open_github_releases: '前往 GitHub Releases',

    dl_source_loading: '正在获取最新版本清单与校验信息…',
    dl_source_static: '数据源：官方发布清单（可随时核查 GitHub 最新版本）',
    dl_source_github: '数据源：GitHub Releases 实时回退',
    dl_source_pending: '状态：首个公开版本筹备中 · 尚无正式安装包',
    dl_source_unavailable: '状态：当前离线或 GitHub API 限流，请直接访问 GitHub Releases',

    dl_channel_stable: '稳定版',
    dl_channel_prerelease: '预发布版',
    dl_published_at: '发布于 {date}',
    dl_version_loading: '加载中…',
    dl_version_pending: '即将发布',

    dl_rec_detected: '已为您推荐当前系统：{platform}',
    dl_rec_mobile: '当前为移动设备 · 请在桌面端安装（支持 macOS / Windows / Linux）',
    dl_rec_unknown: '未识别桌面架构 · 请按下方系统矩阵选择安装包',
    dl_rec_cta_download: '下载 {app} ({format})',
    dl_rec_cta_loading: '正在准备下载…',
    dl_rec_cta_pending: '前往 GitHub Releases 查看',
    dl_companion_badge: '开源构建',
    dl_companion_title: '从源码本地构建 Hikoo',
    dl_companion_desc: '基于 Electron 45.8.2 且全 8 仓 0 依赖安全告警：桌面壳（vortex-of-ai）、6 个应用插件仓与 market-of-ai 均已公开（需 Node.js 22.12+ 与 pnpm 10.31.0），并排克隆后从 vortex-of-ai 本地启动。',
    dl_companion_cta_guide: '阅读构建指南',
    dl_companion_cta_market: '浏览 Market of AI',
    dl_rec_loading_desc: '正在识别当前系统并匹配最新安装包与 SHA256 校验值…',
    dl_rec_pending_desc: '当前仓库正准备首个统一六应用公开 Release。发布完成后，此页将自动展示一键下载、安装包体积与 SHA256 校验值；你也可以点击右侧按钮立即核查最新状态。',
    dl_rec_other_arch: '查看全部 6 个应用与架构',

    dl_filter_label: '按操作系统筛选',
    dl_filter_all: '全部平台',
    dl_filter_macos: 'macOS',
    dl_filter_windows: 'Windows',
    dl_filter_linux: 'Linux',
    dl_recommended_pill: '推荐',

    dl_slot_macos_arm64: 'macOS · Apple Silicon',
    dl_slot_macos_arm64_sub: 'arm64 · .dmg',
    dl_slot_macos_x64: 'macOS · Intel',
    dl_slot_macos_x64_sub: 'x64 · .dmg',
    dl_slot_windows_x64: 'Windows',
    dl_slot_windows_x64_sub: 'x64 · -setup.exe',
    dl_slot_linux_x64: 'Linux',
    dl_slot_linux_x64_sub: 'x64 · .deb / .tar.gz',

    dl_apps_heading: '全量 6 个桌面应用安装包矩阵',
    dl_apps_sub: 'Hikoo 主应用内置完整工作台；五个官方插件应用亦可独立安装与启动窗口。',
    dl_badge_main: '主应用',
    dl_badge_plugin: '独立插件应用',
    dl_btn_download: '下载',
    dl_btn_coming_soon: '即将发布',
    dl_btn_view_releases: '前往 Releases',
    dl_btn_copy_sha: '复制 SHA256',
    dl_btn_copied_sha: '已复制',
    dl_sha_unavailable: '发布后附 SHA256',
    dl_size_unknown: '待定',

    dl_app_main_title: 'Hikoo 主应用（如AI所书）',
    dl_app_main_desc: '完整多 Agent 协作桌面工作台：五分区三层侧栏与后台实时剩余额度、分屏 CLI 组、外部客户端 MCP 接入、首席秘书与项目组，以及 Seatbelt / Bubblewrap 写边界沙箱。',
    dl_app_gateway_title: '网关 · Gate of AI',
    dl_app_gateway_desc: '万径通：48 供应商预设、多协议模型转发容灾、SOCKS5h 远程 DNS 代理与 Vault 凭据隔离。',
    dl_app_tools_title: '工具 · Hand of AI',
    dl_app_tools_desc: 'AI之手：Skill 技能包、MCP 服务器、工具组合与身份页就地工具配置抽屉。',
    dl_app_identity_title: '身份 · Path of AI',
    dl_app_identity_desc: '命途：38 引擎适配器，一款 AI 工具拆成几个身份，各有各的登录状态、模型和提示词，用量一起看。',
    dl_app_workspace_title: '工作区 · Library of AI',
    dl_app_workspace_desc: '友AI之馆：开放工作区目录、Git worktree、APFS CoW 零拷贝隔离与批量管理。',
    dl_app_session_title: '历史会话 · Echoes of AI',
    dl_app_session_desc: 'AI的回响：后台自动增量索引、跨引擎全文检索，翻到旧对话可以接着聊，也可以换一家 AI 接手。',

    dl_notes_heading: '版本更新说明',
    dl_notes_loading: '正在载入版本更新说明…',
    dl_notes_empty_title: '首个公开版本即将发布',
    dl_notes_empty_body: 'Hikoo 正通过统一发版流水线同步构建主应用与五大独立插件安装包。首版上线后，此处将自动呈现完整更新日志与变更摘要；你也可以随时在 GitHub Releases 关注实时动态，或从八仓源码本地构建体验。',
    dl_verify_heading: 'SHA256 完整性校验',
    dl_verify_desc: '下载完成后，建议核对文件 SHA256 指纹与本页展示值是否完全一致：',
    dl_verify_mac_linux: 'macOS / Linux',
    dl_verify_win: 'Windows (PowerShell)',
    dl_copy_cmd: '复制命令',
    dl_copied_toast: '已复制到剪贴板',
    dl_copy_failed_toast: '复制失败，请手动选中复制',
    dl_sync_found_toast: '已从 GitHub Releases 同步到 {version}',
    dl_sync_none_toast: 'GitHub Releases 暂无已发布版本',
    dl_sync_error_toast: '无法连接 GitHub API，可直接前往 GitHub Releases 查看',

    /* 404 */
    notfound_code: '404',
    notfound_title: '此页不在馆藏目录中',
    notfound_desc: '你访问的链接可能已迁移或拼写有误。可以返回 Hikoo 全系总览，或直达六大桌面应用下载页。',
    notfound_home: '返回首页',
    notfound_download: '前往下载页',
  },

  en: {
    meta_home_title: 'Hikoo — We Open-Sourced Our Internal AI Engineering Workflow',
    meta_home_desc: 'Hikoo is a local-first desktop workbench for multi-agent collaboration with a chief secretary, isolated identities, local model gateway, and open ~/.hikoo formats.',
    meta_download_title: 'Download Hikoo — Six Official Desktop Apps',
    meta_download_desc: 'Download the Hikoo desktop workbench and five standalone plugin apps (Gateway, Tools, Identities, Workspaces, Sessions) for macOS, Windows, and Linux.',
    meta_404_title: 'Page Not Found — Hikoo',

    nav_skip: 'Skip to main content',
    nav_product: 'Product',
    nav_docs: 'Docs',
    nav_overview: 'Overview',
    nav_modules: 'Modules',
    nav_ecosystem: 'Ecosystem',
    nav_download: 'Download',
    nav_market: 'Market',
    nav_eval: 'Eval',
    nav_company: 'Company',
    nav_github: 'GitHub',
    nav_menu_open: 'Open navigation menu',
    nav_menu_close: 'Close navigation menu',
    nav_drawer_global: 'Navigation',
    nav_drawer_sections: 'On This Page',
    nav_drawer_pages: 'Hikoo Suite',
    nav_drawer_external: 'Community & Source',
    chapter_nav_aria: 'Page section navigation',
    chapter_kicker: 'ON THIS PAGE',
    series_kicker: 'HIKOO SUITE',
    series_nav_aria: 'Hikoo product suite navigation',
    docs_hub_kicker: 'HIKOO DOCS',
    docs_hub_nav_aria: 'Docs Hub navigation',
    docs_tab_guide: 'Guide',
    docs_tab_posts: 'Posts',
    docs_chapters_btn: 'Chapters',
    docs_drawer_title: 'Guide Chapters',
    docs_drawer_close: 'Close chapters',
    docs_toc_heading: 'On This Page',
    docs_toc_aria: 'On this page',
    docs_sidebar_aria: 'Documentation chapters',
    docs_copy_code: 'Copy',
    docs_copied_code: 'Copied',
    docs_lightbox_aria: 'Enlarged image preview',
    docs_lightbox_close: 'Close (ESC)',
    docs_lightbox_zoom: 'Click to enlarge image',
    docs_prev_label: 'Previous',
    docs_next_label: 'Next',
    docs_breadcrumb_guide: 'User Guide',
    posts_kicker: 'OFFICIAL ARCHIVE · POSTS & SOCIAL FEED',
    posts_title: 'Official Posts & Social Archive',
    posts_sub: 'A chronological archive of Hikoo Studio’s longform articles, product updates, and multi-AI moments across platforms—published in Chinese and English.',
    posts_rss_subscribe: 'Subscribe RSS',
    posts_filter_aria: 'Filter posts and social archive by type',
    posts_filter_all: 'All',
    posts_cat_release: 'Release',
    posts_cat_engineering: 'Engineering',
    posts_cat_social: 'Longform',
    posts_cat_moment: 'Moments',
    posts_cat_studio: 'Studio',
    posts_read_more: 'Read full post →',
    posts_view_detail: 'View permalink →',
    posts_platforms_label: 'Published on',
    posts_empty_title: 'No posts in this category yet',
    posts_empty_desc: 'Browse the full timeline in the meantime, or subscribe via RSS for upcoming updates.',
    posts_empty_reset: 'Show all posts',
    posts_back_list: '← All Official Posts',
    posts_copy_link: 'Copy link',
    posts_copied_link: 'Link copied',
    posts_link_copied_toast: 'Article link copied',
    posts_cta_kicker: 'GET STARTED · TRY & CO-BUILD',
    posts_cta_title: 'Try Hikoo Desktop on your machine, or explore the open marketplace',
    posts_cta_desc: 'Download the main workbench and five standalone plugins with SHA256 checksums, or pick ready-made group blueprints, Skills, and MCP packs.',
    posts_cta_download: 'Download Hikoo Desktop →',
    posts_cta_market: 'Browse Open Marketplace',
    lang_toggle_label: 'Switch to Chinese',
    lang_toggle_text: '中文',
    theme_to_dark: 'Switch to dark theme',
    theme_to_light: 'Switch to light theme',
    theme_day: 'Day',
    theme_night: 'Night',

    /* Footer */
    footer_tagline: 'Local-first desktop workbench for multi-agent collaboration. Open ~/.hikoo formats, open source.',
    footer_studio_link: 'Hikoo Studio (hikoohq.com)',
    footer_col_product: 'Suite & Downloads',
    footer_col_ecosystem: 'Platform, Posts & Company',
    footer_col_community: 'Community & Contact',
    footer_link_home: 'Suite Overview',
    footer_link_main_app: 'As AI Has Written (Main App)',
    footer_link_docs: 'User Guide (Docs)',
    footer_link_posts: 'Official Posts',
    footer_link_download: 'Six-App Downloads',
    footer_link_releases: 'GitHub Releases',
    footer_link_eval_page: 'Scenario Eval Philosophy',
    footer_link_market: 'Marketplace',
    footer_link_eval: 'Eval Portal',
    footer_link_company: 'About Hikoo Studio',
    footer_link_arch: 'Repository Architecture',
    footer_link_repo: 'GitHub Main Repo',
    footer_link_market_repo: 'Market Repo (market-of-ai)',
    footer_link_issues: 'Issue Tracker',
    footer_link_contact: 'hikoohq@gmail.com',
    footer_link_contributing: 'Contributing',
    footer_link_security: 'Security Policy',
    footer_copyright: '© 2026 Hikoo Studio · hikoohq.com',
    footer_legal_note: 'Governing license and privacy terms live in LICENSE, NOTICE, LICENSING.md, and PRIVACY.md at each repository root.',

    /* Download Page */
    dl_kicker: 'STATIC RELEASE HUB · SIX DESKTOP APPS',
    dl_heading: 'Download Hikoo & Standalone Plugin Apps',
    dl_sub: 'Auto-detects your OS and architecture with signed & notarized macOS builds, default Stable auto-updates verified via SHA256 checksums, and one-click checks against GitHub Releases.',
    dl_back_home: 'Back to Overview',
    dl_refresh_btn: 'Check GitHub Releases',
    dl_refreshing: 'Checking GitHub Releases…',
    dl_open_github_releases: 'Open GitHub Releases',

    dl_source_loading: 'Loading latest release catalog and checksums…',
    dl_source_static: 'Source: Official release catalog (live check available)',
    dl_source_github: 'Source: Live GitHub Releases API fallback',
    dl_source_pending: 'Status: First public release pending — no installers published yet',
    dl_source_unavailable: 'Status: Offline or GitHub API rate-limited — browse GitHub Releases directly',

    dl_channel_stable: 'Stable',
    dl_channel_prerelease: 'Prerelease',
    dl_published_at: 'Published {date}',
    dl_version_loading: 'Loading…',
    dl_version_pending: 'Coming Soon',

    dl_rec_detected: 'Recommended for your system: {platform}',
    dl_rec_mobile: 'Mobile browser detected — install Hikoo on macOS, Windows, or Linux',
    dl_rec_unknown: 'Select your desktop platform from the matrix below',
    dl_rec_cta_download: 'Download {app} ({format})',
    dl_rec_cta_loading: 'Preparing download…',
    dl_rec_cta_pending: 'View on GitHub Releases',
    dl_companion_badge: 'Open Source',
    dl_companion_title: 'Build Hikoo from Source',
    dl_companion_desc: 'Built on Electron 45.8.2 with zero dependency security alerts across all 8 open repos (vortex-of-ai shell, 6 app plugins, and market-of-ai; requires Node.js 22.12+ and pnpm 10.31.0). Clone side by side and launch from vortex-of-ai.',
    dl_companion_cta_guide: 'Read Build Guide',
    dl_companion_cta_market: 'Browse Market of AI',
    dl_rec_loading_desc: 'Detecting your platform and matching the latest installer and SHA256 checksum…',
    dl_rec_pending_desc: 'Our unified six-app release pipeline is preparing the first public installers. Once published, direct downloads, file sizes, and SHA256 checksums will appear automatically here—or check live status anytime.',
    dl_rec_other_arch: 'Jump to all 6 apps & platforms',

    dl_filter_label: 'Filter by operating system',
    dl_filter_all: 'All Platforms',
    dl_filter_macos: 'macOS',
    dl_filter_windows: 'Windows',
    dl_filter_linux: 'Linux',
    dl_recommended_pill: 'Recommended',

    dl_slot_macos_arm64: 'macOS · Apple Silicon',
    dl_slot_macos_arm64_sub: 'arm64 · .dmg',
    dl_slot_macos_x64: 'macOS · Intel',
    dl_slot_macos_x64_sub: 'x64 · .dmg',
    dl_slot_windows_x64: 'Windows',
    dl_slot_windows_x64_sub: 'x64 · -setup.exe',
    dl_slot_linux_x64: 'Linux',
    dl_slot_linux_x64_sub: 'x64 · .deb / .tar.gz',

    dl_apps_heading: 'Complete Six-App Release Matrix',
    dl_apps_sub: 'Start with Hikoo Desktop for the full workbench, or install any of the five standalone plugin windows individually.',
    dl_badge_main: 'Main App',
    dl_badge_plugin: 'Standalone Plugin',
    dl_btn_download: 'Download',
    dl_btn_coming_soon: 'Coming Soon',
    dl_btn_view_releases: 'GitHub Releases',
    dl_btn_copy_sha: 'Copy SHA256',
    dl_btn_copied_sha: 'Copied',
    dl_sha_unavailable: 'SHA256 at release',
    dl_size_unknown: 'TBD',

    dl_app_main_title: 'Hikoo Desktop (As AI Has Written)',
    dl_app_main_desc: 'Full multi-agent desktop workbench: five-section three-tier sidebar with background live quota polling, split CLI groups, local external MCP dispatch, Chief Secretary & project groups, and Seatbelt / Bubblewrap write sandboxes.',
    dl_app_gateway_title: 'Gateway · Gate of AI',
    dl_app_gateway_desc: '48 provider presets, multi-protocol failover routing, SOCKS5h remote DNS proxy, and Vault isolation.',
    dl_app_tools_title: 'Tools · Hand of AI',
    dl_app_tools_desc: 'Manage Skills, MCP servers, composable tool packs, and the inline tool drawer inside Identities.',
    dl_app_identity_title: 'Identities · Path of AI',
    dl_app_identity_desc: '38 harness adapters. Split one AI tool into several identities, each with its own sign-in, model, and prompt, and see all usage in one place.',
    dl_app_workspace_title: 'Workspaces · Library of AI',
    dl_app_workspace_desc: 'Open workspace directories, Git worktrees, APFS CoW isolation, and batch operations.',
    dl_app_session_title: 'Sessions · Echoes of AI',
    dl_app_session_desc: 'Background incremental indexing and cross-engine full-text search. Pick an old chat back up, or hand it to a different AI.',

    dl_notes_heading: 'Release Notes',
    dl_notes_loading: 'Loading release notes…',
    dl_notes_empty_title: 'First public release is on the way',
    dl_notes_empty_body: 'Hikoo is preparing its first unified release across the main desktop app and five standalone plugins. Once published, full release notes will appear here automatically. Follow progress on GitHub Releases or build from source.',
    dl_verify_heading: 'Verify Downloads (SHA256)',
    dl_verify_desc: 'After downloading, verify that the local file hash matches the SHA256 checksum published on this page:',
    dl_verify_mac_linux: 'macOS / Linux',
    dl_verify_win: 'Windows (PowerShell)',
    dl_copy_cmd: 'Copy command',
    dl_copied_toast: 'Copied to clipboard',
    dl_copy_failed_toast: 'Could not copy automatically — please copy manually',
    dl_sync_found_toast: 'Synced {version} from GitHub Releases',
    dl_sync_none_toast: 'No public GitHub Release found yet',
    dl_sync_error_toast: 'Unable to reach GitHub API — open GitHub Releases directly',

    /* 404 */
    notfound_code: '404',
    notfound_title: 'Page not in the archive',
    notfound_desc: 'The link you followed may have moved or been mistyped. Return to the Hikoo overview or jump directly to desktop downloads.',
    notfound_home: 'Back to Overview',
    notfound_download: 'Open Downloads',
  },
};

let activePageCopy = null;

export function resolveKey(dict, key) {
  if (!dict || typeof key !== 'string') return undefined;
  if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
  return key.split('.').reduce((acc, part) => (acc && typeof acc === 'object' ? acc[part] : undefined), dict);
}

export function getCurrentLang() {
  if (typeof document === 'undefined') return 'zh';
  const lang = document.documentElement?.dataset?.lang;
  return lang === 'en' ? 'en' : 'zh';
}

export function registerPageCopy(pageCopy) {
  activePageCopy = pageCopy || null;
  if (typeof document !== 'undefined') {
    applyI18nToDom(getCurrentLang());
  }
}

export function t(key, vars = null, lang = getCurrentLang()) {
  const pageTable = activePageCopy?.[lang];
  const sharedTable = COPY[lang] || COPY.zh;
  let value = resolveKey(pageTable, key);
  if (typeof value !== 'string') value = resolveKey(sharedTable, key);
  if (typeof value !== 'string') value = resolveKey(activePageCopy?.zh, key);
  if (typeof value !== 'string') value = resolveKey(COPY.zh, key);
  let text = typeof value === 'string' ? value : key;
  if (vars && typeof vars === 'object') {
    for (const [k, v] of Object.entries(vars)) {
      text = text.replaceAll(`{${k}}`, String(v ?? ''));
    }
  }
  return text;
}

export function formatPlatformLabel(platformInfo, lang = getCurrentLang()) {
  if (!platformInfo || !platformInfo.slotId) {
    return lang === 'en' ? 'macOS / Windows / Linux' : 'macOS / Windows / Linux';
  }
  const map = {
    'macos-arm64': 'macOS (Apple Silicon)',
    'macos-x64': 'macOS (Intel)',
    'windows-x64': 'Windows (x64)',
    'linux-x64': 'Linux (x64)',
  };
  return map[platformInfo.slotId] || 'macOS / Windows / Linux';
}

export function applyI18nToDom(lang = getCurrentLang()) {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.lang = lang;
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';

  const pageTitle = resolveKey(activePageCopy?.[lang], '_title');
  const pageDesc = resolveKey(activePageCopy?.[lang], '_description');
  const dataTitle = document.body?.getAttribute(lang === 'en' ? 'data-title-en' : 'data-title-zh');
  const dataDesc = document.body?.getAttribute(lang === 'en' ? 'data-desc-en' : 'data-desc-zh');
  const pageKey = document.body?.dataset?.page || 'home';

  if (typeof pageTitle === 'string') {
    document.title = pageTitle;
  } else if (dataTitle) {
    document.title = dataTitle;
  } else if (pageKey === 'download') {
    document.title = t('meta_download_title', null, lang);
  } else if (pageKey === '404') {
    document.title = t('meta_404_title', null, lang);
  } else {
    document.title = t('meta_home_title', null, lang);
  }

  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) {
    if (typeof pageDesc === 'string') {
      descEl.setAttribute('content', pageDesc);
    } else if (dataDesc) {
      descEl.setAttribute('content', dataDesc);
    } else if (pageKey === 'download') {
      descEl.setAttribute('content', t('meta_download_desc', null, lang));
    } else if (pageKey === 'home') {
      descEl.setAttribute('content', t('meta_home_desc', null, lang));
    }
  }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!key) return;
    const val = t(key, null, lang);
    if (val !== key || resolveKey(activePageCopy?.[lang], key) !== undefined || resolveKey(COPY[lang], key) !== undefined) {
      el.textContent = val;
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (!key) return;
    const val = resolveKey(activePageCopy?.[lang], key) ?? resolveKey(COPY[lang], key);
    if (typeof val === 'string') el.innerHTML = val;
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (!key) return;
    el.setAttribute('aria-label', t(key, null, lang));
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const key = el.getAttribute('data-i18n-alt');
    if (!key) return;
    el.setAttribute('alt', t(key, null, lang));
  });
}
