---
slug: 12
hidden: true
date: 2027-01-12
kind: article
category: engineering
reading_min: 5
title_zh: 误删分支、手抖清脏代码、悬空工具“诈尸”？盘点《如 AI 所书》的防手抖护栏
title_en: Deleted a Dirty Branch or Revived a Zombie Tool Reference? Six Anti-Fat-Finger Guardrails in As AI Has Written
summary_zh: AI 干活快、开发者手也快，真出事故往往不是模型笨，而是清理旧工作区、删 Worktree 或改工具配置时“手抖一下”。盘点藏在《如 AI 所书》与底层工作区/工具库里最救命的 6 个防手抖设计。
summary_en: When AI moves fast and your fingers move faster, real disasters rarely come from a dumb model—they come from one slip while cleaning an old workspace, pruning worktrees, or tweaking tool configs. Here are the six life-saving anti-fat-finger guardrails built into As AI Has Written and its underlying workspace and tool engines.
---

用[《如 AI 所书》](/as-ai-has-written/)高强度跑了几个月多 AI 协作，我们自己复盘下来发现一个挺反直觉的事实：真把人吓出一身冷汗的研发事故，大多数时候并不是 AI 写错了某段业务逻辑，而是**AI 干活太快、开发者手也太快**——项目刚收尾准备清理旧工作区、顺手删几个废弃 Worktree、在文件面板改两行配置，或者随手新建一个工具，手抖多点一下，半天心血或者老项目组的配置就差点一起遭殃。

为了专治这些每天都会撞见的“手滑瞬间”，我们在《如 AI 所书》底层的[「友 AI 之馆（Library of AI）」](/library-of-ai/)和[「AI 之手（Hand of AI）」](/hand-of-ai/)里，悄悄立起了 6 道最救命的防手抖护栏。

## 1. 7 分类冒泡清理规划器：深层有脏代码，父目录自动锁死 {#bubble-up-cleanup-planner}

旧工作区清理（`workspace-cleanup.ts`）先把资产拆成 **7 大类**（隔离克隆仓、克隆资料、临时与构建、文档、原地挂载仓、其他文件、`.hikoo` 聊天归档）。最核心的是 **`rollUpProtection` 自底向上冒泡保护**：扫描从最深层往父级滚雪球核查——只要深处藏着锁定 Worktree（`WORKTREE_LOCKED`）、脏代码、受保护原仓或活跃会话，保护标记就会一路冒泡锁死父目录并取消默认勾选。

执行时还强校验 `planRevision` 乐观锁（期间文件 inode、Git 状态或会话一变即报 `CLEANUP_PLAN_CHANGED` 重检），**脏 Git 改动**与 **`.hikoo` 聊天归档**必须分走双独立确认。

## 2. `0700` 隔离区事务回收：先验 `(dev, ino)` 再删，失败回滚 {#transactional-quarantine-cleanup}

清理临时与构建产物绝不直接原地 `rm -rf`。`artifacts.ts` 与 `artifact-move.ts` 先在 `.hikoo` 下校验并建好仅当前用户可读写的 **`0700` 隔离区**；搬移每项前先双验源目录、隔离目录与目标条目的 **`(dev, ino)` 身份**（拒绝符号链接），原子移入隔离区确认身份无漂移再抹除。任一步擦除失败，立刻把暂存条目**原路移回回滚**，不留半截残局。

## 3. 进回收站两步令牌拦停：活跃成员与兄弟 Worktree 硬拒 {#two-step-trash-token-guard}

工作区文件栏删除走系统废纸篓，依然立着两道门神：工作区有活跃会话、接力线程/子 Agent 工作树（`ACTIVE_SESSION` / `RELAY_ACTIVE`），或待删仓还挂着兄弟 Worktree（`HAS_OTHER_WORKTREES`）及锁定树，**直接硬拦截**；波及未提交/未推送的脏 Git 改动时，会抛出 `GIT_DIRTY_CONFIRM_REQUIRED` 并签发绑定路径集合与 Git 修订快照的 `confirmToken`，必须带回令牌完成两步确认才放行。

## 4. 加固 Git 执行器 + 行内编辑双检 SHA-256 ETag 与 inode {#hardened-git-and-inline-edit}

防陌生仓库藏恶意钩子：`git.ts` 给应用发起的**每一条** Git 命令强制注入 `-c core.hooksPath=/dev/null -c core.fsmonitor=false`，直接让仓库钩子和文件监控器熄火。

防人机并发覆盖：文件面板行内编辑（`workspace-files.ts`，限 512 KiB 内纯 UTF-8 文本）读文件时签发 **SHA-256 `etag`**；保存时用 `O_EXCL | O_NOFOLLOW` 先写临时文件并 `sync()`，原子 `rename` 前**重读目标双检 inode 身份与 SHA-256 `etag`**——只要你打字期间 AI 刚好改过这文件，立刻报 `FILE_CONFLICT` 停手，绝不默默覆盖 AI 的改动。

