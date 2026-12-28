---
slug: 9
hidden: true
date: 2027-01-07
kind: article
category: engineering
reading_min: 5
title_zh: 谁把我的 5 小时额度烧光了？《如 AI 所书》的 OLS 燃尽预测、按席位归因账本与「无感救场」
title_en: Who Burned Through My 5-Hour Quota? OLS Burn-Rate Prediction, Seat-Level Attribution, and Silent Failover Accounting in As AI Has Written
summary_zh: 在多 AI 项目组与常驻秘书并行干活时，如何精确查出是哪个席位吃光了 5h/7d 限流窗？拆解《如 AI 所书》背后的三级权重归因引擎、R² 过滤的 OLS 线性回归燃尽预测，以及三源合一的 13 维用量观测台。
summary_en: When multi-AI dev groups and always-on secretaries run side by side, how do you pinpoint which seat burned through your 5h/7d quota window? Inside As AI Has Written's three-tier attribution engine, R²-filtered OLS burn-rate prediction, and three-source 13-dimension usage observatory.
---

开着[《如 AI 所书》](/as-ai-has-written/)跑多 AI 协作，最抓狂的瞬间往往不是模型写错一行代码，而是下午正干到兴头上，主力账号突然弹出一个 `5h` 或 `7d` 窗口耗尽提示，而你脑子里只剩一个问号：

**「到底是谁把我这 5 小时额度烧干的？」**

桌面上同时跑着前端重构组、纯后端研发组，后台还蹲着两个定时巡检秘书，旁边 CLI 组里还开了个终端做对照——它们共用同一个订阅号或账号池。厂商的接口只会冷冰冰地告诉你「当前 5h 已用 100%」，绝不会替你分清这 100% 里是架构师读仓库吃掉的，还是某个巡检秘书跑偏多转了十几轮。

为了把这笔糊涂账算明白，我们在运行时和[「万径通」](/gate-of-ai/)里做了一套能回答三个问题的账本：**谁烧的、还能撑多久、网关背地里替你救了几次场。**

## 5h / 7d 消耗归因：把总百分比精确拆到每个席位 {#quota-attribution}

厂商虽然不按会话出账，但会在响应头和轮询快照里持续吐出当前窗口的 `usedPercent`（比如 Claude 的 `anthropic-ratelimit-unified-5h-utilization` 或 Codex 的 `x-codex-primary-used-percent`）。

`QuotaConsumptionStore` 盯住的正是每一次**同一重置周期内的百分比跳变**（要求前后 `resetsAt` 漂移不超过 5 分钟，避免跨周期误算）。一旦观测到 `usedPercent` 往上跳了一截，它会立刻关联这段时间窗里属于同一配额池、同一模型桶的已完成回合、**在途回合（`turnsInFlight`）以及晚到回合（`lateTurns`）**，用三级权重把这截跳变拆解归因：

1. **直接归因（`exact` / `direct`）**：跳变区间内只有单一席位或单个秘书在跑，且没有未结算的在途回合，100% 直接记在它头上。
2. **单价加权分摊（`cost`）**：多个席位在同一采样间隔内并发消费时，按每个回合计算出的参考花费比例做加权分摊（并诚实标为 `apportioned`）。
3. **Token 分档加权兜底（`tokens`）**：遇到暂时未定价的模型，按新鲜输入、输出、缓存读、缓存写的权重比例分摊，而不是粗暴按请求次数平分。

最终这笔账能直接按**工作区、成员席位、秘书、身份、账号、模型**六个常用维度摊开——谁是真正的“吞金兽”，打开表一眼见底。

## OLS 线性回归燃尽预测：不靠拍脑袋，用 `R²` 筛掉假警报 {#ols-burn-rate-prediction}

只做“事后追责”还不够，更实用的是在彻底撞墙之前提前拉响警报。

在 `BurnRateHistory` 里，我们为每个活跃的周期窗口保留最多 **121 个**采样点（一分钟内的抖动点自动合并，窗口重置或用量回落时清零重算）。当样本攒够至少 3 个点、时间跨度超过 30 分钟后，后台会跑一次**普通最小二乘（OLS）线性回归**，算出每小时燃尽斜率（`percentPerHour`）以及拟合优度 **`R²`**，外推是否会在 `resetsAt` 之前撞上 100%：

- **`R² < 0.7` 直接静默忽略**：说明刚才只是偶发一波突发大请求，算不得稳定趋势，绝不弹假警报吓人；
- **`0.7 ≤ R² < 0.9`**：给出中等置信度（`medium`）燃尽时间预测；
- **`R² ≥ 0.9`**：给出高置信度（`high`）预警。

