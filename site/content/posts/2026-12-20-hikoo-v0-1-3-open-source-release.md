---
slug: hikoo-v0-1-3-open-source-release
date: 2026-12-20
category: release
reading_min: 5
cover: /assets/showcase/hikoo-main-day.webp
cover_alt_zh: Hikoo v0.1.3 旗舰主工作台「如AI所书」桌面实景：左侧秘书与项目组、中间多 AI 群聊与右侧全系竖排书签
cover_alt_en: Hikoo v0.1.3 flagship desktop workbench (As AI Has Written): secretary & project groups on the left, shared multi-AI desk in the center, and vertical suite tabs on the right
title_zh: Hikoo v0.1.3 正式开源：六大桌面应用、38 引擎适配器与八仓架构全量公开
title_en: Hikoo v0.1.3 Open-Source Release: Six Desktop Apps, 38 Harness Adapters & Eight Repositories
summary_zh: Hikoo v0.1.3 稳定版现已正式发布，全量公开 1 座旗舰多 Agent 桌面工作台、5 款独立插件应用、38 个官方 Harness 适配器、9 个外部消息渠道与 ~/.hikoo 开放格式。
summary_en: Hikoo v0.1.3 stable is now public—shipping the flagship multi-agent desktop workbench, five standalone plugin apps, 38 official harness adapters, 9 external channels, and open ~/.hikoo formats.
---

今天，我们正式向开源社区发布 **Hikoo `v0.1.3`**——将我们团队每天在真实工程交付中高频使用的本地多 Agent 桌面工作台、五款可独立运行的专精插件、八个核心代码仓以及开放目录 `~/.hikoo` 规范全量公开。

前往 [Hikoo 下载中心](/download/) 即可直接获取 macOS（Apple Silicon / Intel，已完成签名与公证）、Windows x64 与 Linux x64 的正式安装包及完整 SHA256 校验值。

