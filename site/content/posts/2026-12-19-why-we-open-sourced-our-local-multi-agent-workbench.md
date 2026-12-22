---
slug: why-we-open-sourced-our-local-multi-agent-workbench
date: 2026-12-19
category: engineering
reading_min: 6
cover: /assets/showcase/path-standalone-day.webp
cover_alt_zh: 命途（Path of AI）独立窗口实景：纯人物身份与底层账号解耦、统一顺序池与额度监控
cover_alt_en: Path of AI standalone desktop window: persona-decoupled identities, unified sequential pools, and quota monitoring
title_zh: 为什么我们把内部多 AI 研发流开源为一座本地优先的桌面工作台
title_en: Why We Open-Sourced Our Internal Multi-Agent Engineering Workflow as a Local-First Workbench
summary_zh: 从一线研发里的三个反直觉追问出发，复盘 Hikoo 为什么放弃封闭全家桶与云端托管，选择开放目录 ~/.hikoo、编排 38 引擎、六应用模块化拆解与真实岗位情景评测。
summary_en: Starting from three counterintuitive lessons in daily engineering, we share why Hikoo chose open ~/.hikoo formats, 38-engine orchestration, six modular apps, and real-world scenario evaluation over closed cloud monoliths.
---

Hikoo 最初并不是一个面向大众规划的商业软件，而是我们团队在日常研发交付中为了解决自己的摩擦，一点点长出来的内部工作流。当我们决定把整套流程整理成开源桌面工作台发布时，回头看塑造它形态的，其实是三个在一线工程里反复撞见的真实问题。

## 追问一：跑分越高的模型，协作体感就一定越出色吗？ {#question-benchmarks}

在长时间跨代码仓交付中，我们很快观察到一个和榜单直觉相反的事实：基准测试排名第一的模型，未必在所有真实岗位里都是最顺手的搭档。

真实工程从来不是单轮答题竞赛，它考验的是**修改边界感、多轮上下文纪律、对既有代码风格的尊重以及遇到不确定性时的沟通默契**。架构推演、局部缺陷修复、日志排障、交互审查与长文沉淀各自要求不同——让同一个模型以同一种提示词包打天下，反而经常出现「过度发散」或「改坏边界」的隐性返工。

这直接促使我们在 [如AI所书（As AI Has Written）](/as-ai-has-written/) 中把单窗口对话改造成**分席位的项目组协作桌**，并用 [命途（Path of AI）](/path-of-ai/) 把纯人物角色与底层引擎账号解耦：让合适的模型坐进合适的席位，而不是把所有工作押注在单一榜单冠军上。

## 追问二：必须始终追最贵或最新发布的模型吗？ {#question-cost-cadence}

第二个一线教训与成本和节奏有关。并非每一项日常巡检、文案整理或回归检查都需要动用最高单价的旗舰模型；更隐蔽的成本在于，每次第一时间追逐新版本发布，团队都要重新磨合它的输出习惯与工具调用边界，反而打断原本稳定的交付节奏。

因此我们在内部逐渐形成了一套更务实的编排习惯：

