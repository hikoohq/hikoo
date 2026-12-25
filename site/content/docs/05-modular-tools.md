---
slug: modular-tools
group: advanced-security
order: 50
title_zh: 网关、Skill/MCP、零拷贝工作区与忆庭
title_en: Gateway, Skill/MCP, Zero-Copy Workspaces & Yiting
summary_zh: 深入了解万径通 48 预设与 SOCKS5h 代理、AI之手双向 MCP 分工与就地抽屉、友AI之馆 APFS CoW 零拷贝工作区及 CLI 组单格 Worktree 协同，以及 AI的回响与忆庭。
summary_en: Deep dive into Gate of AI (48 presets & SOCKS5h), Hand of AI bidirectional MCP boundaries & inline drawer, Library of AI APFS CoW worktrees paired with CLI Groups, and Echoes of AI & Yiting.
---

Hikoo 将桌面工作台拆解为边界清晰的五大专业能力模块。它们既原生内置在旗舰主应用 **如AI所书（As AI Has Written）** 中协同运转，也全部可以作为独立轻量桌面应用单装单用。

## 万径通（Gate of AI）：48 供应商预设与 SOCKS5h 代理 {#gate-of-ai}

[万径通（Gate of AI）](/gate-of-ai/) 是一座只运行在你本机的多供应商模型网关，解决长任务中撞上 `429` 限流、上游超时、多协议不兼容与网络出口混乱四大难题：