> [!IMPORTANT]
> 本次发布同步开放 **说明书（`/docs/`）**、**官方推送（`/posts/`）** 与 [Hikoo 平台市场](https://hikoohq.com/market) / [情景评测大厅](https://hikoohq.com/eval) 的双站无缝体验：无需切换主题或语言，从阅读手册、下载桌面端到挑模板与查评测一气呵成。

## 六大桌面应用矩阵：一站合体，亦可拆装 {#six-desktop-apps}

我们不相信封闭的「全家桶」能满足每一位开发者的工作流，因此从底座架构就坚持**既能一站启用，又能按需单装与自由替换**：

| 桌面应用 | 核心能力 | 分册与入口 |
| --- | --- | --- |
| **Hikoo 主应用（如AI所书）** | 首席秘书统筹审批、多 AI 项目组持久群聊、执行权限与额度自动替补、内置知识库「忆庭」，原生合体下方五件能力 | [如AI所书分册](/as-ai-has-written/) |
| **万径通 · Gate of AI** | 48 个官方供应商预设、多协议自动容灾换路、按供应商配置 HTTP / `SOCKS5h` 代理与本机 Vault | [万径通分册](/gate-of-ai/) |
| **AI之手 · Hand of AI** | Skill、MCP 与场景工具组合统一收纳、跨引擎链接共用与身份页就地工具配置抽屉 | [AI之手分册](/hand-of-ai/) |
| **命途 · Path of AI** | 38 个官方 Harness 适配器、纯人物与账号解耦、托管账号与本机原生账号统一顺序池与额度总账 | [命途分册](/path-of-ai/) |
| **友AI之馆 · Library of AI** | 开放工作区目录、原位 Git 仓库零搬迁、Git Worktree 与 APFS CoW 系统级零拷贝隔离 | [友AI之馆分册](/library-of-ai/) |
| **AI的回响 · Echoes of AI** | 后台自动增量索引、100% 单向只读跨引擎秒搜、可编辑交接单续跑与忆庭批量复盘 | [AI的回响分册](/echoes-of-ai/) |

![万径通（Gate of AI）独立窗口实景：多供应商跨协议模型组顺位接力与一键路由探测](/assets/showcase/gate-standalone-day.webp)

## 38 引擎适配器与 9 个外部消息渠道 {#adapters-and-channels}

`v0.1.3` 随 [market-of-ai](https://github.com/hikoohq/market-of-ai) 目录一并公开了当前维护的完整连接生态：

- **38 个官方 Harness 适配器**：覆盖主流命令行编程代理与桌面端 AI 开发工具，保留原生默认登录兜底，同时支持拆分多个隔离身份。
- **9 个外部消息渠道**：原生支持微信、飞书（Lark）、Telegram、Discord、Slack、钉钉、企业微信、WhatsApp（非官方接入，`GPL-3.0-only`）与 LINE，采用严格 N 对 1 路由至私人首席秘书私聊，出门在外也能随时接收汇报与审批关键提案。

## 八仓开源架构与开放目录 `~/.hikoo` {#open-architecture}

为了保证依赖图清晰、无循环耦合且方便社区按模块参与共建，整套系统拆分为边界明确的开源仓库：无环 TypeScript 基座与 Electron 桌面壳位于 `vortex-of-ai`，六款应用插件各占一仓，资源目录与适配器归口于 `market-of-ai`。

所有身份、工作区、工具包、编号文档与知识库「忆庭」均以开放可读文件存放在本机 `~/.hikoo` 目录中；API 密钥与代理凭据则严格隔离于本机 Vault，绝不上传云端。完整的目录结构与分层许可条款可查阅 [开放目录 `~/.hikoo` 与隐私安全边界](/docs/open-directory-and-security/)。

![友AI之馆（Library of AI）独立窗口实景：原位 Git 仓库零搬动、APFS CoW 零拷贝平行副本与安全导出](/assets/showcase/library-standalone-day.webp)

## 从安装到共建，接下来可以做什么 {#next-steps}

1. **三分钟体验桌面端**：阅读 [快速开始指南](/docs/)，下载并校验 `v0.1.3` 安装包，先用只读默认身份零侵入接入现有本地 AI 工具。
2. **逛逛开源市场与评测大厅**：去 [Hikoo 平台市场](https://hikoohq.com/market) 直接抱回现成的 4 席软件交付组蓝图、Skill/MCP 场景包或模型组配方，或在 [情景评测大厅](https://hikoohq.com/eval) 核对不同模型在真实协作任务中的表现。
3. **参与八仓源码共建**：在 GitHub 提交适配器、改进体验或报告问题，和一线实践者一起把本地多 Agent 协作打磨得更趁手。

<!-- lang:en -->

Today we are publicly releasing **Hikoo `v0.1.3`**—open-sourcing the local-first multi-agent desktop workbench our team uses daily in production engineering, alongside five standalone plugin apps, eight structured repositories, and the open `~/.hikoo` directory specification.

Head to the [Hikoo Download Center](/download/) to grab signed and notarized macOS (Apple Silicon / Intel), Windows x64, and Linux x64 installers complete with SHA256 checksums.

> [!IMPORTANT]
> Alongside `v0.1.3`, we are launching this **User Guide (`/docs/`)** and **Official Posts (`/posts/`)** hub seamlessly unified with the [Hikoo Marketplace](https://hikoohq.com/market) and [Scenario Eval Portal](https://hikoohq.com/eval)—preserving your chosen theme and language across every page without flashes or friction.

## Six Desktop Apps: Unified Workbench or Modular Standalone {#six-desktop-apps}

We never believed a closed monolith could fit every team's workflow. From day one, every major capability was designed to work seamlessly inside the flagship workbench **and** run independently as a lightweight standalone desktop window:

| Desktop App | Core Capability | Guide & Overview |
| --- | --- | --- |
| **Hikoo Main App (As AI Has Written)** | Chief Secretary with editable approval gates, persistent multi-AI project groups, permission tiers & quota fallback, Knowledge Base (Yiting), plus all five tools built in | [Overview](/as-ai-has-written/) |
| **Gate of AI** | 48 official provider presets, cross-protocol silent failover, per-vendor HTTP / `SOCKS5h` exit routing, and local Vault isolation | [Overview](/gate-of-ai/) |
| **Hand of AI** | Unified library for Skills, MCP servers, and composable packs, linked across engines plus an inline Identity configuration drawer | [Overview](/hand-of-ai/) |
| **Path of AI** | 38 official harness adapters, persona-decoupled identities, unified sequential pools for managed and native accounts, and unified quota ledger | [Overview](/path-of-ai/) |
| **Library of AI** | Open workspaces, in-place Git repos, Git worktrees, and APFS CoW / reflink zero-copy isolation with export and cleanup guardrails | [Overview](/library-of-ai/) |
| **Echoes of AI** | Background automatic incremental indexing, 100% read-only cross-engine search, editable cross-AI handoffs, and batch Yiting recaps | [Overview](/echoes-of-ai/) |

![Gate of AI standalone desktop window: ordered cross-protocol model groups and one-click route probing](/assets/showcase/gate-standalone-day.webp)

## 38 Harness Adapters & 9 External Messaging Channels {#adapters-and-channels}

`v0.1.3` ships together with the open [market-of-ai](https://github.com/hikoohq/market-of-ai) ecosystem catalog:

- **38 Official Harness Adapters**: Covering major CLI coding agents and desktop AI development tools—preserving your read-only native login while letting you spin up isolated identities side by side.
- **9 External Messaging Channels**: Native support for WeChat, Lark, Telegram, Discord, Slack, DingTalk, WeCom, WhatsApp (unofficial integration under `GPL-3.0-only`), and LINE, routed strictly N-to-1 into your private Chief Secretary DM for away-from-desk steering and approvals.

## Eight Repositories & Open `~/.hikoo` Directory {#open-architecture}

To keep dependencies acyclic and contributions approachable, the codebase is partitioned cleanly: the TypeScript foundation and Electron shell live in `vortex-of-ai`, each of the six official apps lives in its own repository, and adapters, channels, and community templates live in `market-of-ai`.

All identities, workspaces, packs, numbered documents, and Knowledge Base (Yiting) notes stay on your machine under `~/.hikoo`, while API keys and proxy secrets remain isolated in your local Vault. See [Open Directory ~/.hikoo & Security Boundaries](/docs/open-directory-and-security/) for the full directory map and layered license details.

![Library of AI standalone desktop window: in-place Git repositories, APFS CoW zero-copy worktrees, and guarded exports](/assets/showcase/library-standalone-day.webp)

## Where to Go Next {#next-steps}

1. **Try `v0.1.3` in Minutes**: Follow the [Quickstart Guide](/docs/) to install, verify SHA256 checksums, and bind your existing local AI harnesses non-intrusively.
2. **Browse Templates & Real-World Evals**: Pick ready-made software delivery group blueprints or tool packs on the [Hikoo Marketplace](https://hikoohq.com/market), and inspect real collaborative task outcomes in the [Eval Portal](https://hikoohq.com/eval).
3. **Co-Build Across the Eight Repos**: Contribute new adapters, refine workflows, or open issues on GitHub to help shape local-first multi-agent engineering together.
