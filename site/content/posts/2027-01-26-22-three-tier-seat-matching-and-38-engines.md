---
slug: 22
hidden: true
date: 2027-01-26
kind: article
category: engineering
reading_min: 5
title_zh: "没买齐三家顶配订阅怎么套官方模板？3 阶席位链智能匹配 + 38 家引擎 7 维透明能力矩阵"
title_en: "No Full Subscription Bundle? Meet 3-Tier Seat-Chain Matching and Our Transparent 7-Dimension Matrix Across 38 Engines"
summary_zh: "看到官方项目组模板里同时出现 Claude、GPT、Gemini 和 DeepSeek，没买齐订阅岂不是一导入就满屏报错？本文实拆《如 AI 所书》的 3 阶席位链智能匹配（含推理强度安全钳位 clampReasoningEffort）与 38 家官方引擎 7 维透明能力矩阵，顺带揭秘我们 CI 脚本里直接正则拦截“暂不支持 / TODO”敷衍文案的强迫症校验。"
summary_en: "Our official group templates reference Claude, GPT, Gemini, and DeepSeek side by side—so what happens when you don't pay for all four? Here is how As AI Has Written solves template import with 3-tier seat-chain matching (including safe clampReasoningEffort clamping) and a transparent 7-dimension capability matrix across 38 engines, backed by a CI gate that literally regex-blocks lazy 'TODO' and 'coming soon' excuses."
---

看完上一篇 5 套官方模板，很多人摩拳擦掌想导入，手指却在弹窗前停住了：“模板里同时配着 Claude、GPT、Gemini 和 DeepSeek，我电脑上只有一两款 CLI 外加一个本地网关，根本没买齐订阅——导入岂不是满屏红叉、得手动改到手抽筋？”

真不用。**在《如 AI 所书》里，身份和岗位彻底解耦，模板里写的花名和模型只是推荐配方，绝不是强买强卖的入场券。** 我们专门写了 **3 阶席位链智能匹配** 和 **38 家引擎 7 维透明能力矩阵**，让手头无论有几款工具，都能丝滑落盘。

## 模板导入不爆红：3 阶席位链智能匹配 + 推理强度安全钳位 {#three-tier-seat-matching}

在源码 `market-identity-match.ts` 里，导入项目组或秘书模板时，系统会先审计每个席位的完整链条——**主身份 + 最多 8 顺位候补**——标清每环是精确命中（`exact`）、本机已有同模型（`matched-existing`）、可现场派生（`derivable`）还是缺货（`missing`）。遇到缺位，自动按 **3 阶梯队** 排好最优解，支持批量一键落地：

- **Tier 1 · 匹配本机已有身份**：翻找本机已养好且健康的自定义身份，按「同模型 → 推理强度一致 → 同引擎」排序，家里现成有能干这活的同事就不重复造人。
- **Tier 2 · 本机已安装引擎一键派生**：扫描所有就绪且支持 `modelOverride` 的本地引擎，拉取模型清单直接生成派生候补。这里藏着防炸细节 **`clampReasoningEffort` 推理强度安全钳位**：先求「模型支持档位 ∩ 引擎支持档位」交集，再把模板请求的档位安全钳位进去——比如模板写 `max`，但你手头引擎最高只认 `high`，它会自动稳妥降档到 `high`，绝不把越界参数塞给 CLI 把启动跑崩。
- **Tier 3 · 已授权网关 / 虚拟模型组 + 兼容协议引擎**：没装官方直连引擎，只配了内置「万径通」网关或虚拟模型组？系统会自动交叉匹配网关接入协议（`openai-chat` / `openai-responses` / `anthropic-messages`）与兼容本地引擎，优先原生直通和带容灾的虚拟模型组；且批量派生按 `(路由, 引擎, 模型, 推理强度)` 自动去重，绝不造一地冗余分身。

## 38 家官方引擎 7 维透明能力矩阵：能干啥、不能干啥，摊开讲人话 {#thirty-eight-engines-matrix}

搞定了模板匹配，另一个常见疑问是：“我装的这些工具，到底哪些能进群全托管、哪些支持直挂网关、哪些能多开隔离？”

我们不想在宣传页堆满 Logo 糊弄人，干脆把 **38 家官方引擎适配器**（29 款 CLI + 9 款桌面应用）的底细做成了一张可筛选的 **7 维透明能力矩阵**。这 38 家底层横跨 **8 种真实协议**：22 家 `acp`、8 家 `desktop-ax`、2 家 `cli-oneshot`、2 家 `cli-rpc`，外加 4 家原生专属通道——`codex`（`app-server`）、`claude-code`（`stream-json`）、`opencode`（`opencode-http+acp`）与 `antigravity`（`desktop-bridge`）。

