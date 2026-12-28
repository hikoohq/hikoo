---
slug: 4
hidden: true
date: 2026-12-30
kind: article
category: social
reading_min: 7
title_zh: "怎么把一群 AI 管得服服帖帖，让你真敢放手去喝咖啡？"
title_en: "How Do You Keep an AI Squad Reliable Enough to Actually Walk Away for Coffee?"
summary_zh: "多 Agent 演示看着热闹，真跑十分钟动不动卡死、串台或半夜限流停摆？源码级拆解《如 AI 所书》项目组无人值守自愈引擎：防卡死（32×64 多泳道巡逻、3 分钟滞留排查、1540ms 静默巡检、阶梯退避重启）、防串台（stateless 2 秒回收、parts 分段投递、静默 cc、尾句捞回与 20MB 无损换代）、不断粮（8 顺位降级与 60s 冷却无感回切）以及非阻塞边界审批与双栈端口托管。"
summary_en: "Multi-agent demos look flashy on video, yet ten minutes into a real task they stall, mix up context, or hit a midnight rate limit and freeze. Here is a source-level look inside As AI Has Written's unattended self-healing engine: anti-stall patrols (32x64 multi-lane timers, 3-minute delivery lag checks, 1540ms silent inspection, exponential backoff restarts), anti-crosstalk messaging (stateless 2-second teardown, segmented parts, silent cc, unreported-turn recovery, 20MB lossless rotation), anti-starvation (8-slot fallback chains with 60s cooldown auto-return), plus non-blocking boundary approvals and dual-stack port management."
---

视频里的多 Agent 演示个个看着像大厂战情室，可真轮到自己拉队跑个真实需求，十有八九十分钟内喜提三连暴击：

1. **全场离奇静音**：某个 CLI 进程悄悄崩了，或者 AI 干完活洋洋洒洒写了八百字总结，结果忘了调发群工具，全屋子人排排坐干瞪眼；
2. **串台与失忆**：审查员记着上一轮吵架的旧账、长会话文件滚到几十兆开始犯迷糊、组长一条消息艾特五个人导致全员把别人任务也吃进上下文；
3. **凌晨断粮或卡权限**：主力模型撞上 5 小时限额直接躺平，或者后端要写工作区外的一个配置文件被沙箱拦下，整场任务原地僵死等你天亮。

拉起一群 AI 还得寸步不离当幼儿园园长，那工具就白做了。我们 6 个人每天拿 **《如 AI 所书》** 跑自身迭代，上面这堆坑全踩过——于是直接在项目组底层硬搓了一整套**无人值守自愈引擎**。

今天把盖子掀开，按**防卡死、防串台、不断粮、不越界又不卡死**四块，讲讲怎么把一群 AI 管到真敢放手去喝咖啡。

## 一、防卡死：多泳道巡逻、查滞留、静默巡检与退避自愈 {#prevent-stalls}

多 AI 跑着跑着静下来，无非没人接棒、消息卡队或进程崩了。我们上了四道互补保险：

- **多泳道空闲巡逻（最多 32 泳道 × 64 席）**：早期全组共用一个空闲计时器，双方向并行时经常出现方向 1 卡壳十分钟，却因为方向 2 疯狂刷屏一直被重置计时。现在支持 **多泳道模式（`lanes`）**，单个项目组最多划 **32 条独立泳道**（每道上限 **64 席**），各算各的时钟。静默超阈值（默认 2 分钟）先 **L1 提醒组长**——组长要是只回一句“收到，我盯着”这类无实质推进的客套话，系统会识别为纯确认（`pureAcknowledgement`）绝不放过；拖到 **L2 阈值**（默认 10 分钟）直接升级主责秘书，未配秘书则弹桌面告警。
- **投递滞留排查（默认 3 分钟）**：定时扫一遍投递队列，只要某席名下积压待投递消息满 **3 分钟**未消费，或处于 `exited` / `error` / `stopped` 死席态，立刻产出精确到人名与积压条数的滞留报告，先喊组长拉起或换人，仍无解再升级。
- **静默智能巡检（定时 + `1540ms` 防抖双触发）**：除了定时兜底，出现成员异常退出、投递失败或空闲提醒时，巡检协调器把 **1,540ms** 内的密集事件压成一份异常简报**私发给巡检员**（默认组长，也可专人负责），**绝不刷进研发主群污染上下文**；L2 升级后若无新事件还会自动暂停定时打扰。
- **进程退避自愈 + 自动收口**：成员子进程非零异常退出后，按 **`[3s, 10s, 30s]`** 阶梯退避自动重启，持续稳态跑满 **60 秒**即清零重试计数（永久配置错误或 `code=0` 正常退出绝不瞎重试）。等进度栏置为 `completed` 且全员停机、无在途投递或换代时，项目组自动收口生命周期并落一条完工公告。