- **按场景分层配置**：核心架构与高风险修改配稳健主力模型，批量检索与轻量梳理配高性价比路线，离线草稿直接走本机离线推理模型。
- **把容灾交给网关而非人工**：当主力线路撞上 `429` 限流或超时波动时，由 [万径通（Gate of AI）](/gate-of-ai/) 在本机后台自动完成跨协议换路，再叠加项目组席位的顺序账号池替补链，让长任务不再半途断片。
- **用真实场景衡量综合性价比**：顺着这个追问，我们推出了公开透明的 [情景评测理念](/eval/) 与 [评测大厅](https://hikoohq.com/eval)，用真实多步协作任务替代纸面跑分，把「稳不稳、顺不顺手、花多少钱」摊在台面上看。

## 追问三：为什么选择「接入与编排」，而非重造底层引擎？ {#question-orchestration}

基础大模型与一线 AI 编程终端正处于极高速的演进期，汇集了整个行业最密集的算力与工程投入。我们很清楚自己不该在底层推理或代码终端上重复造轮子。

更健康的分工是尊重底层基础设施的持续突破，把全部精力聚焦在**贴近业务现场的协作、隔离与组织层**：

- 通过开放契约接入 **38 个官方 Harness 适配器** 与 **48 个模型供应商预设**，让底层引擎每前进一步，整套协作流程自动受益。
- 通过 **友AI之馆（Library of AI）** 的 Git Worktree 与 APFS CoW 零拷贝隔离，以及 **AI之手（Hand of AI）** 的按场景插件包，解决多任务并行时的硬盘膨胀、上下文污染与误删风险。
- 通过 **AI的回响（Echoes of AI）** 100% 只读归档与知识库「**忆庭**」，把每次跨引擎排查的教训沉淀成你本机硬盘上的开放 Markdown，不再随着关闭聊天窗口而归零。

![AI之手（Hand of AI）独立窗口实景：统一收纳 Skill 与 MCP，按场景折包启动并跨引擎链接共用](/assets/showcase/hand-standalone-day.webp)

![AI的回响（Echoes of AI）独立窗口实景：100% 单向只读归档、跨引擎毫秒检索与可编辑交接单](/assets/showcase/echoes-standalone-day.webp)

> [!TIP]
> 真正的本地优先意味着控制权不外包：即便未来某一天你决定换掉官方的某一款插件，你的 `~/.hikoo` 目录、原位 Git 仓库、原生 AI 历史记录与三层 Markdown 知识库依然 100% 完好可读。

## 为什么要彻底模块化并向社区开源？ {#why-open-source}

工作现场千差万别，没有任何一支团队能替所有人设计出唯一正确的 AI 工作流。把整套内部流程拆成 1 座主工作台 + 5 款可独立安装的小工具，再配合开放规范与 [开源市场](https://hikoohq.com/market)，正是为了让你能够按需取用、自由替换、温和 Fork。

如果你也在探索如何让多个 AI 在本地可靠地协作、接力与沉淀经验，欢迎翻开 [说明书](/docs/) 试跑 `v0.1.3`，也欢迎在 GitHub 与我们一起打磨下一代开放协作工作台。

<!-- lang:en -->

Hikoo did not begin as a commercial product spec. It grew organically inside our team to remove daily friction from real software delivery. When we prepared the workflow for open-source release, we realized its architecture had been shaped by three counterintuitive questions we ran into week after week.

## Question 1: Does a Higher Benchmark Score Guarantee Better Collaboration? {#question-benchmarks}

Over months of cross-repository delivery, we observed a pattern that contradicted leaderboard intuition: the top-ranked model on synthetic benchmarks is not always the best teammate for a given seat.

Real engineering is not a single-shot puzzle. It depends on **scope discipline, multi-turn context hygiene, respect for existing conventions, and clear handoffs when ambiguity appears**. Architecture design, targeted bug fixes, log forensics, black-box UX review, and technical writing each reward different strengths. Forcing one model and one prompt to wear every hat often introduces subtle regressions and unnecessary churn.

That observation led us to build seat-based project groups in [As AI Has Written](/as-ai-has-written/) and decouple personas from credentials in [Path of AI](/path-of-ai/)—putting the right engine in each seat rather than betting everything on a single leaderboard rank.

## Question 2: Must You Always Chase the Most Expensive or Newest Release? {#question-cost-cadence}

The second lesson was about cost and cadence. Routine verification, recap drafting, and targeted audits rarely need the priciest flagship tier. Even more costly is the hidden drag of chasing every release on day one: teams spend hours relearning a model's formatting habits and tool boundaries, stalling an otherwise steady delivery rhythm.

Instead, we settled on a pragmatic operating discipline:

- **Match Tiers to Scenarios**: Reserve high-reasoning seats for architecture and high-risk refactors, route lightweight tasks to fast value models, and keep offline drafts on local offline inference models.
- **Automate Failover Locally**: Let [Gate of AI](/gate-of-ai/) handle `429` limits and `5xx` hiccups via silent cross-protocol failover on `127.0.0.1`, paired with seat-level sequential account pools so long tasks never stall mid-run.
- **Evaluate in Real Scenarios**: Following this thread led directly to our [Scenario Eval Philosophy](/eval/) and live [Eval Portal](https://hikoohq.com/eval)—judging reliability, handoff smoothness, and total cost on realistic multi-step work instead of static scores.

## Question 3: Why Orchestrate Local Engines Instead of Building One From Scratch? {#question-orchestration}

Foundation models and frontline AI coding harnesses evolve at breakneck speed, backed by enormous industry investment. Rebuilding another proprietary coding runtime from scratch made little sense.

A cleaner division of labor respects rapid upstream progress while focusing deeply on **coordination, isolation, and local ownership**:

- Openly orchestrate **38 official Harness adapters** and **48 provider presets** so every upstream improvement flows straight into your existing workflow.
- Eliminate disk bloat, prompt clutter, and cleanup accidents using APFS CoW zero-copy worktrees in [Library of AI](/library-of-ai/) and session-scoped tool packs in [Hand of AI](/hand-of-ai/).
- Preserve hard-won lessons across engines with 100% read-only indexing and **Yiting** Markdown distillation in [Echoes of AI](/echoes-of-ai/), ensuring knowledge never evaporates when a window closes.

![Hand of AI standalone desktop window: session-scoped Skill and MCP packs shared via links across engines](/assets/showcase/hand-standalone-day.webp)

![Echoes of AI standalone desktop window: 100% read-only archiving, cross-engine full-text search, and editable handoff briefs](/assets/showcase/echoes-standalone-day.webp)

> [!TIP]
> True local-first software keeps ownership on your disk: even if you swap out any official Hikoo plugin tomorrow, your `~/.hikoo` directory, in-place Git repos, native AI histories, and three-layer Markdown knowledge base remain 100% intact and readable.

## Why Modular Open Source? {#why-open-source}

No single team can prescribe one rigid AI workflow for every engineer. Splitting our internal stack into one flagship workbench plus five standalone tools—connected through open formats and the [Open Marketplace](https://hikoohq.com/market)—lets you adopt one piece at a time, fork templates gently, and replace any part freely.

If you are building your own multi-agent engineering practice on local hardware, dive into the [User Guide](/docs/) with `v0.1.3` and join us on GitHub to keep refining an open, modular desktop workbench together.
