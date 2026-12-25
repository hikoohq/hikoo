---
slug: hikoo-v0-1-7-external-mcp-cli-groups-and-zero-alerts
date: 2026-12-25
category: engineering
reading_min: 7
cover: /assets/showcase/hikoo-main-day.webp
cover_alt_zh: Hikoo 主工作台「如AI所书」桌面实景：五分区三层侧栏、多 Agent 协作画幅与本地可控边界
cover_alt_en: Hikoo main workbench (As AI Has Written): five-section three-tier sidebar, multi-agent workspace canvas, and auditable local boundaries
title_zh: 从 v0.1.5 到 v0.1.7 工程手记：收编 Herdr 风格 CLI 组、本地外部 MCP 与 1,172 条依赖告警清零
title_en: Hikoo v0.1.5 to v0.1.7 Engineering Notes: Herdr-Style CLI Groups, Opt-In External MCP, and Zero Dependency Alerts
summary_zh: 复盘 Hikoo 从 v0.1.5 到 v0.1.7 的三次关键工程取舍：为什么把终端收编进主工作台做成留格不塌的 CLI 组与五分区三层侧栏，为什么设计默认关闭的本地外部 MCP 7 工具桥接，以及如何通过升级 Electron 45.8.2 与 tar 8 将全 8 仓 1,172 条安全告警清零并践行单人桌面端现实主义。
summary_en: Three real engineering trade-offs from Hikoo v0.1.5 to v0.1.7: folding terminals into the main workbench as non-collapsing Herdr-style CLI Groups in a 5-section 3-tier sidebar, shipping an opt-in 7-tool local stdio MCP bridge for Claude Desktop and Claude Code, and driving 1,172 dependency alerts across 8 repos down to zero via Electron 45.8.2 and tar 8.
---

过去这几个小版本（`v0.1.5` → `v0.1.7`），我们没有急着堆砌看起来炫酷的新面板，而是顺着每天自己用 Hikoo 写代码、跑回归、做发版的真实摩擦，连着做了三次偏底层的架构收口：把原本游离在外的终端收编进主工作台、把外部客户端接入做成默认关闭的 7 工具本地 MCP 桥接、把全 8 仓积攒下来的 1,172 条依赖安全告警彻底清零。

这篇手记不谈宏大愿景，只如实拆解这三次改动背后的工程判断和取舍。如果想直接上手配置，可以配合新版指南 [外部客户端 MCP 接入与 Herdr 风格 CLI 组实战](/docs/external-mcp-and-cli-groups/) 一起看。

## 为什么把终端收编进主工作台：Herdr 风格 CLI 组与五分区三层侧栏 {#cli-groups-and-sidebar}

早期版本里，我们曾尝试把本地终端放在主画幅之外的独立区域。自己高强度用了一两周后，割裂感很快暴露出来：一边在项目组里盯着架构师和开发接力，一边要切到另一个抽屉起 dev server、看测试日志、顺手再开个 Claude Code 或 Codex CLI 做对照；终端一旦跑完退出，窗格被顺手收回导致旁边格子跟着重排，节奏经常被打断。

于是我们在 `v0.1.6`–`v0.1.7` 做了一次彻底收敛——把整个主工作台左侧重整为**五分区可排序三层侧栏**：

- **上下两层固定锚点**：顶部「置顶（`Pinned`）」留给当下最高频的会话，底部「已归档（`Archived`）」收口历史现场。
- **中段五分区自由排序**：**「秘书（`Secretaries`）」「项目组（`Project Groups`）」「多身份工作台（`Relay Workbench`）」「CLI 组（`CLI Groups`）」「外部派发（`External Dispatch`）」** 全部在同一条左侧栏里平权排布，按你的工作习惯随时拖拽或上下调整顺序；右侧面板也统一收敛为按需展开的 **「成员 / 文档 / 文件 / 预览」**。
- **后台守护进程统一额度轮询**：以前多窗口各自探测额度，既容易产生重复轮询竞态，也常出现侧栏和成员卡数字对不上的尴尬。现在改由常驻守护进程在后台统一轮询并去重汇总原生登录、托管顺序池与网关水位，侧栏与项目组成员卡直接读同一份实时剩余额度。

收编进左侧栏后的 **Herdr 风格 CLI 组**，我们刻意抓住了三个影响每天手感的细节：

1. **最多 8 格自由二叉树分屏**：提供单格、左右双屏、上下双屏、四宫格预设，允许把普通命令行和 AI 身份 CLI 任意混排在同一网格内，分割线 `15%–85%` 拖拽调比、双击回到 `50/50`。
2. **留格不塌**：进程跑完（`已退出`）或停止（`未启动`）绝不把格子直接销毁挤塌布局，而是原地保留槽位，提供「一键重跑」「续接上次会话」「配置窗格」或显式「关掉这格」。
3. **单格独立 Git Worktree**：同仓库同时开两三个 AI CLI 最怕互相覆盖未提交改动，现在每格可以单独勾选建独立 Worktree，配合可选的目录写边界限制，互不干扰。