## 二、防串台：清白盲审、精准投递与“忘交卷自动捞回” {#prevent-crosstalk}

比卡死更隐蔽的是串台和噪音。我们在消息流转和会话生命周期里塞了五招：

1. **原生 `stateless` 无记忆模式**：审查员、双常识裁判、高维方案审核等席位设为 `stateless` 后，**每回合结束只要空闲 2 秒，后台自动回收会话进程**；下次唤醒就是一张白纸，只看本轮输入与编号文档，彻底不留隔夜恩怨。
2. **分段合并消息 `parts`**：组长同时给前后端派活时，可在一次 `send_message` 里传公共前言 + 按人拆分的 `parts`——**群聊里渲染成一个清爽气泡**，底层投递时每人只收到**公共前言 + 自己那一段**，省 Token 又防后端误改前端活。
3. **静默抄送 `cc`**：只需知会无需打断时用 `cc`，**完全不唤醒对方、不建回合**；后台悄悄攒下最多近 **20 条**，等下次有人真正 `@` 它时一次性打包附送。
4. **未入群回复尾句捕获（`unreportedTurns`）**：AI 闷头写完总结却忘了调 `send_message` 发进群，是多 Agent 最折磨人的坑。回合追踪器一旦发现成员正常结束却未入群发言，**自动捞出最后一段回复**（脱敏且限 8KB），直接嵌回群聊并通知巡检，再也不怕“写完不交卷”。
5. **20MB 会话无损换代**：主会话文件滚到默认 **20 MB**（可调 `0–1024 MB`）且席位空闲时，自动请前任停手写一份不超过 2,500 字的 Markdown 交接单（含分支/worktree、产出路径、未完事项与约束）再开干净新会话；万一前任额度耗尽或超时失联，系统也会用近期群聊、进度栏和 worktree 自动拼出**本地兜底交接单**。

## 三、不断粮：8 顺位自动降级、双头像顶班与 60 秒无感回切 {#prevent-starvation}

睡前敢把长任务放着跑一宿的底气，在于主力限流或出错时队伍不散伙。每个席位（含秘书）支持排一列最多 **8 个顺位备选身份**：

| 触发条件 | 怎么判 | 怎么切 |
| --- | --- | --- |
| **额度耗尽超阈值** | 实时额度巡检发现主身份耗尽，且预计恢复超过 `maxWaitHours`（或未知） | 自动切首位健康备选顶班；恢复在阈值内则安心原地等 |
| **主身份不可用** | 本机未配引擎/身份，或登录凭据报错 | 冷启动即切首位就绪备选，不卡死在起跑线 |
| **运行时故障** | 精确分类 `model_unsupported`、`401/403` 鉴权失败、`429` 限流，或非瞬态的**连续 2 次回合失败** | 立刻切换备选并重排失败批次；**刻意忽略人工点停与本地瞬态超时**，绝不误切 |

替补顶班时界面一目了然：头像右下角叠出**原身份小头像角标**（比如大圣女由碳猫猫顶班），原身份恢复健康时小头像外还会亮起提示环。开启 **`auto` 自动模式**后，一旦原身份恢复健康、无配置阻塞且非手动强制切走，只要当前席位空闲并度过 **60 秒防抖冷却**，系统会**无感自动回切原身份**，绝不在阈值边缘反复横跳。

