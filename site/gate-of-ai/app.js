import { getCurrentLang, registerPageCopy } from "../assets/scripts/i18n.js";
import { HikooMotion } from "../assets/scripts/motion.js";

export const PAGE_COPY = {
    zh: {
      _title: "万径通 · Gate of AI — 多家模型一窗通用，一家限流自动换路",
      _description: "独立轻量工具 万径通：内置 48 个官方模型供应商预设，在各类本地 Harness 中混用多家模型并自动跨协议容灾切换；支持 HTTP / SOCKS5h 远程 DNS 独立代理出口、本机 Vault 密钥零上传与多维用量报表。",
      brandAria: "万径通 · Gate of AI 回到页首",
      brandName: "万径通",
      brandSub: "Gate of AI",
      navAria: "章节导航",
      nav: {
        providers: "壹 · 多家混用",
        failover: "贰 · 自动换路",
        capabilities: "叁 · 出口与账单",
        showcase: "真实小窗",
        start: "三步上手",
        cta: "三步上手",
      },
      cover: {
        rubric: "卷贰 · 万径通 · GATE OF AI",
        aside: "轻量独立小窗 · 多供应商网关与不断流换路",
        line1: "多家模型一窗通用，",
        line2: "一家限流自动换路。",
        epigraph: "「 哪条路走累了就交给下一家，别让灵感停在半路呀 」",
        folio: "扉页 · 解决什么问题",
        lead: "写代码写到兴头上撞上 429 限流或余额见底，还得自己停下来切模型、改代理，真扫兴呀。",
        copy: "装上万径通 就省心多啦——内置 48 个官方供应商预设，编成自动接力模型组实现多协议容灾，配合 SOCKS5h 远程 DNS 独立出口与本机 Vault 密钥零上传，点右侧透视标签就能直接看清换路与花费。",
        ctaPrimary: "亲自试切路 →",
        ctaSecondary: "看真实窗口",
        a1n: "壹 · 48 供应商预设",
        a1t: "一家客户端同时接多路模型，内置 48 个官方供应商预设与本机 Vault 密钥零上传。",
        a2n: "贰 · 多协议容灾",
        a2t: "排成模型组，遇限流超时跨协议无感接棒，开发不断流。",
        a3n: "叁 · SOCKS5h 与账单",
        a3t: "按供应商配 SOCKS5h 远程 DNS 独立代理、多维统计出报表，市场一键复用。",
        plateAria: "万径通 自动投递与右侧能力焦点联动演示",
        plateKicker: "LIVE DISPATCH · 信封自动换路演示",
        sendBtn: "再发一封 →",
        resetBtn: "重置额度",
        senderTitle: "你的 AI 对话",
        lensAria: "高亮观察图版中的具体能力",
        lensTitle: "重点透视",
        lensAll: "全景",
        lensFailover: "自动换路",
        lensExit: "出口 IP",
        lensCost: "成本可视化",
        laneHint: "点右侧标签高亮对应数据 · 点任意通道可手动耗尽/恢复额度",
      },
      p1: {
        folio: "第一章 · MULTI-PROVIDER IN ONE HARNESS",
        num: "壹",
        heading: "多家供应商，一窗混着用。",
        lead: "临时想借 DeepSeek、OpenAI 或本机 Ollama 搭把手，还得退出来改环境变量？太折腾啦——在万径通 里一次性接好，各类支持的本地 Harness（如 Claude Code、Codex、OpenCode 等）当场就能随心混用哦。",
        matrixAria: "单个 Harness 同时挂载多家模型供应商交互演示",
        harnessLabel: "示例本地 Harness",
        harnessAria: "选择要演示的本地 Harness",
      },
      p2: {
        folio: "第二章 · SILENT MODEL-GROUP FAILOVER",
        num: "贰",
        heading: "一家限流，自动无感换路。",
        lead: "跑长任务最怕半夜撞上 429 限流或 5xx 超时直接断片呢——把不同供应商编进同一个模型组，背后自动转协议接棒。点一下左侧 #1 线路模拟限流，再点测试看看它怎么悄悄接住吧。",
      },
      act2: {
        wbAria: "万径通 模型组无感换路与跨协议承接交互演练",
        leftTitle: "万径通 · 编排模型组与出口",
        leftNote: "跨协议自动转换 · 无需人工盯着",
        groupTabsAria: "选择要演练的模型组",
        gFailover: "研发不断流模型组",
        gRoundRobin: "日常轻量轮询组",
        resetBtn: "恢复全部健康",
        proxyLabel: "出口代理",
        proxyAria: "选择测试请求的代理出口",
        pDirect: "直连",
        pTokyo: "东京节点",
        pSystem: "跟随系统",
        bridge: "点测试调度",
        rightTitle: "本次请求路由与跨协议承接实况",
        pendingBtn: "按新配置再测一次 →",
        detailHeading: "路由与协议承接明细",
        traceHeading: "本次调度链路轨迹",
        footnote: '<strong>小提示：</strong>万径通 只在你自己电脑上跑本机按需网关，不对外暴露公网接口。想给不同 AI 身份配各自模型组，随时搭 <a class="app-jump" href="../path-of-ai/">命途 ↗</a> 或翻开 <a class="app-jump" href="../as-ai-has-written/">如AI所书 ↗</a> 吧。',
      },
      showcase: {
        folio: "真实窗口 · ACTUAL STANDALONE WINDOW",
        heading: "真实窗口长这样。",
        lead: "单装这一个小窗就行，不绑别的软件。右边三枚书签正好对应前三章，点图可以放大细看哦。",
        zoomAria: "点击放大查看 万径通 独立窗口高清实景",
        imgAlt: "万径通 日间羊皮纸独立窗口真实界面，展示研发不断流模型组与 3 条跨协议降级路线",
        caption: "万径通 独立窗口实景 · 当前选中「研发不断流模型组」",
        zoomBtn: "放大细看",
        notesAria: "真实界面三条导览注脚",
        notesLeft: "书签导览",
        notesRight: "悬停或点印记联动",
        pin1Aria: "位置 1",
        pin2Aria: "位置 2",
        pin3Aria: "位置 3",
        c1Title: "左侧 · 模型组清单与随时新建（第一章）",
        c1Body: "常用模型组排在手边，协议类型与健康线路数一眼看清。",
        c2Title: "右侧 · 顺位接力与一键探测（第二章）",
        c2Body: "顺位串起多条跨协议通道，自动标出协议转换，右上角可一键全链路探测。",
        c3Title: "顶栏六大分区 · 代理、报表与市场（第三章）",
        c3Body: "直达「供应商」「模型组」「网络代理」「用量与诊断」「市场」，全收在一扇窗里。",
        lbTitle: "万径通 · 独立小窗高清实景",
        lbClose: "合上 (ESC)",
        lbCap: "① 左侧：模型组清单　·　② 右侧：顺位接力与一键探测　·　③ 顶栏：供应商、模型组、网络代理、用量与诊断、市场",
      },
      interlude: {
        line1: "「一家耗尽，下一家悄悄接着跑呀。」",
        line2: "多家混用、跨协议换路、分路出口与清晰报表——全收在这扇安静的小门里啦。",
      },
      act3: {
        folio: "第三章 · EXIT IPS · REPORTS · MARKET",
        num: "叁",
        heading: "分路出口、明账报表与市场。",
        lead: "路通了，还得走得稳、算得清、能偷懒呀——出口各走各路不打架，花费一键出报表，好配置还能去市场抱现成的。",
        r1Title: "SOCKS5h 远程 DNS 与分路出口",
        r1Body: "内置 HTTP / SOCKS5h（远程 DNS 解析防污染与泄露）独立代理节点池，海外接口锁固定节点防风控，国内与本机 Ollama 稳稳直连不绕路，API 密钥与代理凭据全程保存在本机 Vault 绝不上传。",
        r1Bar: "按出口类型筛选，看看各家各走哪条路",
        proxyFilterAria: "按出口类型筛选代理路由",
        fAll: "全部出口",
        fNode: "独立代理 IP",
        fDirect: "直连不绕路",
        r2Title: "多维统计用量，一键出报表",
        r2Body: "按今日、近 7 天或 30 天，随手切供应商、模型、模型组看清请求数、缓存省量与救场次数——点一下就能生成清爽报表对账哦。",
        r2Bar: "多维度用量统计与汇总报表",
        rangeAria: "切换统计时间范围",
        rToday: "今日",
        r7d: "近 7 天",
        r30d: "近 30 天",
        dimAria: "切换用量统计维度",
        dimProvider: "按供应商",
        dimModel: "按模型",
        dimGroup: "按模型组",
        reportHint: "按当前时间与维度一键生成汇总报表，复盘对账很省事",
        reportBtn: "生成报表预览",
        copyReportBtn: "复制报表",
        r3Title: "公开市场，能淘也能干净分享",
        r3Body: "懒得自己填每家地址和映射？去市场一键<strong>抱回</strong>现成的单条预设或整套模型组，拉回来随便 Fork 微调；分享时你的密钥与代理账密都会乖乖留在自己电脑里呢。",
        chPublic: "48 官方供应商预设 + 公开市场 · 已就绪",
        chTeam: "团队统一配额分发 · 筹备中",
        r3Bar: "市场小窗体验 · 单条预设与整套模型组皆可",
        r3Hint: "切换「淘回」与「分享」试试",
        mktAria: "切换市场下载与上传演示",
        mktTabDl: "从公开市场淘回",
        mktTabUp: "分享到公开市场",
        dlTargetLabel: "抱回来后收进哪一格：",
        dlTargetAria: "选择下载归入的本地分类",
        dlF1: "研发主力网关",
        dlF2: "日常平价池",
        forkHint: "拉回本地就是自由副本（Fork）· 上游更新模型映射时温和合并，不冲掉你的出口配置",
        forkBtn: "演示合并上游更新",
        upSelAria: "选择要上传分享的对象",
        upGroupTitle: "分享整套模型组方案",
        upGroupSub: "分享接力顺位、跨协议映射与策略",
        upProvTitle: "分享单条供应商预设",
        upProvSub: "分享一家接口参数与推荐模型",
        upK1: "发布内容",
        upK2: "发包时选分类",
        upV2: "上传那一刻再选市场货架，只带出路线结构与说明",
        upK3: "乖乖留在本地",
        upV3: "你的密钥、OAuth 登录态与代理账密绝不外带",
        upChPubTitle: "公开市场",
        upChPubSub: "按分类检索，一键抱走",
        upChTeamTitle: "团队统一配额分发",
        upChTeamSub: "面向团队集中下发线路与额度上限",
        devBadge: "筹备中",
        omtAria: "One more thing：Hikoo 主应用如AI所书介绍与全系快捷入口",
        omtBadge: "ONE MORE THING",
        omtSubkicker: "Hikoo 主应用 · 如AI所书 · AS AI HAS WRITTEN",
        omtTitle: "多 AI 组队共用不断流网关？直接上「如AI所书」。",
        omtBody: "单人切路还不够过瘾的话，翻开旗舰主应用「如AI所书」吧：五项能力合进同一本书，模型组全组共享，还能按角色分配；首席秘书帮你盯进度，人在外面也能在微信或飞书里问它哦。",
        omtP1: "五项能力原生合体，全组共享不断流模型网关与本机 Vault 隔离",
        omtP2: "按项目组与 AI 角色分配主力、快审或平价路线池",
        omtP3: "首席秘书可以接到微信或飞书",
        omtCta: "前往 如AI所书（主应用）→",
        omtSuiteLabel: "或按需单独看看其他工具：",
        omtLinkPath: "命途 · 身份与多开 ↗",
        omtLinkHand: "AI之手 · 插件包按需带入 ↗",
        omtLinkLib: "友AI之馆 · 工作区零拷贝 ↗",
        omtLinkEcho: "AI的回响 · 外部对话秒搜 ↗",
      },
      finale: {
        ctaDownload: "前往下载页获取安装包 →",
        folio: "尾章 · 渐进式上手",
        heading: "渐进式上手，三步就好。",
        note: '不用推倒重配——先接进现有供应商、再排接力组。想按身份分模型组搭 <a class="app-jump" href="../path-of-ai/">命途 ↗</a>，想多 AI 组队看 <a class="app-jump" href="../as-ai-has-written/">如AI所书 ↗</a>。',
        s1Title: "装上应用，接进现有供应商",
        s1Body: "从 48 个官方预设或已有订阅一键接好，API 密钥只存本机 Vault 绝不上传，顺手给每家分好 SOCKS5h 独立代理或直连，原本的调用习惯一点不打乱。",
        s1Flow: "选内置预设 / 订阅登录 → 逐家指定出口 IP 或直连",
        s1Shot: "界面指引：「供应商」页一键添加多家模型接口（含订阅 OAuth 与本机 Ollama），并独立勾选代理节点或直连。",
        s2Title: "排进模型组，一键测通接力链",
        s2Body: "把主力与备用模型拖进同一个模型组，跨协议转换会自动标好，点一下「探测全部路线」确认畅通无阻。",
        s2Flow: "顺位排好主备通道 → 自动标跨协议 → 一键探测畅通",
        s2Shot: "界面指引：「模型组」页按顺位排好 3 条跨协议接力路线，右上角点击「探测全部路线」亮起绿色延迟结果。",
        s3Title: "连上本地 AI，放心跑长任务",
        s3Body: "在任意支持的本地 Harness 里选中这个模型组就能安心开工——限流自动无感切路，随时回来翻账单和报表。",
        s3Flow: "绑定本地 Harness → 自动换路不断流 → 多维用量报表",
        s3Shot: "界面指引：任意已绑定 Harness 指向模型组入口，并在「用量与诊断」页查看按供应商/模型组的花费与救场报表。",
        shotBadge: "操作流程 · STEP",
        brand: "万径通 · Gate of AI",
        tagline: "多家模型一窗通用，一家限流自动换路，出口与账单全清。",
        cta: "快速上手提示",
        mainApp: "直接看主应用「如AI所书」→",
        back: "浏览 Hikoo 全系",
        tip: '<strong>渐进式接入，单装即用哦：</strong>无需捆绑其他软件，装好就能统一管理多家供应商、跨协议模型组、独立出口 IP 与多维报表；想按身份分池再搭 <a class="app-jump" href="../path-of-ai/">命途 ↗</a> 或 <a class="app-jump" href="../as-ai-has-written/">如AI所书 ↗</a> 就好啦。',
        close: "收起",
        copy: "© 2026 万径通 · Gate of AI · Hikoo Series",
        top: "回到扉页",
        home: "全系书目",
      },
    },
    en: {
      _title: "Gate of AI — Multi-Provider Gateway with Silent Failover",
      _description: "Standalone tool Gate of AI: 48 official provider presets, silent cross-protocol failover across local Harnesses, per-provider HTTP/SOCKS5h remote-DNS proxy routing, zero-upload local Vault secret storage, and multi-axis usage reports.",
      brandAria: "Gate of AI back to top",
      brandName: "Gate of AI",
      brandSub: "万径通",
      navAria: "Section navigation",
      nav: {
        providers: "I · Providers",
        failover: "II · Failover",
        capabilities: "III · Exits & Reports",
        showcase: "Real Window",
        start: "Quick Start",
        cta: "Quick Start",
      },
      cover: {
        rubric: "VOL. II · GATE OF AI · STANDALONE TOOL",
        aside: "Lightweight standalone app · Multi-provider gate & silent failover",
        line1: "Mix every provider in one window.",
        line2: "Fail over silently on any limit.",
        epigraph: "“When one road tires out, let the next take over—never stall mid-thought.”",
        folio: "FRONTISPIECE · WHAT IT SOLVES",
        lead: "Hitting a 429 rate limit or empty balance mid-flow—and stopping to swap models and proxies by hand—really breaks the spell, doesn't it?",
        copy: "Open Gate of AI instead: pick from 48 official provider presets, link them into cross-protocol failover groups with SOCKS5h remote-DNS exit routing and zero-upload local Vault storage, and spotlight every metric on the right.",
        ctaPrimary: "Try Failing Over →",
        ctaSecondary: "See Real Window",
        a1n: "I · 48 Provider Presets",
        a1t: "Mix providers in one client—48 official presets with zero-upload local Vault.",
        a2n: "II · Silent Failover",
        a2t: "Group models so 429s and timeouts cross protocols with zero interruption.",
        a3n: "III · SOCKS5h & Reports",
        a3t: "Per-vendor SOCKS5h remote-DNS exits, multi-axis spend reports, and marketplace recipes.",
        plateAria: "Live envelope auto-failover dispatch with right-rail capability spotlight tabs",
        plateKicker: "LIVE DISPATCH · AUTO-FAILOVER",
        sendBtn: "Send Request →",
        resetBtn: "Refill Quotas",
        senderTitle: "Your AI Chat",
        lensAria: "Highlight a specific capability inside the dispatch diagram",
        lensTitle: "Spotlight",
        lensAll: "Overview",
        lensFailover: "Failover",
        lensExit: "Exit IP",
        lensCost: "Cost",
        laneHint: "Use right tabs to spotlight metrics · Click any lane to drain or refill quota",
      },
      p1: {
        folio: "CHAPTER I · MULTI-PROVIDER IN ONE HARNESS",
        num: "I",
        heading: "Multiple providers, one window.",
        lead: "Rewriting env vars just to borrow DeepSeek, OpenAI, or local Ollama? Way too much fuss—plug them into Gate of AI once and reach them together from any supported local Harness (such as Claude Code, Codex, OpenCode, and more).",
        matrixAria: "Interactive single-harness multi-provider switcher",
        harnessLabel: "Sample Local Harness",
        harnessAria: "Choose a local Harness",
      },
      p2: {
        folio: "CHAPTER II · SILENT MODEL-GROUP FAILOVER",
        num: "II",
        heading: "Hit a limit? Fail over silently.",
        lead: "Nothing ruins a long coding run like a surprise 429 or 5xx timeout—group providers together so Gate of AI translates protocols and hands off behind the scenes. Trip Route #1 below and test how smoothly it recovers.",
      },
      act2: {
        wbAria: "Interactive model-group failover and cross-protocol recovery mock",
        leftTitle: "Gate of AI · Model Groups",
        leftNote: "Auto protocol · Zero babysitting",
        groupTabsAria: "Select a model group to test",
        gFailover: "Zero-Drop Coding Group",
        gRoundRobin: "Daily Lightweight Pool",
        resetBtn: "Restore All Healthy",
        proxyLabel: "Proxy Exit",
        proxyAria: "Choose proxy exit for test request",
        pDirect: "Direct",
        pTokyo: "Tokyo Node",
        pSystem: "Follow System",
        bridge: "Run Test",
        rightTitle: "Live Routing & Cross-Protocol Result",
        pendingBtn: "Re-test Updated Setup →",
        detailHeading: "Route & Protocol Ledger",
        traceHeading: "Dispatch Trace",
        footnote: '<strong>Quick note:</strong> Gate of AI runs strictly on your own machine as a local gateway—never an open public server. Want separate model groups per AI identity? Pair <a class="app-jump" href="../path-of-ai/">Path of AI ↗</a> or open <a class="app-jump" href="../as-ai-has-written/">As AI Has Written ↗</a>.',
      },
      showcase: {
        folio: "REAL WINDOW · STANDALONE",
        heading: "Here's the real window.",
        lead: "One light standalone app with zero forced bundles. Three bookmarks on the right map straight to Chapters I–III—click the image to zoom in.",
        zoomAria: "Zoom in on the real Gate of AI standalone window",
        imgAlt: "Real standalone daylight window of Gate of AI showing the Zero-Drop Coding model group with 3 cross-protocol routes",
        caption: "Real Gate of AI window · Zero-Drop Coding Group selected",
        zoomBtn: "Zoom In",
        notesAria: "Three interface callouts",
        notesLeft: "BOOKMARK GUIDE",
        notesRight: "Hover or click pins",
        pin1Aria: "Pin 1",
        pin2Aria: "Pin 2",
        pin3Aria: "Pin 3",
        c1Title: "Left · Model group roster & quick create (Chapter I)",
        c1Body: "Your model groups sit neatly on the left with protocol badges and healthy route counts.",
        c2Title: "Right · Ordered relay & route probe (Chapter II)",
        c2Body: "Chains multiple providers across protocols and probes every hop in one click.",
        c3Title: "Top bar · Exits, usage reports & market (Chapter III)",
        c3Body: "Jump straight across Providers, Model Groups, Proxy, Usage & Diagnostics, and Market.",
        lbTitle: "Gate of AI · Full-Resolution Window",
        lbClose: "Close (ESC)",
        lbCap: "① Left: Model groups  ·  ② Right: Ordered relay & probe  ·  ③ Top bar: Providers, Groups, Proxy, Usage & Market",
      },
      interlude: {
        line1: "“One provider hits its limit; the next picks right up.”",
        line2: "Multi-provider access, silent failover, per-vendor exit IPs, and clear reports—all behind one quiet door.",
      },
      act3: {
        folio: "CHAPTER III · EXIT IPS · REPORTS · MARKET",
        num: "III",
        heading: "Dedicated exits, reports & market.",
        lead: "Fast routes are even sweeter when exits never clash, costs stay crystal clear, and proven recipes are one click away.",
        r1Title: "Per-provider SOCKS5h remote-DNS exits & Vault",
        r1Body: "Assign steady HTTP / SOCKS5h (remote DNS resolution) nodes per overseas vendor while keeping domestic endpoints and local Ollama direct—all keys stay isolated in your local Vault with zero cloud upload.",
        r1Bar: "Filter by exit mode to see where each provider routes",
        proxyFilterAria: "Filter exit IP routes by mode",
        fAll: "All Exits",
        fNode: "Dedicated Proxy IP",
        fDirect: "Direct (No Proxy)",
        r2Title: "Multi-axis usage stats & instant reports",
        r2Body: "Slice Today, 7 Days, or 30 Days by Provider, Model, or Group—then generate a clean summary report whenever it's time to review.",
        r2Bar: "Multi-dimensional usage stats & report generator",
        rangeAria: "Select usage time window",
        rToday: "Today",
        r7d: "Last 7 Days",
        r30d: "Last 30 Days",
        dimAria: "Select breakdown dimension",
        dimProvider: "By Provider",
        dimModel: "By Model",
        dimGroup: "By Group",
        reportHint: "Generate a clean summary report for the active window & dimension",
        reportBtn: "Preview Report",
        copyReportBtn: "Copy Report",
        r3Title: "Public market: borrow or share cleanly",
        r3Body: "Skip manual endpoint setup—<strong>grab</strong> proven provider presets or full model groups as editable Forks. When you share, API keys and proxy logins stay strictly on your Mac.",
        chPublic: "48 Official Presets + Public Market · Ready",
        chTeam: "Team Quota Distribution · Soon",
        r3Bar: "Market preview · Single presets & full groups",
        r3Hint: "Switch Pick & Share",
        mktAria: "Switch marketplace download and upload preview",
        mktTabDl: "Pick From Market",
        mktTabUp: "Share to Market",
        dlTargetLabel: "File into my local shelf:",
        dlTargetAria: "Choose local folder for downloaded preset",
        dlF1: "Core Coding Gate",
        dlF2: "Daily Budget Pool",
        forkHint: "Editable local Fork · Merge upstream model-map updates cleanly without losing your exit IPs",
        forkBtn: "Preview Upstream Merge",
        upSelAria: "Choose what to share publicly",
        upGroupTitle: "Share Full Model Group",
        upGroupSub: "Share relay order, protocol maps & policy",
        upProvTitle: "Share Provider Preset",
        upProvSub: "Share one endpoint preset & models",
        upK1: "Payload",
        upK2: "Shelf on publish",
        upV2: "Chosen only when publishing—exports route structure and notes cleanly",
        upK3: "Stays on your Mac",
        upV3: "Your API keys, OAuth logins, and proxy credentials never leave your machine",
        upChPubTitle: "Public Marketplace",
        upChPubSub: "Searchable and one-click ready",
        upChTeamTitle: "Team Quota Distribution",
        upChTeamSub: "Centralized team routes and budget limits",
        devBadge: "Soon",
        omtAria: "One more thing: Flagship main app As AI Has Written spotlight and sibling shortcuts",
        omtBadge: "ONE MORE THING",
        omtSubkicker: "HIKOO FLAGSHIP MAIN APP · AS AI HAS WRITTEN",
        omtTitle: "Sharing a failover gateway across a multi-AI team? Meet “As AI Has Written”.",
        omtBody: "Want more than solo failover? Open our flagship app As AI Has Written. All five tools share one desk, model pools are shared across the team and assigned per role, and you can ask the chief secretary for updates from WeChat or Lark.",
        omtP1: "All five tools built in natively—shared failover gateway & local Vault isolation",
        omtP2: "Assign primary, fast-review, or budget pools per project group and role",
        omtP3: "A chief secretary you can reach from WeChat or Lark",
        omtCta: "Open As AI Has Written →",
        omtSuiteLabel: "Or explore sibling standalone tools:",
        omtLinkPath: "Path of AI · Multi-Open ↗",
        omtLinkHand: "Hand of AI · Plugin Packs ↗",
        omtLinkLib: "Library of AI · Zero-Copy Workspaces ↗",
        omtLinkEcho: "Echoes of AI · External Chat Search ↗",
      },
      finale: {
        ctaDownload: "Download Installer →",
        folio: "EPILOGUE · PROGRESSIVE ONBOARDING",
        heading: "Progressive setup, three steps.",
        note: 'Zero disruption to your workflow—connect existing providers first, compose relays at your own pace. Pair <a class="app-jump" href="../path-of-ai/">Path of AI ↗</a> per identity, or open <a class="app-jump" href="../as-ai-has-written/">As AI Has Written ↗</a>.',
        s1Title: "Install & add existing providers",
        s1Body: "Connect your current API keys, OAuth subscriptions, or local Ollama from 48 official presets (keys stay in local Vault with zero upload) and assign each a SOCKS5h proxy or Direct route.",
        s1Flow: "48 built-in presets / OAuth → Local Vault & SOCKS5h or Direct",
        s1Shot: "Workflow guide: add existing model providers (including OAuth and local Ollama) in Providers and choose each vendor's SOCKS5h node or Direct.",
        s2Title: "Compose a group & probe routes",
        s2Body: "Arrange primary and backup routes in order—cross-protocol markers appear automatically, and “Probe All Routes” checks every hop in one click.",
        s2Flow: "Order primary & backups → Auto cross-protocol → One-click Probe",
        s2Shot: "Workflow guide: order 3 cross-protocol routes inside Model Groups and click “Probe All Routes” to see live green latencies.",
        s3Title: "Point any local AI & code nonstop",
        s3Body: "Use that model group inside any supported local Harness—rate limits fail over silently while multi-axis reports stay one click away.",
        s3Flow: "Bind local Harness → Silent failover → Multi-axis usage reports",
        s3Shot: "Workflow guide: connect any local Harness to the model group and inspect spend & failover rescues in Usage & Diagnostics.",
        shotBadge: "Workflow · STEP",
        brand: "Gate of AI · 万径通",
        tagline: "48 provider presets, silent multi-protocol failover, SOCKS5h remote DNS & local Vault.",
        cta: "Quick Start Notes",
        mainApp: "Open Main App “As AI Has Written” →",
        back: "Browse Hikoo Suite",
        tip: '<strong>Progressive & standalone:</strong> No extra suite required—manage providers, failover groups, per-vendor exit IPs, and reports out of the box. Pair <a class="app-jump" href="../path-of-ai/">Path of AI ↗</a> or <a class="app-jump" href="../as-ai-has-written/">As AI Has Written ↗</a> anytime.',
        close: "Close",
        copy: "© 2026 Gate of AI · Hikoo Series",
        top: "Back to Top",
        home: "Series Catalog",
      },
    },
  };

