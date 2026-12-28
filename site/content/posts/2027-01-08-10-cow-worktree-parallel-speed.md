---
slug: 10
hidden: true
date: 2027-01-08
kind: article
category: social
reading_min: 8
title_zh: 十几个 AI 同时改同一个仓库，怎么做到秒级开工不打架？
title_en: How Do a Dozen AI Agents Edit the Same Repo in Seconds Without Colliding?
summary_zh: 拆解《如 AI 所书》背后如何解决多 AI 并行开发的磁盘与隔离难题：基于 APFS / Linux reflink 的四步 6 并发批量 CoW Worktree 加速、带内部绝对软链自动改写的依赖缓存零拷贝同步，以及能揪出跨卷与 .git 指针坑的建仓体检器。
summary_en: "How As AI Has Written solves disk bloat and isolation for parallel multi-AI coding: a four-step, 6-way concurrent batched CoW Worktree pipeline on APFS and Linux reflink, zero-copy dependency cache syncing with automatic internal symlink rewriting, and a pre-flight workspace inspector that catches cross-volume traps and .git pointer pitfalls."
---

在[《如 AI 所书》](/as-ai-has-written/)里跑起一支 17 席双方向旗舰研发组，或者在 CLI 组四宫格里并排开 4 个 AI 编程终端同时改一个仓库，很快就会碰上一件跟大模型智商完全无关、却极其劝退的物理难题：

**怎么让这么多 AI 同时动手，既不互相踩脚，又不用等上五分钟还把硬盘塞爆？**

如果大家挤在同一个目录里干活，根本没法玩——前端席位刚改了一半组件还没提交，后端席位顺手跑个格式化脚本或切一下分支，未提交代码直接打成一锅粥。

那老老实实用 `git worktree` 给每个席位建独立工作树行不行？行，但真拿几万个文件的大仓试一次你就懂了：原生 `git worktree add` 逐个解压检出文件慢得让人发困；更要命的是，建完的 Worktree 里没有 `node_modules`、没有 `.venv`、也没有编译缓存。十几个 AI 每人重新 `pnpm install` 或 `uv sync` 一遍，光等依赖装完咖啡都凉了，512 GB 的 SSD 也能被瞬间吃掉几十个 G。

为了把“秒级开工、几乎零增量占盘、绝不互相串改”同时做到位，我们把这堆底层脏活全都收进了《如 AI 所书》内置的[「友 AI 之馆（Library of AI）」](/library-of-ai/)里。今天把背后最关键的三板斧拆开讲透。

## 一、四步并发批量 CoW：把 Git Worktree 检出从“等泡面”压进秒级 {#four-step-batched-cow}

现代文件系统（macOS 的 APFS、Linux 上的 Btrfs / XFS）都支持 **Copy-on-Write（写时复制，简称 CoW）**——克隆文件时只复制元数据指针，底层磁盘数据块先共享，直到某一边真正修改文件才单独写新块。速度几乎是瞬时的，增量占盘几乎为零。

但把 CoW 用在 Git Worktree 上，千万不能图省事直接把原仓库整目录 `cp -c` 一把梭。原工作树可能正停在别的分支上、可能有未提交的脏修改、甚至 `.gitattributes` 或磁盘实际换行符（EOL）跟新检出预期不一致——盲拷过去，新 Worktree 刚建完就是一身假 `modified`，后续 AI 一看 `git status` 全懵了。

我们在 `git.ts` 和 `worktree-cow.ts` 里，把整个加速拆成了严丝合缝的四步流水线：

```text
Step 1 精准体检与分流：比对 HEAD 与目标分支 ls-tree + 本地脏文件 + ls-files --eol / .gitattributes
Step 2 空壳挂树：git worktree add --no-checkout（只建 Worktree 元数据骨架，不落文件内容）
Step 3 6 并发批量 CoW：仅对干净且完全一致的已跟踪文件分批执行 APFS cp -c / Linux --reflink=always
Step 4 索引对齐 + 补检差异：git read-tree HEAD → 仅差异文件走 checkout-index → update-index --refresh 验真
```

这里面藏着三个挺磨人的工程细节：

