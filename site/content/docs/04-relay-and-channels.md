---
slug: relay-and-channels
group: core-collaboration
order: 40
title_zh: 多身份接力工作台、权限切换与 9 大外部渠道
title_en: Multi-Identity Relay, Permission Tiers & 9 External Channels
summary_zh: 在五分区侧栏的「多身份工作台」无损跨引擎接力，按席位启用基于 macOS Seatbelt / Linux Bubblewrap 的写边界沙箱，并对接 9 大外部消息渠道远程指挥。
summary_en: Hand off task context across engines inside the Relay Workbench sidebar section, enforce macOS Seatbelt / Linux Bubblewrap workspace write sandboxes, and command your Chief Secretary across 9 external channels.
---

真实项目很少从头到尾只用同一个模型或同一种权限级别。Hikoo 将 **「多身份工作台」（`Relay Workbench`）**、**系统级执行权限分层**与 **9 大外部消息渠道** 收拢进五分区三层侧栏，让你既能灵活换棒，又能随时掌控风险与节奏。

## 多身份跨引擎接力工作台 {#cross-engine-relay}

在左侧栏的 **「多身份工作台」（`Relay Workbench`）** 分区中，你可以按独立工作区组织日常 1 对 1 接力线程。当你在某款引擎上完成架构梳理、代码排查或长文初稿，希望换用另一款更擅长实现或审校的引擎继续推进时，不必手动翻屏复制几十轮对话：

1. **发起跨身份接力（Handoff）**：在多身份工作台或 [AI的回响（Echoes of AI）](/echoes-of-ai/) 中选中当前或历史会话，点击「跨身份交接」。
2. **自选轮次与工具摘要**：截取最近 `1–50` 轮关键上下文，按需勾选是否附带前序工具调用与验证摘要，滤除早期试错噪音。
3. **发前人工可编辑**：系统先生成结构化交接单供你预览——你可以直接删改约束条件，或补写一句精确的下一步指令。
4. **干净开启目标引擎新会话**：确认后直接拉起目标身份（如从 Claude Code 交接给 Codex，或交接给 Gemini CLI / OpenCode），源历史记录保持 100% 只读不动。

未绑定项目组的独立工作区同样支持接收来自 Claude Desktop / Claude Code CLI 的 **本地外部客户端 MCP 派活**，对应线程会自动呈现在左侧栏 **「外部派发」（`External Dispatch`）** 分区，方便实时旁观与审批（详见 [外部客户端 MCP 接入与 CLI 组实战](/docs/external-mcp-and-cli-groups/)）。

> [!NOTE]
> 如果你只是想在**同一款引擎**中接着上次聊，直接点击「延续会话」即可回到原生记录续跑；跨引擎切换则统一通过可编辑交接单启动新会话，确保绝不损坏任何第三方客户端的原始会话文件。

## 执行权限分层与动态切换 {#permission-tiers}

并非每个 AI 席位都需要相同的系统写入与联网权限。在项目组与工作台内，你可以按席位职责清晰划分三档执行边界，并在任务推进过程中按需切换：

| 权限档位 | 允许边界 | 典型适用角色 |
| --- | --- | --- |
| **只读调研（Read-Only）** | 读取工作区代码、检索文档与历史会话；禁止写文件与破坏性命令 | 调研员、架构初审、只读黑盒审计 |
| **工作区沙箱（Workspace Scoped）** | 在 macOS 基于 **Seatbelt**、在 Linux 基于 **Bubblewrap (`bwrap`)** 实施操作系统级写边界隔离，仅允许在绑定工作区或独立 Git Worktree 副本内读写文件、执行构建与单测 | 后端/前端实现、自动化测试席位 |
| **受控完整执行（Elevated / Approval-Gated）** | 涉及跨目录操作、部署或外部动作时触发人工审批确认 | 发布把关、收口合流与高风险排障 |

