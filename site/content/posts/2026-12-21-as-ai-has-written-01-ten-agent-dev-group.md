---
slug: as-ai-has-written-01-ten-agent-dev-group
date: 2026-12-21
category: engineering
reading_min: 8
cover: /assets/posts/as-ai-has-written-01/cover.webp
cover_alt_zh: 如 AI 所书 · 让一群 AI 各司其职，共写下一章 · 希可工作室
cover_alt_en: As AI Has Written — Letting a Team of AIs Play to Their Strengths and Co-Write the Next Chapter · Hikoo Studio
title_zh: 如 AI 所书 · 01｜我们给 AI 搭了个 10 人研发群，Token 竟然比单挑还省
title_en: As AI Has Written · 01 | We Built a 10-Agent Engineering Group—and Spent Fewer Tokens Than Going Solo
summary_zh: 希可工作室 6 人小团队首次开源「如AI所书」：拆解我们自用的 9 席 + 1 秘书多并发旗舰研发组、三路背靠背审查、双常识裁判“双减”机制，以及为何分工协作比单模型更省 Token。
summary_en: Hikoo Studio's 6-person indie team open-sources As AI Has Written: a deep dive into our 9-seat + 1-secretary engineering group, three-way blind code review, dual common-sense arbitration, and why specialization spends fewer tokens than going solo.
---

大家好，初次见面！我们是**希可工作室**，一个只有 6 个人的小团队。在 AI 浪潮下，几个朋友一拍即合，凑成了这个昼伏夜出的“兴趣组织”——与其说是团队，不如说大家都在做着自己真正感兴趣的事。

