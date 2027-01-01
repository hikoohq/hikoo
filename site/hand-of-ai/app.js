import { getCurrentLang, registerPageCopy } from "../assets/scripts/i18n.js";
import { HikooMotion } from "../assets/scripts/motion.js";

export const PAGE_COPY = {
    zh: {
      _title: "AI之手 · Hand of AI — 装一次各家通用，按场景带包启动",
      _description: "独立轻量工具 AI之手：统一收纳 Skill、MCP 与场景工具组合，通过链接供 38 类受支持的本机 AI 客户端共用，并支持在身份页直接拉出就地工具配置抽屉微调，以及公开市场淘选与分享。",
      brandAria: "AI之手 · Hand of AI 回到页首",
      brandName: "AI之手",
      brandSub: "Hand of AI",
      nav: {
        scene: "壹 · 编包治乱",
        engines: "贰 · 链接共用",
        market: "叁 · 公开市场",
        showcase: "真实小窗",
        start: "三步上手",
        cta: "三步上手",
      },
      navAria: "章节导航",
      cover: {
        rubric: "卷壹 · AI之手 · HAND OF AI",
        aside: "轻量独立小窗 · 配合本机现有 AI 使用",
        line1: "插件装一次，各家 AI 通用。",
        line2: "开什么对话，只带那一包。",
        epigraph: "「 别让满桌杂物拖慢这一页呀，轻装赴约吧 」",
        folio: "扉页 · 解决什么问题",
        lead: "原版插件越攒越杂、不少 Skill 还没开关；换家 AI 又得重装一遍，真让人头疼呀。",
        copy: "装一个 AI之手就好啦——把所有 Skill、MCP 与工具组合收进一处，链接给本机各类 AI 共用，更支持在身份页直接拉出「就地工具配置抽屉」随手微调，点启动只带这一包。",
        ctaPrimary: "试试编包启动 →",
        ctaSecondary: "看真实窗口",
        a1n: "壹 · 编包治乱",
        a1t: "Skill / MCP / 工具组合按场景折包、贴私人小签，省 Token 不串味。",
        a2n: "贰 · 链接共用与就地抽屉",
        a2t: "装一次跨 AI 链接共用，并可在身份页直接拉出就地工具配置抽屉微调。",
        a3n: "叁 · 公开市场",
        a3t: "单品整包一键淘，自由 Fork，分享不泄隐私。",
        plateAria: "原版杂乱插件与 AI之手 按会话带入插件包对照图版",
        plateKicker: "痛点对照 · BEFORE & AFTER",
        plateMeta: "切一套插件包，看会话有多清爽",
        beforeLabel: "从前的原版 Harness · 插件越堆越杂，不少 Skill 还没开关",
        beforeNote: "跨领域多读烧成本 · 同领域风格还打架",
        turnSeal: "❧",
        turnText: "这一轮出发，只带这 4 项就好",
        tabsAria: "首屏场景插件包快速切换",
      },
      act1: {
        folio: "第一章 · SESSION-SCOPED PACKS",
        num: "壹",
        heading: "统一收纳，按场景折包。",
        lead: "原版里好多 Skill 根本没开关，不想被读只能自己翻目录往外挪——不管它的话，两桩小麻烦马上找上门哦：",
        painTag: "原版一锅烩的两桩损耗",
        pain1Title: "跨领域堆一起 → 白烧成本",
        pain1Desc: "写代码还塞着研报和周报，AI 每轮都在平白多读无关内容呢。",
        pain2Title: "同领域风格撞车 → 输出串味",
        pain2Desc: "不同项目的规范混在一处，写着写着就搅成一团啦。",
        solTag: "AI之手的解法",
        solLead: "把所有 Skill 和 MCP 收进一处，按场景和风格折成干净的插件包。",
        solBody: "开聊时只挑合手那一包点启动，其余乖乖在库里歇着——不白读，也绝不串味。",
        kineticAria: "原版混装与插件包切换上下文占用动态对比",
        kineticKicker: "实时对比 · 上下文与风格冲突",
        kineticCtrlAria: "切换动态对比模式",
        kBtnMessy: "原版一锅烩（好挤呀）",
        kBtnPacked: "AI之手 · 只带这一包",
        kMeterLabel: "每轮会话前置上下文占用",
        lbAria: "不同场景与不同风格插件包对照画册",
        lbTabsAria: "选择工作插件包",
        meterLabel: "这一轮只带入",
        tagFolio: "收纳细节 · PUBLIC SHELVES & PRIVATE TAGS",
      },
      act2: {
        folio: "第二章 · SHARED VIA LINKS · LAUNCH WITH PACK",
        num: "贰",
        heading: "装一次，链接跨 AI 共用。",
        lead: "换款客户端又要重新注册一遍？才舍不得让你重复折腾呢——用链接把本机插件直通各类支持的 AI 客户端（以 Claude Code、Codex、OpenCode 等为例），点启动才带入，绝不乱动全局配置。",
        wbAria: "AI之手 配置插件包并启动目标 Harness 交互演示",
        leftTitle: "AI之手 · 挑选插件包",
        leftNote: "安放一处 · 链接相通",
        packTabsAria: "选择要配置的插件包",
        listHead: "勾选本包启用的 Skill 与 MCP",
        resetBtn: "恢复全选",
        targetLabel: "出发前往",
        targetAria: "选择启动哪家本机 Harness",
        bridge: "轻点带入",
        pendingBtn: "带上新配置出发 →",
        footnote: '<strong>小提示：</strong>单装直接沿用本机默认位置（同款 AI 每次跑 1 窗，不同款可并肩跑）。想同款 AI 多开隔离？随时搭 <a class="app-jump" href="../path-of-ai/">命途 ↗</a> 或直接翻开 <a class="app-jump" href="../as-ai-has-written/">如AI所书 ↗</a> 吧。',
      },
      showcase: {
        folio: "真实窗口 · ACTUAL STANDALONE WINDOW",
        heading: "真实窗口长这样。",
        lead: "单装这一个小窗就行，不绑别的软件。右边三枚书签正好对应前三章，点图可以放大细看哦。",
        zoomAria: "点击放大查看 AI之手 独立窗口高清实景",
        imgAlt: "AI之手 独立窗口真实界面",
        caption: "AI之手独立窗口实景 · 当前选中「深度研报套装」",
        zoomBtn: "放大细看",
        notesAria: "真实界面三条导览注脚",
        notesLeft: "书签导览",
        notesRight: "悬停或点印记联动",
        c1Title: "左侧 · 按场景折好的插件包（第一章）",
        c1Body: "代码审校、周报纪要、深度研报排在手边，每次开聊点一包就行。",
        c2Title: "右侧 · 启用项与私人小签（第一章）",
        c2Body: "包里启用了哪几项清清楚楚，平时顺着自己的小习惯整理就好。",
        c3Title: "顶栏「市场」与「Harness 管理」（第二、三章）",
        c3Body: "在「Harness 管理」绑定各类本机 AI 牵好链接；去「市场」一键淘回或分享。",
        lbTitle: "AI之手 · 独立小窗高清实景",
        lbClose: "合上 (ESC)",
        lbCap: "① 左侧：场景插件包　·　② 右侧：启用项与私人小签　·　③ 顶栏「市场」与「Harness 管理」",
      },
      interlude: {
        line1: "「每场对话，都该轻装赴约呀。」",
        line2: "折好包、牵好链、去市场淘点巧思——只带这一轮合手的出发吧。",
      },
      act3: {
        folio: "第三章 · PUBLIC MARKETPLACE",
        num: "叁",
        heading: "公开市场，能淘也能分享。",
        lead: "懒得从零攒就去市场偷个懒抱现成的，拉回来随便改；磨顺手了再干干净净分享给同样需要的人哦。",
        p1Title: "① 单品与整包，一键下载",
        p1Body: "单个 Skill / MCP 或整套插件包都能直接抱回家，顺手归进你的本地分类。",
        p2Title: "② 自由 Fork，安全合并更新",
        p2Body: "拉回来就是自由副本；上游发新版时温和对比合并，绝不冲掉你的小微调。",
        p3Title: "③ 干净分享，不带私人标签",
        p3Body: "上传时再选市场货架，你的本地目录和私人小签都会乖乖留在自己电脑里呢。",
        r1Title: "公共分类，私人小签",
        r1Body: "按领域排好一眼能寻到，再贴上只有你懂的习惯小签——怎么折腾都不会弄花公共分类哦。",
        r1Bar: "点一枚习惯小签，看看宝库瞬间收束",
        habitAria: "按习惯标签筛选示例",
        hAll: "全部",
        hMain: "主力",
        hWriting: "写稿必备",
        hDaily: "日常整理",
        r2Title: "插件包清单",
        r2Body: "启用项一目了然。",
        r2Bar: "本机插件包清单总览",
        r2Hint: "整理前心里有底",
        r3Title: "公开市场",
        r3Body: "单品与整包一键下载或分享。",
        chPublic: "公开市场 · 已就绪",
        chTeam: "团队内私享 · 筹备中",
        r3Bar: "市场演示 · 单品与整包皆可",
        r3Hint: "切换「淘回」与「分享」试试",
        mktAria: "切换市场下载与上传演示",
        mktTabDl: "从公开市场淘回",
        mktTabUp: "分享到公开市场",
        dlTargetLabel: "抱回来后收进哪一格：",
        dlTargetAria: "选择下载归入的本地分类",
        dlF1: "研发主力库",
        dlF2: "深度写作库",
        forkHint: "本地自由副本（Fork）· 上游更新温和合并，不冲掉你的本地微调",
        forkBtn: "演示合并上游更新",
        upSelAria: "选择要上传发布的对象",
        upPackTitle: "分享整套插件包",
        upPackSub: "打包送出整套 Skill + MCP",
        upSingleTitle: "分享单个插件",
        upSingleSub: "单独发布一项 Skill 或 MCP",
        upK1: "发布内容",
        upK2: "发包时选分类",
        upV2: "上传那一刻再挑货架分类，本地仍按你的习惯收着",
        upK3: "乖乖留在本地",
        upV3: "你的本地分类与私人小签绝不外带",
        upChPubTitle: "公开市场",
        upChPubSub: "按分类检索，一键抱走",
        upChTeamTitle: "团队内私享",
        upChTeamSub: "团队内部共享与统一分发",
        devBadge: "筹备中",
        omtAria: "One more thing：Hikoo 主应用如AI所书介绍与全系快捷入口",
        omtBadge: "ONE MORE THING",
        omtSubkicker: "Hikoo 主应用 · 如AI所书 · AS AI HAS WRITTEN",
        omtTitle: "多 AI 组队共用？直接上「如AI所书」。",
        omtBody: "一个人切包还不够过瘾的话，翻开旗舰主应用「如AI所书」吧：五项能力合进同一本书，插件包全组共享、按角色配齐，还能在身份页直接打开就地工具抽屉微调；首席秘书帮你盯进度，人在外面也能在微信或飞书里问它哦。",
        omtP1: "五项能力原生合体，一套工具库全组共享 + 身份页就地工具配置抽屉",
        omtP2: "按项目组与不同 AI 角色分别配齐 Skill / MCP 工具箱",
        omtP3: "首席秘书可以接到微信或飞书",
        omtCta: "前往 如AI所书（主应用）→",
        omtSuiteLabel: "或按需单独看看其他工具：",
        omtLinkPath: "命途 · 身份与多开 ↗",
        omtLinkGate: "万径通 · 模型网关 ↗",
        omtLinkLib: "友AI之馆 · 工作区零拷贝 ↗",
        omtLinkEcho: "AI的回响 · 外部对话秒搜 ↗",
      },
      finale: {
        ctaDownload: "前往下载页获取安装包 →",
        folio: "尾章 · 渐进式上手",
        heading: "渐进式上手，三步就好。",
        note: '完全不打乱你原来的习惯——先接管现状、再慢慢编包。想同款多开搭 <a class="app-jump" href="../path-of-ai/">命途 ↗</a>，想多 AI 组队看 <a class="app-jump" href="../as-ai-has-written/">如AI所书 ↗</a>。',
        s1Title: "装上应用，绑定一个 Harness",
        s1Body: "绑定你正在用的任意一个本地 Harness，它会自动导入里面现有的全部插件，并把当前配置保留成一个「默认身份」哦。",
        s1Flow: "绑定现有 Harness → 自动扫描导入插件 → 生成「默认身份」",
        s1Shot: "界面指引：右上角「Harness 管理」点击绑定一个现有客户端，列表自动导入其原有 Skill 与 MCP，并在左侧生成保留原配置的「默认身份」。",
        s2Title: "保留默认身份，按需慢慢折包",
        s2Body: "原有配置随时照常开工，不用推倒重配；以后按场景慢慢挑出启用项折成插件包，或去市场抱现成的就行。",
        s2Flow: "默认身份（原配置常驻） + 新建「代码审校 / 深度研报」包",
        s2Shot: "界面指引：左侧「默认身份」与新建场景插件包并列，右侧按需勾选本包启用的 Skill 与 MCP，或从「市场」一键抱回整包。",
        s3Title: "切插件包或换 AI，点启动就走",
        s3Body: "想继续用默认身份，或切到刚编好的清爽插件包、换另一家已绑定的 Harness，轻轻一点通过链接带进会话。",
        s3Flow: "选默认身份 / 场景包 → 选任意已绑定 Harness → 一键启动",
        s3Shot: "界面指引：选中「默认身份」或任意场景插件包，在启动栏挑选任意已绑定的本机 Harness，点击启动通过链接带入本次会话。",
        shotBadge: "操作流程 · STEP",
        brand: "AI之手 · Hand of AI",
        tagline: "插件装一次，各家 AI 通用；开什么对话，只带那一包。",
        cta: "快速上手提示",
        mainApp: "直接看主应用「如AI所书」→",
        back: "浏览 Hikoo 全系",
        tip: '<strong>渐进式接入，单装即用哦：</strong>无需绑其他软件，装好并绑定一个正在用的本地 Harness（如 Claude Code、Codex、OpenCode 等）就会自动导入已有插件并保留默认身份；以后想同款 AI 多开隔离，再搭 <a class="app-jump" href="../path-of-ai/">命途 ↗</a> 或 <a class="app-jump" href="../as-ai-has-written/">如AI所书 ↗</a> 就好啦。',
        close: "收起",
        copy: "© 2026 AI之手 · Hand of AI · Hikoo Series",
        top: "回到扉页",
        home: "全系书目",
      },
      scenes: {
        report: { tabShort: "深度研报包", lbTabTitle: "深度研报插件包", lbTabSub: "写作调研 · 屏蔽研发与日程工具", packName: "深度研报插件包" },
        review: { tabShort: "代码审校包", lbTabTitle: "严谨后端审校包", lbTabSub: "研发风格 A · 只守核心库规范", packName: "代码审校插件包" },
        weekly: { tabShort: "周报纪要包", lbTabTitle: "会议与周报插件包", lbTabSub: "日常办公 · 轻量高效出纪要", packName: "周报与纪要插件包" },
      },
    },
    en: {
      _title: "Hand of AI — Install Once Across AIs, Launch Only the Pack You Need",
      _description: "Standalone tool Hand of AI: organize Skills, MCP servers, and composable tool packs in one library, share via links across supported local Harnesses, tweak per-seat tools via the inline configuration drawer inside Identities, and browse the public marketplace.",
      brandAria: "Hand of AI back to top",
      brandName: "Hand of AI",
      brandSub: "AI之手",
      nav: {
        scene: "I · Tidy Packs",
        engines: "II · Link & Launch",
        market: "III · Marketplace",
        showcase: "Real Window",
        start: "Quick Start",
        cta: "Quick Start",
      },
      navAria: "Section navigation",
      cover: {
        rubric: "VOL. I · HAND OF AI · STANDALONE TOOL",
        aside: "Lightweight standalone app · Works with your local AIs",
        line1: "Install plugins once across every AI.",
        line2: "Carry only the pack this chat needs.",
        epigraph: "“Don't let clutter slow this page down—travel light with me.”",
        folio: "FRONTISPIECE · WHAT IT SOLVES",
        lead: "Native plugins pile up fast and plenty of Skills lack toggles; switch AIs and you have to register everything again—such a headache, right?",
        copy: "Just open Hand of AI instead: tuck all Skills, MCPs, and composable tool packs into one library, link them across local AIs, tweak per-seat gear via the inline tool configuration drawer inside Identities, and bring only what fits.",
        ctaPrimary: "Try Packing & Launching →",
        ctaSecondary: "See Real Window",
        a1n: "I · Tidy Packs",
        a1t: "Fold Skills, MCPs & tool packs with private tags—zero wasted tokens or style clash.",
        a2n: "II · Links & Inline Drawer",
        a2t: "Share via links across AIs and open the inline tool configuration drawer right inside Identities.",
        a3n: "III · Marketplace",
        a3t: "Grab single plugins or packs as free local Forks, or share cleanly.",
        plateAria: "Comparison between cluttered native harnesses and focused session packs",
        plateKicker: "BEFORE & AFTER · CONTRAST",
        plateMeta: "Switch a pack to see how calm the chat gets",
        beforeLabel: "Before, in Native Harnesses · Cluttered pile; toggle-less Skills stuck inside",
        beforeNote: "Unrelated domains waste tokens · Competing styles collide",
        turnSeal: "❧",
        turnText: "Carry only these 4 matched items",
        tabsAria: "Quick pack preview",
      },
      act1: {
        folio: "CHAPTER I · SESSION-SCOPED PACKS",
        num: "I",
        heading: "One library, focused packs.",
        lead: "Plenty of native Skills don't even have a toggle unless you drag folders out by hand—leave them piled up and two pesky problems sneak right in:",
        painTag: "Two hidden tolls of the native pile",
        pain1Title: "Cross-domain clutter → Wasted tokens",
        pain1Desc: "Research and meeting Skills sitting in a coding chat quietly burn context every turn.",
        pain2Title: "Same-domain clash → Mixed styles",
        pain2Desc: "Put two repos' rules in one harness and the AI blends them into neither.",
        solTag: "Hand of AI's Way",
        solLead: "Keep all Skills and MCPs in one library, folded into clean packs by task or style.",
        solBody: "Pick the pack that fits and launch—everything else rests quietly on the shelf.",
        kineticAria: "Live context overhead and style-collision comparison",
        kineticKicker: "LIVE DEMO · CONTEXT & STYLE CLASH",
        kineticCtrlAria: "Switch live comparison mode",
        kBtnMessy: "Native Pile (Crowded!)",
        kBtnPacked: "Hand of AI · One Pack",
        kMeterLabel: "Pre-turn context footprint",
        lbAria: "Task and style plugin pack lookbook",
        lbTabsAria: "Choose a plugin pack",
        meterLabel: "Carried in this round",
        tagFolio: "ORGANIZATION · PUBLIC SHELVES & PRIVATE TAGS",
      },
      act2: {
        folio: "CHAPTER II · SHARED VIA LINKS · LAUNCH WITH PACK",
        num: "II",
        heading: "Install once, linked across AIs.",
        lead: "Re-registering everything when you switch clients? We'd never make you do that—links connect your library straight to any supported local Harness (such as Claude Code, Codex, OpenCode, and more) on launch without touching global configs.",
        wbAria: "Interactive mock of configuring a plugin pack and launching a harness session",
        leftTitle: "Hand of AI · Choose Pack",
        leftNote: "One library · Linked across AIs",
        packTabsAria: "Select a plugin pack",
        listHead: "Toggle Skills & MCPs in this pack",
        resetBtn: "Select all",
        targetLabel: "Launch into",
        targetAria: "Choose target local harness",
        bridge: "Carry Along",
        pendingBtn: "Launch Updated Pack →",
        footnote: '<strong>Quick note:</strong> Solo reuses your default local harness slot (1 window per AI; different AIs run side by side). Need multiple isolated windows of the same AI? Pair <a class="app-jump" href="../path-of-ai/">Path of AI ↗</a> or open <a class="app-jump" href="../as-ai-has-written/">As AI Has Written ↗</a>.',
      },
      showcase: {
        folio: "REAL WINDOW · STANDALONE",
        heading: "Here's the real window.",
        lead: "One light standalone app with zero forced bundles. Three bookmarks on the right map straight to Chapters I–III—click the capture to zoom in.",
        zoomAria: "Zoom in on the real Hand of AI standalone window",
        imgAlt: "Real standalone window of Hand of AI",
        caption: "Real Hand of AI window · Deep Research Pack selected",
        zoomBtn: "Zoom In",
        notesAria: "Three interface callouts",
        notesLeft: "BOOKMARK GUIDE",
        notesRight: "Hover or click pins",
        c1Title: "Left · Scene plugin packs (Chapter I)",
        c1Body: "Code Audit, Weekly Notes, and Deep Research sit side by side—just pick one.",
        c2Title: "Right · Active items & private tags (Chapter I)",
        c2Body: "Every active Skill and MCP stays clear while sorting follows your own habits.",
        c3Title: "Top bar “Market” & “Harness Manager” (Chapters II & III)",
        c3Body: "Bind any supported local Harness in Harness Manager; grab or share in Market.",
        lbTitle: "Hand of AI · Full-Resolution Window",
        lbClose: "Close (ESC)",
        lbCap: "① Left: Scene packs  ·  ② Right: Active items & private tags  ·  ③ Top bar Market & Harness Manager",
      },
      interlude: {
        line1: "“Every chat deserves to travel light.”",
        line2: "Tidy packs, seamless links, open marketplace—bring only what fits this moment.",
      },
      act3: {
        folio: "CHAPTER III · PUBLIC MARKETPLACE",
        num: "III",
        heading: "Public market: grab or share.",
        lead: "Skip building from scratch—borrow a ready-made setup as an editable Fork, or share your favorite recipes cleanly with others.",
        p1Title: "① Grab single plugins or full packs",
        p1Body: "Download one Skill/MCP or a complete workflow pack straight into your favorite local shelf.",
        p2Title: "② Editable local Fork & safe merge",
        p2Body: "Tweak freely on your Mac; merge upstream updates gently without overwriting your edits.",
        p3Title: "③ Share cleanly—private tags stay home",
        p3Body: "Pick a public shelf only when uploading; your local folders and private tags never leave your Mac.",
        r1Title: "Public shelves, private tags",
        r1Body: "Browse clearly by domain while pinning personal tags only you see—never cluttering shared shelves.",
        r1Bar: "Tap a private tag to narrow your library",
        habitAria: "Filter by private habit tags",
        hAll: "All",
        hMain: "Daily Driver",
        hWriting: "Writing",
        hDaily: "Admin",
        r2Title: "Pack ledger",
        r2Body: "Clear at a glance.",
        r2Bar: "Local plugin pack ledger",
        r2Hint: "Clear before edits",
        r3Title: "Public marketplace",
        r3Body: "Download or share single plugins and packs.",
        chPublic: "Public Market · Ready",
        chTeam: "Private Team Sharing · Soon",
        r3Bar: "Market preview · Singles & full packs",
        r3Hint: "Switch Pick & Share",
        mktAria: "Switch marketplace download and upload preview",
        mktTabDl: "Pick From Market",
        mktTabUp: "Share to Market",
        dlTargetLabel: "File into my local shelf:",
        dlTargetAria: "Choose local folder for downloads",
        dlF1: "Core Dev",
        dlF2: "Deep Writing",
        forkHint: "Editable local Fork · Merge upstream updates cleanly without losing your tweaks",
        forkBtn: "Preview Upstream Merge",
        upSelAria: "Choose what to publish",
        upPackTitle: "Share Full Plugin Pack",
        upPackSub: "Send a complete Skill + MCP bundle",
        upSingleTitle: "Share Single Plugin",
        upSingleSub: "Publish one Skill or MCP",
        upK1: "Payload",
        upK2: "Shelf on publish",
        upV2: "Chosen only when publishing—your local shelves stay arranged your way",
        upK3: "Stays on your Mac",
        upV3: "Your local folders and private tags never leave your machine",
        upChPubTitle: "Public Marketplace",
        upChPubSub: "Searchable and one-click ready",
        upChTeamTitle: "Private Team Sharing",
        upChTeamSub: "Org sharing & pinned rollouts",
        devBadge: "Soon",
        omtAria: "One More Thing: flagship main app As AI Has Written spotlight and companion shortcuts",
        omtBadge: "ONE MORE THING",
        omtSubkicker: "HIKOO FLAGSHIP MAIN APP · AS AI HAS WRITTEN",
        omtTitle: "Sharing packs with a multi-AI team? Meet “As AI Has Written”.",
        omtBody: "Want more than solo pack switching? Open our flagship app As AI Has Written. All five tools share one desk, packs are shared across the team and tuned per role in the inline tool drawer inside Identities, and you can ask the chief secretary for updates from WeChat or Lark.",
        omtP1: "All five tools built in natively—shared library + inline Identity tool drawer",
        omtP2: "Equip whole project groups or individual AI roles with custom Skill/MCP packs",
        omtP3: "A chief secretary you can reach from WeChat or Lark",
        omtCta: "Open As AI Has Written →",
        omtSuiteLabel: "Or explore sibling standalone tools:",
        omtLinkPath: "Path of AI · Multi-Open ↗",
        omtLinkGate: "Gate of AI · Model Gateway ↗",
        omtLinkLib: "Library of AI · Zero-Copy Workspaces ↗",
        omtLinkEcho: "Echoes of AI · External Chat Search ↗",
      },
      finale: {
        ctaDownload: "Download Installer →",
        folio: "EPILOGUE · PROGRESSIVE ONBOARDING",
        heading: "Progressive setup, three steps.",
        note: 'Zero disruption to how you work today—import first, tidy at your own pace. Pair <a class="app-jump" href="../path-of-ai/">Path of AI ↗</a> for multi-open, or open <a class="app-jump" href="../as-ai-has-written/">As AI Has Written ↗</a>.',
        s1Title: "Install & bind one Harness",
        s1Body: "Bind whichever local Harness you already use—Hand of AI imports all its existing plugins automatically and keeps your current setup as a Default Identity.",
        s1Flow: "Bind existing Harness → Auto-import plugins → Default Identity",
        s1Shot: "Workflow guide: bind an existing Harness in Harness Manager; existing Skills & MCPs import automatically while your current setup appears as the Default Identity.",
        s2Title: "Keep your default, pack & tweak inline",
        s2Body: "Keep working with your Default Identity right away; fold clean Skill/MCP tool packs or slide open the inline tool configuration drawer directly inside Identities whenever you need a quick adjustment.",
        s2Flow: "Default Identity + Task Packs + Inline Identity Tool Drawer",
        s2Shot: "Workflow guide: Default Identity sits alongside new task packs on the left; toggle Skills & MCPs per pack or directly from the inline drawer in Identities.",
        s3Title: "Pick a pack or Harness & launch",
        s3Body: "Stay on your Default Identity, switch to a clean pack, or launch any other bound Harness—carried straight in via links.",
        s3Flow: "Default / Task Pack → Any bound Harness → One-click Launch",
        s3Shot: "Workflow guide: select either Default Identity or a focused pack, choose any bound local Harness in the launch bar, and click Launch to carry it in via links.",
        shotBadge: "Workflow · STEP",
        brand: "Hand of AI · AI之手",
        tagline: "Skills, MCPs, composable tool packs & inline Identity tool drawer—carry only what fits.",
        cta: "Quick Start Notes",
        mainApp: "Open Main App “As AI Has Written” →",
        back: "Browse Hikoo Suite",
        tip: '<strong>Progressive & standalone:</strong> Zero extra bundle required—bind any existing local Harness (like Claude Code, Codex, OpenCode, etc.) to auto-import plugins and preserve your Default Identity. Need isolated multi-open windows later? Pair <a class="app-jump" href="../path-of-ai/">Path of AI ↗</a> or <a class="app-jump" href="../as-ai-has-written/">As AI Has Written ↗</a>.',
        close: "Close",
        copy: "© 2026 Hand of AI · Hikoo Series",
        top: "Back to Top",
        home: "Series Catalog",
      },
      scenes: {
        report: { tabShort: "Deep Research", lbTabTitle: "Deep Research Pack", lbTabSub: "Writing & research · Coding tools kept out", packName: "Deep Research Pack" },
        review: { tabShort: "Code Audit", lbTabTitle: "Strict Backend Audit", lbTabSub: "Engineering Style A · Core repo rules only", packName: "Code Audit Pack" },
        weekly: { tabShort: "Weekly Notes", lbTabTitle: "Meetings & Weekly Pack", lbTabSub: "Daily ops · Fast, clean minutes", packName: "Weekly Notes Pack" },
      },
    },
  };

