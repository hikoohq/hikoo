---
slug: index
group: getting-started
order: 10
title_zh: 快速开始：安装与首次启动
title_en: Quickstart: Install & First Launch
summary_zh: 下载并校验 Hikoo 六大桌面应用，了解五分区三层侧栏、Herdr 风格 CLI 组、外部客户端 MCP 开关与开放目录 ~/.hikoo，或从八仓源码本地启动。
summary_en: Download and verify the six Hikoo desktop apps, explore the 5-section 3-tier sidebar, Herdr-style CLI Groups, opt-in External MCP, and ~/.hikoo, or build from source.
---

欢迎来到 Hikoo 使用手册。Hikoo 是一座**本地优先**的多 Agent 协作桌面工作台：所有身份、工作区、Skill、MCP 与知识沉淀默认以开放可读的文件格式保存在本机 `~/.hikoo` 目录中，不绑定任何云端黑盒。

> [!TIP]
> 你可以直接安装完整主应用 **Hikoo（如AI所书）** 一次拥有全部能力，也可以只下载五款独立插件中的任意一件轻装起步——两者读写同一份 `~/.hikoo` 数据目录，随时平滑升级、零迁移成本。

![Hikoo 主工作台「如AI所书」桌面实景：五分区三层侧栏、多 AI 群聊画幅与右侧全系功能入口](/assets/showcase/hikoo-main-day.webp)

## 下载与安装 {#install}

前往 [Hikoo 六应用下载页](/download/)，页面会自动识别当前操作系统与 CPU 架构，并为每一份安装包提供官方发布地址与 SHA256 校验值。当前稳定版已覆盖全部三大桌面平台，内置更新器默认走 **稳定版（`Stable`）** 通道并自动校验 SHA-256 完整性：

| 平台 | 架构 | 主应用安装包格式 | 签名与更新说明 |
| --- | --- | --- | --- |
| macOS | Apple Silicon (`arm64`) / Intel (`x64`) | `.dmg` 安装包 / `.zip` 压缩包 | 已完成 Apple 开发者签名与公证（Notarized），支持稳定版自动校验更新 |
| Windows | `x64` | `-setup.exe` 安装向导 | 一键安装至用户目录，支持稳定版直接更新 |
| Linux | `x64` | `.deb`（Debian/Ubuntu）/ `-installer.tar.gz` | 提供系统包与免 Root 解压安装包 |

### 主应用与五款独立桌面应用 {#six-apps}

Hikoo 桌面生态由 1 座集成主工作台与 5 款可独立窗口运行的专精应用组成：

| 应用 | 定位 | 独立运行方式 |
| --- | --- | --- |
| **Hikoo（如AI所书）** | 旗舰主工作台：五分区可排序三层侧栏与后台实时剩余额度、首席秘书、多 AI 项目组、Herdr 风格分屏 CLI 组、本地外部客户端 MCP 派发、知识库「忆庭」并原生合体下方全部五件工具 | [下载主应用](/download/) · [功能分册](/as-ai-has-written/) |
| **万径通 · Gate of AI** | 本机多供应商模型网关：48 供应商预设、跨协议自动换路、`SOCKS5h` 代理与本机 Vault | [功能分册](/gate-of-ai/) |
| **AI之手 · Hand of AI** | Skill、MCP 与场景工具组合统一收纳，链接跨引擎共用与身份页就地抽屉 | [功能分册](/hand-of-ai/) |
| **命途 · Path of AI** | 38 引擎适配器、纯人物与账号解耦、多账号与本机原生账号统一顺序池与实时剩余额度 | [功能分册](/path-of-ai/) |
| **友AI之馆 · Library of AI** | 开放工作区、原位 Git 仓库、Git Worktree 与 APFS CoW 零拷贝隔离 | [功能分册](/library-of-ai/) |
| **AI的回响 · Echoes of AI** | 后台自动增量索引、100% 只读跨引擎会话检索、预览交接与忆庭沉淀 | [功能分册](/echoes-of-ai/) |

## SHA256 完整性校验 {#verify-sha256}

下载完成后，建议核对本地文件摘要与 [下载页](/download/) 或 GitHub Release 页面展示的 SHA256 指纹是否一致：

```bash
# macOS / Linux 校验主应用安装包
shasum -a 256 Hikoo-darwin-arm64.dmg
```

```powershell
# Windows (PowerShell) 校验主应用安装包
Get-FileHash .\Hikoo-win32-x64-setup.exe -Algorithm SHA256
```

