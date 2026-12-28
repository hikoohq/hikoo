---
slug: 8
hidden: true
date: 2027-01-06
kind: article
category: social
reading_min: 8
title_zh: 多 AI 组队到底烧不烧钱？拆解《如 AI 所书》的三协议流式桥接、smart-reset 与双层账号池
title_en: "Does Multi-AI Teamwork Burn Through Your Wallet? Inside As AI Has Written's Tri-Protocol Streaming Bridge, smart-reset, and Two-Tier Account Pools"
summary_zh: 拆解《如 AI 所书》背后如何让 10 席研发组既不断粮又不花冤枉钱：三协议双向流式桥接（自动注入 Anthropic 缓存控制与图片重排）、smart-reset 优先消化快重置额度、单飞半开熔断与双层免费/付费账号池、32 KiB 零开销会话亲和与带 HMAC 回滚的供应商合并。
summary_en: "How As AI Has Written keeps a 10-seat dev group fed without wasting money: bidirectional tri-protocol streaming translation (with automatic Anthropic cache_control injection and tool-result image reordering), smart-reset routing for soon-to-reset windows, single-flight half-open circuit breakers, two-tier free/paid account pools, 32 KiB zero-overhead session affinity, and HMAC-signed provider merging with full rollback."
---

每次聊起在[《如 AI 所书》](/as-ai-has-written/)里拉一支 10 席全能研发组（甚至 17 席双方向旗舰组）协同写代码，大家第一反应几乎都是同一句：

「听着挺爽，但这跑一天，是不是烧钱烧得肉疼？」

我们自己就是个 6 人小团队，既没有无限企业卡，也舍不得拿真金白银喂无效返工。高强度自用几个月下来，我们发现多 AI 协作真正让人肉疼的，往往不是正经写代码花掉的那点 token，而是三笔极其冤枉的隐性损耗：

1. **半夜撞 `429` 限流断片**：架构师方案推演到第八步突然被上游掐断，长上下文直接作废重跑，等于白烧两遍；
2. **订阅额度白白过期、付费余额反被先烧**：手头两三个订阅号，A 号的 5 小时/7 天周期窗再过两小时就重置、还剩大半额度没用，任务却全砸在 B 号上，甚至提前动到了按量付费积分；
3. **协议墙卡死备选路线**：主力编程终端吃的是 Anthropic Messages 或 OpenAI Responses 协议，临时想切一家只给 OpenAI Chat 端点的性价比上游顶班，协议对不上只能干瞪眼。

为了把这三笔冤枉账彻底打平，我们在《如 AI 所书》的底层把[「万径通（Gate of AI）」](/gate-of-ai/)本地模型网关和[「命途（Path of AI）」](/path-of-ai/)双层账号池拧成了一套“不断粮又省钱”的调度链路。下面按真实请求流经的顺序，逐层拆开看里面藏着哪些工程细节。

## 一、三协议全双向流式桥接：打破协议墙，顺手帮你省缓存钱 {#tri-protocol-streaming-bridge}

先划清技术边界：本地网关「万径通」实现的是 **`openai-chat` ↔ `openai-responses` ↔ `anthropic-messages`** 三协议之间的全双向 JSON 与实时流式 SSE 互转；Google Gemini 则通过 OpenAI 兼容端点走 `openai-chat` 加专属适配器接入（负责 `pageToken` 分页拉模型，以及把 `RESOURCE_EXHAUSTED` 细分成每日硬限与瞬时限速）。

跨协议写个基础字段映射不难，但放进每天几百轮带工具调用、带截图的真实研发流里，坑全在边角料上。我们在 `protocol-bridge.ts` 与 `protocol-sse.ts` 里重点啃下了四个实战细节：

- **桥接到 Anthropic 自动注缓存锚点**：客户端原本走 OpenAI 协议时，不会主动填 Anthropic Prompt Caching 字段。转换器发往 `anthropic-messages` 时，会**自动给 `system` 文本块和最后一条消息的最后一个内容块注入 `cache_control: { type: "ephemeral" }`**，多轮长上下文不用改客户端就能自动吃上缓存折扣。
- **桥接到 OpenAI Chat 自动保计量**：发往 `openai-chat` 的流式请求，自动补上 `stream_options: { include_usage: true }`，避免跨协议后丢掉末尾 token 账单。
- **`tool_result` 带图自动重排**：像黑盒样式审查看截图时，Anthropic 允许 `tool_result` 直接带图，但 `openai-chat` 的 `tool` 角色不认图片。网关会自动把图片抽离出来，原位留一句占位提示，再把图片顺势挂进紧随其后的 `user` 消息里绕开 API 报错。
- **严格保序的 SSE 状态机**：Chat 与 Responses 的文本和工具碎片可能交错到达，但 Anthropic 要求每个 `content_block` 按索引严格开合。我们的 `ModelStream` 会把**第 0 块零缓冲实时透传**保住首字延迟，其余交错块先暂存、结束时按序发出 `content_block_start → delta → stop`，还会给空参工具调用补全 `"{}"` 防下游解析崩溃。