矩阵顶部明码标出 **主力 GA（当前 14 家）/ 公测 Beta（当前 24 家）/ 启动自用** 分级，横排摊开 **7 个核心能力维度**：**适用场景与托管模式、网关直连与协议、模型与推理档位/上下文覆写、MCP 注入、Skill 挂载（原生目录 vs 提示词）、目录与多账号池隔离、用量与配额观测**。

诚实到什么程度？在底层 `capability-matrix.json` 严苛的 9 项布尔体检中，**全部 38 家引擎目前只有 `codex`（`app-server`）一家拿到了 9/9 全绿**；连重度主力 `claude-code` 和 `opencode` 也老实标了 8/9（纯终端 CLI 无独立桌面 GUI 入口，`openDesktop` 为 `false`）；`antigravity` 桌面端虽能全托管，也白纸黑字写明 Sidecar 通道拒绝外部 MCP 注入且不支持上下文窗口覆写。

## CI 脚本里的“强迫症彩蛋”：敢写“暂不支持”或“TODO”，直接拦截 {#ci-no-evasive-copy-gate}

为了让矩阵永远不沦为敷衍表，我们在 `market-of-ai/scripts/adapter-capability-matrix.mjs` 里写了一段“强迫症校验”：

- 矩阵的 9 项布尔值和静态命令必须与各适配器 `plugin.json` 一字不差互校，且自动筛查 **31 条破坏托管边界的黑名单命令**（如 `/clear`、`/login`、`/exit`）；
- **只要任意能力标了 `false`（或命令模式为 `unsupported`），对应原因栏必须写满 ≥ 8 个字符的客观物理原因！**
- 脚本内置两条正则（`EVASIVE_ONLY_RE` 与 `PLACEHOLDER_TOKEN_RE`）——不管是中文的「暂不支持」「未实现」「敬请期待」「暂无」，还是英文的 `TODO`、`TBD`、`N/A`、`coming soon`，**谁敢填敷衍文案，CI 当场报错拦下 PR！**

所以你在矩阵里看到的每一句不支持，都是真交代——是宿主物理限制还是暂未开放，一眼便知。

## 一句边界提醒 {#honest-boundary}

