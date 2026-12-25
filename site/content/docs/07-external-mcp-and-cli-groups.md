---
slug: external-mcp-and-cli-groups
group: advanced-security
order: 70
title_zh: 外部客户端 MCP 接入与 Herdr 风格 CLI 组实战
title_en: External Client MCP & Herdr-Style CLI Groups in Practice
summary_zh: 开启本地 opt-in 外部客户端 MCP，将 Claude Desktop 与 Claude Code CLI 接入 Hikoo 7 个标准工具派活与旁观审批，并在主工作台用 Herdr 风格自由分屏 CLI 组混排终端、AI CLI 与独立 Worktree。
summary_en: Enable local opt-in External Client MCP to dispatch and approve tasks from Claude Desktop or Claude Code CLI via 7 standard tools, and orchestrate mixed shells, AI CLIs, and isolated Git worktrees in Herdr-style split CLI Groups.
---

这一章聚焦 Hikoo 在 `v0.1.6`–`v0.1.7` 落地的两项高频实战能力：用**本地 opt-in 外部客户端 MCP**把你最顺手的 Claude Desktop / Claude Code CLI 变成统筹前台，以及在主工作台左侧栏用 **Herdr 风格自由分屏 CLI 组**把普通终端、AI CLI 与单格独立 Worktree 编排到同一画幅中。

## 外部客户端接入 Hikoo（MCP）：把外部 Claude 变成统筹台 {#external-mcp-overview}

很多开发者日常已经习惯在官方 **Claude Desktop** 或 **Claude Code CLI** 里和 AI 聊需求、做统筹，不希望为了派活给本机的 Codex、Gemini CLI 或其他 Hikoo 身份而反复切换客户端。Hikoo 为此提供了一座**默认关闭（opt-in）的本地 stdio MCP 桥接**：你继续在熟悉的前台对话，把 Hikoo 当作可观测的本地多模型派活、隔离执行与审批工作台。

这套桥接从设计上守住四条硬边界：

- **绝不触碰外部凭据**：Hikoo 只通过本地 stdio 接收标准 MCP 工具调用，不读取 Claude Desktop 或 Claude Code 的账号、Token 与 API 密钥。
- **保护既有项目组现场**：外部派发只允许投递至**未绑定项目组的独立工作区**，避免外部客户端误闯多 AI 项目组群聊。
- **全过程透明可控**：所有外部派发的任务、实时回合消息与待审批/提问状态，都会直接呈现在 Hikoo 左侧栏的 **「外部派发」（`External Dispatch`）** 分区，随时点开旁观或拍板。
- **即关即停、断连止损**：在设置里关闭开关后立即拒绝新的外部调用；若外部客户端的 stdio 连接意外断开，Hikoo 会自动中止挂起的阻塞等待。

### 三步开启与一键复制接入配置 {#external-mcp-setup}

1. 打开 Hikoo 主工作台，依次进入 **设置 → 常规与对话 → 外部客户端接入（MCP）**（`Settings → General & Chat → External Clients (MCP)`）。
2. 开启 **「允许本机外部 MCP 客户端调用 Hikoo 身份执行任务」**，等待状态徽章变为 **「已就绪」（`Ready`）**。此时 Hikoo 会自动在本机生成 stdio 桥接启动器：
   - macOS / Linux：`~/.hikoo/bin/hikoo-external-mcp`
   - Windows：`%USERPROFILE%\.hikoo\bin\hikoo-external-mcp.cmd`（启动器内部通过 `ELECTRON_RUN_AS_NODE=1` 桥接本机守护进程）
3. 在设置页直接点击 **「复制 JSON」** 或 **「复制命令」**，粘贴到对应外部客户端：

**Claude Desktop（JSON 配置）**

```json
{
  "mcpServers": {
    "hikoo": {
      "command": "/Users/<you>/.hikoo/bin/hikoo-external-mcp"
    }
  }
}
```

> [!NOTE]
> 在 Windows 上点击「复制 JSON」会自动生成 `"command": "cmd.exe"` 与 `"args": ["/c", "C:\\Users\\<you>\\.hikoo\\bin\\hikoo-external-mcp.cmd"]`，直接写入 `claude_desktop_config.json` 即可生效。

**Claude Code CLI（命令行接入）**