> [!TIP]
> 将「写代码席位」限制在 [友AI之馆（Library of AI）](/docs/modular-tools/#library-of-ai) 生成的独立 Git Worktree 与 **Seatbelt / Bubblewrap 写沙箱** 内，再配合只读审查席位独立核验，可以在不打断主分支的前提下实现最稳健的并发交付。

## 连接 9 个外部消息渠道远程指挥 {#external-channels}

出门开会、通勤或离开桌面时，你可以将日常使用的聊天工具接入 Hikoo，通过手机直接向私人首席秘书下达指令、查阅项目组汇报并批复关键提案。

Hikoo（通过 [market-of-ai](https://github.com/hikoohq/market-of-ai) 渠道插件）原生支持以下 **9 个外部消息渠道**：

| 区域与生态 | 已支持渠道 | 接入说明 |
| --- | --- | --- |
| **国内与亚太办公** | **微信（WeChat）**、**飞书（Lark）**、**钉钉（DingTalk）**、**企业微信（WeCom）** | 支持个人或团队办公号 1 对 1 路由至绑定秘书 |
| **国际协作与社群** | **Telegram**、**Discord**、**Slack** | 通过官方 Bot Token 或应用凭据安全接入 |
| **移动即时通讯** | **LINE**、**WhatsApp** | 覆盖亚太与全球日常移动联络（注：WhatsApp 为非官方接入，对应插件采用 `GPL-3.0-only` 许可） |

### 严格 N 对 1 专属绑定防串台 {#channel-binding}

为了保证手机端远程指挥清晰可控、绝不向多 AI 群聊灌入杂音，Hikoo 坚持三条绑定原则：

1. **单外部账号最多绑一位秘书**：同一个聊天账号绝不同时触发两位秘书抢答。
2. **一位秘书可照看多个渠道账号**：你可以把微信、飞书与 Telegram 同时绑给同一位首席秘书，随时随地延续同一份记忆与待办。
3. **仅进 1 对 1 秘书私聊**：所有外部来信只进入秘书私聊；若需转达给多 AI 项目组，由秘书拟出可编辑提案卡，经你回复确认后才转发执行。

下一章将深入五款可独立运行的专精工具：[网关、Skill/MCP、零拷贝工作区与忆庭](/docs/modular-tools/)。

<!-- lang:en -->

Real projects rarely rely on one model or one permission level from start to finish. Hikoo brings the **Relay Workbench**, **OS-enforced permission tiers**, and **9 external messaging channels** into its five-section three-tier sidebar so you can switch engines cleanly without sacrificing safety.

## Multi-Identity Cross-Engine Relay {#cross-engine-relay}

Inside the **Relay Workbench** sidebar section, you organize standalone-workspace threads across local engines. When one engine finishes an architecture spec or root-cause analysis and you want another engine to implement or audit the next step, skip scrolling through dozens of screens to copy-paste context:

1. **Start a Handoff**: Select an active or archived thread in Relay Workbench or [Echoes of AI](/echoes-of-ai/) and choose Cross-Identity Handoff.
2. **Select Turns & Tool Summaries**: Pick the most relevant `1–50` recent turns and optionally include condensed tool and test summaries to drop early trial-and-error noise.
3. **Preview & Edit Before Launch**: Review the generated handoff brief directly—tighten constraints or append a focused instruction for the receiving seat.
4. **Launch Clean on Target Engine**: Start a fresh session on the target identity (for example, Claude Code to Codex, or Gemini CLI to OpenCode) while leaving the source history 100% read-only.

Standalone workspaces that are not bound to a project group can also accept dispatches from Claude Desktop or Claude Code CLI via **local External Client MCP**, appearing live inside the **External Dispatch** sidebar section for transparent monitoring and approval (see [External Client MCP & Herdr-Style CLI Groups](/docs/external-mcp-and-cli-groups/)).

> [!NOTE]
> Staying on the **same engine**? Use Continue Session to resume natively. Cross-engine transitions always start fresh via an editable brief so third-party native history files are never mutated.

## Tiered Execution Permissions {#permission-tiers}

Different seats deserve different guardrails. Configure execution boundaries per seat and adjust them as work progresses:

| Permission Tier | Allowed Scope | Typical Seats |
| --- | --- | --- |
| **Read-Only** | Inspect workspace files, docs, and archived chats; no writes or destructive commands | Researchers, architecture reviewers, black-box auditors |
| **Workspace Scoped** | Enforces OS-level write-boundary isolation via **macOS Seatbelt** and **Linux Bubblewrap (`bwrap`)**, restricting file writes, builds, and tests strictly to the bound workspace or isolated Git worktree | Implementation leads, automated test engineers |
| **Approval-Gated Elevated** | Prompts for explicit human confirmation before sensitive external or cross-directory operations | Release sign-off, integration, and high-risk diagnostics |

> [!TIP]
> Pairing workspace-scoped coding seats with isolated worktrees in [Library of AI](/docs/modular-tools/#library-of-ai), **Seatbelt / Bubblewrap write sandboxes**, and a separate read-only reviewer seat gives you parallel delivery without risking your main branch.

## Remote Command Across 9 External Channels {#external-channels}

Away from your desk? Connect your everyday chat apps to Hikoo so you can check project status, send directives, and approve secretary proposals right from your phone.

Through [market-of-ai](https://github.com/hikoohq/market-of-ai) channel plugins, Hikoo supports **9 external messaging channels**:

| Ecosystem | Supported Channels | Notes |
| --- | --- | --- |
| **Asia-Pacific & Enterprise** | **WeChat**, **Lark**, **DingTalk**, **WeCom** | Routes direct messages 1-to-1 to your assigned secretary |
| **Developer & Team Chat** | **Telegram**, **Discord**, **Slack** | Connects cleanly via official bot or app credentials |
| **Mobile Messaging** | **LINE**, **WhatsApp** | Daily mobile reach across regions (WhatsApp is an unofficial integration licensed under `GPL-3.0-only`) |

### Strict N-to-1 Binding Rules {#channel-binding}

To keep remote control predictable and keep noise out of engineering group chats, Hikoo enforces three channel rules:

1. **One External Account → At Most One Secretary**: A chat account never triggers duplicate replies from multiple secretaries.
2. **One Secretary Across Multiple Channels**: Link WeChat, Lark, and Telegram to the same Chief Secretary to keep one continuous memory and task list.
3. **1-to-1 Secretary DM Only**: External messages land strictly in your private Secretary DM; forwarding directives to a multi-AI project group always passes through your approval.

Next, dive into the five modular tools in [Gateway, Skill/MCP, Zero-Copy Workspaces & Yiting](/docs/modular-tools/).
