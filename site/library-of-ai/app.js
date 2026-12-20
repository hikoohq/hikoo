import { getCurrentLang, registerPageCopy, t } from "../assets/scripts/i18n.js";
import { HikooMotion } from "../assets/scripts/motion.js";

export const PAGE_COPY = {
    zh: {
      _title: "友AI之馆 · Library of AI — 原仓库不动零拷贝分身，多分支并行不爆盘",
      _description:
        "独立轻量工具 友AI之馆：开放工作区目录 ~/.hikoo/workspaces、原位 Git 仓库零搬动、Git worktree 与 APFS CoW 系统级零拷贝秒开隔离、多仓批量管理与安全导出清理，内置知识库「忆庭」三层本地 Markdown。",
      brandAria: "友AI之馆 · Library of AI 回到页首",
      brandName: "友AI之馆",
      brandSub: "Library of AI",
      nav: {
        workbench: "壹 · 零拷贝隔离",
        multiOpen: "贰 · 多开协同",
        knowledge: "叁 · 知识库·忆庭",
        showcase: "真实小窗",
        start: "三步上手",
        cta: "三步上手",
      },
      navAria: "章节导航",
      cover: {
        rubric: "卷肆 · 友AI之馆 · LIBRARY OF AI",
        aside: "轻量独立小窗 · 零拷贝平行副本与本地忆庭",
        line1: "原仓库不动，零拷贝分身，",
        line2: "多分支并行不乱盘。",
        epigraph: "这个插件是我们发布的最抽象的插件！可能描述很难理解，但是上手真的很简单！",
        folio: "扉页 · 解决什么问题",
        lead: "并行改几个需求就满电脑拷项目，依赖一多白占几十 GB；交付怕带出脏文件，清理又怕手抖删掉没提交的代码，真让人提心吊胆呀。",
        copy: "把仓库原位登进友AI之馆就好啦——开放工作区目录 ~/.hikoo/workspaces、Git worktree 与 APFS CoW 系统级零拷贝秒开、支持多仓批量管理与安全清理护栏，还自带知识库「忆庭」把经验留成本地 Markdown。",
        ctaPrimary: "试试工作区保护台 →",
        ctaSecondary: "看真实窗口",
        a1n: "壹 · 零拷贝与批量管理",
        a1t: "开放工作区、Git worktree 与 APFS CoW 零拷贝隔离，多仓批量登记、导出清理全护栏。",
        a2n: "贰 · 多开协同",
        a2t: "副本建好直接拉起开工，按需搭命路隔离多账号。",
        a3n: "叁 · 知识库·忆庭",
        a3t: "自带忆庭与三层开放 Markdown，收尾后经验长留。",
        plateAria: "传统乱建乱拷目录与友AI之馆有序零拷贝工作区对照演示",
        plateKicker: "ORDER & DISK CONTRAST · 混乱目录 vs 有序工作馆",
        plateMeta: "切换场景，直观看清省下多少硬盘与风险",
        tabsAria: "切换工作区痛点对照场景",
        tabDisk: "多分支 · 省几十 G",
        tabExport: "安全导出 · 零杂物",
        tabCleanup: "防误删 · 护未提交",
        plateFoot: "原有 Git 仓库分毫不动 · 不改写任何 AI 原生聊天历史目录",
      },
      ch1: {
        folio: "第一章 · IN-PLACE WORKTREES · ZERO-COPY · GUARDRAILS",
        num: "壹",
        heading: "原仓不动，零拷贝秒开副本。",
        lead: "先把最头疼的目录乱、爆硬盘和误删兜住吧——原 Git 仓库一毫不动，大依赖走系统级零拷贝几乎不占额外空间，建好副本直接拉起开工，导出与清理都有硬护栏守着呢。",
        painTag: "没用友AI之馆前的两桩烦恼",
        pain1Title: "手拷项目 → 目录乱成一团，白占几十 G",
        pain1Desc:
          "并行改需求多拷两份仓库，动辄白吃十几 GB 重复依赖；不拷又在同目录改串。",
        pain2Title: "交付怕漏脏文件，清理怕删掉未提交改动",
        pain2Desc:
          "打包怕带出缓存或覆盖旧成品，收尾删目录最怕手抖把没提交的代码一起清掉。",
        solTag: "友AI之馆的解法",
        solLead:
          "原仓库原位登进工作区，平行 Worktree 系统级零拷贝秒开，导出清理全护栏。",
        solBody:
          "优先用 APFS clonefile / Linux reflink 零拷贝大依赖，建好选身份一键拉起终端或桌面端；导出自动剥杂物拒覆盖，清理检出未提交直接硬拦停。",
        wbAria: "友AI之馆 工作区操作台与目录保护状态双窗口交互演示",
        leftTitle: "友AI之馆 · 工作区与平行分支操作台",
        leftNote: "原仓原位不动 · 零拷贝与护栏内置",
        modeTabsAria: "选择工作区操作模式",
        modes: {
          worktree: "拉出平行 Worktree",
          export: "安全导出成果",
          cleanup: "清理前安全核查",
        },
        resetBtn: "恢复默认",
        bridge: "点执行核查",
        rightTitle: "工作区目录与保护状态实况",
        pendingBtn: "立即执行更新 →",
        footnote:
          "<strong>小提示：</strong>切一换上面三种动作并调调勾选，点执行就能亲眼看到零搬动、4.8 GB 依赖零拷贝额外 ≈ 0 MB、导出自动排杂物和未提交硬拦停哦。",
      },
      ch2: {
        folio: "第二章 · WORKTREES × PATH OF AI",
        num: "贰",
        heading: "想同款 AI 多账号并跑？再搭命路。",
        lead: '单装时每个 Worktree 都能直接选本机默认身份一键拉起开工啦；如果还想同一款 AI 登两个不同账号分别改不同分支，顺手搭上 <a class="app-jump" href="../path-of-ai/">命途 ↗</a> 就把目录和账号一起隔开哦。',
        stageAria: "单装默认身份拉起与配合命途多开身份拉起对比演示",
        barLabel: "一键拉起方式对比 · 切换看看「仅单装」与「配合 命途」",
        tabsAria: "切换拉起方式",
        tabSolo: "单装：默认身份拉起",
        tabPath: "配合「命途」：多开身份拉起",
      },
      ch3: {
        folio: "第三章 · YITING KNOWLEDGE BASE & THREE-LAYER MARKDOWN",
        num: "叁",
        heading: "自带忆庭，把经验留成本地文档。",
        lead: "项目收尾副本清掉了，踩过的坑可舍不得忘呀——友AI之馆自带工作区知识库 · 忆庭与三层纯本地 Markdown，先拟草稿给你过目再落盘，经验永远留在自己电脑里。",
        r1Title: "三层开放本地 Markdown，不锁格式",
        r1Body:
          "分成「工作区纪要」「仓库文档」「全局知识库」三层纯 .md 文件，任何编辑器都能直接改；回收临时副本后知识完好保留。",
        chLocal: "本机三层开放知识库 · 已就绪",
        chTeam: "团队共享知识库 · 筹备中",
        r1Bar: "切换层级，看看本地开放 Markdown 条目",
        kbAria: "切换三层本地知识库",
        tabWs: "工作区纪要",
        tabRepo: "仓库文档",
        tabGlobal: "全局知识库",
        r2Title: "忆庭先拟草稿，你点头再落盘",
        r2Body:
          '懒得翻几十份文档写复盘？单装就能唤出内置忆庭把工作区编号文档理成结构化草稿（也可搭 <a class="app-jump" href="../path-of-ai/">命途 ↗</a> 选专属忆庭身份），审完点头才落盘哦。',
        r2Bar: "忆庭三步审阅 · 落盘权始终在你手里",
        r2Hint: "只读梳理 → 拟定草稿 → 审阅落盘",
        diffKicker: "单装里的忆庭 vs 主应用「如AI所书」里的忆庭",
        diffHint: "同一套本地开放知识库，自动化程度不同",
        diffSoloTag: "单装「友AI之馆」· 工作区知识库 · 忆庭",
        diffSoloTitle: "读工作区编号文档，阶段收尾手动唤出",
        diffMainTag: "主应用「如AI所书」· 多 AI 项目组忆庭",
        diffMainTitle: "直读群聊全过程 + 文档，支持定时自动沉淀",
        omtAria: "One more thing：Hikoo 主应用如AI所书介绍与全系快捷入口",
        omtBadge: "ONE MORE THING",
        omtSubkicker: "Hikoo 主应用 · 如AI所书 · AS AI HAS WRITTEN",
        omtTitle: "多 AI 组队直连工作区？直接上「如AI所书」。",
        omtBody:
          "想让多 AI 团队住进工作区、各自守一条分支讨论协作，连群聊过程都由知识库「忆庭」自动沉淀？翻开五合一主应用「如AI所书」，还有首席秘书在 9 个外部渠道随时回报哦。",
        omtP1: "工作区直连多 AI 项目组，成员各占分支零踩踏",
        omtP2: "知识库「忆庭」自动沉淀群聊 + 编号文档，不用手工整理",
        omtP3: "首席秘书 + 9 个外部渠道随时直连",
        omtCta: "前往 如AI所书（主应用）→",
        omtSuiteLabel: "或按需单独看看其他工具：",
        omtLinkPath: "命途 · 身份与多开 ↗",
        omtLinkGate: "万径通 · 模型网关 ↗",
        omtLinkHand: "AI之手 · 插件包按需带入 ↗",
        omtLinkEcho: "AI的回响 · 外部对话秒搜 ↗",
      },
      showcase: {
        folio: "真实窗口 · ACTUAL STANDALONE WINDOW",
        heading: "真实窗口长这样。",
        lead: "单装这一个小窗就行，不搬动原仓库也不改写 AI 历史路径。右边三枚书签正好对应前三章，点图可以放大细看哦。",
        zoomAria: "点击放大查看 友AI之馆 独立窗口高清实景",
        imgAlt: "友AI之馆 日间羊皮纸独立窗口真实界面",
        caption: "友AI之馆独立窗口实景 · 当前选中「独立多仓研发工作区」",
        zoomBtn: "放大细看",
        notesAria: "真实界面三条导览注脚",
        notesLeft: "书签导览",
        notesRight: "悬停或点印记联动",
        pin1Aria: "位置 1",
        pin2Aria: "位置 2",
        pin3Aria: "位置 3",
        c1Title: "顶栏四大分区与工作区列表（第三章）",
        c1Body: "清晰切分工作区、分支副本、导出清理与知识库·忆庭，单装直接收纳多仓。",
        c2Title: "自动零拷贝与安全导出过滤（第一章）",
        c2Body: "默认走系统级写时复制省盘，导出自动剥离私密目录与外部软链。",
        c3Title: "原位仓库与一键拉起开工（第一、二章）",
        c3Body: '原仓不动、一键拉出 Worktree 并拉起默认身份；想多账号并跑随时搭 <a class="app-jump" href="../path-of-ai/">命途 ↗</a>。',
        lbTitle: "友AI之馆 · 独立小窗高清实景",
        lbClose: "合上 (ESC)",
        lbCap: "① 顶栏四大分区与工作区列表　·　② 自动零拷贝与安全导出排除规则　·　③ 原位 Git 仓库与一键建副本",
      },
      interlude: {
        line1: "「原仓库安安静静待在原地，分身轻装开工呀。」",
        line2: "零拷贝省下几十 G，导出干净、清理不误删、复盘长留本地开放文档。",
      },
      finale: {
        ctaDownload: "前往下载页获取安装包 →",
        folio: "尾章 · 渐进式上手",
        heading: "渐进式上手，三步就好。",
        note: '原仓库分毫不动——先登记进工作区、需要并行时再零拷贝分身。多账号并跑搭 <a class="app-jump" href="../path-of-ai/">命途 ↗</a>，多 AI 组队看 <a class="app-jump" href="../as-ai-has-written/">如AI所书 ↗</a>。',
        s1Title: "装上应用，原位登记现有仓库",
        s1Body: "把电脑里已有的 Git 仓库原位登进工作区，原有目录一毫不动，零拷贝与安全导出规则自动开启哦。",
        s1Flow: "新建工作区 → 原位登记 Git 仓库 → 自动启用零拷贝护栏",
        s1Shot: "界面指引：「工作区」页原位登记一个或多个本地 Git 仓库，底栏提示原仓库不动、自动零拷贝已就绪。",
        s2Title: "零拷贝拉副本，选身份一键开工",
        s2Body: "按需求秒开平行 Worktree，大依赖几乎不额外占盘；选本机默认身份（或命路自定义身份）一键拉起终端或桌面端。",
        s2Flow: "新建平行 Worktree（额外 ≈ 0 MB） → 选身份一键拉起",
        s2Shot: "界面指引：「分支与副本」页拉出新分支副本，点击右侧一键拉起按钮选择任意已绑定的本地 Harness 开工。",
        s3Title: "干净导出、忆庭沉淀，核查再清理",
        s3Body: "收尾一键导出无杂物成品，让忆庭把复盘落盘到本地 Markdown；清理前自动核查零未提交改动，放心腾空间。",
        s3Flow: "安全导出成品 → 忆庭沉淀 Markdown → 体检通过后回收副本",
        s3Shot: "界面指引：「导出与清理」和「知识库 · 忆庭」页完成排杂导出、草稿审阅落盘与安全清理体检。",
        shotBadge: "操作流程 · STEP",
        brand: "友AI之馆 · Library of AI",
        tagline: "原仓库不动、零拷贝分身，多分支并行不乱盘。",
        cta: "快速上手提示",
        mainApp: "直接看主应用「如AI所书」→",
        back: "浏览 Hikoo 全系",
        tip: '<strong>渐进式接入，单装即用哦：</strong>直接原位纳管本地 Git 仓库，绝不改写任何 AI 原生聊天历史；需要不同订阅号多开并行再搭 <a class="app-jump" href="../path-of-ai/">命途 ↗</a>，想多 AI 团队协作看 <a class="app-jump" href="../as-ai-has-written/">如AI所书 ↗</a> 就好啦。',
        close: "收起",
        copy: "© 2026 友AI之馆 · Library of AI · Hikoo Series",
        top: "回到扉页",
        home: "全系书目",
      },
    },
    en: {
      _title: "Library of AI — Zero-Copy Parallel Worktrees Without Disk Bloat",
      _description:
        "Standalone tool Library of AI: open ~/.hikoo/workspaces layout, in-place Git repos, Git worktrees with APFS CoW / reflink zero-copy isolation, multi-repo batch management, guarded export & cleanup, and 3-layer local Markdown via Knowledge Base (Yiting).",
      brandAria: "Library of AI back to top",
      brandName: "Library of AI",
      brandSub: "友AI之馆",
      nav: {
        workbench: "I · Zero-Copy",
        multiOpen: "II · Multi-Open",
        knowledge: "III · Yiting",
        showcase: "Real Window",
        start: "Quick Start",
        cta: "Quick Start",
      },
      navAria: "Section navigation",
      cover: {
        rubric: "VOL. IV · LIBRARY OF AI · STANDALONE TOOL",
        aside: "Lightweight standalone app · Zero-copy worktrees & local Yiting",
        line1: "Keep original repos untouched.",
        line2: "Branch in parallel with zero disk bloat.",
        epigraph: "Honestly, this is the most abstract plugin we've shipped! It can sound tricky on paper, but it's genuinely effortless to use!",
        folio: "FRONTISPIECE · WHAT IT SOLVES",
        lead: "Copying whole repos across your drive burns tens of gigabytes—and makes exports leaky and cleanup nerve-wracking, doesn't it?",
        copy: "Register your repos in place with Library of AI: open ~/.hikoo/workspaces layout, Git worktrees with APFS CoW zero-copy isolation, multi-repo batch management, guarded exports & cleanup, and open Markdown notes via Knowledge Base (Yiting).",
        ctaPrimary: "Try Live Workbench →",
        ctaSecondary: "See Real Window",
        a1n: "I · Zero-Copy",
        a1t: "In-place repos, zero-copy worktrees saving gigabytes & guarded cleanup.",
        a2n: "II · Multi-Open",
        a2t: "One-click launch per worktree; pair Path of AI for multi-account isolation.",
        a3n: "III · Yiting",
        a3t: "Built-in Yiting & 3-layer open Markdown that outlive temp branches.",
        plateAria: "Comparison between messy manual repo copies and Library of AI zero-copy workspaces",
        plateKicker: "ORDER & DISK CONTRAST · MESSY COPIES VS. LIBRARY OF AI",
        plateMeta: "Switch scenarios to see gigabytes and risks eliminated",
        tabsAria: "Switch workspace contrast scenario",
        tabDisk: "3 Branches · Save GBs",
        tabExport: "Safe Export · Clean",
        tabCleanup: "Cleanup · Zero Loss",
        plateFoot: "Original Git repos untouched · Never alters native AI chat history paths",
      },
      ch1: {
        folio: "CHAPTER I · IN-PLACE WORKTREES · ZERO-COPY · GUARDRAILS",
        num: "I",
        heading: "Untouched repos, zero-copy worktrees.",
        lead: "Start by taming disk bloat and cleanup scares: original repos stay untouched, gigabyte dependencies clone via OS copy-on-write, and hard guardrails watch every export and delete.",
        painTag: "Two everyday headaches before Library of AI",
        pain1Title: "Manual copies → cluttered drive, tens of GB wasted",
        pain1Desc: "Duplicating whole repos per task eats gigabytes fast—yet sharing one folder causes instant overwrites.",
        pain2Title: "Leaky deliverables & scary cleanup",
        pain2Desc: "Packing deliverables risks shipping caches, while deleting old copies risks wiping uncommitted edits.",
        solTag: "Library of AI's Way",
        solLead: "Register Git repos in place, clone big deps via OS copy-on-write, and guard every export or cleanup.",
        solBody: "Uses APFS clonefile / Linux reflink with graceful fallback, launches your terminal or desktop app inside the copy, excludes clutter on export, and hard-blocks dirty deletes.",
        wbAria: "Interactive dual-window mock of Library of AI workspace operations and protection status",
        leftTitle: "Library of AI · Workspace & Branch Console",
        leftNote: "Repos untouched · Auto CoW & guards built in",
        modeTabsAria: "Choose workspace operation mode",
        modes: {
          worktree: "Spawn Worktree",
          export: "Safe Export",
          cleanup: "Cleanup Guard",
        },
        resetBtn: "Reset defaults",
        bridge: "Run & Check",
        rightTitle: "Live Workspace & Protection Status",
        pendingBtn: "Execute Update →",
        footnote:
          "<strong>Quick tip:</strong> Switch modes, toggle options, and run Execute to verify zero repo moves, ~0 MB CoW cloning for 4.8 GB deps, clean exports, and hard cleanup blocks.",
      },
      ch2: {
        folio: "CHAPTER II · WORKTREES × PATH OF AI",
        num: "II",
        heading: "Need separate AI accounts too? Add Path of AI.",
        lead: 'Solo Library of AI launches any default local Harness right inside each worktree; when you also want separate subscriptions or prompts side by side, pair <a class="app-jump" href="../path-of-ai/">Path of AI ↗</a> to isolate folders and accounts together.',
        stageAria: "Comparison between standalone default-identity launch and Path of AI multi-open identity launch",
        barLabel: "Launch Comparison · Switch Solo Default vs. Paired with Path of AI",
        tabsAria: "Switch launch mode",
        tabSolo: "Solo: Default Identity",
        tabPath: "With Path of AI: Multi-Open",
      },
      ch3: {
        folio: "CHAPTER III · YITING KNOWLEDGE BASE & THREE-LAYER MARKDOWN",
        num: "III",
        heading: "Built-in Yiting keeps every lesson.",
        lead: "Even after temporary branches are cleaned, hard-won notes shouldn't vanish—the built-in Yiting drafts clean recaps into 3-layer local Markdown only after your review.",
        r1Title: "Three-layer open local Markdown",
        r1Body: "Workspace Notes, Repository Docs, and Global Knowledge live as plain .md files editable anywhere and stay safely on disk after cleanup.",
        chLocal: "Local 3-Layer Markdown · Ready",
        chTeam: "Shared Team Knowledge · Soon",
        r1Bar: "Switch layers to browse local open Markdown notes",
        kbAria: "Switch three-layer local knowledge base",
        tabWs: "Workspace Notes",
        tabRepo: "Repository Docs",
        tabGlobal: "Global Knowledge",
        r2Title: "Yiting drafts first; you approve every save",
        r2Body: 'Skip manual recaps: distill numbered workspace docs into a structured draft solo (or pair <a class="app-jump" href="../path-of-ai/">Path of AI ↗</a> for a custom Yiting identity), then approve before writing to disk.',
        r2Bar: "3-Step Yiting Review · You hold the final save",
        r2Hint: "Read-Only → Draft → Review & Save",
        diffKicker: "SOLO YITING VS. FLAGSHIP “AS AI HAS WRITTEN” YITING",
        diffHint: "Same open Markdown format—different automation scope",
        diffSoloTag: "Standalone Library of AI · Workspace Knowledge Base (Yiting)",
        diffSoloTitle: "Reads numbered workspace docs; triggered when you wrap up",
        diffMainTag: "Main App “As AI Has Written” · Group Yiting",
        diffMainTitle: "Reads live group chat + docs with scheduled auto-distill",
        omtAria: "One More Thing: flagship main app As AI Has Written spotlight and sibling shortcuts",
        omtBadge: "ONE MORE THING",
        omtSubkicker: "HIKOO FLAGSHIP MAIN APP · AS AI HAS WRITTEN",
        omtTitle: "Want multi-AI teams working straight inside your workspace? Meet “As AI Has Written”.",
        omtBody: "Open our flagship 5-in-1 app As AI Has Written—every project group attaches to a zero-copy workspace where AI teammates work on separate branches while Knowledge Base (Yiting) auto-distills group chat and docs, plus a chief secretary across 9 external channels.",
        omtP1: "Workspaces bind natively to multi-AI teams—one branch per role",
        omtP2: "Knowledge Base (Yiting) auto-distills live group discussions + numbered docs",
        omtP3: "Chief secretary + 9 external channels always within reach",
        omtCta: "Open As AI Has Written →",
        omtSuiteLabel: "Or explore sibling standalone tools:",
        omtLinkPath: "Path of AI · Multi-Open ↗",
        omtLinkGate: "Gate of AI · Model Gateway ↗",
        omtLinkHand: "Hand of AI · Plugin Packs ↗",
        omtLinkEcho: "Echoes of AI · External Chat Search ↗",
      },
      showcase: {
        folio: "REAL WINDOW · STANDALONE",
        heading: "Here's the real window.",
        lead: "One light standalone app with zero repo relocation and zero changes to native AI histories. Three bookmarks on the right map straight to Chapters I–III.",
        zoomAria: "Zoom in on the real Library of AI standalone window",
        imgAlt: "Real standalone daylight window of Library of AI",
        caption: "Real Library of AI window · “Standalone Multi-Repo Dev Workspace” selected",
        zoomBtn: "Zoom In",
        notesAria: "Three interface callouts",
        notesLeft: "BOOKMARK GUIDE",
        notesRight: "Hover or click pins",
        pin1Aria: "Hotspot 1",
        pin2Aria: "Hotspot 2",
        pin3Aria: "Hotspot 3",
        c1Title: "Top 4 Sections & Workspace List (Chapter III)",
        c1Body: "Switch cleanly across Workspaces, Branches, Export & Cleanup, and Yiting & Knowledge.",
        c2Title: "Auto Copy-on-Write & Safe Export (Chapter I)",
        c2Body: "Clones big deps via OS copy-on-write and strips sensitive clutter on export.",
        c3Title: "In-Place Repos & One-Click Launch (Chapters I & II)",
        c3Body: 'Repos stay untouched while worktrees launch cleanly; pair <a class="app-jump" href="../path-of-ai/">Path of AI ↗</a> for multi-account runs.',
        lbTitle: "Library of AI · Full-Resolution Window",
        lbClose: "Close (ESC)",
        lbCap: "① Top tabs & workspaces  ·  ② Auto CoW & export rules  ·  ③ In-place repos & worktree launch",
      },
      interlude: {
        line1: "“Original repos rest peacefully while light copies do the work.”",
        line2: "Zero-copy worktrees, spotless exports, guarded cleanup, and lasting open Markdown.",
      },
      finale: {
        ctaDownload: "Download Installer →",
        folio: "EPILOGUE · PROGRESSIVE ONBOARDING",
        heading: "Progressive setup, three steps.",
        note: 'Original folders never move—register repos first, branch with zero-copy whenever needed. Pair <a class="app-jump" href="../path-of-ai/">Path of AI ↗</a> for multi-open, or open <a class="app-jump" href="../as-ai-has-written/">As AI Has Written ↗</a>.',
        s1Title: "Install & register repos in place",
        s1Body: "Add one or more existing local Git repos to a workspace—original paths never move, and zero-copy + export guardrails activate automatically.",
        s1Flow: "New Workspace → Register local Git repos → Zero-copy ready",
        s1Shot: "Workflow guide: register local Git repos in place inside Workspaces with APFS CoW / reflink enabled and multi-repo batch tools ready.",
        s2Title: "Spawn zero-copy worktrees & launch",
        s2Body: "Spin up parallel branches with near-zero extra disk, then pick any local default identity (or Path of AI identity) to launch right inside.",
        s2Flow: "Spawn Worktree (~0 MB extra) → Pick identity → One-click Launch",
        s2Shot: "Workflow guide: spawn a parallel worktree under Branches & Copies and launch any bound local Harness directly in that folder.",
        s3Title: "Export cleanly, save notes & clean",
        s3Body: "Export clutter-free deliverables, distill lessons into local Markdown with Knowledge Base (Yiting), and reclaim copies only after clean-check passes.",
        s3Flow: "Safe Export → Yiting Markdown → Clean-Check & Reclaim",
        s3Shot: "Workflow guide: strip clutter on export, review Knowledge Base (Yiting) drafts into Markdown, and run the dirty-edit check before cleanup.",
        shotBadge: "Workflow · STEP",
        brand: "Library of AI · 友AI之馆",
        tagline: "Open workspaces, Git worktrees, APFS CoW zero-copy isolation & batch management.",
        cta: "Quick Start Notes",
        mainApp: "Open Main App “As AI Has Written” →",
        back: "Browse Hikoo Suite",
        tip: '<strong>Progressive & standalone:</strong> Works directly with local Git repos untouched and never alters native AI history paths. Add <a class="app-jump" href="../path-of-ai/">Path of AI ↗</a> for multi-account runs or <a class="app-jump" href="../as-ai-has-written/">As AI Has Written ↗</a> for multi-AI teams anytime.',
        close: "Close",
        copy: "© 2026 Library of AI · Hikoo Series",
        top: "Back to Top",
        home: "Series Catalog",
      },
    },
  };

