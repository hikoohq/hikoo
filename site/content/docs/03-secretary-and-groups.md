---
slug: secretary-and-groups
group: core-collaboration
order: 30
title_zh: 私人秘书统筹审批与多 AI 项目组群聊
title_en: Secretary Approval & Multi-AI Project Groups
summary_zh: 掌握五分区可排序三层侧栏、首席秘书可改字提案审批、多 AI 项目组持久群聊、成员认证 MCP、编号文档与实时额度自动替补。
summary_en: Master the 5-section sortable 3-tier sidebar, Chief Secretary editable approval cards, persistent multi-AI project group chat, authenticated member MCP, numbered docs, and live-quota fallback.
---

当单靠一个 AI 窗口已经难以同时兼顾架构推演、代码实现、回归审校与文档沉淀时，**如AI所书（As AI Has Written）** 提供了一套结构化的主工作台：左侧以**五分区可排序三层侧栏**统一收口所有协作入口，由**首席秘书**替你统筹审批，由**多 AI 项目组**在持久群聊内分工接力。

主工作台左侧栏采用三层结构：顶部固定 **「置顶」（`Pinned`）**、底部固定 **「已归档」（`Archived`）**，中段五大工作分区——**「秘书」（`Secretaries`）**、**「项目组」（`Project Groups`）**、**「多身份工作台」（`Relay Workbench`）**、**「CLI 组」（`CLI Groups`）** 与 **「外部派发」（`External Dispatch`）**——支持自由上下排序或拖拽调整顺序；右侧面板按需展开 **「成员 / 文档 / 文件 / 预览」**，不再割裂为独立的终端页签。

## 首席秘书统筹与关键动作审批 {#approval-gate}

私人首席秘书位于左侧栏 **「秘书」** 分区，处在你与各个项目组之间，承担日常沟通、长任务盯办与收口汇报职责，但**绝不越权代替你拍板**：

- **1 对 1 私人上下文**：日常杂事、跨项目提醒与外部手机渠道来信，严格只进入你与秘书的 1 对 1 私聊，绝不向研发群聊灌水。
- **可编辑审批提案卡（Editable Proposal Cards）**：当秘书拟定要创建新项目组、向某个项目组下发关键指令或修改交付计划时，系统会先弹出**可改字的提案卡**——你可以直接修改正文中的细节，再决定「批准执行」或「退回重写」。
- **长任务后台盯办**：即使你离桌开会或通勤，秘书仍会持续关注各项目组进展栏；仅在真正需要人工拍板、遭遇阻塞或全量收官交付时主动通知你。

> [!IMPORTANT]
> 审批闸门是硬边界：未经你点击批准的高风险提案不会自动发往项目组或执行破坏性变更。你可以放心让秘书草拟方案，把最终放行权始终握在自己手里。

## 多 AI 项目组持久群聊 {#project-groups}

