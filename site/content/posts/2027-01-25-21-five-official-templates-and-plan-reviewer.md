---
slug: 21
hidden: true
date: 2027-01-25
kind: article
category: social
reading_min: 8
title_zh: "从 3 席快修到 17 席双轨旗舰：《如 AI 所书》的 5 套官方模板怎么选，新版异步高维审席 plan-reviewer 妙在哪？"
title_en: "From a 3-Seat Quickfix to a 17-Seat Dual-Track Flagship: Choosing Among the 5 Official Group Templates and Why the Async plan-reviewer Seat Changes the Game"
summary_zh: "改个小 Bug 或做纯前端重构，拉起十几席大群确实太重。本文实拆《如 AI 所书》AI 市集里的 5 套官方项目组模板选型地图（3 席快修 / 5 席前端 / 9 席后端 / 10 席全能 / 17 席双轨），重点揭秘新版新增的异步只读高维方案审核席 plan-reviewer 为何能既防方向走偏又不拖慢开工，以及写死在模板里的四条真实工程纪律。"
summary_en: "Spinning up a dozen AI seats just to fix a small bug or refactor a frontend is overkill. Here is our practical field guide to the 5 official project-group templates in As AI Has Written (from 3-seat quickfix to 17-seat dual-track flagship), why the new async read-only plan-reviewer seat catches architectural wrong turns without slowing anyone down, and the four hard-won engineering rules baked right into the templates."
---

第一篇分享发出后，评论区被问得最多的一句话几乎长得一模一样：“你们那套十几位 AI 开会写代码的阵仗看着挺过瘾，但我今天只想修个单点 Bug，或者做一轮纯前端重构——每次都拉十几席走三路审查加双裁判，是不是太重了？”

问得太实在了。我们自己天天拿《如 AI 所书》干活，也不可能改个按钮文案就吹响十几人的集结号。经过几个月真实工单打磨，我们把不同体量的阵型沉淀成了 **AI 市集里的 5 套官方项目组模板**，从 3 席一路阶梯扩展到 17 席；而且细心的朋友可能已经发现，新版的中大型 4 套模板，全都悄悄多出了 **1 个宝藏席位**。

今天就把 5 套模板怎么选、新版异步高维审席 `plan-reviewer` 妙在哪儿，一次拆透。

## 5 套官方模板选型地图：按体量对号入座 {#five-official-templates-map}

在《如 AI 所书》里，你既可以手动挑模板建组，也可以配合官方总控秘书模板（`neko-secretary`），直接把需求交给秘书，由她按改动范围实时继承对应正式模板建组。先看选型全景：

| 模板 ID | 席位 | 含 `plan-reviewer` | 审裁配置 | 适用场景 |
| --- | --- | --- | --- | --- |
| `hikoo-light-quickfix` | **3 席** | 无 | 组长跨厂商 diff 审验 + 按需黑盒样式走查 | 既定契约内字段透传、单点明确 Bug、轻量界面微调 |
| `hikoo-frontend-refactor` | **5 席** | 有 | 架构终验 + 无记忆黑盒样式实拍（免多空/裁判） | 官网改版、设计系统重构、共享组件抽离等纯前端专项 |
| `hikoo-backend` | **9 席** | 有 | 多头 + 空头无记忆 CR + 双常识裁判（免样式席） | 纯后端逻辑、存储协议、CLI 适配器修复、安全与并发治理 |
| `hikoo-fullstack` | **10 席** | 有 | 三路无记忆审查（多头/空头/样式）+ 双常识裁判 | 跨前后端协同、接口契约与交互并重的日常主力迭代 |
| `hikoo-dual-track` | **17 席** | 有 | 3 全局席 + 两条独立 7 席闭环（可横向扩至 N 轨） | 大型多模块并行开发、跨多仓协同改造、版本级迭代 |

每套模板不只是“增减人头”，里面都埋了针对该体量的护栏：