配合自动刷新机制和通知中心，耗尽的窗口跨过 `resetsAt` 时会自动触发唤醒刷新；通知中心则会按配额窗口和模型族桶独立去重，完整走完 **低额（`low`）→ 耗尽（`exhausted`）→ 重置恢复（`reset`）** 的闭环提醒，既不刷屏也不漏报。

## 三源合一 13 维观测台：看见「缓存省了多少钱」和「无感救场」 {#unified-usage-observatory}

除了订阅百分比，平时跑在《如 AI 所书》里的开销其实散在三个地方：运行时记录的 `turn-usage`、各 CLI 落在磁盘上的原生日志，以及走本地网关的实时请求。`UnifiedUsageService` 把这三份数据做增量扫描、合并去重，并支持离线无网关时按内置参考价表直接估算，统一汇入 **13 个观测维度**（工作区、成员、秘书、身份、账号、引擎、模型、来源、供应商、模型组、外部 Key、日期、明细）。

里面有四项我们自己每天复盘必看的数字：

- **Token 细拆与 `cacheSavedUsd`**：把输入拆成新鲜输入、缓存读、缓存写，把输出拆成可见输出与思考 Token（`reasoningTokens`），直接算出缓存命中率和**缓存读替你省下的美元金额**；
- **对数直方图 TTFT P50 / P95**：不用存海量明文耗时，用 24 桶对数直方图实时算首字延迟与总耗时的中位数和 P95，哪家上游晚高峰变卡一眼看穿；
- **`failoverSaves`（无感救场次数）**：很多时候「万径通」在后台替你绕过了 `429` 或瞬态故障，前台聊天丝滑得像什么都没发生——这个数字专门把“默默救了你多少次场”记下来；
- **7×24 热力图与防注入报表导出**：一眼看清全周高峰时段，支持一键导出 Markdown、JSON 或 CSV 报表；其中 CSV 导出对 `=`、`+`、`-`、`@` 及制表符/回车开头的单元格自动加前缀单引号防御电子表格公式注入，落盘权限锁死 `0600` 并脱敏密钥。

## 说在最后的诚实口径 {#honest-accounting}

两件事提前讲明白：第一，订阅窗口归因在多席位并发跑的同一采样窗口里，本质上是基于成本或 Token 权重的分摊估算，所以界面和报表都会明确区分 `exact`（精确）与 `apportioned`（分摊）；第二，订阅账号下的美元数字属于“按参考价折算的等值开销”（报表里会明确标出 `订阅折算`），帮你横向比较不同席位和模型的消耗效率，不等同于信用卡实际扣款账单。

把这本透明账放在桌边，多 AI 协作才算真正从“盲人摸象凭感觉烧”变成了“心里有底按预算跑”。这套观测能力内置在《如 AI 所书》里，也随独立的[《万径通》](/gate-of-ai/)与[《命途》](/path-of-ai/)小窗提供，欢迎装上对照自己平时最常跑的项目组看一眼——说不定真能揪出那个偷偷烧掉一半额度的“幕后大户”。

<!-- lang:en -->

When you run multi-AI collaboration in [As AI Has Written](/as-ai-has-written/), the most infuriating moment is rarely a model botching a line of code. It's hitting your groove mid-afternoon, only for your main account to suddenly flash a `5h` or `7d` window-exhausted banner—leaving a single giant question mark over your head:

**"Who on earth just burned through my 5-hour quota?"**

On your desktop, a frontend refactor group and a pure-backend dev group are running simultaneously, two scheduled patrol secretaries are humming in the background, and a CLI group terminal is running a side-by-side comparison—all drawing from the same subscription or account pool. The vendor's API only hands back a cold "5h utilization: 100%." It will never tell you whether the architect spent it reading the repo or a patrol secretary wandered off into fifteen extra turns.

To clear up the mystery, we built an accounting layer across the runtime and [Gate of AI](/gate-of-ai/) that answers three concrete questions: **who burned it, how long you have left, and how many times the gateway silently bailed you out behind the scenes.**

## 5h / 7d Quota Attribution: Breaking Total Percentage Down to Every Seat {#quota-attribution}

Even though vendors don't invoice per session, they continuously expose the current window's `usedPercent` in response headers and polling snapshots (such as Claude's `anthropic-ratelimit-unified-5h-utilization` or Codex's `x-codex-primary-used-percent`).

`QuotaConsumptionStore` watches every **percentage jump inside the same reset cycle** (requiring `resetsAt` drift to stay within 5 minutes so cross-cycle resets never skew the math). The moment `usedPercent` ticks upward, it correlates every completed turn, **in-flight turn (`turnsInFlight`), and late-arriving turn (`lateTurns`)** belonging to the same quota pool and model bucket during that interval, attributing the delta through a three-tier waterfall:

