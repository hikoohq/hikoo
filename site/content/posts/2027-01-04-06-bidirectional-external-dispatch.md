---
slug: 6
hidden: true
date: 2027-01-04
kind: article
category: social
reading_min: 7
title_zh: "不用搬出你习惯的 Claude Desktop 或 Cursor：〈如 AI 所书〉的双向外部协同"
title_en: "Keep Your Favorite Claude Desktop or Cursor: Two-Way External Collaboration in As AI Has Written"
summary_zh: "已经用惯了 Claude Desktop、Claude Code 或 Cursor / Windsurf / Zed，不想被任何工具强迫搬家？拆解《如 AI 所书》的双向外部协同：方向一，默认关闭（opt-in）的本地 7 工具 stdio MCP 桥接，零额外依赖向 Hikoo 独立工作区派活并实时旁观审批；方向二，面向 Cursor、Windsurf、Zed、Kiro、TRAE、WorkBuddy 等 8 款 macOS 桌面应用的单向派发（desktop-ax）与三重防误贴护栏。"
summary_en: "Already at home in Claude Desktop, Claude Code, Cursor, Windsurf, or Zed and refuse to be forced into an all-in-one walled garden? Here is how As AI Has Written builds two-way external collaboration: inbound via an opt-in, zero-dependency 7-tool local stdio MCP bridge into standalone workspaces with live approval supervision, and outbound via desktop-ax dispatch across 8 macOS desktop apps protected by a three-layer anti-mispaste AppleScript guardrail."
---

每次向写代码的朋友安利新工具，最容易听到的顾虑就是这一句：

> “工作台看着挺酷，但我每天在 **Claude Desktop** 聊方案、在 **Cursor / Windsurf / Zed** 写代码早成肌肉记忆了——用《如 AI 所书》，难道要我抛弃顺手编辑器，硬搬进你们全家桶？”

答案特别干脆：**绝对不用搬家。**

我们 6 个人自己也离不开顺手工具，所以从设计第一天就没把 **《如 AI 所书》** 做成封闭孤岛，而是打通了 **「双向外部协同」**：**外面能安全派活进来，里面也能稳妥派活出去**。

## 一、方向一：外部客户端反向派活进 Hikoo（默认关闭的 7 工具本地 MCP） {#inbound-external-mcp}

平时在官方 Claude Desktop 或 Claude Code CLI 里梳理完方案，想把实现与单测交给 Hikoo 里配好账号池的 Codex 跑？以前只能满屏复制粘贴；现在去 **设置 → 常规与对话 → 外部客户端接入（MCP）**，拨开**默认关闭（opt-in）**的开关就能无缝打通：

- **零额外依赖、不开任何监听端口**：开启后自动生成本地启动器（macOS/Linux `~/.hikoo/bin/hikoo-external-mcp`，Windows `%USERPROFILE%\.hikoo\bin\hikoo-external-mcp.cmd`），内部直接复用主应用自带的 Electron 运行时以 `ELECTRON_RUN_AS_NODE=1` 拉起标准 **stdio** 桥接——**不要求本机装 Node.js，不开公网端口，连本地 HTTP 都不监听**。设置页自带 Claude Desktop「复制 JSON」和 Claude Code CLI「复制命令」，粘贴即通。
- **克制的 7 个标准工具**（不塞花哨接口撑爆外部上下文）：

| 工具名 | 性质 | 作用 |
| --- | --- | --- |
| `list_identities` | 只读 | 查本机可调度的 Hikoo 身份与引擎（含就绪态与默认能力） |
| `list_workspaces` | 只读 | 查本机工作区，标出哪些独立工作区允许外部派发 |
| `dispatch_task` | 写入/调度 | 向独立工作区派新任务或按 `threadId` 续接，可选权限档、隔离副本与 `1–300s` 等待 |
| `get_task` | 只读 | 查状态（`active` / `idle` / `waiting_approval` / `archived`）、最新回复与挂起审批 |
| `wait_task` | 阻塞等待 | 阻塞等待回合进入 `idle` 或停在 `waiting_approval`（上限 300s） |
| `list_tasks` | 只读 | 按最近更新倒序列出接力或外部派发任务（`1–100` 条） |
| `stop_task` | 幂等止损 | 立刻停止活跃回合并清空该线程排队的后续回合 |

- **排队追问不串台**：每次 `dispatch_task` 返回本次 **`userSeq`**，后续快照附带 **`latestReplyAnchorSeq`**，两头一比对锚点，多轮排队追问绝不把旧回复张冠李戴。