1. **连隐藏的换行符漂移都要抓出来**：有时候 `git status` 报某个文件是干净的，但它磁盘上的真实换行符其实和重新检出结果不一致。所以第一步专门多跑了一条 `git ls-files -v --eol -z`，逐个核对索引与工作树的 EOL 属性；只要发现 `.gitattributes` 有差异或本地改动，就果断放弃 CoW、退回标准 Git 检出——**正确性永远排在速度前面**。
2. **6 并发、每批 200 文件 / 64 KiB 参数上限**：如果几万个文件逐个起子进程 `cp`，进程创建开销能把 CoW 省下来的时间全赔光；全塞进一条命令又会撞上操作系统的 `ARG_MAX` 参数长度上限。`cloneWorktreeFiles` 先按目标父目录归组，再按**每批最多 200 个文件且命令行字节不超过 64 KiB** 切片，以 **6 并发**批量下发 `cp -c -P -p`（macOS APFS）或 `cp --reflink=always -P -p`（Linux）。克隆完还会补查只读文件权限补上可写位（`0o200`）；Linux 上如果 GNU `cp` 遇到不支持 reflink 的文件系统，还会主动清理可能残留的空目标文件，并把剩余文件无缝交回 `checkout-index` 兜底。
3. **只检出差异，最后强制刷验索引**：假设你要从 `main` 拉一个新开发分支给席位开工，99.8% 的文件跟原仓库完全一样，全走 CoW 瞬时克隆，最后只有那 0.2% 真正有差异的文件通过 `git checkout-index --stdin -z` 从 Git 对象库落盘，跑完 `git update-index --refresh` 确认零漂移即可开工。

这里必须先把平台边界摊在明面上，绝不夸大：

| 操作系统 | 文件系统支持 | 实际加速机制 | 降级行为 |
| --- | --- | --- | --- |
| **macOS** | 同卷 APFS（启动前用 `df -T apfs` 校验） | `apfs-clonefile`（`cp -c`） | 跨卷或非 APFS 自动退化为 `standard-copy` |
| **Linux** | 同卷支持 reflink 的文件系统（如 Btrfs / XFS） | `linux-reflink`（`COPYFILE_FICLONE_FORCE` / `--reflink=always`） | ext4 等不支持卷自动清理并退化为 `standard-copy` |
| **Windows** | **暂未实现 ReFS CoW** | 标准检出 / `standard-copy` | **全程自动、透明降级**，摘要中如实写明 `fallbackReason`，绝不报错阻断 |

## 二、依赖缓存零拷贝同步：顺手拆除 pnpm / `.venv` 里的软链炸弹 {#zero-copy-dep-cache}

光把源码文件秒级克隆出来只解决了一半——没有 `node_modules` 或 Python `.venv`，AI 根本跑不动单测和类型检查。

所以在创建成员 Worktree 时，你可以配置 `clonePaths`（未跟踪依赖缓存目录列表）。系统在同步前先过三道关：

- **只许拷未跟踪缓存**：先用 `git ls-files` 核查，只要路径里包含 Git 已跟踪文件就直接拒绝，不让缓存同步和 Git 版本控制互相打架。
- **暂存目录原子落地**：`cowClone` 先把目录克隆到同父目录下的临时路径 `.hikoo-clone-<uuid>`，全成功才原子 `rename` 到目标位置，中途失败自动清场，绝不留下半截损坏的 `node_modules`。
- **内部绝对符号链接自动改写（`inspectSourceSymlinks`）**：这是我们自己踩过最隐蔽的坑。现代包管理器（比如 pnpm 或 Python 虚拟环境 `.venv`）经常会在依赖目录里埋**指向原仓库路径的绝对符号链接**。如果直接原样拷进新 Worktree，看起来依赖都有了，但一跑脚本，解析软链后其实又指回了老仓库，甚至触发目录越界。

`inspectSourceSymlinks` 会在克隆前整树扫一遍所有符号链接：

- 坏链（broken symlink）或逃逸出允许边界、指向 `.hikoo` 禁止目录的越界软链——**直接拦停拒绝**；
- 目标明明就在当前依赖目录内部、只是写成了绝对路径的软链——**自动记录进 `SymlinkRewrite` 改写清单**，等 CoW 克隆到暂存目录后，统一改写成指向新副本内部的相对符号链接。

这样一来，几个 G 的 `node_modules` 和 `.venv` 既能靠 CoW 几乎秒拷且零增量占盘，又断绝了和原仓库藕断丝连的隐患。

## 三、建仓体检器与双模式隔离：连“你存错盘导致 CoW 失效”都提前帮你揪出来 {#workspace-inspector-and-modes}

最后回到更早一步：你刚把本地项目接进《如 AI 所书》建工作区的那一刻。

团队平时有两种完全不同的心理预期：老手习惯直接原地干活、少搬文件；面对陌生大重构或高风险实验时，又希望能把原仓完好留着，让 AI 在一份彻底隔离的副本里放手折腾。因此建仓时提供两种模式：