## 为什么设计 opt-in 本地外部 MCP：不强迫迁出顺手工具，做可观测的派活工作台 {#opt-in-external-mcp}

我们在社区反馈里反复听到一个很真实的想法：「我已经很习惯在官方 Claude Desktop 或 Claude Code CLI 里聊架构了，不想为了用 Hikoo 里的 Codex 账号池和工作区隔离，把整套对话习惯全部迁出来。」

这话很有道理。Hikoo 从第一天就承诺**不做封闭全家桶**，既然用户喜欢原来的前台客户端，那就应该把 Hikoo 的派活与隔离能力通过标准协议反向开放给它们。因此我们设计了**默认关闭（opt-in）的本地外部客户端 MCP 桥接**：

- **零额外依赖的本地启动器**：在「设置 → 常规与对话 → 外部客户端接入（MCP）」打开开关后，Hikoo 在 `~/.hikoo/bin/hikoo-external-mcp`（Windows 为 `.cmd`）落地启动脚本，内部直接利用随包 Electron 二进制的 `ELECTRON_RUN_AS_NODE=1` 模式以 stdio 桥接本机守护进程，不需要用户额外部署 Node 服务或开放本地 HTTP 监听端口。
- **克制的 7 个标准工具**：我们刻意把工具面压到最小足够集合——`list_identities`、`list_workspaces`、`dispatch_task`、`get_task`、`wait_task`、`list_tasks`、`stop_task`。不堆砌几十个细碎 RPC，让外部模型的工具调用既稳又省上下文。
- **用回合锚点防排队串台**：外部客户端连续派发多轮任务时，最容易读错上一轮的旧回复。`dispatch_task` 会返回本次入队的 `userSeq`，配合线程快照中的 `latestReplyAnchorSeq`，调用方可以精确判断哪条回复对应本次派发，不靠模糊的时间戳猜。
- **四条硬隔离与止损护栏**：绝不读取外部客户端的账号或密钥；禁止向已绑定多 AI 项目组的工作区派发（只开放给独立工作区，避免外部调用搅乱正在跑的项目组群聊）；全过程实时显示在左侧栏 **「外部派发」** 分区，遇到 `ask_user` 或权限审批停在 `waiting_approval` 等你桌面拍板；stdio 连接一旦断开，服务端立刻通过 `AbortController` 中止挂起等待并清理现场，关闭开关后即刻拒绝新调用。

## 全 8 仓 1,172 条依赖告警归零：Electron 45.8.2、tar 8 与系统级写沙箱 {#zero-alerts-and-sandbox}

功能跑顺之后，我们回头清理了一笔迟早要还的底座工程债：此前全 8 个开源仓在供应链扫描中累计挂着 **1,172 条依赖安全告警**，绝大多数来自 Electron 旧大版本附带的传递依赖以及 `tar 7` 等底层归档链。

这一轮我们没有走「写 ignore 规则屏蔽告警」的捷径，而是把全 8 仓拉齐做了一次彻底的依赖升级与减法：

1. **运行时与关键包升级**：将桌面壳基座从 **Electron `45.5.0` 升级至 `45.8.2`**，将归档依赖从 **`tar 7` 升级至 `tar 8.1.12`**，同步清理若干不再需要的冗余直接依赖，并逐仓重锁 `pnpm-lock.yaml` 与全量回归测试，最终让全 8 仓依赖安全告警**从 1,172 条降为 0**。
2. **操作系统级写边界沙箱**：单靠在提示词里嘱咐 AI「别改工作区之外的文件」并不靠谱。我们在工作区沙箱权限档与 CLI 组单格写限制上落地了系统级强制约束——macOS 基于 **Seatbelt**、Linux 基于 **Bubblewrap (`bwrap`)**，由操作系统内核拦截越界写入。
3. **发布与更新基线收口**：macOS 安装包保持 Apple 开发者签名与公证，应用内置自动更新器默认锁定 **稳定版（`Stable`）** 通道并强制核对 SHA-256 摘要，消除此前残留的旧渠道口径歧义。

## 多模型盲审裁决与「单人桌面端现实主义」：向过度防御说不 {#single-user-desktop-realism}

在打磨 `v0.1.6`–`v0.1.7` 的过程中，我们继续用团队自用的多模型项目组流程（多头抓漏 + 空头砍冗余 + 样式黑盒实拍 + 双常识裁判「能复现 ≠ 有道理」裁决）跑完每一轮改动。这几轮实战下来，我们越来越笃定一条设计准则，团队内部叫它 **「单人桌面端现实主义」**：

