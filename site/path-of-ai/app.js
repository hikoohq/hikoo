import { getCurrentLang, registerPageCopy } from "../assets/scripts/i18n.js";
import { HikooMotion } from "../assets/scripts/motion.js";

export const PAGE_COPY = {
    zh: {
      _title: "命途 · Path of AI — 同款 AI 拆出多个独立身份，多开不顶号",
      _description:
        "独立轻量工具 命途：内置 38 个官方引擎适配器（27 款 CLI 支持独立目录多开），把一款 AI 工具拆成几个身份，各有各的目录、登录状态、模型和提示词；还能看每个身份的用量，配独立终端和防串号浏览器；可按需选搭万径通或AI之手。",
      brandAria: "命途 · Path of AI 回到页首",
      brandName: "命途",
      brandSub: "Path of AI",
      nav: {
        multiOpen: "壹 · 同款多开",
        synergy: "贰 · 自由选搭",
        reuse: "叁 · 复制与市场",
        showcase: "真实小窗",
        start: "三步上手",
        cta: "三步上手",
      },
      navAria: "章节导航",
      cover: {
        rubric: "卷叁 · 命途 · PATH OF AI",
        aside: "轻量独立小窗 · 38 引擎适配器、27 款 CLI 多开与额度总账",
        line1: "同款 AI 拆出多个身份，",
        line2: "同时多开互不顶号。",
        epigraph: "「 写代码的和剪视频的，就该各守一张安静的书桌呀 」",
        folio: "扉页 · 解决什么问题",
        lead: "原版只留一个默认位：写代码的提示词带进了剪视频，网页登录状态互相覆盖，几种用途的配置全搅在一块，真让人心烦呀。",
        copy: '单装 命途 就够啦：内置 38 个官方引擎适配器（27 款 CLI 支持独立目录多开），把一款工具拆成几个身份，各有各的目录、登录状态和提示词，在独立终端里一起干活，每个身份用了多少额度也一眼看得到。想用 API 账号再搭 <a class="app-jump" href="../gate-of-ai/">万径通 ↗</a>，想给身份配专属工具再搭 <a class="app-jump" href="../hand-of-ai/">AI之手 ↗</a>。',
        ctaPrimary: "试试多开隔离 →",
        ctaSecondary: "看真实窗口",
        a1n: "壹 · 38 引擎与顺序池",
        a1t: "38 个官方适配器（27 款 CLI 独立多开）；几个 API 账号排好先后，前一个被限流就用下一个。",
        a2n: "贰 · 纯人物解耦与选搭",
        a2t: '纯人物性格/提示词与供能账号解耦，默认身份支持一键纯净隔离与 Skills/MCP 跨引擎共享，并可按需轻搭 <a class="app-jump" href="../gate-of-ai/">万径通 ↗</a> 或 <a class="app-jump" href="../hand-of-ai/">AI之手 ↗</a>。',
        a3n: "叁 · 复制与市场",
        a3t: "干净复制不拷登录态，还能一键抱回公开市场纯人物模板自由微调。",
        plateAria: "同一款 AI 多开及单装通用与可选搭配万径通或AI之手透视演示",
        plateKicker: "LIVE MULTI-OPEN · 同款 AI 多开实况",
        waveBtn: "同时多开 3 窗 →",
        nextBtn: "轮换查看",
        lensAria: "切换单装与选搭组合预览",
        lensTitle: "组合视角",
        lensAll: "全景全搭",
        lensStandalone: "仅单装",
        lensGateway: "单装+万径通",
        lensHand: "单装+AI之手",
        plateHint: "绿框「单装可用」始终有效 · 点右侧切换单装或选搭视角",
      },
      presets: {
        coding: { short: "写代码用" },
        video: { short: "剪视频用" },
        docs: { short: "查资料写文档" },
      },
      ch1: {
        folio: "第一章 · STANDALONE MULTI-INSTANCE",
        num: "壹",
        heading: "同款 AI，拆成多窗并行。",
        lead: "单装这一小窗就够纯粹啦——支持独立登录隔离的 27 款本地 CLI 引擎（涵盖 Claude Code、Codex、OpenCode、Gemini CLI、Antigravity CLI、Qwen Code、Kimi、Trae 等）均可按用途拆出多个独立身份：主干活入口是各自的隔离终端（或内置 CLI 工作台），各读独立登录目录互不顶号；每个身份还配一扇专属隔离浏览器，专管防串号 OAuth 网页授权与网页端访问，绝不碰日常 Chrome。",
        wbAria: "命途 单装多开隔离终端与配套隔离浏览器演示",
        leftTitle: "命途 · 按用途启动隔离终端",
        leftNote: "单装即用 · 用官方账号登录",
        idTabsAria: "选择要多开的用途身份",
        profileHead: "该身份保存的个人配置",
        harnessLabel: "底层 AI",
        harnessAria: "选择目标 Harness",
        loginLabel: "单装登录",
        loginAria: "选择单装登录模式",
        loginIsolated: "单独登录（隔离）",
        loginNative: "沿用原生默认",
        btnTerminal: "新开隔离终端 →",
        btnBrowser: "配套隔离浏览器（登录/网页端）",
        bridge: "隔离多开",
        rightTitle: "本机并行运行中的独立窗口",
        roomsHeading: "隔离终端实例与配套浏览器（目录与 Cookie 互不覆盖）",
        resetRooms: "恢复默认 2 终端",
        footnote:
          "<strong>小提示：</strong>本地 CLI 都在独立终端里运行，配套的独立浏览器只用来做网页登录、打开这个账号的网页版；原来的默认身份一直留着，随时能换回去。",
      },
      ch2: {
        folio: "第二章 · PAIRING & BOUNDARIES",
        num: "贰",
        heading: "单装好用，选搭更顺手。",
        lead: "多开隔离永远打底常驻；下面两个兄弟工具随你心意挑——不勾也能用，只勾「万径通」或只勾「AI之手」，或者全搭上，试试看每种组合有多顺手吧。",
        boardAria: "命途 单装与选搭万径通或AI之手 4 种自由组合实时演练",
        builderKicker: "自由选搭演练 · 随手勾选试试（可都不选 / 只选其一 / 全选）",
        baseTitle: "命途（本插件 · 单装即可用）",
        baseSub: "始终生效：隔离终端多开 · 配套浏览器防串号 · 个人配置",
        optGateTitle: "选搭「万径通」（可选）",
        optGateSub: "按身份接 API 账号和模型组",
        orAnd: "或 / 且",
        optHandTitle: "选搭「AI之手」（可选）",
        optHandSub: "按多开身份单配 Skill/MCP",
        mapKicker: "核心关系 · 没装 命途 vs 装上 命途",
        mapHint: "为什么平时选的 Harness 本质就是「默认身份」",
        mapBeforeTag: "未装「命途」时",
        mapBeforeTitle: "1 个 Harness = 1 个默认身份",
        mapBeforeDesc:
          '单装 <a class="app-jump" href="../hand-of-ai/">AI之手 ↗</a> 或 <a class="app-jump" href="../gate-of-ai/">万径通 ↗</a> 时，每款本机 Harness 只有 1 个原生默认位，走它原本的默认配置目录。',
        mapBeforeN1: "默认身份 · 原生配置目录",
        mapBeforeN2: "默认身份 · 原生配置目录",
        mapBeforeN3: "默认身份 · 原生配置目录",
        mapAfterTag: "装上「命途」后",
        mapAfterTitle: "1 个 Harness → 拆出多个独立身份",
        mapAfterDesc:
          '同一款工具变成几个互不干扰的身份，各有各的目录、登录状态和提示词；再搭 <a class="app-jump" href="../gate-of-ai/">万径通 ↗</a> 或 <a class="app-jump" href="../hand-of-ai/">AI之手 ↗</a>，就能按身份分接模型组或专属插件包。',
        mapAfterN1Title: "写代码用（独立目录 #1）",
        mapAfterN1Sub: "独立目录和提示词 · 选搭可接 API 模型组或研发包",
        mapAfterN2Title: "剪视频用（独立目录 #2）",
        mapAfterN2Sub: "独立 CLI 登录目录 + 配套隔离浏览器 #2（授权/网页端）· 选搭可挂剪辑包",
        mapAfterN3Title: "默认身份（只读兜底 · 纯净隔离与共享）",
        mapAfterN3Sub: "原样保留原生登录态，支持一键纯净隔离屏蔽旧插件与 Skills/MCP 跨引擎共享",
        mixYesTitle: "哪些可以自由混用",
        mixNoTitle: "哪些不能混用 / 明确边界",
        omtAria: "One more thing：Hikoo 主应用如AI所书介绍与全系快捷入口",
        omtBadge: "ONE MORE THING",
        omtSubkicker: "Hikoo 主应用 · 如AI所书 · AS AI HAS WRITTEN",
        omtTitle: "多开身份进群协作？直接上「如AI所书」。",
        omtBody:
          "不想一个个挑插件拼装的话，翻开旗舰主应用「如AI所书」吧：五项能力合进同一本书，你建好的身份可以直接坐进项目组一起分工，还有首席秘书帮你盯进度，在微信或飞书里也能问它哦。",
        omtP1: "五项能力原生合体，零拼装成本",
        omtP2: "多开身份进群聊自动分工接力、共享文档",
        omtP3: "首席秘书可以接到微信或飞书",
        omtCta: "前往 如AI所书（主应用）→",
        omtSuiteLabel: "或按需单独看看其他工具：",
        omtLinkGate: "万径通 · 模型网关 ↗",
        omtLinkHand: "AI之手 · 插件包按需带入 ↗",
        omtLinkLib: "友AI之馆 · 工作区零拷贝 ↗",
        omtLinkEcho: "AI的回响 · 外部对话秒搜 ↗",
      },
      showcase: {
        folio: "真实窗口 · ACTUAL STANDALONE WINDOW",
        heading: "真实窗口长这样。",
        lead: "单装这一个小窗就行，自带本机引擎扫描、身份用量总账与内置 CLI 工作台。右边三枚书签对应核心工作区，点图可以放大细看哦。",
        zoomAria: "点击放大查看 命途 独立窗口高清实景",
        imgAlt: "命途 日间羊皮纸独立窗口真实界面",
        caption: "命途独立窗口实景（演示数据）· 左边是工具和身份，右边是详情配置",
        zoomBtn: "放大细看",
        notesAria: "真实界面三条导览注脚",
        notesLeft: "书签导览",
        notesRight: "悬停或点印记联动",
        pin1Aria: "位置 1",
        pin2Aria: "位置 2",
        pin3Aria: "位置 3",
        c1Title: "左侧 · 每款工具和它名下的身份（第一章）",
        c1Body: "每款工具一张卡，由它拆出来的身份就排在下面，用什么模型、还剩多少额度，一眼能看到。",
        c2Title: "右侧 · 这个身份能用哪些账号（第二章）",
        c2Body:
          '图上这个身份只勾了 DeepSeek 的 API，就不会去用本机登录的官方账号。API 账号来自 <a class="app-jump" href="../gate-of-ai/">万径通 ↗</a>，专属工具包来自 <a class="app-jump" href="../hand-of-ai/">AI之手 ↗</a>。',
        c3Title: "顶栏引擎扫描、用量总账与市场模板（第三章）",
        c3Body: "一键扫描识别本机 38 款引擎适配器并查看身份用量余量；还可直接抱回公开市场纯人物模板自由微调。",
        lbTitle: "命途 · 独立小窗高清实景",
        lbClose: "合上 (ESC)",
        lbCap: "① 左侧：每款工具和它名下的身份　·　② 右侧：这个身份能用哪些账号　·　③ 顶栏引擎扫描、身份用量与市场模板",
      },
      interlude: {
        line1: "「同款 AI 也能分身有术呀。」",
        line2: "单装守好独立多开，按需再搭万径通 或 AI之手——各走各的路，谁都不串号。",
      },
      ch3: {
        folio: "第三章 · CLONE & MARKETPLACE",
        num: "叁",
        heading: "干净复制，也能市场淘模板。",
        lead: "顺手的身份想再来一个？点复制只带提示词和配置，绝不乱拷登录态；懒得自己攒就去公开市场抱现成模板回来改哦。",
        r1Title: "一键干净复制，按习惯小签秒找",
        r1Body: "复制只带走名称、模型、推理强度与提示词，原身份的订阅登录态与 Cookie 绝不外带；贴上私人小签，多开再多也能一眼找到。",
        r1Bar: "按用途或私人小签筛选，顺手试试一键干净复制",
        filterAria: "按用途分类或私人标签筛选身份示例",
        fAll: "全部",
        fDev: "研发",
        fCreate: "创作",
        fDaily: "常用主力",
        r2Title: "公开市场，能淘模板也能干净分享",
        r2Body:
          "去市场一键<strong>抱回</strong>单个身份模板或整套组合，拉回本地就能像 Fork 一样自由微调；分享时订阅会话、Cookie 与私人小签都会乖乖留在自己电脑里呢。",
        chPublic: "公开市场 · 单身份与组合皆已就绪",
        chTeam: "团队统一分发 · 筹备中",
        r2Bar: "市场小窗体验 · 单身份模板与多身份组合",
        r2Hint: "切换「淘回」与「分享」试试",
        mktAria: "切换市场下载与上传演示",
        mktTabDl: "从公开市场淘回",
        mktTabUp: "分享到公开市场",
        dlTargetLabel: "抱回来后收进哪一格：",
        dlTargetAria: "选择下载归入的本地分类",
        dlF1: "编程研发",
        dlF2: "视频与创作",
        forkHint: "拉回本地就是自由副本（Fork）· 上游更新温和合并，绝不冲掉你的微调与账号",
        forkBtn: "演示合并上游更新",
        upSelAria: "选择要上传发布的身份对象",
        upBundleTitle: "分享多身份组合",
        upBundleSub: "打包送出分工明确的整套身份",
        upSingleTitle: "分享单个身份模板",
        upSingleSub: "单独发布一套配顺手的用途设定",
        upK1: "发布内容",
        upK2: "发包时选分类",
        upV2: "上传那一刻再挑市场货架，只带出用途名称、提示词与模型建议",
        upK3: "乖乖留在本地",
        upV3: "订阅登录态、浏览器 Cookie 与你的私人小签绝不外带",
        upChPubTitle: "公开市场",
        upChPubSub: "按领域检索，一键抱走微调",
        upChTeamTitle: "团队内统一分发",
        upChTeamSub: "限定团队同步标准身份模板",
        devBadge: "筹备中",
      },
      finale: {
        ctaDownload: "前往下载页获取安装包 →",
        folio: "尾章 · 渐进式上手",
        heading: "渐进式上手，三步就好。",
        note: '先保留原版默认身份兜底，再慢慢按用途拆分——按需选搭 <a class="app-jump" href="../gate-of-ai/">万径通 ↗</a> 或 <a class="app-jump" href="../hand-of-ai/">AI之手 ↗</a>，想一步到位看 <a class="app-jump" href="../as-ai-has-written/">如AI所书 ↗</a>。',
        s1Title: "装上应用，扫描本机引擎",
        s1Body: "在顶栏「本机引擎（Harness 管理）」里扫描正在用的本地客户端，自动带出只读「默认身份」（支持纯净隔离与跨引擎共享），完全不打乱现有配置哦。",
        s1Flow: "扫描本机引擎 → 自动生成只读「默认身份」兜底",
        s1Shot: "界面指引：顶栏「本机引擎」按 38 个官方适配器识别现有客户端，左侧顶部自动保留原生只读「默认身份」。",
        s2Title: "新建身份，选好它用的账号",
        s2Body: '抱回公开市场的人物模板，或者自己新建「写代码用」「剪视频用」等身份，再选它用哪个账号：登官方账号，或者用 <a class="app-jump" href="../gate-of-ai/">万径通 ↗</a> 里的 API 账号。几个 API 账号排好先后，前一个被限流就接着用下一个，余量在「身份用量」里看。想给身份配专属工具，再搭 <a class="app-jump" href="../hand-of-ai/">AI之手 ↗</a>。',
        s2Flow: "新建身份 → 选官方账号或 API 账号 → 在「身份用量」看余量",
        s2Shot: "界面指引：在右侧详情里设置名称、所属引擎、能用的账号和思考程度，再按需挂载工具。",
        s3Title: "点选身份，拉起隔离终端并行开工",
        s3Body: "选中任意身份一键拉起隔离终端（或切到内置 CLI 工作台），同款 AI 多窗并排干活互不顶号；需要 OAuth 网页授权或访问该账号网页端时，随时点开配套隔离浏览器，完全不碰日常 Chrome。",
        s3Flow: "选任意身份 → 拉起隔离终端多开（按需打开配套浏览器授权/网页端）",
        s3Shot: "界面指引：多个自定义身份的隔离终端并排运行，需要登录授权或看网页端额度时可独立拉起专属浏览器 Profile。",
        shotBadge: "操作流程 · STEP",
        brand: "命途 · Path of AI",
        tagline: "38 个引擎适配器，27 款 CLI 独立多开；人设和账号分开管，用量一眼看得到。",
        cta: "快速上手提示",
        mainApp: "直接看主应用「如AI所书」→",
        back: "浏览 Hikoo 全系",
        tip: '<strong>渐进式接入，单装即用哦：</strong>自带「本机引擎」扫描、「身份用量」与「CLI 工作台」，保留默认身份（支持纯净隔离与跨引擎共享）并拆分多开；后续按需搭 <a class="app-jump" href="../gate-of-ai/">万径通 ↗</a>、<a class="app-jump" href="../hand-of-ai/">AI之手 ↗</a> 或直接翻开 <a class="app-jump" href="../as-ai-has-written/">如AI所书 ↗</a> 就好啦。',
        close: "收起",
        copy: "© 2026 命途 · Path of AI · Hikoo Series",
        top: "回到扉页",
        home: "全系书目",
      },
    },
    en: {
      _title: "Path of AI — Split One AI into Multiple Isolated Identities",
      _description:
        "Standalone tool Path of AI: 38 official harness adapters (27 CLI engines supporting isolated multi-open) let you split one AI tool into several identities, each with its own folder, sign-in, model, and prompts. See what each identity has used, work in separate terminals and browser profiles, and add Gate or Hand of AI when you need them.",
      brandAria: "Path of AI back to top",
      brandName: "Path of AI",
      brandSub: "命途",
      nav: {
        multiOpen: "I · Multi-Open",
        synergy: "II · Pairing",
        reuse: "III · Clone & Market",
        showcase: "Real Window",
        start: "Quick Start",
        cta: "Quick Start",
      },
      navAria: "Section navigation",
      cover: {
        rubric: "VOL. III · PATH OF AI · STANDALONE TOOL",
        aside: "Lightweight standalone app · 38 adapters, 27-CLI multi-open & quota ledger",
        line1: "Split one AI into separate identities.",
        line2: "Run them side by side—zero account clashes.",
        epigraph: "“Coding and video editing each deserve their own quiet desk.”",
        folio: "FRONTISPIECE · WHAT IT SOLVES",
        lead: "Native clients give you just one default slot, so coding prompts leak into video work, web sign-ins overwrite each other, and every setup ends up tangled together, right?",
        copy: 'Path of AI covers it alone: 38 official harness adapters (27 CLI engines with isolated-folder multi-open) split one tool into several identities, each with its own folder, sign-in, and prompts, working side by side in separate terminals. You can also see how much quota each one has used. Pair <a class="app-jump" href="../gate-of-ai/">Gate of AI ↗</a> for API accounts, or <a class="app-jump" href="../hand-of-ai/">Hand of AI ↗</a> to give identities their own tools.',
        ctaPrimary: "Try Multi-Open →",
        ctaSecondary: "See Real Window",
        a1n: "I · 38 Adapters & Pools",
        a1t: "38 official adapters (27-CLI isolated multi-open). When one API account is rate-limited, the next takes over.",
        a2n: "II · Decoupled Personas",
        a2t: 'Keep pure personas clean from account custody, plus native Pure Isolation & cross-engine Skills/MCP sharing; pair <a class="app-jump" href="../gate-of-ai/">Gate of AI ↗</a> or <a class="app-jump" href="../hand-of-ai/">Hand of AI ↗</a> anytime.',
        a3n: "III · Clone & Market",
        a3t: "Clean cloning without login cookies, plus pure-character marketplace templates.",
        plateAria: "Interactive multi-open plate showing always-on solo features vs optional Gate of AI or Hand of AI",
        plateKicker: "LIVE MULTI-OPEN · ONE AI, MULTIPLE INSTANCES",
        waveBtn: "Open All 3 Side by Side →",
        nextBtn: "Focus Next",
        lensAria: "Compare solo vs. optional additive pairings",
        lensTitle: "COMBOS",
        lensAll: "All Combined",
        lensStandalone: "Solo Only",
        lensGateway: "Solo + Gate",
        lensHand: "Solo + Hand",
        plateHint: "Green “Always Solo” stays active in every combo · Switch tabs to compare optional add-ons",
      },
      presets: {
        coding: { short: "For Coding" },
        video: { short: "For Video Editing" },
        docs: { short: "For Research & Docs" },
      },
      ch1: {
        folio: "CHAPTER I · STANDALONE MULTI-INSTANCE",
        num: "I",
        heading: "One AI, multiple windows.",
        lead: "Pure and focused even on its own: split any of 27 isolated-login CLI engines (Claude Code, Codex, OpenCode, Gemini CLI, Antigravity CLI, Qwen Code, Kimi, Trae, and more) into isolated identities that run side by side in terminals or the built-in CLI Bench—plus a companion isolated browser profile per identity for clean OAuth web sign-in without touching everyday Chrome.",
        wbAria: "Interactive standalone multi-open workbench for isolated terminals and companion browser profiles",
        leftTitle: "Path of AI · Launch Isolated Terminal by Task",
        leftNote: "Standalone · Signs in with an official account",
        idTabsAria: "Choose a task identity",
        profileHead: "Saved personal config for this identity",
        harnessLabel: "Harness",
        harnessAria: "Choose target harness",
        loginLabel: "Solo Login",
        loginAria: "Choose standalone login mode",
        loginIsolated: "Separate Sign-In",
        loginNative: "Native Default",
        btnTerminal: "Open Isolated Terminal →",
        btnBrowser: "Companion Browser (OAuth / Web)",
        bridge: "Multi-Open",
        rightTitle: "Concurrent Isolated Windows Running Locally",
        roomsHeading: "Isolated Terminals & Companion Browsers (Separate Folders & Cookies)",
        resetRooms: "Reset to 2 Terminals",
        footnote:
          "<strong>Quick note:</strong> Local CLIs always run in separate terminals. The companion browser is only for web sign-in and for opening that account's web app, and your original default identity stays put, so you can switch back anytime.",
      },
      ch2: {
        folio: "CHAPTER II · PAIRING & BOUNDARIES",
        num: "II",
        heading: "Great solo, even better paired.",
        lead: "Multi-open isolation stays always on—toggle Gate of AI, Hand of AI, or both below to see how every combination layers cleanly with zero guesswork.",
        boardAria: "Interactive 4-state pairing builder for Path of AI solo, + Gate of AI, + Hand of AI, or both",
        builderKicker: "OPTIONAL PAIRING BUILDER · TOGGLE ADD-ONS (NONE / EITHER / BOTH)",
        baseTitle: "Path of AI (Core · Ready Solo)",
        baseSub: "Always active: isolated terminals · companion browser · configs",
        optGateTitle: "Add Gate of AI (Optional)",
        optGateSub: "Connect API accounts & model groups per identity",
        orAnd: "or / and",
        optHandTitle: "Add Hand of AI (Optional)",
        optHandSub: "Mount Skills & MCPs per identity",
        mapKicker: "MENTAL MODEL · WITHOUT VS WITH PATH OF AI",
        mapHint: "Why a native Harness equals one default identity",
        mapBeforeTag: "WITHOUT PATH OF AI",
        mapBeforeTitle: "1 Harness = 1 Default Identity",
        mapBeforeDesc:
          'Using <a class="app-jump" href="../hand-of-ai/">Hand of AI ↗</a> or <a class="app-jump" href="../gate-of-ai/">Gate of AI ↗</a> alone targets each local Harness’s single native default slot and folder.',
        mapBeforeN1: "Default identity · Native folder",
        mapBeforeN2: "Default identity · Native folder",
        mapBeforeN3: "Default identity · Native folder",
        mapAfterTag: "WITH PATH OF AI",
        mapAfterTitle: "1 Harness → Multiple Isolated Identities",
        mapAfterDesc:
          'One tool becomes several identities that stay out of each other\'s way, each with its own folder, sign-in, and prompts. Add <a class="app-jump" href="../gate-of-ai/">Gate of AI ↗</a> or <a class="app-jump" href="../hand-of-ai/">Hand of AI ↗</a> for per-identity model groups and plugin packs.',
        mapAfterN1Title: "For Coding (Isolated Path #1)",
        mapAfterN1Sub: "Own folder & prompts · +Gate adds API model groups, +Hand adds dev packs",
        mapAfterN2Title: "For Video Editing (Isolated Path #2)",
        mapAfterN2Sub: "Isolated CLI folder + companion browser #2 (OAuth/Web) · +Hand adds editing packs",
        mapAfterN3Title: "Default Identity (Read-Only Fallback · Pure Isolation & Sharing)",
        mapAfterN3Sub: "Preserves native login while supporting one-click Pure Isolation & cross-engine Skills/MCP sharing",
        mixYesTitle: "What CAN Be Mixed Freely",
        mixNoTitle: "What CANNOT Be Mixed / Clear Limits",
        omtAria: "One more thing: Flagship main app As AI Has Written and quick links to sibling plugins",
        omtBadge: "ONE MORE THING",
        omtSubkicker: "HIKOO FLAGSHIP MAIN APP · AS AI HAS WRITTEN",
        omtTitle: "Want your multi-open identities collaborating together? Meet “As AI Has Written”.",
        omtBody:
          "Skip piecing plugins together: our flagship app As AI Has Written has all five tools built in. Your identities sit together in project groups with shared docs and handoffs, and you can ask the chief secretary for updates from WeChat or Lark.",
        omtP1: "All five standalone capabilities built in—zero assembly",
        omtP2: "Bring multi-open identities into group chats with shared docs",
        omtP3: "A chief secretary you can reach from WeChat or Lark",
        omtCta: "Open As AI Has Written →",
        omtSuiteLabel: "Or explore sibling standalone tools:",
        omtLinkGate: "Gate of AI · Model Gateway ↗",
        omtLinkHand: "Hand of AI · Plugin Packs ↗",
        omtLinkLib: "Library of AI · Zero-Copy Workspaces ↗",
        omtLinkEcho: "Echoes of AI · External Chat Search ↗",
      },
      showcase: {
        folio: "REAL WINDOW · STANDALONE",
        heading: "Here's the real window.",
        lead: "One light standalone app with built-in Local Engines scanner, Identity Usage ledger, and CLI Bench. Three bookmarks on the right map straight to the core workspace—click to zoom in.",
        zoomAria: "Zoom in on the real Path of AI standalone window",
        imgAlt: "Real daylight standalone window of Path of AI",
        caption: "Real Path of AI window (demo data) · Tools and identities on the left, details on the right",
        zoomBtn: "Zoom In",
        notesAria: "Three interface guide callouts",
        notesLeft: "BOOKMARK GUIDE",
        notesRight: "Hover or click pins",
        pin1Aria: "Pin 1",
        pin2Aria: "Pin 2",
        pin3Aria: "Pin 3",
        c1Title: "Left · Each tool and its identities (Chapter I)",
        c1Body: "Every tool is a card with its identities listed underneath, so you can see at a glance which model each one uses and how much quota is left.",
        c2Title: "Right · Which accounts an identity may use (Chapter II)",
        c2Body:
          'The identity in the picture has only the DeepSeek API checked, so it never touches the official account signed in on this Mac. API accounts come from <a class="app-jump" href="../gate-of-ai/">Gate of AI ↗</a>, and dedicated tool packs from <a class="app-jump" href="../hand-of-ai/">Hand of AI ↗</a>.',
        c3Title: "Top bar Local Engines, Identity Usage & Market (Chapter III)",
        c3Body: "Scan local clients across 38 official adapters, inspect live quota balances, and adopt pure-character templates from the Marketplace.",
        lbTitle: "Path of AI · Full-Resolution Window",
        lbClose: "Close (ESC)",
        lbCap: "① Left: Each tool and its identities  ·  ② Right: Which accounts an identity may use  ·  ③ Top bar Local Engines, Usage & Market",
      },
      interlude: {
        line1: "“One AI can easily walk separate paths.”",
        line2: "Clean multi-open isolation solo—plus Gate of AI or Hand of AI whenever you want more.",
      },
      ch3: {
        folio: "CHAPTER III · CLONE & MARKETPLACE",
        num: "III",
        heading: "Clone cleanly, or borrow templates.",
        lead: "Need a twin setup? Cloning copies prompts and config without touching login sessions—or borrow ready-made templates from Market.",
        r1Title: "One-click clean clone + personal tags",
        r1Body: "Copies only name, model, reasoning effort, and prompt—never active subscriptions or browser cookies—and personal tags keep every identity easy to find.",
        r1Bar: "Filter by folder or personal tag, and try clean cloning",
        filterAria: "Filter identity list",
        fAll: "All",
        fDev: "Dev",
        fCreate: "Creative",
        fDaily: "Daily Driver",
        r2Title: "Public market: borrow templates or share cleanly",
        r2Body:
          "<strong>Grab</strong> single templates or full identity bundles as editable local Forks. When you share, login sessions, browser cookies, and private tags never leave your Mac.",
        chPublic: "Public Market · Singles & Bundles Ready",
        chTeam: "Team Distribution · Soon",
        r2Bar: "Market preview · Singles & bundles",
        r2Hint: "Switch Pick & Share",
        mktAria: "Switch marketplace download and upload demo",
        mktTabDl: "Pick From Market",
        mktTabUp: "Share to Market",
        dlTargetLabel: "File into my local shelf:",
        dlTargetAria: "Choose local folder for downloads",
        dlF1: "Coding & Dev",
        dlF2: "Video & Creative",
        forkHint: "Editable local Fork · Merge upstream updates cleanly without wiping your tweaks or accounts",
        forkBtn: "Preview Upstream Merge",
        upSelAria: "Choose what to publish",
        upBundleTitle: "Share Multi-Identity Bundle",
        upBundleSub: "Package coordinated task identities together",
        upSingleTitle: "Share Single Template",
        upSingleSub: "Publish one finely tuned task identity",
        upK1: "Payload",
        upK2: "Shelf on publish",
        upV2: "Chosen only when publishing—shares task name, prompts, and model hints",
        upK3: "Stays on your Mac",
        upV3: "Login sessions, browser cookies, and private tags never leave your machine",
        upChPubTitle: "Public Marketplace",
        upChPubSub: "Searchable and one-click ready to Fork",
        upChTeamTitle: "Team Distribution",
        upChTeamSub: "Sync standardized identity templates across teams",
        devBadge: "Soon",
      },
      finale: {
        ctaDownload: "Download Installer →",
        folio: "EPILOGUE · PROGRESSIVE ONBOARDING",
        heading: "Progressive setup, three steps.",
        note: 'Keep your native default identity untouched and split out new ones at your own pace. Pair <a class="app-jump" href="../gate-of-ai/">Gate of AI ↗</a> or <a class="app-jump" href="../hand-of-ai/">Hand of AI ↗</a> anytime, or open <a class="app-jump" href="../as-ai-has-written/">As AI Has Written ↗</a>.',
        s1Title: "Install & scan local engines",
        s1Body: "Open Local Engines (Harness Manager) in the top bar to scan your machine—existing clients appear automatically as read-only Default Identities with Pure Isolation and cross-engine sharing.",
        s1Flow: "Scan local engines → Auto-preserve read-only Default Identity",
        s1Shot: "Workflow guide: Local Engines detects clients across 38 official adapters while preserving each native Default Identity on the left.",
        s2Title: "Create identities and pick their accounts",
        s2Body: 'Start from a Marketplace character or create your own Coding or Video identity, then pick its account: sign in with an official one, or use API accounts from <a class="app-jump" href="../gate-of-ai/">Gate of AI ↗</a>. Line up several API accounts and the next one takes over when one is rate-limited; what\'s left shows under Identity Usage. Pair <a class="app-jump" href="../hand-of-ai/">Hand of AI ↗</a> to give identities their own tools.',
        s2Flow: "Create identity → Pick an official or API account → Check Identity Usage",
        s2Shot: "Workflow guide: set the identity's name, engine, accounts, and reasoning effort on the right, then mount tools as needed.",
        s3Title: "Pick any identity & launch isolated terminals",
        s3Body: "Launch isolated terminals (or the built-in CLI Bench) side by side so multiple instances of the same AI run cleanly without clashes; pop open its companion isolated browser anytime for clean OAuth sign-in without touching everyday Chrome.",
        s3Flow: "Pick identity → Launch isolated terminal (optional companion browser for OAuth/Web)",
        s3Shot: "Workflow guide: multiple custom identities running side by side in isolated terminals, with an optional companion browser profile for clean OAuth sign-in and web access.",
        shotBadge: "Workflow · STEP",
        brand: "Path of AI · 命途",
        tagline: "38 adapters, 27 CLIs with isolated multi-open, personas kept apart from accounts, and usage at a glance.",
        cta: "Quick Start Notes",
        mainApp: "Open Main App “As AI Has Written” →",
        back: "Browse Hikoo Suite",
        tip: '<strong>Progressive & standalone:</strong> Built-in Local Engines, Identity Usage, and CLI Bench preserve your native default identity (with Pure Isolation & cross-engine sharing) and split out isolated multi-open windows right away. Add <a class="app-jump" href="../gate-of-ai/">Gate of AI ↗</a>, <a class="app-jump" href="../hand-of-ai/">Hand of AI ↗</a>, or <a class="app-jump" href="../as-ai-has-written/">As AI Has Written ↗</a> anytime.',
        close: "Close",
        copy: "© 2026 Path of AI · Hikoo Series",
        top: "Back to Top",
        home: "Series Catalog",
      },
    },
  };