- **`in-place`（原地零搬迁登记）**：原地登记已有仓库，不动原目录布局，日常多席位并行时直接拉独立 Worktree 隔离；
- **`isolated-copy`（CoW 隔离副本）**：把源仓库通过 CoW 克隆进工作区受管目录。这里顺手做了一个非常关键的防互污动作——克隆完验证 `.git` 自包含之后，**代码会强制删除副本里的 `.git/worktrees` 注册目录**。如果不删它，新副本里的 Git 元数据还记着原仓库挂着的那些 Worktree，两边稍微一操作就会互相打架。

而在真正点下“创建”之前，**建仓体检器（`inspectTargets`）** 会在几百毫秒内提前排完四类常见坑：

1. **防套娃重叠**：自动拦截与已登记工作区重叠（`TARGET_ALREADY_REGISTERED`）、与系统/用户受保护目录重叠（`TARGET_PROTECTED`），多选目录时自动标出聚合父目录与 Monorepo 嵌套冲突，免得父子仓叠罗汉。
2. **拒绝 `.git` 指针坑**：如果你在 `isolated-copy` 模式下误选了一个本身只是 Git Worktree 或子模块的目录（它的 `.git` 是个文本指针文件而不是完整目录），体检器立刻拦停报 `TARGET_GIT_POINTER`，提醒你改选完整仓库或切回原地模式。
3. **跨卷侦测与同卷推荐（把 CoW 真用起来！）**：这是很多人不知道的冷知识——哪怕你 Mac 上插了块同样格式化为 APFS 的外置 SSD，**只要源仓库和工作区存放目录不在同一块卷上（`srcStat.dev !== parentStat.dev`），操作系统就无法执行 CoW，只能被迫退化成全量慢速拷贝**。体检器会自动比对设备号 `dev`：一旦侦测到跨卷，不但直接亮出跨卷警告，还会沿目录树向上找到源仓库所在卷的挂载根，帮你挑选并**推荐一个同卷可写的工作区存放目录**，点一下就把跨盘慢复制变成同盘秒级 CoW。

## 顺嘴补一句与坦诚边界 {#closing-and-boundaries}

回头看，让十几个 AI 在同一仓库里秒级开工不打架，靠的并不是什么玄学，而是一连串贴着文件系统和 Git 底层脾气扣出来的苦功夫：能用 CoW 就绝不全量傻拷，有属性漂移就老实回退标准检出，有跨卷就提前提醒同盘，有绝对软链就改写回相对路径，有 Windows 没实现 ReFS CoW 就坦荡透明降级。

整套多仓登记、建仓体检与 CoW Worktree 引擎都来自[「友 AI 之馆（Library of AI）」](/library-of-ai/)。它在《如 AI 所书》里每天默默撑着所有项目组和 CLI 组并行开工；如果你平时只习惯开单个仓库、或者只是想找个顺手的桌面工具集中管理电脑上那一堆 Git 仓库和 Worktree，也可以单独装一个独立的《友 AI 之馆》小窗使用。

