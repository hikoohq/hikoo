[简体中文](./README.md) | English

<p align="center">
  <img src="./site/assets/favicon.svg" alt="Hikoo" width="64" height="64">
</p>

# Hikoo

**A team of AIs, working together in one app.**

Hikoo is an open-source desktop workbench for running several AI agents on the same job. Say what you need. A lead splits it into tasks, and Claude, GPT, Gemini and DeepSeek each take a seat: some write code, some review it, and problems get fixed on the spot. Your data is stored on your own computer by default.

[![Releases](https://img.shields.io/badge/Desktop-Releases-blue)](https://github.com/hikoohq/hikoo/releases/latest)
[![Website](https://img.shields.io/badge/Hikoo-Website-555)](https://hikoohq.com)
[![License](https://img.shields.io/badge/License-AGPL--3.0%20%2F%20Apache--2.0-green)](#licensing-overview)

<!-- Place for film 1 (20 s): swap the picture below for the film's cover and link it to the film. -->
<p align="center">
  <img src="./site/assets/showcase/home-hero-en.webp" alt="A Hikoo project group: several AIs finish a monthly bill page together, with the result open on the right" width="920">
  <br>
  <sub>Real interface, demo data</sub>
</p>

## What it does

- **A team of AIs.** Set up a project group and decide who leads, who builds and who reviews. Say what you want in the chat and the lead hands out the tasks. Builders deliver, reviewers point out problems, and they get fixed right there. You can follow along in the chat and step in at any time.
- **Mix models from different companies.** Claude, GPT, Gemini and DeepSeek can sit in the same project group. You choose which model fills each seat.
- **One app for all of it.** Teamwork, model setup, accounts, Skills and MCP, and usage are all built in, so you don't need a separate tool for each.
- **Work that doesn't stop halfway.** Line up stand-ins for a seat. When one runs out of quota, the next carries on and the chat says who stepped in. You choose whether it switches on its own or asks you first. When an API account hits its rate limit, Hikoo moves to the next one. When a conversation gets too long, it starts a new session and carries the progress over.
- **Check in when you're away.** Connect your secretary to WeChat or Lark, then message it from anywhere to ask how things are going or hand over something new. Your computer has to be on with Hikoo running, and anything that needs your approval is confirmed in Hikoo.

### Also included

- **A personal secretary.** It has its own personality and memory, and can look in on your project groups on a schedule. If nothing is wrong, the check uses no quota.
- **Switch AIs mid-conversation.** Bring in a different AI in the same thread, and it picks up what was said before.
- **No clashes over code.** Each AI can work in its own copy of the code. On macOS and Linux you can also limit it to writing inside the workspace.
- **Search every past chat.** Find conversations from different AI tools in one place and carry on from there.
- **Install tools once.** One set of Skills and MCP servers, shared by every AI.
- **One usage ledger.** See what each AI has used in one place, plus what is left where the quota can be read.
- **Split terminals.** Up to 8 AI terminals on one screen (macOS and Linux). On Windows they open in the system terminal.
- **Ready-made templates.** For project groups, secretaries and Skills.
- **Plugins.** Every feature is a plugin, and you can write your own chat channels and AI adapters. The plugin interface is experimental and may change.

### Your data and accounts

- **Open source, no sign-up.** All the code is public and you don't need a Hikoo account to use it. There is no analytics or tracking, and you can turn off the update check and the anonymous install count.
- **Files you can take with you.** Identities, workspaces, Skills and MCP resources live in `~/.hikoo` by default, in open formats you can read, back up and move. Model keys are encrypted and kept on your computer.
- **Accounts stay separate.** When an outside AI such as Claude Code hands work to Hikoo, it keeps its own login. What it sends over is the task, not its account or keys.

## What it connects to

- **38 AI tools.** Claude Code, Codex, Gemini CLI, OpenCode, Cursor, Kimi, Qwen Code, Antigravity, Windsurf, Zed, Kiro, Aider and more. The adapters are maintained in [Market of AI](https://github.com/hikoohq/market-of-ai).
- **48 model providers.** Each comes with a ready-made setup: add your key and go. Models you run yourself with Ollama, LM Studio or vLLM work too.
- **WeChat and Lark.** Both come with the app. Plugins for DingTalk, WeCom, Telegram, Discord, Slack, LINE and WhatsApp exist as source code but are not in the installer yet.

## Download & Install

Hikoo does not include a model. Install at least one AI tool it can connect to first, such as Claude Code or Codex. Hikoo looks for them the first time it opens, and you confirm the ones to use.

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

```mermaid
flowchart LR
    Core["Desktop shell and core foundation (vortex-of-ai)"] <--> Apps["6 official application plugins"]
    Apps <--> Market["Market, 38 Harness adapters, and messaging channels (market-of-ai)"]
    Core <--> Data["~/.hikoo open local data"]
    Apps <--> Data
    Market <--> Data
```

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
