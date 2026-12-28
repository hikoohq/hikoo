---
slug: 3
hidden: true
date: 2026-12-29
kind: article
category: social
reading_min: 7
title_zh: "不拉 10 人大群时，〈如 AI 所书〉平时怎么当主力工作台？"
title_en: "When You Don't Need a 10-AI Squad, How Does As AI Has Written Work as Your Daily Workbench?"
summary_zh: "写小活不想动不动拉十几个 AI 开大群？拆解《如 AI 所书》的五分区可排序三层侧栏如何用四档节奏接住日常开发：Herdr 风格最多 8 格自由分屏 CLI 组（混排、留格不塌、单格独立 Worktree、一次性 0600 外迁外部终端），以及带 5 态智能上下文同步与自动检查点的多身份接力工作台。"
summary_en: "Don't want to summon a dozen AIs just to tweak a tiny endpoint? Here is how As AI Has Written handles everyday coding across four gears from one reorderable five-section sidebar: Herdr-style 8-pane recursive CLI Groups (mixed AI + plain shells, zero-collapse persistence, per-pane Git worktrees, one-shot 0600 handoff to external terminals) and the Multi-Identity Relay Workbench with 5-state smart context sync and automatic handoff checkpoints."
---

前两篇发出去之后，后台有条留言我们 6 个人看了直点头：

> “10 人分工加三路盲审看着是真爽，但我平时八成时间就是在改小接口、修两行样式，或者一边跑 `pnpm dev` 一边拿俩 CLI 敲脚本。总不能每次改个按钮圆角，都拉一屋子 AI 开大会吧？”

说实话，我们自己写代码也绝不这么干。修一行正则去喊醒架构师、前后端外加两位裁判，那不叫高效，叫拿大炮打蚊子。

因为每天真拿 **《如 AI 所书》** 当主力工作台，我们从第一天就没打算把它做成“只有大群能用”的重工具。主界面左侧是一条 **「五分区可排序三层侧栏」**：顶部固定 **「置顶」**，底部固定 **「已归档」**，中段五大分区——**秘书、项目组、多身份工作台、CLI 组、外部派发**——随便你按习惯拖拽排序。

小活轻快，大活再升格。这篇就拆拆：不拉大群时，这条工作台怎么切成四档陪你敲完每一天。

## 一、一档起步：Herdr 风格 CLI 组，老终端玩家直接住进来 {#gear-one-cli-groups}

如果你本来就习惯“开几个分屏终端自己盯”，把左侧栏的 **「CLI 组」** 拖到最上面就行。内置开箱即用的 **「快速终端组」**，也能按仓库或任务新建命名组，不再把终端塞进角落抽屉。

这一块我们按 Herdr 风格抠了不少顺手细节：

- **最多 8 格递归二叉树分屏**：支持单格、左右、上下、四宫格起步，之后对任意一格按 `⌘/Ctrl + Alt + D` 向右拆、加 `Shift` 向下拆，上限 **8 格**。分割线支持 **15%–85%** 平滑拖曳，**双击回到 50/50**；按 `⌘/Ctrl + Alt + Enter` 一键全画幅放大当前格，其余终端继续后台稳跑。
- **Shell 与 AI 身份混排，且「留格不塌」**：左边两格跑 Claude Code 和 Codex 身份，右边两格放普通终端跑本地服务与单测监听。某格进程退出或手动停掉时，**原地稳稳留格绝不把相邻排版挤塌**，还会记住上次原生会话 ID——就地「重跑」或「续接上次会话」，真不需要再点「关掉这格」。
- **单格一键独立 Git Worktree + 按需 OS 写沙箱**：并排开两个 AI 终端最怕改同一个文件撞车。在单格配置里勾上 **「为这格单独建一个 Worktree」**，系统自动以 `hikoo/cli/<组ID>/<窗格ID>` 拉出隔离分支：若目录已在内置 **[友AI之馆（Library of AI）](/library-of-ai/)** 登记过，直接复用零拷贝（macOS APFS `clonefile` / Linux `reflink`，几 GB 依赖秒级就绪）；就算只是随手打开的普通 Git 目录，也会在 `~/.hikoo/cli-worktrees/` 自动开出独立副本。怕脚本手滑改出目录，再勾默认关闭的 **目录写限制**（macOS 走 Seatbelt、Linux 走 Bubblewrap `bwrap`）。
- **内嵌看累了？一键迁去外部终端**：自动探测本机已装终端（macOS 支持 **Terminal、iTerm2、Ghostty、Alacritty**；Linux 支持系统终端、GNOME、Konsole、Xfce、Ghostty、Alacritty；Windows 支持 **Windows Terminal 与 PowerShell**）。为防泄露，外迁时绝不把环境变量裸拼进命令行，而是在 `0700` 私有临时目录写一份 **`0600` 权限的一次性 `launch.json`**——外部终端拉起瞬间原子 `rename` 认领，读完立刻 `unlink` 销毁；等你关窗回到主应用，状态机还能把外部会话里新聊出的记录差值补回，无缝接回托管状态。