```bash
claude mcp add --transport stdio --scope user hikoo -- '/Users/<you>/.hikoo/bin/hikoo-external-mcp'
```

### 7 个标准 MCP 工具参考 {#external-mcp-tools}

接入完成后，外部客户端即可调用 Hikoo 暴露的 **7 个标准 MCP 工具**：

| 工具名 | 性质 | 关键参数 | 作用与返回要点 |
| --- | --- | --- | --- |
| `list_identities` | 只读 | 无参 | 列出可供外部客户端调度的 Hikoo 身份与独立本机引擎（含可用状态与默认模型能力） |
| `list_workspaces` | 只读 | 可选 `includeArchived` | 列出本机工作区，并标识哪些独立工作区可接受外部派发 |
| `dispatch_task` | 写入 / 调度 | 必填 `workspaceId`、`prompt`；新建线程必填 `identityId` 或 `harnessId` 二选一；可选 `threadId`、`title`、`clientName`、`permissionMode`、`workspaceIsolation`、`wait`、`timeoutSeconds`（`1–300`） | 向独立工作区派发新任务或按 `threadId` 续接既有接力线程；返回 `userSeq` 与最新快照，可通过比对 `userSeq` 与 `latestReplyAnchorSeq` 精确识别排队回合对应的回复 |
| `get_task` | 只读 | `workspaceId`、`threadId` | 读取任务当前状态（`active` / `idle` / `waiting_approval` / `archived`）、最新回复与挂起的审批或提问 |
| `wait_task` | 只读（阻塞等待） | `workspaceId`、`threadId`；可选 `timeoutSeconds`（`1–300`） | 阻塞等待线程进入 `idle` 或停在 `waiting_approval`（例如触发 `ask_user` 询问），超时或完成时返回最新线程快照 |
| `list_tasks` | 只读 | 可选 `workspaceId`、`externalOnly`、`includeArchived`、`limit`（`1–100`） | 按最近更新时间倒序列出接力或外部派发任务 |
| `stop_task` | 幂等停止 | `workspaceId`、`threadId` | 立即停止当前活跃回合并清空该线程排队中的后续回合 |

### 实战示例：外部 Claude 统筹，给 Hikoo 里的 Codex 派活并旁观审批 {#external-mcp-walkthrough}

假设你正在 Claude Desktop 或 Claude Code CLI 里梳理一份后端改动，想把实现与单测交给 Hikoo 里配好额度池的 Codex 身份执行，同时自己留在桌面端实时盯着进度与审批：

1. **探测身份与目标工作区**：你在外部 Claude 对话里直接说「看看 Hikoo 里有哪些可用身份和工作区，把订单退款修复交给 Codex 跑单测」。Claude 先调用 `list_identities` 与 `list_workspaces`，确认目标 Codex 身份就绪且选中的是未绑定项目组的独立工作区。
2. **派发隔离任务**：外部 Claude 调用 `dispatch_task`，传入 `workspaceId`、`identityId`、`prompt`，并按需开启 `workspaceIsolation: true`（在独立副本中施工）或 `wait: true` 等待当前回合结果。
3. **在「外部派发」实时旁观与拍板**：任务一经发出，Hikoo 左侧栏 **「外部派发」** 分区会立刻出现运行气泡（如 `1 运行` / `1 待审批`）。点开即可像看本地会话一样实时旁观每一步文件修改与命令输出；如果 Codex 触发了 `ask_user` 询问或权限审批，线程进入 `waiting_approval`，你直接在 Hikoo 桌面端拍板回复即可继续推进。
4. **回传锚点结果或紧急叫停**：外部 Claude 通过 `wait_task` / `get_task` 比对 `userSeq` 与 `latestReplyAnchorSeq` 拿到本次派活的准确回复摘要；如果发现方向跑偏，随时可由外部 Claude 调 `stop_task`（或在 Hikoo 界面内点停止）立刻止损。

## Herdr 风格自由分屏 CLI 组实战 {#cli-groups-overview}

日常研发往往一边开着 `pnpm dev` 或测试观察进程，一边并行跑着两三个 AI CLI。Hikoo 不再把终端塞进角落里的独立抽屉，而是直接收编进主工作台左侧五分区侧栏的 **「CLI 组」（`CLI Groups`）** 分区：