边界同样坦白：跨协议目前只支持纯文本、图片和标准函数工具，**不支持透传结构化 `response_format`、`n > 1` 多候选或原生文档附件**；若拿着 `openai-responses` 的 `previous_response_id` 硬切其他协议，也会直接提示改发完整对话历史。

## 二、虚拟模型组、`smart-reset` 与单飞熔断：先吃快过期的，挂了无感救场 {#virtual-groups-smart-reset}

打通协议后，多条上游路线可以装进同一个**虚拟模型组**统一暴露。路由时原生同协议路线永远排在桥接路线之前；同层内除了 `priority`（优先级）和 `round-robin`（就绪轮询），我们最常用的是专治额度浪费的 **`smart-reset` 策略**：

```text
候选路线 → 剔除已耗尽 / 限流 / 过期 / 任一周期窗 usedPercent ≥ 90% 的高危路线
        → 取每条路线最长周期窗口的 resetsAt（按小时分桶）
        → 最快要重置的路线排在最前面
```

卡死 `< 90%` 红线是为了防止临门一脚被截胡，同时把健康且最快要清零的订阅窗推上第一顺位，绝不让马上过期的额度白白浪费。

如果某路半道掉链子，背后有三道容灾兜底：

1. **同路指数抖动重试**：瞬态上游报错先在同路按 **`300ms → 1,000ms → 2,500ms`**（叠加 `0.8–1.2x` 随机抖动）最多重试 3 次，原地消化网络毛刺。
2. **四态熔断 + 单飞 `half-open` 防惊群**：`HealthTracker` 维护 `healthy → cooldown → half-open → exhausted` 状态机——撞 `429` 立刻冷却，瞬态连错 **3 次**冷却（默认 60 秒，尊重上游 `Retry-After` 与重置时间，上限 600 秒）；冷却一到进入 **`half-open` 单飞探针**，通过 `tryAcquireHalfOpenProbe` 保证同一时刻全站**只放 1 个探针请求**去试探，其余并发继续绕道备选，避免“惊群效应”把刚缓过来的上游瞬间打死；确认为耗尽则标 `exhausted` 直到周期重置自动恢复。
3. **A6 真实报错保证**：跨路救场时不会急着丢掉上一路的可重试错误，而是暂存在 `pendingError` 里直到下一路真正发包才释放；如果全组候选都挂了，网关会把**最后一路真实上游报错原样透传**（仅脱敏密钥），排障不用猜谜。

## 三、命途双层账号池：先吃免费窗、最后动付费积分、单身份绝不串扣 {#two-tier-account-pools}

对于 Claude Code、Codex 这类原生登录 CLI，「命途（Path of AI）」在运行时层把多个隔离目录的受管账号（连同只读的「本机原生」槽位）编成一条顺序账号池，严格按两层挑号：

| 池内层级 | 调度规则 | 省钱与不断粮作用 |
| --- | --- | --- |
| **第一层：`free-window`** | 5h / 7d 周期订阅窗仍有余量的全部可用账号（**永远先遍历完这一层**） | 只要全池还有任意免费订阅窗可用，绝不碰付费兜底余额 |
| **第二层：`paid-credits`** | 周期窗已满但允许消耗付费积分且余额 > 0（**全池免费窗耗尽才启用**） | 紧急任务不断片；一旦前序账号跨过重置时间，下次调度立刻自动切回 `free-window` |
| **跳过层：`cooldown` / `exhausted` / `unavailable`** | 限流冷却、周期耗尽、已登出或停用 | 自动绕过并汇总 `earliestResetAt`，全挂时明确告知最早恢复时刻 |

在此之上还有两刀防误伤设计：一是**按模型族独立配额桶（`projectQuotaForBuckets`）**——重型模型桶烧满冷却时，池子只投影当前模型声明的配额桶，绝不误伤同账号下还能正常跑的轻型模型；二是**单身份三路供能严格互斥**——一个身份在「模型网关」「指定单账号」「顺序账号池」里严格三选一，源码校验层直接拦住混配，彻底杜绝白天走订阅、半夜静默串扣高价按量 API 的账单惊吓。