## 5. `seatCoverage` 逐席位沙箱审计：不给虚假安全感 {#seat-coverage-sandbox-audit}

开了工作区内核沙箱（macOS Seatbelt / Linux Bubblewrap），并不等于所有席位都锁牢了——桌面端 GUI 引擎（`desktop_app`）或未适配沙箱启动的引擎并不能套进程级内核边界。`seatCoverage` 把项目组每个席位逐行摊开审计：一眼看清谁是真锁住的 **`enforced`**，谁因为 `desktop_app`、`adapter_unadapted`、`platform_unsupported` 或手动开了 `full_machine` 而未受写边界保护。

## 6. 悬空工具“诈尸”拦截 & MCP `ENOENT` 三类根因分诊 {#dangling-tools-and-enoent-triage}

最后两招藏在管 Skill 与 MCP 的「AI 之手（Hand of AI）」里：

- **防悬空引用“诈尸”**：你删过一个叫 `release-bot` 的旧工具，但老组合里还留着它的失效引用；日后新建同名工具时，`confirmDanglingCombinations` 会扫遍全部组合，命中悬空引用直接以 `TOOL_DANGLING_COMBINATIONS` 弹窗拦截，必须勾选确认才放行，防止老组合悄悄把新工具“诈尸”注进项目组。
- **MCP `ENOENT` 三类分诊**：Node 启 stdio MCP 失败常只抛冷冰冰的 `ENOENT`。`ui.mcp.preview` 捕获后会自动分辨三种真凶：**① `chdir` 或 `cwd` 工作目录不存在**；**② `command` 里误带空格参数**（报 `MCP_PREVIEW_INVALID_COMMAND` 提示拆进 `args`）；**③ 可执行文件真不在 `PATH`**（报 `MCP_COMMAND_NOT_FOUND`）。

## 写在最后 {#closing-thoughts}

实话实说，没有任何一套软件护栏能防住一个人铁了心在终端里手敲 `rm -rf`，桌面工具也绝不该去扮演居高临下的家长。这 6 道减速带的意义很朴素：在每天高强度写代码、切分支、清工作区、配工具的琐碎瞬间里，把那些最容易因为一念之差踩进去的暗坑提前标亮、该急刹车时稳稳踩住。

