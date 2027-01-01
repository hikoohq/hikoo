简体中文 | [English](./README_EN.md)

<p align="center">
  <img src="./site/assets/favicon.svg" alt="Hikoo" width="64" height="64">
</p>

# Hikoo

**多个 AI，在一个软件里分工干活。**

Hikoo 是开源的多 Agent 桌面工作台。你说要做什么，负责人把它拆成任务，Claude、GPT、Gemini、DeepSeek 各管一摊：有的写代码，有的审查，有问题当场改。数据默认存在你自己的电脑上。

[![Releases](https://img.shields.io/badge/Desktop-Releases-blue)](https://github.com/hikoohq/hikoo/releases/latest)
[![Website](https://img.shields.io/badge/Hikoo-Website-555)](https://hikoohq.com)
[![License](https://img.shields.io/badge/License-AGPL--3.0%20%2F%20Apache--2.0-green)](#开源协议概览)

<!-- 视频 1 的位置（20 秒）：成片后把下面的图换成视频封面，并链接到视频。 -->
<p align="center">
  <img src="./site/assets/showcase/home-hero-zh.webp" alt="Hikoo 的项目组群聊：几个 AI 分工做完一个月度账单页，右边直接打开成果" width="920">
  <br>
  <sub>真实界面，演示数据</sub>
</p>

## 能做什么

- **一支 AI 团队。** 建一个项目组，定好谁负责、谁开发、谁审查。你在群里说一句要做什么，负责人拆成任务派下去；开发的交活，审查的挑问题，挑出来当场改。进度都在群聊里，随时可以插话。
- **各家模型混着用。** Claude、GPT、Gemini、DeepSeek 可以待在同一个项目组里，每个岗位用哪家的模型由你定。
- **一个软件全包。** 分工协作、模型配置、账号、Skill 和 MCP、用量统计都在里面，不用为每件事再装一个工具。
- **干到一半不断。** 给岗位排好替补，前一个额度用完，下一个接着干，群里会写明换了谁。是自动换还是先问你，由你设。API 账号被限流，自动换下一个。对话太长，自动开一个新会话，把进度带过去。
- **离开电脑也能管。** 把秘书接到微信或飞书，在外面发条消息就能问进度、交代事情。电脑要开着，Hikoo 要在运行；需要你批准的操作，回到 Hikoo 里确认。

### 还有这些

- **私人秘书。** 有自己的性格和记忆，能按时去各个项目组看一圈，没有异常就不花额度。
- **换个 AI 接着聊。** 同一段对话里换一个 AI，前面聊过的自动带过去。
- **同时改代码不打架。** 每个 AI 可以有自己的一份代码副本。在 macOS 和 Linux 上，还能限制它只写工作区。
- **历史对话一起搜。** 在不同 AI 工具里聊过的，都能在一处搜到，接着往下聊。
- **工具装一次。** Skill 和 MCP 装好一份，各个 AI 都能用。
- **用量一本账。** 各个 AI 用了多少都在一处看，能查到额度的还会显示剩多少。
- **终端分屏。** 一屏最多开 8 个 AI 终端（macOS、Linux）。Windows 上用系统自带的终端打开。
- **模板拿来就用。** 项目组、秘书和 Skill 都有现成的模板。
- **插件扩展。** 功能都是插件，聊天渠道和 AI 适配器可以自己写。插件接口还在试验阶段，以后可能会变。

### 你的数据和账号

- **开源，不用注册。** 代码全部公开，不用注册 Hikoo 账号就能用。软件里没有行为统计，检查更新和匿名安装计数都能关。
- **资料随时能搬走。** 身份、工作区、Skill 和 MCP 默认放在 `~/.hikoo`，格式公开，可以直接查看、备份和迁移。模型密钥加密存在本机。
- **账号各用各的。** 从 Claude Code 这类外部 AI 给 Hikoo 派活时，它照常用自己的登录，发过来的只有任务内容，没有账号和密钥。

## 能接哪些 AI 和聊天软件

- **38 种 AI 工具。** Claude Code、Codex、Gemini CLI、OpenCode、Cursor、Kimi、Qwen Code、Antigravity、Windsurf、Zed、Kiro、Aider 等，适配器由 [Market of AI](https://github.com/hikoohq/market-of-ai) 维护。
- **48 个模型服务。** 都有现成配置，填上密钥就能用。用 Ollama、LM Studio、vLLM 在自己电脑上跑的模型也能接。
- **微信和飞书（Lark）。** 随应用提供。钉钉、企业微信、Telegram、Discord、Slack、LINE 和 WhatsApp 的插件有源码，还没有放进安装包。

## 下载与安装

Hikoo 不自带模型。电脑上要先装好至少一个它能接的 AI 工具，比如 Claude Code 或 Codex。第一次打开时 Hikoo 会自动查找，你确认后就能用。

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

```mermaid
flowchart LR
    Core["桌面壳与核心基座 (vortex-of-ai)"] <--> Apps["6 个官方应用插件"]
    Apps <--> Market["市场、38 个 Harness 适配器与消息渠道 (market-of-ai)"]
    Core <--> Data["~/.hikoo 开放本机数据"]
    Apps <--> Data
    Market <--> Data
```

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
