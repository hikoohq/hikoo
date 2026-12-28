---
slug: 13
hidden: true
date: 2027-01-13
kind: article
category: social
reading_min: 7
title_zh: 聊过的方案全散落在 5 个 CLI 里？把《如 AI 所书》的记忆接力与全机对话时光机串起来
title_en: Scattered Across Five AI CLIs? Connecting Memory Relay in As AI Has Written with a Local-First Time Machine
summary_zh: 昨天在 Claude Code 磨透了架构、前天在 Codex 排过线上报错，今天回到《如 AI 所书》却得当人肉复制机？本文拆解「AI 的回响」如何在后台温和只读地索引全机对话与群聊 MCP 通信、用并查集+拓扑排序串起不瞎猜合并的会话代际谱系、四种带防重发与防覆盖保护的续接交接姿势，以及它如何在幕后撑起项目组的 read_member_context 工作区硬隔离检索。
summary_en: "Hammered out an architecture in Claude Code yesterday, debugged a prod crash in Codex the day before, and now you're back in As AI Has Written playing human copy-paste machine? Here is how Echoes of AI quietly indexes local CLI histories and group-chat MCP traffic read-only, links strict lineage chains via Union-Find and topological sort without guesswork merges, offers four guarded resume and handoff modes, and powers workspace-isolated read_member_context retrieval under the hood."
---

写代码最让人挫败的时刻之一，就是给自己当人肉复制机：

之前在原版 Claude Code 里磨了一晚上的状态机方案，又在 Codex 终端里排掉了一个诡异的线上内存泄漏；今天回到[《如 AI 所书》](/as-ai-has-written/)打开项目组，想让后端 `大龙女` 和架构 `大圣女` 接着把两件事合起来落地——结果你得满硬盘翻终端日志，一段一段拷进聊天框。或者项目组某个席位跑久了自动换代重启，你想回头查一句“它上一代当时为啥把那段校验删了”，却无从下手。

这就是 **[「AI 的回响（Echoes of AI）」](/echoes-of-ai/)** 存在的理由。平时它安静地挂在《如 AI 所书》右侧书签里，明面上是全机只读对话时光机，暗地里则是托起整个项目组记忆接力的底座。

## 一、温和不抢风扇的全机只读索引器，连群聊 MCP 通信都搜得到 {#gentle-readonly-indexer}

做全机索引，最怕一开软件风扇就起飞，或者写坏原生 CLI 的日志文件。我们在后台索引器里把节奏卡得极克制：

- **避开冷启、小步让路**：启动后先延迟 **3 秒**把主界面让给冷启动；后台自动同步时**每批仅处理 10 条、批次之间间隔 250ms** 让出事件循环，攒够 5 批才合写一次磁盘；读不出来的坏文件自动进 **10 分钟冷却期**，绝不死循环狂扫硬盘。
- **手刷即刻抢占**：你点一下「手动同步」，索引器立刻通过 `AbortController` 中断后台慢扫，切到手动高优通道（每批 20 条、紧跟事件循环执行）先把你的检索诉求跑完，完事再恢复后台巡检。
- **100% 单向只读 +「仅缓存」兜底**：全程绝不往任何原生 CLI 目录写一个字节。哪怕你后来清理硬盘删掉了某个外部 CLI 的旧日志，只要那条会话进过 `~/.hikoo/echoes/index.json` 本地缓存，搜出来依然会亮着 **`仅缓存`** 徽标让你回读关键正文。

更贴近《如 AI 所书》的一个隐藏硬菜藏在全文提取逻辑里：**群聊里通过 MCP 说的话和写的文档，一样能一搜直达。**
在项目组里，成员发群消息、写编号文档、秘书起草群提案走的都是 `send_message`、`write_doc`、`propose_group_message` 的工具入参。普通文本索引器只看模型普通输出，压根搜不到群里的正式结论；我们专门解包这三类通信工具里的正文、标题、内容以及分段消息里的每一段，统统送进全文索引。不管是在群里拍过的板，还是写过的编号文档，一搜就出。

## 二、20 MB 换代与跨模型接力不断片：用并查集串起“绝不瞎猜”的代际谱系 {#deterministic-generation-lineage}

在《如 AI 所书》里，一个席位跑长任务难免会换代：改完工具重启、主力额度见底切顺位替补、或者会话文件涨到默认 **20 MB** 阈值（`maxFileSizeMb`）触发自动优雅换代。

