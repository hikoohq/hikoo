---
slug: 23
hidden: true
date: 2027-01-27
kind: article
category: social
reading_min: 8
title_zh: "国产模型进《如 AI 所书》实战编组思路：用 48 家预设与网关混搭出低成本主力研发队"
title_en: "Building a Cost-Effective Chinese-Model Dev Squad in As AI Has Written: 48 Provider Presets, Cross-Protocol Bridging, and Role-Driven Mixing"
summary_zh: "不想折腾海外订阅，能不能靠国产主流模型和本地网关把《如 AI 所书》跑顺？本文不编造任何虚假跑分，立足内置 48 家供应商预设、三协议双向实时流式桥接、同源多协议合并与虚拟模型组容灾等真实底座能力，结合团队重度自用 DeepSeek-V4.1-Flash 的一线经验，给出按岗位特质排兵布阵与跨家族异构混搭的实用编组思路。"
summary_en: "Want to run As AI Has Written smoothly without juggling overseas subscriptions? No fabricated benchmark leaderboards here—grounded in our 48 built-in provider presets, bidirectional three-protocol streaming bridge, same-origin multi-protocol merging, virtual model-group failover, and months of daily production runs on DeepSeek-V4.1-Flash, here is a practical playbook for role-driven, cross-family domestic-model squads."
---

[第一篇](/posts/1/)发出去之后，评论区和 Issue 里收到最多的催更，几乎全都指向同一个非常现实的问题：“你们在首篇里拿海外订阅配上 DeepSeek 跑得挺丝滑，但我不想天天折腾海外信用卡、封号风险和复杂代理——**只靠国内正规 API 和国产主流模型，能不能把《如 AI 所书》的研发组顺畅拉起来？怎么编组既稳又省钱？**”

当时我们在第一篇注记里留过一句承诺：正在持续打磨国产接入与编组经验，后续专门写一篇分享。今天来兑现这份作业。

不过先把实话撂在前头：**本文不放任何虚构的“独家横向跑分榜”，也不替我们没跑过长周期压测的模型胡乱排座次。** 一来国产大模型迭代快得惊人，几乎月月发新权重，今天拍脑袋评个“第一名”，两个月后不仅过时，还容易误导大家；二来我们只有 6 个人，真没精力把十几家厂商每版新模型全岗位跑一遍统计学大样本。

今天我们只聊两件**今天装上就能直接抄作业**的真东西：第一，把国产 API、聚合路由和本地开源模型接进各大编程 CLI 的脏活累活，代码里已经全替你铺平了；第二，怎么按岗位脾气和《如 AI 所书》最核心的「跨家族异构防回音室」原则，把国产模型混搭成一支低成本主力研发队。

## 底座已经铺好：48 家预设、三协议桥接与同源一键合并 {#foundation-48-presets-and-bridging}

很多人拿国产 API 配编程 CLI 时，最劝退的往往是 Base URL 拼接、地区端点分不清、协议对不上、错误码看天书。在《如 AI 所书》内置的本地网关 **[万径通（Gate of AI）](/gate-of-ai/)** 里（平时也能单装独立小窗），我们已内置 **48 家供应商预设**，几乎把国产主流与本地推理生态铺全了。

**国内一线原厂 API：**

- **DeepSeek**：原生支持 `openai-chat` / `anthropic-messages`，带 `/user/balance` 实时余额查询，并自动把新版客户端的 `max_completion_tokens` 映射为 `max_tokens`；
- **阿里云百炼（DashScope）**：三协议原生通吃，内置 **北京、新加坡、美区弗吉尼亚、中国香港** 4 个区域端点，细化欠费（`Arrearage`）与限流（`Throttling`）提示；
- **火山方舟（Ark / BytePlus）**：三协议通吃（含 `/api/coding` Anthropic 兼容口），支持国内北京与 BytePlus 亚太/欧洲多区；
- **智谱（BigModel）**：覆盖国内 `.cn` 与国际 `Z.ai`，识别 Coding Plan 周期耗尽等专属错误码；
- **Moonshot（Kimi）** 与 **MiniMax**：支持国内外双区与实时余额/余量查询（Kimi 原生三协议，MiniMax 遇 `1004` 会提醒核对 `.com`/`.io` 密钥未混用）；
- 同步覆盖 **腾讯混元**（直连 + TokenHub 国内/新加坡/美区，防呆提醒勿填腾讯云 CAM 密钥）、**百度千帆**（三协议）、**阶跃星辰**、**百川智能**、**零一万物**。