if (typeof document !== "undefined") {
const DATA = {
    zh: {
      dispatch: {
        lanes: [
          { id: "claude", order: "①", name: "Anthropic · Claude", proto: "", exit: "出口：东京 · 203.0.113.18", cost: 0.04, costText: "¥0.04/次", initial: 60, drain: 30 },
          { id: "openai", order: "②", name: "OpenAI · GPT", proto: "自动转协议", exit: "出口：新加坡 · 198.51.100.42", cost: 0.03, costText: "¥0.03/次", initial: 100, drain: 50 },
          { id: "deepseek", order: "③", name: "DeepSeek", proto: "自动转协议", exit: "出口：国内直连 · 本机 IP", cost: 0.004, costText: "¥0.004/次", initial: 100, drain: 15 },
        ],
        reqLabel: (n) => (n > 0 ? `第 #${n} 封请求` : "等待投递"),
        envLabel: (n) => `信封 #${n}`,
        envDeflect: (n) => `#${n} · 429 绕行 ↘`,
        envOk: (n) => `#${n} · 200 OK`,
        badgeReady: "待命",
        badgeDelivered: "已送达 ✓",
        badgeExhausted: "0% 额度耗尽",
        badgeBlocked: "429 绕行 ↘",
        logIdle: "请求按顺位向下投递：第一家额度见底后，下一封信自动绕行转协议交给下一家；点右侧标签可透视出口 IP 与成本。",
        logDirect: (n, lane, before, after) =>
          `第 ${n} 封 → 走 ${lane.name}（${lane.exit}）送达，剩余额度 ${before}% → ${after}%${after === 0 ? "（已耗尽，下封自动换路）" : ""}，花费 ${lane.costText}。`,
        logReroute: (n, blocked, lane, before, after) =>
          `第 ${n} 封 → ${blocked.name} 已耗尽，自动绕行并转协议改走 ${lane.name}（${lane.exit}），额度 ${before}% → ${after}%，开发 0 中断！`,
        logToggleOff: (lane) => `已手动将 ${lane.name} 设为 0% 耗尽，点击「再发一封 →」看自动换路效果。`,
        logToggleOn: (lane) => `已恢复 ${lane.name} 额度至 100%，后续请求将优先恢复走该通道。`,
        logReset: "已重置全部通道额度（Claude 60% · OpenAI 100% · DeepSeek 100%），准备重新演示。",
        totals: (sent, reroutes, spend) => `已送达 ${sent} 封 · 0 中断 · 换路 ${reroutes} 次 · 累计 ¥${spend.toFixed(3).replace(/0+$/, "").replace(/\.$/, ".00")}`,
        costPop: (c) => `+¥${c}`,
      },
      p1: {
        harnesses: { claude: "Claude Code", codex: "Codex", opencode: "OpenCode" },
        linkedText: (on, total) => `已接入 ${on} / ${total} 家供应商（点击任意卡片切换启停）`,
        footPrefix: (hName, count) => (count > 0 ? `${hName} 当前可同时调用以下 ${count} 家模型：` : `${hName} 暂未勾选供应商，请点击上方卡片启用`),
        onLabel: "已接入 ✓",
        offLabel: "未启用",
        providers: [
          { id: "anthropic", name: "Anthropic", sub: "Claude 4.5 · 东京节点出口", modelPill: "Claude 4.5" },
          { id: "openai", name: "OpenAI / Codex OAuth", sub: "GPT-5.2 · 支持 API 或订阅 OAuth", modelPill: "GPT-5.2" },
          { id: "deepseek", name: "DeepSeek", sub: "DeepSeek-V3/R1 · 国内直连低成本", modelPill: "DeepSeek" },
          { id: "gemini", name: "Google Gemini", sub: "Gemini 2.5 Pro · 超长上下文分析", modelPill: "Gemini 2.5" },
          { id: "openrouter", name: "OpenRouter", sub: "多模型聚合 · 内置实时余额查询", modelPill: "OpenRouter" },
          { id: "ollama", name: "本机 Ollama", sub: "Qwen / Llama 本地跑 · 零花费离线可用", modelPill: "本机 Ollama" },
        ],
      },
      workbench: {
        proxies: {
          direct: { label: "直连", desc: "直连本机网络（国内与本机 Ollama 零绕路）", latencyAdd: 0 },
          tokyo: { label: "东京节点", desc: "东京 SOCKS5 节点（203.0.113.18）", latencyAdd: 24 },
          system: { label: "跟随系统", desc: "跟随系统网络代理设置", latencyAdd: 12 },
        },
        groups: {
          failover: {
            name: "研发不断流模型组",
            strategyLabel: "顺序接力 · 对外暴露 Anthropic 入口（点击路线模拟故障）",
            strategyShort: "顺序接力（自动跨协议）",
            routes: [
              {
                id: "r1", rank: "#1", name: "Anthropic 通道", model: "claude-sonnet-4-5",
                desc: "第一顺位 · 原生协议直通，点此切换模拟 429 限流",
                healthyBadge: "健康 · 点模拟 429", faultBadge: "429 限流 · 点此恢复",
                faultCode: "429 限流", toggleable: true, converts: false,
                conversionText: "原生直通（无需协议转换）", baseLatency: 344, localDirect: false, chip: "#1 Claude",
              },
              {
                id: "r2", rank: "#2", name: "OpenAI 通道", model: "gpt-5.2",
                desc: "第二顺位 · 自动转换 Anthropic ↔ OpenAI 协议",
                healthyBadge: "就绪 · 可模拟超时", faultBadge: "504 超时 · 点此恢复",
                faultCode: "504 超时", toggleable: true, converts: true,
                conversionText: "已自动转换：Anthropic ↔ OpenAI", baseLatency: 392, localDirect: false, chip: "#2 OpenAI 跨协议",
              },
              {
                id: "r3", rank: "#3", name: "DeepSeek 兜底", model: "deepseek-chat",
                desc: "第三顺位常备 · 自动转换协议，长任务绝不中断",
                healthyBadge: "兜底常备 · 自动转协议", faultBadge: "",
                faultCode: "", toggleable: false, converts: true,
                conversionText: "已自动转换：Anthropic ↔ OpenAI 兼容", baseLatency: 318, localDirect: false, chip: "#3 DeepSeek 兜底",
              },
            ],
          },
          roundrobin: {
            name: "日常轻量轮询组",
            strategyLabel: "健康轮询 · 多家低成本通道自动均摊（点 #1 模拟抖动）",
            strategyShort: "健康轮询（避开异常）",
            routes: [
              {
                id: "rr1", rank: "#1", name: "DeepSeek 云端", model: "deepseek-chat",
                desc: "低成本云端直连 · 点此模拟 503 上游波动",
                healthyBadge: "健康 · 点模拟 503", faultBadge: "503 异常 · 点此恢复",
                faultCode: "503 异常", toggleable: true, converts: false,
                conversionText: "原生 OpenAI 兼容直通", baseLatency: 286, localDirect: false, chip: "#1 DeepSeek",
              },
              {
                id: "rr2", rank: "#2", name: "本机 Ollama", model: "qwen3-coder:14b",
                desc: "本机硬件推理 · 强制本地直连，零 Token 花费",
                healthyBadge: "本机常在 · 直连零成本", faultBadge: "",
                faultCode: "", toggleable: false, converts: false,
                conversionText: "原生兼容直通（本机零开销）", baseLatency: 142, localDirect: true, chip: "#2 本机 Ollama",
              },
            ],
          },
        },
        ui: {
          statusAllHealthy: (proxyName) => `全部通道健康 · 点击上方通道模拟限流/超时（出口：${proxyName}）`,
          statusDegraded: (n, proxyName) => `已模拟 ${n} 条异常 · 下次测试将自动无感切下一家（出口：${proxyName}）`,
          btnFresh: "发起一次测试请求 →",
          btnPending: "按新配置发起测试请求 →",
          pendingText: (gName) => `左侧线路或出口已调整（待测试：「${gName}」），下方仍显示上一次实况。`,
          bridgeReady: "点测试调度",
          bridgeRunning: "无感切路中",
          dispatchChip: "请求调度",
          failoverChip: "429 自动换路",
          seqLabel: (n) => `第 ${n} 次测试实况`,
          titleServed: (rank, name) => `由 ${rank} ${name} 稳妥承接`,
          subLine: (gName, strat) => `模型组：${gName} · 策略：${strat}`,
          badgeNative: "200 OK · 原生直通",
          badgeConverted: "200 OK · 跨协议无感接手",
          badgeLocal: "200 OK · 本机直连",
          latencyChip: (ms) => `首字 ${ms} ms`,
          hopsCount: (n) => `共经过 ${n} 步`,
          kWinner: "实际承接通道",
          kProtocol: "协议处理方式",
          kProxy: "本次出口 IP",
          kStatus: "耗时与会话状态",
          statusOk: (ms) => `首字 ${ms} ms · 200 OK（AI 开发未中断）`,
          localBypassProxy: "本机回环直连（127.0.0.1 · 自动绕过代理）",
          hopSkipped: (code) => `触发 ${code} · 自动跳过`,
          hopOkNative: "原生直通 · 200 OK",
          hopOkConverted: "跨协议自动转换 · 200 OK",
          summaryNative: (name) => `第一顺位「${name}」健康，直接原生通过；点左侧 #1 线路模拟 429 限流，再点测试看无感接棒。`,
          summaryFailoverConverted: (codes, winner, conv) => `遇 ${codes} 未报错中断：已自动切换至「${winner}」并完成「${conv}」，AI 继续推进开发无需人工介入。`,
          summaryFailoverSame: (codes, winner) => `遇 ${codes} 未中断：已自动避开故障通道，平滑切换至「${winner}」继续承接。`,
          summaryRoundRobin: (winner, other) => `健康轮询生效：本次由「${winner}」承接，再点测试将自动轮转至「${other}」均衡分担。`,
          footNote: "演练仅作用于当前演示，不改动你本机任何真实配置",
        },
      },
      proxyRoutes: [
        { mode: "node", name: "Anthropic 官方（Claude）", exit: "独立代理 IP · 东京节点", detail: "SOCKS5 · 203.0.113.18 · 固定出口防风控" },
        { mode: "node", name: "OpenAI / Gemini 官方", exit: "独立代理 IP · 新加坡节点", detail: "SOCKS5 · 198.51.100.42 · 按域名独立分流" },
        { mode: "node", name: "OpenRouter 聚合通道", exit: "独立代理 IP · 香港节点", detail: "HTTP · 192.0.2.74 · 余额查询同步走该出口" },
        { mode: "direct", name: "DeepSeek 官方接口", exit: "直连不绕路 · 本机 IP", detail: "跳过海外代理，直连低延迟响应更快" },
        { mode: "direct", name: "本机 Ollama（127.0.0.1）", exit: "强制回环直连 · 本机", detail: "绝不走系统代理，离线也能照常本地推理" },
      ],
      proxyCount: {
        all: (n) => `全部 ${n} 条出口 IP 规则`,
        node: (n) => `独立代理 IP · ${n} 家供应商`,
        direct: (n) => `强制直连 · ${n} 家供应商`,
      },
      usageData: {
        kpiLabels: ["总请求数", "缓存省量", "无感救场", "预估花费"],
        ranges: {
          today: {
            label: "今日",
            hint: "今日汇总 · 248 次请求 · 自动救场 4 次",
            kpis: ["248 次", "1.42M tok", "4 次", "¥14.60"],
            byDim: {
              provider: [
                { kit: "Anthropic", who: "112 次请求 · 缓存命中 62% · 东京节点", state: "¥8.90" },
                { kit: "OpenAI", who: "64 次请求 · 跨协议救场 3 次 · 新加坡节点", state: "¥4.80" },
                { kit: "DeepSeek", who: "48 次请求 · 兜底救场 1 次 · 国内直连", state: "¥0.90" },
                { kit: "本机 Ollama", who: "24 次请求 · 本地零花费 · 强制直连", state: "¥0.00" },
              ],
              model: [
                { kit: "claude-sonnet-4-5", who: "核心编码与架构拆解 · 112 次 · 缓存省 980K", state: "¥8.90" },
                { kit: "gpt-5.2", who: "限流无感接手与审校 · 64 次 · 缓存省 320K", state: "¥4.80" },
                { kit: "deepseek-chat", who: "批量总结与第三顺位兜底 · 48 次", state: "¥0.90" },
                { kit: "qwen3-coder:14b", who: "本机代码补全与离线草稿 · 24 次", state: "¥0.00" },
              ],
              group: [
                { kit: "研发不断流模型组", who: "176 次请求 · 4 次 429 自动换路 0 中断", state: "¥13.70" },
                { kit: "日常轻量轮询组", who: "72 次请求 · DeepSeek + Ollama 均摊", state: "¥0.90" },
              ],
            },
          },
          d7: {
            label: "近 7 天",
            hint: "近 7 天汇总 · 1,840 次请求 · 自动救场 21 次",
            kpis: ["1,840 次", "9.64M tok", "21 次", "¥98.40"],
            byDim: {
              provider: [
                { kit: "Anthropic", who: "842 次请求 · 缓存命中 61% · 东京节点", state: "¥61.20" },
                { kit: "OpenAI", who: "456 次请求 · 跨协议救场 16 次 · 新加坡节点", state: "¥31.40" },
                { kit: "DeepSeek", who: "340 次请求 · 兜底救场 5 次 · 国内直连", state: "¥5.80" },
                { kit: "本机 Ollama", who: "202 次请求 · 本地零花费 · 强制直连", state: "¥0.00" },
              ],
              model: [
                { kit: "claude-sonnet-4-5", who: "主力编码与多文件重构 · 842 次", state: "¥61.20" },
                { kit: "gpt-5.2", who: "跨协议接棒与代码 CR · 456 次", state: "¥31.40" },
                { kit: "deepseek-chat", who: "日常文档与兜底通道 · 340 次", state: "¥5.80" },
                { kit: "qwen3-coder:14b", who: "本机离线推理 · 202 次", state: "¥0.00" },
              ],
              group: [
                { kit: "研发不断流模型组", who: "1,298 次请求 · 21 次限流无感接手", state: "¥92.60" },
                { kit: "日常轻量轮询组", who: "542 次请求 · 成本下降 78%", state: "¥5.80" },
              ],
            },
          },
          d30: {
            label: "近 30 天",
            hint: "近 30 天汇总 · 7,620 次请求 · 自动救场 89 次",
            kpis: ["7,620 次", "41.8M tok", "89 次", "¥386.50"],
            byDim: {
              provider: [
                { kit: "Anthropic", who: "3,410 次请求 · 缓存省 26.4M Token", state: "¥242.00" },
                { kit: "OpenAI", who: "1,980 次请求 · 跨协议救场 68 次", state: "¥121.30" },
                { kit: "DeepSeek", who: "1,410 次请求 · 兜底救场 21 次", state: "¥23.20" },
                { kit: "本机 Ollama", who: "820 次请求 · 全程零花费离线可用", state: "¥0.00" },
              ],
              model: [
                { kit: "claude-sonnet-4-5", who: "30 天核心开发消耗 · 3,410 次", state: "¥242.00" },
                { kit: "gpt-5.2", who: "30 天高并发承接与审校 · 1,980 次", state: "¥121.30" },
                { kit: "deepseek-chat", who: "30 天轻量问答与兜底 · 1,410 次", state: "¥23.20" },
                { kit: "qwen3-coder:14b", who: "30 天本地硬件分担 · 820 次", state: "¥0.00" },
              ],
              group: [
                { kit: "研发不断流模型组", who: "5,390 次请求 · 89 次故障 0 中断", state: "¥363.30" },
                { kit: "日常轻量轮询组", who: "2,230 次请求 · 平均每次仅 ¥0.01", state: "¥23.20" },
              ],
            },
          },
        },
        dimNames: { provider: "按供应商", model: "按模型", group: "按模型组" },
        reportBtnOpen: "生成报表预览",
        reportBtnClose: "收起报表",
        copyBtn: "复制报表",
        copiedBtn: "已复制 Markdown ✓",
        formatReport: (rangeObj, dimLabel, rows) => {
          const lines = [
            `# 万径通 用量汇总报表（${rangeObj.label} · ${dimLabel}）`,
            `总请求：${rangeObj.kpis[0]}  |  缓存省量：${rangeObj.kpis[1]}  |  自动救场：${rangeObj.kpis[2]}  |  预估花费：${rangeObj.kpis[3]}`,
            ``,
            `| 维度项 | 明细统计 | 预估花费 |`,
            `| --- | --- | ---: |`,
            ...rows.map((r) => `| ${r.kit} | ${r.who} | ${r.state} |`),
          ];
          return lines.join("\n");
        },
      },
      marketDownloads: [
        {
          id: "group-coding-failover",
          typeClass: "market-type--pack",
          typeLabel: "整套模型组",
          name: "研发不断流 3 路跨协议模型组",
          desc: "Anthropic → OpenAI → DeepSeek 顺位接力，含跨协议映射与超时配置，导入填凭证即用",
          btn: "一键导入方案",
        },
        {
          id: "preset-openrouter",
          typeClass: "market-type--skill",
          typeLabel: "供应商预设",
          name: "OpenRouter 聚合预设（含余额查询）",
          desc: "预置接入地址、推荐模型清单与实时余额查询，直接挂进任意模型组",
          btn: "下载预设",
        },
        {
          id: "preset-ollama-local",
          typeClass: "market-type--mcp",
          typeLabel: "供应商预设",
          name: "本机 Ollama 零花费直连预设",
          desc: "自动走 127.0.0.1 回环直连不绕代理，断网也能接力跑本地代码模型",
          btn: "下载预设",
        },
      ],
      dlFolders: { coding: "研发主力网关", daily: "日常平价池" },
      dlDoneIn: (folder) => `已归入「${folder}」✓`,
      forkMerge: {
        btnReady: "演示合并上游更新",
        btnDone: "已合并上游 v1.3（点击重置）",
        result: "上游发布 v1.3（新增最新模型 ID 映射与更稳超时参数）→ 已无冲突合并入你的本地副本，同时完整保留你本机配置的东京/新加坡出口 IP 与个人凭证引用。",
      },
      uploadWhat: {
        group: "研发不断流模型组（顺位接力 · Anthropic → OpenAI → DeepSeek 跨协议编排）",
        provider: "OpenRouter 聚合预设（含推荐模型列表与余额查询配置，不含个人凭证）",
      },
      publishBtn: "模拟上传到公开市场",
      publishDone: "已发布到公开市场 ✓",
    },
    en: {
      dispatch: {
        lanes: [
          { id: "claude", order: "1st", name: "Anthropic · Claude", proto: "", exit: "Exit: Tokyo · 203.0.113.18", cost: 0.006, costText: "$0.006/req", initial: 60, drain: 30 },
          { id: "openai", order: "2nd", name: "OpenAI · GPT", proto: "Auto-protocol", exit: "Exit: Singapore · 198.51.100.42", cost: 0.004, costText: "$0.004/req", initial: 100, drain: 50 },
          { id: "deepseek", order: "3rd", name: "DeepSeek", proto: "Auto-protocol", exit: "Exit: Direct · Local IP", cost: 0.0005, costText: "$0.0005/req", initial: 100, drain: 15 },
        ],
        reqLabel: (n) => (n > 0 ? `Request #${n}` : "Ready"),
        envLabel: (n) => `Req #${n}`,
        envDeflect: (n) => `#${n} · 429 Reroute ↘`,
        envOk: (n) => `#${n} · 200 OK`,
        badgeReady: "Standby",
        badgeDelivered: "Delivered ✓",
        badgeExhausted: "0% Exhausted",
        badgeBlocked: "429 Reroute ↘",
        logIdle: "Envelopes flow top-to-bottom and auto-switch on exhaustion. Click the right tabs to spotlight Exit IPs or Cost.",
        logDirect: (n, lane, before, after) =>
          `Req #${n} → delivered via ${lane.name} (${lane.exit}), quota ${before}% → ${after}%${after === 0 ? " (empty — next will reroute)" : ""}, cost ${lane.costText}.`,
        logReroute: (n, blocked, lane, before, after) =>
          `Req #${n} → ${blocked.name} exhausted; auto-translated protocol & rerouted to ${lane.name} (${lane.exit}), quota ${before}% → ${after}%, 0 drops!`,
        logToggleOff: (lane) => `Drained ${lane.name} to 0% — click “Send Request →” to watch automatic rerouting.`,
        logToggleOn: (lane) => `Refilled ${lane.name} back to 100% — incoming requests can use it again.`,
        logReset: "Quotas refilled (Claude 60% · OpenAI 100% · DeepSeek 100%). Ready to replay.",
        totals: (sent, reroutes, spend) => `Delivered ${sent} · 0 drops · ${reroutes} ${reroutes === 1 ? "reroute" : "reroutes"} · Total $${spend.toFixed(4).replace(/0+$/, "").replace(/\.$/, ".00")}`,
        costPop: (c) => `+$${c}`,
      },
      p1: {
        harnesses: { claude: "Claude Code", codex: "Codex", opencode: "OpenCode" },
        linkedText: (on, total) => `${on} / ${total} providers linked (click any card to toggle)`,
        footPrefix: (hName, count) => (count > 0 ? `${hName} can call all ${count} providers simultaneously:` : `Enable at least one provider above for ${hName}`),
        onLabel: "Linked ✓",
        offLabel: "Off",
        providers: [
          { id: "anthropic", name: "Anthropic", sub: "Claude 4.5 · Dedicated Tokyo exit", modelPill: "Claude 4.5" },
          { id: "openai", name: "OpenAI / Codex OAuth", sub: "GPT-5.2 · API key or Codex OAuth", modelPill: "GPT-5.2" },
          { id: "deepseek", name: "DeepSeek", sub: "DeepSeek-V3/R1 · Low-cost direct route", modelPill: "DeepSeek" },
          { id: "gemini", name: "Google Gemini", sub: "Gemini 2.5 Pro · Long-context analysis", modelPill: "Gemini 2.5" },
          { id: "openrouter", name: "OpenRouter", sub: "Aggregator · Built-in balance lookup", modelPill: "OpenRouter" },
          { id: "ollama", name: "Local Ollama", sub: "Qwen / Llama on-device · $0 offline", modelPill: "Local Ollama" },
        ],
      },
      workbench: {
        proxies: {
          direct: { label: "Direct", desc: "Direct host network (zero detour for local & domestic)", latencyAdd: 0 },
          tokyo: { label: "Tokyo Node", desc: "Tokyo SOCKS5 exit (203.0.113.18)", latencyAdd: 24 },
          system: { label: "Follow System", desc: "Follow OS system proxy settings", latencyAdd: 12 },
        },
        groups: {
          failover: {
            name: "Zero-Drop Coding Group",
            strategyLabel: "Ordered relay · Exposes Anthropic entry (click a route to trip a fault)",
            strategyShort: "Ordered Relay (Cross-Protocol)",
            routes: [
              {
                id: "r1", rank: "#1", name: "Anthropic Route", model: "claude-sonnet-4-5",
                desc: "1st in order · Native pass-through; click to simulate 429 rate limit",
                healthyBadge: "Healthy · Trip 429", faultBadge: "429 Limit · Restore",
                faultCode: "429 Limit", toggleable: true, converts: false,
                conversionText: "Native pass-through (no translation)", baseLatency: 344, localDirect: false, chip: "#1 Claude",
              },
              {
                id: "r2", rank: "#2", name: "OpenAI Route", model: "gpt-5.2",
                desc: "2nd in order · Auto Anthropic ↔ OpenAI protocol translation",
                healthyBadge: "Ready · Trip Timeout", faultBadge: "504 Timeout · Restore",
                faultCode: "504 Timeout", toggleable: true, converts: true,
                conversionText: "Translated: Anthropic ↔ OpenAI", baseLatency: 392, localDirect: false, chip: "#2 OpenAI Bridge",
              },
              {
                id: "r3", rank: "#3", name: "DeepSeek Fallback", model: "deepseek-chat",
                desc: "3rd safety net · Auto-translated so long runs never abort",
                healthyBadge: "Always Ready · Auto-Translate", faultBadge: "",
                faultCode: "", toggleable: false, converts: true,
                conversionText: "Translated: Anthropic ↔ OpenAI-Compatible", baseLatency: 318, localDirect: false, chip: "#3 DeepSeek Guard",
              },
            ],
          },
          roundrobin: {
            name: "Daily Lightweight Pool",
            strategyLabel: "Healthy round-robin · Balances low-cost & local routes (click #1 to trip 503)",
            strategyShort: "Healthy Round-Robin",
            routes: [
              {
                id: "rr1", rank: "#1", name: "DeepSeek Cloud", model: "deepseek-chat",
                desc: "Low-cost direct cloud · Click to simulate upstream 503",
                healthyBadge: "Healthy · Trip 503", faultBadge: "503 Error · Restore",
                faultCode: "503 Error", toggleable: true, converts: false,
                conversionText: "Native OpenAI-compatible pass-through", baseLatency: 286, localDirect: false, chip: "#1 DeepSeek",
              },
              {
                id: "rr2", rank: "#2", name: "Local Ollama", model: "qwen3-coder:14b",
                desc: "Local GPU/CPU · Always direct loopback, $0 spend",
                healthyBadge: "Local Always-On · $0", faultBadge: "",
                faultCode: "", toggleable: false, converts: false,
                conversionText: "Native pass-through ($0 local)", baseLatency: 142, localDirect: true, chip: "#2 Local Ollama",
              },
            ],
          },
        },
        ui: {
          statusAllHealthy: (proxyName) => `All routes healthy · Click a route to simulate a fault (Exit: ${proxyName})`,
          statusDegraded: (n, proxyName) => `${n} route(s) faulted · Next test will auto-reroute silently (Exit: ${proxyName})`,
          btnFresh: "Send Test Request →",
          btnPending: "Send Test with Updated Setup →",
          pendingText: (gName) => `Routes or exit changed (“${gName}”) — click Test to refresh the live trace below.`,
          bridgeReady: "Run Test",
          bridgeRunning: "Rerouting",
          dispatchChip: "Dispatch",
          failoverChip: "429 Failover",
          seqLabel: (n) => `Test Run #${n}`,
          titleServed: (rank, name) => `Served by ${rank} ${name}`,
          subLine: (gName, strat) => `Group: ${gName} · Policy: ${strat}`,
          badgeNative: "200 OK · Native",
          badgeConverted: "200 OK · Silent Cross-Protocol",
          badgeLocal: "200 OK · Local Direct",
          latencyChip: (ms) => `TTFT ${ms} ms`,
          hopsCount: (n) => `${n} ${n === 1 ? "hop" : "hops"}`,
          kWinner: "Winning Provider",
          kProtocol: "Protocol Handling",
          kProxy: "Exit IP Used",
          kStatus: "Latency & Session Status",
          statusOk: (ms) => `TTFT ${ms} ms · 200 OK (AI kept coding uninterrupted)`,
          localBypassProxy: "Local loopback (127.0.0.1 · bypasses proxy)",
          hopSkipped: (code) => `Hit ${code} · Skipped automatically`,
          hopOkNative: "Native pass-through · 200 OK",
          hopOkConverted: "Cross-protocol translated · 200 OK",
          summaryNative: (name) => `1st route “${name}” is healthy and served natively. Click Route #1 to trip a 429 and watch silent recovery.`,
          summaryFailoverConverted: (codes, winner, conv) => `Recovered from ${codes} with zero drop: switched automatically to “${winner}” (${conv})—no manual model swap needed.`,
          summaryFailoverSame: (codes, winner) => `Recovered from ${codes}: bypassed the faulted route and landed cleanly on “${winner}”.`,
          summaryRoundRobin: (winner, other) => `Round-robin active: served by “${winner}”; click Test again to rotate to “${other}”.`,
          footNote: "Interactive demo only — never modifies any real local configuration",
        },
      },
      proxyRoutes: [
        { mode: "node", name: "Anthropic Official (Claude)", exit: "Dedicated Proxy · Tokyo", detail: "SOCKS5 · 203.0.113.18 · Fixed IP per vendor" },
        { mode: "node", name: "OpenAI / Gemini Official", exit: "Dedicated Proxy · Singapore", detail: "SOCKS5 · 198.51.100.42 · Domain-scoped routing" },
        { mode: "node", name: "OpenRouter Aggregator", exit: "Dedicated Proxy · Hong Kong", detail: "HTTP · 192.0.2.74 · Balance checks share same exit" },
        { mode: "direct", name: "DeepSeek Official", exit: "Direct · Host IP", detail: "Skips overseas proxy for faster direct latency" },
        { mode: "direct", name: "Local Ollama (127.0.0.1)", exit: "Direct Loopback · Local", detail: "Never hijacked by system proxy; works offline" },
      ],
      proxyCount: {
        all: (n) => `All ${n} exit IP rules`,
        node: (n) => `Dedicated Proxy IP · ${n} providers`,
        direct: (n) => `Direct · ${n} providers`,
      },
      usageData: {
        kpiLabels: ["Requests", "Cache Saved", "Auto Rescues", "Est. Spend"],
        ranges: {
          today: {
            label: "Today",
            hint: "Today · 248 requests · 4 silent rescues",
            kpis: ["248", "1.42M tok", "4", "$2.04"],
            byDim: {
              provider: [
                { kit: "Anthropic", who: "112 reqs · 62% cache hit · Tokyo exit", state: "$1.24" },
                { kit: "OpenAI", who: "64 reqs · 3 cross-protocol rescues · Singapore", state: "$0.67" },
                { kit: "DeepSeek", who: "48 reqs · 1 fallback rescue · Direct", state: "$0.13" },
                { kit: "Local Ollama", who: "24 reqs · $0 local hardware · Direct", state: "$0.00" },
              ],
              model: [
                { kit: "claude-sonnet-4-5", who: "Core coding & architecture · 112 reqs", state: "$1.24" },
                { kit: "gpt-5.2", who: "Failover coding & review · 64 reqs", state: "$0.67" },
                { kit: "deepseek-chat", who: "Batch summaries & 3rd fallback · 48 reqs", state: "$0.13" },
                { kit: "qwen3-coder:14b", who: "Local completion & offline drafts · 24 reqs", state: "$0.00" },
              ],
              group: [
                { kit: "Zero-Drop Coding Group", who: "176 reqs · 4 silent 429 rescues, 0 drops", state: "$1.91" },
                { kit: "Daily Lightweight Pool", who: "72 reqs · DeepSeek + Ollama balanced", state: "$0.13" },
              ],
            },
          },
          d7: {
            label: "Last 7 Days",
            hint: "7-day total · 1,840 requests · 21 silent rescues",
            kpis: ["1,840", "9.64M tok", "21", "$13.80"],
            byDim: {
              provider: [
                { kit: "Anthropic", who: "842 reqs · 61% cache hit · Tokyo exit", state: "$8.58" },
                { kit: "OpenAI", who: "456 reqs · 16 cross-protocol rescues · Singapore", state: "$4.40" },
                { kit: "DeepSeek", who: "340 reqs · 5 fallback rescues · Direct", state: "$0.82" },
                { kit: "Local Ollama", who: "202 reqs · $0 local hardware · Direct", state: "$0.00" },
              ],
              model: [
                { kit: "claude-sonnet-4-5", who: "Primary coding & refactors · 842 reqs", state: "$8.58" },
                { kit: "gpt-5.2", who: "Cross-protocol takeover & CR · 456 reqs", state: "$4.40" },
                { kit: "deepseek-chat", who: "Docs & resilient fallback · 340 reqs", state: "$0.82" },
                { kit: "qwen3-coder:14b", who: "Local offline inference · 202 reqs", state: "$0.00" },
              ],
              group: [
                { kit: "Zero-Drop Coding Group", who: "1,298 reqs · 21 silent failover rescues", state: "$12.98" },
                { kit: "Daily Lightweight Pool", who: "542 reqs · 78% cost reduction", state: "$0.82" },
              ],
            },
          },
          d30: {
            label: "Last 30 Days",
            hint: "30-day total · 7,620 requests · 89 silent rescues",
            kpis: ["7,620", "41.8M tok", "89", "$54.10"],
            byDim: {
              provider: [
                { kit: "Anthropic", who: "3,410 reqs · 26.4M cached tokens saved", state: "$33.90" },
                { kit: "OpenAI", who: "1,980 reqs · 68 cross-protocol rescues", state: "$16.95" },
                { kit: "DeepSeek", who: "1,410 reqs · 21 fallback rescues", state: "$3.25" },
                { kit: "Local Ollama", who: "820 reqs · $0 local offline inference", state: "$0.00" },
              ],
              model: [
                { kit: "claude-sonnet-4-5", who: "30-day core engineering · 3,410 reqs", state: "$33.90" },
                { kit: "gpt-5.2", who: "30-day high-load rescue & review · 1,980 reqs", state: "$16.95" },
                { kit: "deepseek-chat", who: "30-day lightweight ops & guard · 1,410 reqs", state: "$3.25" },
                { kit: "qwen3-coder:14b", who: "30-day local hardware share · 820 reqs", state: "$0.00" },
              ],
              group: [
                { kit: "Zero-Drop Coding Group", who: "5,390 reqs · 89 faults rescued, 0 drops", state: "$50.85" },
                { kit: "Daily Lightweight Pool", who: "2,230 reqs · ~$0.0015 avg per req", state: "$3.25" },
              ],
            },
          },
        },
        dimNames: { provider: "By Provider", model: "By Model", group: "By Group" },
        reportBtnOpen: "Preview Report",
        reportBtnClose: "Hide Report",
        copyBtn: "Copy Report",
        copiedBtn: "Copied Markdown ✓",
        formatReport: (rangeObj, dimLabel, rows) => {
          const lines = [
            `# Gate of AI Usage Report (${rangeObj.label} · ${dimLabel})`,
            `Requests: ${rangeObj.kpis[0]}  |  Cache Saved: ${rangeObj.kpis[1]}  |  Auto Rescues: ${rangeObj.kpis[2]}  |  Est. Spend: ${rangeObj.kpis[3]}`,
            ``,
            `| Entry | Breakdown | Est. Spend |`,
            `| --- | --- | ---: |`,
            ...rows.map((r) => `| ${r.kit} | ${r.who} | ${r.state} |`),
          ];
          return lines.join("\n");
        },
      },
      marketDownloads: [
        {
          id: "group-coding-failover",
          typeClass: "market-type--pack",
          typeLabel: "Full Group",
          name: "Zero-Drop 3-Hop Cross-Protocol Coding Group",
          desc: "Ordered Anthropic → OpenAI → DeepSeek relay with protocol maps & timeouts — drop in your keys and go",
          btn: "Import Group",
        },
        {
          id: "preset-openrouter",
          typeClass: "market-type--skill",
          typeLabel: "Provider Preset",
          name: "OpenRouter Preset (Live Balance Lookup)",
          desc: "Pre-filled endpoint, recommended models, and live balance lookup ready for any model group",
          btn: "Download Preset",
        },
        {
          id: "preset-ollama-local",
          typeClass: "market-type--mcp",
          typeLabel: "Provider Preset",
          name: "Local Ollama Direct ($0 Offline) Preset",
          desc: "Routes straight to 127.0.0.1 bypassing proxies — keeps local coding models working offline",
          btn: "Download Preset",
        },
      ],
      dlFolders: { coding: "Core Coding Gate", daily: "Daily Budget Pool" },
      dlDoneIn: (folder) => `Filed in “${folder}” ✓`,
      forkMerge: {
        btnReady: "Simulate Upstream Merge",
        btnDone: "Merged Upstream v1.3 (Reset)",
        result: "Upstream v1.3 arrived (updated model ID mappings & tighter timeouts) → cleanly merged into your local Fork while keeping your Tokyo/Singapore exit IPs and personal key references untouched.",
      },
      uploadWhat: {
        group: "Zero-Drop Coding Group (Ordered relay · Anthropic → OpenAI → DeepSeek cross-protocol setup)",
        provider: "OpenRouter Aggregator Preset (recommended model roster & balance lookup, zero personal keys)",
      },
      publishBtn: "Simulate Public Upload",
      publishDone: "Published to Public Market ✓",
    },
  };

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  const dispatchState = {
    quotas: [60, 100, 100],
    reqNum: 0,
    sent: 0,
    reroutes: 0,
    spendZh: 0,
    spendEn: 0,
    activeLane: -1,
    blockedLane: -1,
    popLane: -1,
    lens: "all",
    lastEvent: { type: "idle" },
    inFlight: false,
    paused: false,
    epoch: 0,
    autoTimer: null,
    clearTimers: [],
  };

  // Point 1: Single Harness x Multi-Provider Matrix
  let p1Harness = "claude";
  const p1Enabled = new Set(["anthropic", "openai", "deepseek", "gemini", "ollama"]);

  // Point 2: Dual-Window Failover Workbench
  let draftGroup = "failover";
  let draftProxy = "tokyo";
  const faultState = {
    failover: { r1: false, r2: false },
    roundrobin: { rr1: false },
  };
  let rrTurnCursor = 0;
  let lastTest = {
    seq: 1,
    group: "failover",
    proxy: "tokyo",
    faults: { r1: false, r2: false },
    rrPickIndex: 0,
  };

  // Points 3, 4, 5
  let activeProxyFilter = "all";
  let activeUsageRange = "today";
  let activeUsageDim = "provider";
  let reportVisible = false;
  let reportCopied = false;
  let activeMarketMode = "download";
  let activeUploadKind = "group";
  let activeDlFolder = "coding";
  const downloadedFolders = new Map();
  let forkMerged = false;
  let publishedOnce = false;

  let pulseTimer = null;
  let launchFlashTimer = null;
  let landTimer = null;
  let prevLatencyMs = 368;

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function langData() {
    return DATA[getCurrentLang() === "en" ? "en" : "zh"];
  }

  function cloneFaults(groupKey) {
    return { ...faultState[groupKey] };
  }

  function isPendingTest() {
    if (draftGroup !== lastTest.group || draftProxy !== lastTest.proxy) return true;
    const cur = faultState[draftGroup];
    for (const k of Object.keys(cur)) {
      if (Boolean(cur[k]) !== Boolean(lastTest.faults[k])) return true;
    }
    return false;
  }

  /* ------------------------------------------------------------------------
     1. Cover Plate: Live Envelope Dispatch + Right-Side Lens Spotlight Tabs
     ------------------------------------------------------------------------ */
  function setDispatchLens(lens) {
    dispatchState.lens = lens;
    const plate = document.getElementById("dispatch-plate");
    if (plate) plate.dataset.lens = lens;
    document.querySelectorAll("[data-lens-btn]").forEach((btn) => {
      const active = btn.dataset.lensBtn === lens;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function formatDispatchLog() {
    const dp = langData().dispatch;
    const ev = dispatchState.lastEvent;
    if (!dp) return "";
    if (ev.type === "direct") return dp.logDirect(ev.n, dp.lanes[ev.laneIdx], ev.before, ev.after);
    if (ev.type === "reroute") return dp.logReroute(ev.n, dp.lanes[ev.blockedIdx], dp.lanes[ev.laneIdx], ev.before, ev.after);
    if (ev.type === "toggleOff") return dp.logToggleOff(dp.lanes[ev.laneIdx]);
    if (ev.type === "toggleOn") return dp.logToggleOn(dp.lanes[ev.laneIdx]);
    if (ev.type === "reset") return dp.logReset;
    return dp.logIdle;
  }

  function renderDispatch() {
    const dp = langData().dispatch;
    if (!dp) return;
    const isEn = getCurrentLang() === "en";

    const counterEl = document.getElementById("dispatch-req-counter");
    if (counterEl) counterEl.textContent = dp.reqLabel(dispatchState.reqNum);

    const lanesEl = document.getElementById("dispatch-lanes");
    if (lanesEl) {
      lanesEl.innerHTML = dp.lanes
        .map((lane, idx) => {
          const pct = dispatchState.quotas[idx];
          const isExhausted = pct <= 0;
          const isDelivered = dispatchState.activeLane === idx;
          const isBlocked = dispatchState.blockedLane === idx;
          const isPop = dispatchState.popLane === idx;
          const rowClasses = [
            "dispatch-lane",
            isExhausted ? "is-exhausted" : "",
            isDelivered ? "is-delivered" : "",
            isBlocked ? "is-blocked" : "",
          ].filter(Boolean).join(" ");

          let badgeText = dp.badgeReady;
          let badgeCls = "";
          if (isBlocked) { badgeText = dp.badgeBlocked; badgeCls = "lane-badge--warn"; }
          else if (isDelivered) { badgeText = dp.badgeDelivered; badgeCls = "lane-badge--ok"; }
          else if (isExhausted) { badgeText = dp.badgeExhausted; badgeCls = "lane-badge--warn"; }

          const fillCls = pct <= 0 ? "is-empty" : pct <= 35 ? "is-low" : "";
          const protoTag = lane.proto ? `<span class="lane-proto">${lane.proto}</span>` : "";

          return `<button type="button" class="${rowClasses}" data-lane-idx="${idx}">
            <div class="lane-top">
              <span class="lane-id">
                <span class="lane-order">${lane.order}</span>
                <strong class="lane-name">${lane.name}</strong>
                ${protoTag}
              </span>
              <span class="lane-badge ${badgeCls}">${badgeText}</span>
            </div>
            <div class="lane-meta">
              <span class="lane-exit"><i></i>${lane.exit}</span>
              <span class="lane-cost-wrap">
                <span class="lane-cost-pop ${isPop ? "is-shown" : ""}">${dp.costPop(lane.cost)}</span>
                <span class="lane-cost">${lane.costText}</span>
              </span>
            </div>
            <div class="lane-quota">
              <div class="lane-track" aria-hidden="true"><span class="lane-fill ${fillCls}" style="width: ${pct}%"></span></div>
              <span class="lane-pct">${pct}%</span>
            </div>
          </button>`;
        })
        .join("");
    }

    for (let i = 0; i < 3; i += 1) {
      const wire = document.getElementById(`dispatch-wire-${i}`);
      if (!wire) continue;
      wire.classList.toggle("is-active", dispatchState.activeLane === i);
      wire.classList.toggle("is-blocked", dispatchState.blockedLane === i);
    }

    const logEl = document.getElementById("dispatch-log");
    if (logEl) logEl.textContent = formatDispatchLog();

    const totalsEl = document.getElementById("dispatch-totals");
    if (totalsEl) {
      const spend = isEn ? dispatchState.spendEn : dispatchState.spendZh;
      totalsEl.textContent = dp.totals(dispatchState.sent, dispatchState.reroutes, spend);
    }
  }

  function clearDispatchTimers() {
    while (dispatchState.clearTimers.length) {
      window.clearTimeout(dispatchState.clearTimers.pop());
    }
    document.querySelectorAll("#dispatch-stage .dispatch-envelope").forEach((el) => el.remove());
  }

  function restartDispatchInterval() {
    window.clearInterval(dispatchState.autoTimer);
    if (prefersReducedMotion()) return;
    dispatchState.autoTimer = window.setInterval(() => {
      if (dispatchState.paused || dispatchState.inFlight) return;
      fireEnvelope(true);
    }, 2800);
  }

  function resetDispatch(manual = false) {
    dispatchState.epoch += 1;
    clearDispatchTimers();
    dispatchState.inFlight = false;
    dispatchState.quotas = [60, 100, 100];
    dispatchState.reqNum = 0;
    dispatchState.sent = 0;
    dispatchState.reroutes = 0;
    dispatchState.spendZh = 0;
    dispatchState.spendEn = 0;
    dispatchState.activeLane = -1;
    dispatchState.blockedLane = -1;
    dispatchState.popLane = -1;
    dispatchState.lastEvent = { type: manual ? "reset" : "idle" };
    renderDispatch();
    if (manual) restartDispatchInterval();
  }

  function animateSegment(epoch, el, fromX, fromY, toX, toY, duration, arcY, onDone) {
    const start = performance.now();
    function tick(now) {
      if (epoch !== dispatchState.epoch) return;
      const raw = Math.min(1, (now - start) / duration);
      const t = 1 - Math.pow(1 - raw, 3);
      const x = fromX + (toX - fromX) * t;
      const y = fromY + (toY - fromY) * t + 4 * t * (1 - t) * arcY;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      if (raw < 1) window.requestAnimationFrame(tick);
      else onDone();
    }
    window.requestAnimationFrame(tick);
  }

  function fireEnvelope(fromAuto = false) {
    if (dispatchState.inFlight) return;
    if (!fromAuto) restartDispatchInterval();
    const dp = langData().dispatch;
    const stage = document.getElementById("dispatch-stage");
    const sender = document.getElementById("dispatch-sender");
    if (!dp || !stage || !sender) return;

    const targetIdx = dispatchState.quotas.findIndex((q) => q > 0);
    if (targetIdx === -1 || (fromAuto && dispatchState.sent >= 5)) {
      resetDispatch(false);
      if (!fromAuto) window.setTimeout(() => fireEnvelope(false), 90);
      return;
    }

    const myEpoch = dispatchState.epoch;
    const blockedIdx = targetIdx > 0 ? targetIdx - 1 : -1;
    dispatchState.inFlight = true;
    dispatchState.reqNum += 1;
    const reqN = dispatchState.reqNum;
    dispatchState.activeLane = -1;
    dispatchState.blockedLane = -1;
    dispatchState.popLane = -1;
    renderDispatch();

    sender.classList.add("is-firing");
    dispatchState.clearTimers.push(window.setTimeout(() => sender.classList.remove("is-firing"), 280));

    const finishDelivery = () => {
      if (myEpoch !== dispatchState.epoch) return;
      const laneZh = DATA.zh.dispatch.lanes[targetIdx];
      const laneEn = DATA.en.dispatch.lanes[targetIdx];
      const before = dispatchState.quotas[targetIdx];
      const after = Math.max(0, before - laneZh.drain);
      dispatchState.quotas[targetIdx] = after;
      dispatchState.sent += 1;
      dispatchState.spendZh += laneZh.cost;
      dispatchState.spendEn += laneEn.cost;
      if (blockedIdx >= 0) dispatchState.reroutes += 1;
      dispatchState.activeLane = targetIdx;
      dispatchState.blockedLane = -1;
      dispatchState.popLane = targetIdx;
      dispatchState.lastEvent = blockedIdx >= 0
        ? { type: "reroute", n: reqN, blockedIdx, laneIdx: targetIdx, before, after }
        : { type: "direct", n: reqN, laneIdx: targetIdx, before, after };
      dispatchState.inFlight = false;
      renderDispatch();
      HikooMotion.blurSwap(document.getElementById("dispatch-log"));

      dispatchState.clearTimers.push(window.setTimeout(() => {
        if (myEpoch === dispatchState.epoch && !dispatchState.inFlight) {
          dispatchState.popLane = -1;
          dispatchState.activeLane = -1;
          renderDispatch();
        }
      }, 1350));
    };

    if (prefersReducedMotion()) { finishDelivery(); return; }

    const stageRect = stage.getBoundingClientRect();
    const senderRect = sender.getBoundingClientRect();
    const targetLaneEl = stage.querySelector(`[data-lane-idx="${targetIdx}"]`);
    if (!targetLaneEl || stageRect.width === 0) { finishDelivery(); return; }

    const targetRect = targetLaneEl.getBoundingClientRect();
    const stacked = senderRect.bottom + 4 < targetRect.top;
    const sx = stacked
      ? senderRect.left - stageRect.left + senderRect.width * 0.5 - 42
      : senderRect.right - stageRect.left - 14;
    const sy = stacked
      ? senderRect.bottom - stageRect.top - 6
      : senderRect.top - stageRect.top + senderRect.height * 0.5 - 14;
    const tx = targetRect.left - stageRect.left + 10;
    const ty = targetRect.top - stageRect.top + targetRect.height * 0.5 - 14;

    const env = document.createElement("span");
    env.className = "dispatch-envelope";
    env.innerHTML = `<svg viewBox="0 0 18 13" fill="none" aria-hidden="true"><rect x="1" y="1" width="16" height="11" stroke="currentColor" stroke-width="1.4" fill="currentColor" fill-opacity="0.06"/><path d="M1.5 1.8 L9 7.5 L16.5 1.8" stroke="currentColor" stroke-width="1.3"/></svg><span>${dp.envLabel(reqN)}</span>`;
    env.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
    stage.appendChild(env);

    const landEnvelope = () => {
      if (myEpoch !== dispatchState.epoch) return;
      env.classList.remove("is-deflecting");
      env.classList.add("is-ok");
      const span = env.querySelector("span");
      if (span) span.textContent = langData().dispatch.envOk(reqN);
      finishDelivery();
      dispatchState.clearTimers.push(window.setTimeout(() => {
        env.style.opacity = "0";
        dispatchState.clearTimers.push(window.setTimeout(() => env.remove(), 220));
      }, 360));
    };

    if (blockedIdx >= 0) {
      const blockedLaneEl = stage.querySelector(`[data-lane-idx="${blockedIdx}"]`);
      const blockedRect = blockedLaneEl ? blockedLaneEl.getBoundingClientRect() : targetRect;
      const bx = blockedRect.left - stageRect.left + 6;
      const by = blockedRect.top - stageRect.top + blockedRect.height * 0.5 - 14;
      animateSegment(myEpoch, env, sx, sy, bx, by, 340, -14, () => {
        if (myEpoch !== dispatchState.epoch) return;
        dispatchState.blockedLane = blockedIdx;
        renderDispatch();
        env.classList.add("is-deflecting");
        const span = env.querySelector("span");
        if (span) span.textContent = langData().dispatch.envDeflect(reqN);
        dispatchState.clearTimers.push(window.setTimeout(() => {
          if (myEpoch !== dispatchState.epoch) return;
          animateSegment(myEpoch, env, bx, by, tx, ty, 420, 10, landEnvelope);
        }, 320));
      });
    } else {
      animateSegment(myEpoch, env, sx, sy, tx, ty, 480, -18, landEnvelope);
    }
  }

  function startDispatchLoop() {
    restartDispatchInterval();
    if (prefersReducedMotion()) return;
    const bootEpoch = dispatchState.epoch;
    dispatchState.clearTimers.push(window.setTimeout(() => {
      if (bootEpoch === dispatchState.epoch && !dispatchState.paused && dispatchState.reqNum === 0) {
        fireEnvelope(true);
      }
    }, 850));
  }

  /* ------------------------------------------------------------------------
     2. Point 1: Single Harness x Multi-Provider Switcher Matrix
     ------------------------------------------------------------------------ */
  function renderProvidersMatrix() {
    const p1 = langData().p1;
    if (!p1) return;

    document.querySelectorAll("[data-p1-harness]").forEach((btn) => {
      const active = btn.dataset.p1Harness === p1Harness;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const countEl = document.getElementById("p1-linked-count");
    if (countEl) countEl.textContent = p1.linkedText(p1Enabled.size, p1.providers.length);

    const gridEl = document.getElementById("p1-provider-grid");
    if (gridEl) {
      gridEl.innerHTML = p1.providers
        .map((prov) => {
          const isOn = p1Enabled.has(prov.id);
          return `<li>
            <button type="button" class="provider-chip ${isOn ? "is-on" : ""}" role="switch" aria-checked="${isOn}" data-p1-provider="${prov.id}">
              <span class="provider-chip-top">
                <strong>${prov.name}</strong>
                <span class="provider-chip-state">${isOn ? p1.onLabel : p1.offLabel}</span>
              </span>
              <span class="provider-chip-sub">${prov.sub}</span>
            </button>
          </li>`;
        })
        .join("");
    }

    const prefixEl = document.getElementById("p1-foot-prefix");
    if (prefixEl) prefixEl.textContent = p1.footPrefix(p1.harnesses[p1Harness], p1Enabled.size);

    const modelsEl = document.getElementById("p1-live-models");
    if (modelsEl) {
      modelsEl.innerHTML = p1.providers
        .filter((prov) => p1Enabled.has(prov.id))
        .map((prov) => `<span class="provider-model-pill">${prov.modelPill}</span>`)
        .join("");
    }

    HikooMotion.syncSlider(document.querySelector(".provider-harness-picker .mock-target-tabs"));
  }

  /* ------------------------------------------------------------------------
     3. Point 2: Dual-Window Model-Group Silent Failover Workbench
     ------------------------------------------------------------------------ */
  function pulseBridge() {
    const bridge = document.getElementById("sync-bridge");
    const label = document.getElementById("sync-bridge-label");
    const ui = langData().workbench.ui;
    if (!bridge) return;
    bridge.classList.remove("is-pulsing");
    void bridge.offsetWidth;
    bridge.classList.add("is-pulsing");
    if (label) label.textContent = ui.bridgeRunning;
    window.clearTimeout(pulseTimer);
    pulseTimer = window.setTimeout(() => {
      bridge.classList.remove("is-pulsing");
      if (label) label.textContent = langData().workbench.ui.bridgeReady;
    }, 780);
  }

  function renderMockLeft(animateSwap = false) {
    const wb = langData().workbench;
    const group = wb.groups[draftGroup];
    const faults = faultState[draftGroup];
    const proxy = wb.proxies[draftProxy];
    const pending = isPendingTest();

    document.querySelectorAll("[data-mock-group]").forEach((btn) => {
      const active = btn.dataset.mockGroup === draftGroup;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    document.querySelectorAll("[data-proxy-exit]").forEach((btn) => {
      const active = btn.dataset.proxyExit === draftProxy;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const stratEl = document.getElementById("mock-group-strategy");
    if (stratEl) stratEl.textContent = group.strategyLabel;

    const faultCount = Object.values(faults).filter(Boolean).length;
    const resetBtn = document.getElementById("mock-reset-btn");
    if (resetBtn) resetBtn.hidden = faultCount === 0;

    const routeList = document.getElementById("mock-route-list");
    if (routeList) {
      routeList.innerHTML = group.routes
        .map((route) => {
          const isFaulted = Boolean(faults[route.id]);
          const isHealthy = !isFaulted;
          const badgeClass = isFaulted
            ? "mock-kind--warn"
            : route.toggleable ? "mock-kind--skill" : "mock-kind--mcp";
          const badgeText = isFaulted ? route.faultBadge : route.healthyBadge;
          if (!route.toggleable) {
            return `<li>
              <div class="mock-toggle-row is-checked" style="cursor: default;">
                <span class="mock-checkbox" aria-hidden="true"></span>
                <span class="mock-item-main">
                  <strong>${route.rank} ${route.name} · ${route.model}</strong>
                  <span>${route.desc}</span>
                </span>
                <span class="mock-kind ${badgeClass}">${badgeText}</span>
              </div>
            </li>`;
          }
          return `<li>
            <button type="button" class="mock-toggle-row ${isHealthy ? "is-checked" : ""}" role="switch" aria-checked="${isHealthy}" data-route-toggle="${route.id}">
              <span class="mock-checkbox" aria-hidden="true"></span>
              <span class="mock-item-main">
                <strong>${route.rank} ${route.name} · ${route.model}</strong>
                <span>${route.desc}</span>
              </span>
              <span class="mock-kind ${badgeClass}">${badgeText}</span>
            </button>
          </li>`;
        })
        .join("");
      if (animateSwap) HikooMotion.blurSwap(routeList);
    }

    const status = document.getElementById("mock-hand-status");
    if (status) {
      status.textContent = faultCount > 0
        ? wb.ui.statusDegraded(faultCount, proxy.label)
        : wb.ui.statusAllHealthy(proxy.label);
    }

    const testBtn = document.getElementById("mock-test-btn");
    if (testBtn) {
      testBtn.classList.toggle("is-pending", pending);
      testBtn.textContent = pending ? wb.ui.btnPending : wb.ui.btnFresh;
    }

    const pendingBanner = document.getElementById("mock-pending-banner");
    const pendingText = document.getElementById("mock-pending-text");
    if (pendingBanner) pendingBanner.hidden = !pending;
    if (pendingText && pending) pendingText.textContent = wb.ui.pendingText(group.name);

    HikooMotion.syncSlider(document.querySelector(".mock-scene-bar"));
    document.querySelectorAll(".mock-target-tabs").forEach((el) => HikooMotion.syncSlider(el));
  }

  function evaluateSnapshot(snapshot, wb) {
    const group = wb.groups[snapshot.group];
    const proxy = wb.proxies[snapshot.proxy];
    const hops = [];
    let winner = null;
    const failedCodes = [];

    if (snapshot.group === "failover") {
      for (const route of group.routes) {
        if (snapshot.faults[route.id]) {
          failedCodes.push(route.faultCode);
          hops.push({ name: `${route.rank} ${route.name}`, ok: false, state: wb.ui.hopSkipped(route.faultCode) });
        } else {
          winner = route;
          hops.push({ name: `${route.rank} ${route.name} (${route.model})`, ok: true, state: route.converts ? wb.ui.hopOkConverted : wb.ui.hopOkNative });
          break;
        }
      }
    } else {
      const [cloudRoute, localRoute] = group.routes;
      if (snapshot.faults[cloudRoute.id]) {
        failedCodes.push(cloudRoute.faultCode);
        hops.push({ name: `${cloudRoute.rank} ${cloudRoute.name}`, ok: false, state: wb.ui.hopSkipped(cloudRoute.faultCode) });
        winner = localRoute;
        hops.push({ name: `${localRoute.rank} ${localRoute.name} (${localRoute.model})`, ok: true, state: wb.ui.hopOkNative });
      } else {
        const picked = snapshot.rrPickIndex % 2 === 0 ? cloudRoute : localRoute;
        winner = picked;
        hops.push({ name: `${picked.rank} ${picked.name} (${picked.model})`, ok: true, state: wb.ui.hopOkNative });
      }
    }

    const totalLatency = winner.baseLatency + failedCodes.length * 18 + (winner.localDirect ? 0 : proxy.latencyAdd);
    let style = "opencode";
    let badge = wb.ui.badgeNative;
    let summary = wb.ui.summaryNative(winner.name);

    if (failedCodes.length > 0 && winner.converts) {
      style = "claude"; badge = wb.ui.badgeConverted;
      summary = wb.ui.summaryFailoverConverted(failedCodes.join(" → "), winner.name, winner.conversionText);
    } else if (failedCodes.length > 0) {
      style = "claude"; badge = winner.localDirect ? wb.ui.badgeLocal : wb.ui.badgeNative;
      summary = wb.ui.summaryFailoverSame(failedCodes.join(" → "), winner.name);
    } else if (snapshot.group === "roundrobin") {
      style = "codex"; badge = winner.localDirect ? wb.ui.badgeLocal : wb.ui.badgeNative;
      const other = group.routes.find((r) => r.id !== winner.id);
      summary = wb.ui.summaryRoundRobin(winner.name, other ? other.name : winner.name);
    }

    return { group, winner, hops, totalLatency, style, badge, summary, proxyDisplay: winner.localDirect ? wb.ui.localBypassProxy : proxy.desc };
  }

  function renderMockRight(fromTest = false) {
    const wb = langData().workbench;
    const res = evaluateSnapshot(lastTest, wb);

    const win = document.getElementById("mock-result-window");
    if (win) {
      win.dataset.clientStyle = res.style;
      if (fromTest) {
        win.classList.remove("is-just-launched");
        void win.offsetWidth;
        win.classList.add("is-just-launched");
        window.clearTimeout(launchFlashTimer);
        launchFlashTimer = window.setTimeout(() => win.classList.remove("is-just-launched"), 650);
      }
    }

    const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
    set("mock-res-seq", wb.ui.seqLabel(lastTest.seq));
    set("mock-res-title", wb.ui.titleServed(res.winner.rank, res.winner.name));
    set("mock-res-sub", wb.ui.subLine(res.group.name, res.group.strategyShort));
    set("mock-res-badge", res.badge);
    set("mock-res-summary", res.summary);

    const latEl = document.getElementById("mock-res-latency");
    if (fromTest && HikooMotion.animateNumber && latEl) {
      HikooMotion.animateNumber(latEl, prevLatencyMs, res.totalLatency, wb.ui.latencyChip, 340);
    } else if (latEl) {
      latEl.textContent = wb.ui.latencyChip(res.totalLatency);
    }
    prevLatencyMs = res.totalLatency;

    set("mock-res-hops-count", wb.ui.hopsCount(res.hops.length));
    set("mock-res-foot", wb.ui.footNote);

    const kvEl = document.getElementById("mock-res-kv");
    if (kvEl) {
      const rows = [
        [wb.ui.kWinner, `${res.winner.rank} ${res.winner.name} (${res.winner.model})`],
        [wb.ui.kProtocol, res.winner.conversionText],
        [wb.ui.kProxy, res.proxyDisplay],
        [wb.ui.kStatus, wb.ui.statusOk(res.totalLatency)],
      ];
      kvEl.innerHTML = rows.map(([k, v]) => `<li><span class="mock-kv-key">${k}</span><span class="mock-kv-val">${v}</span></li>`).join("");
    }

    const traceEl = document.getElementById("mock-res-trace");
    if (traceEl) {
      traceEl.innerHTML = res.hops
        .map((hop) => {
          const dotClass = hop.ok ? "live-dot" : "live-dot live-dot--warn";
          const stateStyle = hop.ok ? "" : ' style="color: var(--seal);"';
          return `<li><span class="mock-c-name">${hop.name}</span><span class="mock-c-state"${stateStyle}><i class="${dotClass}" aria-hidden="true"></i>${hop.state}</span></li>`;
        })
        .join("");
    }

    if (fromTest) {
      HikooMotion.blurSwap(document.querySelector("#mock-result-window .mock-client-header"));
      HikooMotion.blurSwap(document.getElementById("mock-res-summary"));
    }
  }

  function executeTestRequest() {
    const wb = langData().workbench;
    const group = wb.groups[draftGroup];
    const faults = faultState[draftGroup];
    const healthyRoutes = group.routes.filter((r) => !faults[r.id]);
    const hasFault = Object.values(faults).some(Boolean);

    const healthyRows = Array.from(document.querySelectorAll("#mock-route-list .mock-toggle-row.is-checked"));
    healthyRows.forEach((row, idx) => {
      window.setTimeout(() => {
        row.classList.remove("is-sending");
        void row.offsetWidth;
        row.classList.add("is-sending");
      }, idx * 55);
    });

    pulseBridge();
    const chipLabels = healthyRoutes.length >= 2
      ? healthyRoutes.map((r) => r.chip || r.name)
      : [hasFault ? wb.ui.failoverChip : wb.ui.dispatchChip, healthyRoutes[0]?.chip || wb.ui.dispatchChip];
    const chipSources = healthyRows.length ? healthyRows : [document.getElementById("mock-test-btn")].filter(Boolean);
    HikooMotion.launchFlyingChips(chipSources, document.getElementById("mock-result-window"), chipLabels);

    let pickIdx = 0;
    if (draftGroup === "roundrobin" && !faultState.roundrobin.rr1) {
      pickIdx = rrTurnCursor;
      rrTurnCursor += 1;
    }
    lastTest = {
      seq: lastTest.seq + 1,
      group: draftGroup,
      proxy: draftProxy,
      faults: cloneFaults(draftGroup),
      rrPickIndex: pickIdx,
    };

    window.clearTimeout(landTimer);
    landTimer = window.setTimeout(() => {
      renderMockLeft(false);
      renderMockRight(true);
    }, 280);
  }

  /* ------------------------------------------------------------------------
     4. Points 3, 4 & 5: Exit IPs · Multi-Axis Usage + Reports · Public Market
     ------------------------------------------------------------------------ */
  function renderCapabilities() {
    const d = langData();

    /* Point 3: Exit IP Filter */
    document.querySelectorAll("[data-proxy-filter]").forEach((btn) => {
      const active = btn.dataset.proxyFilter === activeProxyFilter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const proxyEl = document.getElementById("proxy-ledger");
    let matched = 0;
    if (proxyEl) {
      proxyEl.innerHTML = d.proxyRoutes
        .map((row) => {
          const hit = activeProxyFilter === "all" || row.mode === activeProxyFilter;
          if (hit) matched += 1;
          return `<li class="${hit ? "" : "is-dimmed"}">
            <strong>${row.name}</strong>
            <span class="habit-domain">${row.exit}</span>
            <span class="habit-mine">${row.detail}</span>
          </li>`;
        })
        .join("");
    }
    const proxyCount = document.getElementById("proxy-count");
    if (proxyCount && d.proxyCount[activeProxyFilter]) {
      proxyCount.textContent = d.proxyCount[activeProxyFilter](matched);
    }

    /* Point 4: Multi-Dimensional Usage & Report Preview */
    document.querySelectorAll("[data-usage-range]").forEach((btn) => {
      const active = btn.dataset.usageRange === activeUsageRange;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll("[data-usage-dim]").forEach((btn) => {
      const active = btn.dataset.usageDim === activeUsageDim;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const ud = d.usageData;
    const rangeObj = ud.ranges[activeUsageRange] || ud.ranges.today;
    const rows = rangeObj.byDim[activeUsageDim] || rangeObj.byDim.provider;

    const rangeHint = document.getElementById("usage-range-hint");
    if (rangeHint) rangeHint.textContent = rangeObj.hint;

    const kpiGrid = document.getElementById("usage-kpi-grid");
    if (kpiGrid) {
      kpiGrid.innerHTML = ud.kpiLabels
        .map((label, idx) => `<div class="usage-kpi ${idx === 3 ? "usage-kpi--accent" : ""}"><span>${label}</span><strong>${rangeObj.kpis[idx]}</strong></div>`)
        .join("");
    }

    const usageEl = document.getElementById("usage-ledger");
    if (usageEl) {
      usageEl.innerHTML = rows
        .map((row) => `<li><span class="usage-kit">${row.kit}</span><span class="usage-who">${row.who}</span><span class="usage-state">${row.state}</span></li>`)
        .join("");
    }

    const repBtn = document.getElementById("btn-toggle-report");
    const copyBtn = document.getElementById("btn-copy-report");
    const repPre = document.getElementById("usage-report-preview");
    if (repBtn) {
      repBtn.classList.toggle("is-done", reportVisible);
      repBtn.textContent = reportVisible ? ud.reportBtnClose : ud.reportBtnOpen;
    }
    if (copyBtn) {
      copyBtn.hidden = !reportVisible;
      copyBtn.classList.toggle("is-done", reportCopied);
      copyBtn.textContent = reportCopied ? ud.copiedBtn : ud.copyBtn;
    }
    if (repPre) {
      repPre.hidden = !reportVisible;
      if (reportVisible) {
        repPre.textContent = ud.formatReport(rangeObj, ud.dimNames[activeUsageDim], rows);
      }
    }

    /* Point 5: Public Market (Download Local Folder + Fork/Merge + Upload) */
    document.querySelectorAll("[data-market-mode]").forEach((btn) => {
      const active = btn.dataset.marketMode === activeMarketMode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    const dlPanel = document.getElementById("market-panel-download");
    const upPanel = document.getElementById("market-panel-upload");
    if (dlPanel) dlPanel.hidden = activeMarketMode !== "download";
    if (upPanel) upPanel.hidden = activeMarketMode !== "upload";

    document.querySelectorAll("[data-dl-folder]").forEach((btn) => {
      const active = btn.dataset.dlFolder === activeDlFolder;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const dlList = document.getElementById("market-download-list");
    if (dlList) {
      dlList.innerHTML = d.marketDownloads
        .map((item) => {
          const folderKey = downloadedFolders.get(item.id);
          const done = Boolean(folderKey);
          const label = done ? d.dlDoneIn(d.dlFolders[folderKey] || d.dlFolders.coding) : item.btn;
          return `<li>
            <div class="market-item-main">
              <div class="market-item-top">
                <span class="market-type ${item.typeClass}">${item.typeLabel}</span>
                <strong>${item.name}</strong>
              </div>
              <p>${item.desc}</p>
            </div>
            <button type="button" class="market-act-btn ${done ? "is-done" : ""}" data-market-dl="${item.id}">${label}</button>
          </li>`;
        })
        .join("");
    }

    const forkBtn = document.getElementById("btn-fork-merge");
    const forkRes = document.getElementById("fork-merge-result");
    if (forkBtn && d.forkMerge) {
      forkBtn.classList.toggle("is-done", forkMerged);
      forkBtn.textContent = forkMerged ? d.forkMerge.btnDone : d.forkMerge.btnReady;
    }
    if (forkRes && d.forkMerge) {
      forkRes.hidden = !forkMerged;
      forkRes.textContent = d.forkMerge.result;
    }

    document.querySelectorAll("[data-upload-kind]").forEach((btn) => {
      const active = btn.dataset.uploadKind === activeUploadKind;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    const uploadWhat = document.getElementById("upload-what");
    if (uploadWhat) uploadWhat.textContent = d.uploadWhat[activeUploadKind];

    const pubBtn = document.getElementById("btn-mock-publish");
    if (pubBtn) {
      pubBtn.classList.toggle("is-done", publishedOnce);
      pubBtn.textContent = publishedOnce ? d.publishDone : d.publishBtn;
    }

    document.querySelectorAll(".habit-filters").forEach((el) => HikooMotion.syncSlider(el));
    document.querySelectorAll(".mock-target-tabs").forEach((el) => HikooMotion.syncSlider(el));
    HikooMotion.syncSlider(document.querySelector(".market-mode-tabs"));
  }

  function renderAll() {
    setDispatchLens(dispatchState.lens);
    renderDispatch();
    renderProvidersMatrix();
    renderMockLeft(false);
    renderMockRight(false);
    renderCapabilities();
    window.requestAnimationFrame(() => HikooMotion.syncAllSliders());
  }

  /* ------------------------------------------------------------------------
     Event Bindings
     ------------------------------------------------------------------------ */
  function bootPage() {
    /* Cover Live Dispatch + Right Lens Tabs */
    document.getElementById("dispatch-send-btn")?.addEventListener("click", () => fireEnvelope(false));
    document.getElementById("dispatch-reset-btn")?.addEventListener("click", () => resetDispatch(true));

    document.querySelectorAll("[data-lens-btn]").forEach((btn) => {
      btn.addEventListener("click", () => setDispatchLens(btn.dataset.lensBtn));
      btn.addEventListener("mouseenter", () => setDispatchLens(btn.dataset.lensBtn));
    });

    document.getElementById("dispatch-lanes")?.addEventListener("click", (event) => {
      const laneBtn = event.target.closest("[data-lane-idx]");
      if (!laneBtn || dispatchState.inFlight) return;
      const idx = Number(laneBtn.dataset.laneIdx);
      if (!Number.isInteger(idx) || idx < 0 || idx > 2) return;
      if (dispatchState.quotas[idx] > 0) {
        dispatchState.quotas[idx] = 0;
        dispatchState.lastEvent = { type: "toggleOff", laneIdx: idx };
      } else {
        dispatchState.quotas[idx] = 100;
        dispatchState.lastEvent = { type: "toggleOn", laneIdx: idx };
      }
      dispatchState.activeLane = -1;
      dispatchState.blockedLane = -1;
      dispatchState.popLane = -1;
      renderDispatch();
    });

    const dispatchPlate = document.getElementById("dispatch-plate");
    if (dispatchPlate) {
      dispatchPlate.addEventListener("mouseenter", () => { dispatchState.paused = true; });
      dispatchPlate.addEventListener("mouseleave", () => { dispatchState.paused = false; });
    }

    /* Point 1: Single Harness x Multi-Provider Matrix */
    document.querySelectorAll("[data-p1-harness]").forEach((btn) => {
      btn.addEventListener("click", () => {
        p1Harness = btn.dataset.p1Harness;
        renderProvidersMatrix();
        HikooMotion.blurSwap(document.getElementById("p1-live-models"));
      });
    });

    document.getElementById("p1-provider-grid")?.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-p1-provider]");
      if (!chip) return;
      const id = chip.dataset.p1Provider;
      if (p1Enabled.has(id)) p1Enabled.delete(id);
      else p1Enabled.add(id);
      renderProvidersMatrix();
    });

    /* Point 2: Dual-Window Failover Workbench */
    document.querySelectorAll("[data-mock-group]").forEach((btn) => {
      btn.addEventListener("click", () => { draftGroup = btn.dataset.mockGroup; renderMockLeft(true); });
    });
    document.querySelectorAll("[data-proxy-exit]").forEach((btn) => {
      btn.addEventListener("click", () => { draftProxy = btn.dataset.proxyExit; renderMockLeft(false); });
    });
    document.getElementById("mock-route-list")?.addEventListener("click", (event) => {
      const row = event.target.closest("[data-route-toggle]");
      if (!row) return;
      const id = row.dataset.routeToggle;
      if (Object.prototype.hasOwnProperty.call(faultState[draftGroup], id)) {
        faultState[draftGroup][id] = !faultState[draftGroup][id];
        renderMockLeft(false);
      }
    });
    document.getElementById("mock-reset-btn")?.addEventListener("click", () => {
      for (const k of Object.keys(faultState[draftGroup])) faultState[draftGroup][k] = false;
      renderMockLeft(false);
    });
    document.getElementById("mock-test-btn")?.addEventListener("click", executeTestRequest);
    document.getElementById("mock-pending-run")?.addEventListener("click", executeTestRequest);

    /* Point 3: Exit IP Filter */
    document.querySelectorAll("[data-proxy-filter]").forEach((btn) => {
      btn.addEventListener("click", () => { activeProxyFilter = btn.dataset.proxyFilter; renderCapabilities(); });
    });

    /* Point 4: Multi-Axis Usage Stats + Report Preview */
    document.querySelectorAll("[data-usage-range]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeUsageRange = btn.dataset.usageRange;
        reportCopied = false;
        renderCapabilities();
        HikooMotion.blurSwap(document.getElementById("usage-ledger"));
      });
    });
    document.querySelectorAll("[data-usage-dim]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeUsageDim = btn.dataset.usageDim;
        reportCopied = false;
        renderCapabilities();
        HikooMotion.blurSwap(document.getElementById("usage-ledger"));
      });
    });
    document.getElementById("btn-toggle-report")?.addEventListener("click", () => {
      reportVisible = !reportVisible;
      reportCopied = false;
      renderCapabilities();
    });
    document.getElementById("btn-copy-report")?.addEventListener("click", () => {
      const text = document.getElementById("usage-report-preview")?.textContent || "";
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).catch(() => {});
      reportCopied = true;
      renderCapabilities();
      const btn = document.getElementById("btn-copy-report");
      if (btn) { btn.classList.add("is-pop"); window.setTimeout(() => btn.classList.remove("is-pop"), 380); }
    });

    /* Point 5: Market */
    document.querySelectorAll("[data-market-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMarketMode = btn.dataset.marketMode;
        renderCapabilities();
        HikooMotion.blurSwap(document.getElementById(activeMarketMode === "download" ? "market-panel-download" : "market-panel-upload"));
      });
    });
    document.querySelectorAll("[data-dl-folder]").forEach((btn) => {
      btn.addEventListener("click", () => { activeDlFolder = btn.dataset.dlFolder; renderCapabilities(); });
    });
    document.getElementById("market-download-list")?.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-market-dl]");
      if (!btn) return;
      const id = btn.dataset.marketDl;
      if (downloadedFolders.has(id)) downloadedFolders.delete(id);
      else downloadedFolders.set(id, activeDlFolder);
      renderCapabilities();
      const refreshed = document.querySelector(`[data-market-dl="${id}"]`);
      if (refreshed) { refreshed.classList.add("is-pop"); window.setTimeout(() => refreshed.classList.remove("is-pop"), 380); }
    });
    document.getElementById("btn-fork-merge")?.addEventListener("click", () => {
      forkMerged = !forkMerged;
      renderCapabilities();
      const btn = document.getElementById("btn-fork-merge");
      if (btn) { btn.classList.add("is-pop"); window.setTimeout(() => btn.classList.remove("is-pop"), 380); }
    });
    document.querySelectorAll("[data-upload-kind]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeUploadKind = btn.dataset.uploadKind;
        publishedOnce = false;
        renderCapabilities();
        HikooMotion.blurSwap(document.querySelector(".upload-preview"));
      });
    });
    document.getElementById("btn-mock-publish")?.addEventListener("click", () => {
      publishedOnce = !publishedOnce;
      renderCapabilities();
      const btn = document.getElementById("btn-mock-publish");
      if (btn) { btn.classList.add("is-pop"); window.setTimeout(() => btn.classList.remove("is-pop"), 380); }
    });

    window.addEventListener("hikoo:lang", renderAll);
    registerPageCopy(PAGE_COPY);
    renderAll();
    startDispatchLoop();
  }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", bootPage); } else { bootPage(); }
}
