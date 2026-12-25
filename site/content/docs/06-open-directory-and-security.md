---
slug: open-directory-and-security
group: advanced-security
order: 60
title_zh: 开放目录 ~/.hikoo 与隐私安全边界
title_en: Open Directory ~/.hikoo & Security Boundaries
summary_zh: 掌握 ~/.hikoo 开放本地目录布局、本机 Vault、macOS Seatbelt / Linux Bubblewrap 写边界沙箱、默认关闭的外部客户端 MCP 边界，以及 Electron 45.8.2 与全 8 仓 0 依赖告警的开源架构。
summary_en: Understand the open ~/.hikoo layout, local Vault, macOS Seatbelt / Linux Bubblewrap write sandboxes, opt-in External Client MCP boundaries, Electron 45.8.2 with zero alerts across 8 repos, and layered licensing.
---

Hikoo 从立项第一天起就遵循两条底线：**你的数据只属于你本机硬盘，且在任何环节都可以用更称手的工具替代官方插件。**

## 开放本地目录 `~/.hikoo` {#hikoo-dir}

所有核心状态——身份定义、工作区登记、Skill 与 MCP 工具库、网关配置、本地外部 MCP 启动器、项目组编号文档以及忆庭 Markdown 知识库——默认以开放可读的文件规范落盘在用户主目录下的 `~/.hikoo`：

```text
~/.hikoo/
├── bin/             # 本机外部客户端 MCP stdio 桥接启动器（如 hikoo-external-mcp）
├── identities/      # 人物身份定义、推理偏好与顺序账号池元数据
├── skills/          # 统一收纳的 Skill 与场景插件包（链接供多引擎共用）
├── mcps/            # MCP 服务器声明与组合配置
├── gateway/         # 万径通供应商路由表与模型组定义（不含明文上传）
├── workspaces/      # 友AI之馆工作区登记、并行 Worktree 与共享文档
├── knowledge/       # 知识库「忆庭」三层纯本地 Markdown 沉淀
└── groups/          # 多 AI 项目组持久记录、编号文档与进展状态
```

### 备份、迁移与自由替换原则 {#portability}

- **零云端锁定**：无需登录任何官方账号即可完整使用桌面工作台与五款独立插件；需要更换电脑时，常规文件备份（排除本机凭据库与临时缓存）即可带走你的规则、模板与知识库。
- **任意环节可替换**：公开格式规范 `SPEC.md` 采用 `CC-BY-4.0` 发布。无论你只想借用万径通做本机容灾网关、只用 AI之手整理 Skill，还是用自研工具替换其中任意一环，开放目录契约均保持透明兼容。
- **不侵入第三方原生目录**：AI的回响对各家原生聊天历史保持 100% 单向只读；友AI之馆对原有 Git 仓库保持原位不动。

## 本机凭据库 Vault 与隐私安全边界 {#vault-boundary}

在多供应商、多代理与多渠道并存的工作流中，凭据与隐私隔离必须靠架构硬边界保障，而不是口头承诺：