**聚合平台、自建中转与纯本地推理：**

- **聚合平台与自建中转**：内置 **硅基流动（`.cn`/`.com`）**、**魔搭社区**、**模力方舟（Gitee AI）**、**无问芯穹**、**派欧云（PPIO，带余额查询）**，以及团队自建常用的 **New API / One API** 和 **LiteLLM Proxy**。
- **纯本地零费用推理**：内置 **Ollama**（本地 `11434` 与 Ollama Cloud）、**LM Studio**（`1234`）与 **vLLM**（`8000`），默认免鉴权直连不走代理。

扫清接入障碍的核心是网关里的两项底层机制：

1. **三协议双向实时流式桥接**：实现 **`openai-chat` ↔ `openai-responses` ↔ `anthropic-messages`** 三协议双向 JSON 与实时流式 SSE 互转（优先直连厂商原生协议端点，没有原生再平滑桥接）。你完全可以用顺手的 Claude Code、Codex、OpenCode、Qwen Code、Kimi CLI 或 MiniMax Code 直接跑国产 API。
2. **同源多协议一键合并**：以前为了同时给 Claude Code 和 OpenAI 协议工具供能，常得把同一厂商配两遍。现在网关自动扫描同源、同鉴权但分属不同协议的记录，经冲突预检与快照指纹锁**一键合并为多协议供应商**，同步无损更新关联模型组、派生身份和导出 Key，一份 Key 管全协议。

## 按岗位特质排兵布阵：死守「跨家族异构防回音室」 {#role-driven-heterogeneous-mixing}

先交一份我们团队**经过数月高强度主力自用验证的国产席位作业**：

- **调度巡检席（`lead`）& 双常识裁判席（`judge-a / judge-b`）**：工作室每天就在重度跑 **`DeepSeek-V4.1-Flash-1214`（High / Max）**。这两个岗位不拼写复杂业务代码，拼的是**响应快、守规矩、高频巡检不肉疼，以及裁判时能冷静执行“能复现 ≠ 有道理”双减裁决**。High 档盯每 10 分钟巡检、Max 档背靠背裁决，又稳又省钱。

至于架构、编码与审查席位，面对飞速迭代的国产模型，关键不在押宝某一家“全能神机”，而在于守住《如 AI 所书》的核心心法——**按岗位脾气挑模型，死守跨家族异构防回音室**。哪怕全组 100% 用国产模型，也千万别把所有席位全绑死在同一家模型上；把写代码的席位和审代码的席位错开家族，配合原生 `stateless` 无记忆盲审，才能真正吃满交叉检错的红利：

| 岗位群 | 核心诉求 | 国产混搭选型思路 | 注意事项 |
| --- | --- | --- | --- |
| **调度组长 & 双常识裁判** | 极速响应、低成本高频、判断讲常识 | **团队实跑验证**：直接配 `DeepSeek-V4.1-Flash`（High / Max）或同级快模型 | 裁判别配爱钻牛角尖的重型模型，防 5 分钟内超时 |
| **全局架构师 & `plan-reviewer`** | 全局抽象、长文件理解、高杠杆取舍（调用频次低） | 选最信任的**国产强推理 / 长上下文旗舰**，**并把两席错开到不同厂商** | 把预算刀刃花在这里最划算 |
| **秘书 / 方向负责 & 纯后端** | 多轮沟通、工具调用稳、多文件改动精准 | 挑各家编程专项优化的**主力代码模型**，前后端尽量错开家族或供应商 | 优先走原生协议端点，降低工具调用折损 |
| **多头审查 & 空头审查** | 多头专抓漏，空头专砍过度设计与冗余 | **铁律：必须与写代码席位跨家族！** 严谨推理做多头，克制精简做空头 | 靠原生 `stateless` 无记忆真正背靠背盲审 |
| **黑盒样式审查（`ux-reviewer`）** | 读真实页面截图、走查交互视觉红线 | **必须选具备多模态视觉能力的模型**；纯后端任务直接套 9 席模板免配 | 切忌塞纯文本模型到视觉走查席 |

## 省钱又抗造的三招实操技巧 {#three-practical-tactics}

选好各岗位的大致分工之后，配合《如 AI 所书》和「万径通」里自带的几样小机关，可以把国产编组的稳定性和性价比再往上提一大截：

