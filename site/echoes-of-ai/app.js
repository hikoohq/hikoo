import { getCurrentLang, registerPageCopy } from "../assets/scripts/i18n.js";
import { HikooMotion } from "../assets/scripts/motion.js";

export const PAGE_COPY = {
    zh: {
      _title: "AI的回响 · Echoes of AI — 各家 AI 旧对话一处秒搜，换家接棒免复制",
      _description:
        "独立轻量工具 AI的回响：后台自动增量索引、100% 只读归档并跨引擎毫秒级全文检索本机各类 AI 历史对话；支持同家续聊或跨引擎预览交接，配合「知识库 · 忆庭」批量复盘沉淀。",
      brandAria: "AI的回响 · Echoes of AI 回到页首",
      brandName: "AI的回响",
      brandSub: "Echoes of AI",
      nav: {
        handoff: "壹 · 跨 AI 交接",
        knowledge: "贰 · 秒搜复盘",
        boundaries: "叁 · 只读与轻搭",
        showcase: "真实小窗",
        start: "三步上手",
        cta: "三步上手",
      },
      navAria: "章节导航",
      cover: {
        rubric: "卷伍 · AI的回响 · ECHOES OF AI",
        aside: "轻量独立小窗 · 后台增量索引、跨引擎秒搜与知识库·忆庭",
        line1: "各家 AI 旧对话一处秒搜，",
        line2: "换家接棒不用复制粘贴。",
        epigraph: "「 聊透的好主意可舍不得弄丢呀，换张书桌也能接着说完 」",
        folio: "扉页 · 解决什么问题",
        lead: "昨天敲定的细节、上周排通的报错全散在不同 AI 窗口里；关了找不到，换家接着聊还得往上翻几十屏当人肉复制机，真磨人呀。",
        copy: "单装 AI的回响 就省心啦——后台自动增量索引并 100% 只读归档各类本地 AI（Claude Code、Codex、OpenCode、Antigravity 等）历史记录，跨引擎全文秒搜、预览交接单接棒，还能批量请「知识库 · 忆庭」提炼复盘。",
        ctaPrimary: "试试跨 AI 交接台 →",
        ctaSecondary: "看真实窗口",
        a1n: "壹 · 跨 AI 交接",
        a1t: "同家续聊，换家则预览编辑交接单无缝接棒。",
        a2n: "贰 · 增量索引与忆庭",
        a2t: "后台自动增量索引跨端秒搜原话，一次勾选多条对话请「知识库 · 忆庭」炼成笔记。",
        a3n: "叁 · 只读与轻搭",
        a3t: "全程只读绝不改原件，按需轻搭命路或主应用。",
        plateAria: "AI的回响 跨端只读秒搜、跨AI预览交接与忆庭批量复盘交互图版",
        plateKicker: "LIVE ARCHIVE · 跨端对话统一只读档案馆",
        plateMeta: "切换三类高频动作，看旧对话立刻派上用场",
        tabsAria: "切换回响核心场景",
        tabSearch: "跨家原话秒搜",
        tabHandoff: "跨 AI 预览交接",
        tabRecap: "忆庭批量复盘",
        plateFoot: "全程 100% 单向只读 · 绝不修改或移动任何 AI 原生历史文件",
      },
      ch1: {
        folio: "第一章 · READ-ONLY ARCHIVE & PREVIEWABLE HANDOFF",
        num: "壹",
        heading: "换家 AI 接手，带交接单续跑。",
        lead: "聊到一半卡壳或额度见底想换家试试？别再往上翻屏手工复制啦——自选最近 1–50 轮与工具摘要，先预览改顺手再一键交给目标 AI 续跑，原记录一毫不动哦。",
        painTag: "多款 AI 轮着用时的两桩磨人小事",
        pain1Title: "对话散在各自窗口，关掉就大海捞针",
        pain1Desc: "昨天定的接口、上周排的错各藏一处，想找回原话只能一个个窗口翻。",
        pain2Title: "换家 AI 接着聊，只能当人肉复制机",
        pain2Desc: "翻几十屏拼背景既费劲又容易漏掉关键约束，越换越累。",
        solTag: "AI的回响的解法",
        solLead: "内置 Harness 管理，100% 只读归档各类本地 AI 对话，秒搜原话、可预览交接。",
        solBody: "同家 AI 一键原会话续聊；跨家切换则自选近 1–50 轮生成可编辑交接单，审顺手再开新会话接棒，绝不改写原文件。",
        wbAria: "AI的回响 跨 AI 交接单编排与目标会话承接交互演示",
        leftTitle: "AI的回响 · 跨 AI 交接单编排",
        leftNote: "先预览可编辑 · 源记录只读",
        sessionTabsAria: "选择一段已归档的历史会话",
        turnsLabel: "截取轮次",
        turnsAria: "选择带入交接单的最近对话轮次",
        turns5: "最近 5 轮",
        turns15: "最近 15 轮",
        turns30: "最近 30 轮",
        targetLabel: "接棒 AI",
        targetAria: "选择承接本次交接单的目标 AI",
        bridge: "交接单接力",
        rightTitle: "新会话承接结果（预览交接单 → 立即续跑）",
        pendingBtn: "生成交接单并启动 →",
        footnote:
          "<strong>小提示：</strong>只读归档与全文秒搜支持各类本地 AI（如 <strong>Claude Code、Codex、OpenCode、Antigravity 等</strong>）；回同家原生续聊，跨家统一通过可编辑交接单新建会话，绝不强改别家原始记录。",
      },
      ch2: {
        folio: "第二章 · INCREMENTAL INDEX, SEARCH & YITING",
        num: "贰",
        heading: "后台增量秒搜原话，忆庭批量复盘。",
        lead: "后台静默自动增量索引，记不清哪家聊过也没关系——输几个关键词毫秒命中原话，还能把散落各处的十几段排查一次交给「知识库 · 忆庭」炼成清爽复盘笔记。",
        r1Title: "跨家秒搜原话，按小签秒收束",
        r1Body: "敲几个模糊关键词跨家直接命中原句；顺手按来源、本机私人小签或备注一筛，几秒翻出当初定好的口径。",
        r1Bar: "检索示例：「幂等 / 超时 / 发布」· 切换来源筛选",
        sourceFilterAria: "按 AI 工具来源筛选检索命中",
        fAll: "全部来源",
        r2Title: "来源随手开关，100% 只读",
        r2Body: "哪些本机 AI 需要归档在「来源管理」里逐项勾选或暂停；单向只读索引，绝不改写或搬动任何原文件。",
        r2Bar: "来源管理演示 · 点任意一行试试开关",
        r3Title: "勾选 1–20 条对话，忆庭批量复盘",
        r3Body: "把散落在不同 AI 里的 <strong>1–20 条对话</strong> 一次勾给内置<strong>忆庭</strong>，提炼出定案结论与避坑清单，你过目后再存进本地沉淀库哦。",
        chLocal: "本机历史归档与知识沉淀 · 已就绪",
        chTeam: "团队共享复盘库 · 筹备中",
        cloudAria: "GPT 经典血压原话词云",
        cloudKicker: "GPT 经典血压原话词云",
        cloudHint: "点任意一句，看忆庭怎么治",
        cloudLead: "这些原话是不是光看着就血压升高？不把踩过的坑炼成铁律留下来，下次开新窗照样听它再念一遍。",
        cloudStageAria: "点击原话查看忆庭复盘解法",
        r3Bar: "忆庭批量复盘 · 勾几条旧对话点提炼试试",
        distillBtn: "模拟忆庭提炼草稿",
        saveLocalTitle: "本机知识沉淀库",
        saveLocalSub: "存成清爽的结构化复盘笔记，随时检索",
        saveTeamTitle: "团队共享复盘库",
        saveTeamSub: "让团队共享架构决策与排障清单",
        devBadge: "筹备中",
      },
      ch3: {
        folio: "第三章 · SCOPE & ECOSYSTEM",
        num: "叁",
        heading: "只读不改原件，按需轻搭全系。",
        lead: "单装就能把本机各类外部对话搜清、接顺、复盘好，绝不绑架任何额外组件；日后想精确指定多开身份再顺手轻搭就好啦。",
        soloKicker: "单装即有 · 三条底线",
        soloTitle: "只装「AI的回响」就能跑满的完整闭环",
        optKicker: "按需轻搭 · 有需要再加",
        optTitle: "想继续扩展时自然衔接哪些工具",
        omtAria: "One more thing：Hikoo 主应用如AI所书介绍与全系快捷入口",
        omtBadge: "ONE MORE THING",
        omtSubkicker: "Hikoo 主应用 · 如AI所书 · AS AI HAS WRITTEN",
        omtTitle: "想连多 AI 群聊也一并贯通？直接上「如AI所书」。",
        omtBody: "单装回响管项目组外的零散记录；翻开五合一主应用「如AI所书」，项目组群聊讨论与各家外部对话就在同一处可搜、可交接、可自动沉淀，还有个人秘书在手机端随时同步哦。",
        omtP1: "五项能力原生合体，组内群聊与外部对话一处贯通",
        omtP2: "多 AI 同桌分工协作，忆庭自动沉淀讨论与文档",
        omtP3: "首席秘书 + 9 个外部渠道随时直连",
        omtCta: "前往 如AI所书（主应用）→",
        omtSuiteLabel: "或按需单独看看其他工具：",
        omtLinkPath: "命途 · 身份与多开 ↗",
        omtLinkLib: "友AI之馆 · 工作区零拷贝 ↗",
        omtLinkGate: "万径通 · 模型网关 ↗",
        omtLinkHand: "AI之手 · 插件包按需带入 ↗",
      },
      showcase: {
        folio: "真实窗口 · ACTUAL STANDALONE WINDOW",
        heading: "真实窗口长这样。",
        lead: "单装这一个小窗就行，自带「Harness 管理」。右边三枚书签正好对应前三章，点图可以放大细看哦。",
        zoomAria: "点击放大查看 AI的回响 独立窗口高清实景",
        imgAlt: "AI的回响 日间羊皮纸独立窗口真实界面",
        caption: "AI的回响独立窗口实景 · 查阅已归档会话与交接入口",
        zoomBtn: "放大细看",
        notesAria: "真实界面三条导览注脚",
        notesLeft: "书签导览",
        notesRight: "悬停或点印记联动",
        pin1Aria: "位置 1",
        pin2Aria: "位置 2",
        pin3Aria: "位置 3",
        c1Title: "左侧 · 跨来源秒搜与批量勾选（第二章）",
        c1Body: "输关键词秒搜各家原话，左侧勾选多条即可送交忆庭提炼复盘。",
        c2Title: "右侧 · 标签备注与顶部操作三键（第一章）",
        c2Body: '随手贴私人小签，「忆庭提炼」「延续会话」「跨身份交接」一键直达；搭 <a class="app-jump" href="../path-of-ai/">命途 ↗</a> 还能指定多开身份。',
        c3Title: "顶栏「来源管理 / 知识沉淀 / Harness 管理」（第三章）",
        c3Body: "独立开关扫描范围、翻看沉淀笔记，底栏常驻只读保护提示。",
        lbTitle: "AI的回响 · 独立小窗高清实景",
        lbClose: "合上 (ESC)",
        lbCap: "① 左侧：跨来源秒搜与批量勾选　·　② 右侧：标签备注与顶部三键　·　③ 顶栏「来源管理 / 知识沉淀 / Harness 管理」",
      },
      interlude: {
        line1: "「每一段聊透的好对话，都该有回响呀。」",
        line2: "跨家秒搜、带交接单续跑、批量复盘沉淀——再也不用手动画屏复制粘贴啦。",
      },
      finale: {
        ctaDownload: "前往下载页获取安装包 →",
        folio: "尾章 · 渐进式上手",
        heading: "渐进式上手，三步就好。",
        note: '全程只读零风险——先扫进现有旧对话，需要换 AI 时再一键交接。精准交接多开身份搭 <a class="app-jump" href="../path-of-ai/">命途 ↗</a>，贯通项目组群聊看 <a class="app-jump" href="../as-ai-has-written/">如AI所书 ↗</a>。',
        s1Title: "装上应用，开启只读来源",
        s1Body: "在内置「Harness 管理」与「来源管理」勾选本机正在用的各类 AI 客户端，全程单向只读，原历史文件一毫不动哦。",
        s1Flow: "识别本机各类 AI → 勾选只读来源 → 本地建索引零改动",
        s1Shot: "界面指引：「来源管理」页勾选已安装的本地 AI 客户端开关，底栏显示 100% 只读索引完成。",
        s2Title: "秒搜旧原话，顺手贴小签",
        s2Body: "在顶部搜索框按模糊原话、来源或时间定位旧对话；顺手贴上私人标签和简短备注，几周后照样一搜就着。",
        s2Flow: "关键词跨家命中 → 补私人小签与备注 → 几周后秒找回",
        s2Shot: "界面指引：左侧列表高亮命中关键词，右侧展示原对话正文并支持随手贴私人标签与检索备注。",
        s3Title: "原会话续聊，或跨 AI 交接复盘",
        s3Body: "回同家点「延续会话」接着聊；要换家接棒就点「跨身份交接」预览编辑交接单后启动，重要对话还能批量请忆庭复盘。",
        s3Flow: "选轮次预览交接单 → 一键换 AI 续跑 / 勾选多条忆庭复盘",
        s3Shot: "界面指引：跨 AI 交接预览弹窗可自选 1–50 轮并编辑正文，确认后直接拉起目标 AI 续跑。",
        shotBadge: "操作流程 · STEP",
        brand: "AI的回响 · Echoes of AI",
        tagline: "各家 AI 旧对话一处秒搜，换家接棒不用复制粘贴。",
        cta: "快速上手提示",
        mainApp: "直接看主应用「如AI所书」→",
        back: "浏览 Hikoo 全系",
        tip: '<strong>渐进式接入，单装即用哦：</strong>内置 Harness 管理，单向只读归档并秒搜本机各类 AI 历史；想精细交接到多开身份搭 <a class="app-jump" href="../path-of-ai/">命途 ↗</a>，想打通多 AI 项目组群聊看 <a class="app-jump" href="../as-ai-has-written/">如AI所书 ↗</a> 就好啦。',
        close: "收起",
        copy: "© 2026 AI的回响 · Echoes of AI · Hikoo Series",
        top: "回到扉页",
        home: "全系书目",
      },
      handoffSessions: {
        api: { tab: "Claude · 接口定稿" },
        timeout: { tab: "Codex · 超时复盘" },
        release: { tab: "OpenCode · 发布方案" },
      },
    },
    en: {
      _title: "Echoes of AI — Search Past AI Chats & Hand Off Without Copy-Paste",
      _description:
        "Standalone tool Echoes of AI: background automatic incremental indexing and 100% read-only archiving across local AI harnesses—search verbatim in milliseconds, preview editable cross-engine handoffs, and distill recaps into Knowledge Base (Yiting).",
      brandAria: "Echoes of AI back to top",
      brandName: "Echoes of AI",
      brandSub: "AI的回响",
      nav: {
        handoff: "I · Handoff",
        knowledge: "II · Search & Recap",
        boundaries: "III · Read-Only",
        showcase: "Real Window",
        start: "Quick Start",
        cta: "Quick Start",
      },
      navAria: "Section navigation",
      cover: {
        rubric: "VOL. V · ECHOES OF AI · STANDALONE TOOL",
        aside: "Lightweight standalone app · Background incremental index, search & Yiting",
        line1: "Search every local AI chat in one place.",
        line2: "Switch AIs without manual copy-paste.",
        epigraph: "“Good ideas shouldn't vanish when a window closes—pick them right back up.”",
        folio: "FRONTISPIECE · WHAT IT SOLVES",
        lead: "Yesterday's decisions and last week's fixes sit scattered across different AI windows—and switching AIs mid-task turns you into a copy-paste machine, right?",
        copy: "Open Echoes of AI instead: background automatic incremental indexing archives supported local AIs (Claude Code, Codex, OpenCode, Antigravity & more) 100% read-only, with millisecond cross-engine search, editable handoffs, and Knowledge Base (Yiting) distillation.",
        ctaPrimary: "Try Cross-AI Handoff →",
        ctaSecondary: "See Real Window",
        a1n: "I · Clean Handoff",
        a1t: "Resume natively in the same AI, or hand off via an editable brief.",
        a2n: "II · Search & Recap",
        a2t: "Search quotes across AIs and batch-distill 1–20 chats into notes.",
        a3n: "III · Strictly Read-Only",
        a3t: "Never alters original histories; pairs lightly with sibling tools.",
        plateAria: "Interactive preview of cross-AI search, editable handoff, and Yiting batch recaps",
        plateKicker: "LIVE ARCHIVE · UNIFIED READ-ONLY ARCHIVE",
        plateMeta: "Switch workflows to see old chats go right back to work",
        tabsAria: "Switch Echoes core workflow",
        tabSearch: "Cross-AI Search",
        tabHandoff: "Cross-AI Handoff",
        tabRecap: "Batch Recap",
        plateFoot: "Strictly one-way read-only · Original history files are never modified",
      },
      ch1: {
        folio: "CHAPTER I · READ-ONLY ARCHIVE & PREVIEWABLE HANDOFF",
        num: "I",
        heading: "Switch AIs with a clean handoff brief.",
        lead: "Stuck mid-task or low on quota? Skip scrolling forty screens—pick 1–50 recent turns plus tool summaries, edit the brief until it reads right, and launch straight into another AI with originals untouched.",
        painTag: "Two daily drains when rotating across local AIs",
        pain1Title: "Chats scattered across silos—closed windows hide answers",
        pain1Desc: "Decisions and root-cause fixes sit locked in separate apps with no unified search.",
        pain2Title: "Switching AIs turns you into a human copy-paste machine",
        pain2Desc: "Hand-copying fragments drops constraints and burns time when you're already in flow.",
        solTag: "Echoes of AI's Way",
        solLead: "Built-in Harness Manager archives local AI chats 100% read-only for instant search and clean handoffs.",
        solBody: "Continue natively in the same AI, or generate an editable 1–50 turn handoff brief to launch cleanly on another engine.",
        wbAria: "Interactive mock of composing a cross-AI handoff brief and launching a target session",
        leftTitle: "Echoes of AI · Cross-AI Handoff Composer",
        leftNote: "Editable preview · Original stays read-only",
        sessionTabsAria: "Choose an archived past conversation",
        turnsLabel: "Turn window",
        turnsAria: "Choose how many recent turns to carry",
        turns5: "Last 5 turns",
        turns15: "Last 15 turns",
        turns30: "Last 30 turns",
        targetLabel: "Hand off to",
        targetAria: "Choose the receiving AI",
        bridge: "Handoff Brief",
        rightTitle: "Target Session (Preview Brief → Resume Now)",
        pendingBtn: "Generate Brief & Launch →",
        footnote:
          "<strong>Quick note:</strong> Read-only archiving covers supported local AIs (such as <strong>Claude Code, Codex, OpenCode, Antigravity &amp; more</strong>). Same-AI resumes natively; cross-AI always starts clean via an editable brief.",
      },
      ch2: {
        folio: "CHAPTER II · INCREMENTAL INDEX, SEARCH & YITING",
        num: "II",
        heading: "Search verbatim & batch-distill notes.",
        lead: "Can't remember which AI you used? Type a phrase to hit the exact quote, toggle scan sources individually, and distill up to 20 chats into one crisp note.",
        r1Title: "Instant search across AIs & private tags",
        r1Body: "Match exact quotes across local histories in milliseconds, then narrow by source, private tags, or short notes.",
        r1Bar: "Search preview: “idempotent / timeout / release” · Filter by AI",
        sourceFilterAria: "Filter search hits by AI harness",
        fAll: "All Sources",
        r2Title: "Per-source toggles, 100% read-only",
        r2Body: "Toggle which local AI histories to index—or pause any source anytime—without ever editing or moving original files.",
        r2Bar: "Source control demo · Click any row to toggle scan scope",
        r3Title: "Check 1–20 chats for a Yiting batch recap",
        r3Body: "Select <strong>1–20 scattered chats</strong> across AIs and let the built-in <strong>Yiting</strong> synthesize confirmed decisions and checklists into your local recap library.",
        chLocal: "Local Archive & Recaps · Ready",
        chTeam: "Shared Team Recap Library · Soon",
        cloudAria: "Classic GPT verbatim quotes that hurt",
        cloudKicker: "CLASSIC GPT QUOTES THAT HURT",
        cloudHint: "Click any quote to see the cure",
        cloudLead: "Feeling your blood pressure rise already? Unless past lessons become written rules, every new chat will recite the exact same lines.",
        cloudStageAria: "Click a quote to see how Yiting fixes it",
        r3Bar: "Yiting batch recap · Check chats and distill",
        distillBtn: "Simulate Yiting Draft",
        saveLocalTitle: "Local Knowledge Base",
        saveLocalSub: "Save as a clean, searchable recap note on your Mac",
        saveTeamTitle: "Shared Team Recap Library",
        saveTeamSub: "Share distilled decisions and guides across your team",
        devBadge: "Soon",
      },
      ch3: {
        folio: "CHAPTER III · SCOPE & ECOSYSTEM",
        num: "III",
        heading: "Read-only by design, light to pair.",
        lead: "Complete on its own for searching, handing off, and distilling local AI chats—with zero edits to originals and optional pairings whenever you need them.",
        soloKicker: "STANDALONE · THREE GUARANTEES",
        soloTitle: "Complete solo workflow with Echoes of AI",
        optKicker: "OPTIONAL · LIGHT PAIRINGS",
        optTitle: "Natural companion tools when you expand",
        omtAria: "One More Thing: flagship main app As AI Has Written spotlight and sibling shortcuts",
        omtBadge: "ONE MORE THING",
        omtSubkicker: "HIKOO FLAGSHIP MAIN APP · AS AI HAS WRITTEN",
        omtTitle: "Want multi-AI group chats searchable in the same archive? Meet “As AI Has Written”.",
        omtBody: "Open our flagship 5-in-1 app As AI Has Written—uniting multi-AI project group discussions and external native histories in one searchable desk, backed by automatic Knowledge Base (Yiting) recaps and a chief secretary across 9 external channels.",
        omtP1: "All five tools built in—in-group & external histories unified",
        omtP2: "Multi-AI members collaborate with automatic Knowledge Base (Yiting) notes",
        omtP3: "Chief secretary + 9 external channels always within reach",
        omtCta: "Open As AI Has Written →",
        omtSuiteLabel: "Or explore sibling standalone tools:",
        omtLinkPath: "Path of AI · Multi-Open ↗",
        omtLinkLib: "Library of AI · Zero-Copy Workspaces ↗",
        omtLinkGate: "Gate of AI · Model Gateway ↗",
        omtLinkHand: "Hand of AI · Plugin Packs ↗",
      },
      showcase: {
        folio: "REAL WINDOW · STANDALONE",
        heading: "Here's the real window.",
        lead: "One light standalone app with built-in Harness Manager. Three bookmarks on the right map straight to Chapters I–III.",
        zoomAria: "Zoom in on the real Echoes of AI standalone window",
        imgAlt: "Real standalone daylight window of Echoes of AI",
        caption: "Real Echoes of AI window · Archived session details & handoff actions",
        zoomBtn: "Zoom In",
        notesAria: "Three interface callouts",
        notesLeft: "BOOKMARK GUIDE",
        notesRight: "Hover or click pins",
        pin1Aria: "Hotspot 1",
        pin2Aria: "Hotspot 2",
        pin3Aria: "Hotspot 3",
        c1Title: "Left · Cross-source search & batch checklist (Chapter II)",
        c1Body: "Search transcripts across local AIs and check threads for batch Yiting recaps.",
        c2Title: "Right · Tags, notes & top 3 actions (Chapter I)",
        c2Body: 'Attach private tags and trigger Yiting, Continue, or Handoff; pair <a class="app-jump" href="../path-of-ai/">Path of AI ↗</a> to target specific multi-open identities.',
        c3Title: "Top bar “Sources / Knowledge / Harness Manager” (Chapter III)",
        c3Body: "Control scan sources, browse recaps, and keep original files strictly read-only.",
        lbTitle: "Echoes of AI · Full-Resolution Window",
        lbClose: "Close (ESC)",
        lbCap: "① Left: Search & checklist  ·  ② Right: Tags & actions  ·  ③ Top bar Sources, Knowledge & Harness Manager",
      },
      interlude: {
        line1: "“Every hard-won conversation deserves an echo.”",
        line2: "Search across AIs, hand off cleanly, and distill recaps—zero copy-paste.",
      },
      finale: {
        ctaDownload: "Download Installer →",
        folio: "EPILOGUE · PROGRESSIVE ONBOARDING",
        heading: "Progressive setup, three steps.",
        note: 'Strictly read-only with zero risk—scan existing chats first, hand off whenever needed. Pair <a class="app-jump" href="../path-of-ai/">Path of AI ↗</a> for multi-open targets, or open <a class="app-jump" href="../as-ai-has-written/">As AI Has Written ↗</a>.',
        s1Title: "Install & enable read-only sources",
        s1Body: "Enable read-only scanning for whichever local AI clients you use in Harness Manager & Sources—leaving original history files untouched.",
        s1Flow: "Detect local AIs → Toggle read-only sources → Zero-edit local index",
        s1Shot: "Workflow guide: toggle local AI scan switches in Sources with background automatic incremental indexing and 100% read-only guarantee.",
        s2Title: "Search verbatim & jot quick tags",
        s2Body: "Search across histories by phrase, source, or date, and attach private tags and short notes so key discussions stay easy to recall.",
        s2Flow: "Phrase matches across AIs → Pin private tags & notes → Instant recall",
        s2Shot: "Workflow guide: highlighted search matches on the left with full transcript and private tags on the right.",
        s3Title: "Continue natively or hand off cleanly",
        s3Body: "Continue in the same AI, edit a cross-AI handoff brief to launch another engine, or batch-distill key threads with Knowledge Base (Yiting).",
        s3Flow: "Pick turns & preview brief → Launch target AI / Batch Yiting recap",
        s3Shot: "Workflow guide: editable Cross-AI Handoff dialog (1–50 turns) launching straight into the chosen target AI.",
        shotBadge: "Workflow · STEP",
        brand: "Echoes of AI · AI的回响",
        tagline: "Background incremental indexing, cross-engine search, handoff & Knowledge Base (Yiting).",
        cta: "Quick Start Notes",
        mainApp: "Open Main App “As AI Has Written” →",
        back: "Browse Hikoo Suite",
        tip: '<strong>Progressive & standalone:</strong> Built-in Harness Manager indexes supported local AIs strictly read-only. Pair <a class="app-jump" href="../path-of-ai/">Path of AI ↗</a> for multi-open targets or <a class="app-jump" href="../as-ai-has-written/">As AI Has Written ↗</a> to unify group chats too.',
        close: "Close",
        copy: "© 2026 Echoes of AI · Hikoo Series",
        top: "Back to Top",
        home: "Series Catalog",
      },
      handoffSessions: {
        api: { tab: "Claude · API Spec" },
        timeout: { tab: "Codex · Timeout Fix" },
        release: { tab: "OpenCode · Release" },
      },
    },
  };