## 二、二档换棒：多身份接力工作台，不开群也能轮流接力 {#gear-two-identity-relay}

平时最多的是中等活儿：想先找脑子活的**猫猫**把交互方案聊透，再换写后端最稳的**大龙女**敲代码和单测——拉 9 人大群太重，自己跨窗口人肉复制几十屏记录又太蠢。

这时直接进 **「多身份工作台」（Relay）**。界面像清爽的 1 对 1 聊天框，底下随时换人执笔，不用你操心上下文怎么喂。后台写了一套 **5 态智能上下文同步**，每轮自动挑最省 Token 又不断片的策略：

| 同步状态 | 触发条件 | 底层做法 |
| --- | --- | --- |
| **`reuse`** | 还是同一位身份连续聊、中间没人插话 | 直接复用原生会话，零额外上下文开销 |
| **`delta`** | 换别人聊几轮后再切回，增量 **≤ 16 条事件、≤ 12,000 字符**，且上下文占用 **< 80%** | 保留原生会话，只补喂缺席期间的增量对话 |
| **`full`** | 新身份首次接手这条接力线程 | 用整理好的上下文（或检查点 + 增量）开新会话 |
| **`rebuild`** | 增量超限、上下文压力到 **80% 红线**，或刚改了临时模型/推理覆写 | 主动止损开干净新窗，绝不硬撑着把窗口塞爆 |
| **`fallback-full`** | 原生会话记录丢失、底层路由或模式变化导致续接失败 | 自动全量重建兜底，对话不断片 |

聊久了也不用手动总结：只要未摘要历史达到 **10,000 字符**，或同时满 **16 条事件且 4,000 字符**，后台自动触发 **交接检查点**（限时 15 秒，让前任停调工具，压出不超过 2,500 字的任务、决定与待办摘要）；也能随时敲 `/handoff 重点关注接口兼容` 主动切人并指定重点。

还有两个特别顺手的小设计：

- **席位级临时覆写**：碰上绕脑子的并发 Bug，想给当前线程里的某位身份临时调高**模型、推理强度（`reasoningEffort`）或上下文窗口**？就地覆写即可（系统按底层适配器能力逐项校验，不支持会明说），绝不污染它在「命途」里的全局默认配置。
- **旧会话一键导入接力**：在原生 Claude Code 或 Codex 聊到一半的问题，直接从只读档案馆 **[AI的回响（Echoes of AI）](/echoes-of-ai/)** 挑近 `1–50` 轮生成**发前可改字的交接单**，一键导入接力工作台换引擎接着干，原历史文件一字节不动。

## 三、四档按需换挡，大活就在同一条侧栏里丝滑升格 {#four-gears-seamless-scale}

四档节奏收在一条侧栏里，不再有“轻工具缺调度、重工具太啰嗦”的割裂：

| 档位 | 怎么用最顺手 | 典型场景 |
| --- | --- | --- |
| **一档 · CLI 组** | 终端混排 + 单格 Worktree | 盯服务日志、改小脚本、开多个 AI CLI 各改各分支 |
| **二档 · 多身份接力** | 1 对 1 换棒 + 自动检查点 | 中等需求自己把关，A 聊方案、B 写代码与单测 |
| **三档 · 私人秘书** | 1 对 1 统筹 + 审批把关 | 想法还模糊先唠清楚、管待办或手机远程传话 |
| **四档 · 多 AI 项目组** | 多席并行 + 三路盲审 + 双裁判 | 跨前后端大活，需要架构拆解与无人值守自愈 |