如果你在超大 Monorepo、特殊符号链接或者 Linux 不同文件系统下用这套流程撞见了任何怪毛刺，欢迎直接去 [GitHub 提 Issue](https://github.com/hikoohq/hikoo/issues)——多 AI 并行这条路上的坑，我们一起一个个填平。

<!-- lang:en -->

Spin up a 17-seat dual-track flagship dev group in [As AI Has Written](/as-ai-has-written/)—or open a 4-pane CLI grid with four coding agents hacking on the same repository side by side—and you will quickly hit a very physical bottleneck that has nothing to do with model IQ:

**How do you let a dozen AI agents edit the same repo simultaneously without stepping on each other's toes, waiting five minutes to start, or filling up your SSD?**

Letting everyone share one working directory is a non-starter: the frontend seat is halfway through refactoring a component when the backend seat runs a formatter or switches branches, turning uncommitted changes into a pileup.

Okay, so give each seat its own `git worktree`, right? Sure—until you try it on a real repo with tens of thousands of files. Vanilla `git worktree add` decompressing and checking out files one by one takes long enough to make you drowsy. Worse, a fresh worktree arrives with no `node_modules`, no `.venv`, and no build cache. Having a dozen agents each re-run `pnpm install` or `uv sync` lets your coffee go cold and chews through tens of gigabytes on a 512 GB SSD in minutes.

To nail "launch in seconds, near-zero extra disk usage, and zero cross-contamination" all at once, we packed all of that low-level plumbing into [Library of AI](/library-of-ai/), built right inside As AI Has Written. Here are the three big engineering tricks underneath.

## 1. Four-Step Concurrent Batched CoW: Cutting Git Worktree Checkouts From Minutes to Seconds {#four-step-batched-cow}

Modern filesystems—APFS on macOS, Btrfs and XFS on Linux—support **Copy-on-Write (CoW)**. Cloning a file only duplicates metadata pointers while sharing the underlying data blocks until one side actually writes a change. It finishes almost instantaneously and consumes near-zero extra disk space.

Applying CoW to Git Worktrees, however, is definitely *not* as simple as running `cp -c` across your repo directory. The source worktree might be sitting on a different branch, holding uncommitted edits, or carrying `.gitattributes` and on-disk line endings (EOL) that disagree with a clean checkout. Blindly copying it leaves the new worktree covered in phantom `modified` files, thoroughly confusing every AI that runs `git status`.

Inside `git.ts` and `worktree-cow.ts`, we split the speedup into a tight four-step pipeline:

```text
Step 1 Inspect & partition: compare HEAD vs target ls-tree + local dirty files + ls-files --eol / .gitattributes
Step 2 Attach empty shell:  git worktree add --no-checkout (create worktree metadata without writing files)
Step 3 6-way batched CoW:   run APFS cp -c / Linux --reflink=always ONLY on clean, identical tracked files
Step 4 Align & fill diffs:  git read-tree HEAD → checkout-index only diff files → update-index --refresh to verify
```

Three gritty engineering details make this hold up in real repos:

1. **Catching hidden EOL drift**: Sometimes `git status` swears a file is clean even though its on-disk line endings differ from what a fresh checkout would write. Step 1 explicitly runs `git ls-files -v --eol -z` to compare index and working-tree EOL attributes file by file. If `.gitattributes` differs or has local edits, we bail on CoW immediately and fall back to a standard Git checkout—**correctness always outranks speed**.
2. **6-way concurrency, capped at 200 files / 64 KiB per batch**: Spawning a separate `cp` subprocess per file across tens of thousands of files burns away every millisecond CoW saved; shoving everything into one command trips the OS `ARG_MAX` limit. `cloneWorktreeFiles` groups files by destination parent directory, slices batches to **at most 200 files and 64 KiB of argument bytes**, and dispatches up to **6 concurrent workers** running `cp -c -P -p` (macOS APFS) or `cp --reflink=always -P -p` (Linux). Afterward it restores write permissions (`0o200`) on read-only cloned files; on Linux, if GNU `cp` hits a filesystem without reflink support, it cleans up any empty stub files left behind and smoothly hands the remaining paths to `checkout-index`.
3. **Diff-only checkout plus mandatory index verification**: Branching off `main` for a seat typically means 99.8% of files are identical to the source repo and clone instantly via CoW; only the 0.2% that truly differ get materialized from the Git object store via `git checkout-index --stdin -z`, followed by `git update-index --refresh` to confirm zero drift before the agent starts work.

Let's lay the platform boundaries straight on the table—no hand-waving:

| OS | Filesystem Support | Acceleration Mechanism | Fallback Behavior |
| --- | --- | --- | --- |
| **macOS** | Same-volume APFS (verified pre-flight via `df -T apfs`) | `apfs-clonefile` (`cp -c`) | Cross-volume or non-APFS automatically falls back to `standard-copy` |
| **Linux** | Same-volume reflink-capable filesystem (e.g. Btrfs / XFS) | `linux-reflink` (`COPYFILE_FICLONE_FORCE` / `--reflink=always`) | Non-reflink volumes like ext4 clean up and fall back to `standard-copy` |
| **Windows** | **ReFS CoW not yet implemented** | Standard checkout / `standard-copy` | **Fully automatic, transparent fallback**—reports `fallbackReason` honestly in the summary, never blocks with an error |

## 2. Zero-Copy Dependency Cache Sync: Defusing Symlink Bombs in pnpm and `.venv` {#zero-copy-dep-cache}

Cloning source code in seconds is only half the battle—without `node_modules` or a Python `.venv`, your agents still can't run unit tests or type checks.

When spinning up a member worktree, you can list untracked dependency caches in `clonePaths`. Before syncing a single byte, three gates run:

- **Untracked caches only**: `git ls-files` verifies the path first. If a configured directory contains any Git-tracked files, it is rejected outright so cache syncing never wrestles with Git.
- **Atomic staging**: `cowClone` clones into a sibling staging path `.hikoo-clone-<uuid>`, atomically `rename`s it into place only when the entire copy succeeds, and sweeps up on failure so you never inherit a half-baked `node_modules`.
- **Automatic internal absolute-symlink rewriting (`inspectSourceSymlinks`)**: This was the sneakiest bug we hit ourselves. Modern package managers like pnpm and Python's `.venv` routinely plant **absolute symlinks pointing back into the original repo path**. Copy them verbatim into a new worktree and everything *looks* ready—until a script resolves those links straight back into the source repo or triggers a boundary escape.

Before cloning, `inspectSourceSymlinks` sweeps every symlink in the tree:

- Broken symlinks—or symlinks escaping allowed boundaries or pointing into forbidden `.hikoo` directories—are **hard-rejected on the spot**.
- Absolute symlinks whose resolved target actually sits inside the dependency directory itself are recorded in a `SymlinkRewrite` plan, and right after CoW finishes into staging, rewritten into relative symlinks pointing safely inside the new copy.

The result: multi-gigabyte `node_modules` and `.venv` trees clone in a blink with near-zero extra disk usage, completely severed from the source repo.

## 3. Pre-Flight Workspace Inspector & Dual Isolation Modes: Catching Cross-Volume Traps Early {#workspace-inspector-and-modes}

Stepping one stage earlier: the moment you bring a local repo into As AI Has Written to create a workspace.

Developers tend to fall into two very different moods. Veterans often want to work right where the repo already sits without moving files around; for scary refactors or wild experiments, you want the original untouched while agents roam inside a completely isolated clone. So workspace creation offers two modes:

- **`in-place`**: Registers your existing repository in place without shifting directories, spinning up isolated worktrees per seat as parallel agents come online.
- **`isolated-copy`**: CoW-clones the source repo into a managed workspace directory. Here we execute one crucial anti-contamination step: right after confirming the cloned `.git` is self-contained, **the code forcibly deletes `.git/worktrees` inside the copy**. Skip that step, and the clone's Git metadata still points at the original repo's worktrees—guaranteed cross-repo trouble the moment either side runs a Git command.

And before you even click "Create," our **pre-flight workspace inspector (`inspectTargets`)** spends a few hundred milliseconds flagging four classic traps:

1. **Nested & overlapping directory guardrails**: Blocks overlaps with already-registered workspaces (`TARGET_ALREADY_REGISTERED`) or protected OS/user directories (`TARGET_PROTECTED`), and flags aggregate parent folders or nested monorepo conflicts when multi-selecting folders so repos don't stack on top of each other.
2. **Rejecting `.git` pointer traps**: If you pick a directory in `isolated-copy` mode that is actually just a Git worktree or submodule (where `.git` is a text pointer file rather than a full directory), the inspector halts with `TARGET_GIT_POINTER` and advises selecting the full repository or switching to `in-place`.
3. **Cross-volume detection & same-volume recommendation (actually unlocking CoW!)**: Here is a piece of filesystem trivia that surprises a lot of people—even if you plug an APFS-formatted external SSD into your Mac, **whenever the source repo and workspace directory live on different volumes (`srcStat.dev !== parentStat.dev`), the OS cannot run CoW and silently degrades into a slow full copy**. The inspector compares device IDs (`dev`): the instant it spots a cross-volume pair, it surfaces a warning, walks up the source repo's mount root, and **recommends a writable workspace folder on the exact same volume**—turning a slow cross-drive copy into instant same-volume CoW in one click.

## A Quick Closing Note & Honest Boundaries {#closing-and-boundaries}

Looking back, getting a dozen AI agents to launch on the same repo in seconds without colliding isn't magic—it's a stack of unglamorous details tuned to how Git and filesystems actually behave: use CoW whenever safe, drop back to standard checkout at the first hint of attribute drift, warn about cross-volume copies before they happen, rewrite internal absolute symlinks to relative paths, and degrade transparently on Windows where ReFS CoW isn't wired up yet.

This whole multi-repo registry, pre-flight inspector, and CoW Worktree engine comes from [Library of AI](/library-of-ai/). Inside As AI Has Written, it quietly keeps every project group and CLI grid spinning up in parallel—and if you just want a tidy standalone desktop companion for managing your machine's Git repositories and worktrees, you can install Library of AI on its own too.

If you run this pipeline on a giant monorepo, exotic symlinks, or an unusual Linux filesystem and hit any weird edges, drop us an issue on [GitHub](https://github.com/hikoohq/hikoo/issues)—we'll squash the edge cases of parallel multi-AI coding together, one by one.