if (typeof document !== "undefined") {
const DATA = {
    zh: {
      plateTabs: {
        search: {
          barLeft: '全库检索：<span class="echo-search-query">「幂等 / 超时 / 发布」</span>',
          barRight: "跨多端秒命中 4 条原话",
          rows: [
            {
              relay: false,
              title: "订单幂等下单与并发回归",
              engine: "Claude Code · 昨天",
              quote: "「请求头携带<mark>幂等键</mark>，15 分钟重试窗直接返回首次下单结果。」",
            },
            {
              relay: false,
              title: "流式降级压测与超时复盘",
              engine: "Codex · 3 天前",
              quote: "「将单次<mark>超时</mark>拆成首包与续传两段后，长回答压测零中断。」",
            },
            {
              relay: false,
              title: "秋季版本发布清单与多端走查",
              engine: "OpenCode + Antigravity",
              quote: "「每次<mark>发布</mark>前跑完 6 项核对并补齐窄屏验收，确保可一键回滚。」",
            },
          ],
          summary: "不用回想当初在哪家窗口里聊过——输入模糊关键词、私人标签或备注，瞬间跨各家原生历史命中原句。",
          pill: "多端原生历史 · 0 改动原文件",
        },
        handoff: {
          barLeft: '交接预览：<span class="echo-search-query">Claude Code (第 42 轮) → Codex</span>',
          barRight: "自选近 15 轮 · 0 复制粘贴",
          rows: [
            {
              relay: false,
              title: "源对话只读截取（近 15 轮）",
              engine: "Claude Code · 只读原档",
              quote: "保留已敲定的幂等键口径与接口字段约定，滤掉早期反复试错的噪音。",
            },
            {
              relay: false,
              title: "可选附带工具摘要 + 发前微调嘱咐",
              engine: "发前人工可编辑",
              quote: "附带 12 项已通过验证摘要，手写一句「直接补齐高并发重复回调 3 个边界用例」。",
            },
            {
              relay: true,
              title: "Codex 干净新会话直接承接开跑",
              engine: "一键启动新会话",
              quote: "上下文已对齐，直接发下一句就能续干；原 Claude Code 记录毫发无损。",
            },
          ],
          summary: "同家 AI 一键原会话续聊；换家 AI 接力一律先预览编辑交接单再启动新会话，彻底告别往上翻 40 屏复制。",
          pill: "先预览改完再发 · 零复制粘贴",
        },
        recap: {
          barLeft: '忆庭批量提炼：<span class="echo-search-query">已勾选 3 条跨 AI 对话（支持 1–20 条）</span>',
          barRight: "审阅后存入本机知识库",
          rows: [
            {
              relay: false,
              title: "跨 AI 散落排查一次收口",
              engine: "Claude + Codex + OpenCode",
              quote: "把分散在多个窗口里的幂等定稿、两段式超时与发布检查清单合并送交忆庭。",
            },
            {
              relay: true,
              title: "生成结构化复盘草稿供审阅",
              engine: "内置忆庭 · 人工拍板",
              quote: "自动拆出「定案结论 / 踩过的坑 / 下次复用清单」，你删改确认后才真正落盘。",
            },
          ],
          summary: "项目收尾不再把几十屏排障记录扔进回收站——勾选 1–20 条相关会话，一键炼成长期可检索的结构化复盘。",
          pill: "1–20 条批量收口 · 审阅再落盘",
        },
      },
      clients: {
        codex: { name: "Codex" },
        claude: { name: "Claude Code" },
        opencode: { name: "OpenCode" },
      },
      handoffSessions: {
        api: {
          sourceKey: "claude",
          sourceName: "Claude Code",
          title: "订单幂等下单与并发回归实现",
          totalTurns: 42,
          when: "昨天 19:40",
          lastQuoteRole: "Claude Code · 第 42 轮（已暂停）",
          lastQuote: "「已完成幂等键校验与重复提交拦截，还差高并发超时重试下的 3 个边界用例；当前额度快用完，建议交接给下一位接着补齐验证。」",
          briefByTurns: {
            5: "已同步最近 5 轮收尾结论：幂等键唯一约束已落地，重试窗口定为 15 分钟；待继续完成高并发下的重复回调边界测试。",
            15: "已同步最近 15 轮核心决策：明确由请求头携带幂等标识、服务端统一返回首次结果、异常超时不回滚已扣状态，并列出剩余 3 项边界验证清单。",
            30: "已同步最近 30 轮完整脉络：涵盖早期两套方案取舍、最终选定的幂等状态流转规则、接口返回口径，以及待补齐的并发回归与降级演练。",
          },
          toolSummary: "已附带工具摘要：共核对 4 份订单与回调核心文档，跑通 12 项基础验证用例，唯独并发重复提交的 3 项用例待补跑。",
          extraNote: "请沿用已确认的幂等口径，不要改动接口字段名；直接从并发重复提交的 3 个边界用例开始补齐并给出验证结论。",
        },
        timeout: {
          sourceKey: "codex",
          sourceName: "Codex",
          title: "流式响应降级压测与偶发超时复盘",
          totalTurns: 34,
          when: "3 天前",
          lastQuoteRole: "Codex · 第 34 轮（已归档）",
          lastQuote: "「已定位偶发超时出现在长文本首字等待阶段，把单次超时阈值拆分为首包与续传两段后压测稳定；下一步需整理上线回滚预案。」",
          briefByTurns: {
            5: "已同步最近 5 轮排查结果：根因为长回答首包等待触及旧阈值，拆分首包与续传超时后压测通过；待补充灰度上线检查项。",
            15: "已同步最近 15 轮定位过程：排除网络抖动与下游限流，确认问题出在流式首包等待计时，已验证两段式超时方案并记录对比数据。",
            30: "已同步最近 30 轮完整排障史：包含最初复现条件、三次失败假设的排除依据、最终两段式降级策略与上线前风险清单。",
          },
          toolSummary: "已附带工具摘要：汇总 3 轮压测耗时对比、超时错误日志定位结论与降级开关验证记录。",
          extraNote: "请基于已验证的两段式超时结论，帮我补一份清晰的灰度发布与一键回滚核对表，保持简洁可执行。",
        },
        release: {
          sourceKey: "opencode",
          sourceName: "OpenCode",
          title: "秋季版本发布检查清单与回滚演练",
          totalTurns: 28,
          when: "上周四",
          lastQuoteRole: "OpenCode · 第 28 轮（已归档）",
          lastQuote: "「版本核对步骤与静态资源校验已收拢到统一清单里，还缺面向非研发同学的发布公告模板与故障通知话术。」",
          briefByTurns: {
            5: "已同步最近 5 轮收尾进度：发布前 6 项核对步骤已确认无误，下一步只需补齐对外发布说明与应急通知话术。",
            15: "已同步最近 15 轮方案细节：明确灰度放量节奏、回滚触发阈值与各角色确认节点，并标出待补写的公告与通知清单。",
            30: "已同步最近 30 轮全流程背景：回顾上次发布踩过的缓存与版本口径坑，汇总本轮新版清单、回滚演练记录及对外沟通待办。",
          },
          toolSummary: "已附带工具摘要：已检查发布前 6 项构建校验与回滚演练记录，确认无阻塞项。",
          extraNote: "保留既有灰度与回滚步骤不动，请直接帮我写一版简洁的更新说明，并列出值班核对 5 要点。",
        },
      },
      handoffUi: {
        sourceMeta: (src, total, when) => `来源：${src} · 共 ${total} 轮 · ${when}`,
        sourceReadonly: "只读原档",
        optToolsName: "附带工具调用摘要",
        optToolsDesc: "把前序查过的文件结论与验证结果凝练带入，避免新 AI 重复排查",
        optToolsBadge: "工具摘要",
        optNoteName: "附带我的补充接力嘱咐（可编辑）",
        optNoteDesc: "发前手写一句明确要求，告诉接棒 AI 直接从哪一步往下干",
        optNoteBadge: "已编辑",
        statusCross: (src, dst, turns) => `将把 ${src} 近 ${turns} 轮编成交接单 → 启动 ${dst}`,
        statusSame: (src, turns) => `同家 ${src} 既可原会话延续，也可用近 ${turns} 轮交接单新开清爽分支`,
        btnDefault: "生成交接单并启动新会话 →",
        btnPending: (dst) => `生成交接单并启动 ${dst} →`,
        bridgeReady: "交接单接力",
        bridgeLaunching: "交接启动中",
        routeCross: (src, dst) => `${src} → ${dst} · 跨 AI 交接`,
        routeSame: (src) => `${src} → ${src} · 清爽分支交接`,
        pendingText: (title, turns, dst) => `编排台已调整参数（${title} · 近 ${turns} 轮 → ${dst}），下方仍是上一次启动的承接会话。`,
        rightSessionTitle: (dst) => `${dst} 新会话已承接并就绪`,
        rightSessionSub: (src, title) => `承接自 ${src}「${title}」· 交接单已审阅带入`,
        rightBadge: (turns) => `带入近 ${turns} 轮`,
        briefHeading: "已预览并带入的交接单内容",
        briefMeta: (tools, note) => {
          const parts = ["对话结论"];
          if (tools) parts.push("工具摘要");
          if (note) parts.push("补充嘱咐");
          return parts.join(" + ");
        },
        briefBlock1Who: "前序核心背景与已定决策",
        briefBlock1Tag: (turns) => `截取近 ${turns} 轮`,
        briefBlock2Who: "前序工具调用与验证摘要",
        briefBlock2TagOn: "已附带",
        briefBlock2TagOff: "未附带",
        briefBlock2OffText: "本次选择不附带工具调用摘要，仅保留精炼文字结论，保持新会话极简。",
        briefBlock3Who: "我的补充接力嘱咐（发前已编辑）",
        briefBlock3Tag: "人工微调",
        statusHeading: "承接状态与原记录保护",
        statusTag: "零复制粘贴",
        kvRouteKey: "交接方式",
        kvRouteCrossVal: (src, dst) => `跨 AI 预览交接（${src} → ${dst}）`,
        kvRouteSameVal: (src) => `清爽新会话交接（同家 ${src} 亦支持原会话延续）`,
        kvOrigKey: "原始会话文件",
        kvOrigVal: "100% 只读保留 · 原始记录零改动",
        kvReadyKey: "当前会话状态",
        kvReadyVal: "背景已对齐 · 可直接发下一句继续推进",
        footCross: (src, dst) => `原始 ${src} 会话丝毫未动；${dst} 已带着预览过的交接单就位，无需人工复制粘贴`,
        footSame: (src) => `原始 ${src} 会话丝毫未动；已用精简交接单开启干净新会话，告别冗长旧上下文`,
      },
      searchHits: [
        {
          harness: "claude",
          harnessLabel: "Claude Code",
          title: "订单幂等下单与并发回归实现",
          before: "命中原话：「统一由请求头携带 ",
          hit: "幂等键",
          after: "，15 分钟重试窗口内直接返回首次下单结果。」",
          meta: "签：接口定稿 · 昨天 · 备注：已确认回调字段",
        },
        {
          harness: "codex",
          harnessLabel: "Codex",
          title: "流式响应降级压测与偶发超时复盘",
          before: "命中原话：「将单次 ",
          hit: "超时",
          after: " 拆分为首包等待与续传两段后，长回答压测零中断。」",
          meta: "签：排障主力 · 3 天前 · 备注：两段阈值定案",
        },
        {
          harness: "opencode",
          harnessLabel: "OpenCode",
          title: "秋季版本发布检查清单与回滚演练",
          before: "命中原话：「每次 ",
          hit: "发布",
          after: " 前跑完 6 项核对并保留上一版回滚入口，确认无阻塞。」",
          meta: "签：上线清单 · 上周四 · 备注：含回滚步骤",
        },
        {
          harness: "antigravity",
          harnessLabel: "Antigravity",
          title: "多端设计走查与发布前体验复核",
          before: "命中原话：「补齐移动端窄屏折行检查，作为 ",
          hit: "发布",
          after: " 验收的最后一道人工把关。」",
          meta: "签：体验复核 · 上周二 · 备注：四端验收记录",
        },
      ],
      searchCount: {
        all: (n) => `跨多端 AI 共命中 ${n} 条原话`,
        claude: (n) => `仅看 Claude Code · 命中 ${n} 条`,
        codex: (n) => `仅看 Codex · 命中 ${n} 条`,
        opencode: (n) => `仅看 OpenCode · 命中 ${n} 条`,
        antigravity: (n) => `仅看 Antigravity · 命中 ${n} 条`,
      },
      sources: [
        { id: "claude", name: "Claude Code 原生历史", desc: "只读扫描本机对话记录，随时全文检索、延续或跨 AI 交接", badgeOn: "只读开启", badgeOff: "已暂停" },
        { id: "codex", name: "Codex 原生历史", desc: "只读收录会话正文与工具调用摘要，不改写原始对话记录", badgeOn: "只读开启", badgeOff: "已暂停" },
        { id: "opencode", name: "OpenCode 原生历史", desc: "纳入统一时间轴与全文搜索，支持一键预览交接给其他 AI", badgeOn: "只读开启", badgeOff: "已暂停" },
        { id: "antigravity", name: "Antigravity 历史记录", desc: "同步归入本机只读档案馆，跨各端搜原话不再遗漏任何角落", badgeOn: "只读开启", badgeOff: "已暂停" },
      ],
      sourceHint: (on, total) => `已开启 ${on} / ${total} 个只读来源`,
      sourceFootAll: "全部已绑定来源均为单向只读扫描——原始历史文件分毫不动，绝不改写或删除",
      sourceFootPartial: (offNames) => `已暂停「${offNames}」的新增扫描；原历史记录不受任何影响，随时可重新开启`,
      sourceFootNone: "当前已暂停全部新增扫描；原历史文件分毫未动，点击上方任意来源即可恢复",
      painCloudCurePrefix: (label) => `又听到 ${label}？忆庭这样治`,
      painCloud: [
        {
          id: "tiny-tweak",
          label: "「只是个小改动，应该直接就能跑」",
          size: "sm",
          tilt: "-1.1deg",
          shift: "2px",
          cure: "把昨晚踩出来的验证步骤和上线前核对项收进复用清单，告别盲目自信翻车。",
        },
        {
          id: "great-catch",
          label: "「你抓到了非常关键的一点！」",
          size: "xl",
          tilt: "-1.2deg",
          shift: "-2px",
          cure: "别再听它光夸你然后继续犯老毛病——忆庭把真实根因和反例写进避坑清单，下次开工先对照，不给复发机会。",
        },
        {
          id: "fake-api",
          label: "「你可以试试调用 client.autoSync()」",
          size: "md",
          tilt: "1deg",
          shift: "2px",
          cure: "把项目里真正跑通的接口签名、参数与命令口径记入忆庭档案，后续新会话照真实证据干活，不再瞎编 API。",
        },
        {
          id: "disclaimer",
          label: "「作为 AI 模型，我需要提醒你注意……」",
          size: "lg",
          tilt: "0.9deg",
          shift: "-1px",
          cure: "剥掉满屏免责声明与不说人话的官话套话，只留下「定案结论 / 踩过的坑 / 下次复用清单」三条硬干货。",
        },
        {
          id: "promise-break",
          label: "「好的，这次我保证不再动其他逻辑」",
          size: "md",
          tilt: "-1.1deg",
          shift: "1px",
          cure: "不再指望聊天窗靠印象记承诺——把敲定好的约束抽成白纸黑字的本地 Markdown，跨窗口永久生效。",
        },
        {
          id: "defensive",
          label: "「为了安全起见，我加了防御性兜底」",
          size: "xl",
          tilt: "1.1deg",
          shift: "-2px",
          cure: "把反复叮嘱过的「禁止无依据兜底与过度防御」沉淀为永久红线，下次开新窗直接约束，不再塞满废代码。",
        },
        {
          id: "paste-again",
          label: "「请再发一下刚才那段代码和报错」",
          size: "lg",
          tilt: "-0.8deg",
          shift: "2px",
          cure: "聊过 30 轮开始失忆？直接让忆庭抽干水分压成半页复盘，开干净新窗带进去满血续跑，不用再当复读机。",
        },
        {
          id: "not-a-bug",
          label: "「这不是 Bug，是为了兼容边界情况」",
          size: "md",
          tilt: "0.8deg",
          shift: "-1px",
          cure: "复盘时保留真实错误现场与来源对话链接，每条结论都能追溯出处，有据可查、不再扯皮。",
        },
        {
          id: "ellipsis",
          label: "「// 此处省略其余 200 行，保持不变」",
          size: "xl",
          code: true,
          tilt: "-0.7deg",
          shift: "1px",
          cure: "把完整落地口径与核查清单压进忆庭笔记，换更稳的客户端或开干净新窗时直接交接全貌，拒绝敷衍省略。",
        },
        {
          id: "fixed-lie",
          label: "「我已经把这个问题彻底修复好了！」",
          size: "lg",
          tilt: "1.2deg",
          shift: "-2px",
          cure: "忆庭会连同真实回归条件和边界用例一起记下来，再也不会「改 A 坏 B、修完 B 又把 A 改回去」。",
        },
        {
          id: "no-prev-chat",
          label: "「我无法访问你上一个窗口的对话」",
          size: "md",
          tilt: "-0.9deg",
          shift: "2px",
          cure: "打破窗口一关记忆归零的魔咒：复盘笔记与交接单留在你本机硬盘里，换窗口、换模型一秒接上。",
        },
        {
          id: "apology-loop",
          label: "「你说得完全正确，我刚才漏看了……」",
          size: "xl",
          tilt: "0.8deg",
          shift: "-1px",
          cure: "口头认错十次不如落盘一条定案结论：忆庭把关键文件边界与已验证事实收进复盘档，杜绝边道歉边重踩。",
        },
        {
          id: "unsolicited",
          label: "「如果你需要，我还可以顺便帮你改……」",
          size: "md",
          tilt: "1deg",
          shift: "1px",
          cure: "让复盘聚焦本轮已定案的边界与下一步清单，拒绝发散跑偏、少烧冤枉 Token。",
        },
        {
          id: "refactor-all",
          label: "「我顺便把整个文件重构得更优雅了」",
          size: "lg",
          tilt: "-1deg",
          shift: "-1px",
          cure: "把「最小改动、禁改既有主干」等项目规矩钉进本地沉淀库，新窗口一开场就标清雷区，绝不擅自乱改。",
        },
        {
          id: "confusion-loop",
          label: "「抱歉让你困惑了，让我重新梳理一下」",
          size: "lg",
          tilt: "0.7deg",
          shift: "2px",
          cure: "1–20 条绕圈排障一次收口成一页清爽笔记，结论不再埋在 80 屏废话里，随时检索直达最终拍板。",
        },
        {
          id: "from-scratch",
          label: "「要不要我先从头给你讲一遍背景？」",
          size: "sm",
          tilt: "-0.8deg",
          shift: "0px",
          cure: "几百条旧聊天不再沦为沉底坟场——平时秒搜原话，收尾一键炼成长期复利知识库。",
        },
      ],
      historianChats: [
        {
          id: "api",
          title: "订单幂等下单与并发回归实现",
          meta: "42 轮 · 昨天 · 已贴标签「接口定稿」",
          badge: "Claude Code",
          decision: "请求头携带幂等键，15 分钟重试窗直接返回首次结果",
          lesson: "高并发超时回调不可回滚已扣状态，需单独补边界回归",
        },
        {
          id: "timeout",
          title: "流式响应降级压测与偶发超时复盘",
          meta: "34 轮 · 3 天前 · 已贴标签「排障主力」",
          badge: "Codex",
          decision: "将超时拆分为首包等待与续传两段阈值并配一键降级",
          lesson: "长回答首字等待最易误触单段超时，上线前先压测长尾",
        },
        {
          id: "release",
          title: "秋季版本发布检查清单与回滚演练",
          meta: "28 轮 · 上周四 · 已贴标签「上线清单」",
          badge: "OpenCode",
          decision: "固化发布前 6 项校验与上一版回滚入口核对",
          lesson: "对外公告与值班核对表需同步演练，避免灰度口吻不一致",
        },
      ],
      historianUi: {
        selHint: (n) => `已勾选 ${n} 条（实际支持 1–20 条）`,
        actionEmpty: "请至少勾选 1 条历史对话，再请忆庭提炼复盘草稿",
        actionDirty: (n) => `已变更勾选（${n} 条），点击右侧按钮重新模拟提炼`,
        actionReady: (n) => `已基于 ${n} 条跨 AI 对话生成可审阅复盘草稿`,
        btnDefault: "模拟忆庭提炼草稿",
        btnDirty: "按新勾选重新提炼",
        kTitle: "拟定复盘标题",
        kSources: "合并来源对话",
        kDecisions: "提炼定案结论",
        kLessons: "避坑与复用清单",
        emptyTitle: "尚未选中历史对话",
        emptyBody: "在上方至少勾选 1 条对话后点击提炼，忆庭将把散落对话收口成结构化草稿。",
        draftTitleSingle: (t) => `《${t} · 专题复盘笔记》`,
        draftTitleMulti: (n) => `《秋季订单与发布链路 · ${n} 段跨 AI 合并复盘》`,
        saveBtn: "存入本机知识库",
        saveDone: "已存入本机知识库 ✓",
      },
      scope: {
        solo: [
          "<strong>内置 Harness 管理，开箱覆盖各类支持的本地 AI 历史：</strong>单装即可只读归档并全文检索本机 Claude Code、Codex、OpenCode、Antigravity 等原生对话，零前置依赖。",
          "<strong>绝不改动任何原始历史文件：</strong>搜索索引、私人标签与备注全部存在回响本地目录里，暂停某来源也绝不删改任何原生对话记录。",
          "<strong>诚实的续聊与交接边界：</strong>回到同一家 AI 时直接原生延续原会话；换不同 AI 引擎时一律经由可预览、可编辑的交接单新建承接会话，绝不伪造他家历史格式。",
        ],
        opt: [
          '<strong>需要交接给指定多开账号时，可按需搭配 <a class="app-jump" href="../path-of-ai/">命途 ↗</a>：</strong>当你把同一款 AI 拆成工作号与审校号时，「跨身份交接…」可直接选定目标多开身份，也能为忆庭指定专属身份。',
          '<strong>需要统一多仓工作区隔离与零拷贝时，可了解 <a class="app-jump" href="../library-of-ai/">友AI之馆 ↗</a>：</strong>回响专管你电脑上项目组之外的各端原生对话，友AI之馆专管多仓 Worktree 零拷贝与安全导出清理，各司其职、不冲突。',
          '<strong>想续跑时顺带切换不断流模型组或专属 Skill：</strong>后续也可按需了解 <a class="app-jump" href="../gate-of-ai/">万径通 ↗</a> 与 <a class="app-jump" href="../hand-of-ai/">AI之手 ↗</a>，或直接升级五合一主应用 <a class="app-jump" href="../as-ai-has-written/">如AI所书 ↗</a>。',
        ],
      },
    },
    en: {
      plateTabs: {
        search: {
          barLeft: 'Archive search: <span class="echo-search-query">“idempotent / timeout / release”</span>',
          barRight: "4 verbatim hits across local AIs",
          rows: [
            {
              relay: false,
              title: "Order Idempotency & Concurrency",
              engine: "Claude Code · Yesterday",
              quote: "“Carry the <mark>idempotent</mark> key in headers and return the first order response within 15 min.”",
            },
            {
              relay: false,
              title: "Streaming Fallback & Timeout Recap",
              engine: "Codex · 3 days ago",
              quote: "“Splitting <mark>timeout</mark> into first-byte and stream-continue eliminated long-reply drops.”",
            },
            {
              relay: false,
              title: "Autumn Release Checklist & UX Audit",
              engine: "OpenCode + Antigravity",
              quote: "“Run all 6 checks before each <mark>release</mark> and keep the prior rollback target warm.”",
            },
          ],
          summary: "Stop guessing which AI window held the answer—search verbatim quotes, private tags, or notes across supported local histories at once.",
          pill: "Multi-Harness Archive · Zero edits to originals",
        },
        handoff: {
          barLeft: 'Handoff brief: <span class="echo-search-query">Claude Code (Turn 42) → Codex</span>',
          barRight: "Last 15 turns · 0 copy-paste",
          rows: [
            {
              relay: false,
              title: "Read-only excerpt (Last 15 turns)",
              engine: "Claude Code · Read-Only",
              quote: "Carries the finalized idempotency contract and field rules while dropping early trial-and-error noise.",
            },
            {
              relay: false,
              title: "Optional tool summary + editable note",
              engine: "Editable before launch",
              quote: "Attaches 12 passing verification checks plus your note: “Start right at the 3 concurrent retry edge cases.”",
            },
            {
              relay: true,
              title: "Fresh Codex session starts aligned",
              engine: "1-click launch",
              quote: "Ready for your very next message while the original Claude Code history stays untouched.",
            },
          ],
          summary: "Resume natively in the same AI, or preview and tweak an editable handoff brief before launching another AI—zero 40-screen copy-paste.",
          pill: "Preview & edit first · Zero copy-paste",
        },
        recap: {
          barLeft: 'Yiting batch recap: <span class="echo-search-query">3 cross-AI threads checked (1–20 supported)</span>',
          barRight: "Review before saving locally",
          rows: [
            {
              relay: false,
              title: "Gather scattered debugging threads",
              engine: "Claude + Codex + OpenCode",
              quote: "Select related threads across different AIs instead of manually stitching summaries together.",
            },
            {
              relay: true,
              title: "Structured draft ready for review",
              engine: "Built-in Yiting · You approve",
              quote: "Synthesizes confirmed decisions, pitfalls dodged, and a reusable checklist before saving to your local KB.",
            },
          ],
          summary: "Turn scattered multi-AI troubleshooting into durable, searchable recap notes in one batch pass.",
          pill: "1–20 threads batched · Review & save",
        },
      },
      clients: {
        codex: { name: "Codex" },
        claude: { name: "Claude Code" },
        opencode: { name: "OpenCode" },
      },
      handoffSessions: {
        api: {
          sourceKey: "claude",
          sourceName: "Claude Code",
          title: "Order Idempotency & Concurrency Regression",
          totalTurns: 42,
          when: "Yesterday 19:40",
          lastQuoteRole: "Claude Code · Turn 42 (Paused)",
          lastQuote: "“Idempotency key checks and duplicate-order guards are in place; 3 concurrent timeout retry edge cases remain. Quota is nearly out—hand off to another AI to finish verification.”",
          briefByTurns: {
            5: "Carried last 5 turns: Unique idempotency constraint landed with a 15-minute retry window; remaining work is the 3 concurrent callback edge tests.",
            15: "Carried last 15 turns: Confirmed header-based idempotency keys, returning first response on retry without rolling back settled charges, plus the 3 remaining verification cases.",
            30: "Carried last 30 turns: Full trade-off between two earlier designs, finalized state transitions, response contract, and the remaining concurrency & fallback checklist.",
          },
          toolSummary: "Tool summary attached: Reviewed 4 core order/callback specs, passed 12 baseline checks; 3 concurrent duplicate-submission cases still pending.",
          extraNote: "Keep the confirmed idempotency contract and field names untouched; start directly with the 3 concurrent duplicate-submission edge cases.",
        },
        timeout: {
          sourceKey: "codex",
          sourceName: "Codex",
          title: "Streaming Fallback Load Test & Timeout Recap",
          totalTurns: 34,
          when: "3 days ago",
          lastQuoteRole: "Codex · Turn 34 (Archived)",
          lastQuote: "“Isolated sporadic timeouts to first-token latency on long outputs. Splitting thresholds into first-byte vs. stream-continue stabilized load tests; next step is the rollback playbook.”",
          briefByTurns: {
            5: "Carried last 5 turns: Root cause confirmed as first-byte wait exceeding the old single timeout; split thresholds passed load testing; rollout checklist needed next.",
            15: "Carried last 15 turns: Ruled out network jitter and upstream rate limits, validated two-stage streaming timeouts, and logged before/after latency percentiles.",
            30: "Carried last 30 turns: Complete reproduction steps, three eliminated hypotheses, validated two-stage fallback strategy, and pre-launch risk list.",
          },
          toolSummary: "Tool summary attached: 3 load-test latency runs, timeout trace excerpts, and fallback switch verification results.",
          extraNote: "Using the validated two-stage timeout numbers, draft a concise canary rollout and one-click rollback checklist.",
        },
        release: {
          sourceKey: "opencode",
          sourceName: "OpenCode",
          title: "Autumn Release Checklist & Rollback Drill",
          totalTurns: 28,
          when: "Last Thu",
          lastQuoteRole: "OpenCode · Turn 28 (Archived)",
          lastQuote: "“Pre-release verification and static asset checks are consolidated into one checklist; we still need a concise release note template and incident notice copy.”",
          briefByTurns: {
            5: "Carried last 5 turns: All 6 pre-launch checks verified clean; remaining deliverables are customer-facing release notes and on-call notice wording.",
            15: "Carried last 15 turns: Locked canary rollout cadence, rollback triggers, sign-off owners, and the two remaining communication templates.",
            30: "Carried last 30 turns: Lessons from last quarter's cache mismatch, full updated release checklist, rollback drill log, and comms checklist.",
          },
          toolSummary: "Tool summary attached: Verified all 6 pre-release build checks and rollback rehearsal notes—zero blockers.",
          extraNote: "Leave canary and rollback steps untouched; write a concise changelog and a 5-point on-call verification card.",
        },
      },
      handoffUi: {
        sourceMeta: (src, total, when) => `Source: ${src} · ${total} turns · ${when}`,
        sourceReadonly: "Read-Only Source",
        optToolsName: "Include tool-call summaries",
        optToolsDesc: "Carry distilled file checks and test findings so the next AI skips duplicate work",
        optToolsBadge: "Tool Summary",
        optNoteName: "Include my editable handoff note",
        optNoteDesc: "Add a crisp instruction telling the receiving AI exactly which step comes next",
        optNoteBadge: "Editable Note",
        statusCross: (src, dst, turns) => `Packaging last ${turns} turns from ${src} → launching ${dst}`,
        statusSame: (src, turns) => `Same AI (${src}): resume natively anytime, or branch cleanly with last ${turns} turns`,
        btnDefault: "Generate Brief & Launch Session →",
        btnPending: (dst) => `Generate Brief & Launch ${dst} →`,
        bridgeReady: "Handoff Brief",
        bridgeLaunching: "Handing Off",
        routeCross: (src, dst) => `${src} → ${dst} · Cross-AI Handoff`,
        routeSame: (src) => `${src} → ${src} · Clean Branch Handoff`,
        pendingText: (title, turns, dst) => `Composer updated (${title} · last ${turns} turns → ${dst}). Preview below still shows the previous launch.`,
        rightSessionTitle: (dst) => `${dst} Session Ready to Continue`,
        rightSessionSub: (src, title) => `Handed off from ${src} “${title}” · Reviewed brief loaded`,
        rightBadge: (turns) => `Last ${turns} turns`,
        briefHeading: "Reviewed Handoff Brief Loaded",
        briefMeta: (tools, note) => {
          const parts = ["Key Decisions"];
          if (tools) parts.push("Tool Summary");
          if (note) parts.push("Custom Note");
          return parts.join(" + ");
        },
        briefBlock1Who: "Prior Context & Confirmed Decisions",
        briefBlock1Tag: (turns) => `Last ${turns} turns`,
        briefBlock2Who: "Prior Tool Calls & Verification Summary",
        briefBlock2TagOn: "Included",
        briefBlock2TagOff: "Excluded",
        briefBlock2OffText: "Tool summaries omitted for this handoff—only distilled text decisions were carried into the new session.",
        briefBlock3Who: "My Editable Handoff Instruction",
        briefBlock3Tag: "Human Edited",
        statusHeading: "Handoff Status & Original Protection",
        statusTag: "Zero Copy-Paste",
        kvRouteKey: "Handoff Mode",
        kvRouteCrossVal: (src, dst) => `Previewable Cross-AI Handoff (${src} → ${dst})`,
        kvRouteSameVal: (src) => `Clean Branch Handoff (${src} also supports native resume)`,
        kvOrigKey: "Original History",
        kvOrigVal: "100% Read-Only · Original Files Untouched",
        kvReadyKey: "Session State",
        kvReadyVal: "Context Aligned · Ready for Your Next Message",
        footCross: (src, dst) => `Original ${src} thread untouched; ${dst} launched cleanly with your reviewed handoff brief`,
        footSame: (src) => `Original ${src} thread untouched; fresh branch started cleanly without noisy history`,
      },
      searchHits: [
        {
          harness: "claude",
          harnessLabel: "Claude Code",
          title: "Order Idempotency & Concurrency Regression",
          before: "Match: “Carry the ",
          hit: "idempotent",
          after: " key in request headers and return the first order response within 15 min.”",
          meta: "Tag: api-spec · Yesterday · Note: callback fields locked",
        },
        {
          harness: "codex",
          harnessLabel: "Codex",
          title: "Streaming Fallback Load Test & Timeout Recap",
          before: "Match: “Splitting ",
          hit: "timeout",
          after: " into first-byte and stream-continue eliminated long-reply drops.”",
          meta: "Tag: debugging · 3 days ago · Note: two-stage thresholds",
        },
        {
          harness: "opencode",
          harnessLabel: "OpenCode",
          title: "Autumn Release Checklist & Rollback Drill",
          before: "Match: “Run all 6 checks before each ",
          hit: "release",
          after: " and confirm the prior rollback target stays warm.”",
          meta: "Tag: launch · Last Thu · Note: rollback steps verified",
        },
        {
          harness: "antigravity",
          harnessLabel: "Antigravity",
          title: "Multi-Viewport UX Audit & Pre-Launch Review",
          before: "Match: “Include mobile narrow-screen wrap verification as the final ",
          hit: "release",
          after: " sign-off gate.”",
          meta: "Tag: ux-review · Last Tue · Note: 4-viewport audit",
        },
      ],
      searchCount: {
        all: (n) => `${n} verbatim hits across local AIs`,
        claude: (n) => `Claude Code only · ${n} hit`,
        codex: (n) => `Codex only · ${n} hit`,
        opencode: (n) => `OpenCode only · ${n} hit`,
        antigravity: (n) => `Antigravity only · ${n} hit`,
      },
      sources: [
        { id: "claude", name: "Claude Code Native History", desc: "Read-only scan for full-text search, native resume & cross-AI handoff", badgeOn: "Read-Only On", badgeOff: "Paused" },
        { id: "codex", name: "Codex Native History", desc: "Read-only archive of transcripts and tool summaries without touching originals", badgeOn: "Read-Only On", badgeOff: "Paused" },
        { id: "opencode", name: "OpenCode Native History", desc: "Indexed into unified timeline and ready for editable cross-AI handoffs", badgeOn: "Read-Only On", badgeOff: "Paused" },
        { id: "antigravity", name: "Antigravity History", desc: "Archived read-only so no solution hides in a separate window", badgeOn: "Read-Only On", badgeOff: "Paused" },
      ],
      sourceHint: (on, total) => `${on} / ${total} read-only sources active`,
      sourceFootAll: "Every connected source runs strictly one-way read-only — original history files are never modified",
      sourceFootPartial: (offNames) => `Paused new scans for “${offNames}”; original records remain completely untouched`,
      sourceFootNone: "All new scans paused; original history files stay untouched — click any row to resume",
      painCloudCurePrefix: (label) => `Tired of ${label}? Yiting's cure`,
      painCloud: [
        {
          id: "tiny-tweak",
          label: "“Tiny tweak—should work out of the box.”",
          size: "sm",
          tilt: "-1deg",
          shift: "2px",
          cure: "Preserves last night's hard-won verification commands and launch checks so nothing ships unchecked.",
        },
        {
          id: "great-catch",
          label: "“You're absolutely right—great catch!”",
          size: "xl",
          tilt: "-1.1deg",
          shift: "-2px",
          cure: "Skip hollow flattery followed by the same bug—Yiting writes the real root cause and counter-example into a durable checklist.",
        },
        {
          id: "fake-api",
          label: "“Just call client.autoSync()—it's built in.”",
          size: "md",
          tilt: "0.9deg",
          shift: "2px",
          cure: "Records real, passing API signatures and CLI flags verified in your repo so new chats build on ground truth, not guesses.",
        },
        {
          id: "disclaimer",
          label: "“As an AI language model, please note…”",
          size: "lg",
          tilt: "0.8deg",
          shift: "-1px",
          cure: "Strips away corporate hedging and filler, leaving only Confirmed Decisions, Pitfalls Dodged, and Reusable Steps.",
        },
        {
          id: "promise-break",
          label: "“Got it—this time I won't touch anything else.”",
          size: "md",
          tilt: "-1deg",
          shift: "1px",
          cure: "Stops relying on fragile chat memory—writes agreed constraints into open local Markdown that survives every new session.",
        },
        {
          id: "defensive",
          label: "“I added defensive fallbacks just in case.”",
          size: "xl",
          tilt: "1deg",
          shift: "-2px",
          cure: "Locks your “minimal diff, zero defensive bloat” rule into a local note so fresh windows stop burying code in needless guards.",
        },
        {
          id: "paste-again",
          label: "“Could you paste the error and context again?”",
          size: "lg",
          tilt: "-0.8deg",
          shift: "2px",
          cure: "Before 30-turn amnesia kicks in, distill the thread into a crisp half-page brief and launch a fresh window with zero re-pasting.",
        },
        {
          id: "not-a-bug",
          label: "“That's not a bug; it's a safeguard.”",
          size: "md",
          tilt: "0.8deg",
          shift: "-1px",
          cure: "Links every distilled decision back to its exact source thread and tool checks—full traceability, zero hand-waving.",
        },
        {
          id: "ellipsis",
          label: "“// ... rest of file remains unchanged”",
          size: "xl",
          code: true,
          tilt: "-0.7deg",
          shift: "1px",
          cure: "Captures full confirmed specs and verification checks in your recap so switching tools or starting fresh never loses scope.",
        },
        {
          id: "fixed-lie",
          label: "“I've completely resolved the issue now!”",
          size: "lg",
          tilt: "1.1deg",
          shift: "-2px",
          cure: "Pins verified edge cases and regression checks into your recap so fixing A never quietly breaks B or reverts prior fixes.",
        },
        {
          id: "no-prev-chat",
          label: "“I don't have access to your previous chat.”",
          size: "md",
          tilt: "-0.9deg",
          shift: "2px",
          cure: "Ends the new-tab memory wipe: approved recaps and handoff briefs live on your Mac and carry cleanly into any AI tool.",
        },
        {
          id: "apology-loop",
          label: "“Apologies for the oversight—let me fix that!”",
          size: "xl",
          tilt: "0.7deg",
          shift: "-1px",
          cure: "Turns ten empty apologies into one verified rule on disk, preserving exact file boundaries so mistakes stop repeating.",
        },
        {
          id: "unsolicited",
          label: "“Would you like me to also rewrite the…”",
          size: "md",
          tilt: "1deg",
          shift: "1px",
          cure: "Keeps every follow-up locked to your confirmed decisions and checklist—no scope creep, no wasted tokens.",
        },
        {
          id: "refactor-all",
          label: "“I also refactored the whole file cleanly.”",
          size: "lg",
          tilt: "-0.9deg",
          shift: "-1px",
          cure: "Documents off-limits lines and strict scope boundaries up front in local Markdown before handing off to a new run.",
        },
        {
          id: "confusion-loop",
          label: "“Sorry for the confusion—let's step back.”",
          size: "lg",
          tilt: "0.7deg",
          shift: "2px",
          cure: "Compresses 1–20 circular debugging threads into one scannable page—no more digging 80 screens up for the final answer.",
        },
        {
          id: "from-scratch",
          label: "“Let me explain the basics again first.”",
          size: "sm",
          tilt: "-0.8deg",
          shift: "0px",
          cure: "Turns hundreds of dead chats into a searchable, compounding local knowledge library you actually reuse.",
        },
      ],
      historianChats: [
        {
          id: "api",
          title: "Order Idempotency & Concurrency Regression",
          meta: "42 turns · Yesterday · Tag: api-spec",
          badge: "Claude Code",
          decision: "Carry idempotency key in headers; return first response within 15 min",
          lesson: "Never roll back settled state on timeout callbacks; add concurrency edge tests",
        },
        {
          id: "timeout",
          title: "Streaming Fallback Load Test & Timeout Recap",
          meta: "34 turns · 3 days ago · Tag: debugging",
          badge: "Codex",
          decision: "Split timeout into first-byte and stream-continue thresholds with instant fallback",
          lesson: "Long-output first-token latency triggers single-stage timeouts; load-test tail latency first",
        },
        {
          id: "release",
          title: "Autumn Release Checklist & Rollback Drill",
          meta: "28 turns · Last Thu · Tag: launch",
          badge: "OpenCode",
          decision: "Standardize 6 pre-launch checks plus warm prior-version rollback check",
          lesson: "Rehearse release notes and on-call cards alongside canary rollout steps",
        },
      ],
      historianUi: {
        selHint: (n) => `${n} checked (supports 1–20 threads)`,
        actionEmpty: "Check at least 1 conversation to simulate Yiting distillation",
        actionDirty: (n) => `Selection updated (${n} chats) — click Distill to refresh draft`,
        actionReady: (n) => `Reviewable recap draft synthesized from ${n} cross-AI threads`,
        btnDefault: "Simulate Yiting Draft",
        btnDirty: "Re-distill with New Selection",
        kTitle: "Draft Title",
        kSources: "Source Threads",
        kDecisions: "Confirmed Decisions",
        kLessons: "Pitfalls & Checklist",
        emptyTitle: "No conversations selected",
        emptyBody: "Check 1 or more threads above and click Distill to synthesize a structured recap draft.",
        draftTitleSingle: (t) => `Recap: ${t}`,
        draftTitleMulti: (n) => `Autumn Checkout & Release · ${n}-Thread Cross-AI Recap`,
        saveBtn: "Save to Local KB",
        saveDone: "Saved to Local KB ✓",
      },
      scope: {
        solo: [
          "<strong>Built-in Harness Manager covering supported local AIs:</strong> Archive and full-text search Claude Code, Codex, OpenCode, Antigravity, and more right out of the box with zero other plugins.",
          "<strong>Never touches original history files:</strong> Search indexes, private tags, and notes live locally inside Echoes; pausing a scan source never alters or deletes native records.",
          "<strong>Honest resume vs. handoff boundary:</strong> Same-AI resumes your native session directly; cross-engine handoff always opens a clean new session via an editable brief without spoofing native history formats.",
        ],
        opt: [
          '<strong>Want handoffs targeted to specific multi-open accounts? Pair <a class="app-jump" href="../path-of-ai/">Path of AI ↗</a>:</strong> Target a dedicated Work or Review identity on handoff and pick a custom Yiting identity.',
          '<strong>Want zero-copy parallel Git workspaces? See <a class="app-jump" href="../library-of-ai/">Library of AI ↗</a>:</strong> Echoes handles scattered native chats outside groups while Library of AI keeps repos, worktrees, and disk clean—distinct jobs with zero overlap.',
          '<strong>Need failover model groups or per-session Skills?</strong> Explore <a class="app-jump" href="../gate-of-ai/">Gate of AI ↗</a> and <a class="app-jump" href="../hand-of-ai/">Hand of AI ↗</a>, or go all-in with <a class="app-jump" href="../as-ai-has-written/">As AI Has Written ↗</a>.',
        ],
      },
    },
  };

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  let activePlateTab = "search";
  let platePaused = false;
  let plateTimer = null;

  let draft = {
    session: "api",
    turns: 15,
    includeTools: true,
    includeNote: true,
    target: "codex",
  };
  let launched = { ...draft };

  let activeSearchHarness = "all";
  let enabledSources = new Set(["claude", "codex", "opencode", "antigravity"]);
  let historianChecked = new Set(["api", "timeout"]);
  let distilledIds = new Set(["api", "timeout"]);
  let recapSaved = false;
  let activePainId = "great-catch";

  let pulseTimer = null;
  let launchFlashTimer = null;
  let launchLandTimer = null;

  function langData() {
    return DATA[getCurrentLang() === "en" ? "en" : "zh"];
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function isHandoffPending() {
    return (
      draft.session !== launched.session ||
      draft.turns !== launched.turns ||
      draft.includeTools !== launched.includeTools ||
      draft.includeNote !== launched.includeNote ||
      draft.target !== launched.target
    );
  }

  function isYitingDirty() {
    if (historianChecked.size !== distilledIds.size) return true;
    for (const id of historianChecked) if (!distilledIds.has(id)) return true;
    return false;
  }

  /* ------------------------------------------------------------------------
     1. Cover Bespoke 3-Workflow Live Archive Plate
     ------------------------------------------------------------------------ */
  function renderCoverPlate(animate = false) {
    const tabData = langData().plateTabs[activePlateTab];
    if (!tabData) return;

    document.querySelectorAll("[data-echo-tab]").forEach((btn) => {
      const active = btn.dataset.echoTab === activePlateTab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const stage = document.getElementById("echo-plate-stage");
    if (stage) {
      stage.innerHTML = `
        <div class="echo-search-bar">
          <span>${tabData.barLeft}</span>
          <span class="echo-search-stat">${tabData.barRight}</span>
        </div>
        <ul class="echo-hit-list">
          ${tabData.rows
            .map(
              (row) => `<li class="echo-hit-row ${row.relay ? "is-relay" : ""}">
                <div class="echo-hit-top">
                  <strong>${row.title}</strong>
                  <span class="echo-engine-pill">${row.engine}</span>
                </div>
                <p class="echo-hit-quote">${row.quote}</p>
              </li>`
            )
            .join("")}
        </ul>
        <p class="echo-plate-summary">${tabData.summary}</p>
      `;
      if (animate) HikooMotion.blurSwap(stage);
    }

    const pill = document.getElementById("echo-plate-pill");
    if (pill) pill.textContent = tabData.pill;
  }

  function startPlateCycle() {
    window.clearInterval(plateTimer);
    if (prefersReducedMotion()) return;
    const keys = ["search", "handoff", "recap"];
    plateTimer = window.setInterval(() => {
      if (platePaused) return;
      const idx = keys.indexOf(activePlateTab);
      activePlateTab = keys[(idx + 1) % keys.length];
      renderCoverPlate(true);
    }, 5200);
  }

  /* ------------------------------------------------------------------------
     2. Chapter I: Cross-AI Handoff Composer Workbench
     ------------------------------------------------------------------------ */
  function pulseBridge() {
    const bridge = document.getElementById("sync-bridge");
    const label = document.getElementById("sync-bridge-label");
    const ui = langData().handoffUi;
    if (!bridge) return;
    bridge.classList.remove("is-pulsing");
    void bridge.offsetWidth;
    bridge.classList.add("is-pulsing");
    if (label) label.textContent = ui.bridgeLaunching;
    window.clearTimeout(pulseTimer);
    pulseTimer = window.setTimeout(() => {
      bridge.classList.remove("is-pulsing");
      if (label) label.textContent = langData().handoffUi.bridgeReady;
    }, 820);
  }

  function renderHandoffLeft(animateSwap = false) {
    const d = langData();
    const ui = d.handoffUi;
    const sess = d.handoffSessions[draft.session];
    const targetName = d.clients[draft.target].name;
    const sameEngine = sess.sourceKey === draft.target;
    const pending = isHandoffPending();

    document.querySelectorAll("[data-handoff-session]").forEach((btn) => {
      const active = btn.dataset.handoffSession === draft.session;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    document.querySelectorAll("[data-handoff-turns]").forEach((btn) => {
      const active = Number(btn.dataset.handoffTurns) === draft.turns;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    document.querySelectorAll("[data-handoff-target]").forEach((btn) => {
      const active = btn.dataset.handoffTarget === draft.target;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const metaEl = document.getElementById("handoff-source-meta");
    if (metaEl) metaEl.textContent = ui.sourceMeta(sess.sourceName, sess.totalTurns, sess.when);
    const roEl = document.getElementById("handoff-source-readonly");
    if (roEl) roEl.textContent = ui.sourceReadonly;

    const excerptEl = document.getElementById("handoff-source-excerpt");
    if (excerptEl) {
      excerptEl.innerHTML = `<li>
        <div class="mock-chat-who">
          <strong>${sess.title}</strong>
          <span>${sess.lastQuoteRole}</span>
        </div>
        <p class="mock-chat-text">${sess.lastQuote}</p>
      </li>`;
      if (animateSwap) HikooMotion.blurSwap(excerptEl);
    }

    const optsEl = document.getElementById("handoff-options-list");
    if (optsEl) {
      optsEl.innerHTML = `
        <li>
          <button type="button" class="mock-toggle-row ${draft.includeTools ? "is-checked" : ""}" role="switch" aria-checked="${draft.includeTools}" data-handoff-opt="tools">
            <span class="mock-checkbox" aria-hidden="true"></span>
            <span class="mock-item-main">
              <strong>${ui.optToolsName}</strong>
              <span>${ui.optToolsDesc}</span>
            </span>
            <span class="mock-kind mock-kind--mcp">${ui.optToolsBadge}</span>
          </button>
        </li>
        <li>
          <button type="button" class="mock-toggle-row ${draft.includeNote ? "is-checked" : ""}" role="switch" aria-checked="${draft.includeNote}" data-handoff-opt="note">
            <span class="mock-checkbox" aria-hidden="true"></span>
            <span class="mock-item-main">
              <strong>${ui.optNoteName}</strong>
              <span>${ui.optNoteDesc}</span>
            </span>
            <span class="mock-kind mock-kind--skill">${ui.optNoteBadge}</span>
          </button>
        </li>`;
    }

    const statusEl = document.getElementById("handoff-draft-status");
    if (statusEl) {
      statusEl.textContent = sameEngine
        ? ui.statusSame(sess.sourceName, draft.turns)
        : ui.statusCross(sess.sourceName, targetName, draft.turns);
    }

    const launchBtn = document.getElementById("mock-launch-btn");
    if (launchBtn) {
      launchBtn.classList.toggle("is-pending", pending);
      launchBtn.textContent = pending ? ui.btnPending(targetName) : ui.btnDefault;
    }

    const pendingBanner = document.getElementById("mock-pending-banner");
    const pendingText = document.getElementById("mock-pending-text");
    if (pendingBanner) pendingBanner.hidden = !pending;
    if (pendingText && pending) {
      pendingText.textContent = ui.pendingText(sess.title, draft.turns, targetName);
    }

    const bridgeLabel = document.getElementById("sync-bridge-label");
    if (bridgeLabel && !document.getElementById("sync-bridge")?.classList.contains("is-pulsing")) {
      bridgeLabel.textContent = ui.bridgeReady;
    }

    HikooMotion.syncSlider(document.querySelector(".mock-scene-bar"));
    document.querySelectorAll(".mock-target-tabs").forEach((el) => HikooMotion.syncSlider(el));
  }

  function renderHandoffRight(fromLaunch = false) {
    const d = langData();
    const ui = d.handoffUi;
    const sess = d.handoffSessions[launched.session];
    const targetName = d.clients[launched.target].name;
    const sameEngine = sess.sourceKey === launched.target;

    const win = document.getElementById("mock-client-window");
    if (win) {
      win.dataset.clientStyle = launched.target;
      if (fromLaunch) {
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

    set("mock-session-route", sameEngine ? ui.routeSame(sess.sourceName) : ui.routeCross(sess.sourceName, targetName));
    set("mock-client-title", ui.rightSessionTitle(targetName));
    set("mock-client-sub", ui.rightSessionSub(sess.sourceName, sess.title));
    set("mock-client-badge", ui.rightBadge(launched.turns));
    set("mock-brief-heading", ui.briefHeading);
    set("mock-brief-meta", ui.briefMeta(launched.includeTools, launched.includeNote));
    set("mock-status-heading", ui.statusHeading);
    set("mock-status-tag", ui.statusTag);
    set("mock-client-foot", sameEngine ? ui.footSame(sess.sourceName) : ui.footCross(sess.sourceName, targetName));

    const briefStream = document.getElementById("mock-brief-stream");
    if (briefStream) {
      const blocks = [
        `<li class="is-seal">
          <div class="mock-chat-who">
            <strong>${ui.briefBlock1Who}</strong>
            <span>${ui.briefBlock1Tag(launched.turns)}</span>
          </div>
          <p class="mock-chat-text">${sess.briefByTurns[launched.turns]}</p>
        </li>`,
        `<li class="${launched.includeTools ? "is-jade" : ""}">
          <div class="mock-chat-who">
            <strong>${ui.briefBlock2Who}</strong>
            <span>${launched.includeTools ? ui.briefBlock2TagOn : ui.briefBlock2TagOff}</span>
          </div>
          <p class="mock-chat-text">${launched.includeTools ? sess.toolSummary : ui.briefBlock2OffText}</p>
        </li>`,
      ];

      if (launched.includeNote) {
        blocks.push(`<li>
          <div class="mock-chat-who">
            <strong>${ui.briefBlock3Who}</strong>
            <span>${ui.briefBlock3Tag}</span>
          </div>
          <p class="mock-chat-text">${sess.extraNote}</p>
        </li>`);
      }

      briefStream.innerHTML = blocks.join("");
    }

    const kvEl = document.getElementById("mock-handoff-kv");
    if (kvEl) {
      const routeVal = sameEngine
        ? ui.kvRouteSameVal(sess.sourceName)
        : ui.kvRouteCrossVal(sess.sourceName, targetName);
      kvEl.innerHTML = `
        <li>
          <span class="mock-kv-key">${ui.kvRouteKey}</span>
          <span class="mock-kv-val">${routeVal}</span>
        </li>
        <li>
          <span class="mock-kv-key">${ui.kvOrigKey}</span>
          <span class="mock-kv-val">${ui.kvOrigVal}</span>
        </li>
        <li>
          <span class="mock-kv-key">${ui.kvReadyKey}</span>
          <span class="mock-kv-val">${ui.kvReadyVal}</span>
        </li>`;
    }

    if (fromLaunch) {
      HikooMotion.blurSwap(document.querySelector(".mock-client-header"));
      HikooMotion.blurSwap(briefStream);
    }
  }

  function executeHandoff() {
    const checkedRows = Array.from(document.querySelectorAll("#handoff-options-list .mock-toggle-row.is-checked"));
    checkedRows.forEach((row, idx) => {
      window.setTimeout(() => {
        row.classList.remove("is-sending");
        void row.offsetWidth;
        row.classList.add("is-sending");
      }, idx * 55);
    });

    pulseBridge();
    const d = langData();
    const sess = d.handoffSessions[draft.session];
    const targetName = d.clients[draft.target].name;
    const isEn = getCurrentLang() === "en";
    const turnsChip = isEn ? `Last ${draft.turns} turns` : `近 ${draft.turns} 轮上下文`;
    const chipLabels = [
      sess.title,
      turnsChip,
      ...(draft.includeTools ? [d.handoffUi.optToolsBadge] : []),
      `→ ${targetName}`,
    ];
    const sourceEls = [
      document.getElementById("handoff-source-excerpt"),
      ...checkedRows,
      document.getElementById("mock-launch-btn"),
    ]
      .filter(Boolean)
      .slice(0, chipLabels.length);

    HikooMotion.launchFlyingChips(
      sourceEls,
      document.getElementById("mock-client-window"),
      chipLabels
    );

    launched = { ...draft };
    window.clearTimeout(launchLandTimer);
    launchLandTimer = window.setTimeout(() => {
      renderHandoffLeft(false);
      renderHandoffRight(true);
    }, 280);
  }

  /* ------------------------------------------------------------------------
     3. Chapter II: Full-Text Search, Read-Only Source Toggles & Yiting Recap
     ------------------------------------------------------------------------ */
  function renderSearchLedger(animate = false) {
    const d = langData();

    document.querySelectorAll("[data-search-harness]").forEach((btn) => {
      const active = btn.dataset.searchHarness === activeSearchHarness;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const list = document.getElementById("search-ledger");
    let matched = 0;
    if (list) {
      list.innerHTML = d.searchHits
        .map((row) => {
          const hit = activeSearchHarness === "all" || row.harness === activeSearchHarness;
          if (hit) matched += 1;
          return `<li class="${hit ? "" : "is-dimmed"}">
            <div>
              <strong>${row.title}</strong>
              <span class="mock-client-sub">${row.before}<span class="plate-note">${row.hit}</span>${row.after}</span>
            </div>
            <span class="habit-domain">${row.harnessLabel}</span>
            <span class="habit-mine">${row.meta}</span>
          </li>`;
        })
        .join("");
    }

    const countEl = document.getElementById("search-count");
    if (countEl && d.searchCount[activeSearchHarness]) {
      countEl.textContent = d.searchCount[activeSearchHarness](matched);
      if (animate) HikooMotion.blurSwap(countEl);
    }

    HikooMotion.syncSlider(document.querySelector(".habit-filters"));
  }

  function renderSourceToggles() {
    const d = langData();
    const list = document.getElementById("source-toggle-list");
    if (list) {
      list.innerHTML = d.sources
        .map((src) => {
          const on = enabledSources.has(src.id);
          return `<li>
            <button type="button" class="mock-toggle-row ${on ? "is-checked" : ""}" role="switch" aria-checked="${on}" data-source-toggle="${src.id}">
              <span class="mock-checkbox" aria-hidden="true"></span>
              <span class="mock-item-main">
                <strong>${src.name}</strong>
                <span>${src.desc}</span>
              </span>
              <span class="mock-kind ${on ? "mock-kind--skill" : ""}">${on ? src.badgeOn : src.badgeOff}</span>
            </button>
          </li>`;
        })
        .join("");
    }

    const hintEl = document.getElementById("source-toggle-hint");
    if (hintEl) hintEl.textContent = d.sourceHint(enabledSources.size, d.sources.length);

    const footEl = document.getElementById("source-toggle-foot");
    if (footEl) {
      if (enabledSources.size === d.sources.length) {
        footEl.textContent = d.sourceFootAll;
      } else if (enabledSources.size === 0) {
        footEl.textContent = d.sourceFootNone;
      } else {
        const paused = d.sources.filter((s) => !enabledSources.has(s.id)).map((s) => s.name).join(" / ");
        footEl.textContent = d.sourceFootPartial(paused);
      }
    }
  }

  function renderPainCloud(animateCure = false) {
    const d = langData();
    const stage = document.getElementById("pain-cloud-stage");
    if (stage && d.painCloud) {
      stage.innerHTML = d.painCloud
        .map((item) => {
          const active = item.id === activePainId;
          const cls = [
            "pain-word",
            `pain-word--${item.size}`,
            item.code ? "pain-word--code" : "",
            active ? "is-active" : "",
          ]
            .filter(Boolean)
            .join(" ");
          return `<button type="button" class="${cls}" style="--tilt:${item.tilt};--shift:${item.shift || "0px"}" data-pain-word="${item.id}" aria-pressed="${active}">${item.label}</button>`;
        })
        .join("");
    }

    const activeItem = d.painCloud?.find((p) => p.id === activePainId) || d.painCloud?.[0];
    if (activeItem) {
      const tagEl = document.getElementById("pain-cloud-cure-tag");
      const textEl = document.getElementById("pain-cloud-cure-text");
      if (tagEl) tagEl.textContent = d.painCloudCurePrefix(activeItem.label);
      if (textEl) {
        textEl.textContent = activeItem.cure;
        if (animateCure) HikooMotion.blurSwap(textEl);
      }
    }
  }

  function renderYiting() {
    const d = langData();
    const ui = d.historianUi;
    const dirty = isYitingDirty();

    const selHint = document.getElementById("historian-sel-hint");
    if (selHint) selHint.textContent = ui.selHint(historianChecked.size);

    const chatList = document.getElementById("historian-chat-list");
    if (chatList) {
      chatList.innerHTML = d.historianChats
        .map((c) => {
          const checked = historianChecked.has(c.id);
          return `<li>
            <button type="button" class="mock-toggle-row ${checked ? "is-checked" : ""}" role="checkbox" aria-checked="${checked}" data-historian-chat="${c.id}">
              <span class="mock-checkbox" aria-hidden="true"></span>
              <span class="mock-item-main">
                <strong>${c.title}</strong>
                <span>${c.meta}</span>
              </span>
              <span class="mock-kind mock-kind--mcp">${c.badge}</span>
            </button>
          </li>`;
        })
        .join("");
    }

    const noteEl = document.getElementById("historian-action-note");
    if (noteEl) {
      if (historianChecked.size === 0) {
        noteEl.textContent = ui.actionEmpty;
      } else if (dirty) {
        noteEl.textContent = ui.actionDirty(historianChecked.size);
      } else {
        noteEl.textContent = ui.actionReady(historianChecked.size);
      }
    }

    const distillBtn = document.getElementById("btn-distill");
    if (distillBtn) {
      distillBtn.classList.toggle("is-pending", dirty && historianChecked.size > 0);
      distillBtn.textContent = dirty && historianChecked.size > 0 ? ui.btnDirty : ui.btnDefault;
    }

    const chosen = d.historianChats.filter((c) => distilledIds.has(c.id));
    const draftEl = document.getElementById("historian-draft");
    if (draftEl) {
      if (!chosen.length) {
        draftEl.innerHTML = `
          <div>
            <dt>${ui.kTitle}</dt>
            <dd>${ui.emptyTitle} — ${ui.emptyBody}</dd>
          </div>`;
      } else {
        const isEn = getCurrentLang() === "en";
        const title = chosen.length === 1 ? ui.draftTitleSingle(chosen[0].title) : ui.draftTitleMulti(chosen.length);
        const sources = chosen
          .map((c) => (isEn ? `${c.badge} (${c.title})` : `${c.badge}（${c.title}）`))
          .join(" · ");
        const sep = isEn ? "; " : "；";
        const decisions = chosen.map((c, i) => `${i + 1}. ${c.decision}`).join(sep);
        const lessons = chosen.map((c, i) => `${i + 1}. ${c.lesson}`).join(sep);
        draftEl.innerHTML = `
          <div>
            <dt>${ui.kTitle}</dt>
            <dd><strong>${title}</strong></dd>
          </div>
          <div>
            <dt>${ui.kSources}</dt>
            <dd>${sources}</dd>
          </div>
          <div>
            <dt>${ui.kDecisions}</dt>
            <dd>${decisions}</dd>
          </div>
          <div>
            <dt>${ui.kLessons}</dt>
            <dd>${lessons}</dd>
          </div>`;
      }
    }

    const saveBtn = document.getElementById("btn-save-recap");
    if (saveBtn) {
      saveBtn.disabled = chosen.length === 0;
      saveBtn.classList.toggle("is-done", recapSaved && chosen.length > 0);
      saveBtn.textContent = recapSaved && chosen.length > 0 ? ui.saveDone : ui.saveBtn;
    }
  }

  /* ------------------------------------------------------------------------
     4. Chapter III: Clean Scope & Light-Pairing Ledger
     ------------------------------------------------------------------------ */
  function renderScopeLedger() {
    const sc = langData().scope;
    const soloEl = document.getElementById("scope-solo-list");
    if (soloEl) soloEl.innerHTML = sc.solo.map((html) => `<li>${html}</li>`).join("");

    const optEl = document.getElementById("scope-opt-list");
    if (optEl) optEl.innerHTML = sc.opt.map((html) => `<li>${html}</li>`).join("");
  }

  function renderAll() {
    renderCoverPlate(false);
    renderHandoffLeft(false);
    renderHandoffRight(false);
    renderSearchLedger(false);
    renderSourceToggles();
    renderPainCloud(false);
    renderYiting();
    renderScopeLedger();
    window.requestAnimationFrame(() => HikooMotion.syncAllSliders());
  }

  /* ------------------------------------------------------------------------
     Event Bindings
     ------------------------------------------------------------------------ */
  function bindEvents() {
    document.querySelectorAll("[data-echo-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePlateTab = btn.dataset.echoTab;
        renderCoverPlate(true);
      });
    });

    const plate = document.getElementById("echo-live-plate");
    if (plate) {
      plate.addEventListener("mouseenter", () => {
        platePaused = true;
      });
      plate.addEventListener("mouseleave", () => {
        platePaused = false;
      });
    }

    // Chapter I Handoff Composer
    document.querySelectorAll("[data-handoff-session]").forEach((btn) => {
      btn.addEventListener("click", () => {
        draft.session = btn.dataset.handoffSession;
        renderHandoffLeft(true);
      });
    });

    document.querySelectorAll("[data-handoff-turns]").forEach((btn) => {
      btn.addEventListener("click", () => {
        draft.turns = Number(btn.dataset.handoffTurns) || 15;
        renderHandoffLeft(false);
      });
    });

    document.querySelectorAll("[data-handoff-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        draft.target = btn.dataset.handoffTarget;
        renderHandoffLeft(false);
      });
    });

    document.getElementById("handoff-options-list")?.addEventListener("click", (event) => {
      const row = event.target.closest("[data-handoff-opt]");
      if (!row) return;
      const key = row.dataset.handoffOpt;
      if (key === "tools") draft.includeTools = !draft.includeTools;
      if (key === "note") draft.includeNote = !draft.includeNote;
      renderHandoffLeft(false);
    });

    document.getElementById("mock-launch-btn")?.addEventListener("click", executeHandoff);
    document.getElementById("mock-pending-launch")?.addEventListener("click", executeHandoff);

    // Chapter II Search, Sources & Yiting
    document.querySelectorAll("[data-search-harness]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSearchHarness = btn.dataset.searchHarness;
        renderSearchLedger(true);
      });
    });

    document.getElementById("source-toggle-list")?.addEventListener("click", (event) => {
      const row = event.target.closest("[data-source-toggle]");
      if (!row) return;
      const id = row.dataset.sourceToggle;
      if (enabledSources.has(id)) enabledSources.delete(id);
      else enabledSources.add(id);
      renderSourceToggles();
    });

    document.getElementById("pain-cloud-stage")?.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-pain-word]");
      if (!btn || btn.dataset.painWord === activePainId) return;
      activePainId = btn.dataset.painWord;
      renderPainCloud(true);
    });

    document.getElementById("historian-chat-list")?.addEventListener("click", (event) => {
      const row = event.target.closest("[data-historian-chat]");
      if (!row) return;
      const id = row.dataset.historianChat;
      if (historianChecked.has(id)) historianChecked.delete(id);
      else historianChecked.add(id);
      renderYiting();
    });

    document.getElementById("btn-distill")?.addEventListener("click", () => {
      distilledIds = new Set(historianChecked);
      recapSaved = false;
      renderYiting();
      HikooMotion.blurSwap(document.getElementById("historian-draft"));
      const btn = document.getElementById("btn-distill");
      if (btn) {
        btn.classList.add("is-pop");
        window.setTimeout(() => btn.classList.remove("is-pop"), 380);
      }
    });

    document.getElementById("btn-save-recap")?.addEventListener("click", () => {
      if (distilledIds.size === 0) return;
      recapSaved = !recapSaved;
      renderYiting();
      const saveBtn = document.getElementById("btn-save-recap");
      if (saveBtn) {
        saveBtn.classList.add("is-pop");
        window.setTimeout(() => saveBtn.classList.remove("is-pop"), 380);
      }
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