不过今天我们不急着自我介绍，而是想先向你介绍一位新朋友：我们的第一款开源项目——**如AI所书**（[GitHub 仓库](https://github.com/hikoohq/hikoo)）。

这套项目源于我们内部近半年摸索出来的工作流，因为实在好用，决定开源出来和大家分享。它的核心逻辑很简单：**我们给 AI 搭了一个群组，让它们在里面分工交流，再选出一位“秘书”专门负责向你汇报。** 靠这套流程，我们完成了应用本身的自我迭代——不仅几乎不占用开发者的精力，实测下来的 Token 消耗甚至比单模型还要低。

你可以[直接下载体验效果](/download/)，后文我们也会详细拆解。但在正式介绍之前，想先问大家一个问题，顺便聊聊我们的出发点：

![如AI所书 v0.1.4 主工作台双模式实拍对比（左：日间典籍画框模式；右：无边框专注模式，顶栏一键切换释放更大对话视野）：双方向并发推进、架构师由大圣女（Opus 5.6）自动降级至碳猫猫（Carbon High）顶班、成员实时运行态与中肥鱼 10 分钟定时巡检](/assets/posts/as-ai-has-written-01/workbench-day.webp "如 AI 所书主工作台双风格实拍（左：日间典籍画框模式 ｜ 右：无边框专注模式，顶栏一键切换）· 双方向并发、架构师降级顶班与实时运行态")

## 为什么单打独斗的 AI 总让人血压上升？ {#why-solo-ai-hurts}

不知道大家有没有遇到过一个很现实、也很让人头疼的问题：AI 有时候不太说人话。

当然，这里的“不说人话”，并不是说 AI 在所有场景下都不说人话，也不是说它说出来的话一定听不懂。更准确地说，有时候每个字你都认识，每句话单看也没毛病，但整段读完，你还是不知道它到底想说什么。也有可能它其实已经回答了，只是为了避免把话说得太绝对，它先说明了哪些情况不适用，又补充了几个可能的例外，最后提醒你具体情况还得具体分析。话说回来，这些补充也不是没有价值。比如你问它“这事到底能不能办”，它至少能帮你确认一件事：这个问题确实不能简单地用“能”或者“不能”来回答。至于到底能不能办，还得看具体情况。

如果你读完上面这段话已经开始血压上升，那恭喜你，这个项目大概率能帮上大忙。

不过先把血压降下来，冷静想想：防御性这么强的 AI 一无是处吗？当然不是。但如果放任它独自开发一个项目，它很容易把你的仓库写得耦合度极高，甚至失去可迭代性。反过来，只“说人话”、干脆利落的 AI 就一定更好吗？也不是——你会发现某些你想不到的边界场景它也想不到，最后上线的酒馆，还是会因为一位顾客进来点了份蛋炒饭而当场炸掉。

那怎么办？

我们一直把 AI 当作同事来看待，它们各具性格，团队内部也习惯给它们起了“花名”。先放一张花名对照表，方便大家看懂后文的分工：

| 内部花名 | 对应模型 | 特点与擅长 |
| --- | --- | --- |
| 大圣女 | Claude Opus 5.6 (Max) | 架构把控与审美在线，擅长全局骨架、反过度设计与核心兜底（全局架构师主力） |
| 中圣女 | Claude Opus 5.5 (High) | 审慎克制、重工程洁癖，专注空头审查、砍过度设计与防御套娃 |
| 猫猫 | Gemini 4 Neon (xHigh) | 沟通自然、发散与前端实现强，适合做总控秘书与方向负责人 |
| 碳猫猫 | Gemini 4 Carbon (High) | 结构严谨、组件抽象能力强，作为全局架构师的跨厂商降级接管席 |
| 氦猫猫 | Gemini Helium (xHigh) | 视觉与操作感敏锐，专注样式审查与纯黑盒交互体验走查 |
| 大龙女 | GPT-6.2 Sol (Max) | 逻辑严密、执行扎实，专注纯后端核心逻辑与精简单测 |
| 特大龙女 | GPT-6.3 Astra (Max) | 极其严谨爱挑刺，擅长深度边界审计与安全漏洞排查 |
| 大肥鱼 / 中肥鱼 | DeepSeek-V4.1-Flash-1214 (Max / High) | 速度快、性价比高，High 档适合高频调度巡检，Max 档适合常识减法裁决 |

> [!NOTE]
> 说明：本文的项目组配置目前以我们团队订阅的 ChatGPT 与 Gemini（辅以 Claude 与 DeepSeek）为例进行介绍；我们正在持续测评更多国产模型在各个研发岗位上的真实表现，后续会专门发文为大家分享实测结果与国产模型编组方案。

既然人类团队会按特长分工，为什么不给 AI 也做分工呢？让速度快的模型做调度，发散能力强的做规划，架构能力强的搭骨架，防御性强的做审核。

而且在「如AI所书」里，我们把**身份和岗位做了彻底解耦**：每个岗位都支持 `{identity}` 动态称谓，关键岗位还可以配置**跨厂商降级接管**——比如在我们的实战模板里，**全局架构师**以**大圣女**（`Claude Opus 5.6 Max`）为主力，同时挂了**碳猫猫**（`Gemini 4 Carbon High`）作为降级替补：本机没配 Claude 或主力额度耗尽时，由碳猫猫自动接管顶班，岗位称谓也动态变为「架构碳猫猫」，头像同步叠出原身份角标，整个项目组无需中断。

## 可横向扩展的多并发旗舰研发组（双方向示范 · 可累加） {#ten-agent-flagship-group}

这套旗舰研发组既能接住随口丢过去的小需求“直接许愿”，也能按业务模块横向累加出**方向 1、方向 2 乃至更多方向**的多线并行开发——遇到复杂项目时，你随时可以和秘书聊清方向再推进。我们把团队拆成了 1 位秘书 + 2 个全局调度席 + 可按方向无限复制的 7 席研发闭环，整个协作按五个阶段顺畅流转：

![可横向扩展的多并发旗舰研发组（双方向示范 · 可继续累加）：如 AI 所书组织层级、架构师降级接管与多方向并行流转](/assets/posts/as-ai-has-written-01/arch-diagram.webp "可横向扩展的多并发旗舰研发组（双方向示范 · 可继续累加）· 组织层级、架构师降级接管与多方向并行流转")

### 1. 需求接入与全局调度（双线异步） {#stage-intake}

- **总控秘书**（**猫猫** `Gemini 4 Neon xHigh`）：专门和你聊需求，把方向讨论清楚后，转入项目组的需求池。
- **项目组负责人**（全局席，**中肥鱼** `DeepSeek-V4.1-Flash-1214 High`）：绝不写代码、也不碰技术细节，只管接收秘书转来的需求、汇报进展、拆排期、每 10 分钟巡检催接棒、替全组清障并统筹最终发版。

当你和秘书讨论新想法时，项目组负责人依然在后台盯着团队推进已有任务，完全不会阻塞；等你交代完需求，大可以去喝杯咖啡或休息，回来直接验收成品即可。

### 2. 业务拆解与方案唯一评审 {#stage-architecture}

- **全局架构师**（全局席，主力**大圣女** `Claude Opus 5.6 Max`，**降级接管 → 碳猫猫** `Gemini 4 Carbon High`；本机没配 Claude 或额度耗尽时由碳猫猫自动顶上并动态显示为「架构碳猫猫」）：项目负责人观察架构师负载后择机派发需求，由架构师接管业务方向与技术骨架，拆出可并行推进的多个业务方向（方向 1、方向 2 … 按需累加；小型项目也可直接出方案交纯后端实现）。
- **方向负责人**（按方向扩展，**猫猫** `Gemini 4 Neon xHigh`）：每个业务方向配一位，负责该方向的技术方案与接口契约设计，提交给架构师及有上下游交互的其他方向负责人做**唯一一轮评审**，按意见微调后立刻开工。

### 3. 前后端并行施工 {#stage-implementation}

- **方向负责人**（猫猫）亲自切入本方向的前端界面与交互开发。
- **方向纯后端**（按方向扩展，**大龙女** `GPT-6.2 Sol Max`，可按需配多位，与方向负责人呈 `1:N` 关系）：听从方向负责人安排，在独立工位专心写底层逻辑与精简单测，严守边界绝不碰一行前端代码；自测通过后交付方向负责人合流。

### 4. 三路背靠背独立审查 {#stage-review}

方向负责人集齐前后端代码并附上一份极简《用户操作手册》后，同时交给本方向的三位审查员做**唯一一轮**并行 CR（三路互不参考，意见各自回复方向负责人）：

- **多头审查员**（**特大龙女** `GPT-6.3 Astra Max`）：专抓“少做了什么”——遗漏的边界缺口、并发/状态漏洞与安全问题。
- **空头审查员**（**中圣女** `Claude Opus 5.5 High`）：专抓“多做了什么”——过度设计、冗余抽象与测试膨胀。
- **样式审查员**（**氦猫猫** `Gemini Helium xHigh`）：纯黑盒体验官，不看一行代码，只按操作手册把流程完整走一遍，核对样式细节与真实交互体验（本轮无前端改动则不启动）。

### 5. 双常识裁判“双减”与单轮合流 {#stage-arbitration}

- **常识裁判 A & B**（两位均为**大肥鱼** `DeepSeek-V4.1-Flash-1214 Max`）：方向负责人收齐三路审查意见后，转交给两位裁判**背靠背独立裁剪**，大刀砍掉过度防御与极端伪边界，只留真正伤及用户的硬伤。
- 裁剪后的必改项回到**方向负责人**手里最终拍板，分发给对应成员**集中修改这一轮**；单测通过即合并分支，并同步全局架构师与项目组负责人。

![同一需求下的三路背靠背独立审查与双常识裁判「双减」裁决实景：多头特大龙女抓漏、空头中圣女删冗余、样式审查氦猫猫黑盒实拍、双大肥鱼裁判按「能复现 ≠ 有道理」一轮拍板合流](/assets/posts/as-ai-has-written-01/review-arbitration.webp "三路背靠背独立 CR（多头 / 空头 / 样式）+ 双大肥鱼常识裁判「能复现 ≠ 有道理」双减裁决实景")

只要架构师拆得出方向，这套 7 席闭环就能横向复制、多线并发。**「如AI所书」自身的版本迭代，就是靠这套模式跑出来的。** 日常的改造需求同样好使——比如 UU 远程收费后，团队改用开源的 RustDesk 做平替（顺便一提，如AI所书也在研发远程能力，目前已内置微信、飞书、钉钉、企业微信、Telegram 等 9 个外部渠道插件，支持多个 Bot 直接连上秘书，更完整的移动端与多机互联能力正在开发中），但部分安卓厂商会拦截外设输入、macOS 手势适配也不习惯，我们直接 Fork 了源码丢给项目组改造，它们完整落了地，现在团队用起来非常顺手。

![通过微信外部渠道向总控秘书猫猫随口许愿改造 RustDesk：秒级拉起 9 席研发组入池，完工后自动回传「群聊 @ 你」验收状态卡](/assets/posts/as-ai-has-written-01/channel-secretary.webp "外部消息渠道（微信）随口许愿 → 总控秘书猫猫派单入池 → 后台完工自动回传验收状态卡")

## 三个核心设计思路（不用我们的软件也能借鉴） {#three-design-ideas}

即使你暂时不打算使用「如AI所书」，这套工作流里沉淀出的三个底层思路，我们也希望能分享给你：

### 1. 为什么审查之后还要加两位裁判做“双减”？ {#idea-dual-arbitration}

空头审查（中圣女 `Claude Opus 5.5 High`）抓过度设计，多头审查（特大龙女）抓考虑不周的漏洞，两者的意见汇总后会交给两只大肥鱼（`DeepSeek-V4.1-Flash-1214 Max`）做“双减”，砍掉不合理的挑刺，之后研发团队**只改这一轮**——多轮修改极易陷入无休止的拉锯对抗。特大龙女很擅长找出稀奇古怪、但确实能复现的极端 Case，单靠一只裁判很难拿捏，所以我们给裁判立了铁律：**“能复现 ≠ 有道理”**，只有真正阻塞用户的硬伤才放行。设置双席位一是因为对可复现缺陷的裁剪存在概率性，双裁判背靠背能大幅提升准确率；二是因为轻量模型足够便宜，多加一只几乎没有成本，却能显著保住项目的可迭代性。

### 2. 为什么要把顶层调度拆得这么细？ {#idea-top-level-split}

把顶层拆成秘书、架构师和项目负责人三个岗位，是为了彻底解决并发瓶颈。想象一下现实中的 TL：既要定方向、分任务、保架构、做 CR，还要随时应付老板过来打听旧代码逻辑——只要有一项并行不过来，全组就会卡壳。所以我们把职责拆开：秘书负责“应付老板”，架构师负责业务与技术的取舍，项目负责人就能心无旁骛地盯进度。对于这种纯调度岗位，我们推荐响应极快的模型，比如 `DeepSeek-V4.1-Flash-1214`（High 档）。

### 3. 开这么多模型，Token 消耗会不会爆炸？ {#idea-token-efficiency}

这是大家最常担心的问题，但实测结果恰恰相反：这套流程消耗的 Token 比单模型硬写更少，代码也更健壮。因为分工让合适的模型干合适的事，避免了单兵作战时的“过度思考”和反复返工。过去社区里多 Bot 协作容易翻车，在我们看来往往是因为大家用了同一种模型、同一套思维惯性——开再多窗口也只是隔离了上下文，该走偏的地方依然会走偏，甚至在代码审查时陷入“防御竞赛”。

上述模板面向的是常见的前后端协作场景，你完全可以根据自己的业务随时调整——不需要手改复杂配置，**直接跟你的秘书聊就行**。如果你调教出了趁手的项目组配置，也欢迎通过分享功能发布到 **[AI 市集](https://hikoohq.com/market)**，和大家一起交流。

![插件与市场中旗舰研发组模板详情与架构师降级接管预览：全组仅全局架构师配置降级，本机缺主模型大圣女（Opus 5.6 Max）时自动标为「暂留待配（未配置时自动降级）」并由替补 1「碳猫猫（Carbon High）」自动接管](/assets/posts/as-ai-has-written-01/market-template-preview.webp "AI 市集 · 旗舰研发组拉取配位预览：架构师由大圣女（Opus 5.6 Max）自动降级接管至碳猫猫（Carbon High）")

## 写在最后 {#closing-notes}

其实这套工作流我们在内部用了很久，之前一直没公开，主要是因为当时核心岗位重度依赖 Claude，对国内大多数朋友来说使用门槛太高。直到最近 Gemini 新模型发布，我们在内部实测中发现，它在绝大多数场合已经能无缝接棒 Claude 承担相应角色（加上我们的跨厂商自动候补机制，没有 Claude 也能直接跑满全套流程），这才趁着这个契机开源出来，分享给大家。

英雄所见略同的是，我们也看到社区里有不少朋友在探索类似的思路。不过说句实话，**这是我们 6 个人第一次做开源项目**，开发过程中发散了很多天马行空的想法，再加上我们自己日常用到的场景有限，**软件里其实还有不少路径和边界场景是没经过真实压力验证的**。我们绝不是来端着架子输出什么“标准答案”的，只是想把这套自己用着顺手的底座先摊开来，**和大家一起边用边改、一起共建一个真正开放的 AI 协作生态**。

所以，哪怕你只是遇到了一点点卡顿、一个让你疑惑的交互，或者冒出一个“这里要是能这样就好了”的念头，都非常欢迎随时丢给我们。为了让你提意见不用来回折腾，我们在应用**右下角**专门放了一个一眼就能看到的 **「提反馈 / 有问题点我」** 入口（平时嫌碍眼也可以随时在设置里关掉）：

- **不跳页、浮窗随手直提**：点开前系统会自动帮你纯净截取当前画面（不会把浮窗自己截进去），直接在原页面浮窗里选个分类、写两句话就能提交并看到回执，也可以顺手勾选脱敏后一键同步到公开 GitHub Issue；
- **复杂问题无缝展开**：如果要给截图打码、附带诊断日志或离线导出，点一下浮窗里的 **「展开详细反馈」**，刚刚填好的分类、草稿和截图会原封不动带过去，完全不用重填。

这款项目是纯 Vibe Coding 磨出来的，初期一定有不够丝滑的地方，你的每一条吐槽和建议，都会直接决定它下一章长成什么样。

明天，我们还会和大家分享这款应用里最具特色的一个设计——**《AI 的命途》**，敬请期待！

<!-- lang:en -->

Hey everyone, nice to meet you! We are **Hikoo Studio**, a six-person indie team. Caught up in the AI wave, six friends clicked and formed this nocturnal passion crew—less a traditional company, more a bunch of builders working on things we genuinely care about.

Instead of spending today talking about ourselves, we want to introduce a new friend first: our very first open-source project—**As AI Has Written** ([GitHub Repository](https://github.com/hikoohq/hikoo)).

This project grew out of an internal workflow we spent nearly half a year refining. It worked so well for us that we decided to open-source the whole thing. The core idea is dead simple: **we put our AIs in a shared group chat where each plays to its own strengths, and pick one "Secretary" to report back to you.** That exact loop built and iterated the desktop app itself—hardly demanding any babysitting from us, while burning *fewer* tokens in practice than running a single model solo.

You can [download it and try it right away](/download/), and we'll unpack the whole setup below. Before diving in, let's start with a familiar headache that kicked this whole thing off:

![As AI Has Written v0.1.4 workbench side-by-side mode comparison (Left: Daylight Archival Book Frame; Right: Borderless Focus Mode, one-click toggle in the top bar for a wider chat canvas): two parallel tracks running concurrently, Global Architect fallen back from Saintess (Opus 5.6) to Carbon Kitty (Carbon High) with stacked avatar badge, live member states, and Mid Fatfish's 10-minute patrol](/assets/posts/as-ai-has-written-01/workbench-day.webp "As AI Has Written Workbench Modes (Left: Daylight Book Frame | Right: Borderless Focus Mode, One-Click Toggle) · Two-Track Concurrency & Architect Fallback Takeover")

## Why Does a Solo AI Always Raise Your Blood Pressure? {#why-solo-ai-hurts}

Have you ever run into a very real, very frustrating quirk: sometimes an AI just refuses to talk like a human being.

Of course, by "refuses to talk like a human," we don't mean it never speaks plainly in every situation, nor that its sentences are literally unreadable. More accurately, you recognize every single word and each sentence looks fine on its own, yet after reading the whole paragraph you still have no idea what it's actually trying to say. Or maybe it *did* answer—except to avoid sounding too absolute, it first lists where the answer doesn't apply, adds a few hypothetical exceptions, and finishes by reminding you that it depends on the specific context. To be fair, those caveats aren't totally worthless. Ask it "can we do this or not?" and at least it confirms one thing: the question cannot simply be answered with a plain "yes" or "no." Whether it's doable depends on the situation.

If reading that paragraph already raised your blood pressure, congratulations—this project will probably save you a lot of grief.

Now take a deep breath and think: is an ultra-defensive AI useless? Not at all. Leave it alone to build an entire codebase, though, and it will happily bury your repo in tight coupling until nothing is maintainable. Flip the coin: is a snappy, plain-spoken AI automatically better? Nope—it'll breeze right past edge cases you never thought of, and the tavern you ship will still explode the moment a customer walks in and orders fried rice.

So what do you do?

We treat our AI models like real teammates with distinct personalities—and inside our studio, we gave them playful nicknames. Here is our quick nickname roster so the rest of the breakdown makes sense:

| Internal Nickname | Model | Personality & Strengths |
| --- | --- | --- |
| Saintess (Da Shengnu) | Claude Opus 5.6 (Max) | Strong architectural taste and discipline; excels at system skeletons, fighting over-engineering, and core guardrails (Global Architect primary) |
| Mid Saintess (Zhong Shengnu) | Claude Opus 5.5 (High) | Restrained and clean-code obsessed; focused on Bear Review to strip bloat and defensive over-engineering |
| Kitty (Maomao) | Gemini 4 Neon (xHigh) | Natural communicator, creative thinker, and strong frontend builder; great for Chief Secretary and Track Lead |
| Carbon Kitty (Tan Maomao) | Gemini 4 Carbon (High) | Structured and sharp on abstractions; serves as the cross-vendor fallback takeover seat for the Global Architect |
| Helium Kitty (Hai Maomao) | Gemini Helium (xHigh) | Sharp eye for visual polish and UX feel; dedicated to pure black-box UI & style walkthroughs |
| Elder Dragon (Da Longnu) | GPT-6.2 Sol (Max) | Rigorous logic and steady execution; focused purely on core backend logic and concise unit tests |
| Grand Dragon (Te Da Longnu) | GPT-6.3 Astra (Max) | Relentlessly picky and thorough; excels at deep edge-case audits and security vulnerability hunting |
| Big / Mid Fatfish (Da / Zhong Feiyu) | DeepSeek-V4.1-Flash-1214 (Max / High) | Blazing fast and cost-effective; High tier handles frequent dispatch patrols, Max tier handles common-sense arbitration cuts |

> [!NOTE]
> Note: This walkthrough uses our current ChatGPT and Gemini subscriptions (alongside Claude and DeepSeek) as concrete examples. We are actively benchmarking more Chinese domestic models across these engineering roles and will share full test results and domestic-model squad configurations in upcoming posts.

Human engineering teams divide roles by strength—so why not divide roles for AIs too? Put fast models on dispatch, divergent thinkers on planning, taste-driven architects on system structure, and paranoid auditors on review.

Even better, inside **As AI Has Written**, we completely **decoupled identities from seats**: every seat supports `{identity}` dynamic addressing, and critical seats can configure **cross-vendor fallback takeover**. In our flagship blueprint, **only the Global Architect** carries a fallback chain—primary **Saintess** (`Claude Opus 5.6 Max`) falling back to **Carbon Kitty** (`Gemini 4 Carbon High`). When Claude isn't configured locally or runs out of quota, Carbon Kitty steps in seamlessly, the seat name dynamically shifts to "Architect Carbon Kitty" with a stacked original-identity avatar badge, and the whole squad keeps moving without stalling.

## A Horizontally Scalable Multi-Track Flagship Dev Group (Two Tracks Shown · Stackable to N) {#ten-agent-flagship-group}

This flagship engineering group handles casual one-liner "wish" tasks effortlessly and scales horizontally across **Track 1, Track 2, and as many additional tracks as your architecture can split**—whenever a task gets complex, just talk it through with your secretary first. We split the squad into 1 Secretary + 2 global coordination seats + a 7-seat delivery loop that replicates per track, moving smoothly through five stages:

![Horizontally scalable multi-track flagship dev group (two parallel tracks shown, stackable to N): As AI Has Written hierarchy, architect fallback takeover, and parallel handoff flow](/assets/posts/as-ai-has-written-01/arch-diagram.webp "Horizontally Scalable Multi-Track Flagship Dev Group (Two Tracks · Stackable to N) · Hierarchy, Architect Fallback & Parallel Flow")

### 1. Requirement Intake & Global Dispatch (Dual-Line Async) {#stage-intake}

- **Chief Secretary** (**Kitty** `Gemini 4 Neon xHigh`): Chats directly with you to clarify goals and drops confirmed requests into the project group's backlog.
- **Group Lead** (Global seat: **Mid Fatfish** `DeepSeek-V4.1-Flash-1214 High`): Never writes a single line of code and stays out of implementation weeds—strictly handles secretary intake, progress reporting, scheduling, 10-minute patrol nudges, clearing blockers, and release coordination.

While you brainstorm a new idea with your secretary, the Group Lead keeps existing tracks moving in the background without blocking anything. Once you hand off a request, go grab a coffee or take a break—and come back to review the finished work.

### 2. Decomposition & Single-Pass Architecture Review {#stage-architecture}

- **Global Architect** (Global seat, primary: **Saintess** `Claude Opus 5.6 Max`, **fallback takeover → Carbon Kitty** `Gemini 4 Carbon High`; when Claude is unavailable or exhausted, Carbon Kitty steps in automatically as "Architect Carbon Kitty"): Dispatched by the Group Lead based on capacity, owns business direction and technical boundaries, and splits work into multiple parallel tracks (Track 1, Track 2, and beyond; for small features, the architect can write a lean spec straight for the backend seat).
- **Track Lead** (Per track: **Kitty** `Gemini 4 Neon xHigh`): One per parallel track; drafts the track's technical spec and interface contracts, runs a **single round of review** with the Architect and any upstream/downstream Track Leads, tweaks once, and starts building immediately.

### 3. Parallel Frontend & Backend Construction {#stage-implementation}

- **Track Lead** (Kitty) jumps straight into frontend UI and interaction engineering for that track.
- **Pure Backend** (Per track: **Elder Dragon** `GPT-6.2 Sol Max`, scalable `1:N` with the Track Lead): Follows the Track Lead's spec in an isolated seat, focusing strictly on backend core logic and lean unit tests without touching a single line of frontend code, then hands back to the Track Lead to integrate.

### 4. Three-Way Blind Independent Review {#stage-review}

Once the Track Lead integrates frontend and backend with a concise User Operation Guide, it dispatches a **single parallel CR round** to three independent reviewers (none of the three sees the others' feedback; all report back directly to the Track Lead):

- **Bull Reviewer / Defect Hunter** (**Grand Dragon** `GPT-6.3 Astra Max`): Hunts for what was *missed*—edge-case gaps, concurrency or state bugs, and security holes.
- **Bear Reviewer / Bloat Hunter** (**Mid Saintess** `Claude Opus 5.5 High`): Hunts for what was *overdone*—over-engineering, redundant abstractions, and bloated tests.
- **Style & UX Reviewer** (**Helium Kitty** `Gemini Helium xHigh`): Pure black-box tester who never reads a line of source code—follows the operation guide end-to-end to verify visual polish and real interaction flow (skipped automatically when a round has no UI changes).

### 5. Dual Common-Sense Arbitration ("Double Cut") & One-Pass Merge {#stage-arbitration}

- **Common-Sense Arbitrators A & B** (Both **Big Fatfish** `DeepSeek-V4.1-Flash-1214 Max`): After gathering all three review reports, the Track Lead hands them to two blind arbitrators running in parallel to slash over-defensive nitpicks and contrived pseudo-edge cases, keeping only genuine user-impacting issues.
- The trimmed must-fix list returns to the **Track Lead** for final sign-off and **one concentrated fix pass**; once unit tests go green, the branch merges and updates the Global Architect and Group Lead.

![Three-way blind code review and dual common-sense arbitration in one thread: Bull (Grand Dragon), Bear (Mid Saintess), Style & UX (Helium Kitty), and dual Big Fatfish arbitrators enforcing "reproducible does not mean reasonable"](/assets/posts/as-ai-has-written-01/review-arbitration.webp "Three-Way Blind CR (Bull / Bear / Style) + Dual Big Fatfish Arbitration Enforcing 'Reproducible ≠ Reasonable'")

As long as the Architect can split independent tracks, that 7-seat loop replicates horizontally for multi-track concurrency. **As AI Has Written iterates on itself using this exact setup.** Everyday side fixes work just as smoothly—for instance, after a remote-desktop tool went paid, our team switched to open-source RustDesk (by the way, As AI Has Written is also building remote capabilities; today it already ships 9 external channel plugins including WeChat, Lark, DingTalk, WeCom, and Telegram so multiple bots can connect straight to your secretary, with richer mobile and multi-machine sync in progress). When some Android devices blocked peripheral input and macOS gestures felt off, we forked the repo and handed it straight to our dev group—they shipped the fixes cleanly, and our team uses the fork every day.

![Sending a casual RustDesk fork request via WeChat external channel to Chief Secretary Kitty: instant 9-seat dispatch and live completion status card pushed back from the project group](/assets/posts/as-ai-has-written-01/channel-secretary.webp "WeChat External Channel Wish → Chief Secretary Kitty Dispatch → Live Group Completion Status Card")

## Three Core Design Ideas (Useful Even Without Our App) {#three-design-ideas}

Even if you aren't planning to install As AI Has Written yet, we want to share three underlying principles distilled from this workflow:

### 1. Why Add Two Arbitrators for a "Double Cut" After Code Review? {#idea-dual-arbitration}

The Bear Reviewer (Mid Saintess `Claude Opus 5.5 High`) catches over-engineering while the Bull Reviewer (Grand Dragon) catches missed flaws. We feed both reports to two Big Fatfish (`DeepSeek-V4.1-Flash-1214 Max`) instances for a blind "double cut" that strips unreasonable nitpicks, and the team does **exactly one fix pass**—multi-round review loops almost always spiral into endless tug-of-war. Grand Dragon is astonishingly good at finding bizarre, technically reproducible edge cases that a single judge struggles to weigh, so we gave our arbitrators one iron rule: **"Reproducible does not mean reasonable."** Only real user-blocking defects pass. Running two blind seats works because probabilistic trimming gets dramatically more accurate in pairs—and lightweight models are cheap enough that adding a second judge costs almost nothing while preserving long-term maintainability.

### 2. Why Split Top-Level Coordination Into Three Separate Roles? {#idea-top-level-split}

Splitting top-level coordination into Secretary, Global Architect, and Group Lead eliminates the concurrency bottleneck. Picture a real-world tech lead forced to set direction, assign tickets, guard architecture, do code reviews, *and* answer sudden questions from the boss about legacy code—the moment one thread stalls, the whole team freezes. Separating the three lets the Secretary handle human conversation, the Architect focus on technical trade-offs, and the Group Lead track execution relentlessly. For pure dispatch seats like the Group Lead, pick a blazing-fast model such as `DeepSeek-V4.1-Flash-1214` (High tier).

### 3. Doesn't Running This Many Models Make Token Spend Explode? {#idea-token-efficiency}

That's everyone's first worry, yet real measurements showed the exact opposite: this workflow spends *fewer* tokens than forcing one model to brute-force everything—and yields sturdier code. Specialization lets each model do what it's naturally good at instead of spinning in overthinking loops and endless rewrites. Many community multi-bot experiments went off the rails because every bot used the exact same model with the exact same blind spots—opening more windows only isolated context while repeating the same mistakes, or even spiraling into a defensive arms race during review.

This template targets typical full-stack work, and you can tailor it freely to your own domain—no hand-editing gnarly config files; **just tell your secretary what you want**. If you dial in a squad blueprint you love, publish it to the **[AI Marketplace](https://hikoohq.com/market)** so everyone can remix it.

![AI Marketplace seat-preview for the flagship dev-group blueprint: only the Global Architect carries fallback—when Saintess (Opus 5.6 Max) isn't configured locally, Hikoo automatically marks it deferred-with-fallback and promotes Backup 1 Carbon Kitty (Carbon High)](/assets/posts/as-ai-has-written-01/market-template-preview.webp "AI Marketplace · Flagship Blueprint Preview: Architect Fallback from Saintess (Opus 5.6 Max) to Carbon Kitty (Carbon High)")

## Closing Notes {#closing-notes}

We used this workflow internally for a long time before releasing it, mostly because key seats relied heavily on Claude—which raised the bar too high for many developers locally. Once the latest Gemini models landed and proved in internal runs that they could seamlessly pick up those roles (paired with our cross-vendor automatic fallback chains so the full workflow runs even with zero Claude access), it finally felt like the right moment to open-source it for everyone.

It's exciting to see plenty of folks in the community exploring similar territory. Honestly though, **this is the six of us shipping an open-source project for the very first time**. Along the way we chased plenty of wild ideas, and because our own daily scenarios only cover so much ground, **plenty of code paths and edge cases haven't met real-world stress yet**. We're definitely not here pretending to hand down some "official standard"—we just want to put the foundation we actually use every day on the table and **improve it openly alongside you to co-build a genuinely open AI collaboration ecosystem**.

So if you hit even a tiny stutter, a confusing button, or a "hey, wouldn't it be nice if..." thought, throw it our way anytime. To keep feedback effortless, we tucked a visible **"Feedback / Report Issue"** trigger right in the **bottom-right corner** of the app (and you can hide it in Settings anytime if you want a clean frame):

- **In-place popover, zero context switch**: Clicking it cleanly captures your current screen *before* the popover opens (never screenshotting itself); pick a category, jot two lines, submit right there for confirmation, or optionally scrub sensitive info and publish straight to a public GitHub Issue in one click.
- **Seamless escalation for complex bugs**: Need to blur parts of a screenshot, attach diagnostic logs, or export offline? Hit **"Expand Detailed Feedback"** inside the popover and your category, draft, and screenshot carry straight over with zero retyping.

This whole app was forged through pure vibe coding—there are bound to be rough corners early on, and every candid critique or idea you share directly shapes what its next chapter looks like.

Tomorrow, we'll share one of the app's most distinctive designs—**Path of AI**—stay tuned!