- **48 个官方供应商预设**：覆盖 Anthropic、OpenAI、Google Gemini、DeepSeek、OpenRouter、本机 Ollama 等主流云端与本地推理接口，开箱即填凭据。
- **模型组分层路由与跨协议容灾**：将多家模型按顺位或健康轮询编入同一个模型组；第一顺位遭遇 `429` 或 `5xx` 时，网关后台自动完成 Anthropic ↔ OpenAI 兼容协议转换并切换至下一顺位，开发过程零中断。
- **按供应商分路出口（HTTP / `SOCKS5h`）**：海外接口可绑定固定代理节点并启用 `SOCKS5h` 远程 DNS 解析防污染与泄露，国内接口与 `127.0.0.1` 本机 Ollama 保持直连零绕路。
- **多维用量报表与本机 Vault**：按今日 / 近 7 天 / 30 天维度拆解供应商、模型与模型组消耗、缓存命中与自动救场次数；所有 API 密钥与代理凭据只留在 [本机凭据库 Vault](/docs/open-directory-and-security/#vault-boundary)，绝不上传云端。

> [!TIP]
> 在模型组页面点击「探测全部路线」，可一次验证多条跨协议线路的连通性与首字延迟，确认整条容灾链健康后再投入长任务。

## AI之手（Hand of AI）：Skill/MCP 编包与身份页就地配置 {#hand-of-ai}

[AI之手（Hand of AI）](/hand-of-ai/) 负责统一收纳本机全部 Skill、MCP 服务器与场景工具组合，避免无关插件堆积污染上下文或引起风格冲突：

- **一次安装，跨 38 类客户端链接共用**：所有插件集中存放在 `~/.hikoo` 工具库内，通过链接方式按需注入当前启动的本地 AI 客户端，换引擎无需重复注册。
- **按场景折包启动**：把「核心后端审校」「深度研报」「会议周报」各自折成轻量插件包，每场会话只带入当前需要的几项 Skill 与 MCP，其余留在库中不占用前置上下文。
- **身份页就地工具配置抽屉（Inline Drawer）**：在配置任意 AI 身份或项目组席位时，无需跳出当前页面，直接从身份详情页侧滑拉出**就地工具配置抽屉**即可实时增减该席位的 Skill 与 MCP。
- **公开市场淘选与自由 Fork**：支持在 [Hikoo 开源市场](https://hikoohq.com/market) 一键拉取单品或整包作为本地可编辑副本；向上游分享时自动剥离本地目录与私人小签。

> [!NOTE]
> **分清双向 MCP**：**AI之手（Hand of AI）** 负责给 Hikoo 里的身份**向外挂载工具 MCP 服务器**（如数据库、浏览器、检索工具）；而主工作台内置的 **外部客户端 MCP（7 个标准工具）** 则是反向能力，允许外部的 Claude Desktop / Claude Code CLI 通过本地 stdio 调用 Hikoo 里的身份干活并实时旁观审批——完整配置见 [外部客户端 MCP 接入与 CLI 组实战](/docs/external-mcp-and-cli-groups/)。

## 友AI之馆（Library of AI）：Git Worktree 与 APFS CoW 零拷贝 {#library-of-ai}

[友AI之馆（Library of AI）](/library-of-ai/) 让多分支并行开发不再靠满硬盘复制整座代码仓库：

| 核心机制 | 工程实现 | 实际收益 |
| --- | --- | --- |
| **原位仓库登记** | 原有本地 Git 仓库保持原位不动，不搬迁路径，也不改写任何 AI 原生聊天目录 | 零侵入既有开发与编辑器工作流 |
| **系统级零拷贝隔离** | 基于 `git worktree` 并优先调用 macOS **APFS `clonefile`** / Linux **`reflink`** 写时复制大体积依赖 | 多条并行分支共享数 GB 依赖，额外占盘接近 0 MB、秒级就绪 |
| **多仓批量管理** | 单个工作区可同时纳管多个关联仓库（如主服务 + 前端仓），按任务成组拉出副本 | 跨仓联调一次建齐隔离环境 |
| **导出与清理硬护栏** | 导出自动排除私密登录目录、缓存与外链并拒覆盖旧目标；清理前检出未提交改动或运行中会话直接硬拦停 | 杜绝手抖误删未提交代码与交付带出杂物 |

友AI之馆的 Worktree 能力也与主工作台的 **Herdr 风格 CLI 组** 直接协同：在分屏 CLI 组中，你可以为任意单个 AI CLI 窗格勾选**单独新建 Git Worktree**，让多个终端并行改动同一仓库时彼此物理隔离、互不覆盖（详见 [CLI 组单格 Worktree 实战](/docs/external-mcp-and-cli-groups/#cli-groups-worktrees)）。

```bash
# 查看友AI之馆工作区结构（原有 Git 仓库保持原位，不改动原目录）
ls -la ~/.hikoo/workspaces/
```

## AI的回响（Echoes of AI）：后台增量索引与知识库「忆庭」 {#echoes-of-ai}

[AI的回响（Echoes of AI）](/echoes-of-ai/) 将散落在不同 AI 客户端里的排查思路与定案结论收进一座 **100% 单向只读** 的本地档案馆：

- **后台自动增量索引**：自动发现并增量索引本机已授权的 Claude Code、Codex、OpenCode、Antigravity 等原生对话记录，**绝不修改或移动任何原历史文件**；支持按来源随时启停扫描。
- **跨引擎毫秒级全文检索**：记不清上次是在哪个客户端敲定的口径？输入关键词、私人标签或备注即可跨引擎瞬间定位原句，并一键发起原会话续聊或跨引擎预览交接。
- **内置知识库「忆庭」与三层开放 Markdown**：支持一次勾选 `1–20` 条跨引擎排查记录（或在主应用项目组中直读群聊与编号文档），由**忆庭**提炼为结构化草稿，经你审阅点头后落盘为纯本地 `.md` 文件（涵盖**工作区纪要**、**仓库文档**与**全局知识库**三层）。即使临时 Worktree 副本被清理回收，沉淀下来的避坑经验与架构结论仍永久保留在你本机硬盘中。

> [!NOTE]
> 以上五款独立工具共享 `~/.hikoo` 开放规范；想了解完整目录边界、Vault 与系统级写沙箱设计，请继续阅读 [开放目录 `~/.hikoo` 与隐私安全边界](/docs/open-directory-and-security/)。

<!-- lang:en -->

Hikoo decomposes its desktop workbench into five clearly bounded specialist modules. All five are natively integrated inside the flagship **As AI Has Written** workbench—and every one of them can also run as a lightweight standalone desktop app.

## Gate of AI: 48 Provider Presets & SOCKS5h Proxy {#gate-of-ai}

[Gate of AI](/gate-of-ai/) is a local-only multi-provider model gateway built to eliminate `429` rate-limit stalls, upstream timeouts, protocol mismatches, and messy proxy setups:

- **48 Official Provider Presets**: Preconfigured endpoints for Anthropic, OpenAI, Google Gemini, DeepSeek, OpenRouter, local Ollama, and dozens more.
- **Layered Failover & Cross-Protocol Bridging**: Group providers into ordered relay or healthy round-robin pools; when Route 1 hits `429` or `5xx`, Gate of AI translates between Anthropic and OpenAI-compatible protocols behind the scenes with zero disruption.
- **Per-Provider Exit Routing (HTTP / `SOCKS5h`)**: Pin overseas APIs to dedicated proxy nodes using `SOCKS5h` remote DNS resolution to prevent DNS leaks, while keeping domestic vendors and `127.0.0.1` local Ollama direct.
- **Multi-Axis Spend Reports & Local Vault**: Break down Today / 7-Day / 30-Day traffic by provider, model, or group alongside cache savings and failover rescues. API keys and proxy credentials remain strictly inside your [local Vault](/docs/open-directory-and-security/#vault-boundary).

> [!TIP]
> Use **Probe All Routes** inside any model group to check latency and connectivity across every cross-protocol hop before starting a long run.

## Hand of AI: Skill/MCP Packs & Inline Identity Drawer {#hand-of-ai}

[Hand of AI](/hand-of-ai/) organizes all Skills, MCP servers, and composable tool packs in one library so unused tools never bloat your prompt or clash across projects:

- **Install Once, Linked Across 38 Harnesses**: Resources stay under `~/.hikoo` and attach via links to any supported local client at launch—no re-registration when switching engines.
- **Session-Scoped Tool Packs**: Fold clean packs for Backend Audit, Deep Research, or Weekly Notes so each chat loads only the tools that belong to that task.
- **Inline Tool Configuration Drawer inside Identities**: Fine-tune Skills and MCP attachments directly from an identity's detail panel via the slide-out drawer without breaking focus.
- **Open Marketplace & Editable Forks**: Pull individual plugins or complete packs from the [Hikoo Marketplace](https://hikoohq.com/market) as local forks; sharing back automatically strips local folders and private tags.

> [!NOTE]
> **Two directions of MCP**: **Hand of AI** mounts **external tool MCP servers** *into* Hikoo identities (databases, browsers, search tools). Conversely, the main workbench's built-in **External Client MCP (7 standard tools)** lets external clients like Claude Desktop or Claude Code CLI dispatch tasks *into* Hikoo identities with live desktop approval—see [External Client MCP & Herdr-Style CLI Groups](/docs/external-mcp-and-cli-groups/).

## Library of AI: Git Worktrees & APFS CoW Zero-Copy {#library-of-ai}

[Library of AI](/library-of-ai/) replaces ad-hoc repo duplication with OS-level zero-copy isolation:

| Mechanism | How It Works | Practical Gain |
| --- | --- | --- |
| **In-Place Registration** | Registers existing local Git repositories without moving folders or touching native AI history paths | Zero disruption to existing IDEs and scripts |
| **OS-Level Zero-Copy** | Combines `git worktree` with macOS **APFS `clonefile`** / Linux **`reflink`** copy-on-write for large dependencies | Parallel branches share multi-gigabyte dependencies at near-zero extra disk cost |
| **Multi-Repo Batching** | Manages related repos together inside one workspace and spawns aligned branches in one pass | Fast isolation for full-stack cross-repo tasks |
| **Export & Cleanup Guardrails** | Exports automatically exclude login dirs, browser caches, and external symlinks; cleanup hard-blocks dirty git edits or active sessions | Prevents accidental data loss and leaky archives |

Library of AI's worktree primitives also pair seamlessly with **Herdr-style CLI Groups** inside the main workbench: toggle a dedicated Git worktree for any individual pane so concurrent AI CLIs in the same split grid never overwrite each other's files (see [Per-Pane Worktrees in CLI Groups](/docs/external-mcp-and-cli-groups/#cli-groups-worktrees)).

```bash
# Inspect open Library of AI workspaces (original Git repos remain untouched in place)
ls -la ~/.hikoo/workspaces/
```

## Echoes of AI: Background Incremental Index & Yiting {#echoes-of-ai}

[Echoes of AI](/echoes-of-ai/) turns scattered conversations across local AI clients into a **100% one-way read-only** searchable archive:

- **Background Automatic Incremental Indexing**: Continuously indexes authorized native histories (Claude Code, Codex, OpenCode, Antigravity, and more) **without ever editing or moving original files**, with per-source pause toggles.
- **Millisecond Cross-Engine Full-Text Search**: Locate verbatim decisions by keyword, private tag, or note across engines, then resume natively or launch an editable cross-engine handoff.
- **Knowledge Base (Yiting) & 3-Layer Open Markdown**: Select `1–20` archived threads (or group chats plus numbered docs inside the main app) for **Yiting** to synthesize into a structured draft. After your review, notes save as plain local `.md` files across **Workspace Notes**, **Repository Docs**, and **Global Knowledge**—outliving temporary worktrees forever.

> [!NOTE]
> All five tools share the open `~/.hikoo` specification. Continue to [Open Directory ~/.hikoo & Security Boundaries](/docs/open-directory-and-security/) for full directory structure, Vault isolation, OS write sandboxes, and licensing details.
