简体中文 | [English](./README_EN.md)

<p align="center">
  <img src="./site/assets/favicon.svg" alt="Hikoo" width="64" height="64">
</p>

# Hikoo

Hikoo 是本地优先的多 Agent 桌面工作台，用于组织项目协作、管理 AI 身份，并通过本机网关连接模型。

[![Releases](https://img.shields.io/badge/Desktop-Releases-blue)](https://github.com/hikoohq/hikoo/releases/latest)
[![Website](https://img.shields.io/badge/Hikoo-Website-555)](https://hikoohq.com)
[![License](https://img.shields.io/badge/License-AGPL--3.0%20%2F%20Apache--2.0-green)](#开源协议概览)

## 核心亮点

- **本地优先与开放格式。** 身份、工作区、Skill 和 MCP 等资源默认存放在 `~/.hikoo`，可按开放规范直接读取、备份和迁移。
- **首席秘书与多 Agent 项目组。** 首席秘书统筹任务和审批。项目组提供持久群聊、经认证的成员 MCP、编号文档和进度跟踪。
- **多身份与跨引擎接力。** 默认身份沿用原生登录。自定义身份可按引擎能力选用 Hikoo 托管的官方账号与顺序账号池，或绑定兼容的模型网关。跨引擎接力可将任务上下文交给下一引擎继续处理。
- **本机模型网关。** 模型组支持分层路由、协议转换、健康探测与故障降级。本机凭据库（Vault）隔离管理上游凭据。
- **统一用量总账。** 汇总网关与已接入的原生引擎账号用量，并展示可读取的配额状态与预算统计。
- **可替换的官方插件。** 主工作台与专用工具由应用插件提供，其中五款工具也可作为独立桌面应用使用。

## 生态概览

- **38 个官方 Harness 适配器。** 覆盖 Claude Code、Codex、Gemini CLI、OpenCode、Cursor、Kimi、Qwen Code、Antigravity、Windsurf、Zed、Kiro、Aider 等引擎。适配器由 [Market of AI](https://github.com/hikoohq/market-of-ai) 维护。
- **9 个外部消息渠道。** Telegram、Discord、Slack、Lark、DingTalk、WeCom、WhatsApp、LINE 和 WeChat。配置后可将渠道私聊路由到绑定的秘书会话（WhatsApp 为非官方接入）。

```mermaid
flowchart LR
    Core["桌面壳与核心基座 (vortex-of-ai)"] <--> Apps["6 个官方应用插件"]
    Apps <--> Market["市场、38 个 Harness 适配器与 9 个消息渠道 (market-of-ai)"]
    Core <--> Data["~/.hikoo 开放本机数据"]
    Apps <--> Data
    Market <--> Data
```

## 下载与安装

本仓的 [GitHub Releases](https://github.com/hikoohq/hikoo/releases/latest) 提供 `Hikoo-` 主应用安装包。五款独立应用的安装包在各自源码仓的 Releases 发布，见下表。也可在 [Hikoo 下载页](https://hikoohq.com/download) 按应用、系统和架构选择安装包。

| 系统 | 架构 | 安装包 |
| --- | --- | --- |
| macOS | Apple Silicon (`arm64`)、Intel (`x64`) | `.dmg` 安装包或 `.zip` 压缩包 |
| Windows | `x64` | `-setup.exe` 安装程序 |
| Linux | `x64` | 适用于 Debian 系发行版的 `.deb` 或 `.tar.gz` 压缩包 |

| 桌面应用 | 用途 |
| --- | --- |
| Hikoo | 主工作台，集成如AI所书（As AI Has Written）与下方全部五款工具 |
| [万径通 · Gate of AI](https://github.com/hikoohq/gate-of-ai/releases/latest) | 独立本机模型网关 |
| [AI之手 · Hand of AI](https://github.com/hikoohq/hand-of-ai/releases/latest) | 独立 Skill 与 MCP 管理器 |
| [命途 · Path of AI](https://github.com/hikoohq/path-of-ai/releases/latest) | 独立身份与引擎工作台 |
| [友AI之馆 · Library of AI](https://github.com/hikoohq/library-of-ai/releases/latest) | 独立工作区与 Git Worktree 管理器 |
| [AI的回响 · Echoes of AI](https://github.com/hikoohq/echoes-of-ai/releases/latest) | 独立会话归档与交接工具 |

<a id="repository-architecture"></a>

## 仓库架构

| 仓库 | 职责 | 许可 |
| --- | --- | --- |
| [hikoo](https://github.com/hikoohq/hikoo) | 主应用与官网 | 各组件适用各自的许可 |
| [vortex-of-ai](https://github.com/hikoohq/vortex-of-ai) | 无环 TypeScript 基座、常驻运行时与 Electron 桌面壳 | AGPL-3.0-only / Apache-2.0 / CC-BY-4.0 |
| [as-ai-has-written](https://github.com/hikoohq/as-ai-has-written) | 首席秘书、项目组协作与跨引擎接力 | AGPL-3.0-only |
| [gate-of-ai](https://github.com/hikoohq/gate-of-ai) | 本机模型网关与用量统计 | Apache-2.0 |
| [hand-of-ai](https://github.com/hikoohq/hand-of-ai) | Skill、MCP 与工具组合 | Apache-2.0 |
| [path-of-ai](https://github.com/hikoohq/path-of-ai) | 身份、本机引擎与账号供能 | AGPL-3.0-only |
| [library-of-ai](https://github.com/hikoohq/library-of-ai) | 开放工作区、Git Worktree 与文件管理 | AGPL-3.0-only |
| [echoes-of-ai](https://github.com/hikoohq/echoes-of-ai) | 会话归档、检索、续接与交接 | AGPL-3.0-only |
| [market-of-ai](https://github.com/hikoohq/market-of-ai) | 资源目录、系统插件、Harness 适配器与消息渠道 | 默认 Apache-2.0，单包见各自声明 |

<a id="build-from-source"></a>

## 从源码构建

准备 Git、Node.js 22.12 或更新版本，以及 pnpm 10.31.0。在同一目录下并排克隆八个代码仓。相邻的插件仓可按需构建与验证，插件需要另行安装。

```sh
for repo in vortex-of-ai as-ai-has-written gate-of-ai hand-of-ai path-of-ai \
  library-of-ai echoes-of-ai market-of-ai; do
  git clone "https://github.com/hikoohq/${repo}.git" || break
done
```

完成检出后，构建 Vortex 并启动桌面壳。

```sh
cd vortex-of-ai
pnpm install --frozen-lockfile && pnpm run build && pnpm desktop:dev
```

`pnpm desktop:dev` 启动主窗口并默认显示目录页。`pnpm desktop:dev --open <pluginId>` 打开当前数据目录（默认为 `~/.hikoo`）中已安装且支持独立窗口的插件。各插件的构建与验证步骤见对应仓库的 README。

## 开源协议概览

- **AGPL-3.0-only** 适用于 Vortex 运行时与桌面壳，以及如AI所书、命途、友AI之馆和 AI的回响。
- **Apache-2.0** 适用于 Vortex 的契约、开放格式实现、核心原语与界面组件，以及万径通、AI之手和 Market of AI 的默认许可。
- **CC-BY-4.0** 适用于 Vortex 的开放资源规范正文 `SPEC.md`。
- **GPL-3.0-only** 适用于 Market of AI 的 WhatsApp 渠道插件。

各仓及各包的正式许可文件为准。Vortex 的分层许可见 [LICENSING.md](https://github.com/hikoohq/vortex-of-ai/blob/main/LICENSING.md)。Hikoo 名称与标识不适用上述开源协议。

## 社区与安全

贡献流程见 [CONTRIBUTING.md](./CONTRIBUTING.md)。产品问题可提交到 [Hikoo Issues](https://github.com/hikoohq/hikoo/issues)，市场资源与适配器问题可提交到 [Market of AI Issues](https://github.com/hikoohq/market-of-ai/issues)。安全问题请按 [SECURITY.md](./SECURITY.md) 私下报告。