1. **Direct attribution (`exact` / `direct`)**: Only a single seat or secretary ran inside the delta window with no unsettled in-flight turns—100% goes straight on its tab.
2. **Cost-weighted apportionment (`cost`)**: Multiple seats consumed quota concurrently during the same polling interval—split proportionally by each turn's reference cost and honestly flagged as `apportioned`.
3. **Weighted token fallback (`tokens`)**: For models without reference pricing yet, split using weighted shares of fresh input, output, cache reads, and cache writes rather than a crude flat split by request count.

From there, the ledger slices cleanly across six everyday dimensions—**Workspace, Member Seat, Secretary, Identity, Account, and Model**—so spotting the real quota hog takes one glance.

## OLS Burn-Rate Prediction: Filtering Out False Alarms With `R²` {#ols-burn-rate-prediction}

Post-mortems are useful, but an early warning before you slam into the wall is even better.

Inside `BurnRateHistory`, we store up to **121 sample points** per active cycle window (coalescing jitter within a single minute, and resetting cleanly whenever a window rolls over or usage drops). Once at least 3 samples span more than 30 minutes, a background pass runs **Ordinary Least Squares (OLS) linear regression** to compute the hourly burn slope (`percentPerHour`) and goodness-of-fit **`R²`**, extrapolating whether usage will hit 100% before `resetsAt`:

- **`R² < 0.7` is silently ignored**: That's just a one-off burst of big prompts, not a steady burn trend—no noisy false alarms.
- **`0.7 ≤ R² < 0.9`**: Emits a `medium`-confidence time-to-exhaustion forecast.
- **`R² ≥ 0.9`**: Fires a `high`-confidence burn-rate alert.

Paired with automatic refresh and the notification center, exhausted windows automatically wake up and refresh once they pass `resetsAt`. Notifications deduplicate independently per quota window and model-family bucket across a clean **`low` → `exhausted` → `reset`** lifecycle—never spamming, never missing a recovery.

## A Three-Source, 13-Dimension Observatory: Seeing Cache Savings and Silent Failovers {#unified-usage-observatory}

Beyond subscription percentages, real usage across As AI Has Written lives in three places: runtime `turn-usage` records, native CLI logs written to disk, and live local gateway traffic. `UnifiedUsageService` incrementally scans, merges, and deduplicates all three (falling back to built-in offline reference pricing when no gateway is in the loop), rolling everything into **13 observable dimensions** (Workspace, Member, Secretary, Identity, Account, Engine, Model, Source, Provider, Model Group, Export Key, Date, and Line-Item Details).

Four numbers in particular are ones our team checks every single day:

- **Token splits & `cacheSavedUsd`**: Separates fresh input, cache reads, and cache writes—plus visible output versus `reasoningTokens`—directly surfacing cache hit rates and **the exact dollar value saved by cache reads**.
- **Log-histogram TTFT P50 / P95**: Uses a 24-bucket logarithmic histogram instead of hoarding massive raw latency arrays to compute median and P95 time-to-first-token and total latency in real time—making evening upstream slowdowns impossible to miss.
- **`failoverSaves` (silent rescues)**: Half the time, Gate of AI routes around a `429` or transient hiccup so smoothly that the chat thread never even flinches—this counter tallies every quiet save it pulled off behind the curtain.
- **7×24 heatmap & injection-safe report exports**: Shows weekly peak hours at a glance and exports to Markdown, JSON, or CSV in one click. CSV exports prefix any cell starting with `=`, `+`, `-`, `@`, tab, or carriage return with a leading single quote to neutralize spreadsheet formula injection, writing files at `0600` permissions with secrets redacted.

## A Final Word on Honest Accounting {#honest-accounting}

Two caveats up front: first, when multiple seats run concurrently inside the same polling interval, subscription-window attribution is inherently a cost- or token-weighted estimate—which is why both the UI and exported reports explicitly mark `exact` versus `apportioned`. Second, dollar figures displayed under subscription accounts represent reference-price equivalents (explicitly tagged as subscription equivalents in reports) so you can compare efficiency across seats and models, not a mirror of your credit card statement.

Put a transparent ledger on the desk, and multi-AI teamwork stops feeling like guessing in the dark—you finally run on a real budget. This observatory ships inside As AI Has Written as well as the standalone [Gate of AI](/gate-of-ai/) and [Path of AI](/path-of-ai/) companion windows. Give it a look against your busiest project group—you might just catch the quiet culprit burning half your quota.