实际跑起来是什么体感？举个我们每天都在用的例子：你在 Claude Desktop 里把一笔订单退款的边界逻辑聊清楚了，直接跟 Claude 说一句——“查一下 Hikoo 里就绪的 Codex 身份和独立工作区，把退款修复和单测派给它，记得开隔离副本”。Claude 会自动依次调 `list_identities`、`list_workspaces` 确认目标，再用 `dispatch_task`（带上 `workspaceIsolation: true`）把活儿丢过来。下一秒，Hikoo 左侧栏 **「外部派发」** 就会亮起 `1 运行`；你在桌面端实时看着 Codex 改代码、跑单测，要是它中途触发了 `ask_user` 提问或权限确认，你直接在 Hikoo 里点下批准，外部 Claude 收到锚点对应的最终结果，发现跑偏还能随时一句 `stop_task` 立刻止损。

顺便分清两个方向：**[AI之手（Hand of AI）](/hand-of-ai/)** 是给 Hikoo 身份向外挂载数据库、浏览器等工具 MCP；这里的外部客户端 MCP 则是反向让外部客户端调用 Hikoo。同时我们焊死了**四条安全硬护栏**：

1. **绝不碰外部密钥**：只收本地 stdio 工具调用，绝不读 Claude Desktop 或 Claude Code 的账号、Cookie 或 API Key；
2. **禁止闯入活跃项目组**：只允许向**未绑定项目组的独立工作区**派发，保护正在运转的多 AI 研发群现场；
3. **侧栏「外部派发」透明旁观与拍板**：外部派活一落地，五分区侧栏的 **「外部派发」** 立刻亮起运行与待批计数；若执行身份触发提问或权限确认进入 `waiting_approval`，你直接在 Hikoo 桌面端拍板或叫停；
4. **即关即停 + 断连立刻 `AbortController` 止损**：关开关立即拒绝新调用；外部客户端崩溃或 stdio 断开时，挂起中的阻塞等待立刻中止清理。

另外，插件升级或工具目录变化后，后台会自动核对宿主缓存版本与最新工具数——一旦发现过期，顶部立刻弹出 **宿主 MCP 过期提醒横幅**，一键刷新同步，不用猜“新工具咋没生效”。

## 二、方向二：从 Hikoo 派活给桌面 IDE，和三重防误贴 AppleScript 护栏 {#outbound-desktop-dispatch}