> [!IMPORTANT]
> **单人本地桌面端的安全威胁模型，不是公网多租户 SaaS。** 把本机同一操作系统用户（同一 UID）当成互不信任的外部攻击者去层层加锁，只会造出大量没人能维护的伪防御代码，真正该守的事故边界反而会被淹没。

因此，双常识裁判在这几个版本里帮我们拦下并删掉了不少「听起来很专业、但在本机桌面端毫无道理」的过度防御——比如试图在同用户本地回环通信上再套多层复杂令牌轮换、或者在用户明确勾选运行本机 shell 的地方强加难以关闭的二次确认弹窗。

相反，我们把全部工程精力集中投入到了**真正能防止研发事故的硬边界**上：

- 本机网关默认只监听 `127.0.0.1` 回环地址，绝不意外暴露到局域网或公网；
- 外部客户端 MCP 默认关闭（opt-in），保护项目组现场且断连即止损；
- 工作区写边界交给 macOS Seatbelt / Linux Bubblewrap 由操作系统兜底；
- Worktree 清理检出未提交改动或运行中会话直接硬拦停，绝不手抖吞掉代码。

软件越做越轻快、越做越踏实，往往不是因为「加了多少层防护」，而是因为想清楚了**哪些边界必须用系统级硬锁死守，哪些过度设计应该果断砍掉**。