> [!NOTE]
> 主应用安装包托管于 `hikoohq/hikoo` Releases，五款独立插件安装包托管于各自对应仓库 Releases；[下载页](/download/) 会统一汇总六款应用的当前稳定版、文件体积与一键复制校验值。

## 首次启动与渐进式接入 {#first-launch}

首次打开 Hikoo 主应用时，引导向导不会覆盖或改写你电脑上原有 AI 工具的任何配置文件：

1. **自动扫描本机 Harness**：识别已安装的 Claude Code、Codex、Gemini CLI、OpenCode、Cursor 等本地 AI 客户端，并将其保留为只读的**默认身份（Default Identity）**兜底。
2. **初始化 `~/.hikoo` 目录**：在用户主目录建立开放结构的资源目录，用于保存工作区登记、插件包、网关配置、本地外部 MCP 启动器与项目组文档。
3. **熟悉五分区三层侧栏与按需模块**：左侧栏提供可自由排序的「秘书 / 项目组 / 多身份工作台 / CLI 组 / 外部派发」五大分区。你可以先只绑定本机引擎与第一位私人秘书，再随时使用内置 **Herdr 风格 CLI 组** 分屏直跑终端与 AI CLI，或在设置中按需开启 **外部客户端 MCP**（详见 [外部客户端 MCP 接入与 CLI 组实战](/docs/external-mcp-and-cli-groups/)）。

下一步建议阅读 [连接本机 AI 引擎与首位私人秘书](/docs/engines-and-secretary/)，完成 38 引擎接入与秘书初始化。

## 从八仓源码本地构建 {#build-from-source}

Hikoo 桌面壳基于 **Electron `45.8.2`**，全 8 仓依赖安全告警已归零。如果你想直接阅读或修改源码，需准备 **Git**、**Node.js 22.12+** 与 **pnpm 10.31.0**，在同一工作目录下并排克隆八个开源代码仓：

```bash
for repo in vortex-of-ai as-ai-has-written gate-of-ai hand-of-ai path-of-ai \
  library-of-ai echoes-of-ai market-of-ai; do
  git clone "https://github.com/hikoohq/${repo}.git" || break
done
```

检出完成后，进入桌面壳与核心基座仓库 `vortex-of-ai` 完成安装、编译并拉起开发版桌面窗口：

```bash
cd vortex-of-ai
pnpm install --frozen-lockfile && pnpm run build && pnpm desktop:dev
```

若只需在开发态直接拉起某一款已安装的独立插件窗口，可附带 `--open <pluginId>` 参数：

```bash
pnpm desktop:dev --open gate-of-ai
```

> [!IMPORTANT]
> 八个源码仓中的桌面壳与核心原语按分层协议开源（详情见 [开放目录与隐私安全边界](/docs/open-directory-and-security/)）。相邻插件仓可按需单独构建与验证，且共享同一默认数据目录 `~/.hikoo`。

<!-- lang:en -->

Welcome to the Hikoo User Guide. Hikoo is a **local-first** desktop workbench for multi-agent collaboration: identities, workspaces, Skills, MCP servers, and distilled notes live in open, human-readable files under `~/.hikoo` with zero cloud lock-in.

> [!TIP]
> Install the flagship **Hikoo (As AI Has Written)** desktop workbench to get every capability in one window, or start lightweight with any of the five standalone plugin apps. Both read and write the same `~/.hikoo` directory, so stepping up later requires zero migration.

![Hikoo main workbench (As AI Has Written): five-section three-tier sidebar, multi-AI collaboration desk, and full-suite access on the right](/assets/showcase/hikoo-main-day.webp)

## Download & Install {#install}

Open the [Hikoo Download Center](/download/) to auto-detect your operating system and CPU architecture with direct installer links and SHA256 checksums. Stable builds ship across all three desktop platforms, and the built-in updater defaults to the **Stable** channel with automatic SHA-256 verification:

| Platform | Architecture | Main App Installer | Signing & Update Notes |
| --- | --- | --- | --- |
| macOS | Apple Silicon (`arm64`) / Intel (`x64`) | `.dmg` installer / `.zip` archive | Apple Developer signed & notarized, with Stable auto-updates |
| Windows | `x64` | `-setup.exe` installer | Per-user installer with clean Stable upgrades |
| Linux | `x64` | `.deb` (Debian/Ubuntu) / `-installer.tar.gz` | Native package and rootless tarball |