这 6 道护栏全部内置在《如 AI 所书》里，也随独立的[《友 AI 之馆》](/library-of-ai/)与[《AI 之手》](/hand-of-ai/)小窗提供。你在日常用下来还踩过哪些“一不小心就会手抖踩雷”的场景？欢迎直接丢进 [GitHub Issue](https://github.com/hikoohq/hikoo/issues)，我们接着往里补。

<!-- lang:en -->

After months of hammering on multi-AI collaboration inside [As AI Has Written](/as-ai-has-written/), we looked back at our own near-misses and noticed something counterintuitive: the heart-stopping moments almost never came from an AI hallucinating business logic. They happened because **the AI moves fast and the developer's fingers move faster**—wrapping up a sprint to clean an old workspace, pruning a few stray worktrees, tweaking two lines in the file pane, or spinning up a quick tool—one stray click away from wiping half a day's work or quietly poisoning an old squad's config.

To catch those everyday slip-ups before they bite, we quietly built six life-saving anti-fat-finger guardrails into [Library of AI](/library-of-ai/) and [Hand of AI](/hand-of-ai/) underneath As AI Has Written.

## 1. The 7-Category Bubble-Up Cleanup Planner: Dirty Code Deep Down Locks the Parent {#bubble-up-cleanup-planner}

Before deleting anything, workspace cleanup (`workspace-cleanup.ts`) sorts every asset into **7 categories** (isolated clones, cloned reference materials, temp & build artifacts, docs, in-place mounted repos, other files, and `.hikoo` chat archives). The centerpiece is **`rollUpProtection` bottom-up bubbling**: the scanner walks from the deepest leaves upward—if anything tucked deep inside holds a locked worktree (`WORKTREE_LOCKED`), dirty Git changes, a protected original repo, or an active session, protection bubbles all the way up to lock the parent directory and clear its default checkbox.

Execution also enforces a `planRevision` optimistic lock (if any inode, Git state, or session changes while you're deciding, it bails with `CLEANUP_PLAN_CHANGED` and re-scans), and **dirty Git changes** and **`.hikoo` chat archives** require two separate, independent confirmations.

## 2. Transactional `0700` Quarantine Cleanup: Verify `(dev, ino)` First, Roll Back on Failure {#transactional-quarantine-cleanup}

Cleaning temp and build artifacts never runs a blind in-place `rm -rf`. `artifacts.ts` and `artifact-move.ts` first verify and prepare a user-only **`0700` quarantine directory** inside `.hikoo`. Before moving any item, they double-check the **`(dev, ino)` identity** of the source directory, quarantine folder, and target entry (flatly rejecting symlinks), atomically move the entry into quarantine, verify zero identity drift, and only then wipe it. If any step fails mid-erase, staged items are **moved straight back to their original paths**, leaving no half-deleted wreckage behind.

## 3. Two-Step Trash Token Guard: Hard Blocks on Active Seats and Sibling Worktrees {#two-step-trash-token-guard}

Deleting from the workspace file tree sends items to the OS Trash, yet still posts two bouncers at the door: if a workspace has active sessions, live relay/sub-agent worktrees (`ACTIVE_SESSION` / `RELAY_ACTIVE`), or a target repo still has sibling worktrees (`HAS_OTHER_WORKTREES`) or locked trees attached, it **hard-blocks immediately**. If the deletion touches uncommitted or unpushed Git changes, it raises `GIT_DIRTY_CONFIRM_REQUIRED` and issues a `confirmToken` bound to the exact path set and Git revision snapshot—you have to send that token back in a second step before anything moves.

## 4. Hardened Git Runner + Inline Edit Double-Check with SHA-256 ETag and Inode {#hardened-git-and-inline-edit}

To keep untrusted repos from firing malicious hooks, `git.ts` injects `-c core.hooksPath=/dev/null -c core.fsmonitor=false` into **every single** Git command launched by the app, shutting repo hooks and file monitors down cold.

To prevent human-vs-AI overwrite races, inline editing in the file panel (`workspace-files.ts`, capped at 512 KiB pure UTF-8 text) stamps every read with a **SHA-256 `etag`**. On save, it writes a temp file with `O_EXCL | O_NOFOLLOW`, calls `sync()`, and right before the atomic `rename` **re-reads the target to double-check both inode identity and SHA-256 `etag`**. If an AI edited that file while you were typing, it immediately stops with `FILE_CONFLICT` rather than silently trampling the AI's work.

## 5. Per-Seat `seatCoverage` Sandbox Audit: Zero False Sense of Security {#seat-coverage-sandbox-audit}

Turning on the kernel workspace sandbox (macOS Seatbelt / Linux Bubblewrap) doesn't magically lock down every seat—desktop GUI engines (`desktop_app`) or adapters not yet wired for sandbox launch cannot be wrapped in a process-level kernel boundary. `seatCoverage` audits the squad row by row so you see the plain truth at a glance: which seats are genuinely **`enforced`**, and which ones remain outside the write boundary due to `desktop_app`, `adapter_unadapted`, `platform_unsupported`, or an explicit `full_machine` override.

## 6. Zombie Tool Reference Interception & Three-Way MCP `ENOENT` Triage {#dangling-tools-and-enoent-triage}

The final two tricks live inside Hand of AI, where Skills and MCPs are managed:

- **Stopping zombie tool references**: say you deleted an old tool named `release-bot`, leaving a stale reference sitting in an old Combination. Months later, you create a brand-new tool with the same name. `confirmDanglingCombinations` scans every Combination; if it hits a dangling reference, it blocks creation with `TOOL_DANGLING_COMBINATIONS` until you explicitly check the box—preventing legacy Combinations from silently resurrecting and injecting your brand-new tool into live squads.
- **Three-way MCP `ENOENT` triage**: when Node fails to spawn a stdio MCP, all it usually throws back is a cryptic `ENOENT`. `ui.mcp.preview` catches it and diagnoses the three real culprits automatically: **1) missing `chdir` or `cwd` working directory**; **2) arguments accidentally stuffed inside `command` with spaces** (returns `MCP_PREVIEW_INVALID_COMMAND` nudging you to split them into `args`); or **3) the executable genuinely isn't on `PATH`** (returns `MCP_COMMAND_NOT_FOUND`).

## Final Thoughts {#closing-thoughts}

Let's be honest: no software guardrail can stop someone who is determined to type `rm -rf` in a terminal, and a desktop tool has no business lecturing you like a hall monitor. The point of these six speed bumps is much simpler: during the blur of coding, branching, cleaning workspaces, and wiring tools every single day, light up the hidden traps early and hit the brakes right when one slip would hurt.

All six guardrails ship built into As AI Has Written, as well as the standalone [Library of AI](/library-of-ai/) and [Hand of AI](/hand-of-ai/) mini-windows. Have another "one accidental click away from disaster" scenario you keep running into? Drop it into a [GitHub Issue](https://github.com/hikoohq/hikoo/issues) and we'll keep fortifying the rails.