一个项目组通常围绕一个明确目标与对应工作区组建（例如 4 席软件交付组：组长、架构师、开发负责、交互审查；或 3 席研究编辑组：调研员、核验官、主编）。你既可以从零定制，也可以直接从 [开源平台市场](https://hikoohq.com/market) 导入整套经过验证的项目组模板。

### 持久群聊、认证成员 MCP 与编号文档 {#group-primitives}

项目组并非简单的多窗口拼接，而是由三项原生工程原语支撑：

| 协作原语 | 核心作用 | 解决的痛点 |
| --- | --- | --- |
| **持久群聊与 @ 接力** | 成员按角色在共享频道内直接 `@` 下一棒交接任务，你随时可以插话纠偏 | 彻底告别在多个 AI 窗口之间人肉复制粘贴 |
| **经认证的成员 MCP** | 每位成员通过会话绑定的认证 MCP 读取未读消息、回报结论、读写共享文档与更新进展 | 避免成员伪造身份或串群误操作 |
| **编号文档（`docs/`）与右侧四栏面板** | 方案定稿、交接手册与评审清单以编号 Markdown（如 `001`、`002`、`003`）落盘，在右侧「成员 / 文档 / 文件 / 预览」面板与共享进展栏中随时检视 | 长文不淹没在聊天流里，随时可回溯审计与本地预览 |

```text
典型 4 席研发项目组流转：
  你 / 首席秘书审批放行
      └─▶ @lead（调度、巡检、收口，不直接写业务代码）
            ├─▶ @architect（审定模块边界与编号方案文档 001）
            ├─▶ @dev-lead（按 001 落地实现、本地自测并交付手册 002）
            └─▶ @reviewer（黑盒实拍验收、回报问题清单 → 1 轮速修回验）
```

## 成员额度耗尽自动替补与实时水位巡检 {#quota-fallback}

真实研发往往持续数小时，单一模型账号中途撞上限流（`429`）或额度见底极易让整场协作停摆。Hikoo 在项目组席位层面原生支持**替补链（Fallback Chain）**，并与守护进程的**后台统一实时剩余额度轮询**联动：

1. **按席位绑定替补顺序**：为架构、开发、审校等席位分别配置主力身份与候补身份列表。
2. **无缝接续同一对话现场**：当某席位触发限流或配额耗尽时，系统保留既有群聊上下文与编号文档索引，平滑切换至候补身份继续推进，不丢失历史记忆。
3. **实时剩余额度与运行态可观测**：项目组右侧「成员」面板与左侧栏会同步展示每个席位的当前引擎、后台轮询到的实时剩余额度、运行态（待命 / 工作中 / 阻塞）与切换记录，绝不静默丢消息。

> [!TIP]
> 想知道不同模型与角色在真实多步任务里的合作默契与成本表现？可以结合 [情景评测理念](/eval/) 与 [Hikoo 评测大厅](https://hikoohq.com/eval) 参考真实任务表现，为每个席位挑出最稳、最省心的组合。

下一章将介绍 [多身份接力工作台、权限切换与 9 大外部渠道](/docs/relay-and-channels/)，带你掌握跨引擎续跑、系统级写沙箱与手机远程指挥。

<!-- lang:en -->

When real engineering demands architecture planning, implementation, review, and documentation at the same time, a single chat window quickly turns into copy-paste fatigue. **As AI Has Written** brings every workflow into one structured workbench—organized by a **five-section sortable three-tier sidebar**, where your **Chief Secretary** guards approvals while a **multi-AI project group** relays work persistently.

The left sidebar uses three tiers: **Pinned** stays anchored at the top and **Archived** stays at the bottom, while the five middle work sections—**Secretaries**, **Project Groups**, **Relay Workbench**, **CLI Groups**, and **External Dispatch**—can be reordered freely via arrows or drag-and-drop. Along the right edge, the **Members / Docs / Files / Preview** rail expands on demand without splitting terminals into a disconnected tab.

## Chief Secretary Coordination & Approval Gate {#approval-gate}

Living inside the **Secretaries** section, your Chief Secretary sits between you and your project groups—handling daily follow-ups, watching long-running work, and summarizing outcomes—while **never taking high-stakes decisions without your sign-off**:

- **Strict 1-to-1 Context**: Everyday requests, cross-project reminders, and external mobile messages stay inside your private Secretary DM and never flood engineering group chats.
- **Editable Proposal Cards**: Whenever your secretary proposes creating a group, dispatching key directives, or changing a delivery plan, Hikoo presents an **editable approval card**. Tweak any line directly before clicking Approve or Send Back.
- **Quiet Background Watch**: Step into a meeting or commute without stalling long runs; your secretary tracks shared progress bars and surfaces concise notifications only when a real decision, blocker, or final handoff arrives.

> [!IMPORTANT]
> Approval gates are hard boundaries. Proposals waiting for your sign-off never auto-execute or forward to a project group until you explicitly approve them.

## Persistent Multi-AI Project Groups {#project-groups}

Each project group gathers specialist AI seats around one goal and workspace—for example, a 4-seat software delivery team (Lead, Architect, Implementation Lead, UX Reviewer) or a 3-seat research editorial desk. Build groups from scratch or import battle-tested blueprints from the [Open Marketplace](https://hikoohq.com/market).

### Persistent Chat, Authenticated Member MCP & Numbered Docs {#group-primitives}

Project groups run on three native engineering primitives rather than ad-hoc window stitching:

| Primitive | Purpose | Problem Solved |
| --- | --- | --- |
| **Persistent Chat & `@` Handoffs** | Specialist seats hand tasks directly to the next seat in one shared stream; step in anytime to steer | Eliminates manual copy-pasting across separate AI windows |
| **Authenticated Member MCP** | Each seat uses session-bound authenticated MCP tools to read messages, update progress, and read/write docs | Prevents identity spoofing and cross-group mistakes |
| **Numbered Docs (`docs/`) & Right Rail** | Architecture specs, handoff guides, and review audits land as numbered Markdown (`001`, `002`, `003`), viewable alongside live files and previews in the **Members / Docs / Files / Preview** rail | Keeps long specs readable, auditable, and out of noisy chat logs |

```text
Typical 4-seat delivery flow:
  You / Chief Secretary Approval Gate
      └─▶ @lead (dispatches, monitors, clears blockers)
            ├─▶ @architect (publishes numbered spec doc 001)
            ├─▶ @dev-lead (implements per 001, runs gates, writes guide 002)
            └─▶ @reviewer (runs black-box E2E verification & regression recheck)
```

## Automatic Quota Fallback & Live Quota Visibility {#quota-fallback}

Long multi-agent sessions routinely hit `429` rate limits or quota ceilings. Hikoo builds **seat-level fallback chains** directly into project groups and pairs them with daemon-managed **background live remaining-quota polling**:

1. **Per-Seat Fallback Chains**: Assign a primary identity and ordered backup identities for each seat based on task needs.
2. **Continuous Context Preservation**: When a seat hits a rate limit or quota boundary, Hikoo transitions to the next eligible identity while keeping the group transcript and numbered docs intact.
3. **Live Quota & Runtime Visibility**: The sidebar and the right-hand **Members** rail display each seat's active engine, daemon-polled remaining quota, live state (working, waiting, blocked), and fallback switches so nothing fails silently.

> [!TIP]
> Want real-world evidence on which models collaborate most reliably per seat? Check our [Scenario Eval Philosophy](/eval/) and live [Eval Portal](https://hikoohq.com/eval) to compare real task outcomes rather than synthetic benchmarks.

Next, explore [Multi-Identity Relay, Permission Tiers & 9 External Channels](/docs/relay-and-channels/) for cross-engine handoffs, OS write sandboxes, and mobile command.