if (typeof document !== "undefined") {
const DATA = {
    zh: {
      scattered: [
        ["资料检索", "report"], ["旧版代码规范", ""], ["纪要提炼", "weekly"], ["前端组件风格", ""],
        ["日程同步", "weekly"], ["核心编码规范", "review"], ["长文排版", "report"], ["邮件草拟", ""],
        ["事实核验", "report"], ["单测习惯", "review"], ["表格整理", ""], ["变更评审", "review"],
        ["本地笔记", "report"], ["文档归档", "weekly"], ["待办拆解", "weekly"], ["仓库读取", "review"],
        ["翻译校对", ""], ["图表绘制", ""],
      ],
      scenes: {
        report: {
          folio: "插件包 01 · 写作与调研",
          title: "深度研报插件包",
          desc: "做调研写长文时，代码规范与会议日程插件全部留在库里不进上下文，AI 不多读一页无关内容，专注查证与成稿。",
          ratio: "4 项对应插件 · 其余不进入上下文",
          barWidth: "16%",
          coverSummary: "其余插件留在库里不进上下文 · 只把这 4 项带入本次会话",
          packName: "深度研报插件包",
          items: [
            ["资料检索", "快速翻找权威来源与历史脉络", "翻找权威出处与背景"],
            ["事实核验", "逐条比对引文、时间与数据出处", "逐条比对引文与数据"],
            ["长文排版", "按既定骨架与语感完成润色定稿", "按固定语感成稿润色"],
            ["本地笔记", "直接调取平时积累的研究底稿", "串联平时攒下的底稿"],
          ],
          mockItems: [
            { id: "verify", name: "事实核验与口径对照", desc: "逐条核对引文与数据出处 · 链接共用", kind: "skill" },
            { id: "polish", name: "长文结构与语气定稿", desc: "按既定骨架完成润色定稿 · 链接共用", kind: "skill" },
            { id: "research", name: "资料检索", desc: "检索权威资料与历史背景 · 链接共用", kind: "mcp" },
            { id: "notes", name: "本地笔记库", desc: "直接串联平时攒下的底稿 · 链接共用", kind: "mcp" },
          ],
        },
        review: {
          folio: "插件包 02 · 研发风格 A（核心库）",
          title: "严谨后端审校包",
          desc: "审核心库变更时，不仅屏蔽写作与日程类跨领域工具，也把前端敏捷原型的编码规范挡在外面，防止 AI 混用两套开发风格。",
          ratio: "4 项研发规范 · 不混入其他项目风格",
          barWidth: "16%",
          coverSummary: "其他领域与另一套开发风格留在库里 · 本次仅带入核心审校 4 项",
          packName: "代码审校插件包",
          items: [
            ["仓库读取", "直读目录结构、提交记录与上下文", "直读目录与提交记录"],
            ["核心编码规范", "只守核心后端命名与边界红线，不混前端风格", "只守当前项目编码风格"],
            ["变更评审", "先盯逻辑漏洞、回归风险与边角用例", "先查漏洞与回归风险"],
            ["单测习惯", "顺手补齐关键路径的自动化验证", "补齐关键路径验证"],
          ],
          mockItems: [
            { id: "style", name: "核心后端编码规范", desc: "只守核心库命名与边界红线 · 链接共用", kind: "skill" },
            { id: "audit", name: "变更评审清单", desc: "先盯逻辑漏洞与回归风险 · 链接共用", kind: "skill" },
            { id: "repo", name: "仓库读取", desc: "直读目录结构与提交历史 · 链接共用", kind: "mcp" },
            { id: "tests", name: "单测执行器", desc: "顺手跑通关键路径验证 · 链接共用", kind: "mcp" },
          ],
        },
        weekly: {
          folio: "插件包 03 · 会议与日常",
          title: "会议与周报插件包",
          desc: "散会后快速整理纪要和待办，不必让庞大的研发与调研插件占满上下文，响应快、开销省、格式稳。",
          ratio: "4 项轻量办公 · 省上下文快速出稿",
          barWidth: "16%",
          coverSummary: "研发与调研插件全部留在库里 · 只带会议整理所需的 4 项启动",
          packName: "周报与纪要插件包",
          items: [
            ["纪要提炼", "从冗长发言里拎出结论与分歧点", "拎出结论与分歧点"],
            ["待办拆解", "明确每一项负责人与截止时间", "写清负责人与时间"],
            ["日程衔接", "顺手对齐下周关键评审与节点", "对齐下周关键节点"],
            ["文档归档", "按固定格式归位，复盘随时可查", "按固定格式整理归档"],
          ],
          mockItems: [
            { id: "minutes", name: "纪要提炼", desc: "从长讨论里拎出结论与分歧点 · 链接共用", kind: "skill" },
            { id: "todos", name: "待办拆解", desc: "写清每项任务与截止时间 · 链接共用", kind: "skill" },
            { id: "calendar", name: "日程连接", desc: "对齐下周评审与关键节点 · 链接共用", kind: "mcp" },
            { id: "archive", name: "文档归档", desc: "按固定版式整理进归档目录 · 链接共用", kind: "mcp" },
          ],
        },
      },
      clients: {
        claude: { name: "Claude Code", skillTag: "链接共用 · 本会话生效", mcpTag: "按需挂载 · 本会话就绪" },
        codex: { name: "Codex", skillTag: "链接共用 · 随本次启动生效", mcpTag: "按需挂载 · 本会话就绪" },
        opencode: { name: "OpenCode", skillTag: "链接共用 · 本会话生效", mcpTag: "按需挂载 · 本会话就绪" },
      },
      launchText: {
        statusSelected: (n) => `这一包已勾选 ${n} 项（绝不乱改客户端全局设置哦）`,
        statusEmpty: "当前还没勾选任何项（启动后这一轮会轻装空手出发）",
        btnFresh: (c) => `带上这包出发 · ${c} →`,
        btnPending: (n, c) => `带上最新 ${n} 项出发 · ${c} →`,
        sessionWin: (c) => `${c} · 这一轮会话`,
        sessionPack: (p) => `携带：${p}`,
        sessionTitle: (c) => `${c} 会话已轻装就位`,
        sessionSub: (p) => `这一轮只带入了「${p}」的启用项，全局配置安然无恙`,
        sessionTotal: (n) => `已带入 ${n} 项`,
        skillsHeading: "本次带入的技能 · Skills",
        mcpHeading: "本次牵入的外部工具 · MCP",
        count: (n) => `${n} 项`,
        emptySkill: "这一轮没有带入 Skill（可以在左边轻轻勾上再出发哦）",
        emptyMcp: "这一轮没有挂载 MCP（可以在左边轻轻勾上再出发哦）",
        foot: (c) => `通过链接直接复用本机原版插件，不用在 ${c} 里再重复安装一遍啦`,
        pendingText: (p, c) => `左边已经换好配置啦（待出发：「${p}」→ ${c}），下方还是上一轮的会话哦。`,
        bridgeReady: "轻点带入",
        bridgeLaunching: "链接牵引中",
      },
      habits: [
        { tags: "main writing", name: "长文结构与语气定稿", domain: "领域 · 写作", mine: "我的签：主力 · 写稿必备" },
        { tags: "main", name: "变更评审与边界核查", domain: "领域 · 研发", mine: "我的签：主力" },
        { tags: "writing daily", name: "事实核验与口径对照", domain: "领域 · 调研", mine: "我的签：写稿必备 · 日常整理" },
        { tags: "daily", name: "会议纪要转待办清单", domain: "领域 · 秘书", mine: "我的签：日常整理" },
      ],
      habitCount: {
        all: (n) => `全部 ${n} 项常用能力`,
        main: (n) => `标有「主力」· ${n} 项命中`,
        writing: (n) => `标有「写稿必备」· ${n} 项命中`,
        daily: (n) => `标有「日常整理」· ${n} 项命中`,
      },
      usage: [
        { kit: "深度研报插件包", who: "事实核验 · 长文定稿 · 资料检索 · 本地笔记库", state: "4 项启用" },
        { kit: "代码审校插件包", who: "仓库读取 · 核心编码规范 · 变更评审 · 单测执行", state: "4 项启用" },
        { kit: "周报与纪要插件包", who: "纪要提炼 · 待办拆解 · 日程连接 · 文档归档", state: "4 项启用" },
      ],
      marketDownloads: [
        {
          id: "pack-report",
          typeClass: "market-type--pack",
          typeLabel: "整套插件包",
          name: "深度研报全套插件包",
          desc: "含 2 项 Skill + 2 项 MCP · 资料检索、事实核验、长文定稿与本地笔记整包配齐",
          btn: "一键整包下载",
          done: "已加入本机插件包 ✓",
        },
        {
          id: "skill-audit",
          typeClass: "market-type--skill",
          typeLabel: "单个 Skill",
          name: "代码变更评审与边界核查",
          desc: "单独下载一项审校规范，按需装进你已有的研发插件包",
          btn: "下载单插件",
          done: "已下载到本地库 ✓",
        },
        {
          id: "mcp-notes",
          typeClass: "market-type--mcp",
          typeLabel: "单个 MCP",
          name: "本地文档与笔记库连接",
          desc: "单独下载一项外部工具，装完即可被本机各类已绑定 Harness 链接共用",
          btn: "下载单插件",
          done: "已下载到本地库 ✓",
        },
      ],
      uploadWhat: {
        pack: "深度研报插件包（2 项 Skill + 2 项 MCP · 含搭配结构）",
        single: "事实核验与口径对照（单个 Skill · 可被他人直接编入任意插件包）",
      },
      publishBtn: "模拟上传到公开市场",
      publishDone: "已发布到公开市场 ✓",
      kinetic: {
        chips: [
          { label: "核心后端规范", role: "core" },
          { label: "变更评审清单", role: "core" },
          { label: "仓库读取 MCP", role: "core" },
          { label: "单测执行器", role: "core" },
          { label: "敏捷前端组件规范（冲突）", role: "clash" },
          { label: "旧版遗留命名规则（冲突）", role: "clash" },
          { label: "深度研报排版", role: "bloat" },
          { label: "网页资料检索", role: "bloat" },
          { label: "会议纪要提炼", role: "bloat" },
          { label: "日程同步 MCP", role: "bloat" },
          { label: "邮件草拟润色", role: "bloat" },
          { label: "表格清洗工具", role: "bloat" },
        ],
        messy: {
          pct: 78,
          status: "上下文好挤呀 · 检测到 2 项开发风格正在打架",
          caption: "原版目录把 12 项一股脑全塞进了对话：无关领域每轮都在平白多读，「敏捷前端」和「核心后端」两套规范还悄悄撞了车。",
        },
        packed: {
          pct: 16,
          status: "零跨领域白读 · 零开发风格串味",
          caption: "换成「严谨后端审校包」后：8 项无关和冲突插件都乖乖退回库里歇着啦，这一轮只轻装带上这 4 项核心能力。",
        },
      },
      dlFolders: { dev: "研发主力库", writing: "深度写作库" },
      dlDoneIn: (folder) => `已归入「${folder}」✓`,
      forkMerge: {
        btnReady: "演示合并上游更新",
        btnDone: "已合并上游 v1.2（点击重置）",
        result: "上游发布 v1.2（新增 2 条边界核查提示）→ 已无冲突合并入你的本地副本，同时完整保留你本地微调的 3 条输出语气偏好与自建分类标签。",
      },
    },
    en: {
      scattered: [
        ["Web Research", "report"], ["Legacy Code Style", ""], ["Minutes Distiller", "weekly"], ["Frontend Prototype Rules", ""],
        ["Calendar Sync", "weekly"], ["Core Style Guide", "review"], ["Long-Form Edit", "report"], ["Email Draft", ""],
        ["Fact Check", "report"], ["Test Runner", "review"], ["Sheet Clean", ""], ["Change Review", "review"],
        ["Local Notes", "report"], ["Doc Archiver", "weekly"], ["Action Tracker", "weekly"], ["Repo Reader", "review"],
        ["Translation", ""], ["Chart Helper", ""],
      ],
      scenes: {
        report: {
          folio: "PACK 01 · WRITING & RESEARCH",
          title: "Deep Research Pack",
          desc: "When researching and drafting long-form analysis, coding rules and calendar tools stay out of context—zero wasted reads, pure focus on sources and clarity.",
          ratio: "4 matched items · Everything else stays out",
          barWidth: "16%",
          coverSummary: "All unrelated plugins stay in your library · Only these 4 enter this session",
          packName: "Deep Research Pack",
          items: [
            ["Web Research", "Locate primary sources and historical context fast", "Primary sources & background"],
            ["Fact Check", "Verify citations, dates, and numbers line by line", "Check citations & figures"],
            ["Long-Form Edit", "Polish structure and tone to your house voice", "Polish structure & tone"],
            ["Local Notes", "Pull in prior drafts and clippings on demand", "Connect saved research notes"],
          ],
          mockItems: [
            { id: "verify", name: "Fact Check & Source Audit", desc: "Verify citations and figures line by line · Shared via link", kind: "skill" },
            { id: "polish", name: "Long-Form Structure & Voice", desc: "Polish outline and tone cleanly · Shared via link", kind: "skill" },
            { id: "research", name: "Web Research Index", desc: "Search primary sources and background · Shared via link", kind: "mcp" },
            { id: "notes", name: "Local Notes Library", desc: "Read your saved research notes · Shared via link", kind: "mcp" },
          ],
        },
        review: {
          folio: "PACK 02 · ENGINEERING STYLE A (CORE)",
          title: "Strict Backend Audit",
          desc: "Not only are writing and meeting tools excluded—rapid frontend prototype habits stay out too, so the AI never mixes two incompatible coding styles.",
          ratio: "4 core repo items · Zero cross-style bleed",
          barWidth: "16%",
          coverSummary: "Other domains & competing code styles stay out · Only these 4 enter",
          packName: "Code Audit Pack",
          items: [
            ["Repo Reader", "Inspect directory layout, commits, and diffs directly", "Read repo & commit history"],
            ["Core Style Guide", "Enforce core backend conventions without frontend bleed", "Guard core repo style"],
            ["Change Review", "Catch logic bugs, regressions, and edge cases first", "Flag bugs & regressions"],
            ["Test Runner", "Verify critical paths with targeted unit tests", "Run targeted verification"],
          ],
          mockItems: [
            { id: "style", name: "Core Backend Style Guide", desc: "Enforce core architecture & naming · Shared via link", kind: "skill" },
            { id: "audit", name: "Change Review Checklist", desc: "Flag regressions and edge cases first · Shared via link", kind: "skill" },
            { id: "repo", name: "Repository Reader", desc: "Inspect layout and commit history · Shared via link", kind: "mcp" },
            { id: "tests", name: "Unit Test Runner", desc: "Run key verification suites · Shared via link", kind: "mcp" },
          ],
        },
        weekly: {
          folio: "PACK 03 · MEETINGS & DAILY OPS",
          title: "Meetings & Weekly Pack",
          desc: "Turn long meetings into crisp decisions and owners without dragging heavy engineering or research plugins into the prompt.",
          ratio: "4 lightweight ops items · Fast & lean",
          barWidth: "16%",
          coverSummary: "Heavy coding & research plugins stay out · Only 4 meeting tools launch",
          packName: "Weekly Notes Pack",
          items: [
            ["Minutes Distiller", "Extract decisions and open questions from long notes", "Extract decisions & splits"],
            ["Action Tracker", "Assign clear owners and deadlines per action", "Assign owners & dates"],
            ["Calendar Sync", "Align upcoming reviews and weekly milestones", "Align next week's reviews"],
            ["Doc Archiver", "File clean recaps in a consistent structure", "File structured recaps"],
          ],
          mockItems: [
            { id: "minutes", name: "Minutes Distiller", desc: "Pull clear decisions from raw transcripts · Shared via link", kind: "skill" },
            { id: "todos", name: "Action Item Splitter", desc: "List owners and deadlines cleanly · Shared via link", kind: "skill" },
            { id: "calendar", name: "Calendar Bridge", desc: "Align upcoming milestones · Shared via link", kind: "mcp" },
            { id: "archive", name: "Document Archiver", desc: "Store structured weekly summaries · Shared via link", kind: "mcp" },
          ],
        },
      },
      clients: {
        claude: { name: "Claude Code", skillTag: "Linked · Active in session", mcpTag: "Attached · Ready" },
        codex: { name: "Codex", skillTag: "Linked · Active on launch", mcpTag: "Attached · Ready" },
        opencode: { name: "OpenCode", skillTag: "Linked · Active in session", mcpTag: "Attached · Ready" },
      },
      launchText: {
        statusSelected: (n) => `${n} items tucked into this pack (global client settings stay untouched)`,
        statusEmpty: "0 items checked (this session will start completely light)",
        btnFresh: (c) => `Launch ${c} with This Pack →`,
        btnPending: (n, c) => `Launch ${c} with ${n} Updated Items →`,
        sessionWin: (c) => `${c} · Active Chapter`,
        sessionPack: (p) => `Carrying: ${p}`,
        sessionTitle: (c) => `${c} Session Ready`,
        sessionSub: (p) => `Loaded only the chosen items from “${p}” — global config untouched`,
        sessionTotal: (n) => `${n} carried`,
        skillsHeading: "Skills Riding Along",
        mcpHeading: "MCP Tools Connected",
        count: (n) => `${n} items`,
        emptySkill: "No Skills carried in this launch (check any on the left and launch)",
        emptyMcp: "No MCP tools attached (check any on the left and launch)",
        foot: (c) => `Reuses local plugins via links—never re-install or re-register inside ${c}`,
        pendingText: (p, c) => `You updated the pack or target (“${p}” → ${c})—below is still your previous launch.`,
        bridgeReady: "Carry Along",
        bridgeLaunching: "Linking Pack",
      },
      habits: [
        { tags: "main writing", name: "Long-Form Structure & Voice", domain: "Domain · Writing", mine: "Mine: Daily Driver · Writing" },
        { tags: "main", name: "Change Review & Boundary Check", domain: "Domain · Engineering", mine: "Mine: Daily Driver" },
        { tags: "writing daily", name: "Fact Check & Source Audit", domain: "Domain · Research", mine: "Mine: Writing · Admin" },
        { tags: "daily", name: "Meeting Minutes to Action List", domain: "Domain · Ops", mine: "Mine: Admin" },
      ],
      habitCount: {
        all: (n) => `All ${n} frequent items`,
        main: (n) => `Tagged “Daily Driver” · ${n} matched`,
        writing: (n) => `Tagged “Writing” · ${n} matched`,
        daily: (n) => `Tagged “Admin” · ${n} matched`,
      },
      usage: [
        { kit: "Deep Research Pack", who: "Fact Check · Long-Form Edit · Web Research · Local Notes", state: "4 enabled" },
        { kit: "Code Audit Pack", who: "Repo Reader · Core Style · Change Review · Test Runner", state: "4 enabled" },
        { kit: "Weekly Notes Pack", who: "Minutes Distiller · Action Tracker · Calendar · Archiver", state: "4 enabled" },
      ],
      marketDownloads: [
        {
          id: "pack-report",
          typeClass: "market-type--pack",
          typeLabel: "Full Pack",
          name: "Deep Research Complete Pack",
          desc: "2 Skills + 2 MCPs bundled together — research, fact checking, editing, and local notes ready in one click",
          btn: "Download Pack",
          done: "Added to Local Packs ✓",
        },
        {
          id: "skill-audit",
          typeClass: "market-type--skill",
          typeLabel: "Single Skill",
          name: "Code Change & Boundary Review",
          desc: "Grab one focused review Skill and drop it straight into your existing engineering pack",
          btn: "Download Plugin",
          done: "Saved to Library ✓",
        },
        {
          id: "mcp-notes",
          typeClass: "market-type--mcp",
          typeLabel: "Single MCP",
          name: "Local Docs & Notes Connector",
          desc: "Install once and share immediately across any bound local Harness via links",
          btn: "Download Plugin",
          done: "Saved to Library ✓",
        },
      ],
      uploadWhat: {
        pack: "Deep Research Pack (2 Skills + 2 MCPs · complete bundle structure)",
        single: "Fact Check & Source Audit (Single Skill · ready for anyone to drop into a pack)",
      },
      publishBtn: "Simulate Public Upload",
      publishDone: "Published to Public Market ✓",
      kinetic: {
        chips: [
          { label: "Core Backend Rules", role: "core" },
          { label: "Change Review List", role: "core" },
          { label: "Repo Reader MCP", role: "core" },
          { label: "Unit Test Runner", role: "core" },
          { label: "Agile Frontend Style (Clash)", role: "clash" },
          { label: "Legacy Naming Guide (Clash)", role: "clash" },
          { label: "Long-Form Research", role: "bloat" },
          { label: "Web Search MCP", role: "bloat" },
          { label: "Meeting Minutes", role: "bloat" },
          { label: "Calendar Sync MCP", role: "bloat" },
          { label: "Email Drafting", role: "bloat" },
          { label: "Spreadsheet Clean", role: "bloat" },
        ],
        messy: {
          pct: 78,
          status: "So crowded · 2 coding style conflicts active",
          caption: "All 12 native items squeeze into every turn: unrelated domains burn tokens while competing coding styles bump into each other.",
        },
        packed: {
          pct: 16,
          status: "Zero cross-domain waste · Zero style bleed",
          caption: "With Strict Backend Audit Pack: 8 unrelated or clashing plugins rest quietly in your library while only 4 matched pieces enter.",
        },
      },
      dlFolders: { dev: "Core Dev", writing: "Deep Writing" },
      dlDoneIn: (folder) => `Filed in “${folder}” ✓`,
      forkMerge: {
        btnReady: "Simulate Upstream Merge",
        btnDone: "Merged Upstream v1.2 (Reset)",
        result: "Upstream v1.2 arrived (+2 edge-case review checks) → cleanly merged into your local Fork while preserving all 3 of your local tone tweaks and personal folder tags.",
      },
    },
  };

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  let coverScene = "report";
  let lbScene = "report";

  // Left-side Draft config (user edits freely without mutating running session)
  let draftScene = "report";
  let draftTarget = "claude";
  const checkedState = {
    report: new Set(["verify", "polish", "research", "notes"]),
    review: new Set(["style", "audit", "repo", "tests"]),
    weekly: new Set(["minutes", "todos", "calendar", "archive"]),
  };

  // Right-side Launched session snapshot (ONLY updates when user clicks Launch!)
  let launched = {
    scene: "report",
    target: "claude",
    ids: new Set(["verify", "polish", "research", "notes"]),
  };

  let activeHabit = "all";
  let activeMarketMode = "download";
  let activeUploadKind = "pack";
  let activeDlFolder = "dev";
  const downloadedFolders = new Map();
  let forkMerged = false;
  let publishedOnce = false;
  let pulseTimer = null;

  // Cover auto-cycle state
  const coverOrder = ["report", "review", "weekly"];
  let coverTimer = null;
  let coverPaused = false;

  // Act I Kinetic context-budget visualizer state
  let kineticMode = "messy";
  let prevKineticPct = 78;
  let kineticUserTouched = false;
  let kineticAutoPlayed = false;

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function langData() {
    return DATA[getCurrentLang() === "en" ? "en" : "zh"];
  }

  function isPendingLaunch() {
    if (draftScene !== launched.scene || draftTarget !== launched.target) return true;
    const cur = checkedState[draftScene];
    if (cur.size !== launched.ids.size) return true;
    for (const id of cur) if (!launched.ids.has(id)) return true;
    return false;
  }

  /* ------------------------------------------------------------------------
     1. Cover Plate (with Focus-Contrast Clutter Cloud & Sliding Ink Bar)
     ------------------------------------------------------------------------ */
  function renderCover(animate = false) {
    const d = langData();
    const scatteredEl = document.getElementById("cover-scattered");
    if (scatteredEl) {
      scatteredEl.classList.add("has-focus");
      if (scatteredEl.children.length !== d.scattered.length || scatteredEl.dataset.lang !== (getCurrentLang() || "zh")) {
        scatteredEl.dataset.lang = getCurrentLang() || "zh";
        scatteredEl.innerHTML = d.scattered
          .map(([label, sceneKey]) => `<span data-scene="${sceneKey}">${label}</span>`)
          .join("");
      }
      Array.from(scatteredEl.children).forEach((el) => {
        el.classList.toggle("is-kept", el.dataset.scene === coverScene);
      });
    }
    const scene = d.scenes[coverScene];
    document.querySelectorAll("[data-cover-scene]").forEach((btn) => {
      const active = btn.dataset.coverScene === coverScene;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    const list = document.getElementById("cover-kit-list");
    if (list && scene) {
      list.innerHTML = scene.items
        .map(([name, , shortDesc]) => `<li><strong>${name}</strong><span>${shortDesc}</span></li>`)
        .join("");
    }
    const summary = document.getElementById("cover-kit-summary");
    if (summary && scene) {
      summary.textContent = scene.coverSummary;
      if (animate) HikooMotion.blurSwap(summary);
    }
    HikooMotion.syncSlider(document.querySelector(".cover-scene-tabs"));
  }

  function restartCoverAutoBar() {
    const fill = document.getElementById("cover-auto-fill");
    if (!fill) return;
    fill.classList.remove("is-running");
    if (coverPaused || prefersReducedMotion()) return;
    void fill.offsetWidth;
    fill.classList.add("is-running");
  }

  function startCoverCycle() {
    window.clearInterval(coverTimer);
    if (prefersReducedMotion()) return;
    restartCoverAutoBar();
    coverTimer = window.setInterval(() => {
      if (coverPaused) return;
      const idx = coverOrder.indexOf(coverScene);
      coverScene = coverOrder[(idx + 1) % coverOrder.length];
      renderCover(true);
      restartCoverAutoBar();
    }, 4600);
  }

  /* ------------------------------------------------------------------------
     1.5 Act I Kinetic Context-Budget & Style-Collision Live Visualizer
     ------------------------------------------------------------------------ */
  function renderKinetic(animate = false) {
    const d = langData().kinetic;
    if (!d) return;
    const isPacked = kineticMode === "packed";
    const info = isPacked ? d.packed : d.messy;

    document.querySelectorAll("[data-kinetic-mode]").forEach((btn) => {
      const active = btn.dataset.kineticMode === kineticMode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const chipsEl = document.getElementById("kinetic-chips");
    if (chipsEl) {
      const lang = getCurrentLang() || "zh";
      if (chipsEl.children.length !== d.chips.length || chipsEl.dataset.lang !== lang) {
        chipsEl.dataset.lang = lang;
        chipsEl.innerHTML = d.chips
          .map((c) => `<span class="k-chip" data-role="${c.role}"><i></i>${c.label}</span>`)
          .join("");
      }
      Array.from(chipsEl.children).forEach((el) => {
        const role = el.dataset.role;
        el.classList.remove("is-clash", "is-bloat", "is-shelved", "is-selected");
        if (isPacked) {
          el.classList.add(role === "core" ? "is-selected" : "is-shelved");
        } else if (role === "clash") {
          el.classList.add("is-clash");
        } else if (role === "bloat") {
          el.classList.add("is-bloat");
        }
      });
    }

    const capEl = document.getElementById("kinetic-caption");
    if (capEl) {
      capEl.textContent = info.caption;
      if (animate) HikooMotion.blurSwap(capEl);
    }

    const valEl = document.getElementById("k-meter-val");
    if (valEl) {
      valEl.classList.toggle("is-calm", isPacked);
      if (animate && HikooMotion.animateNumber) {
        HikooMotion.animateNumber(valEl, prevKineticPct, info.pct, (n) => `${n}%`, 540);
      } else {
        valEl.textContent = `${info.pct}%`;
      }
    }
    prevKineticPct = info.pct;

    const fillEl = document.getElementById("k-meter-fill");
    if (fillEl) {
      fillEl.style.width = `${info.pct}%`;
      fillEl.classList.toggle("is-calm", isPacked);
    }

    const pillEl = document.getElementById("k-status-pill");
    if (pillEl) {
      pillEl.textContent = info.status;
      pillEl.classList.toggle("is-calm", isPacked);
      if (animate) HikooMotion.blurSwap(pillEl);
    }
  }

  function initKineticObserver() {
    const stage = document.getElementById("kinetic-stage");
    if (!stage || prefersReducedMotion() || typeof window.IntersectionObserver !== "function") return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !kineticAutoPlayed && !kineticUserTouched) {
            kineticAutoPlayed = true;
            io.disconnect();
            window.setTimeout(() => {
              if (!kineticUserTouched) {
                kineticMode = "packed";
                renderKinetic(true);
              }
            }, 1150);
          }
        });
      },
      { threshold: 0.45 }
    );
    io.observe(stage);
  }

  /* ------------------------------------------------------------------------
     2. Act I Lookbook (Sliding Ink Bar + Blur-Fade Swap)
     ------------------------------------------------------------------------ */
  function renderLookbook(animate = false) {
    const d = langData();
    const scene = d.scenes[lbScene];
    if (!scene) return;
    document.querySelectorAll("[data-lookbook]").forEach((btn) => {
      const active = btn.dataset.lookbook === lbScene;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    set("lb-folio", scene.folio);
    set("lb-title", scene.title);
    set("lb-desc", scene.desc);
    set("lb-ratio", scene.ratio);
    const bar = document.getElementById("lb-bar");
    if (bar) bar.style.width = scene.barWidth;
    const list = document.getElementById("lb-items");
    if (list) {
      list.innerHTML = scene.items
        .map(
          ([name, role], idx) =>
            `<li><span class="kit-idx">0${idx + 1}</span><div class="kit-name">${name}</div><div class="kit-role">${role}</div></li>`
        )
        .join("");
    }
    if (animate) {
      HikooMotion.blurSwap(document.querySelector(".lookbook-verso"));
    }
    HikooMotion.syncSlider(document.querySelector(".lookbook-tabs"));
  }

  /* ------------------------------------------------------------------------
     3. Act II Dual-Window Configure Pack -> Click Launch -> Animated SVG Link Conduit
     ------------------------------------------------------------------------ */
  let launchFlashTimer = null;
  let prevTotalCount = 4;

  function pulseBridge() {
    const bridge = document.getElementById("sync-bridge");
    const label = document.getElementById("sync-bridge-label");
    const lt = langData().launchText;
    if (!bridge) return;
    bridge.classList.remove("is-pulsing");
    void bridge.offsetWidth;
    bridge.classList.add("is-pulsing");
    if (label) label.textContent = lt.bridgeLaunching;
    window.clearTimeout(pulseTimer);
    pulseTimer = window.setTimeout(() => {
      bridge.classList.remove("is-pulsing");
      if (label) label.textContent = langData().launchText.bridgeReady;
    }, 780);
  }

  function renderMockLeft(animateSwap = false) {
    const d = langData();
    const items = d.scenes[draftScene].mockItems;
    const activeSet = checkedState[draftScene];
    const targetName = d.clients[draftTarget].name;
    const pending = isPendingLaunch();

    document.querySelectorAll("[data-mock-scene]").forEach((btn) => {
      const active = btn.dataset.mockScene === draftScene;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    document.querySelectorAll("[data-launch-target]").forEach((btn) => {
      const active = btn.dataset.launchTarget === draftTarget;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const toggleList = document.getElementById("mock-toggle-list");
    if (toggleList) {
      toggleList.innerHTML = items
        .map((item) => {
          const isChecked = activeSet.has(item.id);
          const kindLabel = item.kind === "skill" ? "Skill" : "MCP";
          const kindClass = item.kind === "skill" ? "mock-kind--skill" : "mock-kind--mcp";
          return `<li>
            <button type="button" class="mock-toggle-row ${isChecked ? "is-checked" : ""}" role="switch" aria-checked="${isChecked}" data-item-id="${item.id}">
              <span class="mock-checkbox" aria-hidden="true"></span>
              <span class="mock-item-main">
                <strong>${item.name}</strong>
                <span>${item.desc}</span>
              </span>
              <span class="mock-kind ${kindClass}">${kindLabel}</span>
            </button>
          </li>`;
        })
        .join("");
      if (animateSwap) HikooMotion.blurSwap(toggleList);
    }

    const status = document.getElementById("mock-hand-status");
    if (status) {
      status.textContent = activeSet.size > 0
        ? d.launchText.statusSelected(activeSet.size)
        : d.launchText.statusEmpty;
    }

    const resetBtn = document.getElementById("mock-reset-btn");
    if (resetBtn) resetBtn.hidden = activeSet.size === items.length;

    const launchBtn = document.getElementById("mock-launch-btn");
    if (launchBtn) {
      launchBtn.classList.toggle("is-pending", pending);
      launchBtn.textContent = pending
        ? d.launchText.btnPending(activeSet.size, targetName)
        : d.launchText.btnFresh(targetName);
    }

    const pendingBanner = document.getElementById("mock-pending-banner");
    const pendingText = document.getElementById("mock-pending-text");
    if (pendingBanner) pendingBanner.hidden = !pending;
    if (pendingText && pending) {
      pendingText.textContent = d.launchText.pendingText(d.scenes[draftScene].packName, targetName);
    }

    HikooMotion.syncSlider(document.querySelector(".mock-scene-bar"));
    HikooMotion.syncSlider(document.querySelector(".mock-target-tabs"));
  }

  function renderMockRight(fromLaunch = false) {
    const d = langData();
    const lt = d.launchText;
    const scene = d.scenes[launched.scene];
    const client = d.clients[launched.target];

    const win = document.getElementById("mock-client-window");
    if (win) {
      win.dataset.clientStyle = launched.target;
      if (fromLaunch) {
        win.classList.remove("is-just-launched");
        void win.offsetWidth;
        win.classList.add("is-just-launched");
        window.clearTimeout(launchFlashTimer);
        launchFlashTimer = window.setTimeout(() => win.classList.remove("is-just-launched"), 650);
      }
    }

    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    const activeSkills = scene.mockItems.filter((i) => i.kind === "skill" && launched.ids.has(i.id));
    const activeMcps = scene.mockItems.filter((i) => i.kind === "mcp" && launched.ids.has(i.id));
    const total = activeSkills.length + activeMcps.length;

    set("mock-session-winname", lt.sessionWin(client.name));
    set("mock-session-pack", lt.sessionPack(scene.packName));
    set("mock-client-title", lt.sessionTitle(client.name));
    set("mock-client-sub", lt.sessionSub(scene.packName));

    const totalEl = document.getElementById("mock-client-total");
    if (fromLaunch && HikooMotion.animateNumber) {
      HikooMotion.animateNumber(totalEl, prevTotalCount, total, lt.sessionTotal, 340);
    } else if (totalEl) {
      totalEl.textContent = lt.sessionTotal(total);
    }
    prevTotalCount = total;

    set("mock-skills-heading", lt.skillsHeading);
    set("mock-mcp-heading", lt.mcpHeading);
    set("mock-skills-count", lt.count(activeSkills.length));
    set("mock-mcp-count", lt.count(activeMcps.length));
    set("mock-client-foot", lt.foot(client.name));

    const skillsEl = document.getElementById("mock-client-skills");
    if (skillsEl) {
      skillsEl.innerHTML = activeSkills.length
        ? activeSkills
            .map(
              (item) => `<li>
                <span class="mock-c-name">${item.name}</span>
                <span class="mock-c-state"><i class="live-dot" aria-hidden="true"></i>${client.skillTag}</span>
              </li>`
            )
            .join("")
        : `<li class="is-empty">${lt.emptySkill}</li>`;
    }

    const mcpEl = document.getElementById("mock-client-mcp");
    if (mcpEl) {
      mcpEl.innerHTML = activeMcps.length
        ? activeMcps
            .map(
              (item) => `<li>
                <span class="mock-c-name">${item.name}</span>
                <span class="mock-c-state"><i class="live-dot" aria-hidden="true"></i>${client.mcpTag}</span>
              </li>`
            )
            .join("")
        : `<li class="is-empty">${lt.emptyMcp}</li>`;
    }
    if (fromLaunch) {
      HikooMotion.blurSwap(document.querySelector(".mock-client-header"));
    }
  }

  function executeLaunch() {
    // Stage 1: Staggered sweep on checked left rows
    const checkedRows = Array.from(document.querySelectorAll("#mock-toggle-list .mock-toggle-row.is-checked"));
    checkedRows.forEach((row, idx) => {
      window.setTimeout(() => {
        row.classList.remove("is-sending");
        void row.offsetWidth;
        row.classList.add("is-sending");
      }, idx * 55);
    });

    // Stage 2: Fire curved SVG cinnabar link conduit + physical parabolic flying chips
    pulseBridge();
    HikooMotion.launchFlyingChips(
      "#mock-toggle-list .mock-toggle-row.is-checked",
      document.getElementById("mock-client-window")
    );

    // Stage 3: Land updated session on right window right as flying chips touch down
    launched = {
      scene: draftScene,
      target: draftTarget,
      ids: new Set(checkedState[draftScene]),
    };
    window.setTimeout(() => {
      renderMockLeft(false);
      renderMockRight(true);
    }, 320);
  }

  /* ------------------------------------------------------------------------
     4. Act III · Habit Filter, Usage Ledger & Public Market Upload/Download
     ------------------------------------------------------------------------ */
  function renderLibrary() {
    const d = langData();

    /* 01 Habit Ledger */
    document.querySelectorAll("[data-habit]").forEach((btn) => {
      const active = btn.dataset.habit === activeHabit;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const habitEl = document.getElementById("habit-ledger");
    let matched = 0;
    if (habitEl) {
      habitEl.innerHTML = d.habits
        .map((row) => {
          const hit = activeHabit === "all" || row.tags.split(/\s+/).includes(activeHabit);
          if (hit) matched += 1;
          return `<li class="${hit ? "" : "is-dimmed"}">
            <strong>${row.name}</strong>
            <span class="habit-domain">${row.domain}</span>
            <span class="habit-mine">${row.mine}</span>
          </li>`;
        })
        .join("");
    }
    const tagCount = document.getElementById("tag-count");
    if (tagCount && d.habitCount[activeHabit]) {
      tagCount.textContent = d.habitCount[activeHabit](matched);
    }

    /* 02 Usage Ledger */
    const usageEl = document.getElementById("usage-ledger");
    if (usageEl) {
      usageEl.innerHTML = d.usage
        .map(
          (row) => `<li>
            <span class="usage-kit">${row.kit}</span>
            <span class="usage-who">${row.who}</span>
            <span class="usage-state">${row.state}</span>
          </li>`
        )
        .join("");
    }

    /* 03 Market Mode Tabs */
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
          const savedFolderKey = downloadedFolders.get(item.id);
          const done = Boolean(savedFolderKey);
          const doneLabel = done
            ? d.dlDoneIn(d.dlFolders[savedFolderKey] || d.dlFolders.dev)
            : item.btn;
          return `<li>
            <div class="market-item-main">
              <div class="market-item-top">
                <span class="market-type ${item.typeClass}">${item.typeLabel}</span>
                <strong>${item.name}</strong>
              </div>
              <p>${item.desc}</p>
            </div>
            <button type="button" class="market-act-btn ${done ? "is-done" : ""}" data-market-dl="${item.id}">
              ${doneLabel}
            </button>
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

    HikooMotion.syncSlider(document.querySelector(".habit-filters"));
    HikooMotion.syncSlider(document.querySelector(".market-mode-tabs"));
  }

  function renderAll() {
    renderCover(false);
    renderKinetic(false);
    renderLookbook(false);
    renderMockLeft(false);
    renderMockRight(false);
    renderLibrary();
    window.requestAnimationFrame(() => HikooMotion.syncAllSliders());
  }

  /* ------------------------------------------------------------------------
     Event Bindings
     ------------------------------------------------------------------------ */
  function bootPage() {
    document.querySelectorAll("[data-cover-scene]").forEach((btn) => {
      btn.addEventListener("click", () => {
        coverScene = btn.dataset.coverScene;
        renderCover(true);
        startCoverCycle();
      });
    });

    const coverPlate = document.querySelector(".cover-plate");
    if (coverPlate) {
      coverPlate.addEventListener("mouseenter", () => {
        coverPaused = true;
        const fill = document.getElementById("cover-auto-fill");
        if (fill) fill.style.animationPlayState = "paused";
      });
      coverPlate.addEventListener("mouseleave", () => {
        coverPaused = false;
        const fill = document.getElementById("cover-auto-fill");
        if (fill) fill.style.animationPlayState = "running";
      });
    }

    document.querySelectorAll("[data-kinetic-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        kineticUserTouched = true;
        kineticMode = btn.dataset.kineticMode;
        renderKinetic(true);
      });
    });

    document.querySelectorAll("[data-lookbook]").forEach((btn) => {
      btn.addEventListener("click", () => {
        lbScene = btn.dataset.lookbook;
        renderLookbook(true);
      });
    });

    document.querySelectorAll("[data-mock-scene]").forEach((btn) => {
      btn.addEventListener("click", () => {
        draftScene = btn.dataset.mockScene;
        renderMockLeft(true);
      });
    });

    document.querySelectorAll("[data-launch-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        draftTarget = btn.dataset.launchTarget;
        renderMockLeft(false);
      });
    });

    document.getElementById("mock-toggle-list")?.addEventListener("click", (event) => {
      const row = event.target.closest("[data-item-id]");
      if (!row) return;
      const id = row.dataset.itemId;
      const set = checkedState[draftScene];
      if (set.has(id)) set.delete(id);
      else set.add(id);
      renderMockLeft(false);
    });

    document.getElementById("mock-reset-btn")?.addEventListener("click", () => {
      const allIds = DATA.zh.scenes[draftScene].mockItems.map((i) => i.id);
      checkedState[draftScene] = new Set(allIds);
      renderMockLeft(false);
    });

    document.getElementById("mock-launch-btn")?.addEventListener("click", executeLaunch);
    document.getElementById("mock-pending-launch")?.addEventListener("click", executeLaunch);

    document.querySelectorAll("[data-habit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeHabit = btn.dataset.habit;
        renderLibrary();
      });
    });

    document.querySelectorAll("[data-market-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMarketMode = btn.dataset.marketMode;
        renderLibrary();
        const activePanel = document.getElementById(
          activeMarketMode === "download" ? "market-panel-download" : "market-panel-upload"
        );
        HikooMotion.blurSwap(activePanel);
      });
    });

    document.querySelectorAll("[data-dl-folder]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDlFolder = btn.dataset.dlFolder;
        renderLibrary();
      });
    });

    document.getElementById("market-download-list")?.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-market-dl]");
      if (!btn) return;
      const id = btn.dataset.marketDl;
      if (downloadedFolders.has(id)) downloadedFolders.delete(id);
      else downloadedFolders.set(id, activeDlFolder);
      renderLibrary();
      const refreshed = document.querySelector(`[data-market-dl="${id}"]`);
      if (refreshed) {
        refreshed.classList.add("is-pop");
        window.setTimeout(() => refreshed.classList.remove("is-pop"), 380);
      }
    });

    document.getElementById("btn-fork-merge")?.addEventListener("click", () => {
      forkMerged = !forkMerged;
      renderLibrary();
      const btn = document.getElementById("btn-fork-merge");
      if (btn) {
        btn.classList.add("is-pop");
        window.setTimeout(() => btn.classList.remove("is-pop"), 380);
      }
    });

    document.querySelectorAll("[data-upload-kind]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeUploadKind = btn.dataset.uploadKind;
        publishedOnce = false;
        renderLibrary();
        HikooMotion.blurSwap(document.querySelector(".upload-preview"));
      });
    });

    document.getElementById("btn-mock-publish")?.addEventListener("click", () => {
      publishedOnce = !publishedOnce;
      renderLibrary();
      const pubBtn = document.getElementById("btn-mock-publish");
      if (pubBtn) {
        pubBtn.classList.add("is-pop");
        window.setTimeout(() => pubBtn.classList.remove("is-pop"), 380);
      }
    });

    window.addEventListener("hikoo:lang", renderAll);
    registerPageCopy(PAGE_COPY);
    renderAll();
    startCoverCycle();
    initKineticObserver();
  }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", bootPage); } else { bootPage(); }
}