## 四、32 KiB 零开销会话亲和 & 带 HMAC 回滚的供应商合并 {#session-affinity-and-provider-merge}

还有两个幕后小工程特别提手感：

**OpenAI Responses 会话亲和（`affinity.ts`）**：多上游模型组遇到带 `previous_response_id` 的请求，第二次飘到另一家供应商就会直接报错；但如果为了抓一个 ID 而把整段流式响应全缓存在内存里，开销又太大。我们的解法非常克制——只在透传流上挂一个**只窥视前 `32 KiB`** 的轻量探针抓出 `response.id`（哪怕某条 SSE 事件超过 32 KiB 被截断，也有手写的顶层 JSON 字段扫描器兜底抠出 `id`），然后立刻停止窥视，把映射存进 **500 条上限的 LRU `ResponseAffinityStore`** 钉死回原上游；如果该回应当初其实是跨协议桥接伪造出来的，就会在表里打上 `\0bridged` 哨兵标记，拦截后续跨供应商孤儿续接并提示提交完整对话。

**同源多协议供应商一键合并（`provider-merge.ts`）**：过去同一家供应商同时开 OpenAI Chat、Responses 和 Anthropic 三个兼容端点，得建三张供应商卡片，改一次 Key 要改三处。现在网关自动扫描同源同鉴权且协议不冲突的候选卡片，预览阶段先过一遍 13 类冲突体检（API Key 是否一致、代理设置是否相同、合并后派生身份的默认模型会不会漂移、模型组里会不会撞出重复路线等），并签发 **HMAC-SHA256 预览指纹**防并发篡改；提交时自动迁移受影响的模型组、派生身份与导出 Key，**迁移中途任一步失败立刻按逆序栈全量回滚**，不留半残状态（仅极端情况下多个来源删掉一部分后后续删除失败，也会抛出 `MERGE_SOURCE_DELETE_INCOMPLETE` 诚实列出已删与剩余清单）。

## 坦白局 {#honest-confession}

多 AI 并行写代码，总消耗肯定比单人手敲高，任何网关和账号池都不可能把账单变零。它们真正做的，是把快过期的订阅窗先吃掉、把跨协议缓存自动吃满、把撞限流的返工损失压下来，让免费窗和付费余额严守边界。