if (typeof document !== "undefined") {
const DATA = {
    zh: {
      plateTabs: {
        disk: {
          beforeTag: "传统做法 · 满电脑复制副本",
          beforeMetric: "多占 14.4 GB · 越改越乱",
          beforePct: "94%",
          beforeItems: [
            ["project-v1/", "原仓 4.8 GB · 分支来回 stash"],
            ["project-api-copy/", "手拷 +4.8 GB · 等重装依赖"],
            ["project-hotfix-bak/", "又拷 +4.8 GB · 忘记哪个最新"],
          ],
          beforeNote: "每多开一个并行需求或 AI 窗口就多拷一份整库，电脑目录散落一地，硬盘动辄白白吃掉十几个、几十个 G。",
          afterTag: "友AI之馆 · 原仓不动 + 零拷贝平行 Worktree",
          afterMetric: "额外 ≈ 0 MB · 1 秒就绪",
          afterPct: "10%",
          afterItems: [
            ["原仓保持原位", "0 搬迁 · 干干净净不动分毫"],
            ["feat/api-v2", "零拷贝复用依赖 · 一键拉起开干"],
            ["fix/checkout-race", "物理隔离不互踩 · 统一收纳管理"],
          ],
          afterNote: "优先调用 macOS APFS clonefile / Linux reflink 系统级写时复制，3 条分支共享 4.8 GB 依赖几乎不占额外空间。",
          pill: "省下 14.4 GB 重复占盘",
        },
        export: {
          beforeTag: "传统做法 · 手工删缓存再压缩交付",
          beforeMetric: "2.5 GB 杂物风险 · 易覆盖旧包",
          beforePct: "88%",
          beforeItems: [
            ["忘记删依赖/构建", "压缩包暴涨至数 GB"],
            ["误带私密/缓存目录", "登录配置与浏览器缓存外泄"],
            ["覆盖已有交付目录", "一不小心把上一版成品顶掉"],
          ],
          beforeNote: "每次交付都要人工肉眼挑文件、删缓存，稍不留神就会带出私密登录目录或把旧交付目录静默覆盖。",
          afterTag: "友AI之馆 · 内置强制排除 + 目标防覆盖",
          afterMetric: "18.4 MB 干净交付 · 只读导出",
          afterPct: "14%",
          afterItems: [
            ["强制剥离敏感杂物", "自动排除登录目录/缓存/外链"],
            ["叠加自定义规则", "一键跳过依赖、构建与日志"],
            ["拒覆盖既有目录", "只写全新目标，原仓只读零改动"],
          ],
          afterNote: "导出全程只读访问，内置安全排除规则自动生效，交出去的永远是干净利落的成品目录。",
          pill: "0 杂物外泄 · 绝不覆盖旧目录",
        },
        cleanup: {
          beforeTag: "传统做法 · 手抖 rm 删错未提交改动",
          beforeMetric: "高危不可逆 · 代码与笔记一起丢",
          beforePct: "92%",
          beforeItems: [
            ["未提交代码被误删", "漏看 git status 删完找不回"],
            ["跑一半的会话被砍", "AI 正在写文件时目录没了"],
            ["复盘记录跟着消失", "副本一删，踩过的坑全忘光"],
          ],
          beforeNote: "做完想腾硬盘空间，手动删目录最怕把没来得及提交的改动和过程文档一起清掉，一旦删错追悔莫及。",
          afterTag: "友AI之馆 · 清理前硬性体检 + 资产永久保留",
          afterMetric: "未提交硬拦停 · 0 误删",
          afterPct: "12%",
          afterItems: [
            ["未提交改动硬拦停", "检出 1 处未提交即中止清理"],
            ["运行中会话保护", "有活动会话占用时禁止删除"],
            ["原仓与知识库永留", "清理只回收副本，经验长存本机"],
          ],
          afterNote: "只有在全部分支已提交且无活动会话时才允许回收临时副本，原 Git 仓库与三层开放 Markdown 知识库永远不动。",
          pill: "未提交硬拦停 · 资产永久留存",
        },
      },
      workbench: {
        modes: {
          worktree: {
            listTitle: "勾选纳入平行 Worktree 的仓库与大资料策略",
            targetLabel: "一键拉起",
            bridgeReady: "建副本并拉起",
            bridgeBusy: "零拷贝准备中",
            rightModeTag: "模式：拉出平行 Worktree",
            btnIdle: "建零拷贝副本并就绪 →",
            btnPending: "按新选项建副本并就绪 →",
            repos: [
              { id: "core", name: "core-service", desc: "原有目录保持原位不动 · 建分支 feat/api-v2 副本", badge: "Git 仓库", kindClass: "mock-kind--skill" },
              { id: "web", name: "web-studio", desc: "原有目录保持原位不动 · 建分支 feat/api-v2 副本", badge: "Git 仓库", kindClass: "mock-kind--skill" },
              { id: "cow", name: "大资料零拷贝（CoW 克隆依赖与素材）", desc: "优先 APFS clonefile / Linux reflink · 复用 4.8 GB 依赖与素材", badge: "自动零拷贝", kindClass: "mock-kind--mcp" },
            ],
            launchers: [
              { id: "codex-desktop", label: "Codex 桌面端（默认）" },
              { id: "claude-cli", label: "Claude Code 终端（默认）" },
            ],
          },
          export: {
            listTitle: "勾选本次交付附加的自定义排除规则",
            targetLabel: "内置保护",
            bridgeReady: "点安全导出",
            bridgeBusy: "过滤导出中",
            rightModeTag: "模式：安全导出成果",
            btnIdle: "执行安全导出 →",
            btnPending: "按新规则执行安全导出 →",
            exclusions: [
              { id: "node_modules", name: "排除第三方依赖目录", desc: "跳过可重新安装的依赖包 · 约减少 2.1 GB 交付体积", badge: "自定义规则", kindClass: "mock-kind--mcp" },
              { id: "dist", name: "排除本地临时构建产物", desc: "跳过可重新生成的临时输出 · 约减少 420 MB", badge: "自定义规则", kindClass: "mock-kind--mcp" },
              { id: "logs", name: "排除本地调试日志", desc: "跳过本机运行与追踪日志文件", badge: "自定义规则", kindClass: "mock-kind--mcp" },
            ],
            builtinNote: "登录目录 · 独立浏览器缓存 · 外部软链（强制排除）",
          },
          cleanup: {
            listTitle: "切换工作区当前状态，测试清理前安全核查",
            targetLabel: "永久保留",
            bridgeReady: "点发起核查",
            bridgeBusy: "核查改动中",
            rightModeTag: "模式：清理前安全核查",
            btnIdle: "发起工作区清理 →",
            btnPending: "立即发起安全核查与清理 →",
            states: [
              { id: "dirty", name: "模拟存在未提交改动", desc: "feat/api-v2 副本中有 2 个已修改文件未提交、1 份新文档未暂存", badge: "触发硬拦停", kindClass: "mock-kind--warn" },
              { id: "clean", name: "全部已提交干净", desc: "所有分支改动已提交，且当前无运行中的活动会话占用", badge: "可安全回收", kindClass: "mock-kind--skill" },
            ],
            keepNote: "原有 Git 仓库 + 共享文档 + 三层 Markdown 知识库",
          },
        },
        leftStatus: {
          worktree: (repoCount, cow, launcherName) =>
            repoCount === 0
              ? "请至少勾选 1 个仓库（原 Git 目录始终保持不动）"
              : `已选 ${repoCount} 仓 · ${cow ? "系统级零拷贝" : "普通复制"} · 就绪后拉起 ${launcherName}`,
          export: (exCount) => `内置强制排除已开启 + 已选 ${exCount} 条自定义排除规则`,
          cleanup: (isDirty) =>
            isDirty ? "当前模拟状态：存在未提交改动（预计清理将被拦停）" : "当前模拟状态：全部已提交且无活动会话",
        },
        pendingText: (modeLabel) => `操作台已切换或修改「${modeLabel}」选项，下方仍显示上一次执行结果。`,
        right: {
          worktreeEmpty: {
            title: "未选中任何 Git 仓库",
            sub: "至少勾选一个已登记仓库后，才能拉出平行 Worktree 副本",
            pill: "等待选仓",
            alert: "当前未选择仓库：请在操作台勾选 core-service 或 web-studio 后点击执行。原有仓库目录未受任何影响。",
            g1Head: "已创建平行 Worktree 副本",
            g1Count: "0 个副本",
            g1Empty: "尚未选中需要拉出副本的 Git 仓库",
            g2Head: "原仓库保护状态",
            g2Count: "原位未动",
            kv: [
              ["core-service 原目录", "原位不动"],
              ["web-studio 原目录", "原位不动"],
            ],
            foot: "原 Git 仓库保持原位，未执行任何文件写入",
          },
          worktreeOk: (repos, launcherId, cow) => {
            const isDesktop = launcherId === "codex-desktop";
            const launcherLabel = isDesktop ? "Codex 桌面端（默认身份）" : "Claude Code 终端（默认身份）";
            return {
              title: "平行 Worktree 已就绪，一键拉起开工",
              sub: `已为 ${repos.length} 个仓库建好隔离副本，免手动复制路径，直接拉起 ${launcherLabel}`,
              pill: cow ? "零拷贝 ≈ 0 MB" : "额外 +4.8 GB",
              ok: cow
                ? `系统级零拷贝生效（APFS clonefile / Linux reflink）：秒级复用 4.8 GB 依赖与素材，额外占盘 ≈ 0 MB；已在副本目录就绪「${launcherLabel}」，原仓与 AI 原生聊天历史位置分毫不动。`
                : `已采用常规拷贝建立独立副本：4.8 GB 依赖额外占用约 +4.8 GB 磁盘且较慢（建议保持自动零拷贝开启）；已在副本目录就绪「${launcherLabel}」。`,
              g1Head: "已就绪的平行 Worktree 副本（feat/api-v2）",
              g1Count: `${repos.length} 个独立副本`,
              g1Rows: repos.map((r) => ({
                name: `${r} · feat/api-v2`,
                state: isDesktop ? "可直接打开 Codex 桌面端" : "可直接拉起 Claude 终端",
              })),
              g2Head: "省盘与拉起实况",
              g2Count: cow ? "额外 ~0 MB" : "额外 +4.8 GB",
              kv: [
                ["原有 Git 仓库位置", "全部留在原位，零搬迁"],
                ["4.8 GB 依赖与素材额外占盘", cow ? "≈ 0 MB（系统级零拷贝秒开）" : "+4.8 GB（未开零拷贝）"],
                ["一键拉起目标", `${launcherLabel}（直达副本目录，免手拷路径）`],
                ["AI 原生聊天历史路径", "保持原样不改写 · 零侵入"],
              ],
              foot: "原仓纹丝不动，副本建好直接一键拉起开工，不再满电脑找路径",
            };
          },
          exportOk: (checkedSet) => {
            const hasNm = checkedSet.has("node_modules");
            const hasDist = checkedSet.has("dist");
            const hasLogs = checkedSet.has("logs");
            const sizeMb = 18.4 + (hasNm ? 0 : 2100) + (hasDist ? 0 : 420) + (hasLogs ? 0 : 12.6);
            const sizeLabel = sizeMb >= 1000 ? `${(sizeMb / 1024).toFixed(2)} GB` : `${sizeMb.toFixed(1)} MB`;
            const customRows = [
              { label: "第三方依赖目录", excluded: hasNm },
              { label: "本地临时构建产物", excluded: hasDist },
              { label: "本地调试日志文件", excluded: hasLogs },
            ];
            const excludedCount = 1 + (hasNm ? 1 : 0) + (hasDist ? 1 : 0) + (hasLogs ? 1 : 0);
            return {
              title: "安全导出交付包已完成",
              sub: "新建独立交付目录，绝不覆盖磁盘上已存在的目标文件夹",
              pill: `交付体积 ${sizeLabel}`,
              ok: "内置强制排除已自动生效：私密登录目录、独立浏览器缓存与外部软链全部剥离，未随交付包带出；导出过程只读访问，原工作区与 Git 仓库分毫未改。",
              g1Head: "本次导出过滤核查清单",
              g1Count: `${excludedCount} 类已过滤`,
              g1Rows: [
                { name: "登录配置目录 / 浏览器缓存 / 外部软链", badge: "内置强制排除", ok: true },
                ...customRows.map((row) => ({
                  name: row.label,
                  badge: row.excluded ? "已按规则跳过" : "未排除 · 随包带出",
                  ok: row.excluded,
                })),
              ],
              g2Head: "导出防呆与体积摘要",
              g2Count: "目标防覆盖通过",
              kv: [
                ["估算交付成品体积", sizeLabel],
                ["已有目录防覆盖校验", "仅写入全新目标路径 · 拒绝覆盖"],
                ["原有工作区与 Git 仓库", "只读导出 · 内容分毫未动"],
              ],
              foot: "交付包已干干净净落地 · 无需手动删缓存再压缩",
            };
          },
          cleanupDirty: {
            title: "工作区清理已被硬性拦停",
            sub: "检测到分支副本存在未提交改动，已自动中止删除操作",
            pill: "已硬性拦停",
            alert: "防误删保护已拦截本次清理！下方 3 处本地改动尚未提交进 Git，友AI之馆绝不会静默删掉你的代码。请先提交、导出或确认备份后再重试。",
            g1Head: "拦停原因 · 检出未提交改动",
            g1Count: "3 处未提交",
            g1Rows: [
              { name: "core-service · 订单结账核心模块", badge: "已修改 · 未提交" },
              { name: "web-studio · 价格页展示组件", badge: "已修改 · 未提交" },
              { name: "工作区文档 · 接口迁移说明草稿", badge: "未跟踪新文件" },
            ],
            g2Head: "资产保护实况",
            g2Count: "0 文件被删除",
            kv: [
              ["平行 Worktree 副本目录", "原样保留 · 未删任何文件"],
              ["原有 Git 仓库目录", "永久受保护 · 绝不触碰"],
              ["三层开放 Markdown 知识库", "完整保留"],
            ],
            foot: "只要存在未提交改动或运行中会话，清理始终硬性拒绝执行",
          },
          cleanupClean: {
            title: "安全核查通过，副本已放心清理",
            sub: "全部分支改动已提交且无活动会话占用，已回收临时副本空间",
            pill: "安全清理完成",
            ok: "清理前体检全部通过（0 处未提交改动、0 个活动会话）。已回收临时 Worktree 副本，原有的 Git 仓库与沉淀下来的共享文档、三层知识库全部完好保留。",
            g1Head: "本次清理与永久保留清单",
            g1Count: "原资产完好",
            g1Rows: [
              { name: "临时 Worktree 分支副本目录", state: "已安全回收空间" },
              { name: "原 Git 仓库（core-service / web-studio）", state: "原位完好保留" },
              { name: "共享文档与三层 Markdown 知识库", state: "永久保留未删除" },
            ],
            g2Head: "清理前安全体检记录",
            g2Count: "全部通过",
            kv: [
              ["未提交改动检查", "0 处未提交 · 通过"],
              ["活动会话占用检查", "0 个运行中会话 · 通过"],
              ["原仓库与知识资产影响", "零影响 · 原样留存"],
            ],
            foot: "清理只回收临时副本 · 原仓库与沉淀的知识永远不会跟着消失",
          },
        },
      },
      companion: {
        solo: {
          title: "单装友AI之馆：目录彻底隔开，按本机默认身份一键拉起",
          desc: "不装任何其他插件时，你的每一套代码副本都已彻底隔离、不白占硬盘；点 Worktree 上的启动按钮，直接按本机各 Harness 的默认身份拉起终端或桌面端（例如在自己原本的 Codex 桌面端里开多个对话，分别指向不同副本）。",
          points: [
            {
              accent: false,
              title: "单装即可覆盖日常多分支并行",
              body: "如果你用 Codex 桌面端同账号开多个对话，或者分别用 Claude Code + Codex 各改一个分支，单装友AI之馆已经完全够用，而且完全不改动各家原生聊天历史位置。",
            },
            {
              accent: true,
              title: "什么时候会撞上第二道墙？",
              body: "当你希望「同一款 AI（比如两个 Claude Code CLI）用不同订阅号、不同提示词同时跑在两个 Worktree 上」，或想给工作区知识库 · 忆庭定制一套独立模型与整理风格时，原版客户端只有一个默认身份就不够用了。",
            },
          ],
          lanesTitle: "当前 Worktree 可选拉起目标（单装模式）",
          lanesHint: "自动带出各 Harness 默认身份",
          lanes: [
            {
              upgraded: false,
              title: "worktree #1 · core-service (feat/api-v2)",
              pill: "默认身份一键拉起",
              meta: "可选 Codex 桌面端（默认）或 Claude Code 终端（默认）直达本副本目录，代码物理隔离、零拷贝省盘。",
            },
            {
              upgraded: false,
              title: "worktree #2 · web-studio (fix/checkout-race)",
              pill: "默认身份一键拉起",
              meta: "同款客户端共用同一套默认账号与默认配置；若两个窗口都需要同一家 AI 且想分账号/分提示词，就需搭配身份插件。",
            },
          ],
          ctaText: "想让同一款 AI 多开不同账号？去看看「命途」→",
        },
        path: {
          title: "配合「命途」：目录隔离 × 账号多开双到位，还能定制专属忆庭",
          desc: "按需加上「命途」后，友AI之馆里的启动选择器会直接把你建好的多开自定义身份全部展开——把「写代码用」拉进副本 #1、把「审校用」拉进副本 #2，不仅代码不互踩，连订阅账号、浏览器 Cookie 和个人提示词也全部隔开。",
          points: [
            {
              accent: false,
              title: "好处 01 ·「多开身份 × 平行 Worktree」一步到位",
              body: "同一个 Claude Code 拆成工作号与个人/审校号，各自一键拉起隔离终端进入对应 Worktree，代码与账号双隔离，彻底不顶号、不串配置（独立隔离身份按底座规则走 CLI 隔离终端）。",
            },
            {
              accent: false,
              title: "好处 02 · 自由指派工作区专属忆庭身份",
              body: "不必只用默认引擎跑忆庭，可以在 命途里配一位专门擅长架构复盘的身份（设定独立模型、推理强度和整理风格），直接绑定为本工作区知识库 · 忆庭。",
            },
          ],
          lanesTitle: "当前 Worktree 可选拉起目标（已配合 命途）",
          lanesHint: "默认身份 + 自定义多开身份全部可选",
          lanes: [
            {
              upgraded: true,
              title: "worktree #1 · core-service (feat/api-v2)",
              pill: "Claude · 写代码用（工作号）",
              meta: "一键拉起「写代码用」隔离终端直达副本 #1：独立工作订阅号 + 高推理写代码提示词 + 4.8 GB CoW 副本。",
            },
            {
              upgraded: true,
              title: "worktree #2 · web-studio (fix/checkout-race)",
              pill: "Claude · 独立审校用（副号）",
              meta: "同步拉起「独立审校用」隔离终端直达副本 #2：独立副号与边界审校提示词，与副本 #1 并行跑零顶号、零覆盖。",
            },
          ],
          ctaText: "前往了解「命途 · Path of AI」→",
        },
      },
      kbLayers: {
        workspace: {
          hint: "作用域：当前多仓工作区 · 3 篇本地 .md",
          foot: "存放于工作区开放目录 · 支持任意 Markdown 编辑器随时手写或增删",
          entries: [
            { name: "秋季版本双仓割接排期", scope: "工作区纪要", meta: "手写维护 · 随时可改" },
            { name: "订单接口联调与字段对齐备忘", scope: "工作区纪要", meta: "忆庭审阅落盘 · 本地 .md" },
            { name: "高并发压测瓶颈排查实录", scope: "工作区纪要", meta: "忆庭审阅落盘 · 本地 .md" },
          ],
        },
        repo: {
          hint: "作用域：单个登记 Git 仓库 · 3 篇本地 .md",
          foot: "跟随具体仓库沉淀架构约定与踩坑记录 · 换工作区再登记该仓库也能直接查阅",
          entries: [
            { name: "core-service · 订单状态机边界约定", scope: "仓库文档", meta: "手写维护 · 随仓复用" },
            { name: "core-service · 支付回调幂等与锁顺序", scope: "仓库文档", meta: "忆庭审阅落盘 · 随仓复用" },
            { name: "web-studio · 表单校验与多语言文案规范", scope: "仓库文档", meta: "手写维护 · 随仓复用" },
          ],
        },
        global: {
          hint: "作用域：跨项目全局通用 · 3 篇本地 .md",
          foot: "你的长期个人工程手册 · 纯开放 Markdown 文件，不绑定任何专有数据库",
          entries: [
            { name: "上线前多仓联合发布核对清单", scope: "全局知识库", meta: "手写维护 · 跨项目通用" },
            { name: "数据库平滑迁移与回滚经验集", scope: "全局知识库", meta: "忆庭审阅落盘 · 跨项目通用" },
            { name: "零拷贝工作区日常目录与导出习惯", scope: "全局知识库", meta: "手写维护 · 跨项目通用" },
          ],
        },
      },
      historian: {
        steps: [
          { step: "01 · 读取阶段素材", desc: "只读梳理本工作区的编号文档与阶段记录，不改动任何源文件", state: "只读抓取" },
          { step: "02 · 忆庭拟定草稿", desc: "按背景、关键决策、踩坑与后续建议整理出清晰 Markdown 纪要草稿", state: "生成草稿" },
          { step: "03 · 你审阅再落盘", desc: "在审阅区自由删改润色、选定归属层级，只有你点击确认后才真正写入本地文件", state: "人工拍板" },
        ],
        draftPending: "待审草稿：2026-Q4 支付链路重构复盘（目标：工作区纪要）",
        draftSaved: "已确认落盘：2026-Q4 支付链路重构复盘 已写入本地工作区纪要 ✓",
        btnApprove: "模拟审阅并确认落盘",
        btnApproved: "已写入本地 Markdown ✓",
        diffSolo: [
          "<strong>素材来源：</strong>只读读取你当前工作区里保存的<strong>编号文档与阶段文件</strong>（纯单人工作区，没有多 AI 群聊流）。",
          "<strong>触发方式：</strong>适合需求或版本收官时，由你手动点击提炼、审阅草稿后再确认落盘。",
          "<strong>输出格式：</strong>同样落盘为「工作区纪要 / 仓库文档 / 全局知识库」三层开放本地 Markdown，单装随时可写可查。",
        ],
        diffMain: [
          "<strong>素材来源：</strong>工作区直连多 AI 项目组，忆庭自动读取<strong>全过程群聊讨论 + 编号文档 + 进展变更</strong>，不用事后手工整理喂给它。",
          "<strong>触发方式：</strong>除手动提炼外，还支持<strong>按周期自动沉淀</strong>与<strong>结项/关闭项目组提醒沉淀</strong>。",
          "<strong>复用闭环：</strong>多位 AI 成员为什么拍板、绕过哪些坑自动沉淀成同一套三层知识库，下一个项目组开组直接接力复用。",
        ],
      },
    },
    en: {
      plateTabs: {
        disk: {
          beforeTag: "BEFORE · MANUAL DUPLICATE FOLDERS",
          beforeMetric: "+14.4 GB Wasted · Tangled",
          beforePct: "94%",
          beforeItems: [
            ["project-v1/", "4.8 GB · Endless git stash"],
            ["project-api-copy/", "+4.8 GB · Re-install deps"],
            ["project-hotfix-bak/", "+4.8 GB · Which copy is latest?"],
          ],
          beforeNote: "Every parallel task or AI thread means duplicating gigabytes of dependencies across scattered folders—burning tens of GBs fast.",
          afterTag: "LIBRARY OF AI · IN-PLACE REPO + ZERO-COPY WORKTREES",
          afterMetric: "Extra ≈ 0 MB · Instant",
          afterPct: "10%",
          afterItems: [
            ["Original Repo", "Zero move · Untouched in place"],
            ["feat/api-v2", "CoW shared deps · 1-click launch"],
            ["fix/checkout-race", "Isolated copy · Cleanly tracked"],
          ],
          afterNote: "Uses macOS APFS clonefile / Linux reflink so 3 parallel branches share 4.8 GB of dependencies with near-zero extra disk.",
          pill: "Saved 14.4 GB of duplicate disk",
        },
        export: {
          beforeTag: "BEFORE · MANUAL ZIPPING & SCRUBBING",
          beforeMetric: "2.5 GB Clutter · Overwrite Risk",
          beforePct: "88%",
          beforeItems: [
            ["Missed deps / dist", "Bundle balloons to gigabytes"],
            ["Leaked login / cache", "Browser or auth folders slip out"],
            ["Clobbered target", "Silently overwrites last release"],
          ],
          beforeNote: "Hand-cleaning caches before shipping risks leaking private directories or accidentally overwriting a previous deliverable.",
          afterTag: "LIBRARY OF AI · SAFE EXCLUSIONS + OVERWRITE GUARD",
          afterMetric: "18.4 MB Spotless · Read-Only",
          afterPct: "14%",
          afterItems: [
            ["Mandatory Strip", "Auto-skips auth, browser & links"],
            ["Custom Excludes", "One click skips deps, dist & logs"],
            ["Fresh Target Only", "Never overwrites existing folders"],
          ],
          afterNote: "Read-only export enforces safe exclusions automatically so every deliverable lands spotless without touching your workspace.",
          pill: "Zero leaks · Never overwrites",
        },
        cleanup: {
          beforeTag: "BEFORE · RISKY MANUAL DELETES",
          beforeMetric: "Irreversible · Dirty Edits Lost",
          beforePct: "92%",
          beforeItems: [
            ["Lost dirty edits", "Missed git status before rm -rf"],
            ["Killed live thread", "Deleted folder mid-AI edit"],
            ["Lost project notes", "Lessons vanished with the copy"],
          ],
          beforeNote: "Reclaiming disk by hand risks wiping uncommitted code and hard-won notes in one irreversible mistake.",
          afterTag: "LIBRARY OF AI · HARD AUDIT + PERMANENT ASSETS",
          afterMetric: "Dirty Hard-Block · 0 Loss",
          afterPct: "12%",
          afterItems: [
            ["Dirty Edit Block", "Stops cleanup on any dirty file"],
            ["Session Lock Guard", "Blocks while sessions are active"],
            ["Core Assets Kept", "Original repos & 3-tier KB stay"],
          ],
          afterNote: "Only clean temporary copies with zero active sessions can be reclaimed; original repos and Markdown notes stay forever.",
          pill: "Hard dirty-edit block · Zero loss",
        },
      },
      workbench: {
        modes: {
          worktree: {
            listTitle: "Select repositories and copy-on-write strategy for the new worktree",
            targetLabel: "Quick Launch",
            bridgeReady: "Create & Ready",
            bridgeBusy: "Cloning via CoW",
            rightModeTag: "Mode: Spawn Parallel Worktree",
            btnIdle: "Create Zero-Copy Worktree →",
            btnPending: "Create Worktree with New Options →",
            repos: [
              { id: "core", name: "core-service", desc: "Original folder stays untouched · Branch feat/api-v2", badge: "Git Repo", kindClass: "mock-kind--skill" },
              { id: "web", name: "web-studio", desc: "Original folder stays untouched · Branch feat/api-v2", badge: "Git Repo", kindClass: "mock-kind--skill" },
              { id: "cow", name: "Zero-Copy Big Data (CoW deps & assets)", desc: "APFS clonefile / Linux reflink · Reuses 4.8 GB of deps & assets", badge: "Auto CoW", kindClass: "mock-kind--mcp" },
            ],
            launchers: [
              { id: "codex-desktop", label: "Codex Desktop (Default)" },
              { id: "claude-cli", label: "Claude Code CLI (Default)" },
            ],
          },
          export: {
            listTitle: "Toggle custom exclusion rules for this deliverable export",
            targetLabel: "Always On",
            bridgeReady: "Run Export",
            bridgeBusy: "Filtering Files",
            rightModeTag: "Mode: Safe Deliverable Export",
            btnIdle: "Run Safe Export →",
            btnPending: "Run Export with Updated Rules →",
            exclusions: [
              { id: "node_modules", name: "Exclude third-party dependencies", desc: "Skip reinstallable package folder · Saves ~2.1 GB", badge: "Custom Rule", kindClass: "mock-kind--mcp" },
              { id: "dist", name: "Exclude local build outputs", desc: "Skip rebuildable local bundles · Saves ~420 MB", badge: "Custom Rule", kindClass: "mock-kind--mcp" },
              { id: "logs", name: "Exclude local debug logs", desc: "Skip local trace and runtime log files", badge: "Custom Rule", kindClass: "mock-kind--mcp" },
            ],
            builtinNote: "Login dirs · Browser caches · External symlinks (always excluded)",
          },
          cleanup: {
            listTitle: "Toggle workspace state to test the pre-cleanup safety check",
            targetLabel: "Always Kept",
            bridgeReady: "Audit & Clean",
            bridgeBusy: "Auditing Git",
            rightModeTag: "Mode: Pre-Cleanup Safety Check",
            btnIdle: "Run Workspace Cleanup →",
            btnPending: "Run Audit & Cleanup Now →",
            states: [
              { id: "dirty", name: "Simulate uncommitted changes", desc: "feat/api-v2 has 2 modified uncommitted files and 1 untracked doc", badge: "Hard Block", kindClass: "mock-kind--warn" },
              { id: "clean", name: "All changes committed & clean", desc: "Every branch is clean with zero active sessions running", badge: "Safe to Clean", kindClass: "mock-kind--skill" },
            ],
            keepNote: "Original Git repos + Shared docs + 3-Layer Markdown KB",
          },
        },
        leftStatus: {
          worktree: (repoCount, cow, launcherName) =>
            repoCount === 0
              ? "Select at least 1 repository (original Git folders always stay untouched)"
              : `${repoCount} repos · ${cow ? "OS Copy-on-Write" : "Standard copy"} · Launch ${launcherName}`,
          export: (exCount) => `Built-in exclusions enforced + ${exCount} custom exclusion rules active`,
          cleanup: (isDirty) =>
            isDirty ? "Simulated state: Uncommitted edits present (will hard-block)" : "Simulated state: Clean & zero running sessions",
        },
        pendingText: (modeLabel) => `Options changed in “${modeLabel}” — click Execute to refresh the live status below.`,
        right: {
          worktreeEmpty: {
            title: "No Git repository selected",
            sub: "Check at least one registered repository to create a parallel worktree",
            pill: "Select a Repo",
            alert: "No repository checked: enable core-service or web-studio in the console, then click Create Zero-Copy Worktree. Original repositories remain untouched.",
            g1Head: "Parallel Worktree Copies",
            g1Count: "0 copies",
            g1Empty: "No repository selected for worktree creation",
            g2Head: "Original Repo Protection",
            g2Count: "Untouched",
            kv: [
              ["core-service original folder", "Untouched in place"],
              ["web-studio original folder", "Untouched in place"],
            ],
            foot: "Original Git repositories stay untouched — no disk writes performed",
          },
          worktreeOk: (repos, launcherId, cow) => {
            const isDesktop = launcherId === "codex-desktop";
            const launcherLabel = isDesktop ? "Codex Desktop (Default Identity)" : "Claude Code Terminal (Default Identity)";
            return {
              title: "Parallel worktrees ready for one-click launch",
              sub: `Isolated copies created for ${repos.length} repos — launch ${launcherLabel} straight inside without copying paths`,
              pill: cow ? "CoW ≈ 0 MB" : "+4.8 GB Extra",
              ok: cow
                ? `OS Copy-on-Write active (APFS clonefile / Linux reflink): 4.8 GB of deps reused in a split second (~0 MB extra disk). Ready to launch “${launcherLabel}” in this worktree while native repos and chat history paths stay untouched.`
                : `Standard copy used (+4.8 GB extra disk; Auto CoW recommended). Ready to launch “${launcherLabel}” directly inside this worktree.`,
              g1Head: "Active Parallel Worktrees (feat/api-v2)",
              g1Count: `${repos.length} isolated`,
              g1Rows: repos.map((r) => ({
                name: `${r} · feat/api-v2`,
                state: isDesktop ? "Open Codex Desktop here" : "Launch Claude CLI here",
              })),
              g2Head: "Disk Savings & Launch Status",
              g2Count: cow ? "~0 MB extra" : "+4.8 GB extra",
              kv: [
                ["Original Git repo folders", "Untouched in place (zero move)"],
                ["Extra disk for 4.8 GB deps", cow ? "≈ 0 MB (instant CoW clone)" : "+4.8 GB (CoW disabled)"],
                ["One-click launch target", `${launcherLabel} (opens in worktree cwd)`],
                ["Native AI chat history paths", "Untouched · Zero intrusion"],
              ],
              foot: "Original repos untouched — open your worktree with one click instead of copying paths",
            };
          },
          exportOk: (checkedSet) => {
            const hasNm = checkedSet.has("node_modules");
            const hasDist = checkedSet.has("dist");
            const hasLogs = checkedSet.has("logs");
            const sizeMb = 18.4 + (hasNm ? 0 : 2100) + (hasDist ? 0 : 420) + (hasLogs ? 0 : 12.6);
            const sizeLabel = sizeMb >= 1000 ? `${(sizeMb / 1024).toFixed(2)} GB` : `${sizeMb.toFixed(1)} MB`;
            const customRows = [
              { label: "Third-party dependencies", excluded: hasNm },
              { label: "Local build outputs", excluded: hasDist },
              { label: "Local debug & trace logs", excluded: hasLogs },
            ];
            const excludedCount = 1 + (hasNm ? 1 : 0) + (hasDist ? 1 : 0) + (hasLogs ? 1 : 0);
            return {
              title: "Safe deliverable export complete",
              sub: "Written to a brand-new export folder — existing targets are never overwritten",
              pill: `Bundle ${sizeLabel}`,
              ok: "Built-in exclusions enforced automatically: login directories, isolated browser caches, and external symlinks were stripped cleanly. Export is read-only—original workspace and repos were untouched.",
              g1Head: "Export Exclusion Audit",
              g1Count: `${excludedCount} filtered`,
              g1Rows: [
                { name: "Login dirs / Browser caches / External symlinks", badge: "Always Excluded", ok: true },
                ...customRows.map((row) => ({
                  name: row.label,
                  badge: row.excluded ? "Skipped by Rule" : "Included in Bundle",
                  ok: row.excluded,
                })),
              ],
              g2Head: "Export Safeguards & Footprint",
              g2Count: "Overwrite Guard OK",
              kv: [
                ["Estimated deliverable size", sizeLabel],
                ["Existing folder overwrite check", "Fresh target only · Never overwrites"],
                ["Original workspace & repos", "Read-only export · Untouched"],
              ],
              foot: "Clean deliverable exported — zero manual cache scrubbing required",
            };
          },
          cleanupDirty: {
            title: "Workspace cleanup hard-blocked",
            sub: "Uncommitted edits detected — deletion aborted automatically to protect your work",
            pill: "Hard-Blocked",
            alert: "Cleanup blocked! 3 uncommitted local changes were found in this workspace copy. Library of AI never silently deletes unsaved work—commit, stash, or export first and retry.",
            g1Head: "Blocking Reason · Dirty Files Found",
            g1Count: "3 dirty files",
            g1Rows: [
              { name: "core-service · Order checkout module", badge: "Modified · Uncommitted" },
              { name: "web-studio · Pricing page view", badge: "Modified · Uncommitted" },
              { name: "Workspace note · API migration draft", badge: "Untracked New File" },
            ],
            g2Head: "Asset Preservation Status",
            g2Count: "0 files removed",
            kv: [
              ["Parallel worktree copy", "Intact · Zero files deleted"],
              ["Original Git repositories", "Protected in place · Untouched"],
              ["3-layer local Markdown KB", "Fully preserved"],
            ],
            foot: "Cleanup refuses to run whenever uncommitted changes or active sessions exist",
          },
          cleanupClean: {
            title: "Audit passed — temporary copy cleaned",
            sub: "Zero uncommitted edits and zero running sessions; temporary worktree reclaimed",
            pill: "Cleaned Safely",
            ok: "Pre-cleanup checks passed (0 dirty files, 0 active sessions). Reclaimed temporary worktree space while keeping every original Git repository, shared document, and Markdown note untouched.",
            g1Head: "Cleaned vs. Preserved Inventory",
            g1Count: "Core Assets Safe",
            g1Rows: [
              { name: "Temporary worktree branch copy", state: "Safely reclaimed" },
              { name: "Original Git repos (core-service / web-studio)", state: "Intact in place" },
              { name: "Shared docs & 3-layer Markdown KB", state: "Permanently kept" },
            ],
            g2Head: "Pre-Cleanup Audit Record",
            g2Count: "All Checks Passed",
            kv: [
              ["Uncommitted changes audit", "0 dirty files · Passed"],
              ["Active session lock audit", "0 running sessions · Passed"],
              ["Impact on original repos & KB", "Zero impact · Preserved"],
            ],
            foot: "Only temporary copies are reclaimed — original repos and knowledge stay forever",
          },
        },
      },
      companion: {
        solo: {
          title: "Standalone Library of AI: isolated folders + one-click default identity launch",
          desc: "Without any other plugin, every worktree is physically isolated with zero wasted gigabytes—click Launch on any worktree to open a terminal or desktop app (e.g., multiple Codex desktop threads pointed at separate worktrees) right inside that directory.",
          points: [
            {
              accent: false,
              title: "Covers everyday parallel branches solo",
              body: "Running multiple Codex desktop threads on one account—or putting Claude Code and Codex on separate branches—works completely solo without ever touching native chat history locations.",
            },
            {
              accent: true,
              title: "When do you hit the second wall?",
              body: "When you want the same AI (e.g., two Claude Code CLIs) running concurrently on separate subscription accounts or distinct prompts—or want a custom-tuned Yiting identity—one default slot isn't enough.",
            },
          ],
          lanesTitle: "Worktree Launch Choices (Standalone)",
          lanesHint: "Default identity per local Harness",
          lanes: [
            {
              upgraded: false,
              title: "worktree #1 · core-service (feat/api-v2)",
              pill: "Default Identity Launch",
              meta: "One-click open Codex Desktop (Default) or Claude Code Terminal (Default) directly in copy #1.",
            },
            {
              upgraded: false,
              title: "worktree #2 · web-studio (fix/checkout-race)",
              pill: "Default Identity Launch",
              meta: "Same client shares one default login & config; pair Path of AI whenever you need separate accounts or prompts per branch.",
            },
          ],
          ctaText: "Need separate accounts per AI? Explore “Path of AI” →",
        },
        path: {
          title: "With “Path of AI”: isolated folders × isolated accounts + custom Yiting",
          desc: "Add Path of AI on demand and the Library of AI launch picker expands every multi-open identity you configured—launch “Coding (Work)” into worktree #1 and “Review (Secondary)” into worktree #2 so neither code nor logins ever clash.",
          points: [
            {
              accent: false,
              title: "Benefit 01 · Double isolation in one click",
              body: "Split one Claude Code into separate work and review accounts, launching each isolated CLI terminal straight into its dedicated worktree with zero session kick-outs or config clashes.",
            },
            {
              accent: false,
              title: "Benefit 02 · Assign a custom-tuned Yiting identity",
              body: "Instead of only using a default engine, bind a dedicated Yiting identity with your preferred model, reasoning effort, and chronicle style directly to the workspace.",
            },
          ],
          lanesTitle: "Worktree Launch Choices (With Path of AI)",
          lanesHint: "Defaults + all custom multi-open identities",
          lanes: [
            {
              upgraded: true,
              title: "worktree #1 · core-service (feat/api-v2)",
              pill: "Claude · Coding (Work Sub)",
              meta: "Launches isolated terminal for Coding identity in copy #1: work subscription + high-reasoning coding prompt + CoW deps.",
            },
            {
              upgraded: true,
              title: "worktree #2 · web-studio (fix/checkout-race)",
              pill: "Claude · Review (Alt Sub)",
              meta: "Launches isolated terminal for Review identity in copy #2: separate account & audit prompt running concurrently with zero clashes.",
            },
          ],
          ctaText: "Explore “Path of AI” →",
        },
      },
      kbLayers: {
        workspace: {
          hint: "Scope: Current Multi-Repo Workspace · 3 local .md files",
          foot: "Stored as open local Markdown in the workspace — edit anytime with any editor",
          entries: [
            { name: "Autumn Release Dual-Repo Cutover Plan", scope: "Workspace", meta: "Handwritten · Open .md" },
            { name: "Checkout API Contract & Field Alignment", scope: "Workspace", meta: "Approved Draft · Open .md" },
            { name: "Load Test Bottleneck Investigation", scope: "Workspace", meta: "Approved Draft · Open .md" },
          ],
        },
        repo: {
          hint: "Scope: Individual Git Repository · 3 local .md files",
          foot: "Travels with each registered repository — architectural rules stay handy in future workspaces",
          entries: [
            { name: "core-service · Order State Machine Boundaries", scope: "Repo Docs", meta: "Handwritten · Reusable" },
            { name: "core-service · Payment Callback Idempotency", scope: "Repo Docs", meta: "Approved Draft · Reusable" },
            { name: "web-studio · Form Validation & Copy Rules", scope: "Repo Docs", meta: "Handwritten · Reusable" },
          ],
        },
        global: {
          hint: "Scope: Cross-Project Personal Library · 3 local .md files",
          foot: "Your long-term engineering handbook — open plain Markdown, zero vendor lock-in",
          entries: [
            { name: "Pre-Release Multi-Repo Launch Checklist", scope: "Global KB", meta: "Handwritten · Cross-project" },
            { name: "Zero-Downtime DB Migration & Rollback Playbook", scope: "Global KB", meta: "Approved Draft · Cross-project" },
            { name: "Copy-on-Write Workspace & Export Conventions", scope: "Global KB", meta: "Handwritten · Cross-project" },
          ],
        },
      },
      historian: {
        steps: [
          { step: "01 · Read Sources", desc: "Read-only pass across numbered workspace docs and milestone notes—zero edits to source files", state: "Read-Only" },
          { step: "02 · Draft Chronicle", desc: "Distills context, key decisions, pitfalls dodged, and next steps into a clean Markdown draft", state: "Draft Ready" },
          { step: "03 · Human Approval", desc: "Edit freely, choose the destination knowledge layer, and click Save before anything writes to disk", state: "You Decide" },
        ],
        draftPending: "Pending draft: 2026-Q4 Checkout Refactor Recap (Target: Workspace Notes)",
        draftSaved: "Saved to disk: 2026-Q4 Checkout Refactor Recap written to Workspace Notes ✓",
        btnApprove: "Simulate Review & Save",
        btnApproved: "Saved to Local Markdown ✓",
        diffSolo: [
          "<strong>Input sources:</strong> Read-only scan of the <strong>numbered docs and milestone notes</strong> saved inside your standalone workspace (no multi-AI group chat stream).",
          "<strong>How it runs:</strong> Triggered manually at phase wrap-up—review, edit, and approve the Markdown draft before saving.",
          "<strong>Output:</strong> Saves into the exact same 3-layer open local Markdown knowledge base (Workspace / Repo / Global) ready solo today.",
        ],
        diffMain: [
          "<strong>Input sources:</strong> Workspaces bind to multi-AI project groups so the Yiting reads <strong>live group-chat discussions + numbered docs + progress updates</strong> automatically.",
          "<strong>How it runs:</strong> Supports both <strong>scheduled periodic distillation</strong> and <strong>on-close wrap-up reminders</strong>—no manual doc prep required.",
          "<strong>Reuse loop:</strong> Every trade-off and pitfall discussed by your AI team lands in the same 3-layer KB for the next project group.",
        ],
      },
    },
  };

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  let activePlateTab = "disk";
  let platePaused = false;
  let plateTimer = null;

  let draftMode = "worktree";
  let draftRepos = new Set(["core", "web"]);
  let draftCow = true;
  let draftLauncher = "codex-desktop";
  let draftExclusions = new Set(["node_modules", "dist", "logs"]);
  let draftCleanupState = "dirty";

  let applied = {
    mode: "worktree",
    repos: new Set(["core", "web"]),
    cow: true,
    launcher: "codex-desktop",
    exclusions: new Set(["node_modules", "dist", "logs"]),
    cleanupState: "dirty",
  };

  let companionMode = "solo";
  let activeKbLayer = "workspace";
  let historianApproved = false;

  let pulseTimer = null;
  let launchFlashTimer = null;
  let launchLandTimer = null;

  function langData() {
    return DATA[getCurrentLang() === "en" ? "en" : "zh"];
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function setsEqual(a, b) {
    if (a.size !== b.size) return false;
    for (const v of a) if (!b.has(v)) return false;
    return true;
  }

  function isPendingExecute() {
    if (draftMode !== applied.mode) return true;
    if (draftMode === "worktree") {
      return !setsEqual(draftRepos, applied.repos) || draftCow !== applied.cow || draftLauncher !== applied.launcher;
    }
    if (draftMode === "export") {
      return !setsEqual(draftExclusions, applied.exclusions);
    }
    return draftCleanupState !== applied.cleanupState;
  }

  /* ------------------------------------------------------------------------
     1. Cover Bespoke Disk & Order Contrast Plate
     ------------------------------------------------------------------------ */
  function renderCoverPlate(animate = false) {
    const tabData = langData().plateTabs[activePlateTab];
    if (!tabData) return;

    document.querySelectorAll("[data-plate-tab]").forEach((btn) => {
      const active = btn.dataset.plateTab === activePlateTab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const stage = document.getElementById("ws-compare-stage");
    if (stage) {
      stage.innerHTML = `
        <div class="ws-side ws-side--before">
          <div class="ws-side-top">
            <span class="ws-side-tag">${tabData.beforeTag}</span>
            <span class="ws-side-metric">${tabData.beforeMetric}</span>
          </div>
          <div class="ws-meter-track" aria-hidden="true">
            <div class="ws-meter-fill" style="width: ${tabData.beforePct};"></div>
          </div>
          <ul class="ws-folder-list">
            ${tabData.beforeItems
              .map(([k, v]) => `<li class="ws-folder-item"><strong>${k}</strong><span>${v}</span></li>`)
              .join("")}
          </ul>
          <p class="ws-side-note">${tabData.beforeNote}</p>
        </div>

        <div class="ws-side ws-side--after">
          <div class="ws-side-top">
            <span class="ws-side-tag">${tabData.afterTag}</span>
            <span class="ws-side-metric">${tabData.afterMetric}</span>
          </div>
          <div class="ws-meter-track" aria-hidden="true">
            <div class="ws-meter-fill" style="width: ${tabData.afterPct};"></div>
          </div>
          <ul class="ws-folder-list">
            ${tabData.afterItems
              .map(([k, v]) => `<li class="ws-folder-item"><strong>${k}</strong><span>${v}</span></li>`)
              .join("")}
          </ul>
          <p class="ws-side-note">${tabData.afterNote}</p>
        </div>
      `;
      if (animate) HikooMotion.blurSwap(stage);
    }

    const pill = document.getElementById("ws-plate-pill");
    if (pill) pill.textContent = tabData.pill;
  }

  function startPlateCycle() {
    window.clearInterval(plateTimer);
    if (prefersReducedMotion()) return;
    const keys = ["disk", "export", "cleanup"];
    plateTimer = window.setInterval(() => {
      if (platePaused) return;
      const idx = keys.indexOf(activePlateTab);
      activePlateTab = keys[(idx + 1) % keys.length];
      renderCoverPlate(true);
    }, 5200);
  }

  /* ------------------------------------------------------------------------
     2. Chapter I: Dual-Window Workspace Protection Workbench
     ------------------------------------------------------------------------ */
  function pulseBridge() {
    const bridge = document.getElementById("sync-bridge");
    const label = document.getElementById("sync-bridge-label");
    const modeSpec = langData().workbench.modes[draftMode];
    if (!bridge) return;
    bridge.classList.remove("is-pulsing");
    void bridge.offsetWidth;
    bridge.classList.add("is-pulsing");
    if (label && modeSpec) label.textContent = modeSpec.bridgeBusy;
    window.clearTimeout(pulseTimer);
    pulseTimer = window.setTimeout(() => {
      bridge.classList.remove("is-pulsing");
      const curSpec = langData().workbench.modes[draftMode];
      if (label && curSpec) label.textContent = curSpec.bridgeReady;
    }, 780);
  }

  function renderMockLeft(animateSwap = false) {
    const d = langData();
    const lang = getCurrentLang() || "zh";
    const wb = d.workbench;
    const modeSpec = wb.modes[draftMode];
    const pending = isPendingExecute();

    document.querySelectorAll("[data-wb-mode]").forEach((btn) => {
      const active = btn.dataset.wbMode === draftMode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const listTitle = document.getElementById("mock-list-title");
    if (listTitle) listTitle.textContent = modeSpec.listTitle;

    const resetBtn = document.getElementById("mock-reset-btn");
    if (resetBtn) {
      if (draftMode === "worktree") {
        resetBtn.hidden = draftRepos.size === 2 && draftCow && draftLauncher === "codex-desktop";
      } else if (draftMode === "export") {
        resetBtn.hidden = draftExclusions.size === 3;
      } else {
        resetBtn.hidden = true;
      }
    }

    const toggleList = document.getElementById("mock-toggle-list");
    if (toggleList) {
      if (draftMode === "worktree") {
        toggleList.innerHTML = modeSpec.repos
          .map((item) => {
            const isChecked = item.id === "cow" ? draftCow : draftRepos.has(item.id);
            return `<li>
              <button type="button" class="mock-toggle-row ${isChecked ? "is-checked" : ""}" role="switch" aria-checked="${isChecked}" data-toggle-id="${item.id}">
                <span class="mock-checkbox" aria-hidden="true"></span>
                <span class="mock-item-main">
                  <strong>${item.name}</strong>
                  <span>${item.desc}</span>
                </span>
                <span class="mock-kind ${item.kindClass}">${item.badge}</span>
              </button>
            </li>`;
          })
          .join("");
      } else if (draftMode === "export") {
        toggleList.innerHTML = modeSpec.exclusions
          .map((item) => {
            const isChecked = draftExclusions.has(item.id);
            return `<li>
              <button type="button" class="mock-toggle-row ${isChecked ? "is-checked" : ""}" role="switch" aria-checked="${isChecked}" data-toggle-id="${item.id}">
                <span class="mock-checkbox" aria-hidden="true"></span>
                <span class="mock-item-main">
                  <strong>${item.name}</strong>
                  <span>${item.desc}</span>
                </span>
                <span class="mock-kind ${item.kindClass}">${item.badge}</span>
              </button>
            </li>`;
          })
          .join("");
      } else {
        toggleList.innerHTML = modeSpec.states
          .map((item) => {
            const isChecked = draftCleanupState === item.id;
            return `<li>
              <button type="button" class="mock-toggle-row ${isChecked ? "is-checked" : ""}" role="radio" aria-checked="${isChecked}" data-cleanup-choice="${item.id}">
                <span class="mock-checkbox" aria-hidden="true"></span>
                <span class="mock-item-main">
                  <strong>${item.name}</strong>
                  <span>${item.desc}</span>
                </span>
                <span class="mock-kind ${item.kindClass}">${item.badge}</span>
              </button>
            </li>`;
          })
          .join("");
      }
      if (animateSwap) HikooMotion.blurSwap(toggleList);
    }

    const targetLabel = document.getElementById("mock-target-label");
    const targetTabs = document.getElementById("mock-target-tabs");
    if (targetLabel) targetLabel.textContent = modeSpec.targetLabel;
    if (targetTabs) {
      if (draftMode === "worktree") {
        if (targetTabs.dataset.mode === "worktree" && targetTabs.dataset.lang === lang && targetTabs.querySelector("[data-launcher-opt]")) {
          targetTabs.querySelectorAll("[data-launcher-opt]").forEach((btn) => {
            const active = btn.dataset.launcherOpt === draftLauncher;
            btn.classList.toggle("is-active", active);
            btn.setAttribute("aria-selected", String(active));
          });
        } else {
          targetTabs.dataset.mode = "worktree";
          targetTabs.dataset.lang = lang;
          targetTabs.innerHTML = modeSpec.launchers
            .map((l) => {
              const active = l.id === draftLauncher;
              return `<button type="button" class="mock-target-btn ${active ? "is-active" : ""}" role="tab" aria-selected="${active}" data-launcher-opt="${l.id}">${l.label}</button>`;
            })
            .join("");
        }
      } else if (draftMode === "export") {
        targetTabs.dataset.mode = "export";
        targetTabs.dataset.lang = lang;
        targetTabs.innerHTML = `<span class="mock-target-btn">${modeSpec.builtinNote}</span>`;
      } else {
        targetTabs.dataset.mode = "cleanup";
        targetTabs.dataset.lang = lang;
        targetTabs.innerHTML = `<span class="mock-target-btn">${modeSpec.keepNote}</span>`;
      }
    }

    const status = document.getElementById("mock-hand-status");
    if (status) {
      if (draftMode === "worktree") {
        const curL = modeSpec.launchers.find((l) => l.id === draftLauncher)?.label || draftLauncher;
        status.textContent = wb.leftStatus.worktree(draftRepos.size, draftCow, curL);
      } else if (draftMode === "export") {
        status.textContent = wb.leftStatus.export(draftExclusions.size);
      } else {
        status.textContent = wb.leftStatus.cleanup(draftCleanupState === "dirty");
      }
    }

    const launchBtn = document.getElementById("mock-launch-btn");
    if (launchBtn) {
      launchBtn.classList.toggle("is-pending", pending);
      launchBtn.textContent = pending ? modeSpec.btnPending : modeSpec.btnIdle;
    }

    const bridgeLabel = document.getElementById("sync-bridge-label");
    if (bridgeLabel && !document.getElementById("sync-bridge")?.classList.contains("is-pulsing")) {
      bridgeLabel.textContent = modeSpec.bridgeReady;
    }

    const pendingBanner = document.getElementById("mock-pending-banner");
    const pendingText = document.getElementById("mock-pending-text");
    if (pendingBanner) pendingBanner.hidden = !pending;
    if (pendingText && pending) {
      const modeName = t(`ch1.modes.${draftMode}`) || draftMode;
      pendingText.textContent = wb.pendingText(modeName);
    }

    HikooMotion.syncSlider(document.querySelector(".mock-scene-bar"));
    HikooMotion.syncSlider(targetTabs);
  }

  function applyStatusPillTone(isWarn) {
    const pill = document.getElementById("mock-status-pill");
    const dot = document.getElementById("mock-status-dot");
    const footDot = document.getElementById("mock-foot-dot");
    if (dot) dot.classList.toggle("live-dot--warn", isWarn);
    if (footDot) footDot.classList.toggle("live-dot--warn", isWarn);
    if (!pill) return;
    if (isWarn) {
      pill.style.color = "var(--seal)";
      pill.style.borderColor = "rgba(164, 52, 38, 0.36)";
      pill.style.backgroundColor = "var(--seal-soft)";
    } else {
      pill.style.color = "";
      pill.style.borderColor = "";
      pill.style.backgroundColor = "";
    }
  }

  function renderMockRight(fromLaunch = false) {
    const d = langData();
    const wb = d.workbench;
    const win = document.getElementById("mock-client-window");
    if (win && fromLaunch) {
      win.classList.remove("is-just-launched");
      void win.offsetWidth;
      win.classList.add("is-just-launched");
      window.clearTimeout(launchFlashTimer);
      launchFlashTimer = window.setTimeout(() => win.classList.remove("is-just-launched"), 680);
    }

    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    const bannerBox = document.getElementById("mock-banner-box");
    const g1List = document.getElementById("mock-group1-list");
    const g2Kv = document.getElementById("mock-group2-kv");

    set("mock-right-mode-tag", wb.modes[applied.mode].rightModeTag);

    if (applied.mode === "worktree") {
      const selectedRepoNames = [];
      if (applied.repos.has("core")) selectedRepoNames.push("core-service");
      if (applied.repos.has("web")) selectedRepoNames.push("web-studio");

      if (selectedRepoNames.length === 0) {
        const view = wb.right.worktreeEmpty;
        if (win) win.dataset.clientStyle = "claude";
        applyStatusPillTone(true);
        set("mock-client-title", view.title);
        set("mock-client-sub", view.sub);
        set("mock-client-total", view.pill);
        if (bannerBox) bannerBox.innerHTML = `<div class="mock-alert-box">${view.alert}</div>`;
        set("mock-group1-heading", view.g1Head);
        set("mock-group1-count", view.g1Count);
        if (g1List) g1List.innerHTML = `<li class="is-empty">${view.g1Empty}</li>`;
        set("mock-group2-heading", view.g2Head);
        set("mock-group2-count", view.g2Count);
        if (g2Kv) {
          g2Kv.innerHTML = view.kv
            .map(([k, v]) => `<li><span class="mock-kv-key">${k}</span><span class="mock-kv-val">${v}</span></li>`)
            .join("");
        }
        set("mock-client-foot", view.foot);
      } else {
        const view = wb.right.worktreeOk(selectedRepoNames, applied.launcher, applied.cow);
        if (win) win.dataset.clientStyle = applied.launcher === "codex-desktop" ? "codex" : "claude";
        applyStatusPillTone(false);
        set("mock-client-title", view.title);
        set("mock-client-sub", view.sub);
        set("mock-client-total", view.pill);
        if (bannerBox) {
          bannerBox.innerHTML = `<div class="${applied.cow ? "mock-ok-box" : "mock-alert-box"}">${view.ok}</div>`;
        }
        set("mock-group1-heading", view.g1Head);
        set("mock-group1-count", view.g1Count);
        if (g1List) {
          g1List.innerHTML = view.g1Rows
            .map(
              (row) => `<li>
                <span class="mock-cap-name">${row.name}</span>
                <span class="mock-cap-state">${row.state}</span>
              </li>`
            )
            .join("");
        }
        set("mock-group2-heading", view.g2Head);
        set("mock-group2-count", view.g2Count);
        if (g2Kv) {
          g2Kv.innerHTML = view.kv
            .map(([k, v]) => `<li><span class="mock-kv-key">${k}</span><span class="mock-kv-val">${v}</span></li>`)
            .join("");
        }
        set("mock-client-foot", view.foot);
      }
    } else if (applied.mode === "export") {
      const view = wb.right.exportOk(applied.exclusions);
      if (win) win.dataset.clientStyle = "opencode";
      applyStatusPillTone(false);
      set("mock-client-title", view.title);
      set("mock-client-sub", view.sub);
      set("mock-client-total", view.pill);
      if (bannerBox) bannerBox.innerHTML = `<div class="mock-ok-box">${view.ok}</div>`;
      set("mock-group1-heading", view.g1Head);
      set("mock-group1-count", view.g1Count);
      if (g1List) {
        g1List.innerHTML = view.g1Rows
          .map(
            (row) => `<li>
              <span class="mock-cap-name">${row.name}</span>
              <span class="mock-cap-state" style="${row.ok ? "" : "color: var(--seal);"}">${row.badge}</span>
            </li>`
          )
          .join("");
      }
      set("mock-group2-heading", view.g2Head);
      set("mock-group2-count", view.g2Count);
      if (g2Kv) {
        g2Kv.innerHTML = view.kv
          .map(([k, v]) => `<li><span class="mock-kv-key">${k}</span><span class="mock-kv-val">${v}</span></li>`)
          .join("");
      }
      set("mock-client-foot", view.foot);
    } else {
      const isDirty = applied.cleanupState === "dirty";
      const view = isDirty ? wb.right.cleanupDirty : wb.right.cleanupClean;
      if (win) win.dataset.clientStyle = isDirty ? "claude" : "codex";
      applyStatusPillTone(isDirty);
      set("mock-client-title", view.title);
      set("mock-client-sub", view.sub);
      set("mock-client-total", view.pill);
      if (bannerBox) {
        bannerBox.innerHTML = isDirty
          ? `<div class="mock-alert-box">${view.alert}</div>`
          : `<div class="mock-ok-box">${view.ok}</div>`;
      }
      set("mock-group1-heading", view.g1Head);
      set("mock-group1-count", view.g1Count);
      if (g1List) {
        g1List.innerHTML = view.g1Rows
          .map(
            (row) => `<li>
              <span class="mock-cap-name">${row.name}</span>
              <span class="mock-cap-state" style="${isDirty ? "color: var(--seal);" : ""}">${row.badge || row.state}</span>
            </li>`
          )
          .join("");
      }
      set("mock-group2-heading", view.g2Head);
      set("mock-group2-count", view.g2Count);
      if (g2Kv) {
        g2Kv.innerHTML = view.kv
          .map(([k, v]) => `<li><span class="mock-kv-key">${k}</span><span class="mock-kv-val">${v}</span></li>`)
          .join("");
      }
      set("mock-client-foot", view.foot);
    }

    if (fromLaunch) {
      HikooMotion.blurSwap(document.querySelector(".mock-client-header"));
      HikooMotion.blurSwap(document.querySelector(".mock-client-body"));
    }
  }

  function executeWorkbench() {
    const checkedRows = Array.from(document.querySelectorAll("#mock-toggle-list .mock-toggle-row.is-checked"));
    checkedRows.forEach((row, idx) => {
      window.setTimeout(() => {
        row.classList.remove("is-sending");
        void row.offsetWidth;
        row.classList.add("is-sending");
      }, idx * 55);
    });

    pulseBridge();

    const labels = checkedRows
      .map((row) => row.querySelector("strong")?.textContent?.trim())
      .filter(Boolean)
      .slice(0, 3);
    HikooMotion.launchFlyingChips(
      checkedRows.length ? checkedRows : [document.getElementById("mock-launch-btn")].filter(Boolean),
      document.getElementById("mock-client-window"),
      labels.length ? labels : ["feat/api-v2"]
    );

    applied = {
      mode: draftMode,
      repos: new Set(draftRepos),
      cow: draftCow,
      launcher: draftLauncher,
      exclusions: new Set(draftExclusions),
      cleanupState: draftCleanupState,
    };

    window.clearTimeout(launchLandTimer);
    launchLandTimer = window.setTimeout(() => {
      renderMockLeft(false);
      renderMockRight(true);
    }, 280);
  }

  /* ------------------------------------------------------------------------
     3. Chapter II: Solo Default Launch vs Paired with Path of AI
     ------------------------------------------------------------------------ */
  function renderCompanion(animate = false) {
    const spec = langData().companion[companionMode];
    if (!spec) return;

    document.querySelectorAll("[data-companion-mode]").forEach((btn) => {
      const active = btn.dataset.companionMode === companionMode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const grid = document.getElementById("companion-grid");
    if (grid) {
      grid.innerHTML = `
        <div class="companion-col companion-col--left">
          <h3>${spec.title}</h3>
          <p>${spec.desc}</p>
          <ul class="companion-points">
            ${spec.points
              .map(
                (pt) => `<li class="${pt.accent ? "is-accent" : ""}">
                  <strong>${pt.title}</strong>
                  <span>${pt.body}</span>
                </li>`
              )
              .join("")}
          </ul>
        </div>
        <div class="companion-col">
          <div class="mock-list-head" style="margin: 0;">
            <span class="folio-label">${spec.lanesTitle}</span>
            <span class="specimen-hint">${spec.lanesHint}</span>
          </div>
          <ul class="launch-lanes">
            ${spec.lanes
              .map(
                (lane) => `<li class="launch-lane ${lane.upgraded ? "is-upgraded" : ""}">
                  <div class="launch-lane-top">
                    <strong>${lane.title}</strong>
                    <span class="launch-lane-pill">${lane.pill}</span>
                  </div>
                  <div class="launch-lane-meta">${lane.meta}</div>
                </li>`
              )
              .join("")}
          </ul>
          <div class="companion-foot">
            <a class="rule-link" href="../path-of-ai/">${spec.ctaText}</a>
          </div>
        </div>
      `;
      if (animate) HikooMotion.blurSwap(grid);
    }
  }

  /* ------------------------------------------------------------------------
     4. Chapter III: Built-in 3-Layer Open Markdown KB & Yiting + Diff
     ------------------------------------------------------------------------ */
  function renderKb(animate = false) {
    const d = langData();
    const layer = d.kbLayers[activeKbLayer];
    if (!layer) return;

    document.querySelectorAll("[data-kb-layer]").forEach((btn) => {
      const active = btn.dataset.kbLayer === activeKbLayer;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const hintEl = document.getElementById("kb-layer-hint");
    if (hintEl) hintEl.textContent = layer.hint;
    const footEl = document.getElementById("kb-layer-foot");
    if (footEl) footEl.textContent = layer.foot;

    const list = document.getElementById("kb-ledger");
    if (list) {
      list.innerHTML = layer.entries
        .map(
          (item) => `<li>
            <strong>${item.name}</strong>
            <span class="habit-domain">${item.scope}</span>
            <span class="habit-mine">${item.meta}</span>
          </li>`
        )
        .join("");
      if (animate) HikooMotion.blurSwap(list);
    }

    HikooMotion.syncSlider(document.querySelector(".habit-filters"));
  }

  function renderYiting() {
    const h = langData().historian;
    const list = document.getElementById("historian-ledger");
    if (list) {
      list.innerHTML = h.steps
        .map(
          (row) => `<li>
            <span class="usage-name">${row.step}</span>
            <span class="usage-desc">${row.desc}</span>
            <span class="usage-hits">${row.state}</span>
          </li>`
        )
        .join("");
    }
    const status = document.getElementById("historian-draft-status");
    if (status) status.textContent = historianApproved ? h.draftSaved : h.draftPending;
    const btn = document.getElementById("btn-approve-draft");
    if (btn) {
      btn.textContent = historianApproved ? h.btnApproved : h.btnApprove;
      btn.classList.toggle("is-done", historianApproved);
      btn.setAttribute("aria-pressed", String(historianApproved));
    }

    const soloList = document.getElementById("historian-diff-solo");
    if (soloList) soloList.innerHTML = h.diffSolo.map((html) => `<li>${html}</li>`).join("");

    const mainList = document.getElementById("historian-diff-main");
    if (mainList) mainList.innerHTML = h.diffMain.map((html) => `<li>${html}</li>`).join("");
  }

  function renderAll() {
    renderCoverPlate(false);
    renderMockLeft(false);
    renderMockRight(false);
    renderCompanion(false);
    renderKb(false);
    renderYiting();
    window.requestAnimationFrame(() => HikooMotion.syncAllSliders());
  }

  /* ------------------------------------------------------------------------
     Event Bindings
     ------------------------------------------------------------------------ */
  function bindEvents() {
    document.querySelectorAll("[data-plate-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePlateTab = btn.dataset.plateTab;
        renderCoverPlate(true);
      });
    });

    const plate = document.getElementById("ws-compare-plate");
    if (plate) {
      plate.addEventListener("mouseenter", () => {
        platePaused = true;
      });
      plate.addEventListener("mouseleave", () => {
        platePaused = false;
      });
    }

    // Chapter I Workbench
    document.querySelectorAll("[data-wb-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        draftMode = btn.dataset.wbMode;
        renderMockLeft(true);
      });
    });

    document.getElementById("mock-toggle-list")?.addEventListener("click", (e) => {
      const toggleRow = e.target.closest("[data-toggle-id]");
      if (toggleRow) {
        const id = toggleRow.dataset.toggleId;
        if (draftMode === "worktree") {
          if (id === "cow") draftCow = !draftCow;
          else if (draftRepos.has(id)) draftRepos.delete(id);
          else draftRepos.add(id);
        } else if (draftMode === "export") {
          if (draftExclusions.has(id)) draftExclusions.delete(id);
          else draftExclusions.add(id);
        }
        renderMockLeft(false);
        return;
      }
      const cleanupRow = e.target.closest("[data-cleanup-choice]");
      if (cleanupRow) {
        draftCleanupState = cleanupRow.dataset.cleanupChoice;
        renderMockLeft(false);
      }
    });

    document.getElementById("mock-target-tabs")?.addEventListener("click", (e) => {
      const launcherBtn = e.target.closest("[data-launcher-opt]");
      if (!launcherBtn) return;
      draftLauncher = launcherBtn.dataset.launcherOpt;
      renderMockLeft(false);
    });

    document.getElementById("mock-reset-btn")?.addEventListener("click", () => {
      if (draftMode === "worktree") {
        draftRepos = new Set(["core", "web"]);
        draftCow = true;
        draftLauncher = "codex-desktop";
      } else if (draftMode === "export") {
        draftExclusions = new Set(["node_modules", "dist", "logs"]);
      }
      renderMockLeft(false);
    });

    document.getElementById("mock-launch-btn")?.addEventListener("click", executeWorkbench);
    document.getElementById("mock-pending-launch")?.addEventListener("click", executeWorkbench);

    // Chapter II Companion Mode Switch
    document.querySelectorAll("[data-companion-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        companionMode = btn.dataset.companionMode;
        renderCompanion(true);
      });
    });

    // Chapter III Knowledge Base & Yiting
    document.querySelectorAll("[data-kb-layer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeKbLayer = btn.dataset.kbLayer;
        renderKb(true);
      });
    });

    document.getElementById("btn-approve-draft")?.addEventListener("click", () => {
      historianApproved = !historianApproved;
      renderYiting();
      const btn = document.getElementById("btn-approve-draft");
      if (btn) {
        btn.classList.add("is-pop");
        window.setTimeout(() => btn.classList.remove("is-pop"), 380);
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