- **3 席轻量快修（`hikoo-light-quickfix`）**：由 `lead`（大肥鱼，`DeepSeek-V4.1-Flash-1214`，只定边界和做跨厂商 diff 审验，不改代码）+ `fullstack-dev`（猫猫，`Gemini 4 Neon`，全栈直改自测）+ **按需开机**的 `ux-reviewer`（氦猫猫，`Gemini Helium`，`stateless` 纯黑盒走查）组成。**没有界面改动时样式席直接停机零消耗**；但一旦改着改着发现需新定权限规则、数据迁移或并发恢复策略，受影响项必须停下，由组长报秘书升级选大组。
- **5 席前端重构（`hikoo-frontend-refactor`）**：砍掉纯后端和多空双审/双裁判，把预算聚焦在组件抽象与日夜/中英/窄屏实拍上。核心护栏是 **契约越界自动停项升级保护**——只要发现需要改动后端业务逻辑、存储或接口契约，只暂停受影响项，由前端交付复现与期望行为、组长报秘书拆单或转全栈组，**严禁在原组顺手偷改后端**。
- **9 席纯后端（`hikoo-backend`）与 10 席全能（`hikoo-fullstack`）**：纯后端组免配样式席，把常规方向派工与审裁组织（`track-lead`）交给响应飞快的大肥鱼，让架构师大圣女（`Claude Opus 5.6`）专注骨架、大龙女（`GPT-6.2 Sol`）专心写底层逻辑与单测；跨前后端则用工作室最高频的 10 席全能组，前后端并行 + 三路无记忆审查 + 双常识裁判双减，并开启泳道空闲监测（`lanes` 模式）。
- **17 席双方向旗舰（`hikoo-dual-track`）**：**3 个全局席**（`lead`、`architect`、`plan-reviewer`）加上**方向 1 / 方向 2 两条完全独立的 7 席闭环**（独立泳道、独立审裁池）。严守 **「各轨就绪 → 串行合流 → 联合回归 → 架构终验」** 顺序，共用联调实例实拍期间当值方向负责锁版本、另一轨不得覆盖。只要架构师拆得出低耦合模块，还能按 7 席/方向继续横向累加方向 3…N。

## 新版宝藏席位：异步高维方案审核 `plan-reviewer` 妙在哪？ {#async-plan-reviewer}

相比[第一篇](/posts/1/)的单方向 9 席 / 双方向 16 席，新版中大型 4 套模板全多出了 **`plan-reviewer`（技术方案审核 · 特大龙女 `GPT-6.3 Astra`，`read-only` · `stateless`）**。

这把椅子是被真实返工逼出来的。哪怕架构师水平很高，一旦钻进具体需求，思维也容易自然收窄到“怎么把眼前功能做完”。我们真踩过几次坑：代码写得工工整整、CR 全绿合入，隔天复盘才一拍大腿——其实往上再抽一层，全仓本来就有公共原语可复用，绕着局部需求打补丁把后续演进路走死了。

可要是在写代码前硬塞一道串行二审，全队得干等十几分钟，而且以特大龙女极度严谨爱挑刺的脾气，一审方案很容易对着两页骨架大谈“鉴权防重放/加锁兜底/参数命名”，把方案阶段拖成无休止拉锯战。

我们的解法特别巧妙，就四个字——**异步升维**：

1. **绝不阻塞团队开工**：架构师做完唯一一次方案对齐，组长**立刻放行开发开工**；同步用一条新消息把方案甩给 `plan-reviewer` 后台开审。
2. **3–5 分钟交卷即停机，绝不二审**：自带 `read-only` + `stateless`（无记忆、不翻群聊、不改文件），审完就停。
3. **只准看大方向，硬规矩禁止抠细节**：她只审三件事——**更高维度的架构抽象**（有无更本质的统一解法、能否消除结构性重复）、**大方向与可行性**（有无隐蔽死胡同）、**全局视角与唯一事实来源（SSOT）边界**。岗位指令里白纸黑字**禁止她拿安全防守、加锁兜底、参数校验、命名或测试明细挑刺**——那些全留给写完代码后的多头 CR。
4. **不握定稿权，温和增量对齐**：她最多交 **3–5 条高维提示**经组长转给架构师评估。方向本就对，开发零打断；真点出了更本质的妙招，趁开发才刚起头 5 分钟（沉没成本极低），架构师顺手出几行增量修订让开发追加对齐，既保并发速度，又把“写得很工整但方向从头偏了”的灾难掐死在摇篮里。

## 写死在模板里的四条真实工程纪律 {#four-hardcoded-disciplines}

翻开 `market-of-ai/group-templates/` 的 `group.json`，比席位名单更值钱的，其实是下面四条从踩坑里长出来的硬纪律：

