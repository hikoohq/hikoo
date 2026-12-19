[简体中文](./README.md) | English

<p align="center">
  <img src="./site/assets/favicon.svg" alt="Hikoo" width="64" height="64">
</p>

# Hikoo

Hikoo is a local-first desktop workbench for coordinating agents, managing AI identities, and connecting models through a local gateway.

[![Releases](https://img.shields.io/badge/Desktop-Releases-blue)](https://github.com/hikoohq/hikoo/releases/latest)
[![Website](https://img.shields.io/badge/Hikoo-Website-555)](https://hikoohq.com)
[![License](https://img.shields.io/badge/License-AGPL--3.0%20%2F%20Apache--2.0-green)](#licensing-overview)

## Why Hikoo

- **Local-first with open formats.** Identities, workspaces, Skills, and MCP resources live in `~/.hikoo` by default. Open formats let you read, back up, and move these files.
- **Chief secretary and multi-agent project groups.** The chief secretary coordinates work and approvals. Project groups provide persistent chat, authenticated member MCP, numbered documents, and progress tracking.
- **Multiple identities and cross-engine handoffs.** The default identity uses native login. Depending on engine capabilities, custom identities can use Hikoo-managed official accounts with an ordered account pool or bind a compatible model gateway. A handoff passes task context to the next engine.
- **Local model gateway.** Model groups support layered routing, protocol bridging, health probes, and failover. The local Vault isolates upstream credentials.
- **Unified usage ledger.** View usage from the gateway and connected native-engine accounts, along with available quota status and budget metrics.
- **Replaceable official plugins.** Application plugins supply the main workbench and specialized tools. Five of those tools also run as standalone desktop apps.

## Ecosystem

- **38 official Harness adapters.** The adapters cover engines such as Claude Code, Codex, Gemini CLI, OpenCode, Cursor, Kimi, Qwen Code, Antigravity, Windsurf, Zed, Kiro, and Aider. They are maintained in [Market of AI](https://github.com/hikoohq/market-of-ai).
- **9 external messaging channels.** Telegram, Discord, Slack, Lark, DingTalk, WeCom, WhatsApp, LINE, and WeChat. Connect a channel to route direct messages to its assigned secretary session. (WhatsApp is an unofficial integration.)

```mermaid
flowchart LR
    Core["Desktop shell and core foundation (vortex-of-ai)"] <--> Apps["6 official application plugins"]
    Apps <--> Market["Market, 38 Harness adapters, and 9 messaging channels (market-of-ai)"]
    Core <--> Data["~/.hikoo open local data"]
    Apps <--> Data
    Market <--> Data
```

## Download & Install

This repository's [GitHub Releases](https://github.com/hikoohq/hikoo/releases/latest) provide the `Hikoo-` main app installers. Each standalone app publishes installers in its own source repository's Releases, linked below. You can also choose the app, operating system, and architecture on the [Hikoo download page](https://hikoohq.com/download).

| Platform | Architecture | Package |
| --- | --- | --- |
| macOS | Apple Silicon (`arm64`), Intel (`x64`) | `.dmg` installer or `.zip` archive |
| Windows | `x64` | `-setup.exe` installer |
| Linux | `x64` | `.deb` for Debian-based distributions or `.tar.gz` archive |

| Desktop app | Role |
| --- | --- |
| Hikoo | Main workbench integrating As AI Has Written and all five tools below |
| [Gate of AI](https://github.com/hikoohq/gate-of-ai/releases/latest) | Standalone local model gateway |
| [Hand of AI](https://github.com/hikoohq/hand-of-ai/releases/latest) | Standalone Skill and MCP manager |
| [Path of AI](https://github.com/hikoohq/path-of-ai/releases/latest) | Standalone identity and engine workbench |
| [Library of AI](https://github.com/hikoohq/library-of-ai/releases/latest) | Standalone workspace and Git worktree manager |
| [Echoes of AI](https://github.com/hikoohq/echoes-of-ai/releases/latest) | Standalone session archive and handoff tool |

## Repository Architecture

| Repository | Role | License |
| --- | --- | --- |
| [hikoo](https://github.com/hikoohq/hikoo) | Main app and website | Licenses apply per component |
| [vortex-of-ai](https://github.com/hikoohq/vortex-of-ai) | Acyclic TypeScript foundation, resident runtime, and Electron desktop shell | AGPL-3.0-only / Apache-2.0 / CC-BY-4.0 |
| [as-ai-has-written](https://github.com/hikoohq/as-ai-has-written) | Chief secretary, project group collaboration, and cross-engine handoffs | AGPL-3.0-only |
| [gate-of-ai](https://github.com/hikoohq/gate-of-ai) | Local model gateway and usage tracking | Apache-2.0 |
| [hand-of-ai](https://github.com/hikoohq/hand-of-ai) | Skills, MCP, and tool combinations | Apache-2.0 |
| [path-of-ai](https://github.com/hikoohq/path-of-ai) | Identities, local engines, and account configuration | AGPL-3.0-only |
| [library-of-ai](https://github.com/hikoohq/library-of-ai) | Open workspaces, Git worktrees, and file management | AGPL-3.0-only |
| [echoes-of-ai](https://github.com/hikoohq/echoes-of-ai) | Session archives, search, continuation, and handoffs | AGPL-3.0-only |
| [market-of-ai](https://github.com/hikoohq/market-of-ai) | Resource catalog, system plugins, Harness adapters, and messaging channels | Apache-2.0 by default, with licenses declared per package |

## Build from Source

Use Git, Node.js 22.12 or later, and pnpm 10.31.0. Clone the eight code repositories side by side in one directory. Build and verify the sibling plugin repositories as needed. Plugin installation is a separate step.

```sh
for repo in vortex-of-ai as-ai-has-written gate-of-ai hand-of-ai path-of-ai \
  library-of-ai echoes-of-ai market-of-ai; do
  git clone "https://github.com/hikoohq/${repo}.git" || break
done
```

Once all repositories are checked out, build Vortex and start the desktop shell.

```sh
cd vortex-of-ai
pnpm install --frozen-lockfile && pnpm run build && pnpm desktop:dev
```

`pnpm desktop:dev` starts the main window on the catalog page by default. Use `pnpm desktop:dev --open <pluginId>` to open a plugin that supports a standalone window and is installed in the active data directory (`~/.hikoo` by default). Each plugin repository's README gives its build and verification steps.

## Licensing Overview

- **AGPL-3.0-only** covers the Vortex runtimes and desktop shell, plus As AI Has Written, Path of AI, Library of AI, and Echoes of AI.
- **Apache-2.0** covers the Vortex contracts, open-format implementation, core primitives, and UI components, plus Gate of AI, Hand of AI, and Market of AI by default.
- **CC-BY-4.0** covers the text of the Vortex open resource specification, `SPEC.md`.
- **GPL-3.0-only** covers the WhatsApp channel plugin in Market of AI.

The license files in each repository and package govern use. See [LICENSING.md](https://github.com/hikoohq/vortex-of-ai/blob/main/LICENSING.md) for the Vortex split. The Hikoo name and logo are not licensed under any of these licenses.

## Community & Security

See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidance. Report product issues in [Hikoo Issues](https://github.com/hikoohq/hikoo/issues), and catalog or adapter issues in [Market of AI Issues](https://github.com/hikoohq/market-of-ai/issues). Follow [SECURITY.md](./SECURITY.md) for private security reports.
