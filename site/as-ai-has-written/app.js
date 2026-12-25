import { getCurrentLang, registerPageCopy } from "../assets/scripts/i18n.js";
import { HikooMotion } from "../assets/scripts/motion.js";

export const PAGE_COPY = {
    zh: {
      _title: "如AI所书 · As AI Has Written — 让多个 AI 坐到同一张桌前，自己接力、等你拍板",
      _description: "Hikoo 旗舰主应用如AI所书（As AI Has Written）：合体五大独立能力，首席秘书统筹、多身份项目组接力、执行权限与额度自动替补、内置知识库「忆庭」，支持微信、飞书、Telegram、Discord、Slack、钉钉、企业微信、WhatsApp 与 LINE 共 9 个外部渠道随时指挥。",
      brandAria: "如AI所书 · As AI Has Written 回到页首",
      brandName: "如AI所书",
      brandSub: "As AI Has Written",
      nav: {
        collab: "同桌协作",
        workbench: "群聊与审批",
        showcase: "真实主窗",
        ecosystem: "五合一与市场",
        start: "三步上手",
        cta: "三步上手",
      },
      navAria: "章节导航",
      cover: {
        rubric: "卷陆 · 如AI所书 · AS AI HAS WRITTEN（完整主应用）",
        aside: "旗舰桌面主应用 · 五大独立能力一站合体",
        line1: "让多个 AI 坐到同一张桌前，",
        line2: "自己接力，关键处等你拍板。",
        epigraph: "不必再在好几个窗口间来回搬运——把同桌协作与盯办收口交给这里，你只需在关键处轻轻点头。",
        folio: "卷首 · 为什么需要完整主应用",
        lead: "架构 AI 写完方案要手动贴给后端，后端改完再贴给审校；去开个会、离桌十分钟，长任务就没人接茬直接停摆。",
        copy: "把五件独立工具、Herdr 风格自由分屏 CLI 组与内置知识库「忆庭」收进一间安静的桌面工作室吧：专长不同的 AI 坐进项目组直接群聊接力、写编号文档，按 macOS Seatbelt / Linux Bubblewrap 写边界沙箱安全运行并在额度告急时自动替补；开启本地外部 MCP（7 个标准工具）还能直接承接 Claude Desktop / Claude Code CLI 派活并在「外部派发」分区旁观审批，出门用微信、飞书、Telegram 等 9 个外部渠道也能随时指挥。",
        ctaPrimary: "试玩群聊与秘书审批",
        ctaSecondary: "看真实主应用窗口",
        a1n: "壹 · 同桌协作",
        a1t: "多 AI 项目组群聊接力、Seatbelt / Bubblewrap 写边界沙箱与额度自动替补，共享进展栏、编号文档与知识库「忆庭」",
        a2n: "贰 · 秘书审批",
        a2t: "首席秘书替你盯办长任务，关键动作与外部客户端 MCP（7 工具）派活皆可在桌面端透明旁观与拍板",
        a3n: "叁 · 五合一与 9 渠道",
        a3t: "五件独立能力与 Herdr 风格分屏 CLI 组（混排终端与 AI CLI、留格不塌、单格 Worktree）原厂合体，外接 9 外部渠道",
        plateAria: "多窗口人肉传话与如AI所书同桌协作对照图版",
        plateKicker: "EDITION PLATE · 协作对照",
        plateMeta: "切一组现成编排，看团队怎么替你干活",
        beforeLabel: "独自操盘多个 AI 窗口 · 复制粘贴忙不停，一离桌就停摆",
        beforeNote: "人肉传话易漏上下文 · 没人替你盯着收口",
        turnSeal: "合",
        turnText: "在「如AI所书」里，同桌协作 + 秘书把关一步到位",
        tabsAria: "首屏协作编排快速切换",
        channelsShort: "微信 · 飞书 · Telegram · Discord · Slack · 钉钉 · 企微 · WhatsApp · LINE（9 渠道）",
      },
      setups: {
        software: {
          tabShort: "软件交付组（4 席）",
          lbTabTitle: "软件交付组（4 席协作）",
          lbTabSub: "架构、开发、审校同桌接力，共享进展与编号文档",
        },
        research: {
          tabShort: "研究编辑组（3 席）",
          lbTabTitle: "研究与编辑组（3 席成稿）",
          lbTabSub: "调研、核验、主编分工出深度报告",
        },
        solo: {
          tabShort: "一人助理工作室",
          lbTabTitle: "一人助理工作室（专属秘书 + 手机渠道）",
          lbTabSub: "日常盯办、记忆沉淀与远程收口",
        },
      },
      act1: {
        folio: "核心价值一 · STOP HUMAN RELAY",
        num: "壹",
        heading: "别再当 AI 之间的人肉传话筒，<br>也别一离桌就让长任务停摆。",
        lead: "同时要写方案、写代码、做审校或做长文研究时，靠自己盯着好几个 AI 窗口来回倒腾，真正磨人的往往不是想问题，而是下面这三件小事：",
        painTag: "多窗口单兵作战，最消耗精力的三件事",
        pain1Title: "自己沦为多个 AI 窗口之间的人肉传话筒",
        pain1Desc: "架构师写完方案，你手动贴给后端，后端改完再贴给审校——来回搬运半天，还总怕漏掉半句前情。",
        pain2Title: "一离桌就停摆，长任务没人盯着收口",
        pain2Desc: "刚去开个会或上车通勤，AI 问了件小事没人接茬，整段宝贵时间就只能白白空转。",
        pain3Title: "怕 AI 越权乱发消息，又不想每件小事都盯屏幕",
        pain3Desc: "想要个细心助手帮你盯进度、理汇报，但凡涉及关键拍板，还是想握在自己手里才踏实。",
        solTag: "如AI所书的解法",
        solLead: "让不同专长的 AI 坐进同一个「项目组」直接群聊接力、更新共享进展栏，把定稿写进编号文档；你不必逐字搬运，随时进群插话纠偏就好。",
        solBody: "再为你配一位记得前情的「专属秘书」：日常杂事和手机消息只进你俩的 1 对 1 私聊；它替你盯长任务、草拟汇报与群指令，但凡要发往项目组或改计划，先递出可改字的提案卡，你点头才放行。",
        lbAria: "三种常见多 AI 协作与秘书工作室编排画册",
        lbTabsAria: "选择协作编排",
        meterLabel: "协作接力节奏",
      },
      act2: {
        folio: "核心体验二 · GROUP DESK & APPROVAL GATE",
        num: "贰",
        heading: "亲手试一试：群聊里随时纠偏，<br>出门用手机也能替秘书把关。",
        lead: "左侧切「群聊接力与纠偏」或「秘书审批 + 9 个外部渠道」：点发送指令，或者在提案卡里改两字再点批准，立刻看右侧群聊、进展栏与编号文档怎么联动起来。",
        wbAria: "如AI所书多 AI 项目组群聊与秘书审批双窗交互演示",
        leftTitle: "如AI所书 · 多 AI 项目组协作桌 + 秘书审批",
        leftNote: "可交互演示",
        modeTabsAria: "切换群聊接力或秘书审批模式",
        modeGroup: "群聊接力与纠偏",
        modeSecretary: "秘书审批 + 9 外部渠道",
        groupListHead: "点选一条真实群指令，发给项目组看实时接力",
        resetBtn: "重置演练",
        previewLabel: "即将发送的指令预览",
        sendGroupBtn: "发送到项目组 →",
        secListHead: "切换手机来信渠道（支持 9 个外部渠道，严格 1 对 1 进秘书私聊）",
        channelTabsAria: "选择外部消息渠道示例",
        dmOnlyBadge: "仅 1 对 1 路由至秘书私聊",
        proposalTitle: "发群消息提案 · 批准前可直接改字",
        proposalAria: "编辑秘书拟发送给项目组的消息内容",
        rejectBtn: "退回修改",
        approveBtn: "批准执行 →",
        bridgeGroup: "群聊接力",
        rightTitle: "项目组群聊、共享进展与编号文档实况",
        chatHeading: "项目组实时对话与审批记录",
        docsHeading: "共享编号文档 · 成员共写可溯源",
        rightFoot: "外部手机渠道严格 1 对 1 进秘书私聊，绝不向多 AI 项目组灌入杂乱消息",
        footnote: '<strong>完整主应用与单装组件自由衔接：</strong>「如AI所书」已将五件独立工具完整融进同一桌面窗口；如果你此刻只想先解单个小痛点，也可以先单装任意一卷（如 <a class="rule-link" href="../hand-of-ai/">AI之手</a> 或 <a class="rule-link" href="../gate-of-ai/">万径通</a>），日后再启用主应用，所有配置与资料都会无缝承接。',
      },
      showcase: {
        folio: "真实主应用窗口 · ACTUAL FLAGSHIP WINDOW",
        heading: "一间安静的桌面工作室，<br>团队、秘书与五件本事全在手边。",
        lead: "左侧是五分区可排序三层侧栏与后台实时剩余额度，中间看多 AI 同桌群聊与共享进展，右侧随时展开「成员 / 文档 / 文件 / 预览」面板与全系功能入口——点开图幅就能放大细看真实画面。",
        zoomAria: "点击放大查看如AI所书主应用窗口高清实景",
        imgAlt: "如AI所书主应用书卷风格窗口真实界面，展示主工作画幅与右侧竖排功能书签",
        caption: "如AI所书主应用实景 · 对话与协作主书页与右侧全系书签",
        zoomBtn: "点击放大细看",
        notesAria: "真实主窗口三条导览注脚",
        notesLeft: "主窗口导览",
        notesRight: "悬停或点选圆点联动",
        pin1Aria: "位置 1",
        pin2Aria: "位置 2",
        pin3Aria: "位置 3",
        c1Title: "左侧 · 五分区可排序三层侧栏与实时剩余额度",
        c1Body: "置顶与已归档上下固定，中段「秘书 / 项目组 / 多身份工作台 / CLI 组 / 外部派发」五大分区支持自由排序，并由守护进程在后台统一轮询展示实时剩余额度。",
        c2Title: "中间 · 多 AI 群聊实况与共享进展栏",
        c2Body: "中央主画幅呈现成员间的同桌群聊、@ 接力与共享进展栏，关键提案卡直接弹出等你审批，你随时能插话纠偏。",
        c3Title: "右侧 · 成员 / 文档 / 文件 / 预览与全系入口",
        c3Body: "画幅右翼随时展开「成员 / 文档 / 文件 / 预览」检查席位运行态、编号定稿与本地预览；外缘书签直通秘书、项目组、友AI之馆、组模板、AI的回响、万径通、命途与AI之手。",
        lbTitle: "如AI所书 · 主应用窗口真实实景",
        lbClose: "关闭 (ESC)",
        lbCap: "① 左侧：五分区可排序三层侧栏（秘书 / 项目组 / 多身份工作台 / CLI 组 / 外部派发）与实时剩余额度　·　② 中间：多 AI 群聊实况与共享进展栏　·　③ 右侧：成员 / 文档 / 文件 / 预览与全系功能书签",
      },
      interlude: {
        line1: "不必在好几个 AI 窗口间来回传话，也不必一离开电脑就提心吊胆。",
        line2: "让项目组同桌接力，让秘书替你盯办把关，关键处由你轻轻拍板。",
      },
      act3: {
        folio: "核心架构三 · FIVE-IN-ONE & TEMPLATE MARKET",
        num: "叁",
        heading: "五件本事与知识库「忆庭」合体，<br>9 个外部渠道直连，执行权限与额度替补护航。",
        lead: "「如AI所书」不只是多开一个聊天框——五大插件、Herdr 风格自由分屏 CLI 组（普通终端与 AI CLI 混排、留格不塌、单格独立 Worktree）、本地 opt-in 外部客户端 MCP（7 工具派活与「外部派发」透明审批）、macOS Seatbelt / Linux Bubblewrap 写边界沙箱与知识库「忆庭」全在幕后打通，再配上 9 个外部消息渠道与模板市场。",
        r1Title: "五件独立能力原厂合体，一整套全打通",
        r1Body: "你在 Hikoo 全系里看到的五件轻量工具与内置知识库「忆庭」，全都是「如AI所书」的内建筋骨：点开右侧书签就能细调，也能点进每一卷了解独立用法或按需单装。",
        r1Bar: "点选任一能力卷，看它在主应用里负责什么",
        synthAria: "按五件独立能力筛选查看",
        r2Title: "微信 · 飞书 · Telegram · Discord · Slack · 钉钉 · 企微 · WhatsApp · LINE（9 渠道直连）",
        r2Body: "采用清晰的多对一专属绑定：同一个外部聊天账号最多只绑一位秘书，绝不串台或重复抢答；一位秘书也能同时照看 9 大外部渠道上的多个账号，所有消息只进你们 1 对 1 的秘书私聊。",
        r2Bar: "9 个外部渠道 · 多账号对一秘书绑定示例",
        r2Hint: "单账号独占一秘书 · 零串台",
        secBindAria: "切换查看两位秘书名下的手机账号绑定",
        r3Title: "项目组模板与秘书模板：一键提取、公开市场上传下载",
        r3Body: "懒得从头给每个席位写分工？直接去公开市场<strong>下载</strong>现成的<strong>整套项目组模板</strong>（如 4 席软件交付组、3 席研究编辑组）或<strong>单个秘书人格模板</strong>。磨合顺手的班子也能一键提取<strong>上传</strong>分享——本机目录与聊天记录会自动剥离，只留干净蓝图。",
        chPublic: "公开市场模板上传与下载 · 支持整组与单秘书",
        chTeam: "多人团队云端协作与私有分发 · 开发中",
        r3Bar: "模板市场演示 · 支持整套项目组与单个秘书蓝图",
        r3Hint: "切换「下载」与「提取上传」体验",
        mktAria: "切换模板市场下载与上传演示",
        mktTabDl: "从公开市场下载蓝图",
        mktTabUp: "一键提取并上传分享",
        upSelAria: "选择要提取上传的模板类型",
        upGroupTitle: "提取整套项目组模板",
        upGroupSub: "把席位分工、协作规矩与配套工具一键打包",
        upSecTitle: "提取单个秘书人格模板",
        upSecSub: "单独分享一位顺手秘书的性格与汇报习惯",
        upK1: "提取对象",
        upK2: "公开随包带出",
        upV2: "席位分工、性格设定、协作节奏与公开简介，他人下载即刻可开组",
        upK3: "自动剥离留在本地",
        upV3: "你的本机项目位置、历史聊天记录、私人记忆与手机账号绑定自动清干净，绝不外带",
        upChPubTitle: "公开市场模板库",
        upChPubSub: "单秘书模板与整套项目组蓝图自由流通",
        upChTeamTitle: "多人团队云端协作与私有分发",
        upChTeamSub: "多人云端同步协作与组织内部私有蓝图下发",
        devBadge: "开发中",
      },
      finale: {
        ctaDownload: "前往下载页获取安装包 →",
        folio: "尾章 · 三步渐进上手",
        heading: "三步，把你的 AI 团队请上桌。",
        note: "不用推翻原来的用法：先装上主应用并绑定常用 AI 客户端，已有插件与配置自动承接进来，再挑套模板与合拍秘书，几分钟就能平稳开工。",
        s1Title: "装上主应用，自动承接本机配置",
        s1Body: "打开「如AI所书」并绑定你常用的本地 AI 客户端（如 Claude Code、Codex、OpenCode 等），原有插件与配置直接导入并生成默认身份，零迁移重配。",
        shotBadge: "步骤 · 01",
        shotBadge2: "步骤 · 02",
        shotBadge3: "步骤 · 03",
        s1ShotAria: "操作示意：首次启动绑定本机 Harness 并承接插件与默认身份",
        s1ShotFlow: "安装主应用 → 绑定常用 Harness → 原有插件与默认身份自动就位",
        s1ShotDesc: "流程说明：首次启动向导中勾选本机已安装的 AI 客户端，原有插件与模型配置自动承接，不改动原目录。",
        s2Title: "挑套模板开组，再领位首席秘书",
        s2Body: "从内置或公开市场选套「软件交付组」「研究与编辑组」蓝图指派目录入座；再挑一位合拍秘书，把微信、飞书、Telegram、Discord、Slack、钉钉、企微、WhatsApp 或 LINE 等 9 个外部渠道 1 对 1 绑给它。",
        s2ShotAria: "操作示意：挑选项目组模板与绑定 9 个外部消息渠道",
        s2ShotFlow: "选组模板开桌 → 领首席秘书 → 1 对 1 绑定 9 外部渠道",
        s2ShotDesc: "流程说明：项目组模板列表与秘书渠道绑定面板，支持 9 个外部消息渠道零串台直连，并可按席位设定执行权限与额度替补链。",
        s3Title: "派活、纠偏，关键处由你拍板",
        s3Body: "长任务交给团队群聊接力与秘书盯办，额度告急自动替补不掉线，方向有偏差随时进群 @ 纠偏；遇到关键提案改两字点批准，结论自动汇入知识库「忆庭」。",
        s3ShotAria: "操作示意：项目组实时接力与秘书可改字审批提案卡",
        s3ShotFlow: "群聊接力推进 → 权限提案卡拍板 → 编号文档与忆庭知识沉淀",
        s3ShotDesc: "流程说明：项目组共享进展栏实时推进，秘书在关键节点弹出可编辑审批提案卡，放行后自动归档编号文档并沉淀至知识库「忆庭」。",
        brand: "如AI所书 · As AI Has Written",
        tagline: "告别多窗口人肉传话，让多 AI 同桌协作、执行权限与额度替补护航、9 外部渠道随时指挥。",
        cta: "查看快速上手说明",
        back: "浏览 Hikoo 全系组件",
        tip: '<strong>一站式完整桌面工作台：</strong>安装「如AI所书」即可直接拥有 <a class="rule-link" href="../hand-of-ai/">AI之手</a>、<a class="rule-link" href="../gate-of-ai/">万径通</a>、<a class="rule-link" href="../path-of-ai/">命途</a>、<a class="rule-link" href="../library-of-ai/">友AI之馆</a> 与 <a class="rule-link" href="../echoes-of-ai/">AI的回响</a> 全部五项能力；若你此刻只需要其中某一件，也可先点上方链接单装独立窗口，日后随时无缝并入主应用。',
        close: "收起",
        copy: "© 2026 如AI所书 · As AI Has Written · Hikoo Series",
        top: "返回页首",
        home: "全系总览",
      },
    },
    en: {
      _title: "As AI Has Written — Seat Your AIs at One Desk",
      _description: "The flagship Hikoo desktop app As AI Has Written unites all five standalone tools plus built-in Knowledge Base (Yiting): multi-AI project groups with permission tiers & quota fallback, a chief secretary with editable approval cards, and 9 external channels (WeChat, Lark, Telegram, Discord, Slack, DingTalk, WeCom, WhatsApp, LINE).",
      brandAria: "As AI Has Written back to top",
      brandName: "As AI Has Written",
      brandSub: "如AI所书",
      nav: {
        collab: "Shared Desk",
        workbench: "Live Desk & Approval",
        showcase: "Main Window",
        ecosystem: "5-in-1 & Market",
        start: "Quick Start",
        cta: "Quick Start",
      },
      navAria: "Section navigation",
      cover: {
        rubric: "VOL. VI · AS AI HAS WRITTEN · FLAGSHIP MAIN APP",
        aside: "Flagship Desktop Studio · All Five Capabilities Unified",
        line1: "Seat your AIs at one desk.",
        line2: "They relay; you hold the sign-off.",
        epigraph: "Stop ferrying copy between chat windows—let a shared desk relay the work and wait for your nod where it counts.",
        folio: "PROLOGUE · WHY THE FLAGSHIP MAIN APP",
        lead: "Your architect finishes a spec and you paste it to the coding AI; code wraps up and you paste it to the reviewer. Step into a meeting for ten minutes, and the whole run stalls waiting for a reply.",
        copy: "Bring all five standalone tools, Herdr-style split CLI groups, and Knowledge Base (Yiting) into one quiet desktop studio: specialist AIs relay inside project groups with macOS Seatbelt / Linux Bubblewrap write sandboxes and automatic quota fallback, while opt-in local external MCP (7 standard tools) accepts tasks from Claude Desktop or Claude Code CLI with live approval in External Dispatch—and 9 external channels keep you connected away from your desk.",
        ctaPrimary: "Try Group Desk & Approvals",
        ctaSecondary: "See the Main Window",
        a1n: "I · Shared Desk",
        a1t: "Multi-AI project groups with @ handoffs, Seatbelt / Bubblewrap write sandboxes, quota fallback, numbered docs, and Knowledge Base (Yiting)",
        a2n: "II · Approval Gate",
        a2t: "A chief secretary with memory watches long runs, while key moves and local External MCP (7 tools) dispatches stay visible for sign-off",
        a3n: "III · 5-in-1 & 9 Channels",
        a3t: "All five standalone abilities plus Herdr-style split CLI groups (mixed shells & AI CLIs, non-collapsing panes, per-pane worktrees) and 9 external channels",
        plateAria: "Contrast between manual multi-window copy-paste relay and As AI Has Written shared team desk",
        plateKicker: "EDITION PLATE · COLLABORATION CONTRAST",
        plateMeta: "Switch a setup to see how the desk works for you",
        beforeLabel: "Juggling separate AI windows · Constant copy-paste, instant stalls away from desk",
        beforeNote: "Context slips between pastes · Long tasks freeze the moment you step away",
        turnSeal: "→",
        turnText: "Inside As AI Has Written: one shared team desk + human-approved secretary",
        tabsAria: "Preview collaborative setups",
        channelsShort: "WeChat · Lark · Telegram · Discord · Slack · DingTalk · WeCom · WhatsApp · LINE (9 Channels)",
      },
      setups: {
        software: {
          tabShort: "Software Team (4)",
          lbTabTitle: "Software Delivery Group (4 Seats)",
          lbTabSub: "Architect, engineer & reviewer relay around shared progress and numbered docs",
        },
        research: {
          tabShort: "Research Editorial (3)",
          lbTabTitle: "Research & Editorial Group (3 Seats)",
          lbTabSub: "Researcher, fact-checker & lead editor ship deep reports together",
        },
        solo: {
          tabShort: "Solo Assistant Studio",
          lbTabTitle: "Solo Assistant Studio (Secretary + Mobile)",
          lbTabSub: "Daily follow-ups, persistent memory & away-from-desk wrap-up",
        },
      },
      act1: {
        folio: "PILLAR I · STOP HUMAN RELAY",
        num: "I",
        heading: "Stop playing copy-paste relay between AIs—<br>and stop losing momentum when you step away.",
        lead: "When real work calls for planning, implementation, review, and long-form research at once, the tiring part isn't thinking—it's these three daily traps:",
        painTag: "Three real frustrations of managing multiple AI windows alone",
        pain1Title: "You become the human copy-paste relay between AI windows",
        pain1Desc: "The architect writes a plan, you paste it to the backend AI, then paste code over to the reviewer—losing context and momentum on every hop.",
        pain2Title: "Step away from your desk and long tasks stall immediately",
        pain2Desc: "Walk into a meeting or hop on a train, an AI asks one small question with nobody to answer, and the whole afternoon sits idle.",
        pain3Title: "Afraid of runaway actions, yet tired of babysitting every line",
        pain3Desc: "You want a reliable assistant tracking progress and drafting recaps—while keeping final sign-off firmly in your own hands.",
        solTag: "How As AI Has Written solves it",
        solLead: "Seat your specialist AIs in one project group so they hand tasks to each other directly, update a shared progress bar, and file deliverables as numbered documents—you jump in only when you want to steer.",
        solBody: "Pair your workspace with a personal secretary who remembers your habits: daily requests and phone messages route strictly 1-to-1 into your Secretary DM, and whenever it wants to message a group or change course, it pauses with an editable approval card waiting for your green light.",
        lbAria: "Lookbook of three realistic collaborative team and secretary setups",
        lbTabsAria: "Choose a collaborative setup",
        meterLabel: "Desk handoff rhythm",
      },
      act2: {
        folio: "PILLAR II · GROUP DESK & APPROVAL GATE",
        num: "II",
        heading: "Try it live: steer a multi-AI group desk,<br>and approve your secretary from any phone channel.",
        lead: "Switch between “Group Handoff & Steering” and “Secretary Approval + 9 External Channels” on the left. Dispatch a group directive—or edit the secretary's proposal and approve it—to watch the live transcript, shared progress bar, and numbered docs update on the right.",
        wbAria: "Interactive dual-window demo of multi-AI group chat and secretary approval",
        leftTitle: "As AI Has Written · Group Desk & Secretary Gate",
        leftNote: "Live interactive mock",
        modeTabsAria: "Switch between group steering and secretary approval",
        modeGroup: "Group Handoff & Steering",
        modeSecretary: "Secretary Approval + 9 Channels",
        groupListHead: "Pick a realistic group command and dispatch it to the team",
        resetBtn: "Reset demo",
        previewLabel: "Command ready to send",
        sendGroupBtn: "Send to Group Desk →",
        secListHead: "Pick an external channel (9 supported, routed strictly 1-to-1 to Secretary DM)",
        channelTabsAria: "Select an external messaging channel preview",
        dmOnlyBadge: "1-to-1 Secretary DM only",
        proposalTitle: "Group Message Proposal · Edit before approving",
        proposalAria: "Edit the proposed group message drafted by your secretary",
        rejectBtn: "Send Back",
        approveBtn: "Approve & Execute →",
        bridgeGroup: "Group Handoff",
        rightTitle: "Live Group Chat, Shared Progress & Numbered Docs",
        chatHeading: "Live Group Transcript & Approval Log",
        docsHeading: "Shared Numbered Docs · Co-authored & Traceable",
        rightFoot: "Mobile channels route strictly 1-to-1 to your Secretary DM—never flooding group chats with noise",
        footnote: '<strong>Seamless bridge with standalone volumes:</strong> As AI Has Written includes all five standalone tools right inside one window. Prefer starting light with a single tool like <a class="rule-link" href="../hand-of-ai/">Hand of AI</a> or <a class="rule-link" href="../gate-of-ai/">Gate of AI</a>? Start there and step into the main app later with zero migration.',
      },
      showcase: {
        folio: "ACTUAL FLAGSHIP WINDOW",
        heading: "One quiet desktop studio—<br>teams, secretary, and all five tools within reach.",
        lead: "Navigate the five-section sortable three-tier sidebar with background live quota polling on the left, follow multi-AI collaboration in the center, and inspect the Members / Docs / Files / Preview rail plus full-suite views on the right. Click the frame to zoom in.",
        zoomAria: "Zoom in on the real As AI Has Written flagship desktop window",
        imgAlt: "Real daylight book-framed desktop window of As AI Has Written showing the workspace canvas and vertical index tabs",
        caption: "Real As AI Has Written main window · Collaboration desk & vertical suite tabs",
        zoomBtn: "Zoom Full Size",
        notesAria: "Three key regions of the real main window",
        notesLeft: "WINDOW GUIDE",
        notesRight: "Hover or click pins",
        pin1Aria: "Region 1",
        pin2Aria: "Region 2",
        pin3Aria: "Region 3",
        c1Title: "Left · Five-section sortable sidebar & live remaining quota",
        c1Body: "Pinned and Archived stay anchored while Secretaries, Project Groups, Relay Workbench, CLI Groups, and External Dispatch can be reordered freely—paired with daemon-polled live remaining quota indicators.",
        c2Title: "Center · Live multi-AI group chat & shared progress bar",
        c2Body: "Follow real-time @ handoffs, progress milestones, and interactive approval cards in one quiet main spread—and step in to steer mid-run whenever needed.",
        c3Title: "Right · Members / Docs / Files / Preview & suite entry rail",
        c3Body: "Open the Members / Docs / Files / Preview rail to inspect live seat states, numbered deliverables, and local previews; jump straight to Secretary, Groups, Library of AI, Templates, Echoes of AI, Gate of AI, Path of AI, and Hand of AI via the edge tabs.",
        lbTitle: "As AI Has Written · Full-Resolution Main Window",
        lbClose: "Close (ESC)",
        lbCap: "① Left: 5-section sortable sidebar (Secretaries / Groups / Relay / CLI Groups / External Dispatch) & live quota  ·  ② Center: Multi-AI group chat & shared progress  ·  ③ Right: Members / Docs / Files / Preview & suite tabs",
      },
      interlude: {
        line1: "No more copy-pasting between chat windows, and no more stalled runs away from your desk.",
        line2: "Your project group relays together, your secretary keeps watch, and every big move waits for your nod.",
      },
      act3: {
        folio: "PILLAR III · FIVE-IN-ONE & TEMPLATE MARKET",
        num: "III",
        heading: "All five tools plus Knowledge Base (Yiting),<br>9 external channels linked, permissions & quota fallback built in.",
        lead: "As AI Has Written goes far beyond a group chat window—combining all five plugins, Herdr-style split CLI groups (mixed plain shells & AI CLIs, non-collapsing panes, per-pane Git worktrees), local opt-in external client MCP (7 tools with live approval in External Dispatch), macOS Seatbelt / Linux Bubblewrap write sandboxes, Knowledge Base (Yiting), 9 external channels, and a template marketplace.",
        r1Title: "All five standalone capabilities built in and wired together",
        r1Body: "Every standalone tool in Hikoo powers the main studio natively alongside built-in Knowledge Base (Yiting). Inspect what each contributes below, or open any individual volume to install it on its own.",
        r1Bar: "Click any capability volume to see its role inside the main studio",
        synthAria: "Filter the five built-in capabilities",
        r2Title: "WeChat · Lark · Telegram · Discord · Slack · DingTalk · WeCom · WhatsApp · LINE (9 Channels)",
        r2Body: "Clean N-to-1 binding keeps remote control predictable: any single chat account connects to at most one secretary (zero crossed wires), while one secretary can listen across accounts on all 9 supported platforms—always routing 1-to-1 into your Secretary DM.",
        r2Bar: "9 external channels · Strict N-to-1 secretary binding",
        r2Hint: "1 account → at most 1 secretary · Zero crossed wires",
        secBindAria: "Switch between two secretaries to inspect bound mobile accounts",
        r3Title: "Project group & secretary templates: one-click extract, download, and publish",
        r3Body: "Skip writing role briefs from scratch: <strong>download</strong> proven <strong>project group templates</strong> (such as the 4-seat Software Delivery Group or 3-seat Research Editorial Group) or <strong>individual secretary personas</strong> from the public market. Extract and <strong>upload</strong> your own tuned setup in one click—local project paths and chat history are stripped automatically.",
        chPublic: "Public Template Upload & Download · Groups & Secretaries",
        chTeam: "Multi-Person Cloud Sync & Private Rollout · In Dev",
        r3Bar: "Template marketplace demo · Full groups & single secretaries",
        r3Hint: "Switch between Download & Extract/Upload",
        mktAria: "Switch template marketplace download and upload preview",
        mktTabDl: "Download Blueprints",
        mktTabUp: "Extract & Upload",
        upSelAria: "Choose blueprint type to extract and upload",
        upGroupTitle: "Extract Project Group Template",
        upGroupSub: "Bundle seat roles, handoff habits & matched tools cleanly",
        upSecTitle: "Extract Secretary Persona Template",
        upSecSub: "Share one tuned secretary's voice, follow-up & reporting habits",
        upK1: "Blueprint",
        upK2: "Published publicly",
        upV2: "Role briefs, persona traits, handoff cadence, and summary—ready for anyone to spin up",
        upK3: "Stripped & kept local",
        upV3: "Your local folder paths, runtime chat history, private memories, and mobile bindings are stripped automatically",
        upChPubTitle: "Public Template Market",
        upChPubSub: "Open exchange for single secretaries and full project groups",
        upChTeamTitle: "Multi-Person Cloud Collab & Private Rollout",
        upChTeamSub: "Shared cloud workspaces and private org-wide blueprint distribution",
        devBadge: "In Dev",
      },
      finale: {
        ctaDownload: "Download Installer →",
        folio: "EPILOGUE · PROGRESSIVE 3-STEP START",
        heading: "Three steps to seat your AI team at one desk.",
        note: "Keep everything you already use: install As AI Has Written, bind your local AI harnesses to inherit plugins and a default identity automatically, then pick a blueprint and secretary to begin.",
        s1Title: "Install & inherit your existing local setup",
        s1Body: "Open As AI Has Written and bind any supported local AI harness (Claude Code, Codex, OpenCode, and more)—your existing plugins and config import cleanly as a default identity with zero rebuild.",
        shotBadge: "STEP · 01",
        shotBadge2: "STEP · 02",
        shotBadge3: "STEP · 03",
        s1ShotAria: "Step 1 workflow: First-launch harness binding importing existing plugins and creating a default identity",
        s1ShotFlow: "Install Main App → Bind Local Harness → Plugins & Default Identity Ready",
        s1ShotDesc: "Workflow guide: Onboarding wizard detects installed AI harnesses so existing plugins and routing carry over automatically.",
        s2Title: "Pick a group blueprint & link your chief secretary",
        s2Body: "Choose a Software Delivery or Research Editorial template to seat your team around a folder, then pick a chief secretary and bind any of the 9 external channels (WeChat, Lark, Telegram, Discord, Slack, DingTalk, WeCom, WhatsApp, or LINE) 1-to-1.",
        s2ShotAria: "Step 2 workflow: Picking a group blueprint and linking 9 external chat channels",
        s2ShotFlow: "Pick Group Blueprint → Choose Chief Secretary → Bind 9 External Channels 1-to-1",
        s2ShotDesc: "Workflow guide: Group template selector alongside the 9-channel binding ledger, per-seat permission tiers, and quota fallback rules.",
        s3Title: "Dispatch, steer, and hold final sign-off",
        s3Body: "Let the group hand work across seats with automatic quota fallback while your secretary watches long runs; step in with @ steering anytime, approve key proposal cards, and archive conclusions in Knowledge Base (Yiting).",
        s3ShotAria: "Step 3 workflow: Live group handoffs with editable secretary approval cards",
        s3ShotFlow: "Live Group Handoff → Editable Proposal Card → Sign-Off & Yiting Archive",
        s3ShotDesc: "Workflow guide: Live project desk progress bar with an inline editable approval card that archives numbered deliverables into Knowledge Base (Yiting).",
        brand: "As AI Has Written · 如AI所书",
        tagline: "End copy-paste relay—multi-AI project groups, permission tiers & quota fallback, Knowledge Base (Yiting), and 9 external channels in one studio.",
        cta: "Quick Start Notes",
        back: "Explore Full Hikoo Suite",
        tip: '<strong>One complete desktop studio:</strong> Installing As AI Has Written natively includes <a class="rule-link" href="../hand-of-ai/">Hand of AI</a>, <a class="rule-link" href="../gate-of-ai/">Gate of AI</a>, <a class="rule-link" href="../path-of-ai/">Path of AI</a>, <a class="rule-link" href="../library-of-ai/">Library of AI</a>, and <a class="rule-link" href="../echoes-of-ai/">Echoes of AI</a>. Prefer starting with just one capability? Click any volume above to try its standalone app and move into the flagship studio anytime.',
        close: "Close",
        copy: "© 2026 As AI Has Written · Hikoo Series",
        top: "Back to top",
        home: "Series Overview",
      },
    },
  };