- **首交必须附故障 / 反例证据**：修缺陷必须同时交“原始故障 + 能捕获它的测试 + 修后结果”；做新功能必须附最相关的失败或兼容反例实测（碰存量验旧值碰撞，碰异步验等待中切换/取消；前后端共判的金额/权限/状态须同列服务端返回与页面行为，禁止把缺值糊成默认值），把口头“已修好”摁死在起跑线。
- **严禁改测试预期掩盖缺陷，禁用模糊的“全部通过”**：绝不允许删断言、放宽阈值或扩大 `skip` 豁免来凑绿灯（确因契约变更须经架构师或组长书面确认）。只要存在未验证项或既有失败，结论只准写 **「已验证范围通过」** 并把未验项摊开，**严禁写「全部通过」**。
- **模型防垄断红线 + 原生 `stateless` 盲审隔离**：模板明确约束跨厂商制衡，管理、架构、方向负责、空头与裁判席严禁全绑单一厂商陷入“思维回音室”（同时规定候补链不配 DeepSeek，避免同源兜底失效）。所有审裁席和 `plan-reviewer` 均开启原生 `memoryMode: "stateless"`，送审/送裁强制新消息一次发齐材料、禁回复原审查消息，交卷前不翻群未读或偷看同席结论。
- **收官诚实披露流程偏差，禁把纠偏洗白成“0 违规”**：组长须在首次交付、冻结送审、返修完成、最终收官四节点实查工具记录和 diff；收官分清已合入/待合入/已舍弃，并按 **「已退回 / 已纠正 / 未闭环」** 三类附消息编号如实报账——就算中途拦回了一次越级派工，或事后追认了测试配置修改，也严禁统计成“0 违规”。

## 坦白两处边界，顺便留个钩子 {#honest-boundaries-and-next}

选模板同样有真实边界要交底：3 席轻量组省 Token，但没配多空双审和双裁判，真遇复杂权限或数据迁移一定听劝升级；17 席双轨也并非“人越多越快”，如果两条任务天然要反复改同一批核心文件，硬拆双轨只会徒增合流冲突，不如踏实用 10 席单轨走完。

另外，这 5 套模板里目前默认写的是我们自用的花名与模型推荐——如果你没买齐三四家顶配订阅，导入会不会满屏报红？放心，下一篇咱们就专门拆拆导入背后的「3 阶席位链智能匹配」和 38 家引擎能力底牌。