再聪明的匹配也得讲物理规律：仅支持派发的 `dispatchOnly` 桌面 AX 引擎，不能拿去顶需要实时多轮回复的秘书席（预检会温柔拦截提醒换引擎）；本机若一款全托管引擎都没装，还是会老实标 `missing`。打开能力矩阵先挑一两款 **主力 GA** 且支持直挂网关的 CLI，剩下的匹配和钳位，全交给《如 AI 所书》就行！全部矩阵与校验源码开源在 [market-of-ai](https://github.com/hikoohq/market-of-ai)，欢迎随时查底牌或提 PR 扩充新工具。

<!-- lang:en -->

Right after reading our breakdown of the 5 official templates, plenty of folks wanted to import one—only to freeze at the preview dialog: "Your template mixes Claude, GPT, Gemini, and DeepSeek all at once. On my laptop I only have one or two CLIs plus a local gateway. If I click import without buying every flagship subscription on earth, am I going to get buried in red error icons and spend an hour rewiring every seat by hand?"

Not at all. **Inside As AI Has Written, identities and job seats are completely decoupled.** The nicknames and models inside an official template are a recommended recipe, never a mandatory paywall. To make imports land smoothly no matter what tools you happen to have installed, we built **3-Tier Seat-Chain Matching** alongside a **Transparent 7-Dimension Capability Matrix across 38 official engines**.

## Zero Red Errors on Import: 3-Tier Seat-Chain Matching & Safe Effort Clamping {#three-tier-seat-matching}

When you import a project-group or secretary template, `market-identity-match.ts` audits the full chain of every seat—**the primary identity plus up to 8 ordered fallback slots**—and tags every link as `exact`, `matched-existing`, `derivable`, or `missing`. For anything missing locally, it computes the cleanest fallback in **three ranked tiers** and lets you apply the whole batch in one click:

- **Tier 1 · Match an existing local identity**: Scans healthy custom identities you've already configured, ranking candidates by same model → matching reasoning effort → same engine. If you already have a teammate on the bench who fits the role, we reuse them instead of spawning clones.
- **Tier 2 · One-click derivation from an installed local engine**: Inspects every ready local engine that supports `modelOverride`, pulls its live model catalog, and synthesizes a derived candidate on the spot. Tucked inside this step is a tiny crash-prevention detail called **`clampReasoningEffort`**: it intersects the model's supported effort tiers with the engine's supported effort tiers and clamps the template's request cleanly inside the overlap. If a template asks for `max` but your installed engine tops out at `high`, it safely steps down to `high` instead of passing an out-of-range flag that crashes the CLI on launch.
- **Tier 3 · Authorized gateway / virtual model group + protocol-compatible engine**: Don't have the vendor's official CLI installed, and only have our built-in Gate of AI gateway or virtual model groups configured? The matcher cross-references gateway protocols (`openai-chat`, `openai-responses`, `anthropic-messages`) against compatible local engines, prioritizing native passthrough routes and failover-backed virtual model groups. Batch derivations are automatically deduplicated by `(route, engine, model, reasoningEffort)` so you never end up with a pile of redundant clones.

## Our 7-Dimension Transparency Matrix Across 38 Official Engines: Plain Talk on What Works and What Doesn't {#thirty-eight-engines-matrix}

Once template matching clicks into place, the next question comes fast: "Out of all the AI tools on my machine, which ones can actually run fully managed inside group chats, which can wire straight into a gateway, and which support isolated multi-account pools?"

Instead of plastering a marketing wall of logos and hoping nobody asks follow-up questions, we put the real specs of all **38 official engine adapters** (29 CLIs + 9 desktop apps) into a filterable **7-dimension transparency matrix**. Under the hood, those 38 engines span **8 genuine protocols**: 22 via `acp`, 8 via `desktop-ax`, 2 via `cli-oneshot`, 2 via `cli-rpc`, plus 4 dedicated native channels—`codex` (`app-server`), `claude-code` (`stream-json`), `opencode` (`opencode-http+acp`), and `antigravity` (`desktop-bridge`).

Right across the top, every adapter is labeled **GA (currently 14)**, **Beta (currently 24)**, or **Launch-Only**, followed by **7 core capability columns**: **managed scenario fit, gateway direct routing & protocol, model / reasoning-effort / context overrides, MCP injection, Skill mounting (native directory vs. prompt), workspace & multi-account pool isolation, and usage/quota telemetry**.

How blunt is it? Under the strict 9-check boolean audit in `capability-matrix.json`, **out of all 38 engines, only `codex` (`app-server`) currently scores 9/9 green**. Even our daily workhorses `claude-code` and `opencode` candidly score 8/9 (pure terminal CLIs don't have a standalone desktop GUI window, so `openDesktop` is `false`). And while `antigravity` supports full desktop management, its matrix entry states right up front that its Sidecar bridge rejects external MCP injection and does not expose context-window overrides.

## The Obsessive Easter Egg in Our CI Script: Write "TODO" or "Not Supported Yet" and Your PR Gets Blocked {#ci-no-evasive-copy-gate}

To make sure this matrix never rots into a glossy hand-wave sheet, we wired a slightly obsessive guardrail into `market-of-ai/scripts/adapter-capability-matrix.mjs`:

- All 9 boolean capability flags and static commands are cross-checked character-for-character against each adapter's `plugin.json`, while scanning against a **31-command blacklist** of host commands that break managed boundaries (like `/clear`, `/login`, and `/exit`).
- **Whenever any capability is marked `false` (or command mode is `unsupported`), the reason column must contain at least 8 characters explaining the objective technical or host cause.**
- Two built-in regex gates (`EVASIVE_ONLY_RE` and `PLACEHOLDER_TOKEN_RE`) hunt down lazy brush-offs—whether Chinese filler like "暂不支持 / 未实现 / 敬请期待" or English placeholders like `TODO`, `TBD`, `N/A`, or `coming soon`. **Try sneaking any of those into a cell and CI fails the PR on the spot.**

Every single "unsupported" note you read in the matrix is a real explanation—telling you immediately whether you're hitting a hard host constraint or a feature we simply haven't wired up yet.

## One Honest Boundary Before You Dive In {#honest-boundary}

No matter how clever a matcher is, it still obeys physics: a `dispatchOnly` desktop-AX engine cannot fill a secretary seat that needs live multi-turn replies (preflight will gently stop you and suggest switching engines), and if your machine has zero managed engines installed yet, seats will still honestly report `missing`. Open the capability matrix, install one or two **GA** CLIs that support direct gateway routing, and let **As AI Has Written** handle the matching and effort clamping from there. The full matrix and CI validator are open source in [market-of-ai](https://github.com/hikoohq/market-of-ai)—feel free to inspect every receipt or open a PR to add your favorite tool.