if (typeof document !== "undefined") {
const DATA = {
    zh: {
      multiPlate: {
        summary: "单装即能多开 · 万径通 / AI之手 按需任选",
        runningBadge: "独立运行中",
        facetLabels: {
          standalone: "✓ 单装始终可用",
          gateway: "+ 万径通（可选）",
          hand: "+ AI之手（可选）",
        },
        cards: [
          {
            id: "coding",
            idx: "01",
            name: "Claude Code · 写代码用",
            harness: "Claude Code",
            standalone: "官方账号 · 独立目录 #1",
            gateway: "可选接「API 模型组」",
            hand: "可选挂「研发审校」Skill",
            focusLog: "「Claude Code · 写代码用」：单装就能用，登录官方账号，存好写代码的提示词和推理强度；搭万径通可以改接 API 模型组，搭 AI之手可以挂研发 Skill，两个一起搭也行。",
          },
          {
            id: "video",
            idx: "02",
            name: "Claude Code · 剪视频用",
            harness: "Claude Code",
            standalone: "自己的提示词 · 独立目录 #2（配浏览器 #2）",
            gateway: "可选接「DeepSeek API」",
            hand: "可选挂「剪辑素材」Skill",
            focusLog:
              "「Claude Code · 剪视频用」：和写代码那个同是 Claude Code，但目录、会话和提示词都是自己的，两个终端并排开着也不会互相覆盖；想给它换个模型，搭万径通接一个 API 模型组就行。",
          },
          {
            id: "audit",
            idx: "03",
            name: "Codex · 独立审校用",
            harness: "Codex",
            standalone: "官方账号 · 独立目录 #3",
            gateway: "可选接「API 模型组」",
            hand: "可选挂「边界单测」Skill",
            focusLog: "「Codex · 独立审校用」：换一家的模型来挑错，更容易看出问题。单装登录 Codex 官方账号就能用；搭万径通可以改接 API 模型组，搭 AI之手可以单挂审校 Skill。",
          },
        ],
        lensLogs: {
          all: "【全景全搭】绿色「单装始终可用」的多开始终在线；叠加万径通可以接 API 模型组，叠加 AI之手可以按身份单挂 Skill 与 MCP。",
          standalone: "【仅单装】不装别的插件，也能把同一款 AI 拆成几个独立身份，各用各的目录、登录状态和提示词，在独立终端里并排干活；要网页登录时，打开配套的独立浏览器就行。",
          gateway: "【单装 + 万径通（不装 AI之手）】前面的多开照样可用（绿框常亮）；再叠加万径通，可以让其中几个身份改用 API 账号和别家模型，其余的继续用官方账号。",
          hand: "【单装 + AI之手（不装万径通）】前面的多开照样可用（绿框常亮）；再叠加 AI之手，可以给不同身份单挂不同的 Skill 与 MCP。",
        },
        waveLog: "3 个身份已经并排就位：各有各的目录、登录状态和提示词，互不干扰。后续可按需加装「万径通」或「AI之手」。",
      },
      presets: {
        coding: {
          id: "coding",
          idx: "写",
          name: "写代码用",
          chipName: "写代码用",
          badge: "用途 · 编程开发",
          defaultHarness: "claude",
          defaultLogin: "isolated",
          model: "主力编程模型 · 高推理",
          prompt: "先理清模块边界与变更影响，再给最小可回滚代码实现与单测",
          accountTag: "单独登录 · 独立配置目录 #1",
        },
        video: {
          id: "video",
          idx: "剪",
          name: "剪视频用",
          chipName: "剪视频用",
          badge: "用途 · 视频剪辑",
          defaultHarness: "claude",
          defaultLogin: "isolated",
          model: "多模态创作模型 · 中推理",
          prompt: "按分镜脚本、节奏点与字幕时间轴拆解素材，输出可直接执行的剪辑指令",
          accountTag: "单独登录 · 独立配置目录 #2",
        },
        docs: {
          id: "docs",
          idx: "文",
          name: "查资料写文档",
          chipName: "查资料写文档",
          badge: "用途 · 调研文档",
          defaultHarness: "opencode",
          defaultLogin: "isolated",
          model: "长文整理模型 · 中推理",
          prompt: "优先交叉核对原始出处与数据口径，按清晰大纲整理成可读文档",
          accountTag: "单独登录 · 独立配置目录 #3",
        },
      },
      harnesses: {
        claude: "Claude Code",
        codex: "Codex",
        opencode: "OpenCode",
      },
      harnessWebHint: {
        claude: "OAuth 网页授权 · claude.ai / 额度控制台",
        codex: "OAuth 网页授权 · chatgpt.com / 用量页面",
        opencode: "OAuth 网页授权 · 关联网页 / GitHub 账号",
      },
      logins: {
        isolated: {
          short: "这个身份单独登录",
          noteHtml:
            "<strong>单独登录：</strong>这个身份有自己的 CLI 登录目录，在独立终端里运行；要做网页授权或打开该账号的网页版时，会自动拉起专属的浏览器 Profile，不动你日常 Chrome 的 Cookie。",
          roomBoundaryTerminal: "独立 CLI 登录目录隔离 · 可与同款 AI 其他身份的终端并排运行，互不顶号",
          roomBoundaryBrowser: "仅用于防串号 OAuth 网页授权及该账号网页端对话/控制台，不跑 CLI，绝不碰日常 Chrome Cookie",
        },
        native: {
          short: "沿用 Harness 原生默认",
          noteHtml:
            "<strong>沿用原生默认：</strong>在终端里直接用电脑上这款 AI 原来的登录，不用再授权，只套用这个身份的模型和提示词；想让它和原来的登录分开，就切回「单独登录」。",
          roomBoundaryTerminal: "在独立终端里沿用原来的 CLI 登录（带上这个身份的模型和提示词）",
          roomBoundaryBrowser: "用独立的浏览器 Profile 打开该账号网页端（不碰日常 Chrome）；想和原来的登录分开，请切到「单独登录」",
        },
      },
      mockText: {
        kvName: "用途身份",
        kvModel: "默认模型与推理",
        kvAccount: "单装登录目录",
        kvPrompt: "个人提示词",
        statusGuide: (hName, idName) => `已选「${hName} · ${idName}」：点左侧主按钮开隔离终端干活，按需点右侧拉起配套浏览器`,
        runningCount: (t, b) => {
          if (t > 0 && b > 0) return `${t} 终端 + ${b} 配套浏览器`;
          if (t > 0) return `${t} 个隔离终端并行`;
          if (b > 0) return `${b} 个配套浏览器`;
          return "0 扇窗口";
        },
        titleActive: (t, b) => {
          if (t > 0 && b > 0) return `${t} 个隔离终端 + ${b} 个配套浏览器运行中`;
          if (t > 0) return `正在并行运行 ${t} 个隔离终端`;
          if (b > 0) return `已打开 ${b} 个配套隔离浏览器 Profile`;
          return "当前没有打开的演示窗口";
        },
        sameClientMsg: (clientName, count) => `同一款 ${clientName} 正以 ${count} 个隔离终端同时多开，互不顶号`,
        multiClientMsg: (t, b) => {
          if (t > 0) return `${t} 个隔离终端独立读写登录目录，互不覆盖`;
          if (b > 0) return "配套浏览器已就绪（专管防串号 OAuth 登录与网页端访问）";
          return "点左侧「新开隔离终端」即可拉起新的 CLI 多开实例";
        },
        pillActive: (t, b) => {
          if (t > 0 && b > 0) return `${t} 终端 · ${b} 浏览器`;
          if (t > 0) return `${t} 终端 · 0 串号`;
          if (b > 0) return `${b} 浏览器 · 0 串 Cookie`;
          return "待启动";
        },
        modeTerminal: "隔离终端 · CLI",
        modeBrowser: "配套浏览器 Profile",
        browserCardSuffix: "配套隔离浏览器",
        profileDirLabel: "独立 --user-data-dir",
        closeTitle: "关闭此演示窗口",
        emptyRooms: "全部演示窗口已关闭——点左侧「新开隔离终端」即可拉起新的 CLI 多开实例；需要 OAuth 登录或网页端访问时可打开「配套隔离浏览器」。",
        footRooms: (t, b) => {
          if (t >= 2 && b >= 1) {
            return `${t} 个隔离终端并行干活 + ${b} 个配套浏览器专管 OAuth 授权与网页端访问，CLI 目录与 Chrome Cookie 双重隔离。`;
          }
          if (t >= 2) {
            return `已同时打开 ${t} 个隔离终端：目录、会话和提示词各用各的；需要网页授权或看网页端额度时，可点左侧「配套隔离浏览器」。`;
          }
          return "再切另一个用途（如「剪视频用」）点一次「新开隔离终端」，体验同一个 Claude Code 多开不顶号。";
        },
        bridgeReady: "隔离多开",
        bridgeLaunching: "新开隔离终端",
        bridgeBrowser: "拉起配套浏览器",
      },
      comboBuilder: {
        leftHeading: "当前组合可用能力（单装底盘始终生效，可选能力按需叠加）",
        rightHeading: "此组合下，两个多开 Claude Code 实际怎么跑",
        badges: {
          solo: "当前：仅单装「命途」（未选额外插件）",
          gateOnly: "当前：命途 + 万径通（只搭网关，无需装 AI之手）",
          handOnly: "当前：命途 + AI之手（只搭工具，无需装万径通）",
          both: "当前：命途 + 万径通 + AI之手（两项一起搭）",
        },
        alwaysBlock: {
          title: "命途 · 单装即有，搭配时也始终通用",
          pill: "单装 & 搭配均可用",
          body: "内置 38 款引擎适配器（27 款 CLI 支持独立目录多开）、身份用量总账、配套外部隔离浏览器防 OAuth 串号、只读默认身份一键纯净隔离与 Skills/MCP 跨引擎共享、干净复制与市场纯人物模板。",
        },
        gateBlock: {
          title: "选搭「万径通」· 按身份绑定跨供应商模型组",
          pillOn: "已启用 · 无需装 AI之手也能单独搭",
          pillOff: "未勾选 · 点击上方开关试搭",
          bodyOn: "给其中几个身份接上 API 模型组，几个 API 账号排好先后，前一个被限流就接着用下一个；其余身份继续用官方账号。每个身份能用哪些账号，由你勾选。",
          bodyOff: "不装万径通时，所有身份照常用官方账号登录；想用 API Key 和模型组时，再单独装它就行。",
          linkLabel: "了解 万径通（模型网关）→",
          linkHref: "../gate-of-ai/",
        },
        handBlock: {
          title: "选搭「AI之手」· 每个多开身份单独配 Skill & MCP",
          pillOn: "已启用 · 无需装万径通也能单独搭",
          pillOff: "未勾选 · 点击上方开关试搭",
          bodyOn: "把原本 1 个 Harness 默认位拆成的多个多开身份，各自挂上完全不同的 Skill 与 MCP 插件包，写代码和剪视频彻底分家、不浪费上下文。",
          bodyOff: "不装 AI之手时，照样可以多开、各存各的提示词；想给每个身份单配 Skill/MCP 插件包时，再单独装它就行。",
          linkLabel: "了解 AI之手（Skill & MCP 管理）→",
          linkHref: "../hand-of-ai/",
        },
        previewCards: {
          codingTitle: "Claude Code · 写代码用（独立目录 #1）",
          videoTitle: "Claude Code · 剪视频用（独立目录 #2）",
          baseCoding: "高推理 · 代码规范提示词",
          baseVideo: "中推理 · 独立 CLI 目录 #2 + 配套浏览器 #2（授权/网页端）",
          subCoding: "官方账号 · 独立 CLI 目录 #1（配浏览器 #1）",
          gateCoding: "万径通：API 模型组，一个账号被限流就换下一个",
          gateVideo: "不接网关，继续用官方账号",
          handCodingOn: "AI之手：单挂「研发与审校」Skill 包",
          handVideoOn: "AI之手：单挂「剪辑与素材」Skill 包",
          handOff: "沿用原生工具（未装 AI之手）",
        },
        notes: {
          solo: {
            kind: "insight",
            title: "只装 命途就已经完整好用",
            body: "两个 Claude Code 各有各的目录和提示词，可以同时开着干活；以后想用 API 模型组就只加装「万径通」，想单独配 Skill 就只加装「AI之手」，建好的身份接着用，不用重建。",
          },
          gateOnly: {
            kind: "limit",
            title: "只搭万径通（不用装 AI之手）· 留意 API 费用",
            body: "「写代码用」接 API 模型组，「剪视频用」继续用官方账号，两边一起跑没问题。如果一个身份把官方账号和 API 账号都勾上了，前一个用不了时会换到后一个，可能因此产生 API 费用；不想这样，就切到「仅用已勾选（锁定）」，只留一种。",
          },
          handOnly: {
            kind: "insight",
            title: "只搭 AI之手（不用装万径通）· 多开 + 各自配 Skill",
            body: "不用配任何 API Key 或网关，就能让写代码和剪视频两个身份各自带着完全不同的 Skill 与 MCP。",
          },
          both: {
            kind: "limit",
            title: "三件同搭：多开隔离 + 模型组 + 专属 Skill 全解锁",
            body: "有的身份用 API 模型组，有的用官方账号，每个身份还能单配 Skill 包；每个身份能用哪些账号，在它的供给设置里勾选就行。日后也可直接拉进「如AI所书」多 AI 群聊。",
          },
        },
      },
      mixYes: [
        "<strong>同一款工具拆成几个身份：</strong>例如两个 Claude Code，一个写代码、一个剪视频，在独立终端里并排干活；目录、会话、提示词和网页登录各用各的，互不覆盖。",
        '<strong>不同身份用不同来源的账号：</strong>写代码的走 <a class="app-jump" href="../gate-of-ai/">万径通 ↗</a> 里的 API 模型组，剪视频的继续用官方账号，互不影响。',
        '<strong>每个多开身份单独挂载「AI之手」工具：</strong>搭配 <a class="app-jump" href="../hand-of-ai/">AI之手 ↗</a>，写代码挂研发 Skill 包，剪视频挂剪辑 Skill 包，彼此隔离互不干扰。',
        '<strong>建好的身份跨全系复用：</strong>单装建好的身份，日后上主应用 <a class="app-jump" href="../as-ai-has-written/">如AI所书 ↗</a> 可直接拉进项目组群聊，也能配合 <a class="app-jump" href="../library-of-ai/">友AI之馆 ↗</a> 与 <a class="app-jump" href="../echoes-of-ai/">AI的回响 ↗</a> 使用。',
      ],
      mixNo: [
        "<strong>一个身份同时勾了官方账号和 API 账号：</strong>前一个用不了时（比如额度用完）会自动换到后一个，可能因此产生 API 费用。不想混用，就在这个身份的供给设置里切到「仅用已勾选（锁定）」，只留一种。",
        "<strong>桌面 GUI 宿主暂不支持强拆多开目录：</strong>按身份隔离登录目录适用于 38 个官方适配器中的 <strong>27 款 CLI 引擎</strong>（如 Claude Code、Codex、OpenCode、Gemini CLI、Antigravity CLI、Qwen Code、Kimi、Trae 等）；Antigravity 桌面端、Windsurf 等 GUI 宿主请走本机原装登录或网关。",
        '<strong>单装 命途 不含 API Key 网关与按身份插件包：</strong>多供应商模型组需选搭 <a class="app-jump" href="../gate-of-ai/">万径通 ↗</a>，按多开身份单配 Skill/MCP 插件包需选搭 <a class="app-jump" href="../hand-of-ai/">AI之手 ↗</a>（原生默认身份自带跨引擎 Skills 软链与 MCP Vault 共享）。',
        "<strong>官方账号能同时开几个窗口，由服务商说了算：</strong>命途只把目录、登录状态和配置隔开，不会改变服务商的限制；要同时跑很多窗口，用 API 账号更合适。",
      ],
      libraryRows: [
        { id: "code", tags: "dev daily", name: "Claude Code · 写代码用", cat: "分类 · 研发", mine: "私人签：商城项目 · 常用主力" },
        { id: "vid", tags: "create daily", name: "Claude Code · 剪视频用", cat: "分类 · 创作", mine: "私人签：常用主力 · 配套浏览器 #2" },
        { id: "aud", tags: "dev", name: "Codex · 审代码用", cat: "分类 · 研发", mine: "私人签：走万径通 模型组" },
        { id: "doc", tags: "create", name: "OpenCode · 查资料写文档", cat: "分类 · 创作", mine: "私人签：写方案、查出处" },
      ],
      clonedRow: {
        id: "code-copy",
        tags: "dev",
        name: "Claude Code · 写代码用（副本）",
        cat: "分类 · 研发",
        mine: "干净派生 · 提示词与模型已带入，CLI 登录态与配套浏览器留空",
      },
      filterCount: {
        all: (n) => `全部 ${n} 个自定义身份`,
        dev: (n) => `研发类 · ${n} 个命中`,
        create: (n) => `创作类 · ${n} 个命中`,
        daily: (n) => `标有「常用主力」· ${n} 个命中`,
      },
      cloneUi: {
        idleNote: "点按钮体验：复制只带走配置与提示词，绝不拷走订阅登录态与 Cookie",
        idleBtn: "模拟复制「Claude Code · 写代码用」",
        doneNote: "已生成干净副本：模型与提示词已带入，CLI 订阅登录态与配套浏览器 Profile 数据已留空",
        doneBtn: "撤回模拟副本",
      },
      dlFolders: { dev: "编程研发", create: "视频与创作" },
      dlDoneIn: (folder) => `已归入「${folder}」✓`,
      forkMerge: {
        btnReady: "演示合并上游更新",
        btnDone: "已合并上游 v1.3（还原）",
        result:
          "上游 v1.3 补充了 2 条边界检查提示词 → 已干净合并进你的本地 Fork，你此前改好的个人语气、绑定的账号与所挂 Skill 全部原样保留。",
      },
      marketDownloads: [
        {
          id: "bundle-dev",
          typeClass: "market-type--pack",
          typeLabel: "多身份组合",
          name: "写代码 + 审代码双身份模板",
          desc: "一次导入「主力开发」与「独立审校」两套用途设定，各配各的模型就能并行，比如 Claude 写、DeepSeek 审",
          btn: "一键整组下载",
        },
        {
          id: "tpl-video",
          typeClass: "market-type--skill",
          typeLabel: "单个身份模板",
          name: "剪视频与分镜脚本身份模板",
          desc: "预设分镜拆解、时间轴节奏与字幕校对提示词，下载后自由绑定 Claude Code / Codex / OpenCode",
          btn: "下载身份模板",
        },
        {
          id: "tpl-docs",
          typeClass: "market-type--mcp",
          typeLabel: "单个身份模板",
          name: "深度调研与长文核校身份模板",
          desc: "自带出处核验与大纲整理规矩，选个擅长长文的模型就能用，和日常写代码的身份彻底分开",
          btn: "下载身份模板",
        },
      ],
      uploadWhat: {
        bundle: "写代码 + 审代码双身份组合（2 套用途提示词、默认模型与推理档位建议）",
        single: "Claude Code · 剪视频用（单个用途身份模板 · 提示词与模型建议，不含任何登录态）",
      },
      publishBtn: "模拟上传到公开市场",
      publishDone: "已发布到公开市场 ✓",
    },
    en: {
      multiPlate: {
        summary: "Works solo · Optionally add Gate of AI or Hand of AI",
        runningBadge: "Running Isolated",
        facetLabels: {
          standalone: "✓ Always Solo",
          gateway: "+ Gate of AI (Opt.)",
          hand: "+ Hand of AI (Opt.)",
        },
        cards: [
          {
            id: "coding",
            idx: "01",
            name: "Claude Code · For Coding",
            harness: "Claude Code",
            standalone: "Official account · Folder #1",
            gateway: "Optional API model group",
            hand: "Optional dev Skills",
            focusLog:
              "“Claude Code · For Coding”: works solo with your official account and its own coding prompt and reasoning effort; optionally pair Gate of AI for API model groups, Hand of AI for dev Skills, or both.",
          },
          {
            id: "video",
            idx: "02",
            name: "Claude Code · For Video Editing",
            harness: "Claude Code",
            standalone: "Own prompt · Folder #2 (+ Browser #2)",
            gateway: "Optional DeepSeek API",
            hand: "Optional editing Skills",
            focusLog:
              "“Claude Code · For Video Editing”: the same Claude Code CLI, but with its own folder, sessions, and prompt, so both terminals can stay open without overwriting each other. Want a different model here? Pair Gate of AI and connect an API model group.",
          },
          {
            id: "audit",
            idx: "03",
            name: "Codex · Independent Review",
            harness: "Codex",
            standalone: "Official account · Folder #3",
            gateway: "Optional API model group",
            hand: "Optional test Skills",
            focusLog:
              "“Codex · Independent Review”: a model from another company is more likely to spot what the first one missed. Works solo with your official Codex account; optionally connect an API model group through Gate of AI, or mount audit Skills with Hand of AI.",
          },
        ],
        lensLogs: {
          all: "[All Combined] Green Always-Solo multi-open stays on, plus Gate of AI for API model groups and Hand of AI for per-identity Skills.",
          standalone: "[Solo Only] Install Path of AI alone to multi-open one Harness across isolated terminals with separate login folders, companion isolated browser profiles for clean OAuth & web access, and saved personal configs—no add-ons required.",
          gateway: "[Solo + Gate of AI] Multi-open isolation stays active (green); adding Gate of AI lets chosen identities use API accounts and other companies' models while the rest stay on official accounts.",
          hand: "[Solo + Hand of AI] Multi-open isolation stays active (green); adding Hand of AI lets each multi-open identity carry its own Skill & MCP pack.",
        },
        waveLog: "All 3 identities are running side by side, each with its own folder, sign-in, and prompts. Add Gate of AI or Hand of AI whenever you need them.",
      },
      presets: {
        coding: {
          id: "coding",
          idx: "C",
          name: "For Coding",
          chipName: "Coding",
          badge: "Task · Engineering",
          defaultHarness: "claude",
          defaultLogin: "isolated",
          model: "Primary Coding Model · High",
          prompt: "Clarify module boundaries and impact first, then deliver minimal reversible code with tests",
          accountTag: "Separate Sign-In · Isolated Folder #1",
        },
        video: {
          id: "video",
          idx: "V",
          name: "For Video Editing",
          chipName: "Video",
          badge: "Task · Video Editing",
          defaultHarness: "claude",
          defaultLogin: "isolated",
          model: "Multimodal Creative Model · Medium",
          prompt: "Break footage into storyboard beats, pacing cues, and subtitle timecodes for clean edits",
          accountTag: "Separate Sign-In · Isolated Folder #2",
        },
        docs: {
          id: "docs",
          idx: "D",
          name: "For Research & Docs",
          chipName: "Docs",
          badge: "Task · Research",
          defaultHarness: "opencode",
          defaultLogin: "isolated",
          model: "Editorial & Research Model · Medium",
          prompt: "Cross-check primary sources and numbers first, then structure a crisp readable brief",
          accountTag: "Separate Sign-In · Isolated Folder #3",
        },
      },
      harnesses: {
        claude: "Claude Code",
        codex: "Codex",
        opencode: "OpenCode",
      },
      harnessWebHint: {
        claude: "OAuth web sign-in · claude.ai / quota console",
        codex: "OAuth web sign-in · chatgpt.com / usage page",
        opencode: "OAuth web sign-in · linked web / GitHub",
      },
      logins: {
        isolated: {
          short: "Signs in separately",
          noteHtml:
            "<strong>Separate Sign-In:</strong> Dedicated CLI login folder for isolated terminals, plus a companion external browser profile (separate <code>--user-data-dir</code>) for clean OAuth sign-in and web-app access without touching everyday Chrome.",
          roomBoundaryTerminal: "Dedicated isolated CLI login folder · Runs side by side with other terminals, zero clashes",
          roomBoundaryBrowser: "Strictly for clean OAuth web sign-in & this account's web chat/console—does not run CLI, everyday Chrome untouched",
        },
        native: {
          short: "Native Default Login",
          noteHtml:
            "<strong>Native Default:</strong> Reuses your existing local CLI sign-in in the terminal with zero extra auth steps (still applies this identity's model & prompt); switch to Separate Sign-In to keep it apart from your usual login.",
          roomBoundaryTerminal: "Reuses native default CLI login inside the terminal with this task's model & prompt",
          roomBoundaryBrowser: "Opens an isolated external browser profile for web access (Chrome untouched); switch to Separate Sign-In to keep it apart from your usual login",
        },
      },
      mockText: {
        kvName: "Task Identity",
        kvModel: "Model & Reasoning",
        kvAccount: "Solo Login Folder",
        kvPrompt: "Personal Prompt",
        statusGuide: (hName, idName) => `Selected “${hName} · ${idName}” — launch an isolated terminal to work, or pop open its companion browser`,
        runningCount: (t, b) => {
          if (t > 0 && b > 0) return `${t} ${t === 1 ? "terminal" : "terminals"} + ${b} ${b === 1 ? "browser" : "browsers"}`;
          if (t > 0) return `${t} isolated ${t === 1 ? "terminal" : "terminals"}`;
          if (b > 0) return `${b} companion ${b === 1 ? "browser" : "browsers"}`;
          return "0 windows";
        },
        titleActive: (t, b) => {
          if (t > 0 && b > 0) return `${t} Isolated ${t === 1 ? "Terminal" : "Terminals"} + ${b} Companion ${b === 1 ? "Browser" : "Browsers"}`;
          if (t > 0) return `${t} Isolated ${t === 1 ? "Terminal" : "Terminals"} Running Side by Side`;
          if (b > 0) return `${b} Companion Browser ${b === 1 ? "Profile" : "Profiles"} Open`;
          return "No active demo windows";
        },
        sameClientMsg: (clientName, count) => `${count} separate ${clientName} isolated terminals running concurrently without clashes`,
        multiClientMsg: (t, b) => {
          if (t > 0) return `${t} isolated ${t === 1 ? "terminal" : "terminals"} reading separate login folders`;
          if (b > 0) return "Companion browser profile open for clean OAuth sign-in & web-app access";
          return "Click Open Isolated Terminal to spin up your first CLI instance";
        },
        pillActive: (t, b) => {
          if (t > 0 && b > 0) return `${t} CLI · ${b} Browser`;
          if (t > 0) return `${t} CLI · 0 Clash`;
          if (b > 0) return `${b} Browser · 0 Cookie Leak`;
          return "Idle";
        },
        modeTerminal: "Isolated Terminal · CLI",
        modeBrowser: "Companion Browser Profile",
        browserCardSuffix: "Companion Browser",
        profileDirLabel: "Isolated --user-data-dir",
        closeTitle: "Close this demo window",
        emptyRooms: "All demo windows closed—click Open Isolated Terminal to launch a CLI instance, or open Companion Browser for clean OAuth sign-in & web access.",
        footRooms: (t, b) => {
          if (t >= 2 && b >= 1) {
            return `${t} isolated terminals running CLI work side by side + ${b} companion browser profile keeping OAuth & web cookies off everyday Chrome.`;
          }
          if (t >= 2) {
            return `${t} isolated CLI terminals running side by side, each with its own folder, sessions, and prompt; click Companion Browser anytime you need clean OAuth login or web-app access.`;
          }
          return "Pick another task (e.g., For Video Editing) and click Open Isolated Terminal to see one Claude Code multi-open cleanly.";
        },
        bridgeReady: "Multi-Open",
        bridgeLaunching: "Opening Terminal",
        bridgeBrowser: "Opening Browser",
      },
      comboBuilder: {
        leftHeading: "Capabilities active right now (solo core stays on across every setup)",
        rightHeading: "How two multi-open Claude Code instances run in this setup",
        badges: {
          solo: "Active: Path of AI Only (No add-ons selected)",
          gateOnly: "Active: Path of AI + Gate of AI (No Hand of AI required)",
          handOnly: "Active: Path of AI + Hand of AI (No Gate of AI required)",
          both: "Active: Path of AI + Gate of AI + Hand of AI (All 3 paired)",
        },
        alwaysBlock: {
          title: "Path of AI · Always on whether solo or paired",
          pill: "Solo & Paired",
          body: "38 official adapters (27-CLI isolated-folder multi-open), live Identity Usage ledger, companion external browser profiles for clean OAuth sign-in, native default Pure Isolation & cross-engine Skills/MCP sharing, clean cloning, and pure-character Market templates.",
        },
        gateBlock: {
          title: "Optional: Gate of AI · API model groups per identity",
          pillOn: "Enabled · Works without Hand of AI",
          pillOff: "Off · Toggle above to preview",
          bodyOn: "Connect chosen identities to an API model group. Line up several API accounts and the next one takes over when one is rate-limited, while other identities stay on official accounts. You choose which accounts each identity may use.",
          bodyOff: "Without Gate of AI, identities sign in with official accounts as usual; add Gate of AI on its own anytime you want API keys and model groups.",
          linkLabel: "Explore Gate of AI (Model Gateway) →",
          linkHref: "../gate-of-ai/",
        },
        handBlock: {
          title: "Optional: Hand of AI · Distinct Skills & MCPs per identity",
          pillOn: "Enabled · Works without Gate of AI",
          pillOff: "Off · Toggle above to preview",
          bodyOn: "Equip each multi-open identity with its own Skill & MCP pack—coding tools stay in Coding, editing tools stay in Video Editing, with zero context waste.",
          bodyOff: "Without Hand of AI, you still get multi-open isolation and a saved prompt per identity; add Hand of AI on its own anytime you want per-identity Skill packs.",
          linkLabel: "Explore Hand of AI (Skills & MCPs) →",
          linkHref: "../hand-of-ai/",
        },
        previewCards: {
          codingTitle: "Claude Code · For Coding (Folder #1)",
          videoTitle: "Claude Code · For Video Editing (Folder #2)",
          baseCoding: "High reasoning · Coding prompt",
          baseVideo: "Medium · CLI Folder #2 + Companion Browser #2 (OAuth/Web)",
          subCoding: "Official account · CLI Folder #1 (+ Companion Browser #1)",
          gateCoding: "Gate of AI: API model group, next account if one is rate-limited",
          gateVideo: "No gateway, stays on the official account",
          handCodingOn: "Hand of AI: Dev & audit Skill pack",
          handVideoOn: "Hand of AI: Video & editing Skill pack",
          handOff: "Native tools only (Hand of AI not installed)",
        },
        notes: {
          solo: {
            kind: "insight",
            title: "Complete on its own—zero companion apps required",
            body: "Two Claude Code instances each have their own folder and prompt, so they can work at the same time. Add Gate of AI alone later for API model groups, or Hand of AI alone for per-identity Skills—existing identities carry straight over.",
          },
          gateOnly: {
            kind: "limit",
            title: "Paired with Gate of AI only (no Hand of AI needed) · Watch API costs",
            body: "Coding can use an API model group while Video Editing stays on your official account. If one identity has both an official account and API accounts checked, it moves on to the next when the first can't be used, which can lead to API charges. To avoid that, switch it to Selected Only (Locked) and leave just one kind checked.",
          },
          handOnly: {
            kind: "insight",
            title: "Paired with Hand of AI only (no Gate of AI needed) · Multi-open + distinct Skills",
            body: "No API keys or gateways needed: Coding and Video Editing simply get completely separate Skill & MCP packs.",
          },
          both: {
            kind: "limit",
            title: "All 3 paired: Multi-open + model groups + per-identity Skills",
            body: "Some identities use API model groups, others stay on official accounts, and each can carry its own Skill pack. Check the accounts an identity may use in its supply settings, and bring any of them into As AI Has Written groups anytime.",
          },
        },
      },
      mixYes: [
        "<strong>Several identities on one tool:</strong> Run two Claude Code terminals side by side, one for coding and one for video editing. Folders, sessions, prompts, and web sign-ins stay separate, so nothing gets overwritten.",
        '<strong>Different account sources for different identities:</strong> Coding goes through an API model group in <a class="app-jump" href="../gate-of-ai/">Gate of AI ↗</a> while video editing stays on your official account.',
        '<strong>Distinct Hand of AI Skill packs per identity:</strong> Pair <a class="app-jump" href="../hand-of-ai/">Hand of AI ↗</a> to mount coding Skills on one instance and editing Skills on another with zero context bleed.',
        '<strong>Reuse across the Hikoo suite:</strong> Identities built solo plug directly into <a class="app-jump" href="../as-ai-has-written/">As AI Has Written ↗</a> groups, <a class="app-jump" href="../library-of-ai/">Library of AI ↗</a> workspaces, and <a class="app-jump" href="../echoes-of-ai/">Echoes of AI ↗</a> history.',
      ],
      mixNo: [
        "<strong>One identity with both official and API accounts checked:</strong> When the first can't be used (say its quota has run out), the identity moves on to the next, which can lead to API charges. To keep them apart, switch the identity to Selected Only (Locked) in its supply settings and leave just one kind checked.",
        "<strong>Desktop GUI hosts cannot be force-split into multi-open folders:</strong> Isolated login folders apply to <strong>27 CLI engines</strong> across 38 official adapters (Claude Code, Codex, OpenCode, Gemini CLI, Antigravity CLI, Qwen Code, Kimi, Trae, and more); GUI hosts like Antigravity Desktop or Windsurf use Native Login or Gateways.",
        '<strong>Solo Path of AI excludes API-key gateways & per-identity plugin packs:</strong> Optionally add <a class="app-jump" href="../gate-of-ai/">Gate of AI ↗</a> for model groups or <a class="app-jump" href="../hand-of-ai/">Hand of AI ↗</a> for per-identity Skill/MCP packs (native defaults already include cross-engine Skills symlink & MCP Vault sharing).',
        "<strong>How many windows an official account may run is up to the provider:</strong> Path of AI separates folders, sign-ins, and settings; it doesn't change a provider's limits. To run many windows at once, API accounts are a better fit.",
      ],
      libraryRows: [
        { id: "code", tags: "dev daily", name: "Claude Code · For Coding", cat: "Dev", mine: "Tags: Shop Project · Daily Driver" },
        { id: "vid", tags: "create daily", name: "Claude Code · For Video Editing", cat: "Creative", mine: "Tags: Daily Driver · Companion Browser #2" },
        { id: "aud", tags: "dev", name: "Codex · Independent Review", cat: "Dev", mine: "Tags: Gate of AI Model Group" },
        { id: "doc", tags: "create", name: "OpenCode · Research & Docs", cat: "Creative", mine: "Tags: Proposals · Source Checks" },
      ],
      clonedRow: {
        id: "code-copy",
        tags: "dev",
        name: "Claude Code · For Coding (Copy)",
        cat: "Dev",
        mine: "Clean branch · Prompt & model copied; CLI session & browser profile blank",
      },
      filterCount: {
        all: (n) => `All ${n} custom identities`,
        dev: (n) => `Dev · ${n} matched`,
        create: (n) => `Creative · ${n} matched`,
        daily: (n) => `Daily Drivers · ${n} matched`,
      },
      cloneUi: {
        idleNote: "Try clean cloning: copies config & prompt only, never subscription sessions or cookies",
        idleBtn: "Clone “Claude Code · For Coding”",
        doneNote: "Clean branch created: model & prompt copied; CLI subscription session and companion browser profile kept blank",
        doneBtn: "Remove Demo Clone",
      },
      dlFolders: { dev: "Coding & Dev", create: "Video & Creative" },
      dlDoneIn: (folder) => `Filed in “${folder}” ✓`,
      forkMerge: {
        btnReady: "Simulate Upstream Merge",
        btnDone: "Merged Upstream v1.3 (Reset)",
        result:
          "Upstream v1.3 added 2 edge-case review prompts → cleanly merged into your local Fork while preserving your custom tone, account settings, and mounted Skills.",
      },
      marketDownloads: [
        {
          id: "bundle-dev",
          typeClass: "market-type--pack",
          typeLabel: "Multi-Identity Bundle",
          name: "Coding + Independent Review Duo",
          desc: "Import primary coding and strict code-review task setups together and run them side by side on different models, say Claude writing and DeepSeek reviewing",
          btn: "Download Bundle",
        },
        {
          id: "tpl-video",
          typeClass: "market-type--skill",
          typeLabel: "Single Template",
          name: "Video Editing & Storyboard Template",
          desc: "Preset storyboard pacing and subtitle workflow prompts—bind freely to local Claude Code, Codex, or OpenCode",
          btn: "Download Template",
        },
        {
          id: "tpl-docs",
          typeClass: "market-type--mcp",
          typeLabel: "Single Template",
          name: "Deep Research & Fact-Check Template",
          desc: "Citation-checking and crisp outline rules—pick a model that's good at long documents and keep it apart from your coding identity",
          btn: "Download Template",
        },
      ],
      uploadWhat: {
        bundle: "Coding + Independent Review Duo (2 task prompts, default models & reasoning hints)",
        single: "Claude Code · For Video Editing (Single task template · prompt & model hints only, zero sessions)",
      },
      publishBtn: "Simulate Public Upload",
      publishDone: "Published to Public Market ✓",
    },
  };

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  let activeLens = "all";
  let focusedCardIdx = 0;
  let plateLogMode = "lens"; // "lens" | "focus" | "wave"
  let platePaused = false;
  let plateTimer = null;
  const waveTimers = [];

  // Chapter 1: Standalone Multi-Open Workbench
  let draft = {
    id: "coding",
    harness: "claude",
    login: "isolated",
  };
  let nextRoomUid = 3;
  let activeRooms = [
    { uid: 1, id: "coding", harness: "claude", login: "isolated", mode: "terminal", fresh: false },
    { uid: 2, id: "video", harness: "claude", login: "isolated", mode: "terminal", fresh: false },
  ];
  let pulseTimer = null;

  // Chapter 2: Optional Pairing Switches (None / Gate OR Hand / Both)
  let withGate = false;
  let withHand = false;

  // Chapter 3: Clean Clone & Marketplace
  let activeRoleFilter = "all";
  let hasCloned = false;
  let activeMarketMode = "download";
  let activeDlFolder = "dev";
  const downloadedFolders = new Map();
  let forkMerged = false;
  let activeUploadKind = "bundle";
  let publishedOnce = false;

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function langData() {
    return DATA[getCurrentLang() === "en" ? "en" : "zh"];
  }

  /* ------------------------------------------------------------------------
     1. Cover Live Multi-Open Plate + Right Capability Lens Rail
     ------------------------------------------------------------------------ */
  function renderMultiPlate(animateLog = false, pulseIdx = -1) {
    const mp = langData().multiPlate;
    const plate = document.getElementById("multi-plate");
    if (plate) plate.dataset.lens = activeLens;

    document.querySelectorAll("[data-lens-btn]").forEach((btn) => {
      const active = btn.dataset.lensBtn === activeLens;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const listEl = document.getElementById("multi-cards");
    if (listEl) {
      listEl.innerHTML = mp.cards
        .map((card, idx) => {
          const isFocused = idx === focusedCardIdx;
          const isPulse = idx === pulseIdx;
          const cls = ["multi-card", isFocused ? "is-focused" : "", isPulse ? "is-pulsing" : ""].filter(Boolean).join(" ");
          return `<li>
            <button type="button" class="${cls}" data-multi-idx="${idx}" aria-pressed="${isFocused}">
              <div class="multi-card-top">
                <span class="multi-id">
                  <span class="multi-idx" aria-hidden="true">${card.idx}</span>
                  <strong class="multi-name">${card.name}</strong>
                  <span class="multi-harness">${card.harness}</span>
                </span>
                <span class="multi-state"><i></i>${mp.runningBadge}</span>
              </div>
              <div class="multi-facets">
                <span class="multi-facet" data-facet="standalone">
                  <span class="multi-facet-k">${mp.facetLabels.standalone}</span>
                  <span class="multi-facet-v">${card.standalone}</span>
                </span>
                <span class="multi-facet" data-facet="gateway">
                  <span class="multi-facet-k">${mp.facetLabels.gateway}</span>
                  <span class="multi-facet-v">${card.gateway}</span>
                </span>
                <span class="multi-facet" data-facet="hand">
                  <span class="multi-facet-k">${mp.facetLabels.hand}</span>
                  <span class="multi-facet-v">${card.hand}</span>
                </span>
              </div>
            </button>
          </li>`;
        })
        .join("");
    }

    const logEl = document.getElementById("multi-log");
    if (logEl) {
      let text = mp.lensLogs[activeLens] || mp.lensLogs.all;
      if (plateLogMode === "focus") {
        text = mp.cards[focusedCardIdx]?.focusLog || text;
      } else if (plateLogMode === "wave") {
        text = mp.waveLog;
      }
      logEl.textContent = text;
      if (animateLog) HikooMotion.blurSwap(logEl);
    }

    const sumEl = document.getElementById("multi-summary-pill");
    if (sumEl) sumEl.textContent = mp.summary;
  }

  function clearWaveTimers() {
    while (waveTimers.length) window.clearTimeout(waveTimers.pop());
  }

  function runParallelWave() {
    clearWaveTimers();
    plateLogMode = "wave";
    if (prefersReducedMotion()) {
      focusedCardIdx = 0;
      renderMultiPlate(true, -1);
      return;
    }
    [0, 1, 2].forEach((idx) => {
      waveTimers.push(
        window.setTimeout(() => {
          focusedCardIdx = idx;
          renderMultiPlate(idx === 0, idx);
        }, idx * 240)
      );
    });
  }

  function startPlateCycle() {
    window.clearInterval(plateTimer);
    if (prefersReducedMotion()) return;
    plateTimer = window.setInterval(() => {
      if (platePaused) return;
      focusedCardIdx = (focusedCardIdx + 1) % 3;
      if (plateLogMode === "wave") plateLogMode = "focus";
      renderMultiPlate(false, focusedCardIdx);
    }, 4600);
  }

  /* ------------------------------------------------------------------------
     2. Chapter 1: Standalone Multi-Open Parallel Workbench
     ------------------------------------------------------------------------ */
  function pulseBridge(mode = "terminal") {
    const bridge = document.getElementById("sync-bridge");
    const label = document.getElementById("sync-bridge-label");
    const mt = langData().mockText;
    if (!bridge) return;
    bridge.classList.remove("is-pulsing");
    void bridge.offsetWidth;
    bridge.classList.add("is-pulsing");
    if (label) label.textContent = mode === "browser" ? mt.bridgeBrowser : mt.bridgeLaunching;
    window.clearTimeout(pulseTimer);
    pulseTimer = window.setTimeout(() => {
      bridge.classList.remove("is-pulsing");
      if (label) label.textContent = langData().mockText.bridgeReady;
    }, 850);
  }

  function renderDraftPanel() {
    const d = langData();
    const idInfo = d.presets[draft.id];
    const loginInfo = d.logins[draft.login];
    const hName = d.harnesses[draft.harness];
    const mt = d.mockText;

    document.querySelectorAll("[data-mock-id]").forEach((btn) => {
      const active = btn.dataset.mockId === draft.id;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll("[data-draft-harness]").forEach((btn) => {
      const active = btn.dataset.draftHarness === draft.harness;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll("[data-draft-login]").forEach((btn) => {
      const active = btn.dataset.draftLogin === draft.login;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const badge = document.getElementById("mock-id-badge");
    if (badge) badge.textContent = idInfo.badge;

    const accountDetail = draft.login === "isolated" ? idInfo.accountTag : loginInfo.short;
    const kv = document.getElementById("mock-draft-summary");
    if (kv) {
      kv.innerHTML = [
        [mt.kvName, `${hName} · ${idInfo.name}`],
        [mt.kvModel, idInfo.model],
        [mt.kvAccount, accountDetail],
        [mt.kvPrompt, idInfo.prompt],
      ]
        .map(([k, v]) => `<li><span class="mock-kv-k">${k}</span><span class="mock-kv-v">${v}</span></li>`)
        .join("");
    }

    const note = document.getElementById("mock-login-note");
    if (note) note.innerHTML = loginInfo.noteHtml;

    const status = document.getElementById("mock-hand-status");
    if (status) status.textContent = mt.statusGuide(hName, idInfo.name);

    HikooMotion.syncSlider(document.querySelector(".mock-scene-bar"));
    document.querySelectorAll(".mock-target-tabs[data-slide-pill]").forEach((el) => HikooMotion.syncSlider(el));
  }

  function renderParallelDesktop(animate = false) {
    const d = langData();
    const mt = d.mockText;
    const count = activeRooms.length;
    const terminalRooms = activeRooms.filter((rm) => rm.mode === "terminal");
    const browserRooms = activeRooms.filter((rm) => rm.mode === "browser");
    const tCount = terminalRooms.length;
    const bCount = browserRooms.length;

    const countByHarness = new Map();
    terminalRooms.forEach((rm) => {
      countByHarness.set(rm.harness, (countByHarness.get(rm.harness) || 0) + 1);
    });
    let sameClientEntry = null;
    for (const [hKey, c] of countByHarness.entries()) {
      if (c >= 2) {
        sameClientEntry = [hKey, c];
        break;
      }
    }

    const win = document.getElementById("mock-client-window");
    if (win) {
      win.dataset.clientStyle = terminalRooms[0]?.harness || activeRooms[0]?.harness || draft.harness;
      if (animate) {
        win.classList.remove("is-receiving");
        void win.offsetWidth;
        win.classList.add("is-receiving");
        window.setTimeout(() => win.classList.remove("is-receiving"), 600);
      }
    }

    const countEl = document.getElementById("mock-running-count");
    if (countEl) countEl.textContent = mt.runningCount(tCount, bCount);

    const titleEl = document.getElementById("mock-client-title");
    if (titleEl) titleEl.textContent = mt.titleActive(tCount, bCount);

    const subEl = document.getElementById("mock-client-sub");
    if (subEl) {
      subEl.textContent = sameClientEntry
        ? mt.sameClientMsg(d.harnesses[sameClientEntry[0]], sameClientEntry[1])
        : mt.multiClientMsg(tCount, bCount);
    }

    const pillEl = document.getElementById("mock-client-pill");
    if (pillEl) pillEl.textContent = mt.pillActive(tCount, bCount);

    const listEl = document.getElementById("parallel-rooms-list");
    if (listEl) {
      if (!count) {
        listEl.innerHTML = `<li class="parallel-empty">${mt.emptyRooms}</li>`;
      } else {
        listEl.innerHTML = activeRooms
          .map((rm) => {
            const idInfo = d.presets[rm.id];
            const loginInfo = d.logins[rm.login];
            const hName = d.harnesses[rm.harness];
            const isBrowser = rm.mode === "browser";
            const modeLabel = isBrowser ? mt.modeBrowser : mt.modeTerminal;
            const roomTitle = isBrowser ? `${idInfo.name} · ${mt.browserCardSuffix}` : `${hName} · ${idInfo.name}`;
            const metaPrimary = isBrowser ? mt.profileDirLabel : loginInfo.short;
            const metaSecondary = isBrowser ? d.harnessWebHint[rm.harness] : idInfo.model;
            const boundaryText = isBrowser ? loginInfo.roomBoundaryBrowser : loginInfo.roomBoundaryTerminal;
            const roomCls = [
              "parallel-room",
              isBrowser ? "is-browser" : "",
              !isBrowser && rm.login === "native" ? "is-native" : "",
              rm.fresh ? "is-fresh" : "",
            ]
              .filter(Boolean)
              .join(" ");
            return `<li class="${roomCls}">
              <div class="parallel-room-top">
                <span class="parallel-room-id">
                  <span class="multi-idx" aria-hidden="true">${idInfo.idx}</span>
                  <strong class="parallel-room-title">${roomTitle}</strong>
                  <span class="parallel-mode-pill">${modeLabel}</span>
                </span>
                <button type="button" class="parallel-close-btn" data-close-room="${rm.uid}" title="${mt.closeTitle}" aria-label="${mt.closeTitle}">×</button>
              </div>
              <div class="parallel-room-meta">
                <span><strong>${metaPrimary}</strong></span>
                <span>· ${metaSecondary}</span>
              </div>
              <div class="parallel-room-boundary">${boundaryText}</div>
            </li>`;
          })
          .join("");
      }
    }

    const footEl = document.getElementById("mock-client-foot");
    if (footEl) footEl.textContent = mt.footRooms(tCount, bCount);
  }

  function launchIsolatedRoom(mode) {
    const d = langData();
    const idInfo = d.presets[draft.id];
    const loginInfo = d.logins[draft.login];
    const isBrowser = mode === "browser";
    const modeChip = isBrowser ? d.mockText.modeBrowser : d.mockText.modeTerminal;

    activeRooms.forEach((rm) => {
      rm.fresh = false;
    });

    const existingIdx = activeRooms.findIndex((rm) => rm.id === draft.id && rm.harness === draft.harness && rm.mode === mode);
    const nextRoom = {
      uid: nextRoomUid++,
      id: draft.id,
      harness: draft.harness,
      login: draft.login,
      mode,
      fresh: true,
    };

    if (existingIdx >= 0) activeRooms.splice(existingIdx, 1);
    activeRooms.unshift(nextRoom);
    if (activeRooms.length > 4) activeRooms = activeRooms.slice(0, 4);

    pulseBridge(mode);
    const triggerBtn = document.getElementById(isBrowser ? "mock-launch-browser" : "mock-launch-terminal");
    const targetWin = document.getElementById("mock-client-window");
    if (triggerBtn && targetWin) {
      HikooMotion.launchFlyingChips(
        [triggerBtn],
        targetWin,
        isBrowser
          ? [`${idInfo.chipName} · Profile`, modeChip, "OAuth / Web"]
          : [`${d.harnesses[draft.harness]} · ${idInfo.chipName}`, modeChip, loginInfo.short]
      );
    }
    renderParallelDesktop(true);
  }

  /* ------------------------------------------------------------------------
     3. Chapter 2: Optional Pairing Switch Board (4 States) + Mix Rules Ledger
     ------------------------------------------------------------------------ */
  function renderSynergy(animate = false) {
    const d = langData();
    const cb = d.comboBuilder;
    const comboKey = withGate && withHand ? "both" : withGate ? "gateOnly" : withHand ? "handOnly" : "solo";

    const gateBtn = document.getElementById("toggle-with-gate");
    if (gateBtn) {
      gateBtn.classList.toggle("is-on", withGate);
      gateBtn.setAttribute("aria-checked", String(withGate));
    }
    const handBtn = document.getElementById("toggle-with-hand");
    if (handBtn) {
      handBtn.classList.toggle("is-on", withHand);
      handBtn.setAttribute("aria-checked", String(withHand));
    }

    const badge = document.getElementById("combo-state-badge");
    if (badge) badge.textContent = cb.badges[comboKey];

    const pc = cb.previewCards;
    const note = cb.notes[comboKey];
    const panel = document.getElementById("synergy-panel");
    if (panel) {
      panel.innerHTML = `
        <div class="synergy-col synergy-col--left">
          <div class="synergy-col-head">
            <span class="folio-label">${cb.leftHeading}</span>
          </div>
          <ul class="synergy-list">
            <li class="is-always">
              <div class="synergy-cap-head">
                <strong>${cb.alwaysBlock.title}</strong>
                <span class="synergy-cap-pill">${cb.alwaysBlock.pill}</span>
              </div>
              <span>${cb.alwaysBlock.body}</span>
            </li>
            <li class="${withGate ? "is-addon-on" : "is-addon-off"}">
              <div class="synergy-cap-head">
                <strong>${cb.gateBlock.title}</strong>
                <span class="synergy-cap-pill">${withGate ? cb.gateBlock.pillOn : cb.gateBlock.pillOff}</span>
              </div>
              <span>${withGate ? cb.gateBlock.bodyOn : cb.gateBlock.bodyOff}</span>
              <div><a class="synergy-cap-jump" href="${cb.gateBlock.linkHref}">${cb.gateBlock.linkLabel}</a></div>
            </li>
            <li class="${withHand ? "is-addon-on" : "is-addon-off"}">
              <div class="synergy-cap-head">
                <strong>${cb.handBlock.title}</strong>
                <span class="synergy-cap-pill">${withHand ? cb.handBlock.pillOn : cb.handBlock.pillOff}</span>
              </div>
              <span>${withHand ? cb.handBlock.bodyOn : cb.handBlock.bodyOff}</span>
              <div><a class="synergy-cap-jump" href="${cb.handBlock.linkHref}">${cb.handBlock.linkLabel}</a></div>
            </li>
          </ul>
          <div class="synergy-actions">
            <a class="rule-link" href="#one-more-thing">${getCurrentLang() === "en" ? "One more thing: See flagship app As AI Has Written ↓" : "One more thing：直接看完整主应用「如AI所书」↓"}</a>
          </div>
        </div>
        <div class="synergy-col">
          <div class="synergy-col-head">
            <span class="folio-label">${cb.rightHeading}</span>
          </div>
          <ul class="synergy-preview-cards">
            <li class="synergy-preview-card">
              <div class="synergy-preview-top">
                <strong>${pc.codingTitle}</strong>
              </div>
              <div class="synergy-preview-tags">
                <span class="synergy-mini-tag synergy-mini-tag--base">${pc.baseCoding}</span>
                <span class="synergy-mini-tag ${withGate ? "synergy-mini-tag--addon" : "synergy-mini-tag--base"}">${withGate ? pc.gateCoding : pc.subCoding}</span>
                <span class="synergy-mini-tag ${withHand ? "synergy-mini-tag--addon" : "synergy-mini-tag--muted"}">${withHand ? pc.handCodingOn : pc.handOff}</span>
              </div>
            </li>
            <li class="synergy-preview-card">
              <div class="synergy-preview-top">
                <strong>${pc.videoTitle}</strong>
              </div>
              <div class="synergy-preview-tags">
                <span class="synergy-mini-tag synergy-mini-tag--base">${pc.baseVideo}</span>
                ${withGate ? `<span class="synergy-mini-tag synergy-mini-tag--base">${pc.gateVideo}</span>` : ""}
                <span class="synergy-mini-tag ${withHand ? "synergy-mini-tag--addon" : "synergy-mini-tag--muted"}">${withHand ? pc.handVideoOn : pc.handOff}</span>
              </div>
            </li>
          </ul>
          <ul class="synergy-list">
            <li class="${note.kind === "limit" ? "is-limit" : "is-insight"}">
              <strong>${note.title}</strong>
              <span>${note.body}</span>
            </li>
          </ul>
        </div>
      `;
      if (animate) HikooMotion.blurSwap(panel);
    }

    const yesList = document.getElementById("mix-yes-list");
    if (yesList) yesList.innerHTML = d.mixYes.map((html) => `<li>${html}</li>`).join("");

    const noList = document.getElementById("mix-no-list");
    if (noList) noList.innerHTML = d.mixNo.map((html) => `<li>${html}</li>`).join("");
  }

  /* ------------------------------------------------------------------------
     4. Chapter 3: Clean Cloning + Public Marketplace (Filing + Fork Merge)
     ------------------------------------------------------------------------ */
  function renderIdentityLibrary(animate = false) {
    const d = langData();
    const rows = hasCloned ? [...d.libraryRows, d.clonedRow] : [...d.libraryRows];
    const filtered = activeRoleFilter === "all" ? rows : rows.filter((r) => r.tags.split(" ").includes(activeRoleFilter));

    document.querySelectorAll("[data-role-filter]").forEach((btn) => {
      const active = btn.dataset.roleFilter === activeRoleFilter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const ledger = document.getElementById("identity-ledger");
    if (ledger) {
      ledger.innerHTML = filtered
        .map(
          (r) =>
            `<li><strong>${r.name}</strong><span class="ledger-cat">${r.cat}</span><span class="ledger-mine">${r.mine}</span></li>`
        )
        .join("");
      if (animate) HikooMotion.blurSwap(ledger);
    }

    const counter = document.getElementById("tag-count");
    if (counter) {
      const fn = d.filterCount[activeRoleFilter] || d.filterCount.all;
      counter.textContent = fn(filtered.length);
    }

    const note = document.getElementById("clone-status-note");
    if (note) note.textContent = hasCloned ? d.cloneUi.doneNote : d.cloneUi.idleNote;

    const btn = document.getElementById("btn-mock-clone");
    if (btn) btn.textContent = hasCloned ? d.cloneUi.doneBtn : d.cloneUi.idleBtn;

    HikooMotion.syncSlider(document.querySelector("[data-role-filter]")?.parentElement);
  }

  function renderMarket(animate = false) {
    const d = langData();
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
          const savedFolder = downloadedFolders.get(item.id);
          const done = Boolean(savedFolder);
          const label = done ? d.dlDoneIn(d.dlFolders[savedFolder] || d.dlFolders.dev) : item.btn;
          return `<li>
            <div class="market-item-main">
              <span class="market-type ${item.typeClass}">${item.typeLabel}</span>
              <strong>${item.name}</strong>
              <p>${item.desc}</p>
            </div>
            <button type="button" class="market-act-btn ${done ? "is-done" : ""}" data-dl-id="${item.id}" aria-pressed="${done}">
              ${label}
            </button>
          </li>`;
        })
        .join("");
    }

    const mergeBtn = document.getElementById("btn-fork-merge");
    const mergeRes = document.getElementById("fork-merge-result");
    if (mergeBtn) {
      mergeBtn.textContent = forkMerged ? d.forkMerge.btnDone : d.forkMerge.btnReady;
      mergeBtn.classList.toggle("is-done", forkMerged);
      mergeBtn.setAttribute("aria-pressed", String(forkMerged));
    }
    if (mergeRes) {
      mergeRes.hidden = !forkMerged;
      mergeRes.textContent = d.forkMerge.result;
    }

    document.querySelectorAll("[data-upload-kind]").forEach((btn) => {
      const active = btn.dataset.uploadKind === activeUploadKind;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const what = document.getElementById("upload-what");
    if (what) {
      what.textContent = d.uploadWhat[activeUploadKind];
      if (animate) HikooMotion.blurSwap(what);
    }

    const pub = document.getElementById("btn-mock-publish");
    if (pub) {
      pub.textContent = publishedOnce ? d.publishDone : d.publishBtn;
      pub.classList.toggle("is-done", publishedOnce);
      pub.setAttribute("aria-pressed", String(publishedOnce));
    }

    HikooMotion.syncSlider(document.querySelector(".market-mode-tabs"));
  }

  function renderAll() {
    renderMultiPlate(false, -1);
    renderDraftPanel();
    renderParallelDesktop(false);
    renderSynergy(false);
    renderIdentityLibrary(false);
    renderMarket(false);
    const bridgeLabel = document.getElementById("sync-bridge-label");
    if (bridgeLabel) bridgeLabel.textContent = langData().mockText.bridgeReady;
    HikooMotion.syncAllSliders();
  }

  /* ------------------------------------------------------------------------
     Event Bindings
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Cover Lens Rail
    document.querySelectorAll("[data-lens-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeLens = btn.dataset.lensBtn || "all";
        plateLogMode = "lens";
        renderMultiPlate(true, -1);
      });
    });

    // Cover Card Click
    document.getElementById("multi-cards")?.addEventListener("click", (e) => {
      const card = e.target.closest("[data-multi-idx]");
      if (!card) return;
      focusedCardIdx = Number(card.dataset.multiIdx) || 0;
      plateLogMode = "focus";
      renderMultiPlate(true, focusedCardIdx);
    });

    // Cover Controls
    document.getElementById("multi-wave-btn")?.addEventListener("click", runParallelWave);
    document.getElementById("multi-next-btn")?.addEventListener("click", () => {
      focusedCardIdx = (focusedCardIdx + 1) % 3;
      plateLogMode = "focus";
      renderMultiPlate(true, focusedCardIdx);
    });

    const plate = document.getElementById("multi-plate");
    if (plate) {
      plate.addEventListener("mouseenter", () => {
        platePaused = true;
      });
      plate.addEventListener("mouseleave", () => {
        platePaused = false;
      });
    }

    // Chapter 1: Multi-Open Controls
    document.querySelectorAll("[data-mock-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextId = btn.dataset.mockId;
        const preset = langData().presets[nextId];
        draft.id = nextId;
        if (preset) {
          draft.harness = preset.defaultHarness;
          draft.login = preset.defaultLogin;
        }
        renderDraftPanel();
      });
    });

    document.querySelectorAll("[data-draft-harness]").forEach((btn) => {
      btn.addEventListener("click", () => {
        draft.harness = btn.dataset.draftHarness;
        renderDraftPanel();
      });
    });

    document.querySelectorAll("[data-draft-login]").forEach((btn) => {
      btn.addEventListener("click", () => {
        draft.login = btn.dataset.draftLogin;
        renderDraftPanel();
      });
    });

    document.getElementById("mock-launch-terminal")?.addEventListener("click", () => launchIsolatedRoom("terminal"));
    document.getElementById("mock-launch-browser")?.addEventListener("click", () => launchIsolatedRoom("browser"));

    document.getElementById("parallel-rooms-list")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-close-room]");
      if (!btn) return;
      const uid = Number(btn.dataset.closeRoom);
      activeRooms = activeRooms.filter((rm) => rm.uid !== uid);
      renderParallelDesktop(false);
    });

    document.getElementById("btn-reset-rooms")?.addEventListener("click", () => {
      activeRooms = [
        { uid: nextRoomUid++, id: "coding", harness: "claude", login: "isolated", mode: "terminal", fresh: true },
        { uid: nextRoomUid++, id: "video", harness: "claude", login: "isolated", mode: "terminal", fresh: false },
      ];
      renderParallelDesktop(true);
    });

    // Chapter 2: Optional Pairing Toggles (Independent OR / AND Switches)
    document.getElementById("toggle-with-gate")?.addEventListener("click", () => {
      withGate = !withGate;
      renderSynergy(true);
    });
    document.getElementById("toggle-with-hand")?.addEventListener("click", () => {
      withHand = !withHand;
      renderSynergy(true);
    });

    // Chapter 3: Library Filters & Clean Clone
    document.querySelectorAll("[data-role-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeRoleFilter = btn.dataset.roleFilter;
        renderIdentityLibrary(true);
      });
    });

    document.getElementById("btn-mock-clone")?.addEventListener("click", () => {
      hasCloned = !hasCloned;
      renderIdentityLibrary(true);
    });

    // Chapter 3: Marketplace
    document.querySelectorAll("[data-market-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMarketMode = btn.dataset.marketMode;
        renderMarket(true);
      });
    });

    document.querySelectorAll("[data-dl-folder]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDlFolder = btn.dataset.dlFolder;
        renderMarket(false);
      });
    });

    document.getElementById("market-download-list")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-dl-id]");
      if (!btn) return;
      const id = btn.dataset.dlId;
      if (downloadedFolders.has(id)) downloadedFolders.delete(id);
      else downloadedFolders.set(id, activeDlFolder);
      renderMarket(false);
    });

    document.getElementById("btn-fork-merge")?.addEventListener("click", () => {
      forkMerged = !forkMerged;
      renderMarket(false);
    });

    document.querySelectorAll("[data-upload-kind]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeUploadKind = btn.dataset.uploadKind;
        publishedOnce = false;
        renderMarket(true);
      });
    });

    document.getElementById("btn-mock-publish")?.addEventListener("click", () => {
      publishedOnce = !publishedOnce;
      renderMarket(false);
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  function init() {
    registerPageCopy(PAGE_COPY);
    bindEvents();
    renderAll();
    startPlateCycle();
    window.addEventListener("hikoo:lang", renderAll);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}