- **虚拟模型组配 `priority` / `smart-reset` 容灾**：国产原厂在晚高峰偶尔也会遇到 `429` 限流或短暂过载。最省心的解法，是建一个虚拟模型组，把同款模型的原厂直连做第一顺位主路，后面挂上阿里云百炼、火山方舟或硅基流动做备路。日常选 `priority`，主路一遇限流、欠费或上游异常，健康追踪器立刻把它打入冷却（`cooldown`）并毫秒切备路；如果你同时买了两三家的包月 Coding 套餐或按周期刷新的额度包，改选 `smart-reset` 按重置窗口自动排班，优先吃快刷新的额度，夜班跑长任务不半路趴窝。
- **3 席或 9 席冷启动 + 3 阶匹配一键落模板**：真没必要一上来就手捏 17 席大群。最顺滑的起步路线是先在网关配通 2–3 家手头有额度的国产厂商，电脑上装一两款主力 GA CLI（比如 OpenCode、Claude Code、Qwen Code、Kimi CLI 或 MiniMax Code），再去 AI 市集导入 `hikoo-light-quickfix`（3 席）或 `hikoo-backend`（9 席）——利用导入弹窗里的 Tier 3 网关智能匹配一键把席位映射到国产模型组，5 分钟内就能跑通第一单真实任务，摸清各家模型在自己仓库里的脾气后再扩成 10 席或 17 席。
- **隐私敏感和零成本杂活留给本地 Ollama / LM Studio / vLLM**：手里有大内存 Mac 或独显时，顺手把本地跑起来的开源模型当作免鉴权直连供应商挂进网关，专门承接内网代码粗筛、私密项目文档总结或日常轻量脚本测试——数据 100% 不出本机，流量一毛钱不花。

## 坦诚交代局限，也诚邀社区共建 {#honest-limits-and-community}

有两处真实边界必须如实说明：一是国产各家在 `anthropic-messages` / `openai-responses` 兼容层的推理字段和工具调用细节存在差异，且经本地跨协议桥接时，OpenAI Responses 特有的 `previous_response_id` 无法跨供应商续接（网关会明确拦护提示提交完整上下文）；二是除 DeepSeek、Moonshot、MiniMax 和 PPIO 外，不少国内大云目前只支持控制台手查余额（`manual-only`），本地账单仍可在网关内统一核算。