if (typeof document !== "undefined") {
const DATA = {
    zh: {
      scattered: [
        ["复制架构方案 → 贴给后端 AI", "software"],
        ["去开会 20 分钟 → 长任务直接停摆", "solo"],
        ["单窗写研报 → 边查边写越跑越偏", "research"],
        ["限流 429 断线 → 整轮协作中断", ""],
        ["后端写完 → 再贴给审校 AI", "software"],
        ["引文数据缺复核 → 终稿前逐行重查", "research"],
        ["出门在路上 → 没法看进展与拍板", "solo"],
        ["旧结论散落多个客户端", ""],
        ["审校提意见 → 回头贴给开发", "software"],
        ["怕 AI 乱发消息 → 只能死盯屏幕", "solo"],
        ["插件混杂 → 研发与写作互相串味", ""],
        ["成果散在聊天里 → 难收编号定稿", "research"],
      ],
      setups: {
        software: {
          folio: "组模板 01 · 软件交付组（4 席协作）",
          title: "软件交付组 · 4 席同桌接力",
          desc: "把架构拆解、编码实现、回归审校与事务统筹请到同一张桌前：方案写进 001 号文档后自动 @ 开发接手，代码收口后直接交审校核查，全程共享进展栏，不用你逐字搬运。",
          ratio: "4 席自动接力 · 关键节点你来拍板",
          barWidth: "90%",
          coverSummary: "告别在架构、开发、审校窗口间反复复制粘贴 · 成果直接沉淀为编号文档",
          items: [
            ["技术架构师", "先梳理需求与接口边界，定稿 001 号契约文档后直接 @ 全栈开发接棒", "拆方案定契约 · @ 开发接手"],
            ["全栈开发工程师", "在独立工作分支上落地实现，遇到疑点直接在群里拉齐确认", "独立分支落地 · 遇疑群内对齐"],
            ["审校与测试员", "紧盯并发、超时与回归边界，输出 002 号核查清单把好交付关", "查漏洞补边界 · 输出核查清单"],
            ["专属事务秘书", "实时维护共享进展栏，汇总阶段成果；涉及大改动先弹窗请你拍板", "盯进度写汇报 · 关键处请审批"],
          ],
        },
        research: {
          folio: "组模板 02 · 研究与编辑组（3 席成稿）",
          title: "研究与编辑组 · 3 席深度成稿",
          desc: "写深度研报或行业分析不再靠一个窗口硬撑：资料搜集、事实核验与总编成稿分席把关，每条引用和口径变化都留在编号文档里，回看一目了然。",
          ratio: "3 席分工查证 · 编号成稿可溯源",
          barWidth: "84%",
          coverSummary: "调研、核验、主编各守一关 · 告别单窗口越写越偏与引文失真",
          items: [
            ["资料调研员", "围绕命题系统搜罗公开文献、案例与历史脉络，整理初版素材底稿", "系统搜罗来源 · 整理素材底稿"],
            ["事实核验官", "逐条对照时间、数据与出处，标记存疑口径，防止以讹传讹", "逐条核验数据 · 拦截失真引文"],
            ["专题主编", "提炼主线结构、统一行文语感，打磨出可直接发布的编号终稿", "把控骨架语感 · 打磨编号终稿"],
            ["共享进展与文档栏", "研究大纲、核验批注与终稿按编号顺次归位，随时可点开检视或插话改向", "大纲批注终稿 · 按编号整齐归档"],
          ],
        },
        solo: {
          folio: "工作室 03 · 一人助理工作室",
          title: "一人助理工作室 · 专属秘书 + 手机渠道",
          desc: "哪怕暂时不开多人项目组，只配一位懂你习惯、记得前情的专属秘书，再绑上常用手机聊天工具，出门通勤也能随时交办事务、接收进展摘要并批复行动提案。",
          ratio: "9 个外部渠道直连 · 审批后再执行",
          barWidth: "88%",
          coverSummary: "日常杂事 1 对 1 交代秘书 · 出门用手机随时跟进与拍板",
          items: [
            ["专属首席秘书", "有独立性格与长期记忆，记得你的偏好与常用口径，不用每次从头交代", "独立性格记忆 · 越用越懂你"],
            ["9 个外部渠道直连", "支持微信、飞书、Telegram、Discord、Slack、钉钉、企微、WhatsApp 与 LINE，离桌不断联", "9 个常用渠道 · 手机随时交代"],
            ["动作前审批闸门", "凡涉及向项目组派活或对外动作，先出可改字的提案卡等你点头", "关键动作先报批 · 可改字再放行"],
            ["跨日进展收口", "自动整理今日待办与各组完成度，回到电脑前直接看定稿清单", "汇总每日收口 · 回到桌前直看结果"],
          ],
        },
      },
      workbench: {
        groupBadge: "软件交付组 · 4 席在线",
        headerTitle: "软件交付组（订单与退款模块）",
        headerSub: "成员同桌 @ 接力 · 外部手机消息仅经秘书审批后转发",
        progressBadge: (p) => `进展 ${p}%`,
        progressPercent: (p) => `${p}%`,
        turnCount: (n) => `最近 ${n} 条实况`,
        docsCount: (n) => `${n} 份编号文档`,
        bridgeGroup: "群聊接力",
        bridgeSec: "审批闸门",
        bridgePulseGroup: "群内接力中",
        bridgePulseApprove: "审批放行中",
        bridgePulseReject: "已退回拦截",
        flyChips: {
          task: ["/task 派单", "@全栈开发", "001 契约"],
          steer: ["中途纠偏", "@审校员", "002 核查清单"],
          progress: ["进展速报", "4 席汇总"],
          approve: (chName) => [`${chName} · 已批准`, "审批放行 ✓", "项目组收口"],
        },
        groupStatusDefault: "当前选中指令将直接发往「软件交付组」，不打扰其他组",
        groupStatusSent: (label) => `已发送「${label}」，右侧群聊、进展与文档已实时联动`,
        secStatusPending: "提案待审 · 你可以直接在上方改字，再点批准或退回",
        secStatusApproved: (ch) => `已批准来自「${ch}」的秘书提案，指令已转入项目组`,
        secStatusRejected: "已退回拦截 · 秘书未发往项目组，并已拟出更精简的新草稿",
        proposalTarget: "目标：软件交付组（4 席）",
        seats: {
          arch: { name: "架构师", done: "已定稿", active: "协同中", wait: "待命" },
          dev: { name: "全栈开发", done: "已完工", active: "编码中", wait: "待接手" },
          rev: { name: "审校员", done: "已通过", active: "核查中", wait: "待复核" },
          sec: { name: "事务秘书", done: "已收口", active: "盯办中", wait: "值守中" },
        },
        stages: {
          init: "阶段：契约已定稿，全栈开发落地中",
          task: "阶段：幂等校验落地，已 @审校员 接力回归",
          steer: "阶段：审校员完成超时与并发边界复核",
          approved: "阶段：已按你的审批指令收口，等待发版",
        },
        commands: [
          {
            id: "task",
            title: "/task 派给全栈开发",
            badge: "派单接力",
            badgeClass: "mock-kind--skill",
            desc: "按 001 号契约补齐订单幂等校验，完成后直接 @审校员 跑回归。",
            preview: "/task @全栈开发 按 001-订单接口契约定稿 补齐重复下单幂等校验，自测通过后直接 @审校员 接手回归核查。",
          },
          {
            id: "steer",
            title: "中途纠偏 @审校员",
            badge: "中途纠偏",
            badgeClass: "mock-kind--warn",
            desc: "发现测试只看主流程？立刻插话让审校重点补测超时重试与并发退款。",
            preview: "@审校员 暂停泛测，重点补齐「支付超时重试」与「并发重复退款」两条高风险边界，写入 002 号核查清单。",
          },
          {
            id: "progress",
            title: "查看进展栏",
            badge: "全局汇总",
            badgeClass: "mock-kind--mcp",
            desc: "让秘书立刻汇总当前 4 席状态、阻塞项与已定稿的编号文档。",
            preview: "请事务秘书汇总软件交付组当前各席位进度、待确认阻塞项，以及最新编号文档定稿状态。",
          },
        ],
        channels: [
          {
            id: "wechat",
            name: "微信",
            fromTitle: "来自你的微信 · 手机端",
            incoming: "刚散会准备上车，让交付组先把退款并发边界补齐再打包测试，今晚先别动计费模块。",
            proposal: "@全栈开发 @审校员 按主人最新指示：本轮优先收口退款并发与超时边界并产出测试包；计费模块顺延至明日，今晚保持不动。",
            revised: "@全栈开发 @审校员 本轮仅收口退款并发边界并出测试包；计费模块今晚不动，完成后请更新 002 号核查清单。",
          },
          {
            id: "telegram",
            name: "Telegram",
            fromTitle: "来自你的 Telegram · 手机端",
            incoming: "路上看到 001 号文档了，接口字段没问题，批准按这个版本往下跑回归吧。",
            proposal: "@全栈开发 @审校员 主人已审阅 001-订单接口契约定稿，确认字段定版，请直接按当前版本完成回归验证并收口。",
            revised: "@全栈开发 @审校员 001 号契约已确认定版，请直接推进回归并在 002 号清单回报结果。",
          },
          {
            id: "lark",
            name: "飞书 Lark",
            fromTitle: "来自你的飞书（Lark）· 手机端",
            incoming: "客户刚改了周五演示顺序，把导出对账单往后放，先确保订单回滚演练万无一失。",
            proposal: "@技术架构师 @全栈开发 @审校员 演示优先级调整：先保订单异常回滚链路万无一失，导出对账单需求移至下个迭代。",
            revised: "@全栈开发 @审校员 本轮聚焦订单异常回滚演练，导出对账单顺延至下一轮，确保周五演示零失误。",
          },
          {
            id: "whatsapp",
            name: "WhatsApp",
            fromTitle: "来自你的 WhatsApp · 手机端",
            incoming: "刚下飞机，帮我催一下审校员把 002 号清单收尾，我半小时后回电脑直接验收。",
            proposal: "@审校员 请在 30 分钟内完成 002-边界回归核查清单 最终复核并标记阻塞项，方便主人回到桌前直接验收。",
            revised: "@审校员 请尽快完成 002 号核查清单收尾，列清通过项与风险点，半小时后交主人验收。",
          },
          {
            id: "line",
            name: "LINE",
            fromTitle: "来自你的 LINE · 手机端",
            incoming: "东京这边客户问接口报错文案有没有双语，提醒全栈开发补一下中文和英文提示。",
            proposal: "@全栈开发 请同步补齐订单接口的中英双语错误提示文案，完成后 @审校员 一并核对返回格式。",
            revised: "@全栈开发 补齐订单接口中英双语提示文案后 @审校员 复核，其余范围不变。",
          },
        ],
        initialMessages: [
          {
            who: "技术架构师",
            tag: "09:40 · 定稿交接",
            tone: "",
            text: "已完成 001-订单接口契约定稿，明确了状态机与错误码规范。@全栈开发 请在独立分支直接开工。",
          },
          {
            who: "全栈开发工程师",
            tag: "10:12 · 进度回报",
            tone: "is-jade",
            text: "核心下单与状态流转已跑通，进展栏已推至 65%。正等待确认幂等与退款边界的优先级。",
          },
        ],
        actionTurns: {
          task: [
            {
              who: "你 · 群内派单",
              tag: "刚刚 · /task",
              tone: "is-seal",
              text: "/task @全栈开发 按 001-订单接口契约定稿 补齐重复下单幂等校验，完成后直接 @审校员 跑回归。",
            },
            {
              who: "全栈开发工程师 → @审校员",
              tag: "自动接力 · 进展 80%",
              tone: "is-jade",
              text: "收到，已在独立分支补齐订单幂等键与重试拦截，单测全绿。@审校员 已接棒，请按 002 号清单开始回归。",
            },
          ],
          steer: [
            {
              who: "你 · 中途纠偏",
              tag: "刚刚 · @审校员",
              tone: "is-seal",
              text: "@审校员 暂停泛测，重点补齐「支付超时重试」与「并发重复退款」两条高风险边界，写入 002 号清单。",
            },
            {
              who: "审校与测试员",
              tag: "即刻转向 · 进展 92%",
              tone: "is-jade",
              text: "明白，已收敛到支付超时与并发退款场景，拦下 1 处重复扣减边界并同步更新 002-边界回归核查清单。",
            },
          ],
          progress: [
            {
              who: "事务秘书 · 进展速报",
              tag: "全局汇总",
              tone: "is-jade",
              text: "当前 4 席均无卡死：001 号契约已定稿，幂等与边界核查推进顺畅，无未解阻塞；待你拍板即可封版交付。",
            },
          ],
          approved: (channelName, msg) => ({
            who: `事务秘书 · 经你批准执行（来源：${channelName}）`,
            tag: "审批已放行 ✓",
            tone: "is-jade",
            text: msg,
          }),
          rejected: (channelName) => ({
            who: `秘书审批闸门 · 已退回修改（来源：${channelName}）`,
            tag: "未发往项目组",
            tone: "is-seal",
            text: "原提案已拦截留在私聊中，未向项目组发送任何消息；秘书已在左侧重写更精简版本等你复审。",
          }),
        },
        docs: {
          d1Name: "001-订单接口契约定稿",
          d1Done: "已定稿 · 架构师",
          d2Name: "002-边界回归核查清单",
          d2States: {
            init: "待审校补全",
            task: "审校撰写中",
            steer: "已补齐并发与超时用例",
            approved: "已定稿 · 待你收口",
          },
        },
      },
      synthTabs: [
        { id: "all", label: "全部五卷" },
        { id: "hand", label: "AI之手" },
        { id: "gate", label: "万径通" },
        { id: "path", label: "命途" },
        { id: "library", label: "友AI之馆" },
        { id: "echoes", label: "AI的回响" },
      ],
      synthItems: [
        {
          id: "hand",
          name: "AI之手",
          vol: "卷壹 · 插件包",
          desc: "按项目组席位装配专属插件包：架构师只带设计资料，审校员只带检查清单，不浪费上下文也不串味。",
          href: "../hand-of-ai/",
          cta: "单看卷壹 →",
        },
        {
          id: "gate",
          name: "万径通",
          vol: "卷贰 · 模型通道",
          desc: "多 AI 并发跑长任务最怕限流断线；内建跨协议模型组自动切备用线路，代理分流与用量消耗一目了然。",
          href: "../gate-of-ai/",
          cta: "单看卷贰 →",
        },
        {
          id: "path",
          name: "命途",
          vol: "卷叁 · 身份隔离",
          desc: "让同一款 AI 也能分饰多位组员与秘书：独立角色规矩、独立登录目录与独立浏览器，同开多席绝不串号。",
          href: "../path-of-ai/",
          cta: "单看卷叁 →",
        },
        {
          id: "library",
          name: "友AI之馆",
          vol: "卷肆 · 工作区与知识",
          desc: "原文件夹不动分毫，为多席开发各拉独立并行分支与大资料零拷贝；项目知识库与 知识库 · 忆庭持续沉淀决策脉络。",
          href: "../library-of-ai/",
          cta: "单看卷肆 →",
        },
        {
          id: "echoes",
          name: "AI的回响",
          vol: "卷伍 · 历史与交接",
          desc: "本地全文秒搜各家支持的本地 AI 历史聊天与旧结论，一键把过往上下文编成干净交接单带进新项目组。",
          href: "../echoes-of-ai/",
          cta: "单看卷伍 →",
        },
      ],
      synthHintAll: "五卷能力全部原生内置 · 亦可逐卷单独了解",
      synthHintOne: (name) => `已高亮「${name}」在主应用里的职责`,
      secretaries: [
        {
          id: "linshu",
          tabLabel: "事务总管 · 林疏（管 3 个渠道）",
          rows: [
            { platform: "微信", account: "个人主力微信（日常与工作沟通）", state: "已绑给林疏 · 1 对 1 专属", mine: true },
            { platform: "飞书（Lark）", account: "团队飞书工作号", state: "已绑给林疏 · 1 对 1 专属", mine: true },
            { platform: "WhatsApp", account: "出差海外联络号", state: "已绑给林疏 · 1 对 1 专属", mine: true },
            { platform: "Telegram", account: "研究资料订阅号", state: "独占绑给「沈言」· 不串台", mine: false },
            { platform: "LINE", account: "日本合作联络号", state: "独占绑给「沈言」· 不串台", mine: false },
          ],
        },
        {
          id: "shenyan",
          tabLabel: "研究策展秘书 · 沈言（管 2 个渠道）",
          rows: [
            { platform: "Telegram", account: "研究资料订阅号", state: "已绑给沈言 · 1 对 1 专属", mine: true },
            { platform: "LINE", account: "日本合作联络号", state: "已绑给沈言 · 1 对 1 专属", mine: true },
            { platform: "微信", account: "个人主力微信（日常与工作沟通）", state: "独占绑给「林疏」· 不串台", mine: false },
            { platform: "飞书（Lark）", account: "团队飞书工作号", state: "独占绑给「林疏」· 不串台", mine: false },
            { platform: "WhatsApp", account: "出差海外联络号", state: "独占绑给「林疏」· 不串台", mine: false },
          ],
        },
      ],
      marketDownloads: [
        {
          id: "tpl-software",
          typeClass: "market-type--pack",
          typeLabel: "整套项目组",
          name: "软件交付组 · 4 席协作蓝图",
          desc: "含架构师 + 全栈开发 + 审校测试 + 事务秘书，自带接力规范与 001/002 编号文档模板",
          btn: "下载组蓝图",
          done: "已加入本地组模板 ✓",
        },
        {
          id: "tpl-research",
          typeClass: "market-type--pack",
          typeLabel: "整套项目组",
          name: "研究与编辑组 · 3 席成稿蓝图",
          desc: "含资料调研 + 事实核验 + 专题主编，配好查证交接节奏与深度报告成稿结构",
          btn: "下载组蓝图",
          done: "已加入本地组模板 ✓",
        },
        {
          id: "tpl-product",
          typeClass: "market-type--pack",
          typeLabel: "整套项目组",
          name: "产品设计三人组 · 3 席方案蓝图",
          desc: "含需求分析 + 交互架构 + 评审把关，适合快速收口功能方案与改动边界",
          btn: "下载组蓝图",
          done: "已加入本地组模板 ✓",
        },
        {
          id: "sec-ops",
          typeClass: "market-type--skill",
          typeLabel: "单个秘书",
          name: "事务总管秘书人格模板",
          desc: "克制干练的日常与进度总管，擅长长任务催办、阶段速报与发群前精简提炼",
          btn: "下载秘书模板",
          done: "已加入秘书库 ✓",
        },
        {
          id: "sec-curator",
          typeClass: "market-type--mcp",
          typeLabel: "单个秘书",
          name: "研究策展秘书人格模板",
          desc: "专注资料追踪、主题摘录与跨日记忆沉淀，适合搭配研究型项目组使用",
          btn: "下载秘书模板",
          done: "已加入秘书库 ✓",
        },
      ],
      uploadWhat: {
        group: "软件交付组（4 席分工规范、@ 接力节奏与编号文档结构蓝图）",
        secretary: "事务总管秘书（性格设定、汇报口径与审批提案风格模板）",
      },
      publishBtn: "模拟上传到公开市场",
      publishDone: "已发布到公开市场 ✓",
    },
    en: {
      scattered: [
        ["Copy spec → Paste to Backend AI", "software"],
        ["Step into a meeting → Run freezes", "solo"],
        ["One chat drafts & researches → Drift", "research"],
        ["429 rate limits drop mid-flight", ""],
        ["Backend done → Paste diff to Reviewer", "software"],
        ["Unchecked citations → Manual re-audit", "research"],
        ["Away from desk → No visibility or nod", "solo"],
        ["Old decisions split across AI apps", ""],
        ["Review notes → Paste back to Dev", "software"],
        ["Fear runaway sends → Glued to screen", "solo"],
        ["Mixed plugins → Styles bleed together", ""],
        ["Outputs buried in chat → No doc IDs", "research"],
      ],
      setups: {
        software: {
          folio: "TEMPLATE 01 · SOFTWARE DELIVERY GROUP (4 SEATS)",
          title: "Software Delivery Group · 4-Seat Relay",
          desc: "Seat architect, full-stack engineer, reviewer, and secretary around one shared table. Once 001 Spec locks in, engineering takes over on an isolated branch and hands straight to review—zero manual pasting.",
          ratio: "4-seat desk relay · You approve key gates",
          barWidth: "90%",
          coverSummary: "No more pasting between architect, engineer, and reviewer · Deliverables land as numbered docs",
          items: [
            ["Tech Architect", "Scopes requirements and interface boundaries, publishes Doc 001, and @-mentions engineering", "Locks spec · Hands off to dev"],
            ["Full-Stack Engineer", "Implements changes on an isolated parallel branch and clears edge questions right in group chat", "Isolated branch · Aligns in group"],
            ["Reviewer & QA", "Audits timeouts, concurrency, and regressions, publishing Doc 002 checklist before sign-off", "Catches regressions · Files Doc 002"],
            ["Personal Secretary", "Maintains the shared progress ledger, summarizes milestones, and opens approval cards for big moves", "Tracks runs · Asks your sign-off"],
          ],
        },
        research: {
          folio: "TEMPLATE 02 · RESEARCH & EDITORIAL GROUP (3 SEATS)",
          title: "Research & Editorial Group · 3-Seat Deep Report",
          desc: "Stop forcing one chat window to research, verify, and polish at once. Three focused seats divide source gathering, fact checking, and final voice—filing every revision as clean numbered documents.",
          ratio: "3-seat verification · Traceable numbered drafts",
          barWidth: "84%",
          coverSummary: "Research, verification, and editing cleanly separated · Traceable from outline to final draft",
          items: [
            ["Field Researcher", "Surveys primary sources, historical context, and case data into a structured brief", "Primary sources · Structured brief"],
            ["Fact Checker", "Audits dates, figures, and citations line by line, flagging weak claims before editing", "Audits citations · Catches drift"],
            ["Lead Editor", "Shapes narrative arc and consistent house voice into a publication-ready numbered doc", "Shapes arc · Ships final draft"],
            ["Shared Progress & Docs", "Outline, audit notes, and final manuscript live side by side—inspect or steer mid-run anytime", "Outline & draft · Filed by number"],
          ],
        },
        solo: {
          folio: "STUDIO 03 · SOLO ASSISTANT STUDIO",
          title: "Solo Assistant Studio · Secretary + Mobile",
          desc: "Even without a multi-seat project group, pair a memory-backed personal secretary with your favorite mobile chat apps so you can delegate follow-ups, review summaries, and approve actions from anywhere.",
          ratio: "9 external channels · Approval-gated execution",
          barWidth: "88%",
          coverSummary: "1-to-1 Secretary DM for daily ops · Stay in command from your phone",
          items: [
            ["Chief Secretary", "Keeps a distinct persona and persistent memory of your preferences—no repeating yourself daily", "Persistent memory · Learns your style"],
            ["9 External Channels", "Connect WeChat, Lark, Telegram, Discord, Slack, DingTalk, WeCom, WhatsApp, or LINE away from your desk", "9 real channels · Command remotely"],
            ["Editable Approval Gate", "Before dispatching group instructions or major changes, presents a card you can edit and approve", "Edit & approve before execution"],
            ["Daily Wrap-Up Ledger", "Compiles active group statuses and open decisions so you return to a clean executive brief", "Clean daily briefs · Ready to review"],
          ],
        },
      },
      workbench: {
        groupBadge: "Software Group · 4 Active",
        headerTitle: "Software Delivery Group (Orders & Refunds)",
        headerSub: "Live @ handoffs · Mobile messages reach the group only after your approval",
        progressBadge: (p) => `Progress ${p}%`,
        progressPercent: (p) => `${p}%`,
        turnCount: (n) => `Latest ${n} updates`,
        docsCount: (n) => `${n} numbered docs`,
        bridgeGroup: "Group Handoff",
        bridgeSec: "Approval Gate",
        bridgePulseGroup: "Relaying Now",
        bridgePulseApprove: "Approved → Sent",
        bridgePulseReject: "Held Back",
        flyChips: {
          task: ["/task Dispatch", "@Engineer", "Doc 001"],
          steer: ["Mid-Run Steer", "@Reviewer", "Doc 002"],
          progress: ["Status Rollup", "4-Seat Sync"],
          approve: (chName) => [`${chName} Approved`, "Gate Cleared ✓", "Group Dispatch"],
        },
        groupStatusDefault: "Dispatches directly to Software Delivery Group without disturbing other groups",
        groupStatusSent: (label) => `Sent “${label}” — live transcript, progress bar, and docs updated`,
        secStatusPending: "Pending your nod — edit the proposal above, then Approve or Send Back",
        secStatusApproved: (ch) => `Approved proposal from ${ch} — dispatched cleanly into the project group`,
        secStatusRejected: "Held back — nothing sent to the group; secretary drafted a tighter revision above",
        proposalTarget: "Target: Software Group (4 seats)",
        seats: {
          arch: { name: "Architect", done: "Finalized", active: "Syncing", wait: "Standby" },
          dev: { name: "Engineer", done: "Done", active: "Building", wait: "Queued" },
          rev: { name: "Reviewer", done: "Cleared", active: "Auditing", wait: "Pending" },
          sec: { name: "Secretary", done: "Wrapped", active: "Watching", wait: "On Duty" },
        },
        stages: {
          init: "Stage: Spec finalized, engineer implementing core flow",
          task: "Stage: Idempotency complete, handed off to @Reviewer",
          steer: "Stage: Reviewer cleared timeout & concurrent refund edge cases",
          approved: "Stage: Approved remote directive applied, ready for release",
        },
        commands: [
          {
            id: "task",
            title: "/task Assign Full-Stack Engineer",
            badge: "Task Handoff",
            badgeClass: "mock-kind--skill",
            desc: "Implement order idempotency per Doc 001, then @Reviewer directly for regression.",
            preview: "/task @Engineer Implement duplicate-order idempotency per 001-Order-Contract-Final and @Reviewer once unit checks pass.",
          },
          {
            id: "steer",
            title: "Steer Mid-Run @Reviewer",
            badge: "Mid-Run Steer",
            badgeClass: "mock-kind--warn",
            desc: "Notice tests only hitting happy paths? Steer review straight onto timeout retries and concurrent refunds.",
            preview: "@Reviewer Skip generic happy paths—focus specifically on payment-timeout retry and concurrent refund race cases, and update Doc 002.",
          },
          {
            id: "progress",
            title: "Check Progress Bar",
            badge: "Status Rollup",
            badgeClass: "mock-kind--mcp",
            desc: "Have your secretary summarize all 4 seats, open blockers, and finalized numbered docs.",
            preview: "Secretary: summarize all 4 seat statuses, any open blockers, and the latest numbered document states.",
          },
        ],
        channels: [
          {
            id: "wechat",
            name: "WeChat",
            fromTitle: "From your WeChat · Mobile",
            incoming: "Just stepped out of a meeting—tell the delivery group to finish refund concurrency checks before the test build, and leave billing untouched tonight.",
            proposal: "@Engineer @Reviewer Per owner's update: prioritize refund concurrency and timeout edge cases for tonight's test build; defer billing changes until tomorrow.",
            revised: "@Engineer @Reviewer Finish refund concurrency checks for tonight's test build only; leave billing untouched and update Doc 002.",
          },
          {
            id: "telegram",
            name: "Telegram",
            fromTitle: "From your Telegram · Mobile",
            incoming: "Read Doc 001 on the train—fields look great. Give the group the green light to lock this version and finish regression.",
            proposal: "@Engineer @Reviewer Owner reviewed 001-Order-Contract-Final and confirmed the schema. Please proceed directly to regression wrap-up.",
            revised: "@Engineer @Reviewer Doc 001 is confirmed final—please complete regression checks and log results in Doc 002.",
          },
          {
            id: "lark",
            name: "Lark",
            fromTitle: "From your Lark · Mobile",
            incoming: "Client changed Friday's demo order—push statement export back and make sure order rollback is rock solid first.",
            proposal: "@Architect @Engineer @Reviewer Demo priority shift: lock down the order rollback flow first; move statement export to the next sprint.",
            revised: "@Engineer @Reviewer Focus this round on rock-solid order rollback for Friday's demo; defer statement export.",
          },
          {
            id: "whatsapp",
            name: "WhatsApp",
            fromTitle: "From your WhatsApp · Mobile",
            incoming: "Just landed—nudge the reviewer to wrap Doc 002 so I can sign off when I reach my laptop in 30 minutes.",
            proposal: "@Reviewer Please finalize 002-Boundary-Regression-Checklist within 30 minutes and flag any remaining risks for owner review.",
            revised: "@Reviewer Wrap up Doc 002 within 30 minutes with clear pass/risk items ready for sign-off.",
          },
          {
            id: "line",
            name: "LINE",
            fromTitle: "From your LINE · Mobile",
            incoming: "Tokyo partner asked if order error messages are bilingual—ask engineering to include both English and Chinese copy.",
            proposal: "@Engineer Please add bilingual (EN/ZH) error messages for the order endpoints, then @Reviewer to check response consistency.",
            revised: "@Engineer Add bilingual (EN/ZH) order error copy and @Reviewer for a quick check; keep all other scope unchanged.",
          },
        ],
        initialMessages: [
          {
            who: "Tech Architect",
            tag: "09:40 · Spec Handoff",
            tone: "",
            text: "Finalized 001-Order-Contract-Final with state transitions and error rules. @Engineer please begin on an isolated branch.",
          },
          {
            who: "Full-Stack Engineer",
            tag: "10:12 · Status Update",
            tone: "is-jade",
            text: "Core order creation and state flow are passing—shared progress moved to 65%. Ready for idempotency & refund priority.",
          },
        ],
        actionTurns: {
          task: [
            {
              who: "You · Group Directive",
              tag: "Just now · /task",
              tone: "is-seal",
              text: "/task @Engineer Implement duplicate-order idempotency per 001-Order-Contract-Final and @Reviewer for regression.",
            },
            {
              who: "Full-Stack Engineer → @Reviewer",
              tag: "Auto-relay · 80%",
              tone: "is-jade",
              text: "Done—idempotency guard and retry checks are green on the branch. @Reviewer handing over for Doc 002 regression.",
            },
          ],
          steer: [
            {
              who: "You · Mid-Run Steering",
              tag: "Just now · @Reviewer",
              tone: "is-seal",
              text: "@Reviewer Focus strictly on payment-timeout retries and concurrent refund race cases, and log them in Doc 002.",
            },
            {
              who: "Reviewer & QA",
              tag: "Steered · 92%",
              tone: "is-jade",
              text: "On it—caught 1 duplicate-refund edge case under concurrent retries and updated 002-Boundary-Regression-Checklist.",
            },
          ],
          progress: [
            {
              who: "Personal Secretary · Rollup",
              tag: "Live Summary",
              tone: "is-jade",
              text: "All 4 seats healthy with zero stalls: Doc 001 finalized, idempotency & edge audits moving smoothly—ready for your sign-off.",
            },
          ],
          approved: (channelName, msg) => ({
            who: `Personal Secretary · Approved Dispatch (via ${channelName})`,
            tag: "Approved ✓",
            tone: "is-jade",
            text: msg,
          }),
          rejected: (channelName) => ({
            who: `Approval Gate · Sent Back (via ${channelName})`,
            tag: "Not Sent to Group",
            tone: "is-seal",
            text: "Original draft held inside your Secretary DM with zero group message sent. A tighter revision is ready on the left.",
          }),
        },
        docs: {
          d1Name: "001-Order-Contract-Final",
          d1Done: "Finalized · Architect",
          d2Name: "002-Boundary-Regression-Checklist",
          d2States: {
            init: "Awaiting QA Audit",
            task: "QA Writing Now",
            steer: "Concurrency & Timeout Verified",
            approved: "Finalized · Ready for Review",
          },
        },
      },
      synthTabs: [
        { id: "all", label: "All 5 Volumes" },
        { id: "hand", label: "Hand of AI" },
        { id: "gate", label: "Gate of AI" },
        { id: "path", label: "Path of AI" },
        { id: "library", label: "Library of AI" },
        { id: "echoes", label: "Echoes of AI" },
      ],
      synthItems: [
        {
          id: "hand",
          name: "Hand of AI",
          vol: "Vol. I · Plugin Packs",
          desc: "Equips each project seat with its own focused plugin pack—architect gets design tools, reviewer gets audit checklists, zero bleed.",
          href: "../hand-of-ai/",
          cta: "Open Vol. I →",
        },
        {
          id: "gate",
          name: "Gate of AI",
          vol: "Vol. II · Model Routing",
          desc: "Keeps long multi-AI sessions alive with automatic cross-protocol failover on 429 limits, clean proxy routing, and transparent usage.",
          href: "../gate-of-ai/",
          cta: "Open Vol. II →",
        },
        {
          id: "path",
          name: "Path of AI",
          vol: "Vol. III · Isolated Identities",
          desc: "Lets one AI engine play multiple seats and secretaries simultaneously—separate role rules, login directories, and browser profiles.",
          href: "../path-of-ai/",
          cta: "Open Vol. III →",
        },
        {
          id: "library",
          name: "Library of AI",
          vol: "Vol. IV · Workspaces & Lore",
          desc: "Leaves original folders untouched while spinning up parallel branches, zero-copy large data, and a Yiting distilling project decisions.",
          href: "../library-of-ai/",
          cta: "Open Vol. IV →",
        },
        {
          id: "echoes",
          name: "Echoes of AI",
          vol: "Vol. V · History & Handoff",
          desc: "Full-text searches past sessions across supported local AI tools and packages clean context handoffs straight into new project groups.",
          href: "../echoes-of-ai/",
          cta: "Open Vol. V →",
        },
      ],
      synthHintAll: "All 5 volumes built in natively · Open any volume individually",
      synthHintOne: (name) => `Highlighting ${name}'s role inside the main studio`,
      secretaries: [
        {
          id: "linshu",
          tabLabel: "Chief of Staff · Linshu (3 channels)",
          rows: [
            { platform: "WeChat", account: "Primary Personal WeChat", state: "Bound to Linshu · 1-to-1", mine: true },
            { platform: "Lark (Feishu)", account: "Work Lark Account", state: "Bound to Linshu · 1-to-1", mine: true },
            { platform: "WhatsApp", account: "Travel & International Number", state: "Bound to Linshu · 1-to-1", mine: true },
            { platform: "Telegram", account: "Research Feed Account", state: "Exclusive to Shenyan · No Clash", mine: false },
            { platform: "LINE", account: "Tokyo Partner Account", state: "Exclusive to Shenyan · No Clash", mine: false },
          ],
        },
        {
          id: "shenyan",
          tabLabel: "Research Curator · Shenyan (2 channels)",
          rows: [
            { platform: "Telegram", account: "Research Feed Account", state: "Bound to Shenyan · 1-to-1", mine: true },
            { platform: "LINE", account: "Tokyo Partner Account", state: "Bound to Shenyan · 1-to-1", mine: true },
            { platform: "WeChat", account: "Primary Personal WeChat", state: "Exclusive to Linshu · No Clash", mine: false },
            { platform: "Lark (Feishu)", account: "Work Lark Account", state: "Exclusive to Linshu · No Clash", mine: false },
            { platform: "WhatsApp", account: "Travel & International Number", state: "Exclusive to Linshu · No Clash", mine: false },
          ],
        },
      ],
      marketDownloads: [
        {
          id: "tpl-software",
          typeClass: "market-type--pack",
          typeLabel: "Group Blueprint",
          name: "Software Delivery Group · 4 Seats",
          desc: "Architect + Full-Stack Engineer + Reviewer + Secretary with built-in handoff habits and numbered doc templates",
          btn: "Download Group",
          done: "Saved to Group Templates ✓",
        },
        {
          id: "tpl-research",
          typeClass: "market-type--pack",
          typeLabel: "Group Blueprint",
          name: "Research & Editorial Group · 3 Seats",
          desc: "Researcher + Fact Checker + Lead Editor tuned for source-verified long-form reports",
          btn: "Download Group",
          done: "Saved to Group Templates ✓",
        },
        {
          id: "tpl-product",
          typeClass: "market-type--pack",
          typeLabel: "Group Blueprint",
          name: "Product Design Trio · 3 Seats",
          desc: "Requirements Analyst + Interaction Architect + Review Lead for crisp specs and scope alignment",
          btn: "Download Group",
          done: "Saved to Group Templates ✓",
        },
        {
          id: "sec-ops",
          typeClass: "market-type--skill",
          typeLabel: "Single Secretary",
          name: "Chief of Staff Secretary Persona",
          desc: "Calm, crisp follow-up secretary tuned for long-run tracking, brief recaps, and approval-ready drafts",
          btn: "Download Secretary",
          done: "Saved to Secretaries ✓",
        },
        {
          id: "sec-curator",
          typeClass: "market-type--mcp",
          typeLabel: "Single Secretary",
          name: "Research Curator Secretary Persona",
          desc: "Built for ongoing reading digests, clipping organization, and cross-day research memory",
          btn: "Download Secretary",
          done: "Saved to Secretaries ✓",
        },
      ],
      uploadWhat: {
        group: "Software Delivery Group (4-seat briefs, @ handoff cadence & numbered doc structure)",
        secretary: "Chief of Staff Secretary (persona traits, recap voice & approval-card habits)",
      },
      publishBtn: "Simulate Public Upload",
      publishDone: "Published to Public Market ✓",
    },
  };

  /* ------------------------------------------------------------------------
     Helpers & State
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function langData() {
    return DATA[getCurrentLang() === "en" ? "en" : "zh"];
  }

  let coverSetup = "software";
  let lbSetup = "software";
  let coverCycle = null;

  // Act II dual-window state (stored semantically so zh <-> en stays crisp)
  let wbMode = "group"; // "group" | "secretary"
  let selectedCmdId = "task";
  let selectedChannelId = "wechat";
  let proposalVersion = "proposal"; // "proposal" | "revised"
  let userCustomDraft = null; // null unless user manually edits textarea
  let progressVal = 65;
  let prevProgressVal = 65;
  let stageKey = "init";
  let doc2State = "init";
  let seatStates = { arch: "done", dev: "active", rev: "wait", sec: "active" };
  // Log entries are semantic descriptors rendered in active language
  let activityLog = []; // [{ kind: "task" | "steer" | "progress" | "approved" | "rejected", channelId?, customText? }]
  let lastGroupFeedback = null; // null | commandId
  let lastSecFeedback = "pending"; // "pending" | "approved" | "rejected"
  let pulseTimer = null;
  let launchFlashTimer = null;
  let landTimer = null;

  // Act III state
  let activeSynth = "all";
  let activeSecBind = "linshu";
  let activeMarketMode = "download";
  let activeUploadKind = "group";
  const downloadedIds = new Set();
  let publishedOnce = false;

  /* ------------------------------------------------------------------------
     1. Cover Plate (Auto-Cycle + Focus-Contrast Cloud + Sliding Ink Bar)
     ------------------------------------------------------------------------ */
  function renderCover(animate = false) {
    const d = langData();
    const lang = getCurrentLang() || "zh";
    const scatteredEl = document.getElementById("cover-scattered");
    if (scatteredEl) {
      scatteredEl.classList.add("has-focus");
      if (scatteredEl.children.length !== d.scattered.length || scatteredEl.dataset.lang !== lang) {
        scatteredEl.dataset.lang = lang;
        scatteredEl.innerHTML = d.scattered
          .map(([label, setupKey]) => `<span data-scene="${setupKey}">${label}</span>`)
          .join("");
      }
      Array.from(scatteredEl.children).forEach((el) => {
        el.classList.toggle("is-kept", el.dataset.scene === coverSetup);
      });
    }
    const setup = d.setups[coverSetup];
    document.querySelectorAll("[data-cover-scene]").forEach((btn) => {
      const active = btn.dataset.coverScene === coverSetup;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    const list = document.getElementById("cover-kit-list");
    if (list && setup) {
      list.innerHTML = setup.items
        .map(([name, , shortDesc]) => `<li><strong>${name}</strong><span>${shortDesc}</span></li>`)
        .join("");
    }
    const summary = document.getElementById("cover-kit-summary");
    if (summary && setup) {
      summary.textContent = setup.coverSummary;
      if (animate) HikooMotion.blurSwap(summary);
    }
    HikooMotion.syncSlider(document.querySelector(".cover-scene-tabs"));
  }

  /* ------------------------------------------------------------------------
     2. Act I Lookbook (Sliding Ink Bar + Blur-Fade Swap)
     ------------------------------------------------------------------------ */
  function renderLookbook(animate = false) {
    const d = langData();
    const setup = d.setups[lbSetup];
    if (!setup) return;
    document.querySelectorAll("[data-lookbook]").forEach((btn) => {
      const active = btn.dataset.lookbook === lbSetup;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    set("lb-folio", setup.folio);
    set("lb-title", setup.title);
    set("lb-desc", setup.desc);
    set("lb-ratio", setup.ratio);
    const bar = document.getElementById("lb-bar");
    if (bar) bar.style.width = setup.barWidth;
    const list = document.getElementById("lb-items");
    if (list) {
      list.innerHTML = setup.items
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
     3. Act II Dual-Window Interactive Studio (Living Conduit + Flying Chips)
     ------------------------------------------------------------------------ */
  function pulseBridge(labelText) {
    const bridge = document.getElementById("sync-bridge");
    const label = document.getElementById("sync-bridge-label");
    if (!bridge) return;
    bridge.classList.remove("is-pulsing");
    void bridge.offsetWidth;
    bridge.classList.add("is-pulsing");
    if (label && labelText) label.textContent = labelText;
    window.clearTimeout(pulseTimer);
    pulseTimer = window.setTimeout(() => {
      bridge.classList.remove("is-pulsing");
      const wb = langData().workbench;
      if (label) label.textContent = wbMode === "group" ? wb.bridgeGroup : wb.bridgeSec;
    }, 780);
  }

  function getChannel(wb, id) {
    return wb.channels.find((c) => c.id === id) || wb.channels[0];
  }

  function renderWorkbenchLeft(animateMode = false) {
    const lang = getCurrentLang() || "zh";
    const wb = langData().workbench;
    const hasActivity = activityLog.length > 0;

    document.querySelectorAll("[data-wb-mode]").forEach((btn) => {
      const active = btn.dataset.wbMode === wbMode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const panelGroup = document.getElementById("panel-mode-group");
    const panelSec = document.getElementById("panel-mode-secretary");
    if (panelGroup) panelGroup.hidden = wbMode !== "group";
    if (panelSec) panelSec.hidden = wbMode !== "secretary";

    if (animateMode) {
      HikooMotion.blurSwap(wbMode === "group" ? panelGroup : panelSec);
    }

    const resetBtn1 = document.getElementById("btn-reset-demo");
    const resetBtn2 = document.getElementById("btn-reset-demo-sec");
    if (resetBtn1) resetBtn1.hidden = !hasActivity;
    if (resetBtn2) resetBtn2.hidden = !hasActivity;

    const bridgeLabel = document.getElementById("sync-bridge-label");
    const bridge = document.getElementById("sync-bridge");
    if (bridgeLabel && bridge && !bridge.classList.contains("is-pulsing")) {
      bridgeLabel.textContent = wbMode === "group" ? wb.bridgeGroup : wb.bridgeSec;
    }

    // Mode 1: Commands
    const cmdList = document.getElementById("cmd-list");
    if (cmdList) {
      cmdList.innerHTML = wb.commands
        .map((cmd) => {
          const active = cmd.id === selectedCmdId;
          return `<li>
            <button type="button" class="cmd-card ${active ? "is-active" : ""}" data-cmd-id="${cmd.id}" aria-pressed="${active}">
              <span class="cmd-card-head">
                <strong class="cmd-card-title">${cmd.title}</strong>
                <span class="mock-kind ${cmd.badgeClass}">${cmd.badge}</span>
              </span>
              <span class="cmd-card-desc">${cmd.desc}</span>
            </button>
          </li>`;
        })
        .join("");
    }

    const activeCmd = wb.commands.find((c) => c.id === selectedCmdId) || wb.commands[0];
    const previewEl = document.getElementById("cmd-preview-text");
    if (previewEl && activeCmd) previewEl.textContent = activeCmd.preview;

    const groupStatus = document.getElementById("group-status-note");
    if (groupStatus) {
      if (lastGroupFeedback) {
        const sentCmd = wb.commands.find((c) => c.id === lastGroupFeedback);
        groupStatus.textContent = sentCmd ? wb.groupStatusSent(sentCmd.title) : wb.groupStatusDefault;
      } else {
        groupStatus.textContent = wb.groupStatusDefault;
      }
    }

    // Mode 2: 5 Channels + Editable Proposal Card (preserve DOM across clicks so pill slider glides)
    const channelPills = document.getElementById("channel-pills");
    if (channelPills) {
      if (channelPills.dataset.lang !== lang || !channelPills.querySelector("[data-channel-id]")) {
        channelPills.dataset.lang = lang;
        channelPills.innerHTML = wb.channels
          .map((ch) => {
            const active = ch.id === selectedChannelId;
            return `<button type="button" class="channel-pill ${active ? "is-active" : ""}" role="tab" aria-selected="${active}" data-channel-id="${ch.id}">${ch.name}</button>`;
          })
          .join("");
      } else {
        channelPills.querySelectorAll("[data-channel-id]").forEach((btn) => {
          const active = btn.dataset.channelId === selectedChannelId;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", String(active));
        });
      }
    }

    const ch = getChannel(wb, selectedChannelId);
    const chTitle = document.getElementById("incoming-channel-title");
    const chMsg = document.getElementById("incoming-channel-msg");
    const propTarget = document.getElementById("proposal-target-meta");
    if (chTitle) chTitle.textContent = ch.fromTitle;
    if (chMsg) chMsg.textContent = ch.incoming;
    if (propTarget) propTarget.textContent = wb.proposalTarget;

    const editor = document.getElementById("proposal-editor");
    if (editor) {
      const nextVal = userCustomDraft !== null ? userCustomDraft : ch[proposalVersion];
      if (editor.value !== nextVal) editor.value = nextVal;
    }

    const secStatus = document.getElementById("secretary-status-note");
    if (secStatus) {
      if (lastSecFeedback === "approved") {
        secStatus.textContent = wb.secStatusApproved(ch.name);
      } else if (lastSecFeedback === "rejected") {
        secStatus.textContent = wb.secStatusRejected;
      } else {
        secStatus.textContent = wb.secStatusPending;
      }
    }

    HikooMotion.syncSlider(document.querySelector(".mock-scene-bar"));
    if (wbMode === "secretary" && channelPills) {
      HikooMotion.syncSlider(channelPills);
      window.requestAnimationFrame(() => HikooMotion.syncSlider(channelPills));
    }
  }

  function buildRenderedMessages(wb) {
    const stream = [...wb.initialMessages];
    for (const ev of activityLog) {
      if (ev.kind === "task" || ev.kind === "steer" || ev.kind === "progress") {
        stream.push(...wb.actionTurns[ev.kind]);
      } else if (ev.kind === "approved") {
        const ch = getChannel(wb, ev.channelId);
        const msgText = ev.customText || ch[ev.version || "proposal"];
        stream.push(wb.actionTurns.approved(ch.name, msgText));
      } else if (ev.kind === "rejected") {
        const ch = getChannel(wb, ev.channelId);
        stream.push(wb.actionTurns.rejected(ch.name));
      }
    }
    return stream;
  }

  function renderWorkbenchRight(fromDispatch = false) {
    const wb = langData().workbench;
    const win = document.getElementById("mock-group-window");
    if (win) {
      win.dataset.clientStyle = wbMode === "group" ? "claude" : "opencode";
      if (fromDispatch) {
        win.classList.remove("is-just-launched");
        void win.offsetWidth;
        win.classList.add("is-just-launched");
        window.clearTimeout(launchFlashTimer);
        launchFlashTimer = window.setTimeout(() => win.classList.remove("is-just-launched"), 680);
      }
    }

    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    set("right-group-badge", wb.groupBadge);
    set("right-header-title", wb.headerTitle);
    set("right-header-sub", wb.headerSub);
    set("progress-stage-label", wb.stages[stageKey] || wb.stages.init);

    const badgeEl = document.getElementById("right-progress-badge");
    const pctEl = document.getElementById("progress-percent-text");
    if (fromDispatch && prevProgressVal !== progressVal && HikooMotion.animateNumber) {
      HikooMotion.animateNumber(badgeEl, prevProgressVal, progressVal, wb.progressBadge, 480);
      HikooMotion.animateNumber(pctEl, prevProgressVal, progressVal, wb.progressPercent, 480);
    } else {
      if (badgeEl) badgeEl.textContent = wb.progressBadge(progressVal);
      if (pctEl) pctEl.textContent = wb.progressPercent(progressVal);
    }
    prevProgressVal = progressVal;

    const fill = document.getElementById("progress-bar-fill");
    if (fill) fill.style.width = `${progressVal}%`;

    const seatsEl = document.getElementById("seat-pills");
    if (seatsEl) {
      const order = ["arch", "dev", "rev", "sec"];
      seatsEl.innerHTML = order
        .map((key) => {
          const st = seatStates[key];
          const meta = wb.seats[key];
          const cls = st === "done" ? "is-done" : st === "active" ? "is-active" : "";
          return `<span class="seat-pill ${cls}">${meta.name} · ${meta[st]}</span>`;
        })
        .join("");
    }

    const allMsgs = buildRenderedMessages(wb);
    const visibleMsgs = allMsgs.slice(-4);
    set("chat-turn-count", wb.turnCount(allMsgs.length));

    const streamEl = document.getElementById("mock-chat-stream");
    if (streamEl) {
      streamEl.innerHTML = visibleMsgs
        .map(
          (m) => `<li class="${m.tone}">
            <div class="mock-chat-who">
              <strong>${escapeHtml(m.who)}</strong>
              <span>${escapeHtml(m.tag)}</span>
            </div>
            <p class="mock-chat-text">${escapeHtml(m.text)}</p>
          </li>`
        )
        .join("");
    }

    set("docs-count", wb.docsCount(2));
    const docsEl = document.getElementById("mock-docs-list");
    if (docsEl) {
      const d2Status = wb.docs.d2States[doc2State] || wb.docs.d2States.init;
      const d2Done = doc2State === "steer" || doc2State === "approved";
      docsEl.innerHTML = `
        <li>
          <span class="mock-c-name">${wb.docs.d1Name}</span>
          <span class="mock-c-state"><i class="live-dot" aria-hidden="true"></i>${wb.docs.d1Done}</span>
        </li>
        <li>
          <span class="mock-c-name">${wb.docs.d2Name}</span>
          <span class="mock-c-state"><i class="live-dot ${d2Done ? "" : "live-dot--warn"}" aria-hidden="true"></i>${d2Status}</span>
        </li>
      `;
    }

    if (fromDispatch) {
      HikooMotion.blurSwap(document.querySelector("#mock-group-window .mock-client-header"));
    }
  }

  function dispatchGroupCommand() {
    const wb = langData().workbench;
    const activeCmd = wb.commands.find((c) => c.id === selectedCmdId) || wb.commands[0];
    const activeCard = document.querySelector("#cmd-list .cmd-card.is-active");
    if (activeCard) {
      activeCard.classList.remove("is-sending");
      void activeCard.offsetWidth;
      activeCard.classList.add("is-sending");
    }

    pulseBridge(wb.bridgePulseGroup);
    HikooMotion.launchFlyingChips(
      activeCard || document.getElementById("btn-send-group"),
      document.getElementById("mock-group-window"),
      wb.flyChips?.[selectedCmdId] || [activeCmd.title]
    );

    activityLog.push({ kind: selectedCmdId });
    lastGroupFeedback = selectedCmdId;

    if (selectedCmdId === "task") {
      progressVal = Math.max(progressVal, 80);
      if (stageKey === "init") stageKey = "task";
      if (doc2State === "init") doc2State = "task";
      seatStates = { arch: "done", dev: "done", rev: "active", sec: "active" };
    } else if (selectedCmdId === "steer") {
      progressVal = Math.max(progressVal, 92);
      if (stageKey !== "approved") stageKey = "steer";
      if (doc2State !== "approved") doc2State = "steer";
      seatStates = { arch: "done", dev: "done", rev: "done", sec: "active" };
    }

    window.clearTimeout(landTimer);
    landTimer = window.setTimeout(() => {
      renderWorkbenchLeft(false);
      renderWorkbenchRight(true);
    }, 280);
  }

  function approveProposal() {
    const wb = langData().workbench;
    const editor = document.getElementById("proposal-editor");
    const editedVal = editor ? editor.value.trim() : "";
    const ch = getChannel(wb, selectedChannelId);
    const defaultVal = ch[proposalVersion];
    const isCustom = editedVal && editedVal !== defaultVal;

    const proposalCard = document.querySelector(".proposal-card");
    if (proposalCard) {
      proposalCard.classList.remove("is-sending");
      void proposalCard.offsetWidth;
      proposalCard.classList.add("is-sending");
    }

    pulseBridge(wb.bridgePulseApprove);
    HikooMotion.launchFlyingChips(
      proposalCard || document.getElementById("btn-approve-proposal"),
      document.getElementById("mock-group-window"),
      wb.flyChips?.approve ? wb.flyChips.approve(ch.name) : [ch.name]
    );

    activityLog.push({
      kind: "approved",
      channelId: selectedChannelId,
      version: proposalVersion,
      customText: isCustom ? editedVal : null,
    });
    lastSecFeedback = "approved";
    progressVal = 100;
    stageKey = "approved";
    doc2State = "approved";
    seatStates = { arch: "done", dev: "done", rev: "done", sec: "done" };

    window.clearTimeout(landTimer);
    landTimer = window.setTimeout(() => {
      renderWorkbenchLeft(false);
      renderWorkbenchRight(true);
    }, 280);
  }

  function rejectProposal() {
    window.clearTimeout(landTimer);
    const wb = langData().workbench;
    activityLog.push({ kind: "rejected", channelId: selectedChannelId });
    lastSecFeedback = "rejected";
    proposalVersion = "revised";
    userCustomDraft = null;

    renderWorkbenchLeft(false);
    renderWorkbenchRight(false);
    pulseBridge(wb.bridgePulseReject);
    HikooMotion.blurSwap(document.querySelector(".proposal-card"));
  }

  function resetDemo() {
    window.clearTimeout(landTimer);
    activityLog = [];
    progressVal = 65;
    stageKey = "init";
    doc2State = "init";
    seatStates = { arch: "done", dev: "active", rev: "wait", sec: "active" };
    proposalVersion = "proposal";
    userCustomDraft = null;
    lastGroupFeedback = null;
    lastSecFeedback = "pending";

    renderWorkbenchLeft(false);
    renderWorkbenchRight(false);
  }

  /* ------------------------------------------------------------------------
     4. Act III · Five-in-One Synthesis, 5-Channel Binding & Template Market
     ------------------------------------------------------------------------ */
  function renderEcosystem() {
    const lang = getCurrentLang() || "zh";
    const d = langData();

    /* 01 Five-in-One Synthesis (preserve buttons so ink bar slides smoothly) */
    const synthTabsEl = document.getElementById("synth-tabs");
    if (synthTabsEl) {
      if (synthTabsEl.dataset.lang !== lang || !synthTabsEl.querySelector("[data-synth]")) {
        synthTabsEl.dataset.lang = lang;
        synthTabsEl.innerHTML = d.synthTabs
          .map((t) => {
            const active = t.id === activeSynth;
            return `<button type="button" class="habit-btn ${active ? "is-active" : ""}" role="tab" aria-selected="${active}" data-synth="${t.id}">${t.label}</button>`;
          })
          .join("");
      } else {
        synthTabsEl.querySelectorAll("[data-synth]").forEach((btn) => {
          const active = btn.dataset.synth === activeSynth;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", String(active));
        });
      }
    }

    const synthLedger = document.getElementById("synth-ledger");
    if (synthLedger) {
      synthLedger.innerHTML = d.synthItems
        .map((item) => {
          const hit = activeSynth === "all" || item.id === activeSynth;
          return `<li class="${hit ? "" : "is-dimmed"}">
            <div class="synth-vol">
              <strong>${item.name}</strong>
              <span>${item.vol}</span>
            </div>
            <p class="synth-desc">${item.desc}</p>
            <a class="rule-link" href="${item.href}">${item.cta}</a>
          </li>`;
        })
        .join("");
    }

    const synthHint = document.getElementById("synth-hint");
    if (synthHint) {
      if (activeSynth === "all") {
        synthHint.textContent = d.synthHintAll;
      } else {
        const found = d.synthItems.find((i) => i.id === activeSynth);
        synthHint.textContent = found ? d.synthHintOne(found.name) : d.synthHintAll;
      }
    }

    /* 02 Exact 5 Channels N:1 Secretary Binding (preserve buttons for smooth slider) */
    const secTabsEl = document.getElementById("sec-bind-tabs");
    if (secTabsEl) {
      if (secTabsEl.dataset.lang !== lang || !secTabsEl.querySelector("[data-sec-bind]")) {
        secTabsEl.dataset.lang = lang;
        secTabsEl.innerHTML = d.secretaries
          .map((s) => {
            const active = s.id === activeSecBind;
            return `<button type="button" class="habit-btn ${active ? "is-active" : ""}" role="tab" aria-selected="${active}" data-sec-bind="${s.id}">${s.tabLabel}</button>`;
          })
          .join("");
      } else {
        secTabsEl.querySelectorAll("[data-sec-bind]").forEach((btn) => {
          const active = btn.dataset.secBind === activeSecBind;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", String(active));
        });
      }
    }

    const activeSec = d.secretaries.find((s) => s.id === activeSecBind) || d.secretaries[0];
    const bindEl = document.getElementById("binding-ledger");
    if (bindEl && activeSec) {
      bindEl.innerHTML = activeSec.rows
        .map(
          (row) => `<li>
            <span class="binding-platform">${row.platform}</span>
            <span class="binding-account">${row.account}</span>
            <span class="mock-kind ${row.mine ? "mock-kind--skill" : "mock-kind--mcp"}">${row.state}</span>
          </li>`
        )
        .join("");
    }

    /* 03 Template Marketplace (Download & Extract/Upload) */
    document.querySelectorAll("[data-market-mode]").forEach((btn) => {
      const active = btn.dataset.marketMode === activeMarketMode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    const dlPanel = document.getElementById("market-panel-download");
    const upPanel = document.getElementById("market-panel-upload");
    if (dlPanel) dlPanel.hidden = activeMarketMode !== "download";
    if (upPanel) upPanel.hidden = activeMarketMode !== "upload";

    const dlList = document.getElementById("market-download-list");
    if (dlList) {
      dlList.innerHTML = d.marketDownloads
        .map((item) => {
          const done = downloadedIds.has(item.id);
          return `<li>
            <div class="market-item-main">
              <div class="market-item-top">
                <span class="market-type ${item.typeClass}">${item.typeLabel}</span>
                <strong>${item.name}</strong>
              </div>
              <p>${item.desc}</p>
            </div>
            <button type="button" class="market-act-btn ${done ? "is-done" : ""}" data-market-dl="${item.id}">
              ${done ? item.done : item.btn}
            </button>
          </li>`;
        })
        .join("");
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

    HikooMotion.syncSlider(synthTabsEl);
    HikooMotion.syncSlider(secTabsEl);
    HikooMotion.syncSlider(document.querySelector(".market-mode-tabs"));
  }

  function renderAll() {
    renderCover(false);
    renderLookbook(false);
    renderWorkbenchLeft(false);
    renderWorkbenchRight(false);
    renderEcosystem();
    window.requestAnimationFrame(() => HikooMotion.syncAllSliders());
  }

  /* ------------------------------------------------------------------------
     Event Bindings
     ------------------------------------------------------------------------ */
  function bootPage() {
    document.querySelectorAll("[data-cover-scene]").forEach((btn) => {
      btn.addEventListener("click", () => {
        coverSetup = btn.dataset.coverScene;
        renderCover(true);
        coverCycle?.start();
      });
    });

    document.querySelectorAll("[data-lookbook]").forEach((btn) => {
      btn.addEventListener("click", () => {
        lbSetup = btn.dataset.lookbook;
        renderLookbook(true);
      });
    });

    document.querySelectorAll("[data-wb-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.dataset.wbMode;
        if (nextMode === wbMode) return;
        wbMode = nextMode;
        renderWorkbenchLeft(true);
        renderWorkbenchRight(false);
      });
    });

    document.getElementById("cmd-list")?.addEventListener("click", (event) => {
      const card = event.target.closest("[data-cmd-id]");
      if (!card) return;
      selectedCmdId = card.dataset.cmdId;
      renderWorkbenchLeft(false);
      HikooMotion.blurSwap(document.querySelector(".cmd-preview"));
    });

    document.getElementById("btn-send-group")?.addEventListener("click", dispatchGroupCommand);

    document.getElementById("channel-pills")?.addEventListener("click", (event) => {
      const pill = event.target.closest("[data-channel-id]");
      if (!pill) return;
      selectedChannelId = pill.dataset.channelId;
      proposalVersion = "proposal";
      userCustomDraft = null;
      lastSecFeedback = "pending";
      renderWorkbenchLeft(false);
      HikooMotion.blurSwap(document.querySelector(".incoming-bubble"));
      HikooMotion.blurSwap(document.querySelector(".proposal-card"));
    });

    document.getElementById("proposal-editor")?.addEventListener("input", (event) => {
      userCustomDraft = event.target.value;
    });

    document.getElementById("btn-approve-proposal")?.addEventListener("click", approveProposal);
    document.getElementById("btn-reject-proposal")?.addEventListener("click", rejectProposal);
    document.getElementById("btn-reset-demo")?.addEventListener("click", resetDemo);
    document.getElementById("btn-reset-demo-sec")?.addEventListener("click", resetDemo);

    document.getElementById("synth-tabs")?.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-synth]");
      if (!btn) return;
      activeSynth = btn.dataset.synth;
      renderEcosystem();
    });

    document.getElementById("sec-bind-tabs")?.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-sec-bind]");
      if (!btn) return;
      activeSecBind = btn.dataset.secBind;
      renderEcosystem();
      HikooMotion.blurSwap(document.getElementById("binding-ledger"));
    });

    document.querySelectorAll("[data-market-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMarketMode = btn.dataset.marketMode;
        renderEcosystem();
        const activePanel = document.getElementById(
          activeMarketMode === "download" ? "market-panel-download" : "market-panel-upload"
        );
        HikooMotion.blurSwap(activePanel);
      });
    });

    document.getElementById("market-download-list")?.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-market-dl]");
      if (!btn) return;
      const id = btn.dataset.marketDl;
      if (downloadedIds.has(id)) downloadedIds.delete(id);
      else downloadedIds.add(id);
      renderEcosystem();
      const refreshed = document.querySelector(`[data-market-dl="${id}"]`);
      if (refreshed) {
        refreshed.classList.add("is-pop");
        window.setTimeout(() => refreshed.classList.remove("is-pop"), 380);
      }
    });

    document.querySelectorAll("[data-upload-kind]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeUploadKind = btn.dataset.uploadKind;
        publishedOnce = false;
        renderEcosystem();
        HikooMotion.blurSwap(document.querySelector(".upload-preview"));
      });
    });

    document.getElementById("btn-mock-publish")?.addEventListener("click", () => {
      publishedOnce = !publishedOnce;
      renderEcosystem();
      const pubBtn = document.getElementById("btn-mock-publish");
      if (pubBtn) {
        pubBtn.classList.add("is-pop");
        window.setTimeout(() => pubBtn.classList.remove("is-pop"), 380);
      }
    });

    window.addEventListener("hikoo:lang", renderAll);
    registerPageCopy(PAGE_COPY);
    renderAll();

    coverCycle = HikooMotion.createAutoCycle({
      containerSelector: ".cover-plate",
      fillId: "cover-auto-fill",
      keys: ["software", "research", "solo"],
      getCurrent: () => coverSetup,
      onSelect: (nextKey) => {
        coverSetup = nextKey;
        renderCover(true);
      },
      intervalMs: 4600,
    });
    coverCycle?.start();
  }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", bootPage); } else { bootPage(); }
}