很多工具为了把多段历史拼起来，会按“标题相似 / 同目录 / 时间接近”瞎猜合并，结果常常把风马牛不相及的两次排障揉成一团糊。我们在代际聚链里定下死规矩：**只认客观血缘，绝不做标题、目录或时间猜合并。**

- **项目组席位客观归脉**：同属一个工作区、同一个成员席位的历代记录，天然属于同一把椅子的前后任，按席位键稳稳归成一脉；
- **并查集（Union-Find）沿显式前驱建链**：其余独立与接力记录，严格只沿运行时写死的显式 `predecessorRecordId` 连边，并过防误合并守卫（必须同来源类型、接力必须同线程、外部原生记录不乱串边）；没有显式血缘的记录老老实实保持单条；
- **拓扑排序排定长幼**：每条链内部按前任到后任做拓扑排序（带环路安全的时间兜底），清清楚楚排成 `第 1 代 … 第 N 代（当前）`。

体验直接体现在两处：全机搜索先按完整谱系聚拢，挑出命中权重最高的一代合并去重，并在卡片上直接标明 **`命中第 N 代`**；点进详情页，顶部自带 **`会话世代`** 穿梭条，像翻连续剧一样从第 1 代切到第 N 代，翻完旧账点一下「回到最新代」瞬间归位。

## 三、找回上下文后的四种姿势：续聊、接管、跨引擎交接、一键入接力 {#four-ways-to-resume-and-handoff}

翻到旧记录后，我们针对不同去处打磨了四种续接方式，每种都藏着防踩坑保护：

| 你的目标 | 对应姿势 | 背后的防坑机制 |
| --- | --- | --- |
| 接着聊之前的 Hikoo 独立会话 | **续接独立会话** | 遇到流中断或回执不明时标出投递不确定性，绝不盲目自动重发导致双倍改代码 |
| 把原版 Claude Code / Codex 终端会话纳进 Hikoo | **接管原生 CLI 会话** | 匹配同引擎与原目录接管，并**原子迁移你之前打好的本地标签与备注**，整理心血零丢失 |
| 把 Claude Code 聊透的方案交给 GPT / Gemini 接着写 | **可编辑 Markdown 交接单** | 自动摘录最近 N 轮（默认 12 轮，1–50 轮可调，可选含工具调用）拼成可现场删改的交接单；自带编辑版本对账，**绝不让迟到的异步预览覆盖你刚手改的草稿** |
| 单 CLI 聊一半想拉多模型轮番上阵 | **一键转入多身份接力工作台（`toRelay`）** | 选好目标工作区，带着预载上下文直进《如 AI 所书》接力线程马上开干 |

另外服务端还设了一道状态机铁闸：如果你在「回响」里试图绕开群聊直接私聊续接某个《如 AI 所书》项目组成员，系统会直接拦住防打乱群状态机——要么回群里接着聊，要么走「跨身份交接」干干净净开一条新会话把上下文带走。

## 四、幕后撑起《如 AI 所书》项目组：两个高频 MCP 工具与 I-5 硬隔离 {#powering-group-memory-and-isolation}

在《如 AI 所书》群聊里，成员与组长天天都在悄悄调用两个神仙工具：**`read_member_context`** 和 **`search_member_context`**。当架构师 `大圣女` 跑满 20 MB 自动换代重启后，新上岗的这一代拿到的系统交接条里就写着前任 `recordId`，想确认前任排查过的边界细节？自己调 `read_member_context` 就能直接回读！

这两个工具的底层正是「AI 的回响」暴露给项目组的专属检索能力，并且卡死了 **I-5 工作区硬隔离**：接口白名单仅对宿主与官方《如 AI 所书》开放，且所有读取与搜索强制锁死在调用方所属的工作区之内，哪怕电脑里同时跑着十个项目组，A 组的组长或成员也绝对不可能越界窥探 B 组的任何历史记录。即便卸掉「回响」，《如 AI 所书》也备有兜底降级扫描保住基本可用，只是少了全机离线索引的毫秒级检索手感。

## 五、坦白局：它的清晰边界与独立单装 {#honest-boundaries-and-standalone}

