import { getCurrentLang, registerPageCopy } from "../assets/scripts/i18n.js";
import { HikooMotion } from "../assets/scripts/motion.js";

export const PAGE_COPY = {
    zh: {
      _title: "命途 · Path of AI — 同款 AI 拆出多个独立身份，多开不顶号",
      _description:
        "独立轻量工具 命途：内置 38 个官方引擎适配器（27 款 CLI 支持独立目录多开），将纯人物角色与底层账号彻底解耦，支持多账号与本机原生账号统一顺序池自动接力、身份用量监控、原生纯净隔离与跨引擎共享，并配独立终端与防串号浏览器；可按需选搭万径通或 AI之手。",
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
        lead: "原版只留一个默认位：不同订阅号来回顶掉、Cookie 互相覆盖，写代码和剪视频的配置全搅在一块，真让人心烦呀。",
        copy: '单装 命途 就够啦——内置 38 个官方引擎适配器（27 款 CLI 原生支持独立目录多开），将纯人物设定与底层账号解耦：支持多账号 + 本机原生账号编入统一顺序池与身份用量监控，各在隔离终端并行干活互不顶号；需要时再按需选搭 <a class="app-jump" href="../gate-of-ai/">万径通 ↗</a> 或 <a class="app-jump" href="../hand-of-ai/">AI之手 ↗</a>。',
        ctaPrimary: "试试多开隔离 →",
        ctaSecondary: "看真实窗口",
        a1n: "壹 · 38 引擎与顺序池",
        a1t: "38 个官方适配器（27 款 CLI 独立多开），多账号与原生账号纳入统一顺序池与身份用量总账。",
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
        leftNote: "单装即用 · 默认走订阅账号登录",
        idTabsAria: "选择要多开的用途身份",
        profileHead: "该身份保存的个人配置",
        harnessLabel: "底层 AI",
        harnessAria: "选择目标 Harness",
        loginLabel: "单装登录",
        loginAria: "选择单装登录模式",
        loginIsolated: "独立订阅号（隔离）",
        loginNative: "沿用原生默认",
        btnTerminal: "新开隔离终端 →",
        btnBrowser: "配套隔离浏览器（登录/网页端）",
        bridge: "隔离多开",
        rightTitle: "本机并行运行中的独立窗口",
        roomsHeading: "隔离终端实例与配套浏览器（目录与 Cookie 互不覆盖）",
        resetRooms: "恢复默认 2 终端",
        footnote:
          "<strong>小提示：</strong>本地 CLI Harness 都在隔离终端里真正运行，配套隔离浏览器仅用于防串号 OAuth 网页登录与该账号的网页端访问；同时保留各本地 Harness 的只读默认身份兜底，若服务商限制同一账号双登，给不同身份登不同订阅号就能顺畅并行啦。",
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
        optGateSub: "按身份绑多供应商模型组",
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
          '同一款 AI 立刻变成多个互不干扰的独立身份：单装时各自登不同订阅号；再搭 <a class="app-jump" href="../gate-of-ai/">万径通 ↗</a> 或 <a class="app-jump" href="../hand-of-ai/">AI之手 ↗</a>，就能按身份分接模型组或专属插件包。',
        mapAfterN1Title: "写代码用（独立目录 #1）",
        mapAfterN1Sub: "独立工作订阅 · 选搭可切不断流模型组或研发包",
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
          "不想一个个挑插件拼装的话，翻开旗舰主应用「如AI所书」吧——五项能力合进同一本书，你建好的多开身份可以直接坐进项目组群聊接力分工，还有贴身秘书在手机端向你汇报哦。",
        omtP1: "五项能力原生合体，零拼装成本",
        omtP2: "多开身份进群聊自动分工接力、共享文档",
        omtP3: "首席秘书 + 9 个外部渠道随时直连",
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
        caption: "命途独立窗口实景 · 左侧默认与自定义身份，右侧详情配置",
        zoomBtn: "放大细看",
        notesAria: "真实界面三条导览注脚",
        notesLeft: "书签导览",
        notesRight: "悬停或点印记联动",
        pin1Aria: "位置 1",
        pin2Aria: "位置 2",
        pin3Aria: "位置 3",
        c1Title: "左侧 · 默认兜底与自定义多开（第一章）",
        c1Body: "顶部保留各类本地引擎的只读默认身份（支持一键纯净隔离与 Skills/MCP 跨引擎共享），下方并排陈列自定义多开身份。",
        c2Title: "右侧 · 纯人物配置、顺序池与选搭（第二章）",
        c2Body:
          '一站设好名称、模型与三路互斥供能（原装 / 顺序账号池 / 网关）；选搭 <a class="app-jump" href="../gate-of-ai/">万径通 ↗</a> 或 <a class="app-jump" href="../hand-of-ai/">AI之手 ↗</a> 后可顺手绑模型组或挂载工具包。',
        c3Title: "顶栏引擎扫描、用量总账与市场模板（第三章）",
        c3Body: "一键扫描识别本机 38 款引擎适配器并查看身份用量余量；还可直接抱回公开市场纯人物模板自由微调。",
        lbTitle: "命途 · 独立小窗高清实景",
        lbClose: "合上 (ESC)",
        lbCap: "① 左侧：默认只读身份（纯净隔离/共享）与自定义多开　·　② 右侧：纯人物配置与三路供能　·　③ 顶栏引擎扫描、身份用量与市场模板",
      },
      interlude: {
        line1: "「同款 AI 也能分身有术呀。」",
        line2: "单装守好独立多开，按需再搭万径通 或 AI之手——各走各的路，谁都不串号。",
      },
      ch3: {
        folio: "第三章 · CLONE & MARKETPLACE",
        num: "叁",
        heading: "干净复制，也能市场淘模板。",
        lead: "顺手的身份想再分一个副号？点复制只带提示词和配置，绝不乱拷登录态；懒得自己攒就去公开市场抱现成模板回来改哦。",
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
        s2Title: "新建纯人物身份与顺序账号池",
        s2Body: '抱回公开市场纯人物模板或新建「写代码用」「剪视频用」等身份，绑定托管订阅或统一顺序账号池并在「身份用量」查看余量；选搭 <a class="app-jump" href="../gate-of-ai/">万径通 ↗</a> 或 <a class="app-jump" href="../hand-of-ai/">AI之手 ↗</a> 还能顺手绑模型组或工具包。',
        s2Flow: "新建纯人物身份 → 配统一顺序账号池与用量监控（可选挂网关或插件包）",
        s2Shot: "界面指引：在右侧详情页设置名称、底层引擎、统一顺序账号池与推理强度，并可按需挂载网关与工具。",
        s3Title: "点选身份，拉起隔离终端并行开工",
        s3Body: "选中任意身份一键拉起隔离终端（或切到内置 CLI 工作台），同款 AI 多窗并排干活互不顶号；需要 OAuth 网页授权或访问该账号网页端时，随时点开配套隔离浏览器，完全不碰日常 Chrome。",
        s3Flow: "选任意身份 → 拉起隔离终端多开（按需打开配套浏览器授权/网页端）",
        s3Shot: "界面指引：多个自定义身份的隔离终端并排运行，需要登录授权或看网页端额度时可独立拉起专属浏览器 Profile。",
        shotBadge: "操作流程 · STEP",
        brand: "命途 · Path of AI",
        tagline: "38 引擎适配器（27 款 CLI 独立多开）、纯人物解耦、统一顺序池与身份用量监控。",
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
        "Standalone tool Path of AI: 38 official harness adapters (27 CLI engines supporting isolated multi-open), persona-decoupled identities, unified sequential pools, live quota monitoring, native pure isolation & cross-engine sharing, and optional Gate/Hand pairing.",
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
        lead: "Native clients only give you one default slot—accounts keep kicking each other out and configs tangle together, right?",
        copy: 'Path of AI brings 38 official harness adapters (27 CLI engines with native isolated-folder multi-open) and decouples pure persona definitions from underlying credentials: combine managed accounts and native local logins into one unified sequential pool with live quota monitoring, running side by side in isolated terminals—then pair <a class="app-jump" href="../gate-of-ai/">Gate of AI ↗</a> or <a class="app-jump" href="../hand-of-ai/">Hand of AI ↗</a> anytime.',
        ctaPrimary: "Try Multi-Open →",
        ctaSecondary: "See Real Window",
        a1n: "I · 38 Adapters & Pools",
        a1t: "38 official adapters (27-CLI isolated multi-open), unified sequential account pools, and live quota ledger.",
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
        leftNote: "Standalone · Uses subscription login by default",
        idTabsAria: "Choose a task identity",
        profileHead: "Saved personal config for this identity",
        harnessLabel: "Harness",
        harnessAria: "Choose target harness",
        loginLabel: "Solo Login",
        loginAria: "Choose standalone login mode",
        loginIsolated: "Isolated Subscription",
        loginNative: "Native Default",
        btnTerminal: "Open Isolated Terminal →",
        btnBrowser: "Companion Browser (OAuth / Web)",
        bridge: "Multi-Open",
        rightTitle: "Concurrent Isolated Windows Running Locally",
        roomsHeading: "Isolated Terminals & Companion Browsers (Separate Folders & Cookies)",
        resetRooms: "Reset to 2 Terminals",
        footnote:
          "<strong>Quick note:</strong> Local CLI Harnesses always run inside isolated terminals; each identity's companion browser profile is strictly for clean OAuth web sign-in and that account's web apps—while preserving read-only native default identities as fallback.",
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
        optGateSub: "Bind failover model groups per identity",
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
          'One client expands into isolated identities: separate subscriptions solo, or add <a class="app-jump" href="../gate-of-ai/">Gate of AI ↗</a> / <a class="app-jump" href="../hand-of-ai/">Hand of AI ↗</a> for per-identity model groups and plugin packs.',
        mapAfterN1Title: "For Coding (Isolated Path #1)",
        mapAfterN1Sub: "Work sub · +Gate adds model groups, +Hand adds dev packs",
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
          "Skip piecing plugins together—open our flagship app As AI Has Written to unite all five tools natively. Your task identities sit together in project groups with shared docs and handoffs, backed by a chief secretary on 9 external channels.",
        omtP1: "All five standalone capabilities built in—zero assembly",
        omtP2: "Bring multi-open identities into group chats with shared docs",
        omtP3: "Chief secretary + 9 external channels always within reach",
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
        caption: "Real Path of AI window · Defaults & custom identities on the left, details on the right",
        zoomBtn: "Zoom In",
        notesAria: "Three interface guide callouts",
        notesLeft: "BOOKMARK GUIDE",
        notesRight: "Hover or click pins",
        pin1Aria: "Pin 1",
        pin2Aria: "Pin 2",
        pin3Aria: "Pin 3",
        c1Title: "Left · Read-only defaults & multi-open list (Chapter I)",
        c1Body: "Native read-only defaults stay safe at the top (with one-click Pure Isolation & cross-engine Skills/MCP sharing), above your custom identities.",
        c2Title: "Right · Pure persona config, pools & pairing (Chapter II)",
        c2Body:
          'Configure model, prompts, and 3-way mutually exclusive supply (Native / Sequential Pool / Gateway); pair <a class="app-jump" href="../gate-of-ai/">Gate of AI ↗</a> or <a class="app-jump" href="../hand-of-ai/">Hand of AI ↗</a> anytime.',
        c3Title: "Top bar Local Engines, Identity Usage & Market (Chapter III)",
        c3Body: "Scan local clients across 38 official adapters, inspect live quota balances, and adopt pure-character templates from the Marketplace.",
        lbTitle: "Path of AI · Full-Resolution Window",
        lbClose: "Close (ESC)",
        lbCap: "① Left: Defaults (Pure Isolation/Sharing) & multi-open  ·  ② Right: Persona & 3-way supply  ·  ③ Top bar Local Engines, Usage & Market",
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
        s2Title: "Create pure personas & sequential pools",
        s2Body: 'Adopt pure-character Marketplace templates or create Coding / Video identities backed by a unified sequential account pool and Identity Usage monitor; pair <a class="app-jump" href="../gate-of-ai/">Gate of AI ↗</a> or <a class="app-jump" href="../hand-of-ai/">Hand of AI ↗</a> anytime.',
        s2Flow: "Create pure persona → Unified sequential pool & quota ledger (optional Gate/Hand)",
        s2Shot: "Workflow guide: configure identity name, engine, sequential account pool, and reasoning effort on the right.",
        s3Title: "Pick any identity & launch isolated terminals",
        s3Body: "Launch isolated terminals (or the built-in CLI Bench) side by side so multiple instances of the same AI run cleanly without clashes; pop open its companion isolated browser anytime for clean OAuth sign-in without touching everyday Chrome.",
        s3Flow: "Pick identity → Launch isolated terminal (optional companion browser for OAuth/Web)",
        s3Shot: "Workflow guide: multiple custom identities running side by side in isolated terminals, with an optional companion browser profile for clean OAuth sign-in and web access.",
        shotBadge: "Workflow · STEP",
        brand: "Path of AI · 命途",
        tagline: "38 adapters (27-CLI isolated multi-open), pure persona decoupling, sequential pools & quota ledger.",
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
            standalone: "工作订阅号 · 独立目录 #1",
            gateway: "可选切「不断流模型组」",
            hand: "可选挂「研发审校」Skill",
            focusLog: "「Claude Code · 写代码用」：单装即可登工作订阅号并保存高推理提示词；若单搭万径通 可切不断流模型组，若单搭 AI之手 可挂研发 Skill，也可两者同搭。",
          },
          {
            id: "video",
            idx: "02",
            name: "Claude Code · 剪视频用",
            harness: "Claude Code",
            standalone: "个人订阅号 · 独立目录 #2（配浏览器 #2）",
            gateway: "保持个人订阅（可与网关混跑）",
            hand: "可选挂「剪辑素材」Skill",
            focusLog:
              "「Claude Code · 剪视频用」：与上面的写代码实例同属 Claude Code，拥有独立 CLI 登录目录 #2，并通过配套隔离浏览器 #2 完成个人订阅 OAuth 授权与网页端访问，和工作号终端并行互不顶号。",
          },
          {
            id: "audit",
            idx: "03",
            name: "Codex · 独立审校用",
            harness: "Codex",
            standalone: "审校订阅号 · 独立目录 #3",
            gateway: "可选绑模型组（互斥本地订阅）",
            hand: "可选挂「边界单测」Skill",
            focusLog: "「Codex · 独立审校用」：单装走独立订阅号即可使用；若额外装了万径通 可改绑模型组（单身份内与本地订阅互斥），若额外装了 AI之手 可单挂审校 Skill。",
          },
        ],
        lensLogs: {
          all: "【全景全搭】绿色「单装始终可用」的独立订阅号多开始终在线；叠加万径通可切不断流模型组，叠加AI之手可按身份单挂 Skill 与 MCP。",
          standalone: "【仅单装 · 订阅号多开】不装任何其他插件时，把同一款 AI 拆成多个独立身份，在隔离终端并排干活，并用配套隔离浏览器完成防串号 OAuth 登录与网页端访问即可顺畅使用。",
          gateway: "【单装 + 万径通（不装 AI之手）】前面的多开与独立订阅号照样可用（绿框常亮）；再叠加万径通，可按需让部分身份改走模型组，其余继续登订阅号混跑。",
          hand: "【单装 + AI之手（不装万径通）】前面的多开与独立订阅号照样可用（绿框常亮）；再叠加 AI之手，可在继续用订阅号多开的同时，给不同身份单挂不同 Skill 与 MCP。",
        },
        waveLog: "3 个用途身份已同时并排就位：单装即可靠不同订阅号互不顶号，后续可按需任选加装「万径通」或「AI之手」。",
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
          accountTag: "工作订阅号 · 独立配置目录 #1",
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
          accountTag: "个人订阅号 · 独立配置目录 #2",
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
          accountTag: "备用订阅号 · 独立配置目录 #3",
        },
      },
      harnesses: {
        claude: "Claude Code",
        codex: "Codex",
        opencode: "OpenCode",
      },
      harnessWebHint: {
        claude: "OAuth 网页授权 · claude.ai / 额度控制台",
        codex: "OAuth 网页授权 · chatgpt.com / 订阅管理",
        opencode: "OAuth 网页授权 · 关联网页 / GitHub 账号",
      },
      logins: {
        isolated: {
          short: "本身份独立订阅号",
          noteHtml:
            "<strong>单装隔离登录：</strong>该身份拥有专属 CLI 登录目录（隔离终端主力运行）；做订阅 OAuth 网页授权或访问该账号网页端时，会自动拉起专属外部浏览器 Profile，不覆写日常 Chrome Cookie。",
          roomBoundaryTerminal: "独立 CLI 登录目录隔离 · 可与同款 AI 其他身份的终端并排运行，互不顶号",
          roomBoundaryBrowser: "仅用于防串号 OAuth 网页授权及该账号网页端对话/控制台，不跑 CLI，绝不碰日常 Chrome Cookie",
        },
        native: {
          short: "沿用 Harness 原生默认",
          noteHtml:
            "<strong>沿用原生默认：</strong>在终端中直接复用电脑上该 AI 原有的默认 CLI 登录，零额外授权（仅套用该身份的模型与提示词）；要登不同订阅号多开请切回「独立订阅号」。",
          roomBoundaryTerminal: "在隔离终端复用原生默认 CLI 登录（带入本身份模型与提示词；多账号请切独立订阅号）",
          roomBoundaryBrowser: "以独立外部浏览器 Profile 打开该账号网页端（不碰日常 Chrome）；需账号隔离请切独立订阅号",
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
            return `已同时打开 ${t} 个隔离终端：单装靠不同订阅号即可并行干活；需要网页授权或看网页端额度时，可点左侧「配套隔离浏览器」。`;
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
          body: "内置 38 款引擎适配器（27 款 CLI 支持独立目录多开）、多账号与原生账号统一顺序池接力、身份用量总账、配套外部隔离浏览器防 OAuth 串号、只读默认身份一键纯净隔离与 Skills/MCP 跨引擎共享、干净复制与市场纯人物模板。",
        },
        gateBlock: {
          title: "选搭「万径通」· 按身份绑定跨供应商模型组",
          pillOn: "已启用 · 无需装 AI之手也能单独搭",
          pillOff: "未勾选 · 点击上方开关试搭",
          bodyOn: "可给部分身份切走不断流模型组，其余身份继续用订阅号（跨身份可混跑；同一身份内网关与本地订阅互斥，绝不静默回退）。",
          bodyOff: "不装万径通 时，所有身份照常走各家订阅账号登录（独立订阅号或原生默认）；需要 API Key 与不断流模型组时再单独装它即可。",
          linkLabel: "了解 万径通（模型网关）→",
          linkHref: "../gate-of-ai/",
        },
        handBlock: {
          title: "选搭「AI之手」· 每个多开身份单独配 Skill & MCP",
          pillOn: "已启用 · 无需装万径通也能单独搭",
          pillOff: "未勾选 · 点击上方开关试搭",
          bodyOn: "把原本 1 个 Harness 默认位拆成的多个多开身份，各自挂上完全不同的 Skill 与 MCP 插件包，写代码和剪视频彻底分家、不浪费上下文。",
          bodyOff: "不装 AI之手 时，照样可以用不同订阅号多开隔离并保存个人提示词；想给每个多开身份单配 Skill/MCP 插件包时再单独装它即可。",
          linkLabel: "了解 AI之手（Skill & MCP 管理）→",
          linkHref: "../hand-of-ai/",
        },
        previewCards: {
          codingTitle: "Claude Code · 写代码用（独立目录 #1）",
          videoTitle: "Claude Code · 剪视频用（独立目录 #2）",
          baseCoding: "高推理 · 代码规范提示词",
          baseVideo: "中推理 · 独立 CLI 目录 #2 + 配套浏览器 #2（授权/网页端）",
          subCoding: "工作订阅号 · 独立 CLI 目录 #1（配浏览器 #1）",
          gateCoding: "万径通：研发不断流模型组（互斥本地订阅）",
          gateVideo: "仍走个人订阅号（跨身份自由混用）",
          handCodingOn: "AI之手：单挂「研发与审校」Skill 包",
          handVideoOn: "AI之手：单挂「剪辑与素材」Skill 包",
          handOff: "沿用原生工具（未装 AI之手）",
        },
        notes: {
          solo: {
            kind: "insight",
            title: "只装 命途就已经完整好用",
            body: "两个 Claude Code 靠不同订阅号就能同时多开不顶号；以后哪天想用模型组就只加装「万径通」，想单独配 Skill 就只加装「AI之手」，建好的身份直接复用、零迁移成本。",
          },
          gateOnly: {
            kind: "limit",
            title: "只搭万径通（不用装 AI之手）· 注意单身份互斥",
            body: "写代码用切走模型组、剪视频用继续登个人订阅号，跨身份可混跑；但「写代码用」绑了网关后，就不再走本地 CLI 订阅登录，也不会悄悄回退到订阅号。",
          },
          handOnly: {
            kind: "insight",
            title: "只搭 AI之手（不用装万径通）· 订阅号多开 + 各自配 Skill",
            body: "继续只靠官方订阅号多开两个 Claude Code，不需要配置任何 API Key 或网关，就能让写代码和剪视频各自带着完全不同的 Skill 与 MCP。",
          },
          both: {
            kind: "limit",
            title: "三件同搭：多开隔离 + 模型组 + 专属 Skill 全解锁",
            body: "既能跨身份混用模型组与订阅号，又能给每个多开身份单配 Skill 包（记得同一身份内模型网关与本地订阅仍保持互斥）；日后也可直接拉进「如AI所书」多 AI 群聊。",
          },
        },
      },
      mixYes: [
        "<strong>同款 AI 多开不同订阅号：</strong>例如两个 Claude Code 分别在隔离终端登工作订阅号和个人订阅号并排干活，各自用配套隔离浏览器完成 OAuth 授权与网页端访问，互不顶号。",
        '<strong>不同身份混用「模型网关」和「订阅登录」：</strong>写代码身份走 <a class="app-jump" href="../gate-of-ai/">万径通 ↗</a> 模型组，剪视频身份继续登个人订阅号，完全兼容。',
        '<strong>每个多开身份单独挂载「AI之手」工具：</strong>搭配 <a class="app-jump" href="../hand-of-ai/">AI之手 ↗</a>，写代码挂研发 Skill 包，剪视频挂剪辑 Skill 包，彼此隔离互不干扰。',
        '<strong>建好的身份跨全系复用：</strong>单装建好的身份，日后上主应用 <a class="app-jump" href="../as-ai-has-written/">如AI所书 ↗</a> 可直接拉进项目组群聊，也能配合 <a class="app-jump" href="../library-of-ai/">友AI之馆 ↗</a> 与 <a class="app-jump" href="../echoes-of-ai/">AI的回响 ↗</a> 使用。',
      ],
      mixNo: [
        "<strong>同一个身份内，不能同时混用「模型网关」和「本地订阅登录」：</strong>优先级固定为 <code>模型网关 &gt; 托管账号/顺序池 &gt; 本机原装</code>；绑了网关就不再走本地 CLI 订阅登录，且绝不静默回退扣费。",
        "<strong>桌面 GUI 宿主暂不支持强拆多开目录：</strong>按身份隔离登录目录适用于 38 个官方适配器中的 <strong>27 款 CLI 引擎</strong>（如 Claude Code、Codex、OpenCode、Gemini CLI、Antigravity CLI、Qwen Code、Kimi、Trae 等）；Antigravity 桌面端、Windsurf 等 GUI 宿主请走本机原装登录或网关。",
        '<strong>单装 命途 不含 API Key 网关与按身份插件包：</strong>多供应商模型组需选搭 <a class="app-jump" href="../gate-of-ai/">万径通 ↗</a>，按多开身份单配 Skill/MCP 插件包需选搭 <a class="app-jump" href="../hand-of-ai/">AI之手 ↗</a>（原生默认身份自带跨引擎 Skills 软链与 MCP Vault 共享）。',
        "<strong>同一订阅账号受服务商并发限制时：</strong>若某家官方禁止同一个账号同时多窗口并发，给不同身份各绑独立账号或编入统一顺序账号池接力即可。",
      ],
      libraryRows: [
        { id: "code", tags: "dev daily", name: "Claude Code · 写代码用", cat: "分类 · 研发", mine: "私人签：工作订阅号 · 常用主力" },
        { id: "vid", tags: "create daily", name: "Claude Code · 剪视频用", cat: "分类 · 创作", mine: "私人签：个人订阅号 · 配套浏览器 #2" },
        { id: "aud", tags: "dev", name: "Codex · 审代码用", cat: "分类 · 研发", mine: "私人签：走万径通 模型组" },
        { id: "doc", tags: "create", name: "OpenCode · 查资料写文档", cat: "分类 · 创作", mine: "私人签：备用订阅号" },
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
          "上游 v1.3 补充了 2 条边界检查提示词 → 已干净合并进你的本地 Fork，你此前改好的个人语气、独立订阅号绑定与所挂 Skill 全部原样保留。",
      },
      marketDownloads: [
        {
          id: "bundle-dev",
          typeClass: "market-type--pack",
          typeLabel: "多身份组合",
          name: "写代码 + 审代码双身份模板",
          desc: "一次导入「主力开发」与「独立审校」两套用途设定，各自绑定不同订阅号或模型组即可并行",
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
          desc: "自带出处核验与大纲整理规矩，配上独立个人订阅号即可和日常编程工作号彻底分开",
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
            standalone: "Work sub · Folder #1",
            gateway: "Optional failover group",
            hand: "Optional dev Skills",
            focusLog:
              "“Claude Code · For Coding”: works solo on your work subscription with high reasoning; optionally pair Gate of AI alone for model groups, Hand of AI alone for dev Skills, or both.",
          },
          {
            id: "video",
            idx: "02",
            name: "Claude Code · For Video Editing",
            harness: "Claude Code",
            standalone: "Personal sub · Folder #2 (+ Browser #2)",
            gateway: "Stays on personal sub",
            hand: "Optional editing Skills",
            focusLog:
              "“Claude Code · For Video Editing”: runs the same Claude Code CLI in its own isolated login folder #2, using companion browser profile #2 for clean OAuth sign-in and web access—parallel with your work terminal, zero clashes.",
          },
          {
            id: "audit",
            idx: "03",
            name: "Codex · Independent Review",
            harness: "Codex",
            standalone: "Audit sub · Folder #3",
            gateway: "Optional model group",
            hand: "Optional test Skills",
            focusLog:
              "“Codex · Independent Review”: works solo on its own subscription; optionally bind a Gate of AI model group (mutually exclusive with local subscription) or mount Hand of AI audit Skills.",
          },
        ],
        lensLogs: {
          all: "[All Combined] Green Always-Solo multi-open & subscriptions stay on, plus Gate of AI model groups and Hand of AI per-identity Skills.",
          standalone: "[Solo Only] Install Path of AI alone to multi-open one Harness across isolated terminals with separate login folders, companion isolated browser profiles for clean OAuth & web access, and saved personal configs—no add-ons required.",
          gateway: "[Solo + Gate of AI] Your separate subscriptions & multi-open isolation stay active (green); adding Gate of AI lets chosen identities switch to failover model groups while others stay on subscriptions.",
          hand: "[Solo + Hand of AI] Your separate subscriptions & multi-open isolation stay active (green); adding Hand of AI lets each multi-open identity carry its own Skill & MCP pack.",
        },
        waveLog: "All 3 task identities running concurrently: ready solo on separate subscriptions, and freely extendable with Gate of AI or Hand of AI.",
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
          accountTag: "Work Subscription · Isolated Folder #1",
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
          accountTag: "Personal Subscription · Isolated Folder #2",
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
          accountTag: "Secondary Subscription · Isolated Folder #3",
        },
      },
      harnesses: {
        claude: "Claude Code",
        codex: "Codex",
        opencode: "OpenCode",
      },
      harnessWebHint: {
        claude: "OAuth web sign-in · claude.ai / quota console",
        codex: "OAuth web sign-in · chatgpt.com / billing",
        opencode: "OAuth web sign-in · linked web / GitHub",
      },
      logins: {
        isolated: {
          short: "Isolated Subscription",
          noteHtml:
            "<strong>Standalone Isolated Login:</strong> Dedicated CLI login folder for isolated terminals, plus a companion external browser profile (separate <code>--user-data-dir</code>) for clean OAuth sign-in and web-app access without touching everyday Chrome.",
          roomBoundaryTerminal: "Dedicated isolated CLI login folder · Runs side by side with other terminals, zero clashes",
          roomBoundaryBrowser: "Strictly for clean OAuth web sign-in & this account's web chat/console—does not run CLI, everyday Chrome untouched",
        },
        native: {
          short: "Native Default Login",
          noteHtml:
            "<strong>Native Default:</strong> Reuses your existing local CLI sign-in in the terminal with zero extra auth steps (still applies this identity's model & prompt); switch to Isolated Subscription for multi-account runs.",
          roomBoundaryTerminal: "Reuses native default CLI login inside the terminal with this task's model & prompt (switch to Isolated for separate accounts)",
          roomBoundaryBrowser: "Opens an isolated external browser profile for web access (Chrome untouched); switch to Isolated for separate account OAuth",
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
            return `${t} isolated CLI terminals running concurrently on separate subscriptions; click Companion Browser anytime you need clean OAuth login or web-app access.`;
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
          body: "38 official adapters (27-CLI isolated-folder multi-open), unified sequential account pools, live Identity Usage ledger, companion external browser profiles for clean OAuth sign-in, native default Pure Isolation & cross-engine Skills/MCP sharing, clean cloning, and pure-character Market templates.",
        },
        gateBlock: {
          title: "Optional: Gate of AI · Failover model groups per identity",
          pillOn: "Enabled · Works without Hand of AI",
          pillOff: "Off · Toggle above to preview",
          bodyOn: "Route chosen identities through cross-provider failover model groups while others keep subscriptions (mix freely across identities; mutually exclusive inside one identity).",
          bodyOff: "Without Gate of AI, identities run cleanly on official subscription logins; add Gate of AI on its own anytime you want API keys or failover model groups.",
          linkLabel: "Explore Gate of AI (Model Gateway) →",
          linkHref: "../gate-of-ai/",
        },
        handBlock: {
          title: "Optional: Hand of AI · Distinct Skills & MCPs per identity",
          pillOn: "Enabled · Works without Gate of AI",
          pillOff: "Off · Toggle above to preview",
          bodyOn: "Equip each multi-open identity with its own Skill & MCP pack—coding tools stay in Coding, editing tools stay in Video Editing, with zero context waste.",
          bodyOff: "Without Hand of AI, you still get full multi-subscription isolation and saved prompts; add Hand of AI on its own anytime you want per-identity Skill packs.",
          linkLabel: "Explore Hand of AI (Skills & MCPs) →",
          linkHref: "../hand-of-ai/",
        },
        previewCards: {
          codingTitle: "Claude Code · For Coding (Folder #1)",
          videoTitle: "Claude Code · For Video Editing (Folder #2)",
          baseCoding: "High reasoning · Coding prompt",
          baseVideo: "Medium · CLI Folder #2 + Companion Browser #2 (OAuth/Web)",
          subCoding: "Work sub · CLI Folder #1 (+ Companion Browser #1)",
          gateCoding: "Gate of AI: Failover model group (no local sub)",
          gateVideo: "Stays on personal sub (mixed across identities)",
          handCodingOn: "Hand of AI: Dev & audit Skill pack",
          handVideoOn: "Hand of AI: Video & editing Skill pack",
          handOff: "Native tools only (Hand of AI not installed)",
        },
        notes: {
          solo: {
            kind: "insight",
            title: "Complete on its own—zero companion apps required",
            body: "Two Claude Code instances already run cleanly on separate subscriptions. Add Gate of AI alone later for model groups, or Hand of AI alone for per-identity Skills—existing identities carry straight over.",
          },
          gateOnly: {
            kind: "limit",
            title: "Paired with Gate of AI only (no Hand of AI needed) · Single-identity rule",
            body: "Coding routes through a failover model group while Video Editing stays on your personal subscription—just remember that within one identity, gateway and local CLI subscription are mutually exclusive.",
          },
          handOnly: {
            kind: "insight",
            title: "Paired with Hand of AI only (no Gate of AI needed) · Subscriptions + distinct Skills",
            body: "Keep using official subscriptions with zero API keys or gateways while giving Coding and Video Editing completely separate Skill & MCP packs.",
          },
          both: {
            kind: "limit",
            title: "All 3 paired: Multi-open + model groups + per-identity Skills",
            body: "Mix gateway and subscription across identities while mounting distinct Skill packs on each (single-identity gateway vs. subscription mutual exclusion still applies)—and plug directly into As AI Has Written groups anytime.",
          },
        },
      },
      mixYes: [
        "<strong>Multiple subscriptions on one AI:</strong> Run two Claude Code terminals side by side on work and personal subscriptions in isolated folders, each using its own companion browser profile for clean OAuth sign-in and web access.",
        '<strong>Mix Gate of AI & subscriptions across identities:</strong> Route your coding identity through a <a class="app-jump" href="../gate-of-ai/">Gate of AI ↗</a> failover model group while video editing stays on a personal subscription.',
        '<strong>Distinct Hand of AI Skill packs per identity:</strong> Pair <a class="app-jump" href="../hand-of-ai/">Hand of AI ↗</a> to mount coding Skills on one instance and editing Skills on another with zero context bleed.',
        '<strong>Reuse across the Hikoo suite:</strong> Identities built solo plug directly into <a class="app-jump" href="../as-ai-has-written/">As AI Has Written ↗</a> groups, <a class="app-jump" href="../library-of-ai/">Library of AI ↗</a> workspaces, and <a class="app-jump" href="../echoes-of-ai/">Echoes of AI ↗</a> history.',
      ],
      mixNo: [
        "<strong>No mixing gateway + local subscription inside the SAME identity:</strong> Priority is strictly <code>Model Gateway &gt; Managed / Sequential Pool &gt; Native Default</code>; gateway-bound identities never silently fall back across the boundary.",
        "<strong>Desktop GUI hosts cannot be force-split into multi-open folders:</strong> Isolated login folders apply to <strong>27 CLI engines</strong> across 38 official adapters (Claude Code, Codex, OpenCode, Gemini CLI, Antigravity CLI, Qwen Code, Kimi, Trae, and more); GUI hosts like Antigravity Desktop or Windsurf use Native Login or Gateways.",
        '<strong>Solo Path of AI excludes API-key gateways & per-identity plugin packs:</strong> Optionally add <a class="app-jump" href="../gate-of-ai/">Gate of AI ↗</a> for model groups or <a class="app-jump" href="../hand-of-ai/">Hand of AI ↗</a> for per-identity Skill/MCP packs (native defaults already include cross-engine Skills symlink & MCP Vault sharing).',
        "<strong>Provider concurrent-login rules still apply:</strong> If a vendor restricts heavy concurrent sessions on one subscription, bind separate accounts or group them into a unified sequential pool.",
      ],
      libraryRows: [
        { id: "code", tags: "dev daily", name: "Claude Code · For Coding", cat: "Dev", mine: "Tags: Work Sub · Daily Driver" },
        { id: "vid", tags: "create daily", name: "Claude Code · For Video Editing", cat: "Creative", mine: "Tags: Personal Sub · Companion Browser #2" },
        { id: "aud", tags: "dev", name: "Codex · Independent Review", cat: "Dev", mine: "Tags: Gate of AI Model Group" },
        { id: "doc", tags: "create", name: "OpenCode · Research & Docs", cat: "Creative", mine: "Tags: Secondary Sub" },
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
          "Upstream v1.3 added 2 edge-case review prompts → cleanly merged into your local Fork while preserving your custom tone, subscription binding, and mounted Skills.",
      },
      marketDownloads: [
        {
          id: "bundle-dev",
          typeClass: "market-type--pack",
          typeLabel: "Multi-Identity Bundle",
          name: "Coding + Independent Review Duo",
          desc: "Import primary coding and strict code-review task setups together—bind separate subscriptions or model groups to run side by side",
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
          desc: "Citation-checking and crisp outline rules—pair with a personal isolated subscription to stay separate from work",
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