反过来，想让桌面上开着的 IDE 也作为一位同事接入《如 AI 所书》？在开源仓 **[market-of-ai](https://github.com/hikoohq/market-of-ai)** 里，我们基于 `agent-desktop-core` 覆盖了 **8 款 macOS 桌面应用**：

- **Cursor（`cursor-desktop`）**、**Windsurf（`windsurf-desktop`）**、**Kiro（`kiro-desktop`）**；
- **Zed（`zed-desktop`）**：专门兼容它非标的 **`context_servers`** 顶层字段，自动写入 `~/.config/zed/settings.json`；
- **TRAE（`traework`）与 TRAE CN（`traework-cn`）**：内置正则精准匹配 `Agent / 智能体` 窗口并附网关配置向导；
- **WorkBuddy（`workbuddy`）与 WorkBuddy AI（`workbuddy-ai`）**：藏着一颗特别爽的工程彩蛋——**只要你在 Hikoo 里给它接了模型网关端点，适配器检测到 `.app` 内嵌的无头 CLI（`Contents/Resources/app.asar.unpacked/cli/bin/codebuddy`）可执行，会自动跳过模拟按键，在独立的 `hikoo-profile` 目录里无缝切到无头 CLI 跑真正的双向流式对话**，支持打断、模型覆写和全档位推理强度控制，还一点不搅乱你原本的桌面登录态！

至于其他走 macOS 辅助功能（`desktop-ax`）单向派发的桌面 IDE，懂工程的朋友肯定立刻警觉：**模拟粘贴再按回车？万一我刚好切去微信回消息，把整段需求直接贴老板群里，或者覆盖了我写了一半的草稿怎么办？**

我们也绝不敢拿自己的电脑赌运气。所以 `agent-desktop-core` 宁可拒发报错（`DESKTOP_DISPATCH_BLOCKED`），也绝不盲贴，直接上了**三重防误贴与防焦点漂移 AppleScript 护栏**：

1. **第一重 · 全局锁串行化 + 无 Sheet 最大主窗锁定**：通过 `~/.hikoo/runtime/desktop-dispatch.lock`（60 秒陈旧锁清理、10 秒等锁超时）保证同一时刻只有一个派发碰剪贴板与焦点，并提前备份原剪贴板和前台应用 PID。唤起窗口时按精确 PID 和区分大小写标题匹配 `AXStandardWindow`，**剔除正挂着弹窗 Sheet（`count of sheets > 0`）的窗口**，重名多窗时只挑**面积最大的主窗**提至前台；同时校验聚焦控件必须是已启用的 **`AXTextArea`**。
2. **第二重 · 贴前双检（`beforePaste`），绝不毁草稿**：按 `⌘V` 前先查两项——输入框内容**必须为空**（但凡留着半句草稿，立刻返回 **`DRAFT_PRESENT`** 罢工，绝不覆盖心血）；剪贴板必须与预期正文逐字相等（中途被抢改立刻返回 **`CLIPBOARD_CHANGED`** 刹车）。
3. **第三重 · 贴后二次验焦点 + UTF-8 全文精确匹配才提交 + 自动还原现场**：按下 `⌘V` 等 250ms 后绝不急着回车，先再查一次 `focusedInput` 确认焦点控件仍是刚才那同一个对象（漂移立刻返回 **`INPUT_FOCUS_CHANGED`** 停手），再调 Objective-C `NSString isEqualToString:` 校验贴进去的 UTF-8 正文与预期 100% 精确一致（不符返回 **`INPUT_CHANGED`**）；全部绿灯才按 `Return` 或 `Cmd+Enter` 发送。`finally` 里静候 350ms，确认剪贴板未被改动就原样还回，并把焦点自动切回原前台应用。

同时每条发往桌面 IDE 的指令前都会附一段小约定，提醒 IDE 干完活通过已配好的 Hikoo MCP（`send_message` / `write_doc` / `ack_message`）把结果交回项目组。

## 三、坦白交代三处平台边界 {#platform-boundaries}

1. **桌面 AX 派发当前仅支持 macOS**：依赖「系统设置 → 隐私与安全性」里的「辅助功能」与「自动化」授权，Windows 与 Linux 暂不支持 `desktop-ax` UI 派发（WorkBuddy / WorkBuddy AI 接网关走内嵌无头 CLI 时不受此限）。
2. **常规桌面 IDE 走 AX 属单向派发**：Hikoo 安全送入任务并提交，但不硬爬 IDE 私有界面气泡，因此不支持直接回读对话历史或中途打断；结果回传靠挂载给 IDE 的 Hikoo MCP 完成。
3. **护栏宁严勿宽**：正因立了“有草稿拒贴、焦点不在输入框拒贴”的铁律，给 Cursor 或 Zed 派活前需保持目标窗口打开且输入框干净；偶发见到 `DRAFT_PRESENT` 或 `NO_FOCUSED_INPUT` 提示时，正是护栏替你挡下了一次误操作。

《如 AI 所书》从来不想逼你丢掉顺手的老兵器，只想当好那个**尊重你既有习惯的本地协同枢纽**。所有外部 MCP 与 8 款桌面适配器源码均已开源在 [Hikoo 主仓库](https://github.com/hikoohq/hikoo) 与 [market-of-ai](https://github.com/hikoohq/market-of-ai)，欢迎去 [下载页](/download/) 试跑；想给常用桌面客户端补适配或优化护栏，随时点右下角 **「提反馈」** 浮窗或来仓库提 PR，一起把这座桥修得更稳！

<!-- lang:en -->

Whenever we pitch a new developer tool to coding friends, the first pushback is almost always the exact same sentence:

> "Your workbench looks cool, seriously—but brainstorming in **Claude Desktop** and coding in **Cursor / Windsurf / Zed** is pure muscle memory for me now. Does using As AI Has Written mean ditching my favorite editor and migrating into your walled garden?"

Our answer is dead simple: **absolutely not.**

The six of us refuse to give up our own favorite tools either. So from day one, we designed **As AI Has Written** not as a closed island, but around **two-way external collaboration**: **external tools can safely dispatch work in, and Hikoo can safely dispatch work out.**

## 1. Direction One: Dispatching Into Hikoo From External Clients (Opt-In 7-Tool Local MCP) {#inbound-external-mcp}

Say you just finished nailing down a spec in official Claude Desktop or Claude Code CLI, and now you want to hand implementation and unit tests off to a Codex identity backed by your account pool inside Hikoo. Before, that meant endless copy-pasting. Now just head to **Settings → General & Chat → External Client Access (MCP)** and flip on the **opt-in (default OFF)** toggle:

- **Zero extra dependencies, zero listening ports**: Turning it on generates a local launcher (`~/.hikoo/bin/hikoo-external-mcp` on macOS/Linux, `%USERPROFILE%\.hikoo\bin\hikoo-external-mcp.cmd` on Windows) that reuses the app's own bundled Electron runtime with `ELECTRON_RUN_AS_NODE=1` to run a standard **stdio** bridge—**no local Node.js required, no public ports, not even a local HTTP server**. Settings gives you one-click **Copy JSON** for Claude Desktop and **Copy Command** for Claude Code CLI. Paste and go.
- **A disciplined set of 7 standard tools** (never bloating your external client's context window with flashy gimmicks):

| Tool | Kind | Purpose |
| --- | --- | --- |
| `list_identities` | Read-only | Lists local Hikoo identities & engines ready for dispatch (including status and default capabilities) |
| `list_workspaces` | Read-only | Lists local workspaces and marks which standalone workspaces allow external dispatch |
| `dispatch_task` | Write / Dispatch | Dispatches a new task to a standalone workspace or resumes by `threadId`, with optional permission tier, isolated copy, and `1–300s` wait |
| `get_task` | Read-only | Reads status (`active` / `idle` / `waiting_approval` / `archived`), latest reply, and pending approvals |
| `wait_task` | Blocking wait | Blocks until the turn reaches `idle` or pauses at `waiting_approval` (max 300s) |
| `list_tasks` | Read-only | Lists relay or external-dispatch threads ordered by most recently updated (`1–100` items) |
| `stop_task` | Idempotent stop | Immediately stops the active turn and clears any queued follow-ups on that thread |

- **Queued follow-ups without crossed replies**: Every `dispatch_task` call returns its **`userSeq`**, and subsequent snapshots include **`latestReplyAnchorSeq`**. Comparing those two anchors guarantees multi-turn queued follow-ups never mistake a stale reply for the fresh answer.

What does that feel like in real daily work? Here's a loop we run all the time: you finish hammering out order-refund edge cases inside Claude Desktop, then tell Claude plainly—"Check which Codex identity and standalone workspace are ready in Hikoo, and dispatch the refund fix plus unit tests to it with an isolated copy." Claude automatically calls `list_identities` and `list_workspaces` to confirm targets, then fires `dispatch_task` with `workspaceIsolation: true`. One second later, **External Dispatch** in Hikoo's sidebar lights up with `1 running`. You can watch Codex edit files and run tests live inside Hikoo; if it triggers an `ask_user` question or permission prompt, you sign off right inside Hikoo, Claude receives the anchored final answer, and if anything drifts off course you can hit the emergency brake anytime with `stop_task`.

Quick distinction between the two directions: **[Hand of AI](/hand-of-ai/)** mounts outbound tool MCPs (databases, browsers, docs) *for* Hikoo identities; this External Client MCP runs in reverse so external clients can drive Hikoo. We welded **four hard security guardrails** around it:

1. **Never touches external credentials**: Accepts local stdio tool calls only—never reads Claude Desktop or Claude Code accounts, cookies, or API keys.
2. **Banned from active project groups**: External clients may only dispatch into **standalone workspaces not bound to a Project Group**, keeping live multi-AI dev squads completely protected.
3. **Full visibility & sign-off in the External Dispatch sidebar**: Every inbound task lights up running and pending-approval badges right inside the **External Dispatch** sidebar section; whenever an executing seat enters `waiting_approval`, you approve or stop it directly in the Hikoo UI.
4. **Instant shutoff + `AbortController` cleanup on disconnect**: Flipping the toggle off immediately rejects new calls; if the external client crashes or drops stdio, any pending blocking wait aborts and cleans up immediately.

And whenever a plugin upgrades or the tool catalog changes, Hikoo automatically checks the host's cached version and tool count—if anything goes stale, a **Stale Host MCP banner** appears at the top so you can refresh and resync in one click instead of guessing why a new tool isn't showing up.

## 2. Direction Two: Dispatching From Hikoo to Desktop IDEs — With Three-Layer Anti-Mispaste Guardrails {#outbound-desktop-dispatch}

Going the other way, what if you want the desktop IDE already open on your monitor to join **As AI Has Written** as a teammate? Inside our open-source **[market-of-ai](https://github.com/hikoohq/market-of-ai)** repo, `agent-desktop-core` covers **8 macOS desktop apps**:

- **Cursor (`cursor-desktop`)**, **Windsurf (`windsurf-desktop`)**, and **Kiro (`kiro-desktop`)**;
- **Zed (`zed-desktop`)**: Purpose-built support for Zed's non-standard top-level **`context_servers`** key, automatically updating `~/.config/zed/settings.json`;
- **TRAE (`traework`) and TRAE CN (`traework-cn`)**: Built-in regex matching for `Agent / 智能体` windows paired with a gateway setup wizard;
- **WorkBuddy (`workbuddy`) and WorkBuddy AI (`workbuddy-ai`)**: Packs a genuinely delightful engineering Easter egg—**the moment you connect a model gateway endpoint in Hikoo and the adapter detects the executable headless CLI bundled inside the `.app` (`Contents/Resources/app.asar.unpacked/cli/bin/codebuddy`), it skips synthetic keystrokes entirely and seamlessly switches to true two-way streaming via that headless CLI inside an isolated `hikoo-profile` directory**, unlocking mid-turn interrupts, model overrides, and full reasoning-effort controls without touching your normal desktop login!

Now, for the remaining desktop IDEs driven via macOS Accessibility (`desktop-ax`) one-way dispatch, any seasoned engineer's alarm bells should ring immediately: *Simulated paste and Enter? What if I Alt-Tab to WeChat at that exact millisecond and paste an entire spec into my boss's group chat—or wipe out a half-written draft?*

We wouldn't gamble our own laptops on that either. So `agent-desktop-core` follows a strict "fail closed (`DESKTOP_DISPATCH_BLOCKED`), never blind-paste" philosophy backed by **three-layer anti-mispaste and anti-focus-drift AppleScript guardrails**:

1. **Layer 1 · Global lock serialization + sheet-free largest main window**: `~/.hikoo/runtime/desktop-dispatch.lock` (60-second stale-lock cleanup, 10-second wait timeout) ensures only one dispatch touches the clipboard or focus at a time, while backing up both the original clipboard and foreground app PID beforehand. Window activation matches `AXStandardWindow` by exact PID and case-sensitive title, **excludes any window currently holding an open sheet (`count of sheets > 0`)**, picks the **largest-area window** when duplicate titles exist, and verifies the focused element is an enabled **`AXTextArea`**.
2. **Layer 2 · Pre-paste double check (`beforePaste`), never destroying drafts**: Before pressing `⌘V`, Hikoo verifies two things—the target input **must be completely empty** (even half a sentence left in there immediately aborts with **`DRAFT_PRESENT`** so your work is never overwritten), and the clipboard must still match the expected payload byte-for-byte (any mid-flight change halts with **`CLIPBOARD_CHANGED`**).
3. **Layer 3 · Post-paste focus re-check + exact UTF-8 match before submit + automatic cleanup**: After pressing `⌘V`, Hikoo waits 250ms and still refuses to hit Enter until it re-checks `focusedInput` to confirm focus never drifted to another control (drift halts with **`INPUT_FOCUS_CHANGED`**) and runs Objective-C `NSString isEqualToString:` to verify the pasted UTF-8 text is a 100% exact match (`INPUT_CHANGED` otherwise). Only when every single check turns green does it send `Return` or `Cmd+Enter`. Inside `finally`, it waits 350ms, restores your untouched clipboard, and returns focus straight back to your original foreground app.

Every prompt dispatched to a desktop IDE also carries a brief convention preamble reminding the IDE to report results back to the project group through its mounted Hikoo MCP (`send_message` / `write_doc` / `ack_message`).

## 3. Three Platform Boundaries We Should Be Upfront About {#platform-boundaries}

1. **Desktop AX dispatch is currently macOS-only**: It relies on **Accessibility** and **Automation** permissions under System Settings → Privacy & Security; Windows and Linux do not yet support `desktop-ax` UI dispatch (WorkBuddy / WorkBuddy AI running via bundled headless CLI over a gateway is not affected by this limit).
2. **Standard desktop IDE AX dispatch is one-way**: Hikoo delivers and submits tasks safely, but never scrapes private IDE chat bubbles—meaning it cannot directly read back IDE chat history or interrupt a turn mid-flight; results flow back through the Hikoo MCP mounted inside the IDE.
3. **Strict guardrails by design**: Because of the iron "never paste over drafts, never paste without focused input" rule, keep your target Cursor or Zed window open with a clean prompt box before dispatching. If you occasionally see `DRAFT_PRESENT` or `NO_FOCUSED_INPUT`, that's the guardrail saving you from an accidental misfire.

**As AI Has Written** has no interest in forcing you off the tools that already feel like extensions of your hands—it wants to be the **local collaboration hub that respects your existing workflow**. The entire external MCP bridge and all 8 desktop adapters are open source across the [main Hikoo repo](https://github.com/hikoohq/hikoo) and [market-of-ai](https://github.com/hikoohq/market-of-ai). Grab a build from the [download page](/download/) to take it for a spin, and if you want to add another desktop client or harden a guardrail, tap the bottom-right **Feedback** popover or open a PR—let's keep building this bridge together!