欢迎前往 [下载中心](/download/) 获取最新安装包，或直接阅读 [外部客户端 MCP 接入与 Herdr 风格 CLI 组实战](/docs/external-mcp-and-cli-groups/) 开始体验。如果你在日常使用里遇到任何毛刺或好主意，随时在应用右下角浮窗或 [GitHub Issues](https://github.com/hikoohq/hikoo/issues) 丢给我们。

<!-- lang:en -->

Across `v0.1.5` to `v0.1.7`, we skipped flashy new chrome and focused on three foundational engineering cuts driven straight by daily dogfooding: folding split terminals into the main workbench, opening an opt-in 7-tool local MCP bridge for external clients, and driving 1,172 dependency security alerts across all eight repositories down to zero.

Here is the honest breakdown of why we made those trade-offs. If you want the step-by-step setup commands, jump straight to our new guide: [External Client MCP & Herdr-Style CLI Groups in Practice](/docs/external-mcp-and-cli-groups/).

## Folding Terminals Into the Main Workbench: Herdr-Style CLI Groups & a Five-Section Sidebar {#cli-groups-and-sidebar}

Earlier builds kept terminals off to the side in a detached view. Using Hikoo all day exposed the friction quickly: watching an architect and engineer relay inside a project group while flipping elsewhere to run a dev server, watch test output, or run a quick side-by-side Claude Code or Codex CLI felt disjointed—and whenever a command exited and closed its pane, neighboring terminals jumped around and broke focus.

In `v0.1.6`–`v0.1.7`, we unified navigation into a **five-section sortable three-tier sidebar**:

- **Fixed Top & Bottom Anchors**: **Pinned** stays at the top for active priorities while **Archived** stays cleanly tucked at the bottom.
- **Five Freely Reorderable Middle Sections**: **Secretaries**, **Project Groups**, **Relay Workbench**, **CLI Groups**, and **External Dispatch** sit as first-class peers that you can drag or nudge into any order you prefer. On the right edge, the inspector panel consolidates cleanly into **Members / Docs / Files / Preview**.
- **Unified Daemon Background Quota Polling**: Previously, separate views polled quotas independently, risking duplicate requests and out-of-sync numbers. Now the resident daemon polls and deduplicates native logins, sequential account pools, and gateway levels in one place, feeding the exact same live remaining quota to both the sidebar and member cards.

Inside **Herdr-style CLI Groups**, three small ergonomics decisions made the biggest difference:

1. **Free Binary-Tree Splits up to 8 Panes**: Start from Single, 2 Columns, 2 Rows, or a 2×2 Grid, mix Plain Shells with AI Identity CLIs freely in the same canvas, drag any divider between `15%` and `85%`, and double-click a divider to snap back to `50/50`.
2. **Non-Collapsing Panes**: When a command finishes (**Exited**) or stops (**Not Started**), the pane holds its exact slot instead of collapsing the grid—offering one-click **Rerun**, **Resume Session**, **Configure Pane**, or an explicit **Close Pane**.
3. **Per-Pane Git Worktrees**: Running multiple AI CLIs on the same repository is a recipe for clobbered edits. Any pane can now spin up its own isolated Git worktree and optionally restrict writes to its active directory.

## Why Opt-In Local External MCP: Keep Your Front Desk, Make Local Dispatch Observable {#opt-in-external-mcp}

One piece of community feedback kept coming back: *"I already love talking through architecture inside official Claude Desktop or Claude Code CLI. I want to delegate coding runs to my Hikoo Codex pools and isolated workspaces without abandoning my daily front desk."*

That makes complete sense. Hikoo was never meant to be a walled garden. Instead of forcing everyone to migrate out of tools they enjoy, we shipped an **opt-in (default-off) local stdio MCP bridge**:

- **Zero Extra Runtime Setup**: Flipping the switch under **Settings → General & Chat → External Clients (MCP)** writes `~/.hikoo/bin/hikoo-external-mcp` (`.cmd` on Windows), which reuses Hikoo's bundled Electron binary with `ELECTRON_RUN_AS_NODE=1` to speak stdio directly to the local daemon—no separate server install and no public HTTP listener required.
- **A Lean 7-Tool Surface**: We deliberately kept the contract minimal—`list_identities`, `list_workspaces`, `dispatch_task`, `get_task`, `wait_task`, `list_tasks`, and `stop_task`—so external models call tools reliably without burning context on dozens of overlapping RPCs.
- **Anchored Replies for Queued Turns**: Rapid follow-up dispatches can easily misread an older assistant reply if callers only inspect timestamps. `dispatch_task` returns `userSeq` alongside the thread snapshot's `latestReplyAnchorSeq`, making queued-turn reply matching deterministic.
- **Hard Isolation & Clean Disconnects**: The bridge never touches external client accounts or API keys; it refuses to dispatch into workspaces bound to active multi-AI project groups (limiting dispatch to standalone workspaces); every task streams live inside **External Dispatch** and pauses on `waiting_approval` for desktop sign-off; and if stdio drops, the daemon immediately triggers an `AbortController` to stop pending waits while disabling the toggle rejects new calls on the spot.

## Driving 1,172 Dependency Alerts Across 8 Repos to Zero: Electron 45.8.2, tar 8 & OS Write Sandboxes {#zero-alerts-and-sandbox}

Once the core workflows felt sharp, we paid down a major supply-chain debt: across our eight open repositories, automated dependency audits had accumulated **1,172 security alerts**, mostly stemming from transitive dependencies under older Electron builds and the `tar 7` archive chain.

Rather than muting alerts with ignore files, we fixed them at the root across every repository:

1. **Runtime & Archive Upgrades**: We upgraded the desktop shell from **Electron `45.5.0` to `45.8.2`** and moved **`tar` from `7` to `8.1.12`**, pruned redundant direct dependencies, refreshed lockfiles across all eight repos, and re-ran full regression suites—bringing total dependency alerts from **1,172 down to 0**.
2. **OS-Enforced Write Sandboxes**: Asking an AI politely in a prompt not to touch files outside the project directory is not a security boundary. Workspace Scoped permissions and CLI Group directory guards now enforce writes at the OS level using **macOS Seatbelt** and **Linux Bubblewrap (`bwrap`)**.
3. **Clean Release & Update Defaults**: macOS packages remain Apple Developer signed and notarized, and the built-in updater defaults squarely to the **Stable** channel with mandatory SHA-256 verification.

## Multi-Model Blind Review & Single-User Desktop Realism: Saying No to Defensive Bloat {#single-user-desktop-realism}

Every round of `v0.1.6`–`v0.1.7` went through our own multi-model workflow: Bull review for missed bugs, Bear review for bloat, black-box UX review, and dual common-sense arbitration anchored by one rule—**"reproducible does not mean reasonable."** Along the way, we crystallized a design stance we call **Single-User Desktop Realism**:

> [!IMPORTANT]
> **A local single-user desktop app is not a public multi-tenant SaaS.** Treating the same local OS user (same UID) as a hostile remote attacker leads to layers of unmaintainable defensive theater that obscure the real guardrails preventing everyday mistakes.

Our common-sense arbitrators repeatedly helped us cut pseudo-hardening that looked impressive on paper yet added only friction and complexity on a personal workstation—such as convoluted token choreography over same-UID loopback channels or nagging modal walls around shells the user explicitly launched.

Instead, we put our engineering weight into the **hard boundaries that actually protect real work**:

- Local gateway listening strictly on `127.0.0.1` loopback, never exposed accidentally to the network;
- Opt-in (default-off) External Client MCP with project-group isolation and instant abort on disconnect;
- OS-enforced write boundaries via macOS Seatbelt and Linux Bubblewrap;
- Hard stops before worktree cleanup whenever uncommitted edits or active sessions exist.

Good local tools stay fast and trustworthy not by piling on endless defensive wrappers, but by knowing **which boundaries must be enforced by the OS—and which speculative defenses belong in the trash**.

Head to the [Download Center](/download/) to grab the latest release, or read [External Client MCP & Herdr-Style CLI Groups in Practice](/docs/external-mcp-and-cli-groups/) to try these workflows yourself. If you hit any rough edge or have a sharper idea, drop a note through the in-app feedback button or [GitHub Issues](https://github.com/hikoohq/hikoo/issues).