## 四、不越界又不卡死：非阻塞边界审批与双栈端口托管 {#boundary-and-ports}

权限收紧怕卡死，放开怕写乱电脑？我们用两把钥匙解开死结：

- **非阻塞跨边界临时访问审批（`request_boundary_access`）**：写代码席位默认锁在工作区写沙箱里。联调时需要临时多写几个外部路径（单次上限 32 条）、访问几个本机端口（单次上限 64 个），或由组长申请临时席位提权，直接提交一张**非阻塞审批单**（同请求自动去重，其余泳道照常跑）。你一点批准，系统**原子更新工作区沙箱策略**（席位权限写入失败还会自动回滚沙箱）、刷新沙箱并自动唤醒申请人续跑；点拒绝也会通知它在原边界内改方案。
- **工作区受管服务与双栈端口注册**：单工作区支持最多 **32 个受管服务**，自带默认 **`4100–4999`** 端口池。分配或注册前同时探活 **`127.0.0.1`（IPv4）与 `::1`（IPv6）双栈可用性**，撞端口直接拒掉并附带 **`suggestedPort` 建议空闲端口**；最省心的是**项目组暂停、关闭或归档时自动停掉全部受管服务并一键回收端口租约**，彻底告别满电脑僵尸 dev server。

## 写在最后：自愈引擎也不是万能魔术 {#closing-honest-limits}

坦白两处真实边界：一是**降级和自愈只保运行不断链，救不了写歪了的需求**——业务方向打架或需求模糊时，系统最多在 L2 巡逻及时把问题递给你和秘书拍板；二是**极少数外部 CLI 自身在网络抖动下静默死锁不退出时**，仍要靠 L1/L2 巡逻和 3 分钟滞留排查兜底把异常揪出来，无法毫秒级预判。