### Main Workbench & Five Standalone Apps {#six-apps}

The Hikoo desktop suite combines one unified main workbench with five focused tools that also run in standalone windows:

| Application | Role | More Info |
| --- | --- | --- |
| **Hikoo (As AI Has Written)** | Flagship workbench: five-section sortable three-tier sidebar with background live quota polling, Chief Secretary, multi-AI project groups, Herdr-style split CLI Groups, opt-in External Client MCP dispatch, Knowledge Base (Yiting), and all five tools integrated natively | [Download](/download/) · [Overview](/as-ai-has-written/) |
| **Gate of AI** | Local multi-provider model gateway: 48 vendor presets, cross-protocol failover, `SOCKS5h` proxy exits, and local Vault | [Overview](/gate-of-ai/) |
| **Hand of AI** | Unified library for Skills, MCP servers, and composable tool packs, linked across engines plus an inline Identity tool drawer | [Overview](/hand-of-ai/) |
| **Path of AI** | 38 harness adapters, persona-decoupled identities, unified sequential account pools, and live remaining quota tracking | [Overview](/path-of-ai/) |
| **Library of AI** | Open workspaces, in-place Git repos, Git worktrees, and APFS CoW / reflink zero-copy isolation | [Overview](/library-of-ai/) |
| **Echoes of AI** | Background automatic incremental indexing, 100% read-only cross-engine search, editable handoffs, and Yiting recaps | [Overview](/echoes-of-ai/) |

## Verify SHA256 Checksums {#verify-sha256}

After downloading an installer, verify that its local SHA256 hash matches the fingerprint published on the [Download Center](/download/) or GitHub Releases:

```bash
# macOS / Linux verification
shasum -a 256 Hikoo-darwin-arm64.dmg
```

```powershell
# Windows (PowerShell) verification
Get-FileHash .\Hikoo-win32-x64-setup.exe -Algorithm SHA256
```

> [!NOTE]
> Main-app installers are published in `hikoohq/hikoo` Releases, while each standalone app publishes in its own repository's Releases. The [Download Center](/download/) aggregates the latest stable release, sizes, and copyable SHA256 hashes across all six apps.

## First Launch & Progressive Onboarding {#first-launch}

Launching Hikoo for the first time never overwrites or relocates your existing AI client configuration:

1. **Detect Local Harnesses**: Scans installed clients such as Claude Code, Codex, Gemini CLI, OpenCode, and Cursor, exposing each native login as a read-only **Default Identity**.
2. **Initialize `~/.hikoo`**: Creates the open local folder structure for workspaces, plugin packs, gateway profiles, local external MCP launcher scripts, and numbered project documents.
3. **Explore the Five-Section Sidebar Incrementally**: The left sidebar organizes **Secretaries / Project Groups / Relay Workbench / CLI Groups / External Dispatch** in any order you prefer. Start with local engines and a Chief Secretary, then adopt **Herdr-style CLI Groups** for split terminals and AI CLIs or turn on opt-in **External Client MCP** whenever needed (see [External Client MCP & Herdr-Style CLI Groups](/docs/external-mcp-and-cli-groups/)).

Continue to [Connect Local AI Engines & Your First Secretary](/docs/engines-and-secretary/) to set up harness adapters and wake up your secretary.

## Build from the Eight Open Repositories {#build-from-source}

Hikoo runs on **Electron `45.8.2`** with zero dependency security alerts across all eight repositories. To inspect or build locally, install **Git**, **Node.js 22.12+**, and **pnpm 10.31.0**, then clone all eight sibling repositories side by side:

```bash
for repo in vortex-of-ai as-ai-has-written gate-of-ai hand-of-ai path-of-ai \
  library-of-ai echoes-of-ai market-of-ai; do
  git clone "https://github.com/hikoohq/${repo}.git" || break
done
```

Next, build the Vortex foundation and launch the desktop shell:

```bash
cd vortex-of-ai
pnpm install --frozen-lockfile && pnpm run build && pnpm desktop:dev
```

To open a specific installed standalone plugin window during local development, pass `--open <pluginId>`:

```bash
pnpm desktop:dev --open gate-of-ai
```

> [!IMPORTANT]
> The eight repositories use layered open-source licenses detailed in [Open Directory ~/.hikoo & Security Boundaries](/docs/open-directory-and-security/). Sibling plugin repositories can be built and verified independently while sharing `~/.hikoo`.