另外再老实说一句：国产新模型几乎月月刷新，我们 6 个人目前只有调度与双裁判席的 DeepSeek 跑透了数月高强度主力实战，其他岗位的更多国产长测我们仍在持续补跑。如果你已经用国产模型在《如 AI 所书》里混搭出又稳又省的神仙编组，特别欢迎一键投稿分享到 [AI 市集](https://hikoohq.com/market)，或来 [Hikoo GitHub](https://github.com/hikoohq/hikoo) 晒配方聊踩坑——开源社区的集体实测，比任何榜单都靠谱！

<!-- lang:en -->

Ever since [our first post](/posts/1/) went live, the #1 follow-up request across comments and GitHub Issues has been refreshingly practical: "Your overseas subscriptions paired with DeepSeek ran great in the demo, sure—but I don't want to wrestle with foreign credit cards, account bans, or flaky proxies every week. **Can I run As AI Has Written smoothly using official Chinese APIs and mainstream domestic models alone—and how should I mix them so the squad stays both reliable and affordable?**"

We left a promise in the note of that first post that we'd keep refining our domestic-model integrations and write a dedicated playbook once it was ready. Today, we're keeping that promise.

First, let's lay our cards on the table: **there is no fabricated "exclusive head-to-head leaderboard" in this article, and we won't invent rankings for models we haven't stress-tested over long sprints.** For one thing, Chinese flagship models iterate at blistering speed—new checkpoints drop almost monthly, so any hand-wavy "#1 crown" we crown today would be stale (and misleading) two months from now. For another, there are only six of us; we genuinely don't have the bandwidth to run statistically significant multi-month benchmarks across every seat for a dozen vendors' fresh releases.

Instead, we're sharing two things you can **actually put to work today**: first, the plumbing that wires domestic APIs, aggregators, and local open-weight models into your favorite coding CLIs is already built and ready; second, how to assemble a lean, low-cost domestic dev squad around seat personalities and the core rule of **As AI Has Written**—**cross-family heterogeneity to kill the echo chamber**.

## The Plumbing Is Already Done: 48 Provider Presets, Three-Protocol Bridging, and One-Click Merging {#foundation-48-presets-and-bridging}

What makes most developers give up when wiring domestic APIs into coding CLIs isn't model quality—it's hunting down Base URLs, mixing up regional endpoints, fighting protocol mismatches, and decoding cryptic error codes. Inside **[Gate of AI](/gate-of-ai/)**—the local gateway built directly into **As AI Has Written** (and also available as a standalone mini-window app)—we already ship **48 provider presets** covering virtually the entire Chinese API and local-inference ecosystem.

**First-party Chinese model APIs:**

- **DeepSeek**: Native `openai-chat` and `anthropic-messages` support, live balance checks via `/user/balance`, and automatic remapping of modern clients' `max_completion_tokens` into `max_tokens`.
- **Alibaba Cloud Bailian (DashScope)**: Native support across all three protocols, built-in **Beijing, Singapore, US-Virginia, and Hong Kong** regional endpoints, plus clear diagnostics for `Arrearage` and `Throttling` errors.
- **Volcengine Ark / BytePlus**: All three protocols supported (including the `/api/coding` Anthropic-compatible route), covering Mainland Beijing plus BytePlus Asia-Pacific and Europe regions.
- **Zhipu (BigModel)**: Covers both domestic `.cn` and international `Z.ai` endpoints, recognizing Coding Plan quota exhaustion and vendor-specific error codes.
- **Moonshot (Kimi)** & **MiniMax**: Dual domestic/international regions with live balance/allowance checks (Kimi supports all three protocols natively; on error `1004`, MiniMax warns you to verify you didn't cross a `.com` key with a `.io` endpoint).
- Plus **Tencent Hunyuan** (direct + TokenHub Mainland/Singapore/US regions, with a guardrail reminding you not to paste Tencent Cloud CAM keys), **Baidu Qianfan** (all three protocols), **StepFun**, **Baichuan**, and **01.AI (Yi)**.

**Aggregators, self-hosted proxies, and zero-cost local inference:**

- **Aggregators & self-hosted relays**: Built-in presets for **SiliconFlow (`.cn` / `.com`)**, **ModelScope**, **Gitee AI**, **Infini-AI**, **PPIO** (with live balance checks), plus team self-hosted staples **New API / One API** and **LiteLLM Proxy**.
- **Pure local zero-cost inference**: Built-in **Ollama** (local `11434` and Ollama Cloud), **LM Studio** (`1234`), and **vLLM** (`8000`), configured for direct no-auth, no-proxy connections out of the box.

Two gateway mechanics under the hood do the heavy lifting:

1. **Bidirectional real-time streaming bridge across all three protocols**: Seamless JSON and live SSE translation among **`openai-chat` ↔ `openai-responses` ↔ `anthropic-messages`** (always hitting a provider's native endpoint first and only bridging when a native route doesn't exist). That means you can drive Claude Code, Codex, OpenCode, Qwen Code, Kimi CLI, or MiniMax Code straight through domestic APIs without fighting protocol walls.
2. **One-click same-origin multi-protocol merging**: Previously, serving both Claude Code and OpenAI-protocol CLIs meant maintaining duplicate records for the same vendor. Gate of AI now detects records sharing the same origin and credentials across different protocols, runs conflict preflight with a snapshot fingerprint lock, and **merges them into one multi-protocol provider in a single click**—losslessly updating linked model groups, derived identities, and exported keys so one API key powers every protocol.

## Matching Models to Roles: Guarding Against the Single-Family Echo Chamber {#role-driven-heterogeneous-mixing}

First, here is the domestic-model assignment our studio has **battle-tested daily for months at heavy production volume**:

- **Dispatch Lead (`lead`) & Dual Common-Sense Arbitrators (`judge-a / judge-b`)**: Our studio runs **`DeepSeek-V4.1-Flash-1214` (High / Max)** on these seats every single day. Neither role is about writing gnarly business logic—they demand **blazing latency, rule obedience, painless cost on 10-minute patrol loops, and calm common-sense judgment enforcing "reproducible does not mean reasonable."** High tier runs the 10-minute patrol; Max tier runs blind double-cut arbitration—rock solid and ridiculously economical.

For architecture, coding, and code review seats, chasing one mythical "best all-around model" misses the point—especially when Chinese models leapfrog each other every few weeks. The real leverage comes from **As AI Has Written**'s core playbook: **match models to seat temperament and strictly preserve cross-family diversity.** Even in a 100% Chinese-model squad, never bind every seat to the same model family. Separate who writes the code from who reviews it, pair that with native `stateless` blind review, and cross-checking starts paying huge dividends:

| Seat Group | Core Demand | Domestic Mixing Strategy | Watchouts |
| --- | --- | --- | --- |
| **Group Lead & Dual Arbitrators** | Ultra-fast response, cheap high-frequency runs, practical judgment | **Studio-proven**: `DeepSeek-V4.1-Flash` (High / Max) or comparable fast model | Keep hyper-pedantic heavy reasoning models off judge seats so arbitration doesn't time out within 5 min |
| **Global Architect & `plan-reviewer`** | High-level abstraction, long-file comprehension, high-leverage trade-offs (low call volume) | Pick your most trusted **domestic reasoning / long-context flagships**, **and put the two seats on different vendors** | Best place to spend top-tier token budget |
| **Secretary / Track Lead & Pure Backend** | Multi-turn clarity, steady tool calling, clean multi-file edits | Pick **coding-specialized workhorse models** from different vendors or model families across frontend and backend | Prefer native protocol endpoints to avoid tool-calling translation friction |
| **Bull Reviewer & Bear Reviewer** | Bull hunts missed flaws; Bear cuts bloat and over-engineering | **Iron rule: must be a different model family from the coders!** Strict reasoner on Bull, minimalist taste on Bear | Rely on native `stateless` isolation for genuine blind review |
| **Black-Box Style Reviewer (`ux-reviewer`)** | Inspects real rendered screenshots and UI/UX guardrails | **Must use a multimodal vision-capable model**; skip entirely via the 9-seat template for pure backend work | Never assign a text-only model to visual walkthroughs |

## Three Practical Tricks to Save Money and Survive Peak-Hour Limits {#three-practical-tactics}

Once your rough seat lineup is sketched out, three built-in tricks across **As AI Has Written** and Gate of AI make domestic squads dramatically tougher and cheaper to run:

- **Failover virtual model groups with `priority` or `smart-reset`**: Even top domestic first-party APIs hit `429` rate limits or evening traffic spikes now and then. Create a virtual model group with the first-party direct route in slot #1, backed up by Alibaba Bailian, Volcengine Ark, or SiliconFlow behind it. Under `priority`, the moment the primary route hits throttling, zero balance, or an upstream hiccup, the health tracker places it in `cooldown` and flips to backup in milliseconds. If you carry monthly Coding Plans or periodic quota packs across two or three providers, switch to `smart-reset` so Gate of AI schedules around reset windows—burning soon-to-refresh quotas first so overnight builds don't stall halfway through.
- **Cold-start with 3 or 9 seats + Tier 3 one-click template mapping**: Don't try hand-crafting a 17-seat flagship on day one. Configure 2–3 domestic providers you already have credits on inside Gate of AI, install one or two GA CLIs (such as OpenCode, Claude Code, Qwen Code, Kimi CLI, or MiniMax Code), and import `hikoo-light-quickfix` (3 seats) or `hikoo-backend` (9 seats) from the AI Marketplace. Use Tier 3 gateway smart matching in the import modal to wire seats straight to your domestic model groups—you'll run your first real ticket in under five minutes, learn how each model behaves on *your* repo, and scale up to 10 or 17 seats once you have real intuition.
- **Offload private and zero-cost chores to local Ollama / LM Studio / vLLM**: If you have a high-RAM Mac or discrete GPU, wire your local open-weight runner into Gate of AI as a direct no-auth provider for intranet code triage, confidential doc summaries, or lightweight script checks—100% local data, zero token bill.

## Honest Limitations—and an Open Call to the Community {#honest-limits-and-community}

Two honest caveats before you jump in: first, domestic providers still have subtle dialect differences across `anthropic-messages` and `openai-responses` reasoning fields and tool calls, and when bridging protocols locally, OpenAI Responses' `previous_response_id` cannot resume across different upstream vendors (Gate of AI blocks it cleanly and prompts the client to send full context). Second, outside DeepSeek, Moonshot, MiniMax, and PPIO, most major Chinese clouds only expose account balances manually in their web consoles (`manual-only`), though Gate of AI still tracks local token and cost ledgers across all of them.

One last honest note: domestic models move so fast that our 6-person team has only logged months of heavy daily mileage on DeepSeek for dispatch and dual arbitration—we're still running long-horizon trials across other seats. If you've already brewed a rock-solid, low-cost domestic squad inside **As AI Has Written**, we'd love for you to publish it straight to the [AI Marketplace](https://hikoohq.com/market) in one click, or drop by [Hikoo GitHub](https://github.com/hikoohq/hikoo) to share your recipe and war stories. Real field notes from the open-source community beat every benchmark chart on earth.