只用前两档时，把 **CLI 组** 和 **多身份工作台** 拖到侧栏最上头，视觉完全无负担；等小活滚成大活，所有身份、工具包和工作区都在同一套 `~/.hikoo` 目录里，原地新建项目组直接坐工位开工。同时我们立了一条硬边界：**多身份接力只允许绑定未归属项目组的独立工作区**，绝不让单聊线程和活跃研发群抢同一块代码目录。

## 四、老实交代三处平台边界 {#platform-boundaries}

1. **Windows 端 CLI 组走外部终端模式**：macOS 与 Linux 直接在主工作台内嵌分屏跑 PTY；Windows 目前自动提供清晰的外部终端模式（一键单格或整组拉起 Windows Terminal / PowerShell）。另外 Windows 上单格 Worktree 暂不支持 ReFS CoW，会自动透明降级为标准复制。
2. **外部终端外迁并非见一个拉一个**：macOS 会一并探测到 **Warp**，但因 Warp 目前不支持安全隔离启动参数，系统会诚实标为不可隔离启动；目前支持安全外迁的是 Terminal、iTerm2、Ghostty、Alacritty（欢迎社区一起攻克 Warp 的安全唤起方案）。
3. **单格写沙箱的平台差异**：macOS 走 Seatbelt、Linux 走 Bubblewrap（`bwrap`）；Windows 暂缺同等系统级进程写沙箱，并行改码请务必勾上单格独立 Worktree 隔离分支。