这套能力全嵌在《如 AI 所书》里；如果你暂时只需要多协议本地网关或多订阅账号池，也可以单独装[《万径通》](/gate-of-ai/)或[《命途》](/path-of-ai/)小窗。全部代码开源在 [GitHub](https://github.com/hikoohq/hikoo)，欢迎装上实测，踩到新坑随时丢 Issue 一起填。

<!-- lang:en -->

Whenever we talk about spinning up a 10-seat all-round dev group—or even a 17-seat dual-track flagship squad—inside [As AI Has Written](/as-ai-has-written/), almost everyone's first reaction is the exact same question:

"Sounds awesome, sure—but running that all day, doesn't it burn a hole straight through your wallet?"

We are a six-person indie team. We don't have an unlimited corporate card, and we hate pouring real money into avoidable rework. After months of heavy daily dogfooding, we noticed that what actually stings in multi-AI coding is rarely the tokens spent writing good code—it's three maddeningly avoidable hidden drains:

1. **Hitting a `429` rate limit mid-flight at 2 AM**: Your architect is eight steps deep into a design plan when the upstream cuts the stream. A huge context window evaporates and has to be re-run from scratch—paying twice for nothing.
2. **Watching subscription windows expire unused while paid credits burn first**: You have two or three subscriptions. Account A's 5-hour or 7-day cycle resets in two hours with half its quota untouched, yet all new tasks hammer Account B—or worse, dip early into pay-as-you-go credits.
3. **Protocol walls locking out cheaper backups**: Your favorite coding CLI speaks Anthropic Messages or OpenAI Responses, while the cost-effective backup provider you want to tap only exposes an OpenAI Chat endpoint. Mismatched protocols leave you stuck staring at the screen.

To wipe out all three of those unnecessary bills, we wired [Gate of AI](/gate-of-ai/) (our local model gateway) and [Path of AI](/path-of-ai/) (our two-tier account pool) into a single routing pipeline underneath As AI Has Written designed to keep squads fed without wasting money. Let's walk through the engineering layer by layer, following the exact path of a real request.

## 1. Bidirectional Tri-Protocol Streaming Bridge: Breaking Protocol Walls and Saving on Cache {#tri-protocol-streaming-bridge}

First, let's draw the technical boundary clearly: Gate of AI implements full bidirectional JSON and real-time streaming SSE translation across **`openai-chat` ↔ `openai-responses` ↔ `anthropic-messages`**. Google Gemini plugs in through its OpenAI-compatible endpoint over `openai-chat` paired with a dedicated adapter (handling `pageToken` pagination when listing models and splitting `RESOURCE_EXHAUSTED` into hard daily caps versus transient rate limits).

Writing a toy field mapper between APIs is easy. Surviving hundreds of daily coding turns packed with tool calls and UI screenshots is where the real edge cases hide. Inside `protocol-bridge.ts` and `protocol-sse.ts`, we focused on four battle-tested details:

- **Automatic prompt-cache injection when bridging to Anthropic**: Clients speaking OpenAI protocols never populate Anthropic Prompt Caching markers. Whenever the bridge translates a request into `anthropic-messages`, it **automatically injects `cache_control: { type: "ephemeral" }` onto `system` text blocks and the final content block of the last message**—so multi-turn long contexts earn cache discounts without touching client code.
- **Preserving token accounting when bridging to OpenAI Chat**: Streaming requests translated to `openai-chat` automatically inject `stream_options: { include_usage: true }`, ensuring cross-protocol hops never drop trailing token usage metrics.
- **Reordering images inside `tool_result`**: During black-box style reviews, Anthropic lets a `tool_result` carry screenshots directly, whereas `openai-chat`'s `tool` role rejects images. The gateway automatically extracts the images, leaves a brief placeholder note in place, and attaches the screenshots to the immediately following `user` message to avoid API errors.
- **Strict-order SSE state machine**: Text and tool-call fragments from Chat and Responses can arrive interleaved, but Anthropic demands that every `content_block` open and close strictly by index. Our `ModelStream` streams **block 0 with zero buffering** to protect time-to-first-token, buffers interleaved blocks, emits cleanly ordered `content_block_start → delta → stop` events at close, and fills empty-argument tool calls with `"{}"` so downstream parsers never choke.

We are equally candid about boundaries: cross-protocol bridging currently supports plain text, images, and standard function tools—**it does not pass through structured `response_format`, `n > 1` multi-candidates, or native document attachments**. And if you try to jump protocols mid-thread while carrying an `openai-responses` `previous_response_id`, the gateway tells you straight up to send the full conversation history instead.

## 2. Virtual Model Groups, `smart-reset`, and Single-Flight Circuit Breakers {#virtual-groups-smart-reset}

Once protocols can talk to each other, multiple upstream routes pack neatly into a single **virtual model group**. Native same-protocol routes always outrank bridged ones. Within each tier, alongside `priority` and `round-robin`, our daily workhorse against wasted subscription quota is **`smart-reset`**:

```text
Candidate routes → filter out exhausted / rate-limited / expired routes,
                   and any route with a cycle window at usedPercent ≥ 90%
                 → take each route's longest cycle window resetsAt (bucketed by hour)
                 → put the soonest-to-reset route at the very front
```

The hard `< 90%` cutoff keeps you from getting clipped right before the finish line while pushing healthy, soonest-expiring subscription windows to the front of the queue—so quota about to reset never goes to waste.

When a route stumbles mid-run, three resilience layers catch it:

1. **Same-route exponential jitter retry**: Transient upstream glitches retry up to 3 times on the same route at **`300ms → 1,000ms → 2,500ms`** (with `0.8–1.2x` random jitter), absorbing quick network hiccups in place.
2. **Four-state circuit breaker + single-flight `half-open` probe**: `HealthTracker` runs a `healthy → cooldown → half-open → exhausted` state machine. A `429` triggers immediate cooldown; **3 consecutive transient errors** trigger cooldown as well (60 seconds default, honoring upstream `Retry-After` and reset timestamps up to 600 seconds). Once cooldown expires, the route enters **`half-open`** and `tryAcquireHalfOpenProbe` enforces **strictly 1 probe request at a time** across the entire app while other concurrent traffic stays routed to backups—preventing a thundering herd from knocking a recovering upstream right back down. Confirmed quota exhaustion marks the route `exhausted` until its cycle resets automatically.
3. **A6 real-error fidelity**: During cross-route failover, retryable errors aren't silently discarded—they stay parked in `pendingError` until the next route actually dispatches. If every candidate in the group goes down, the gateway forwards **the final route's real upstream error verbatim** (secrets redacted), so debugging never turns into guesswork.

## 3. Path of AI's Two-Tier Account Pool: Free Windows First, Paid Credits Last, Zero Cross-Billing {#two-tier-account-pools}

For native-login CLIs like Claude Code and Codex, Path of AI orchestrates multiple directory-isolated managed accounts (alongside your read-only "Local Native" slot) into a sequential account pool strictly divided into two active tiers:

| Pool Tier | Routing Rule | Why It Saves Money & Prevents Stalls |
| --- | --- | --- |
| **Tier 1: `free-window`** | All usable accounts with remaining 5h / 7d subscription window headroom (**always exhausted first**) | As long as any free subscription window in the pool has room, paid credit balances stay untouched |
| **Tier 2: `paid-credits`** | Cycle window full, paid-credit fallback enabled, and balance > 0 (**only unlocked once all free windows run dry**) | Urgent runs keep moving; the moment an earlier account crosses its reset timestamp, scheduling snaps right back to `free-window` |
| **Skipped: `cooldown` / `exhausted` / `unavailable`** | Rate-limited, cycle exhausted, logged out, or disabled | Automatically bypassed while aggregating `earliestResetAt`, telling you exactly when the first slot recovers if everything is dry |

Two more guardrails keep you out of trouble. First, **per-model-family quota bucket projection (`projectQuotaForBuckets`)**: when a heavy model bucket hits cooldown, the pool projects only the bucket declared by the requested model, so lighter models on the same account keep humming without false lockouts. Second, **strict three-way supply mutual exclusivity per identity**: a single identity must pick exactly one of Model Gateway, Single Assigned Account, or Sequential Account Pool—enforced right in the validation layer—eliminating the nightmare of running on a subscription all day only to silently rack up pricey pay-as-you-go API charges overnight.

## 4. 32 KiB Zero-Overhead Session Affinity & Provider Merging With HMAC Rollback {#session-affinity-and-provider-merge}

Two quieter pieces of plumbing make everyday use noticeably smoother:

**OpenAI Responses session affinity (`affinity.ts`)**: When a multi-upstream group handles a request carrying `previous_response_id`, drifting to a different provider on turn two breaks immediately. Yet buffering entire streaming responses in RAM just to scrape one ID is way too heavy. Our fix stays lean: we attach a tiny tap to the pass-through stream that **peeks only the first `32 KiB`** to capture `response.id` (complete with a hand-written top-level JSON field scanner fallback in case an SSE frame exceeds 32 KiB and truncates), then stops peeking right away. The mapping goes into a **500-entry LRU `ResponseAffinityStore`** pinning follow-ups back to the original upstream. If that response was originally synthesized through cross-protocol bridging, the store tags it with a `\0bridged` sentinel to block orphaned cross-provider continuations and prompt for full conversation history instead.

**One-click same-origin multi-protocol provider merge (`provider-merge.ts`)**: Previously, if one vendor exposed OpenAI Chat, Responses, and Anthropic-compatible endpoints simultaneously, you ended up juggling three separate provider cards and updating your API key in three places. Now the gateway scans for same-origin, same-auth cards with non-overlapping protocols. Preview mode runs 13 conflict checks (matching API keys, matching proxies, whether derived identities' default models would drift, whether model groups would collide into duplicate routes, and more) and mints an **HMAC-SHA256 preview fingerprint** against concurrent edits. On commit, it migrates affected model groups, derived identities, and export keys—and **if any step fails midway, a reverse-order rollback stack restores everything cleanly** (and in the rare case where deleting multiple source cards fails partway through, it throws `MERGE_SOURCE_DELETE_INCOMPLETE` honestly reporting what was deleted and what remains).

## Real Talk {#honest-confession}

Let's be straight: parallel multi-AI coding will always use more tokens than one developer typing solo, and no gateway or account pool can magically turn your bill to zero. What they *do* accomplish is burning soon-to-expire subscription windows first, capturing cross-protocol prompt caching automatically, cutting down rate-limit rework, and keeping a thick firewall between free windows and paid balances.

Everything here is built straight into As AI Has Written. If you only need the tri-protocol local gateway or multi-account subscription pool for now, you can also install [Gate of AI](/gate-of-ai/) or [Path of AI](/path-of-ai/) as standalone companion apps. The whole codebase is open source on [GitHub](https://github.com/hikoohq/hikoo)—take it for a spin, and if you find a new edge case, toss an issue our way so we can patch it together.