- **它是只读对话时光机与交接台，不是“导出精装 PDF/ZIP”工具**：专注跨引擎索引、代际回溯、Markdown 交接单（以及配合忆庭整理开放 Markdown 笔记），不打包 PDF/ZIP 导出。
- **缓存克制保硬盘**：本地全文索引默认滚动保留近期 **500 条**、单条正文上限 **65,536 字符**；更早的对话依然完整留在原 CLI 目录里，绝不删改原文件。
- **单装也顺手**：暂时不想建多 AI 项目组？**[「AI 的回响（Echoes of AI）」](/echoes-of-ai/)同样支持独立单装一个小窗口**，当全机只读搜索器 + 跨 CLI 交接单生成器来用。

写代码最累的往往不是想新方案，而是把昨天想明白的事重新向另一个 AI 复述一遍。把散落在多个 CLI 和无数次换代里的记忆串起来，你终于可以告别当 AI 的人肉传话筒了。

<!-- lang:en -->

One of the most soul-crushing parts of building with AI is turning yourself into a human copy-paste machine:

You spent last night hammering out a state-machine design in standalone Claude Code, and the night before hunting down a bizarre prod memory leak inside a Codex terminal. Today you open your project squad in [As AI Has Written](/as-ai-has-written/) and want backend `Dragon` and architect `Grand Saintess` to merge both threads into shipped code—except now you're digging through terminal logs all over your disk, pasting chunks one by one into chat. Or a seat rolled over into a fresh generation after a long run, and you just want to check why the previous generation deleted a specific guard check, with no clean way to trace back.

That is why **[Echoes of AI](/echoes-of-ai/)** exists. On the surface, it sits quietly in the right-hand bookmark bar of As AI Has Written as a local-first, read-only conversation time machine. Underneath, it is the memory relay engine keeping the entire squad coherent across generations.

## 1. A Gentle, Fan-Friendly Local Read-Only Indexer—That Even Searches Group-Chat MCP Traffic {#gentle-readonly-indexer}

The classic horror of local indexing is opening an app and watching your laptop fans spin up to takeoff speed—or worse, corrupting native CLI log files. We tuned our background indexer to stay aggressively polite:

- **Zero cold-start steal, tiny yielding steps**: after launch, it waits **3 seconds** so the main UI finishes booting first. Background auto-sync processes **just 10 records per batch with a 250ms pause between batches** to yield the event loop, flushing to disk once every 5 batches. Unreadable or corrupted files automatically enter a **10-minute cooldown** instead of thrashing your SSD in an infinite retry loop.
- **Instant manual preemption**: hit "Sync Now" and the indexer cancels the slow background sweep via `AbortController`, shifting immediately into a high-priority manual lane (20 records per batch right on the event loop) to satisfy your search first before resuming background patrol.
- **100% read-only + "Cached Only" safety net**: it never writes a single byte back to any native CLI directory. Even if you later wipe an external CLI's old logs to reclaim disk space, any conversation already indexed in `~/.hikoo/echoes/index.json` still shows up in search with a **`Cached Only`** badge so you can read the core text back.

There is also a hidden gem built specifically for As AI Has Written inside our full-text extractor: **everything said or written via group-chat MCP tools is searchable straight out of the box.**
Inside a project squad, formal chat messages, numbered docs, and secretary proposals travel inside tool-call arguments for `send_message`, `write_doc`, and `propose_group_message`. Ordinary transcript indexers only scan plain model output and miss every official group decision completely. We unpack the bodies, titles, contents, and every individual segment of segmented messages from all three communication tools straight into the full-text index. Whether it was a final call in chat or a numbered design doc, one search lands right on it.

## 2. Surviving 20 MB Rollovers and Cross-Model Relays: Zero-Guesswork Lineage via Union-Find {#deterministic-generation-lineage}

Long-running seats in As AI Has Written inevitably roll over: restarting after mounting a new tool, failing over to a backup identity when quota runs dry, or hitting the default **20 MB** session-file threshold (`maxFileSizeMb`) for an automatic graceful generation handoff.

Plenty of tools try to stitch multi-part histories together by guessing on "similar titles, same folder, or close timestamps"—and end up mashing two completely unrelated debugging sessions into soup. Our lineage builder follows one strict law: **trust objective ancestry only; never guess-merge by title, directory, or clock.**