不用被“10 人大群”吓住——先去 [下载页](/download/) 装上《如 AI 所书》，把常用的俩 CLI 扔进快速终端组，或跑一局不用复制粘贴的多身份接力。顺手了再慢慢加人；用着哪儿别扭，随时点右下角 **「提反馈」** 浮窗或来 [GitHub（hikoohq/hikoo）](https://github.com/hikoohq/hikoo) 拍砖。

下一篇，咱们直奔重活战场：真拉起一支多人 AI 项目组后，怎么让它们跑半小时不卡死、不串台、半夜限流不断粮，让你真敢放手去喝杯咖啡？下篇拆给你看。

<!-- lang:en -->

After our first two posts went live, one reader comment made all six of us nod immediately:

> "A 10-AI squad with three-way blind code review looks awesome, sure—but 80% of my day is tweaking a small API route, nudging two lines of CSS, or running `pnpm dev` next to a couple of CLIs. You can't expect me to summon an entire conference room of AIs just to round a button corner, right?"

Honestly, we don't code like that either. Waking up a Global Architect, frontend and backend specialists, and two common-sense arbitrators to fix a one-line regex isn't productivity—it's hunting mosquitoes with artillery.

Because we actually live inside **As AI Has Written** as our primary workbench every single day, we never built it as a heavy "big-squad-only" tool. On the left sits a **reorderable five-section, three-tier sidebar**: **Pinned** locked at the top, **Archived** tucked at the bottom, and five middle sections—**Secretaries, Project Groups, Identity Relay, CLI Groups, and External Dispatch**—that you can drag into whatever order matches your own rhythm.

Stay nimble on small tasks, shift up smoothly when work grows heavy. Today we're breaking down how this workbench shifts across four gears to carry you through a normal coding day without spinning up a massive group chat.

## 1. First Gear: Herdr-Style CLI Groups Built for Terminal Veterans {#gear-one-cli-groups}

If you already prefer "opening a few split terminals and driving them myself," just drag **CLI Groups** to the very top of your sidebar. You get a ready-to-roll **Quick Terminal Group** out of the box, and you can create named groups per repository or task—no more cramming your shells into a tiny corner drawer.

We obsessed over Herdr-inspired details here so terminal veterans feel right at home:

- **Up to 8-pane recursive binary splits**: Start from a single pane, left/right, top/bottom, or a 2×2 grid, then split any active pane right with `⌘/Ctrl + Alt + D` or downward by adding `Shift`, up to **8 panes**. Dividers drag smoothly between **15% and 85%**, and **double-clicking snaps back to 50/50**; hit `⌘/Ctrl + Alt + Enter` to zoom the focused pane full-canvas while every other terminal keeps humming in the background.
- **Mixed plain shells + AI identities with zero-collapse persistence**: Run Claude Code and Codex identities in the left two panes while keeping plain shells on the right for your dev server and test watcher. When a process exits or you stop it manually, **the pane stays firmly in place instead of collapsing your layout** and remembers its last native session ID—hit **Rerun** or **Resume Last Session** right in place, and only hit **Close Pane** when you actually want it gone.
- **One-click per-pane Git Worktree + opt-in OS write sandbox**: Running two AI CLIs side by side always carries the risk of colliding on the same file. Check **"Create a dedicated Worktree for this pane"** and Hikoo spins up an isolated branch at `hikoo/cli/<groupId>/<paneId>`. If the repo is registered in the built-in **[Library of AI](/library-of-ai/)**, it reuses zero-copy cloning (macOS APFS `clonefile` / Linux `reflink`, making multi-gigabyte dependency trees ready in seconds); even for an unregistered Git folder opened on the fly, it still creates an isolated copy under `~/.hikoo/cli-worktrees/`. Worried a rogue script might wander outside the folder? Toggle on the opt-in **directory write restriction** (Seatbelt on macOS, Bubblewrap `bwrap` on Linux).
- **Tired of embedded panes? Pop out to your favorite external terminal in one click**: Hikoo auto-detects installed terminals on your machine (**Terminal, iTerm2, Ghostty, and Alacritty** on macOS; system terminal, GNOME, Konsole, Xfce, Ghostty, and Alacritty on Linux; **Windows Terminal and PowerShell** on Windows). To keep credentials out of process lists, popping out never passes raw environment variables on the command line—instead, Hikoo writes a **`0600` one-shot `launch.json`** inside a private `0700` temp directory. The external terminal atomically claims it via `rename` and immediately destroys it with `unlink` once read. When you close that window and return to the app, the state machine even syncs back the new turn delta from the external session and seamlessly resumes managed tracking.

## 2. Second Gear: Multi-Identity Relay Workbench — Pass the Baton Without Spinning Up a Group {#gear-two-identity-relay}

Most everyday tasks sit right in the middle: you want quick-thinking **Neko** to hash out the UX plan first, then hand the keyboard to rock-solid **Dragon** to implement the backend and unit tests. Spinning up a 9-seat group feels heavy, while manually copy-pasting twenty screens of chat history between CLI windows feels silly.

That's where **Multi-Identity Relay** shines. It looks and feels like a clean 1-on-1 chat, with a seat switcher at the bottom so you can hand off the pen at any turn—zero manual context juggling. Under the hood runs a **5-state smart context sync** engine that picks the leanest continuity strategy every turn:

| Sync State | When It Triggers | What Happens Under the Hood |
| --- | --- | --- |
| **`reuse`** | Same identity keeps chatting consecutively with nobody cutting in | Reuses the native CLI session directly—zero extra token overhead |
| **`delta`** | You switch back after a few turns elsewhere, with **≤ 16 events, ≤ 12,000 chars**, and context usage **< 80%** | Keeps the native session alive and injects only the incremental diff from while it was away |
| **`full`** | A new identity takes over this relay thread for the first time | Starts a fresh native session seeded with curated context (or checkpoint + delta) |
| **`rebuild`** | Delta exceeds limits, context pressure hits the **80% redline**, or you just changed a temporary model/reasoning override | Proactively cuts over to a clean session instead of letting a bloated window degrade |
| **`fallback-full`** | Native session history disappeared, or routing/mode changes break session resume | Automatically rebuilds full context as a safety net so the conversation never drops a beat |

Even long threads never force you to write manual summaries. Whenever unsummarized history reaches **10,000 characters**—or crosses **16 events and 4,000 characters** together—Hikoo automatically triggers a **handoff checkpoint** (15-second budget, pausing tool calls while the outgoing identity distills goals, decisions, and open TODOs into ≤ 2,500 characters). You can also run `/handoff focus on API backward compatibility` anytime to force a baton pass with custom instructions.

Two more quality-of-life touches we reach for constantly:

- **Per-seat temporary overrides**: Staring down a nasty concurrency bug and want to bump an identity's **model, reasoning effort (`reasoningEffort`), or context window** just for this thread? Override it right in place—Hikoo validates each setting against the underlying adapter's real capabilities (and tells you plainly if something isn't supported) without polluting that identity's global defaults in Path of AI.
- **One-click import from older CLI sessions**: Halfway through a tricky thread in vanilla Claude Code or Codex? Open the read-only **[Echoes of AI](/echoes-of-ai/)** archive, pick the last `1–50` turns to generate an **editable handoff brief**, and drop it straight into Relay to continue with a different engine—leaving the original history files untouched down to the last byte.

## 3. Shifting Through All Four Gears Inside One Unified Sidebar {#four-gears-seamless-scale}

Having all four gears live inside one sidebar kills the usual split between "lightweight tools that lack coordination" and "heavy orchestrators that feel bloated":

| Gear | Sweet Spot | Typical Everyday Work |
| --- | --- | --- |
| **Gear 1 · CLI Groups** | Mixed split panes + per-pane Worktrees | Watching dev logs, writing scripts, running parallel AI CLIs on separate branches |
| **Gear 2 · Identity Relay** | 1-on-1 baton passes + auto checkpoints | Medium tasks you steer yourself—Identity A plans, Identity B codes and tests |
| **Gear 3 · Personal Secretary** | 1-on-1 orchestration + approval gates | Thinking through fuzzy ideas, tracking TODOs, steering work from your phone |
| **Gear 4 · Multi-AI Project Group** | Parallel seats + 3-way blind review + dual arbitrators | Cross-stack builds needing architecture splits and unattended self-healing |

When you only need the first two gears, drag **CLI Groups** and **Identity Relay** to the top and enjoy a dead-clean workspace. The moment a small tweak snowballs into a full-blown feature, all your identities, toolkits, and workspaces already live under the same `~/.hikoo` directory—spin up a Project Group on the spot and everyone takes their seats. We also enforce one hard guardrail: **Identity Relay can only bind standalone workspaces that do not belong to a Project Group**, ensuring casual threads never fight an active dev squad over the same code directory.

## 4. Three Platform Boundaries We Should Be Upfront About {#platform-boundaries}

1. **CLI Groups on Windows run in External Terminal mode**: macOS and Linux embed split PTY panes directly inside the workbench; on Windows, Hikoo cleanly provides an External Terminal mode (launching individual panes or entire groups into Windows Terminal or PowerShell in one click). Per-pane Worktrees on Windows also do not yet use ReFS copy-on-write and transparently fall back to standard copies.
2. **External terminal handoff isn't blind launch-anything**: On macOS, Hikoo detects **Warp** too, but because Warp currently lacks secure isolated launch flags, the UI honestly labels it as unsupported for isolated handoff. Today, secure pop-out supports Terminal, iTerm2, Ghostty, and Alacritty—and we'd love community help cracking safe Warp launching.
3. **Per-pane write sandbox differences across OSes**: macOS uses Seatbelt and Linux uses Bubblewrap (`bwrap`); Windows currently lacks an equivalent OS-level per-process write sandbox, so definitely check per-pane Git Worktrees whenever running parallel edits on Windows.

Don't let the "10-AI squad" headline intimidate you—grab As AI Has Written from our [download page](/download/), toss your two daily CLIs into the Quick Terminal Group, or try one copy-paste-free Identity Relay session. Add more teammates only when you want them; if anything feels clunky, hit the **Feedback** popover in the bottom-right corner or drop an issue over at [GitHub (hikoohq/hikoo)](https://github.com/hikoohq/hikoo).

Next up, we're heading straight into the heavy-duty arena: once you *do* spin up a multi-AI project group, how do you keep it running for half an hour without stalling, mixing up threads, or starving on a midnight rate limit—so you can actually walk away for a cup of coffee? We'll open the hood in the next post.