现在就可以打开《如 AI 所书》的 AI 市集按体量挑一套模板试试手，也欢迎去 [Hikoo 主仓库](https://github.com/hikoohq/hikoo) 与 [market-of-ai 仓库](https://github.com/hikoohq/market-of-ai) 翻源码、提反馈，一起把更好用的模板沉淀出来！

<!-- lang:en -->

After our first post went live, the #1 question in the comments sounded almost word-for-word the same: "Watching a dozen AIs hold meetings and write code together looks awesome, sure—but today I just want to patch one isolated bug or do a pure frontend refactor. Spinning up a dozen seats with three-way code review and dual arbitrators every single time feels way too heavy, doesn't it?"

Fair point. We use **As AI Has Written** every day ourselves, and trust us—we aren't blowing the horn for a 16-seat war room just to tweak button copy. After months of grinding through real tickets, we distilled our formations by scope into **5 official project-group templates in the AI Marketplace**, scaling smoothly from 3 seats all the way to 17. And if you look closely at the four medium-to-large templates in the new release, you'll notice we quietly slipped in **one extra gem of a seat**.

Today we're unpacking how to pick among the 5 templates, why the new async `plan-reviewer` seat is such a game changer, and the hard-won engineering rules baked straight into their prompts.

## The 5 Official Templates: Pick the Right Formation for the Job {#five-official-templates-map}

Inside **As AI Has Written**, you can either pick a template manually or pair them with the official chief secretary template (`neko-secretary`)—hand your request to the secretary and let her spawn the right formation dynamically based on the blast radius. Here is the full map:

| Template ID | Seats | Includes `plan-reviewer` | Review & Arbitration | Best For |
| --- | --- | --- | --- | --- |
| `hikoo-light-quickfix` | **3** | No | Cross-vendor lead diff audit + on-demand black-box UX check | In-contract field passthroughs, isolated bugs, small UI tweaks |
| `hikoo-frontend-refactor` | **5** | Yes | Architect final sign-off + stateless black-box visual check (no bull/bear or judges) | Website redesigns, design-system refactors, shared component extraction |
| `hikoo-backend` | **9** | Yes | Bull + Bear stateless CR + dual common-sense judges (no UX seat) | Pure backend logic, storage protocols, CLI adapter fixes, security & concurrency |
| `hikoo-fullstack` | **10** | Yes | Three-way stateless CR (Bull / Bear / UX) + dual common-sense judges | Day-to-day feature iterations spanning API contracts and UI interactions |
| `hikoo-dual-track` | **17** | Yes | 3 global seats + two isolated 7-seat loops (scales horizontally to N tracks) | Large multi-module parallel builds, cross-repo initiatives, release milestones |

These templates aren't just "add or remove headcount." Every formation comes with guardrails tailored to its weight class:

- **3-Seat Lightweight Quickfix (`hikoo-light-quickfix`)**: Powered by `lead` (**Big Fatfish**, `DeepSeek-V4.1-Flash-1214`—defines boundaries and performs cross-vendor diff audits without touching code), `fullstack-dev` (**Neko**, `Gemini 4 Neon`—builds and self-tests end-to-end), and an **on-demand** `ux-reviewer` (**Helium Neko**, `Gemini Helium`—`stateless` black-box visual inspection). **If there are no UI changes, the UX seat stays cold at zero token cost.** The moment a "quick fix" threatens to introduce new permission rules, data migrations, or concurrency recovery semantics, the affected item must halt immediately so the lead can escalate through the secretary to a full squad.
- **5-Seat Frontend Refactor (`hikoo-frontend-refactor`)**: Drops pure-backend seats, bull/bear review, and judges so your entire budget goes into component abstractions and real screenshots across light/dark, bilingual, and narrow viewports. Its signature guardrail is **automatic contract-breach escalation**: if an issue turns out to require backend business logic, storage, or API contract changes, only that affected item pauses—the frontend delivers a minimal repro and expected behavior, and the lead escalates to split the ticket or move to a fullstack squad. **No sneaking backend edits in through the side door.**
- **9-Seat Pure Backend (`hikoo-backend`) & 10-Seat Fullstack (`hikoo-fullstack`)**: The backend template drops the UX seat and hands routine track dispatch and review orchestration (`track-lead`) to speedy **Big Fatfish** (`DeepSeek-V4.1-Flash-1214`), letting Global Architect **Grand Saintess** (`Claude Opus 5.6`) focus on system structure while **Dragon** (`GPT-6.2 Sol`) focuses purely on backend core logic and tight unit tests. For cross-stack feature work, the 10-seat fullstack squad is our studio workhorse: parallel frontend/backend build, three-way stateless review, dual common-sense arbitration, and lane-idle monitoring (`lanes` mode).
- **17-Seat Dual-Track Flagship (`hikoo-dual-track`)**: **3 global seats** (`lead`, `architect`, `plan-reviewer`) plus **two completely independent 7-seat loops** (Track 1 and Track 2, each with its own lane and review/arbitration pool). It strictly enforces **"tracks ready → serial merge → joint regression → architect final verification."** During live verification on a shared dev instance, the active track lead holds the lock so the other track cannot clobber the running build. Whenever your architect can cleanly carve out loosely coupled modules, you can keep stacking Track 3…N at 7 seats per track.

## The Hidden Gem in the New Templates: Why the Async `plan-reviewer` Seat Changes Everything {#async-plan-reviewer}

Compared to the 9-seat single-track and 16-seat dual-track setups in [our first post](/posts/1/), all four medium-to-large templates now add **`plan-reviewer` (Technical Plan Reviewer · Elder Dragon `GPT-6.3 Astra`, `read-only` · `stateless`)**.

This seat was born straight out of painful rework. Even a top-notch architect naturally develops tunnel vision once neck-deep in a ticket—focusing on how to ship *today's* feature cleanly. More than once, we shipped tidy code that sailed through CR with all green tests, only to slap our foreheads the next morning: one abstraction layer up, the repo already had a shared primitive we could have generalized, and patching around the local requirement painted our next milestone into a corner.

Yet jamming a *synchronous* second plan-review gate before coding would leave the entire squad idling for ten-plus minutes. Worse, knowing **Elder Dragon**'s (`GPT-6.3 Astra`) relentlessly meticulous personality, hand her a two-page architecture outline synchronously and she will cheerfully turn the design phase into a three-hour debate over replay-attack guards, lock fallbacks, and parameter naming.

Our fix boils down to two words: **async elevation**.

1. **Zero blocking on kickoff**: The moment the architect finishes the single alignment pass, the group lead **immediately greenlights implementation**—and fires off a fresh background message handing the plan to `plan-reviewer` in parallel.
2. **3–5 minutes, one shot, no second rounds**: Configured strictly as `read-only` + `stateless` (no session memory, no scrolling group history, no file writes). She drops her note and shuts down.
3. **Zoom out only—explicitly forbidden from nitpicking**: She reviews exactly three things: **higher-order architectural abstraction** (is there a more fundamental unified primitive that eliminates structural duplication?), **direction and feasibility** (are we walking into a hidden dead end?), and **global SSOT (Single Source of Truth) boundaries**. Her seat prompt explicitly **forbids** lecturing on defensive security guards, locks, input validation, variable naming, or test minutiae—all of that belongs in Bull CR *after* code is written.
4. **Advisory only, lightweight delta adjustments**: She sends at most **3–5 high-level pointers** via the lead to the architect. If the direction was already solid, developers never even get interrupted. If she spots a genuinely cleaner unifying abstraction, developers are only five minutes into coding (near-zero sunk cost), so the architect issues a short incremental addendum to steer them on course. Full parallel speed, without the heartbreak of writing immaculate code in the wrong direction.

## Four Real Engineering Disciplines Baked Straight Into the Templates {#four-hardcoded-disciplines}

Crack open any `group.json` inside `market-of-ai/group-templates/` and you'll find that what really makes these templates valuable isn't just the seat roster—it's four hard engineering rules scarred into us by real bugs:

- **First handoff must carry failure or counterexample evidence**: Bug fixes must arrive with "the original failure + a test that catches it + the post-fix pass." New features must include real runs of the sharpest negative or compatibility counterexamples (existing data collisions when touching legacy state, mid-flight cancellation/switching for async flows; for shared frontend/backend rules like money, permissions, or status, list both raw server response and UI behavior—never silently paper over missing fields with defaults). No more verbal "looks fixed to me."
- **Never bend tests to hide bugs, and ban vague "all passed" claims**: Deleting assertions, loosening thresholds, or expanding `skip` lists to manufacture a green bar is strictly banned (legitimate contract shifts require written sign-off from the architect or lead). Whenever unverified scope or pre-existing failures remain, reports may only say **"verified scope passed"** alongside an explicit list of what wasn't checked—**never "all passed."**
- **Cross-vendor anti-monopoly rule + native `stateless` blind isolation**: Templates enforce multi-vendor checks and balances so management, architecture, track leadership, bear review, and arbitration never collapse into a single-vendor "echo chamber" (and fallback chains deliberately exclude DeepSeek so backups don't share the same upstream fate as dispatch seats). Every reviewer, arbitrator, and `plan-reviewer` runs with native `memoryMode: "stateless"`: submissions must arrive in a single fresh message bundling all materials (never replying in-thread to prior reviews), and seats are barred from peeking at unread chat history or peer verdicts before turning in their report.
- **Honest closeout reporting—never whitewash corrections into "0 violations"**: The group lead verifies actual tool traces and diffs at four checkpoints (first handoff, CR freeze, fix completion, final closeout). Closeout summaries cleanly separate merged, pending, and dropped items and log any process deviations with message IDs under three buckets: **Rejected / Corrected / Unresolved**. Even if an out-of-bounds dispatch was caught mid-sprint or a test config edit was approved retroactively, pretending it was "0 violations" is strictly forbidden.

## Two Honest Caveats—and a Teaser for Next Time {#honest-boundaries-and-next}

Templates have real physical limits too: the 3-seat quickfix saves tokens, but without bull/bear review or dual arbitrators you genuinely *should* escalate when complex permissions or data migrations enter the picture. Likewise, the 17-seat dual-track flagship isn't magically "more seats = faster"—if two tasks constantly fight over the same core files, forcing parallel tracks only creates merge-conflict misery, and a steady 10-seat single track will beat it every time.

One more thing you probably noticed: these 5 templates ship with our studio's nicknames and multi-vendor model recommendations baked in. What if you don't hold top-tier subscriptions to three or four providers—will importing a template explode in red errors? Relax: in our next post, we're pulling back the curtain on **3-Tier Seat-Chain Matching** and our **38-Engine Transparent Capability Matrix**.

In the meantime, open the AI Marketplace inside **As AI Has Written** and take whichever formation fits today's task for a spin—or dive into the [Hikoo repository](https://github.com/hikoohq/hikoo) and [market-of-ai](https://github.com/hikoohq/market-of-ai) to read the templates, poke holes in our rules, and help co-build even sharper ones!
