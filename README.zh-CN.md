[English](./README.md) | 简体中文

# Hikoo

Hikoo 是一款本地优先的多 Agent 协作桌面工作台。你可以在工作区内组织项目组、管理多种身份，并通过本机网关连接模型服务。插件生态支持开放工作区、Skill 和 MCP 格式，可接入不同的 Harness 及消息渠道。

## 下载安装

请前往 [Hikoo Releases](https://github.com/hikoohq/hikoo/releases) 下载适合操作系统和 CPU 架构的安装包。

| 平台 | 架构 | 安装包 |
| --- | --- | --- |
| macOS | Apple Silicon（arm64）或 Intel（x64） | `.dmg` 安装包或 `.zip` 压缩包 |
| Windows | x64 | `-setup.exe` 安装程序 |
| Linux | x64 | 面向 Debian 系发行版的 `.deb` 或 `.tar.gz` 压缩包 |

万径通、命途、AI之手、AI的回响和友AI之馆支持独立窗口。安装后可从 Hikoo 工具列表打开。各工具的使用说明见下方对应仓库。

## 仓库架构

| 仓库 | 职责 |
| --- | --- |
| [核心基座 · Vortex of AI](https://github.com/hikoohq/vortex-of-ai) | L0–L4 无环 TypeScript 基座，提供契约、开放格式、底层原语、UI 组件、Harness 与插件运行时，以及 Electron 桌面壳。 |
| [如AI所书 · As AI Has Written](https://github.com/hikoohq/as-ai-has-written) | 工作区项目组、可靠的 Agent 消息投递，以及认证成员 MCP。 |
| [万径通 · Gate of AI](https://github.com/hikoohq/gate-of-ai) | 本机模型网关，提供上游代理、协议适配、请求头补齐和 Vault 凭据隔离。 |
| [命途 · Path of AI](https://github.com/hikoohq/path-of-ai) | 管理开放身份声明，原生登录和浏览器数据由各自客户端保管。 |
| [AI之手 · Hand of AI](https://github.com/hikoohq/hand-of-ai) | 管理 Skill、MCP 服务器和工具组合。 |
| [AI的回响 · Echoes of AI](https://github.com/hikoohq/echoes-of-ai) | 会话归档、全文检索、续接交接和工作区范围内的上下文读取。 |
| [友AI之馆 · Library of AI](https://github.com/hikoohq/library-of-ai) | 管理开放工作区、Git worktree 和安全导出。 |
| [AI市集 · Market of AI](https://github.com/hikoohq/market-of-ai) | 官方资源目录、系统插件、Harness 适配器和消息渠道插件。 |

## 从源码构建

需要 Git、Node.js 20 或更高版本，以及 pnpm 10.31.0。将八个仓库克隆到同一目录下并排放置，先构建 Vortex。

```sh
for repo in vortex-of-ai as-ai-has-written gate-of-ai path-of-ai hand-of-ai \
  echoes-of-ai library-of-ai market-of-ai; do
  git clone "https://github.com/hikoohq/${repo}.git" || break
done
cd vortex-of-ai
pnpm install --frozen-lockfile
pnpm run build
pnpm desktop:dev
```

`pnpm desktop:dev` 打开 Hikoo 工具列表。要打开当前配置中已安装的工具，可运行 `pnpm desktop:dev --open <pluginId>`。插件的开发和安装步骤请参阅各仓库 README。

## 开源协议概览

- **AGPL-3.0-only** 适用于 Vortex 的运行时和桌面壳包 `ai-chase-runtime`、`ai-throne-runtime`、`ai-sky-shell`，以及如AI所书、命途、AI的回响和友AI之馆。
- **Apache-2.0** 适用于 Vortex 的 `ai-law-contracts`、`ai-scroll-spec`、`ai-tide-core`、`ai-weaver-ui`，也是万径通、AI之手和 AI市集的默认协议。规范文本 `ai-scroll-spec/SPEC.md` 使用 **CC-BY-4.0**。
- **GPL-3.0-only** 适用于 AI市集中的 WhatsApp 渠道插件。

请从上方链接进入各仓库，以根目录中适用的正式 `LICENSE`、`NOTICE`、`LICENSING.md`、`PRIVACY.md` 及各子包目录中的许可文件为准。Hikoo 名称与标识不适用上述开源协议授权。

## 社区与反馈

- 缺陷反馈和功能建议请提交至 [Hikoo Issues](https://github.com/hikoohq/hikoo/issues)。
- 提交 PR 前请查看[贡献指南](./CONTRIBUTING.md)。
- 安全漏洞请按[安全政策](./SECURITY.md)私下披露。
- 市场资源和插件投稿请前往 [AI市集 Issues](https://github.com/hikoohq/market-of-ai/issues)。