- **Objective grouping for squad seats**: every generation belonging to the same workspace and the same seat naturally shares one chair, grouped cleanly by seat key.
- **Union-Find along explicit predecessors**: standalone and relay sessions link strictly along the runtime-stamped `predecessorRecordId` edge, guarded by anti-false-merge checks (same source type, same relay thread, and never arbitrarily chaining external native logs). Records with no explicit lineage stay honestly standalone.
- **Topological sort for clear chronology**: inside each chain, predecessors sort into successors topologically (with a cycle-safe timestamp fallback), giving you a crisp `Gen 1 … Gen N (Current)` sequence.

You feel the payoff in two places: local search clusters results by complete lineage first, bubbles up the highest-scoring generation with deduplication, and badges the card with **`Matched Gen N`**. Open the detail view and a **`Session Generations`** scrubber sits right across the top—flip from Gen 1 through Gen N like episodes of a series, then click "Back to Latest" to snap right back.

## 3. Four Ways to Pick Up Where You Left Off: Resume, Take Over, Cross-Engine Handoff, and One-Click Relay {#four-ways-to-resume-and-handoff}

Once you find the thread you need, we built four continuation paths—each with its own guardrails baked in:

| Your Goal | Mode | Guardrails Under the Hood |
| --- | --- | --- |
| Pick up an earlier standalone Hikoo session | **Resume Standalone Session** | Flags delivery uncertainty if a stream drops or an ack goes missing—never blindly auto-resends and double-edits your code |
| Bring an original Claude Code / Codex terminal session into Hikoo | **Take Over Native CLI Session** | Matches the same engine and working directory, and **atomically migrates your existing local tags and notes** so none of your curation gets lost |
| Hand a design hashed out in Claude Code over to GPT or Gemini to implement | **Editable Markdown Handoff Brief** | Automatically excerpts the last N turns (default 12, tunable 1–50, optional tool calls) into a live-editable brief—with edit-version reconciliation so **a late async preview never overwrites edits you just typed** |
| Turn a solo CLI thread into a multi-model relay mid-flight | **One-Click Transfer to Multi-Identity Relay (`toRelay`)** | Pick the target workspace and drop straight into an As AI Has Written relay thread with preloaded context ready to go |

The server also locks one state-machine gate: if you try to bypass group chat from inside Echoes and DM-resume an active As AI Has Written squad member directly, the engine stops you before you can scramble the group state machine—either continue inside the group chat, or run a clean Cross-Identity Handoff into a brand-new session.

## 4. Behind the Curtain of As AI Has Written: Two Workhorse MCP Tools and I-5 Hard Isolation {#powering-group-memory-and-isolation}

Inside As AI Has Written group chats, squad members and the Group Lead quietly lean on two workhorse tools every day: **`read_member_context`** and **`search_member_context`**. When architect `Grand Saintess` hits 20 MB and rolls over into a fresh generation, the new generation's handoff banner arrives carrying her predecessor's `recordId`. Need to verify an edge case the previous generation checked? She calls `read_member_context` herself and reads it straight back.

Under the hood, both tools are powered by Echoes of AI's scoped retrieval interface—locked down by **I-5 workspace hard isolation**. The endpoint allowlist is restricted solely to the host and official As AI Has Written, and every read or search is strictly fenced inside the caller's own workspace. Even if you run ten project squads side by side on the same laptop, a lead or member in Squad A can never peek across the wall at a single record from Squad B. And even if you uninstall Echoes, As AI Has Written keeps a fallback scan so basic continuity still works—you just give up the millisecond local-index speed.

## 5. Candid Disclosure: Clear Boundaries and Standalone Mode {#honest-boundaries-and-standalone}

- **It is a read-only conversation time machine and handoff desk, not a fancy PDF/ZIP exporter**: it focuses on cross-engine indexing, generation playback, and Markdown handoff briefs (alongside open Markdown note curation), not bundled PDF/ZIP export packs.
- **Restrained local cache to respect your disk**: the local full-text index keeps a rolling window of the most recent **500 sessions** by default, capped at **65,536 characters** per body. Older conversations remain completely intact inside their original CLI directories—never touched or deleted.
- **Just as handy standalone**: not ready for a multi-AI squad yet? **[Echoes of AI](/echoes-of-ai/) also ships as a standalone mini-window** you can run purely as a local-first search bar and cross-CLI handoff generator.

The most exhausting part of coding isn't inventing a new solution—it's re-explaining yesterday's breakthrough to a brand-new AI window from scratch. Stitch together the memory scattered across five CLIs and countless rollovers, and you can finally stop playing human relay for your own models.