- **开箱即用与多组分类**：内置默认 **「快速终端组」（`Quick Terminals`）**，也可以按仓库或任务随时新建多个命名 CLI 组，配合侧栏排序放在最顺手的位置。
- **最多 8 格自由二叉树分屏**：单个 CLI 组最多容纳 **8 个窗格**（`MAX_CLI_GROUP_PANES = 8`），支持一键选用 **单格（`Single`）**、**左右双屏（`2 Columns`）**、**上下双屏（`2 Rows`）**、**四宫格（`2×2 Grid`）** 四种初始预设，之后可对任意一格继续向右或向下拆分。
- **拖拽调比与一键复位**：任意分屏分割线支持在 `15%–85%` 区间平滑拖拽调整比例；**双击分割线**即可一键还原 `50/50`。

### AI CLI 与普通终端混排、留格不塌与单格 Worktree {#cli-groups-worktrees}

- **AI 身份 CLI 与普通命令行自由混排**：同一组网格里，左边可以开两格 **AI 身份 CLI（`AI Identity CLI`）** 分别跑 Claude Code 和 Codex，右边放两格 **普通终端（`Plain Shell`）** 跑本地服务与单测。点击或悬停 AI 窗格顶栏徽章，可速览当前 AI 引擎、模型来源（本地默认 / 账号池 / 网关）、生效目录与已挂载工具快照。
- **留格不塌布局**：当某一格的进程自然结束（显示 **「已退出」**）或手动停止（显示 **「未启动」**）时，原窗格位置保持稳固、绝不挤塌相邻终端的排版。你可以在该格内就地选择 **一键重跑（`Rerun`）**、**续接上次会话（`Resume Session`）**、**配置窗格（`Configure Pane`）**，或者显式点击 **关掉这格（`Close Pane`）** 回收版面。
- **单格独立 Git Worktree 与目录写边界**：在窗格配置中，可以为单格勾选 **「为这格单独建一个 Worktree（防同仓多 AI 并行覆盖）」**，由底层 [友AI之馆](/docs/modular-tools/#library-of-ai) 自动拉出隔离分支；若需更严苛的目录防误写保护，还可勾选 **「限制仅可写入当前目录（默认关闭）」**，在 macOS 上通过 **Seatbelt**、在 Linux 上通过 **Bubblewrap (`bwrap`)** 强制锁住写入边界。

> [!NOTE]
> **跨平台运行说明**：macOS 与 Linux 直接在主工作台内嵌分屏运行全部终端窗格；Windows 端会自动提供清晰的 **外部终端模式**，支持对单个窗格独立拉起，或一键将整组配置唤起至外部终端窗口执行。

### CLI 组常用快捷键速查 {#cli-groups-shortcuts}

| 快捷键 / 操作 | 对应动作 | 说明 |
| --- | --- | --- |
| `⌘/Ctrl + Alt + D` | 向右拆格 / 新增窗格（`Split Right` / `Add Pane`） | 在当前聚焦窗格右侧拆出新格（上限 8 格） |
| `⌘/Ctrl + Alt + Shift + D` | 向下拆格（`Split Down`） | 在当前聚焦窗格下方拆出新格 |
| `⌘/Ctrl + Alt + Enter` | 放大当前窗格 / 还原原布局（`Zoom Pane` / `Restore Layout`） | 全画幅专注当前终端，其余窗格在后台持续运行不中断 |
| `⌘/Ctrl + Alt + [` / `]` | 前后切换窗格焦点（`Switch Panes`） | 无需伸手摸鼠标，在多格之间顺序跳转输入焦点 |
| 双击分屏分割线 | 还原 `50/50` 比例 | 快速恢复相邻两格的均分宽度或高度 |

<!-- lang:en -->

This chapter walks through two hands-on capabilities shipped across Hikoo `v0.1.6`–`v0.1.7`: turning Claude Desktop or Claude Code CLI into your front desk via **local opt-in External Client MCP**, and orchestrating plain shells, AI CLIs, and per-pane Git worktrees inside **Herdr-style split CLI Groups**.

## External Client MCP: Use Claude Desktop or Claude Code as Your Front Desk {#external-mcp-overview}

If you already love discussing requirements in official **Claude Desktop** or **Claude Code CLI**, you should not have to abandon that habit just to delegate coding or testing runs to local Codex, Gemini CLI, or other Hikoo identities. Hikoo ships an **opt-in (default-off) local stdio MCP bridge** so you can keep your preferred front desk while using Hikoo as an observable multi-model dispatch, isolation, and approval workbench.

Four hard boundaries govern the bridge by design:

- **Zero External Credential Access**: Hikoo only accepts standard MCP tool calls over local stdio—it never reads accounts, OAuth tokens, or API keys from Claude Desktop or Claude Code.
- **Project Groups Stay Protected**: External dispatch is permitted only into **standalone workspaces that are not bound to a project group**, preventing outside clients from intruding on multi-AI group chats.
- **Full Desktop Observability**: Every externally dispatched thread, turn stream, and approval prompt appears live inside the **External Dispatch** section of Hikoo's left sidebar.
- **Instant Cutoff & Disconnect Abort**: Toggling the switch off immediately rejects new external calls, and dropping the stdio connection aborts any pending wait automatically.

### Enable in Three Steps & Copy Ready-Made Config {#external-mcp-setup}

1. Open Hikoo and go to **Settings → General & Chat → External Clients (MCP)**.
2. Turn on **Allow local external MCP clients to dispatch tasks to Hikoo identities** and confirm the status badge turns **Ready**. Hikoo writes a local stdio bridge launcher automatically:
   - macOS / Linux: `~/.hikoo/bin/hikoo-external-mcp`
   - Windows: `%USERPROFILE%\.hikoo\bin\hikoo-external-mcp.cmd` (internally bridges to the local daemon via `ELECTRON_RUN_AS_NODE=1`)
3. Click **Copy JSON** or **Copy Command** on the settings card and paste into your client:

**Claude Desktop (JSON Config)**

```json
{
  "mcpServers": {
    "hikoo": {
      "command": "/Users/<you>/.hikoo/bin/hikoo-external-mcp"
    }
  }
}
```

> [!NOTE]
> On Windows, clicking **Copy JSON** generates `"command": "cmd.exe"` and `"args": ["/c", "C:\\Users\\<you>\\.hikoo\\bin\\hikoo-external-mcp.cmd"]` ready to drop straight into `claude_desktop_config.json`.

**Claude Code CLI (Command)**

```bash
claude mcp add --transport stdio --scope user hikoo -- '/Users/<you>/.hikoo/bin/hikoo-external-mcp'
```

### Reference: The 7 Standard MCP Tools {#external-mcp-tools}

Once connected, external clients gain access to **7 standard MCP tools** exposed by Hikoo:

| Tool | Kind | Key Parameters | Behavior & Return Highlights |
| --- | --- | --- | --- |
| `list_identities` | Read-only | None | Lists dispatchable Hikoo identities and standalone local engines with availability and default model capabilities |
| `list_workspaces` | Read-only | Optional `includeArchived` | Lists local workspaces and marks which standalone workspaces accept external dispatch |
| `dispatch_task` | Write / Dispatch | Required `workspaceId`, `prompt`; new threads require either `identityId` or `harnessId`; optional `threadId`, `title`, `clientName`, `permissionMode`, `workspaceIsolation`, `wait`, `timeoutSeconds` (`1–300`) | Starts a new task or continues an existing thread via `threadId` in a standalone workspace; returns `userSeq` plus the latest snapshot so callers can match queued turns against `latestReplyAnchorSeq` |
| `get_task` | Read-only | `workspaceId`, `threadId` | Returns current thread state (`active` / `idle` / `waiting_approval` / `archived`), latest reply, and any pending approval or question |
| `wait_task` | Read-only (Blocking) | `workspaceId`, `threadId`; optional `timeoutSeconds` (`1–300`) | Blocks until the thread reaches `idle` or pauses at `waiting_approval` (such as an `ask_user` prompt), returning the latest snapshot on completion or timeout |
| `list_tasks` | Read-only | Optional `workspaceId`, `externalOnly`, `includeArchived`, `limit` (`1–100`) | Lists relay and externally dispatched threads ordered by most recently updated |
| `stop_task` | Idempotent Stop | `workspaceId`, `threadId` | Stops the active turn immediately and clears any queued follow-up turns on that thread |

### Walkthrough: External Claude Dispatches to Codex in Hikoo with Live Approval {#external-mcp-walkthrough}

Suppose you are scoping a backend fix in Claude Desktop or Claude Code CLI and want a Codex identity configured with Hikoo's quota pool to implement and test it while you monitor approvals on desktop:

1. **Discover Identities & Workspaces**: Tell Claude to check available Hikoo identities and standalone workspaces, then send the refund fix and test run to Codex. Claude calls `list_identities` and `list_workspaces` to pick a ready Codex identity and an eligible standalone workspace.
2. **Dispatch in Isolation**: Claude calls `dispatch_task` with `workspaceId`, `identityId`, and `prompt`, optionally enabling `workspaceIsolation: true` (isolated worktree copy) or `wait: true` to await the turn result.
3. **Watch & Approve in External Dispatch**: The moment the call lands, a live badge (`1 running` / `1 waiting approval`) appears under **External Dispatch** in Hikoo's left sidebar. Click in to watch edits and terminal output in real time; if Codex triggers an `ask_user` prompt or permission check (`waiting_approval`), answer or approve right inside Hikoo.
4. **Read the Anchored Reply or Stop Instantly**: Claude receives the exact reply matched by `userSeq` and `latestReplyAnchorSeq` via `wait_task` / `get_task`—or invokes `stop_task` (just like clicking Stop in Hikoo) if the run drifts off course.

## Herdr-Style Split CLI Groups in Practice {#cli-groups-overview}

Real engineering sessions routinely run a dev server or test watcher alongside two or three AI CLIs. Rather than hiding terminals in a detached drawer, Hikoo folds them directly into the **CLI Groups** section of the main five-section sidebar:

- **Ready Out of the Box**: Includes a built-in **Quick Terminals** group, and you can create as many named CLI Groups as you like and drag the section anywhere in the sidebar.
- **Free Binary-Tree Splits up to 8 Panes**: Each CLI Group supports up to **8 panes** (`MAX_CLI_GROUP_PANES = 8`) with four starter layouts—**Single**, **2 Columns**, **2 Rows**, and **2×2 Grid**—and arbitrary right/down splits on any pane.
- **Smooth Resize & Instant Reset**: Drag any divider between `15%` and `85%`, or **double-click a divider** to snap right back to `50/50`.

### Mix AI CLIs & Plain Shells, Non-Collapsing Panes & Per-Pane Worktrees {#cli-groups-worktrees}

- **Mix AI Identity CLIs and Plain Shells**: Run **AI Identity CLI** panes (such as Claude Code and Codex) side by side with **Plain Shell** panes running servers, logs, or test suites. Hover or click an AI pane's header badge to inspect its engine, model source (local default / account pool / gateway), active directory, and mounted tools snapshot.
- **Non-Collapsing Pane Grid**: When a process finishes (**Exited**) or stops (**Not Started**), its slot stays anchored without collapsing neighboring panes. From inside the slot you can click **Rerun**, **Resume Session**, **Configure Pane**, or explicitly **Close Pane** when you want the space back.
- **Per-Pane Git Worktrees & Directory Write Guards**: In any pane's configuration, toggle **Create a dedicated Worktree for this pane** so [Library of AI](/docs/modular-tools/#library-of-ai) isolates parallel edits on the same repository. You can also opt into **Restrict writes to current directory (off by default)**, enforced by **macOS Seatbelt** and **Linux Bubblewrap (`bwrap`)**.

> [!NOTE]
> **Cross-platform behavior**: macOS and Linux run split terminal panes inline inside the main workbench. On Windows, Hikoo automatically provides a clear **External Terminal Mode** that launches individual panes or an entire group into external terminal windows in one click.

### CLI Groups Keyboard Shortcuts {#cli-groups-shortcuts}

| Shortcut / Action | Command | Effect |
| --- | --- | --- |
| `⌘/Ctrl + Alt + D` | Split Right / Add Pane | Splits a new pane to the right of the focused pane (up to 8 panes) |
| `⌘/Ctrl + Alt + Shift + D` | Split Down | Splits a new pane below the focused pane |
| `⌘/Ctrl + Alt + Enter` | Zoom Pane / Restore Layout | Expands the focused pane to full canvas while other panes keep running in the background |
| `⌘/Ctrl + Alt + [` / `]` | Switch Panes | Cycles keyboard focus across panes without touching the mouse |
| Double-click split divider | Reset to `50/50` | Restores equal width or height between two adjacent panes |