| 安全维度 | Hikoo 的架构边界 |
| --- | --- |
| **API 密钥与代理凭据** | 统一收口于本机加密凭据库 **Vault**，仅在本地进程发起上游请求时读取，**绝不上传至任何 Hikoo 服务器** |
| **系统级写边界沙箱** | 工作区沙箱与 CLI 组目录写限制在 macOS 基于 **Seatbelt**、在 Linux 基于 **Bubblewrap (`bwrap`)** 强制执行，阻止子进程越界写入当前工作目录之外的文件 |
| **外部客户端 MCP（默认关闭 / Opt-In）** | 仅在用户主动开启后生效；不读取 Claude Desktop / Claude Code 等外部客户端账号或密钥；严格保护已绑定项目组的工作区（仅向独立工作区派发）；关闭开关后立即拒绝调用，stdio 断开时自动中止挂起等待 |
| **供应链与自动更新基线** | 桌面基座已升级至 **Electron `45.8.2`** 与 **`tar` `8.1.12`**，全 8 仓依赖安全告警清零；macOS 官方签名公证，内置更新默认走 **稳定版（`Stable`）** 并自动核验 SHA-256 摘要 |
| **本机网关监听范围** | 万径通默认仅绑定本机回环地址（`127.0.0.1`），按需启动，不对外暴露公网端口 |
| **分享至开源市场自动脱敏** | 一键导出或上传项目组模板、秘书人格、插件包与模型组时，自动剥离本机路径、历史聊天、API 密钥、OAuth 会话、浏览器 Cookie 与私人小签 |
| **清理与导出防呆护栏** | 导出默认跳过私密登录目录与外部软链且拒绝覆盖已有目标；回收 Worktree 前检出未提交改动或活跃会话即硬拦停 |
| **漏洞私下披露通道** | 若发现安全漏洞，请勿在公开 Issue 披露细节，请遵循仓库根目录 [SECURITY.md](https://github.com/hikoohq/hikoo/blob/main/SECURITY.md) 私下报告 |

> [!WARNING]
> 若你手动对 `~/.hikoo` 目录执行 Git 同步或网盘备份，请务必排除凭据库文件、浏览器隔离 Profile 与 OAuth 会话目录，避免私密 Token 意外泄露至外部仓库。

## 八仓开源架构与分层许可说明 {#licensing}

Hikoo 的主应用、桌面运行时、六款官方插件与资源目录在 GitHub `hikoohq` 组织下分为多个边界清晰的代码仓，按组件属性采用分层开源协议（具体条款以各仓库根目录 `LICENSE` / `NOTICE` / `LICENSING.md` 为准）：

| 仓库 | 职责边界 | 开源许可 |
| --- | --- | --- |
| [hikoo](https://github.com/hikoohq/hikoo) | 旗舰主应用打包分发与 `asai.ink` 产品官网 | 各组件适用各自许可 |
| [vortex-of-ai](https://github.com/hikoohq/vortex-of-ai) | 无环 TypeScript 基座、常驻运行时与 Electron `45.8.2` 桌面壳 | 运行时与桌面壳 `AGPL-3.0-only`；契约、开放格式实现与 UI 原语 `Apache-2.0`；`SPEC.md` `CC-BY-4.0` |
| [as-ai-has-written](https://github.com/hikoohq/as-ai-has-written) | 首席秘书、多 AI 项目组协作、Herdr 风格 CLI 组、外部客户端 MCP 与跨引擎接力 | `AGPL-3.0-only` |
| [gate-of-ai](https://github.com/hikoohq/gate-of-ai) | 本机模型网关、容灾路由与用量统计 | `Apache-2.0` |
| [hand-of-ai](https://github.com/hikoohq/hand-of-ai) | Skill、MCP 与场景工具组合管理 | `Apache-2.0` |
| [path-of-ai](https://github.com/hikoohq/path-of-ai) | 身份解耦、本机引擎适配与账号供能池 | `AGPL-3.0-only` |
| [library-of-ai](https://github.com/hikoohq/library-of-ai) | 开放工作区、Git Worktree 与零拷贝管理 | `AGPL-3.0-only` |
| [echoes-of-ai](https://github.com/hikoohq/echoes-of-ai) | 只读会话归档、跨引擎检索与交接 | `AGPL-3.0-only` |
| [market-of-ai](https://github.com/hikoohq/market-of-ai) | 市场资源目录、38 引擎适配器与 9 外部消息渠道 | 默认 `Apache-2.0`（WhatsApp 渠道插件为 `GPL-3.0-only`） |

> [!NOTE]
> `Hikoo` 名称与标识属于品牌商标，不适用上述开源代码许可。如需了解贡献流程、问题反馈或亚太前置部署工程（FDE）合作，可前往 [希可工作室主页（hikoohq.com）](https://hikoohq.com/) 或 [官方推送](/posts/) 获取最新动态。

下一章将带你上手最新核心实战能力：[外部客户端 MCP 接入与 Herdr 风格 CLI 组实战](/docs/external-mcp-and-cli-groups/)。

<!-- lang:en -->

Hikoo was designed around two non-negotiable guarantees from day one: **your data stays on your local disk in open formats, and you can swap out any official plugin at any time.**

## Open Local Directory `~/.hikoo` {#hikoo-dir}

Core state—identity definitions, workspace registrations, Skills and MCP libraries, gateway routes, local external MCP launcher scripts, numbered project docs, and Yiting Markdown notes—lives under `~/.hikoo` in open, readable files:

```text
~/.hikoo/
├── bin/             # Local external client MCP stdio bridge launcher (hikoo-external-mcp)
├── identities/      # Persona definitions, reasoning preferences & pool metadata
├── skills/          # Shared Skill library & task plugin packs (linked to engines)
├── mcps/            # MCP server declarations & composable bundles
├── gateway/         # Gate of AI provider routes & failover model group configs
├── workspaces/      # Library of AI registrations, parallel worktrees & docs
├── knowledge/       # Three-layer local Markdown distilled by Yiting
└── groups/          # Multi-AI project group logs, numbered docs & progress
```

### Backup, Portability & Freedom to Replace {#portability}

- **Zero Cloud Lock-In**: Every desktop app runs completely offline/locally without requiring a Hikoo account. Standard file backups (excluding local vault secrets and caches) carry your rules, blueprints, and Markdown knowledge to a new machine cleanly.
- **Modular Replacement**: The open resource specification `SPEC.md` is published under `CC-BY-4.0`. Use only Gate of AI, only Hand of AI, or swap any module with your own tooling against the documented directory contract.
- **Non-Intrusive by Default**: Echoes of AI treats native client histories as strictly read-only, and Library of AI never relocates your original Git repositories.

## Local Vault & Privacy Security Boundaries {#vault-boundary}

When combining multiple providers, proxies, and chat channels, security relies on hard architectural boundaries:

| Security Area | Architectural Guarantee |
| --- | --- |
| **API Keys & Proxy Secrets** | Stored inside the local encrypted **Vault**, read only by local processes when making upstream calls—**never uploaded to Hikoo servers** |
| **OS-Level Write Sandboxes** | Workspace Scoped permissions and CLI Group directory write guards are enforced by **macOS Seatbelt** and **Linux Bubblewrap (`bwrap`)**, blocking writes outside the assigned working directory |
| **Opt-In External Client MCP** | Disabled by default; never reads external client credentials from Claude Desktop or Claude Code; protects project-group-bound workspaces (dispatching only to standalone workspaces); rejects calls immediately when toggled off and aborts pending waits if stdio disconnects |
| **Supply Chain & Auto-Updates** | Upgraded to **Electron `45.8.2`** and **`tar` `8.1.12`**, driving dependency security alerts across all 8 repos to zero; macOS builds are signed & notarized, and the updater defaults to **Stable** with SHA-256 verification |
| **Local Gateway Binding** | Gate of AI binds to loopback (`127.0.0.1`) on demand and never exposes a public internet port |
| **Automatic Scrubbing on Share** | Publishing templates, secretary personas, packs, or model groups to the marketplace strips local paths, chat logs, API keys, OAuth tokens, browser cookies, and private tags |
| **Export & Cleanup Guardrails** | Exports exclude login directories and external symlinks and refuse to overwrite existing folders; cleanup hard-blocks dirty git states or active sessions |
| **Private Vulnerability Disclosure** | Never post exploits in public issues—follow [SECURITY.md](https://github.com/hikoohq/hikoo/blob/main/SECURITY.md) for private reporting |

> [!WARNING]
> If you sync or back up `~/.hikoo` via Git or cloud drives, explicitly exclude vault credential files, isolated browser profiles, and OAuth session folders so secrets never leak to external remotes.

## Eight-Repository Architecture & Layered Licensing {#licensing}

Hikoo's main workbench, desktop shell, plugins, and catalog are split cleanly under the `hikoohq` GitHub organization with per-component licensing (authoritative terms live in each repo's `LICENSE`, `NOTICE`, and `LICENSING.md`):

| Repository | Scope | License |
| --- | --- | --- |
| [hikoo](https://github.com/hikoohq/hikoo) | Main workbench releases & `asai.ink` product site | Applies per component |
| [vortex-of-ai](https://github.com/hikoohq/vortex-of-ai) | Acyclic TypeScript foundation, resident runtime & Electron `45.8.2` shell | Runtime & shell `AGPL-3.0-only`; contracts, open-format primitives & UI `Apache-2.0`; `SPEC.md` `CC-BY-4.0` |
| [as-ai-has-written](https://github.com/hikoohq/as-ai-has-written) | Chief Secretary, multi-AI project groups, Herdr-style CLI Groups, External Client MCP & cross-engine handoffs | `AGPL-3.0-only` |
| [gate-of-ai](https://github.com/hikoohq/gate-of-ai) | Local model gateway, failover routing & usage ledger | `Apache-2.0` |
| [hand-of-ai](https://github.com/hikoohq/hand-of-ai) | Skills, MCP servers & composable tool packs | `Apache-2.0` |
| [path-of-ai](https://github.com/hikoohq/path-of-ai) | Persona-decoupled identities, harnesses & account pools | `AGPL-3.0-only` |
| [library-of-ai](https://github.com/hikoohq/library-of-ai) | Open workspaces, Git worktrees & zero-copy isolation | `AGPL-3.0-only` |
| [echoes-of-ai](https://github.com/hikoohq/echoes-of-ai) | Read-only chat archiving, search & handoffs | `AGPL-3.0-only` |
| [market-of-ai](https://github.com/hikoohq/market-of-ai) | Resource catalog, 38 harness adapters & 9 messaging channels | `Apache-2.0` by default (WhatsApp channel plugin `GPL-3.0-only`) |

> [!NOTE]
> The Hikoo name and logo are trademarks not covered by open-source code licenses. For contribution guidelines, engineering updates, or APAC FDE collaboration, visit the [Hikoo Studio Homepage](https://hikoohq.com/) or browse [Official Posts](/posts/).

Continue to the final hands-on chapter: [External Client MCP & Herdr-Style CLI Groups in Practice](/docs/external-mcp-and-cli-groups/).
