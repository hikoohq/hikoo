/**
 * Hikoo Static Site — Bilingual Copy Dictionary (Simplified Chinese / English)
 * Pure data + lightweight DOM binder. Zero external dependencies.
 */

export const COPY = {
  zh: {
    meta_home_title: 'Hikoo — 本地优先的多 Agent 协作桌面工作台',
    meta_home_desc: 'Hikoo 是一款本地优先的多 Agent 协作桌面工作台：秘书统筹、多 Agent 项目组、多身份隔离、本机模型网关与开放格式 ~/.hikoo。',
    meta_download_title: '下载 Hikoo — 全量六大桌面应用发布页',
    meta_download_desc: '下载 Hikoo 主应用与五大独立插件桌面应用（网关、工具、身份、工作区、历史会话），支持 macOS、Windows 与 Linux。',
    meta_404_title: '页面未找到 — Hikoo',

    nav_skip: '跳至正文内容',
    nav_overview: '概览',
    nav_modules: '能力模块',
    nav_ecosystem: '开放生态',
    nav_download: '下载',
    nav_market: '平台市场',
    nav_eval: '评测入口',
    nav_github: 'GitHub',
    nav_menu_open: '打开导航菜单',
    nav_menu_close: '关闭导航菜单',
    lang_toggle_label: '切换为英文',
    lang_toggle_text: 'EN',
    theme_to_dark: '切换至夜间墨色主题',
    theme_to_light: '切换至日间纸页主题',
    theme_day: '日',
    theme_night: '夜',

    /* Home Hero */
    hero_eyebrow: '本地优先 · 多 AGENT 协作桌面工作台',
    hero_badge_pending: '开源工作台 · 即将发布首个公开版本',
    hero_badge_live: '最新稳定版 {version}',
    hero_title_line1: '把多 Agent 协作，',
    hero_title_line2: '安放回你自己的桌面。',
    hero_lead: 'Hikoo 以开放本地目录 ~/.hikoo 为基石，将秘书统筹、多 Agent 项目组、多身份隔离与本机模型网关收拢进一座可审计的桌面工作台。核心运行时与六大官方能力模块开源交付，数据与工作流始终归你所有。',
    hero_cta_download: '前往发布下载页',
    hero_cta_github: '浏览开源仓库',
    hero_detected_os: '推荐下载 · {platform}',
    hero_all_platforms: '支持 macOS / Windows / Linux',
    hero_stat1_value: '6',
    hero_stat1_label: '官方桌面应用（主工作台 + 5 独立插件窗口）',
    hero_stat2_value: '38 · 9 · 48',
    hero_stat2_label: 'Harness 适配器 · 外部渠道 · 供应商预设',
    hero_stat3_value: '~/.hikoo',
    hero_stat3_label: '纯本地开放目录，无云端锁定',

    /* Interactive Workbench Specimen */
    specimen_caption: '交互示意 · 点击白名导航切换模块视图',
    specimen_rail_label: 'Hikoo 桌面工作台导航示意',
    specimen_nav_main: '如AI所书',
    specimen_nav_workspace: '工作区',
    specimen_nav_session: '历史会话',
    specimen_nav_knowledge: '知识库',
    specimen_nav_gateway: '网关',
    specimen_nav_identity: '身份',
    specimen_nav_tools: '工具',

    specimen_main_tag: '主应用 · 多 Agent 项目组',
    specimen_main_title: '秘书统筹与项目组接力',
    specimen_main_desc: '秘书负责建组、排期与里程碑把关；前端、后端与验收角色在同一工作区内以结构化文档和可靠消息协同推进。',
    specimen_main_row1_k: '秘书统筹',
    specimen_main_row1_v: '任务拆解、推仓闸门与异常唤醒',
    specimen_main_row2_k: '项目组消息',
    specimen_main_row2_v: '成员 MCP 认证投递，上下文持久化落盘',
    specimen_main_row3_k: '多身份接力',
    specimen_main_row3_v: '跨席位独立运行，按需无缝交棒',

    specimen_workspace_tag: 'Library of AI · 友AI之馆',
    specimen_workspace_title: '开放工作区与 Git Worktree',
    specimen_workspace_desc: '每个项目组独占清晰的工作区目录与 Git worktree 分支，天然隔离并行改动，支持可追溯的安全导出。',
    specimen_workspace_row1_k: '目录契约',
    specimen_workspace_row1_v: '~/.hikoo/workspaces/ 开放结构',
    specimen_workspace_row2_k: 'Worktree 隔离',
    specimen_workspace_row2_v: '并行分支各自编译验收，零工作树污染',
    specimen_workspace_row3_k: '安全导出',
    specimen_workspace_row3_v: '脱敏打包与可复核归档清单',

    specimen_session_tag: 'Echoes of AI · AI的回响',
    specimen_session_title: '会话归档检索与跨引擎交接',
    specimen_session_desc: '统一收纳不同编码引擎的会话轨迹，支持毫秒级全文检索、摘要提取与工作区范围内的跨引擎续接。',
    specimen_session_row1_k: '全文检索',
    specimen_session_row1_v: '跨项目、跨引擎即时定位决策上下文',
    specimen_session_row2_k: '跨引擎交接',
    specimen_session_row2_v: '将既有会话无缝移交至下一模型或引擎',
    specimen_session_row3_k: '本地归档',
    specimen_session_row3_v: '标准开放格式落盘，长期可读可迁移',

    specimen_knowledge_tag: '内置能力 · 角色名「忆庭」',
    specimen_knowledge_title: '知识库 · 忆庭',
    specimen_knowledge_desc: '导航采用直白清晰的「知识库」，协作角色称为「忆庭」——负责沉淀跨会话的长期事实、团队规范与可追溯项目记忆。',
    specimen_knowledge_row1_k: '导航白名',
    specimen_knowledge_row1_v: '知识库（面向首次接触即懂的直觉入口）',
    specimen_knowledge_row2_k: '协作角色',
    specimen_knowledge_row2_v: '忆庭（持续维护项目脉络与经验条陈）',
    specimen_knowledge_row3_k: '开放可读',
    specimen_knowledge_row3_v: '纯 Markdown 与结构化索引，随时人工审校',

    specimen_gateway_tag: 'Gate of AI · 万径通',
    specimen_gateway_title: '本机多协议模型网关与容灾',
    specimen_gateway_desc: '在本地收口所有上游模型请求，自动完成协议适配、请求头补齐、多上游容灾切换与 Vault 凭据隔离。',
    specimen_gateway_row1_k: '协议适配',
    specimen_gateway_row1_v: '统一转换主流模型接口，免去重复配置',
    specimen_gateway_row2_k: '容灾路由',
    specimen_gateway_row2_v: '按配额与健康态平滑切换上游模型组',
    specimen_gateway_row3_k: 'Vault 隔离',
    specimen_gateway_row3_v: 'API 凭据独立托管，绝不混入项目目录',

    specimen_identity_tag: 'Path of AI · 命途',
    specimen_identity_title: '多身份声明与本机引擎纳管',
    specimen_identity_desc: '集中声明不同工作席位与本机 CLI / Harness 引擎绑定，原生登录态与浏览器数据仍由各自客户端独立保管。',
    specimen_identity_row1_k: '开放声明',
    specimen_identity_row1_v: '以可读配置描述身份与工作区映射关系',
    specimen_identity_row2_k: '边界清晰',
    specimen_identity_row2_v: '不窃取、不混存原生客户端登录凭据',
    specimen_identity_row3_k: '引擎纳管',
    specimen_identity_row3_v: '统一检视本机多套 AI 编码引擎状态',

    specimen_tools_tag: 'Hand of AI · AI之手',
    specimen_tools_title: 'Skill、MCP 与工具组合管理',
    specimen_tools_desc: '以开放格式统一装配 Skill 技能与 MCP 服务，为不同工作区和 Agent 角色按需下发最小权限工具集。',
    specimen_tools_row1_k: 'Skill 装配',
    specimen_tools_row1_v: '可复用指令包，跨项目按角色精准挂载',
    specimen_tools_row2_k: 'MCP 管理',
    specimen_tools_row2_v: '统一启停、健康巡检与环境变量隔离',
    specimen_tools_row3_k: '工具组合',
    specimen_tools_row3_v: '一键切换研发、审查、写作等工具配置',

    /* Pillars */
    pillars_kicker: '01 / 设计哲学',
    pillars_heading: '像精装工具书一样克制，像工程台一样可靠',
    pillars_sub: '不制造黑盒托管，也不堆砌眩目特效。Hikoo 将多 Agent 协作拆解为可验证的本地原语。',
    pillar1_title: '秘书统筹与多 Agent 项目组',
    pillar1_desc: '在一个工作区内同时组织主笔、开发、审查等独立席位，通过持久化群聊、文档编号与任务进度条推进复杂交付。',
    pillar2_title: '多身份与本机引擎清晰隔离',
    pillar2_desc: '不同角色可绑定各自账号与本地 Harness 引擎，原生登录态与浏览器数据互不串味，支持平滑接力。',
    pillar3_title: '本机多协议模型网关与容灾',
    pillar3_desc: '把分散在各工具里的上游密钥与路由规则收回本机网关，统一适配协议、监控健康度并在异常时自动回退。',
    pillar4_title: '开放格式 ~/.hikoo 与零锁定',
    pillar4_desc: '工作区、会话记录、知识库笔记与 Skill/MCP 组合全部采用透明本地目录格式，你可以随时用 Git 或任意编辑器查看与迁移。',

    /* Modules Section */
    modules_kicker: '02 / 核心能力与独立插件模块',
    modules_heading: '一座主工作台，六大官方能力体系',
    modules_sub: '全部采用直白统一的导航命名。除主工作台外，五大专业能力均可作为独立桌面窗口按需启动。',
    module_main_badge: '主桌面应用 · As AI Has Written',
    module_main_name: '如AI所书',
    module_main_desc: 'Hikoo 桌面主工作台：集成秘书统筹、多 Agent 项目组协作、认证成员 MCP、多身份接力与统一插件宿主，开箱即用。',
    module_main_cta_dl: '下载主应用',
    module_main_cta_repo: '查看仓库',
    module_standalone_tag: '独立插件窗口',
    module_builtin_tag: '内置核心能力 · 角色名「忆庭」',

    mod_knowledge_name: '知识库 · 忆庭',
    mod_knowledge_en: 'Knowledge Base · Memory Court',
    mod_knowledge_desc: '导航显示「知识库」，协作角色名为「忆庭」。沉淀工作区长期事实、设计规约与复盘结论，让新加入的 Agent 即刻拥有清晰脉络。',

    mod_workspace_name: '工作区',
    mod_workspace_en: 'Library of AI · 友AI之馆',
    mod_workspace_desc: '管理开放工作区、Git worktree 并行分支与安全导出，确保多角色并发开发互不踩踏。',

    mod_session_name: '历史会话',
    mod_session_en: 'Echoes of AI · AI的回响',
    mod_session_desc: '统一归档多引擎历史会话，提供全文检索、上下文抽取与跨引擎续接交接。',

    mod_gateway_name: '网关',
    mod_gateway_en: 'Gate of AI · 万径通',
    mod_gateway_desc: '本机多协议模型网关，承载上游代理、协议适配、请求头补齐、容灾切换与 Vault 凭据隔离。',

    mod_identity_name: '身份',
    mod_identity_en: 'Path of AI · 命途',
    mod_identity_desc: '管理开放身份声明与本机引擎纳管，原生登录态和浏览器数据严格留存于对应客户端。',

    mod_tools_name: '工具',
    mod_tools_en: 'Hand of AI · AI之手',
    mod_tools_desc: '集中管理 Skill 技能包、MCP 服务器与场景化工具组合，支持跨工作区安全复用。',

    module_link_download: '下载此应用',
    module_link_repo: '源码仓库',
    module_link_included: '随 Hikoo 主应用内置',

    /* Ecosystem Section */
    eco_kicker: '03 / 开源生态与架构基座',
    eco_heading: '开放市集、开放基座、透明许可',
    eco_sub: '从 L0–L4 无环核心基座到官方开源市集，每一层契约都在 GitHub 公开可审。',
    eco_market_title: 'Market of AI · 官方开源市集',
    eco_market_desc: '覆盖主流编码引擎、团队通讯渠道与模型服务商的官方开放资源目录，社区可持续投稿扩展。',
    eco_m1_num: '38',
    eco_m1_label: 'Harness 适配器',
    eco_m2_num: '9',
    eco_m2_label: '外部消息渠道',
    eco_m3_num: '48',
    eco_m3_label: '供应商预设',
    eco_cta_market: '进入平台市场',
    eco_cta_eval: '查看评测入口',
    eco_cta_market_repo: 'Market of AI 仓库',

    eco_vortex_title: 'Vortex of AI · L0–L4 无环基座与许可边界',
    eco_vortex_desc: '底层契约（ai-law-contracts）、开放格式规范（ai-scroll-spec）、核心原语与 UI 组件（Apache-2.0 / CC-BY-4.0）和桌面运行时（AGPL-3.0-only）边界清晰；Hikoo 名称与标识保留商标权利，正式条款以各仓库根目录文件为准。',
    eco_vortex_cta_source: '查看八仓源码架构与构建指南',
    eco_vortex_cta_issues: '前往 GitHub Issues 反馈',

    /* Home Bottom Bridge */
    bridge_kicker: '04 / 获取桌面端',
    bridge_heading: '一次前往发布页，获取全量六大桌面应用',
    bridge_desc: '提供 macOS（Apple Silicon / Intel）、Windows（x64）与 Linux（deb / tar.gz）安装包与 SHA256 校验值，支持按系统自动推荐。',
    bridge_cta_primary: '打开 Web 发布下载页',
    bridge_cta_secondary: '查看 GitHub Releases',

    /* Footer */
    footer_tagline: '本地优先的多 Agent 协作桌面工作台。开放格式，开源透明。',
    footer_col_product: '产品与发布',
    footer_col_ecosystem: '生态与平台',
    footer_col_community: '社区与源码',
    footer_link_home: '产品首页',
    footer_link_download: '六应用下载页',
    footer_link_releases: 'GitHub Releases',
    footer_link_market: '平台市场 (Market)',
    footer_link_eval: '能力评测 (Eval)',
    footer_link_arch: '八仓开源架构',
    footer_link_repo: 'GitHub 主仓库',
    footer_link_issues: '开源问题反馈',
    footer_link_contributing: '贡献指南',
    footer_link_security: '安全政策',
    footer_legal_note: '各组件正式许可条款以对应 GitHub 仓库根目录 LICENSE / NOTICE / LICENSING.md / PRIVACY.md 为准。',

    /* Download Page */
    dl_kicker: 'WEB 发布下载中心 · 六大桌面应用',
    dl_heading: '下载 Hikoo 桌面工作台与独立插件',
    dl_sub: '纯静态发布清单优先读取 releases-latest.json，并支持实时回退查询 GitHub Releases。所有安装包均附带 SHA256 校验值。',
    dl_back_home: '返回产品首页',
    dl_refresh_btn: '检查 GitHub 最新版本',
    dl_refreshing: '正在检查 GitHub Releases…',
    dl_open_github_releases: '前往 GitHub Releases',

    dl_source_static: '数据源：静态发布清单 (releases-latest.json)',
    dl_source_github: '数据源：GitHub Releases 实时回退',
    dl_source_pending: '状态：首个公开版本筹备中 · 尚无正式安装包',
    dl_source_unavailable: '状态：当前离线或 GitHub API 限流，请直接访问 GitHub Releases',

    dl_channel_stable: '稳定版',
    dl_channel_prerelease: '预发布版',
    dl_published_at: '发布于 {date}',
    dl_version_pending: '即将发布',

    dl_rec_detected: '已为您推荐当前系统：{platform}',
    dl_rec_mobile: '当前为移动设备 · 请在桌面端安装（支持 macOS / Windows / Linux）',
    dl_rec_unknown: '未识别桌面架构 · 请按下方系统矩阵选择安装包',
    dl_rec_cta_download: '下载 {app} ({format})',
    dl_rec_cta_pending: '前往 GitHub Releases 查看',
    dl_companion_badge: '开源构建',
    dl_companion_title: '从源码本地构建 Hikoo',
    dl_companion_desc: '所有核心基座与独立插件均公开托管于 GitHub（Node.js 20+ 与 pnpm 10.31.0），随时可克隆八仓源码在本地启动调试。',
    dl_companion_cta_guide: '阅读构建指南',
    dl_companion_cta_market: '浏览 Market of AI',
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
    dl_app_main_desc: '完整多 Agent 协作桌面工作台，内置秘书统筹、项目组、知识库·忆庭与插件工作台壳。',
    dl_app_gateway_title: '网关 · Gate of AI',
    dl_app_gateway_desc: '万径通：本机多协议模型网关、上游代理、容灾路由与 Vault 凭据隔离。',
    dl_app_tools_title: '工具 · Hand of AI',
    dl_app_tools_desc: 'AI之手：Skill 技能包、MCP 服务器与场景化工具组合管理。',
    dl_app_identity_title: '身份 · Path of AI',
    dl_app_identity_desc: '命途：开放身份声明与本机引擎纳管，登录态由原生客户端保管。',
    dl_app_workspace_title: '工作区 · Library of AI',
    dl_app_workspace_desc: '友AI之馆：开放工作区目录、Git worktree 并行隔离与安全导出。',
    dl_app_session_title: '历史会话 · Echoes of AI',
    dl_app_session_desc: 'AI的回响：全量会话归档、全文检索与跨引擎上下文交接。',

    dl_notes_heading: '版本更新说明',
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
    notfound_desc: '你访问的链接可能已迁移或拼写有误。可以返回 Hikoo 产品首页，或直达六大桌面应用下载页。',
    notfound_home: '返回首页',
    notfound_download: '前往下载页',
  },

  en: {
    meta_home_title: 'Hikoo — Local-First Multi-Agent Desktop Workbench',
    meta_home_desc: 'Hikoo is a local-first desktop workbench for multi-agent collaboration with a coordinator secretary, isolated identities, local model gateway, and open ~/.hikoo formats.',
    meta_download_title: 'Download Hikoo — Six Official Desktop Apps',
    meta_download_desc: 'Download the Hikoo desktop workbench and five standalone plugin apps (Gateway, Tools, Identities, Workspaces, Sessions) for macOS, Windows, and Linux.',
    meta_404_title: 'Page Not Found — Hikoo',

    nav_skip: 'Skip to main content',
    nav_overview: 'Overview',
    nav_modules: 'Modules',
    nav_ecosystem: 'Ecosystem',
    nav_download: 'Download',
    nav_market: 'Market',
    nav_eval: 'Eval',
    nav_github: 'GitHub',
    nav_menu_open: 'Open navigation menu',
    nav_menu_close: 'Close navigation menu',
    lang_toggle_label: 'Switch to Chinese',
    lang_toggle_text: '中文',
    theme_to_dark: 'Switch to dark theme',
    theme_to_light: 'Switch to light theme',
    theme_day: 'Day',
    theme_night: 'Night',

    /* Home Hero */
    hero_eyebrow: 'LOCAL-FIRST · MULTI-AGENT DESKTOP WORKBENCH',
    hero_badge_pending: 'Open Source · First Public Release Incoming',
    hero_badge_live: 'Latest Stable {version}',
    hero_title_line1: 'Multi-agent collaboration,',
    hero_title_line2: 'homed on your own desktop.',
    hero_lead: 'Grounded in the open ~/.hikoo directory, Hikoo brings a coordinator secretary, multi-agent project groups, isolated identities, and a local model gateway into one auditable workbench. Core runtime and six official modules ship open source—your data stays yours.',
    hero_cta_download: 'Go to Downloads',
    hero_cta_github: 'Browse GitHub',
    hero_detected_os: 'Recommended · {platform}',
    hero_all_platforms: 'macOS, Windows & Linux',
    hero_stat1_value: '6',
    hero_stat1_label: 'Official Desktop Apps (Workbench + 5 Standalone Plugins)',
    hero_stat2_value: '38 · 9 · 48',
    hero_stat2_label: 'Harness Adapters · Channels · Provider Presets',
    hero_stat3_value: '~/.hikoo',
    hero_stat3_label: 'Open Local Directory, Zero Cloud Lock-in',

    /* Interactive Workbench Specimen */
    specimen_caption: 'Interactive preview · Select a navigation item to inspect each module',
    specimen_rail_label: 'Hikoo desktop workbench navigation preview',
    specimen_nav_main: 'As AI Has Written',
    specimen_nav_workspace: 'Workspaces',
    specimen_nav_session: 'Sessions',
    specimen_nav_knowledge: 'Knowledge Base',
    specimen_nav_gateway: 'Gateway',
    specimen_nav_identity: 'Identities',
    specimen_nav_tools: 'Tools',

    specimen_main_tag: 'Main Workbench · Project Groups',
    specimen_main_title: 'Secretary Coordination & Agent Relay',
    specimen_main_desc: 'A dedicated secretary plans milestones and gates deliveries while specialized agents collaborate inside one workspace via durable messages and numbered docs.',
    specimen_main_row1_k: 'Secretary',
    specimen_main_row1_v: 'Task routing, push gates, and idle escalation',
    specimen_main_row2_k: 'Group Delivery',
    specimen_main_row2_v: 'Authenticated member MCP with durable local logs',
    specimen_main_row3_k: 'Seat Handoff',
    specimen_main_row3_v: 'Multi-identity relays without cross-session bleed',

    specimen_workspace_tag: 'Library of AI',
    specimen_workspace_title: 'Open Workspaces & Git Worktrees',
    specimen_workspace_desc: 'Each project group receives an explicit workspace directory and isolated Git worktree so parallel builds and reviews never collide.',
    specimen_workspace_row1_k: 'Open Layout',
    specimen_workspace_row1_v: 'Human-readable ~/.hikoo/workspaces/ layout',
    specimen_workspace_row2_k: 'Worktrees',
    specimen_workspace_row2_v: 'Parallel branches built and verified in isolation',
    specimen_workspace_row3_k: 'Safe Exports',
    specimen_workspace_row3_v: 'Redacted archives with verifiable manifests',

    specimen_session_tag: 'Echoes of AI',
    specimen_session_title: 'Session Archives & Cross-Engine Handoff',
    specimen_session_desc: 'Archive sessions across coding engines with fast full-text search, workspace context retrieval, and seamless continuation.',
    specimen_session_row1_k: 'Full-Text Search',
    specimen_session_row1_v: 'Locate prior decisions across projects in milliseconds',
    specimen_session_row2_k: 'Engine Handoff',
    specimen_session_row2_v: 'Continue active threads cleanly across harnesses',
    specimen_session_row3_k: 'Open Archives',
    specimen_session_row3_v: 'Inspectable local transcripts built for longevity',

    specimen_knowledge_tag: 'Built-in Capability · Role: Yiting (Memory Court)',
    specimen_knowledge_title: 'Knowledge Base · Memory Court',
    specimen_knowledge_desc: 'Plain-name navigation as “Knowledge Base”, personified as “Yiting (忆庭)”—curating durable workspace facts, team conventions, and auditable recall.',
    specimen_knowledge_row1_k: 'Plain Nav Name',
    specimen_knowledge_row1_v: 'Knowledge Base — instantly clear on day one',
    specimen_knowledge_row2_k: 'Curator Role',
    specimen_knowledge_row2_v: 'Yiting (忆庭) maintains structured project memory',
    specimen_knowledge_row3_k: 'Auditable Notes',
    specimen_knowledge_row3_v: 'Plain Markdown and structured indices you can edit',

    specimen_gateway_tag: 'Gate of AI',
    specimen_gateway_title: 'Local Multi-Protocol Gateway & Failover',
    specimen_gateway_desc: 'Route local and upstream model calls through one local proxy with protocol translation, header normalization, failover, and Vault isolation.',
    specimen_gateway_row1_k: 'Protocol Bridge',
    specimen_gateway_row1_v: 'Unify provider APIs without duplicating client configs',
    specimen_gateway_row2_k: 'Failover',
    specimen_gateway_row2_v: 'Health-aware model group fallback on quota limits',
    specimen_gateway_row3_k: 'Vault Isolation',
    specimen_gateway_row3_v: 'API keys stay strictly outside workspace repositories',

    specimen_identity_tag: 'Path of AI',
    specimen_identity_title: 'Multi-Identity & Local Engine Registry',
    specimen_identity_desc: 'Declare multiple working seats and local CLI harnesses cleanly while native logins and browser profiles remain owned by each client.',
    specimen_identity_row1_k: 'Open Declarations',
    specimen_identity_row1_v: 'Inspectable profile manifests bound per workspace',
    specimen_identity_row2_k: 'Strict Custody',
    specimen_identity_row2_v: 'Native credentials stay with their respective apps',
    specimen_identity_row3_k: 'Engine Health',
    specimen_identity_row3_v: 'Track installed local coding harnesses in one place',

    specimen_tools_tag: 'Hand of AI',
    specimen_tools_title: 'Skills, MCP Servers & Tool Bundles',
    specimen_tools_desc: 'Assemble Skills and MCP servers using open formats, assigning scoped tool bundles per workspace and agent seat.',
    specimen_tools_row1_k: 'Skill Packs',
    specimen_tools_row1_v: 'Reusable workflow instructions mounted by role',
    specimen_tools_row2_k: 'MCP Lifecycle',
    specimen_tools_row2_v: 'Inspectable server status and scoped environment vars',
    specimen_tools_row3_k: 'Tool Presets',
    specimen_tools_row3_v: 'Switch between coding, review, and writing profiles',

    /* Pillars */
    pillars_kicker: '01 / DESIGN PHILOSOPHY',
    pillars_heading: 'Restrained like a reference volume. Reliable like a workshop.',
    pillars_sub: 'No opaque cloud lock-in and no gimmick templates. Hikoo turns multi-agent work into verifiable local primitives.',
    pillar1_title: 'Secretary & Multi-Agent Project Groups',
    pillar1_desc: 'Coordinate engineering, writing, and review seats inside one workspace with durable group delivery, numbered documents, and clear task states.',
    pillar2_title: 'Multi-Identity & Engine Isolation',
    pillar2_desc: 'Bind distinct accounts and local harnesses per seat while keeping native client logins and browser state cleanly separated.',
    pillar3_title: 'Local Multi-Protocol Model Gateway',
    pillar3_desc: 'Consolidate upstream routing, protocol adaptation, failover policies, and Vault-isolated credentials in one auditable local gateway.',
    pillar4_title: 'Open ~/.hikoo Format, Zero Lock-in',
    pillar4_desc: 'Workspaces, transcripts, Knowledge Base notes, and Skill/MCP definitions live in plain local files you can version, back up, or migrate anytime.',

    /* Modules Section */
    modules_kicker: '02 / CORE MODULES & STANDALONE PLUGINS',
    modules_heading: 'One desktop workbench. Six official modules.',
    modules_sub: 'Clear, plain-spoken navigation across every capability. Five specialist plugins also launch as standalone desktop windows.',
    module_main_badge: 'Main Desktop App · As AI Has Written',
    module_main_name: 'As AI Has Written',
    module_main_desc: 'The primary Hikoo workbench uniting Secretary orchestration, multi-agent project groups, authenticated member MCP, identity relays, and the desktop plugin host.',
    module_main_cta_dl: 'Download Main App',
    module_main_cta_repo: 'View Repository',
    module_standalone_tag: 'Standalone Plugin App',
    module_builtin_tag: 'Built-in · Role: Yiting (忆庭)',

    mod_knowledge_name: 'Knowledge Base · Yiting',
    mod_knowledge_en: '知识库 · 忆庭',
    mod_knowledge_desc: 'Navigated plainly as Knowledge Base and personified as Yiting (Memory Court)—preserving cross-session facts, project conventions, and auditable recall.',

    mod_workspace_name: 'Workspaces',
    mod_workspace_en: 'Library of AI',
    mod_workspace_desc: 'Open workspaces, isolated Git worktrees, and safe exports for conflict-free parallel agent collaboration.',

    mod_session_name: 'Sessions',
    mod_session_en: 'Echoes of AI',
    mod_session_desc: 'Full-text searchable session archives, context extraction, and smooth handoff across coding engines.',

    mod_gateway_name: 'Gateway',
    mod_gateway_en: 'Gate of AI',
    mod_gateway_desc: 'Local multi-protocol model gateway with upstream proxying, header adaptation, failover, and Vault credential isolation.',

    mod_identity_name: 'Identities',
    mod_identity_en: 'Path of AI',
    mod_identity_desc: 'Open identity declarations and local harness management while native logins remain with their clients.',

    mod_tools_name: 'Tools',
    mod_tools_en: 'Hand of AI',
    mod_tools_desc: 'Composable Skills, MCP servers, and role-scoped tool sets shared cleanly across workspaces.',

    module_link_download: 'Download app',
    module_link_repo: 'Repository',
    module_link_included: 'Included in Hikoo Desktop',

    /* Ecosystem Section */
    eco_kicker: '03 / OPEN ECOSYSTEM & FOUNDATION',
    eco_heading: 'Open catalog. Acyclic core. Explicit licensing.',
    eco_sub: 'From the L0–L4 TypeScript foundation to the official resource catalog, every layer is open to inspection on GitHub.',
    eco_market_title: 'Market of AI · Official Open Catalog',
    eco_market_desc: 'Community-extensible catalog covering coding harnesses, external messaging channels, and model provider presets.',
    eco_m1_num: '38',
    eco_m1_label: 'Harness Adapters',
    eco_m2_num: '9',
    eco_m2_label: 'Messaging Channels',
    eco_m3_num: '48',
    eco_m3_label: 'Provider Presets',
    eco_cta_market: 'Open Market',
    eco_cta_eval: 'Open Eval',
    eco_cta_market_repo: 'Market of AI Repo',

    eco_vortex_title: 'Vortex of AI · Acyclic L0–L4 Core & Licensing',
    eco_vortex_desc: 'Open contracts (ai-law-contracts), format specs (ai-scroll-spec), core primitives, and UI kits (Apache-2.0 / CC-BY-4.0) sit cleanly below the desktop shell and runtime (AGPL-3.0-only). Refer to each repository root for governing license notices.',
    eco_vortex_cta_source: 'Explore Eight-Repo Map & Build Guide',
    eco_vortex_cta_issues: 'Open Hikoo Issues',

    /* Home Bottom Bridge */
    bridge_kicker: '04 / DESKTOP RELEASES',
    bridge_heading: 'All six official desktop apps in one release hub',
    bridge_desc: 'Installers for macOS (Apple Silicon & Intel), Windows (x64), and Linux (deb & tar.gz) with SHA256 verification and automatic platform detection.',
    bridge_cta_primary: 'Open Download Hub',
    bridge_cta_secondary: 'View GitHub Releases',

    /* Footer */
    footer_tagline: 'Local-first desktop workbench for multi-agent collaboration. Open formats, open source.',
    footer_col_product: 'Product & Releases',
    footer_col_ecosystem: 'Ecosystem',
    footer_col_community: 'Community & Source',
    footer_link_home: 'Overview',
    footer_link_download: 'Six-App Downloads',
    footer_link_releases: 'GitHub Releases',
    footer_link_market: 'Market of AI',
    footer_link_eval: 'Benchmarks & Eval',
    footer_link_arch: 'Repository Architecture',
    footer_link_repo: 'GitHub Main Repo',
    footer_link_issues: 'Issue Tracker',
    footer_link_contributing: 'Contributing',
    footer_link_security: 'Security Policy',
    footer_legal_note: 'Governing license and privacy terms live in LICENSE, NOTICE, LICENSING.md, and PRIVACY.md at each repository root.',

    /* Download Page */
    dl_kicker: 'STATIC RELEASE HUB · SIX DESKTOP APPS',
    dl_heading: 'Download Hikoo & Standalone Plugin Apps',
    dl_sub: 'Static-first release catalog backed by releases-latest.json with graceful fallback to the GitHub Releases API. Every package carries SHA256 checksums.',
    dl_back_home: 'Back to Overview',
    dl_refresh_btn: 'Check GitHub Releases',
    dl_refreshing: 'Checking GitHub Releases…',
    dl_open_github_releases: 'Open GitHub Releases',

    dl_source_static: 'Source: Static manifest (releases-latest.json)',
    dl_source_github: 'Source: Live GitHub Releases API fallback',
    dl_source_pending: 'Status: First public release pending — no installers published yet',
    dl_source_unavailable: 'Status: Offline or GitHub API rate-limited — browse GitHub Releases directly',

    dl_channel_stable: 'Stable',
    dl_channel_prerelease: 'Prerelease',
    dl_published_at: 'Published {date}',
    dl_version_pending: 'Coming Soon',

    dl_rec_detected: 'Recommended for your system: {platform}',
    dl_rec_mobile: 'Mobile browser detected — install Hikoo on macOS, Windows, or Linux',
    dl_rec_unknown: 'Select your desktop platform from the matrix below',
    dl_rec_cta_download: 'Download {app} ({format})',
    dl_rec_cta_pending: 'View on GitHub Releases',
    dl_companion_badge: 'Open Source',
    dl_companion_title: 'Build Hikoo from Source',
    dl_companion_desc: 'The acyclic core and all plugin repositories are public on GitHub (Node.js 20+ and pnpm 10.31.0). Clone the eight sibling repos to run locally.',
    dl_companion_cta_guide: 'Read Build Guide',
    dl_companion_cta_market: 'Browse Market of AI',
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
    dl_app_main_desc: 'Full multi-agent workbench with Secretary coordination, project groups, Knowledge Base (Yiting), and plugin shell.',
    dl_app_gateway_title: 'Gateway · Gate of AI',
    dl_app_gateway_desc: 'Local multi-protocol model gateway with upstream proxy, failover routing, and Vault credential isolation.',
    dl_app_tools_title: 'Tools · Hand of AI',
    dl_app_tools_desc: 'Manage Skills, MCP servers, and composable tool sets across workspaces.',
    dl_app_identity_title: 'Identities · Path of AI',
    dl_app_identity_desc: 'Open identity declarations and local harness registry while native sign-ins stay with their clients.',
    dl_app_workspace_title: 'Workspaces · Library of AI',
    dl_app_workspace_desc: 'Open workspace directories, isolated Git worktrees, and safe exports.',
    dl_app_session_title: 'Sessions · Echoes of AI',
    dl_app_session_desc: 'Searchable session archives, context retrieval, and cross-engine continuation.',

    dl_notes_heading: 'Release Notes',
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

export function getCurrentLang() {
  const lang = document.documentElement.dataset.lang;
  return lang === 'en' ? 'en' : 'zh';
}

export function t(key, vars = null, lang = getCurrentLang()) {
  const dict = COPY[lang] || COPY.zh;
  let text = dict[key] ?? COPY.zh[key] ?? key;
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
  document.documentElement.dataset.lang = lang;
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';

  const pageKey = document.body?.dataset?.page || 'home';
  if (pageKey === 'download') {
    document.title = t('meta_download_title', null, lang);
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta_download_desc', null, lang));
  } else if (pageKey === '404') {
    document.title = t('meta_404_title', null, lang);
  } else {
    document.title = t('meta_home_title', null, lang);
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta_home_desc', null, lang));
  }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!key) return;
    el.textContent = t(key, null, lang);
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (!key) return;
    el.setAttribute('aria-label', t(key, null, lang));
  });
}