整套自愈引擎已在开源的 **[《如 AI 所书》](https://github.com/hikoohq/hikoo)** 中落地，欢迎去 [下载页](/download/) 拉起模板试试“起身倒杯咖啡”的踏实感；长跑中真撞见怪案，随手点右下角 **「提反馈」** 浮窗把现场甩给我们一起修。

说到离开电脑桌——如果人干脆出门吃大餐、不在电脑旁，手机能不能直接指挥这群 AI、批复它们的审批单？下一篇，就把收尾活托付给微信里的猫猫秘书看看。

<!-- lang:en -->

Multi-agent demos on video all look like Silicon Valley war rooms. Then you actually spin up a squad on a real ticket, and within ten minutes you almost always eat the same triple combo:

1. **Eerie room-wide silence**: One CLI subprocess quietly crashes—or an AI writes a gorgeous 800-word wrap-up and forgets to call the group messaging tool—leaving every other seat staring at the ceiling.
2. **Crosstalk and amnesia**: A reviewer holds a grudge from last round's argument, a long session file balloons to tens of megabytes and starts hallucinating, or the Group Lead `@`-mentions five people in one wall of text so everyone ingests everybody else's tasks.
3. **Midnight starvation or sandbox deadlocks**: Your primary model hits a 5-hour rate limit and goes flatline, or the backend seat needs to touch one config file outside the workspace, gets blocked by the sandbox, and freezes the entire run until sunrise.

If running a squad of AIs still requires you to hover over the screen like a kindergarten teacher, the tool failed its job. Our six-person team uses **As AI Has Written** to build itself every day—we stepped on every single one of those rakes—so we forged a full **unattended self-healing engine** straight into the project-group runtime.

Today we're popping the hood across four pillars—**anti-stall, anti-crosstalk, anti-starvation, and safe boundaries without deadlocks**—to show how we keep an AI squad reliable enough to actually walk away for coffee.

## 1. Anti-Stall: Multi-Lane Patrols, Lag Detection, Silent Inspection, and Backoff Self-Healing {#prevent-stalls}

When a multi-AI squad goes quiet mid-run, it boils down to three culprits: nobody picked up the baton, messages are stuck in the queue, or a subprocess died. We built four complementary safeguards:

- **Multi-lane idle patrol (up to 32 lanes × 64 seats)**: Early on, a whole group shared one idle clock. In dual-track parallel runs, Track 1 could stall for ten minutes while Track 2 kept chatting and endlessly resetting the timer. Now **multi-lane mode (`lanes`)** lets a single group define up to **32 independent lanes** (up to **64 seats** per lane), each ticking on its own clock. When a lane goes silent past the L1 threshold (default 2 minutes), the system nudges the Group Lead—and if the lead replies with fluff like "Got it, keeping an eye on it" without real progress, the engine flags it as a `pureAcknowledgement` and refuses to reset the alarm. Hit the **L2 threshold** (default 10 minutes), and it escalates straight to your primary secretary (or pops a desktop alert if no secretary is assigned).
- **Delivery lag audit (default 3 minutes)**: A periodic sweep inspects every delivery queue. If any seat has queued messages sitting unconsumed for **3 minutes**, or sits in an `exited` / `error` / `stopped` state, the engine produces an exact lag report naming the seat and backlog count—first prompting the Group Lead to revive or reassign it, then escalating if unresolved.
- **Silent smart inspection (periodic + `1540ms` debounce dual trigger)**: Alongside timed sweeps, whenever a member crashes, a delivery fails, or an idle alert fires, the patrol coordinator batches bursts within **1,540ms** into a single compact anomaly brief and **DMs it privately to the designated inspector** (Group Lead by default, or a dedicated seat)—**never spamming the main dev chat and polluting everyone's context**. After an L2 escalation, periodic pings even pause automatically until fresh events occur.
- **Exponential backoff restart + auto-closure**: If a member subprocess exits with a non-zero error, Hikoo restarts it on a **`[3s, 10s, 30s]`** backoff schedule and resets the retry counter once it runs steadily for **60 seconds** (permanent config errors and normal `code=0` exits are never blindly retried). When the progress tracker hits `completed` with all seats idle and no in-flight deliveries or session rollovers, the group cleanly closes its lifecycle and posts a completion notice.

## 2. Anti-Crosstalk: Clean Blind Reviews, Precision Delivery, and Catching Forgotten Submissions {#prevent-crosstalk}

Even sneakier than stalls are crosstalk and context noise. We baked five defenses right into message routing and session lifecycles:

1. **Native `stateless` zero-memory mode**: Mark reviewers, dual common-sense arbitrators, or high-level spec auditors as `stateless`, and **as soon as a turn finishes and sits idle for 2 seconds, Hikoo tears down the session process**. Next wake-up starts from a blank slate—only this round's input and numbered docs, zero leftover grudges.
2. **Segmented merged messages (`parts`)**: When the Group Lead dispatches work to frontend and backend simultaneously, a single `send_message` call carries a shared preamble plus per-recipient `parts`. **The group chat renders one clean bubble**, while under the hood each seat receives **only the shared preamble plus its own section**—saving tokens and keeping the backend from accidentally editing frontend tasks.
3. **Silent carbon copy (`cc`)**: Need to keep someone in the loop without interrupting their work? Use `cc`—it **never wakes the seat or triggers a turn**, quietly buffering up to the latest **20 items** and bundling them along the next time someone actually `@`-mentions that seat.
4. **Unreported turn tail capture (`unreportedTurns`)**: An AI writing a full summary in private and forgetting to call `send_message` is one of the most maddening multi-agent bugs around. The moment our turn tracker sees a member finish cleanly without posting to the group, it **automatically rescues the final response snippet** (scrubbed and capped at 8KB), embeds it back into the thread, and alerts the inspector—no more finished work sitting unsubmitted.
5. **20MB lossless session rollover**: Once a main session log grows past **20 MB** by default (tunable from `0–1024 MB`) and the seat goes idle, Hikoo pauses it to write a concise Markdown handoff brief (≤ 2,500 chars covering branch/worktree, artifacts, open items, and constraints) before spawning a clean successor session. Even if the outgoing seat hits a quota wall or times out, Hikoo synthesizes a **local fallback handoff brief** from recent chat, progress status, and worktree state.

## 3. Anti-Starvation: 8-Slot Auto Fallback, Stacked-Avatar Cover, and 60-Second Seamless Return {#prevent-starvation}

The confidence to leave a heavy job running overnight comes from knowing the squad won't collapse the instant one provider throttles you. Every seat (secretaries included) supports a ranked fallback chain of up to **8 backup identities**:

| Trigger | How It's Detected | How It Switches |
| --- | --- | --- |
| **Quota exhausted past threshold** | Live quota monitor spots exhaustion with estimated recovery beyond `maxWaitHours` (or unknown) | Automatically hands off to the first healthy backup; if recovery fits within threshold, waits calmly in place |
| **Primary identity unavailable** | Engine/identity isn't configured locally, or credentials fail | Cold-starts straight onto the first ready backup instead of dying at the starting line |
| **Runtime failure** | Precisely classifies `model_unsupported`, `401/403` auth errors, `429` rate limits, or **2 consecutive non-transient turn failures** | Switches immediately and requeues failed batches; **deliberately ignores manual stops and local transient timeouts** so it never misfires |

When a backup steps in, the UI makes it unmistakable: a **miniature badge of the original identity** stacks in the bottom-right corner of the avatar (for example, `Grand Saintess` covered by `Carbon Neko`), and once the original identity regains health, a glowing ring lights up around that mini badge. In **`auto` mode**, as soon as the primary recovers with no config blockers and wasn't manually pinned away, the seat waits for an idle moment plus a **60-second debounce cooldown** and **seamlessly rotates back to the original identity**—never flapping back and forth on the threshold edge.

## 4. Safe Boundaries Without Deadlocks: Non-Blocking Access Approvals and Dual-Stack Port Hosting {#boundary-and-ports}

Lock permissions down too hard and runs deadlock; open them wide and an AI wrecks your disk. We break that standoff with two mechanisms:

- **Non-blocking cross-boundary access approvals (`request_boundary_access`)**: Coding seats default to a workspace write sandbox. When integration work genuinely needs a few extra write paths (up to 32 per request), local ports (up to 64 per request), or a temporary seat elevation requested by the Group Lead, the agent files a **non-blocking approval card** (duplicates are auto-deduplicated, and every other lane keeps running untouched). Hit Approve and Hikoo **atomically updates the workspace sandbox policy** (rolling back the sandbox automatically if persisting seat permissions fails), refreshes the sandbox, and wakes the requester to continue. Hit Reject and the agent gets notified to rework within its original boundary.
- **Managed workspace services + dual-stack port registry**: Each workspace supports up to **32 managed services** backed by a default **`4100–4999`** port pool. Before binding or registering a port, Hikoo actively probes both **`127.0.0.1` (IPv4) and `::1` (IPv6)**—any collision is rejected with a ready-to-use **`suggestedPort`**. Best of all, **pausing, closing, or archiving a project group automatically stops every managed service and reclaims all port leases**, putting an end to zombie dev servers cluttering your machine.

## Closing Notes: Self-Healing Isn't Magic Either {#closing-honest-limits}

Two real-world boundaries worth stating plainly: first, **fallback and self-healing keep the runtime alive, not a broken product spec**—if business requirements contradict each other or stay vague, the best the engine can do is bubble the blocker up to you and your secretary at L2 for a human call. Second, **on the rare occasion an external CLI deadlocks silently under network jitter without exiting**, Hikoo can't predict it to the millisecond; it relies on L1/L2 patrols and the 3-minute delivery lag check to surface and recover it.

This entire self-healing engine is live today in open-source **[As AI Has Written](https://github.com/hikoohq/hikoo)**. Grab a build from the [download page](/download/), spin up a template, and test what it feels like to actually walk away for coffee. If a marathon run ever hits a weird edge case, tap the **Feedback** popover in the bottom-right corner and toss us the scene so we can squash it together.

Speaking of stepping away from the desk—what if you leave the house altogether for a big dinner? Can you steer this whole AI crew and sign off on their approvals straight from your phone? Next post, we hand our New Year's Eve wrap-up over to our Neko secretary on WeChat.
