---
slug: engines-and-secretary
group: getting-started
order: 20
title_zh: 连接本机 AI 引擎与首位私人秘书
title_en: Connect Local AI Engines & Your First Secretary
summary_zh: 通过命途接入 38 个官方 Harness 适配器，理解默认原生登录、多账号顺序池与守护进程后台统一实时剩余额度轮询，并配置唤醒你的第一位私人首席秘书。
summary_en: Connect 38 official harness adapters via Path of AI, combine native logins with sequential pools and daemon-polled live remaining quota, and configure your Chief Secretary.
---

Hikoo 不要求你放弃顺手的 AI 编程终端或重造底层引擎，而是通过 **命途（Path of AI）** 将电脑上已安装的本地 AI 客户端统一编排为可隔离、可接力的「身份（Identity）」，再由**私人首席秘书**替你统一调度。所有已接入的本机引擎也同样可以在主工作台的 **CLI 组** 分屏直跑，或由 **外部客户端 MCP** 远程派发（详见 [外部客户端 MCP 接入与 CLI 组实战](/docs/external-mcp-and-cli-groups/)）。

## 38 个官方 Harness 适配器 {#harness-adapters}

Hikoo 在开源市场仓 [market-of-ai](https://github.com/hikoohq/market-of-ai) 维护了 **38 个官方 Harness 适配器**，覆盖主流命令行与桌面编程代理：

- **主流 CLI 引擎**：Claude Code、Codex、Gemini CLI、OpenCode、Aider、Qwen Code、Kimi CLI 等。
- **IDE 与桌面代理**：Cursor、Antigravity、Windsurf、Zed、Kiro 等受支持生态。
- **扩展与社区适配器**：所有适配器均遵循公开契约，可在 [Hikoo 平台市场](https://hikoohq.com/market) 浏览或提交新引擎适配。

打开应用内的 **Harness 管理（Harness Manager）**，点击「扫描本机引擎」即可识别可执行文件路径与版本状态，无需手工修改全局环境变量。

## 默认身份、多账号顺序池与实时剩余额度 {#account-pools}

在传统用法里，同一款 AI 客户端往往只有一个全局登录目录，多开会互相顶号，且人物提示词与账号紧耦合。**命途（Path of AI）** 将**纯人物身份**与**底层供能方式**彻底解耦：

| 供能模式 | 工作机制 | 适用场景 |
| --- | --- | --- |
| **默认身份（Native Default）** | 沿用电脑上该 Harness 原有的原生登录目录（只读兜底），零重新授权 | 刚上手 Hikoo、希望 100% 沿用现有习惯 |
| **托管账号与统一顺序池（Sequential Pool）** | 把这个身份能用的账号排好先后，前一个限流或额度用完，就接着用后一个。账号怎么用，以服务商的条款为准 | 长时间后台任务、多席项目组并行 |
| **绑定模型网关（Gate of AI）** | 将身份指向 [万径通（Gate of AI）](/docs/modular-tools/#gate-of-ai) 模型组，跨供应商与跨协议自动容灾 | 需要按成本/延迟混用多家模型 API 或本机 Ollama |

自 `v0.1.7` 起，Hikoo 由**常驻守护进程在后台统一执行实时剩余额度轮询**，自动去重汇总原生登录、托管顺序池与网关的配额水位，并将当前剩余额度直接呈现在主工作台左侧栏与项目组成员卡上，避免多窗口重复探测或临时撞墙。

> [!WARNING]
> 一个身份能用哪些供给源，由你在它的供给设置里勾选。如果官方账号和模型网关都勾上了，前一个用不了时（比如额度用完）会自动换到后一个，**可能因此产生 API 费用**。不想混用，就切到「仅用已勾选（锁定）」，只留一种。不同身份可以各用各的，比如「架构师」用官方账号，「审校员」用模型组。

### 独立隔离目录与配套浏览器 {#isolated-profiles}

为同一款 AI 拆出多个自定义身份（如「写代码用」「文档审校用」）时，Hikoo 会为每个身份分配独立的隔离运行目录与配套外部浏览器 Profile，用于防串号 OAuth 授权与查看网页端额度，绝不触碰你日常使用的 Chrome / Safari 配置文件。

与此同时，**统一用量总账**会结合后台轮询结果汇总本机网关与已接入原生账号的消耗记录、剩余额度水位与预算统计，方便随时核查各引擎健康度。

## 配置并唤醒首位私人首席秘书 {#first-secretary}

完成至少一个可用身份的接入后，即可在左侧栏 **「秘书」（`Secretaries`）** 分区进入首席秘书配置面板，初始化你的第一位 1 对 1 私人助理：

1. **设定人格与汇报风格**：填写称呼、沟通简洁度、主动巡检偏好，或直接从 [开源平台市场](https://hikoohq.com/market) 下载现成的秘书人格模板（本地作为自由副本微调）。
2. **绑定主引擎与替补链**：为秘书指定主力身份（建议选用推理稳定、上下文长的引擎）以及 1–2 个替补身份，避免长周期盯办中途断档。
3. **设定长期记忆范围**：秘书的个人记忆与工作偏好保存在 `~/.hikoo` 本地可读目录中，仅服务于你与秘书的 1 对 1 私聊与任务调度，绝不自动对外同步。
4. **发起首次对话测试**：在私聊框向秘书发送一个真实小任务（例如「帮我检查当前仓库未合并分支并整理一份简短待办」），确认回复、工具调用与记忆记录均正常工作。

> [!TIP]
> 你可以随时把磨合顺手的秘书人格一键提取分享到市场——导出器会自动剥离你的本地目录路径、历史聊天记录、私人记忆与外部手机账号绑定，只保留纯净可复用的蓝图。

接下来，前往 [私人秘书统筹审批与多 AI 项目组群聊](/docs/secretary-and-groups/)，了解五分区三层侧栏与多 AI 同桌接力交付。

<!-- lang:en -->

Hikoo never forces you to abandon your favorite AI coding CLI or rebuild a runtime from scratch. Through **Path of AI**, it organizes the local engines already on your machine into isolated, handoff-ready **Identities** that your **Chief Secretary** can coordinate seamlessly. Every connected engine can also run directly inside split **CLI Groups** or receive dispatches via **External Client MCP** (see [External Client MCP & Herdr-Style CLI Groups](/docs/external-mcp-and-cli-groups/)).

## 38 Official Harness Adapters {#harness-adapters}

Hikoo maintains **38 official Harness adapters** in [market-of-ai](https://github.com/hikoohq/market-of-ai), covering major CLI agents and desktop coding tools:

- **CLI Agents**: Claude Code, Codex, Gemini CLI, OpenCode, Aider, Qwen Code, Kimi CLI, and more.
- **IDE & Desktop Harnesses**: Cursor, Antigravity, Windsurf, Zed, Kiro, and companion tools.
- **Extensible Catalog**: Every adapter follows an open contract—browse existing entries or contribute new ones through the [Hikoo Marketplace](https://hikoohq.com/market).

Open **Harness Manager** inside the app and run a local scan to detect installed binaries and versions without mutating your shell environment.

## Default Identities, Sequential Pools & Live Remaining Quota {#account-pools}

Native clients typically expose only one global login directory, making concurrent runs collide and coupling prompts to credentials. **Path of AI** separates **pure persona definitions** from **underlying account supply**:

| Supply Mode | How It Works | Best For |
| --- | --- | --- |
| **Native Default Identity** | Reuses the harness's existing local login directory (read-only fallback) with zero re-authentication | Immediate onboarding while preserving current workflows |
| **Unified Sequential Pool** | Puts the accounts an identity may use in order. When one is rate-limited or out of quota, the next takes over. Each provider's terms still apply | Long-running background runs and multi-seat project groups |
| **Model Gateway Binding** | Connects an identity to a [Gate of AI](/docs/modular-tools/#gate-of-ai) model group for cross-provider, cross-protocol failover | Mixing APIs, balancing cost vs. latency, or routing to local Ollama |

Starting in `v0.1.7`, Hikoo's resident daemon runs **unified background live remaining-quota polling**, automatically deduplicating native logins, managed sequential pools, and gateway levels and displaying live remaining quota directly in the main workbench sidebar and project member cards—preventing duplicate polling races and surprise stalls.

> [!WARNING]
> You choose which supply sources each identity can use. If both an official account and a model gateway are checked, Hikoo moves on to the next one by itself when the first stops working (when its quota runs out, for example), **which can lead to API charges**. To keep them apart, switch the identity to **Selected Only (Locked)** and leave just one kind checked. Different identities can each use their own: an official account for the Architect, say, and a model group for the Reviewer.

### Isolated Directories & Companion Browser Profiles {#isolated-profiles}

When you split one engine into multiple task identities (such as Coding vs. Review), Hikoo assigns each identity its own isolated state directory plus a dedicated companion browser profile for clean OAuth sign-ins without touching your daily browser cookies.

In parallel, the **Unified Usage Ledger** pairs daemon-polled remaining quota readings with request totals, cached tokens, and budget metrics across both the local gateway and connected native accounts.

## Configure & Wake Your First Chief Secretary {#first-secretary}

Once at least one engine identity is active, open the **Secretaries** section in the left sidebar to set up your 1-to-1 personal assistant:

1. **Set Persona & Reporting Style**: Define how your secretary addresses you, how terse updates should be, and how proactively it follows up—or download a proven secretary template from the [Open Marketplace](https://hikoohq.com/market).
2. **Assign Primary Identity & Fallbacks**: Pick a steady reasoning identity as primary and attach one or two fallback identities so long-running coordination stays uninterrupted.
3. **Local Long-Term Memory**: Your secretary's preferences and context notes stay in plain local files under `~/.hikoo`, scoped strictly to your 1-to-1 workspace.
4. **Run a Quick Smoke Check**: Ask your secretary to inspect a local repository or summarize open tasks to verify replies, tool access, and memory persistence.

> [!TIP]
> You can extract a tuned secretary persona as a shareable blueprint in one click. Hikoo automatically strips local paths, chat transcripts, private memories, and messaging channel bindings before export.

Next, read [Secretary Approval & Multi-AI Project Groups](/docs/secretary-and-groups/) to master the five-section three-tier sidebar and seat multiple specialist agents around one shared desk.
