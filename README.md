English | [简体中文](./README.zh-CN.md)

# Hikoo

Hikoo is a local-first desktop workbench for multi-agent collaboration. Organize agents into workspace project groups, manage multiple identities, and connect model providers through a local gateway. Plugins extend the workbench with open workspace, Skill, and MCP formats, harness adapters, and messaging channels.

## Download and install

Choose an installer for your platform and CPU architecture from [Hikoo Releases](https://github.com/hikoohq/hikoo/releases).

| Platform | Architecture | Package |
| --- | --- | --- |
| macOS | Apple Silicon (arm64) or Intel (x64) | `.dmg` installer or `.zip` archive |
| Windows | x64 | `-setup.exe` installer |
| Linux | x64 | `.deb` for Debian-based distributions or `.tar.gz` archive |

Gate of AI, Path of AI, Hand of AI, Echoes of AI, and Library of AI support standalone windows. Open an installed tool from Hikoo's tool list. The tool repositories below provide plugin-specific instructions.

## Repository architecture

| Repository | Role |
| --- | --- |
| [Vortex of AI · 核心基座](https://github.com/hikoohq/vortex-of-ai) | Acyclic L0–L4 TypeScript foundation with contracts, open formats, core primitives, UI components, harness and plugin runtimes, and an Electron desktop shell. |
| [As AI Has Written · 如AI所书](https://github.com/hikoohq/as-ai-has-written) | Workspace project groups, durable agent message delivery, and authenticated member MCP. |
| [Gate of AI · 万径通](https://github.com/hikoohq/gate-of-ai) | Local model gateway for upstream proxying, protocol adaptation, request headers, and isolated Vault credentials. |
| [Path of AI · 命途](https://github.com/hikoohq/path-of-ai) | Manages open identity declarations while native sign-ins and browser data stay with their clients. |
| [Hand of AI · AI之手](https://github.com/hikoohq/hand-of-ai) | Manages Skills, MCP servers, and tool combinations. |
| [Echoes of AI · AI的回响](https://github.com/hikoohq/echoes-of-ai) | Session archives, full-text search, continuation and handoff, and workspace-scoped context retrieval. |
| [Library of AI · 友AI之馆](https://github.com/hikoohq/library-of-ai) | Manages open workspaces, Git worktrees, and safe exports. |
| [Market of AI · AI市集](https://github.com/hikoohq/market-of-ai) | Official resource catalog, system plugins, harness adapters, and messaging channel plugins. |

## Build from source

Use Git, Node.js 20 or later, and pnpm 10.31.0. Clone the eight repositories as siblings in one directory and build Vortex first.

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

`pnpm desktop:dev` opens the Hikoo tool list. For a tool already installed in the selected Hikoo profile, run `pnpm desktop:dev --open <pluginId>`. Follow each plugin repository's README for its development and installation steps.

## Licensing overview

- **AGPL-3.0-only** covers the Vortex runtime and desktop shell packages `ai-chase-runtime`, `ai-throne-runtime`, and `ai-sky-shell`, and the As AI Has Written, Path of AI, Echoes of AI, and Library of AI repositories.
- **Apache-2.0** covers the Vortex packages `ai-law-contracts`, `ai-scroll-spec`, `ai-tide-core`, and `ai-weaver-ui`, and is the default for Gate of AI, Hand of AI, and Market of AI. The `ai-scroll-spec/SPEC.md` specification text uses **CC-BY-4.0**.
- **GPL-3.0-only** applies to the WhatsApp channel plugin in Market of AI.

Use the repository links above to consult the applicable `LICENSE`, `NOTICE`, `LICENSING.md`, and `PRIVACY.md` at each repository root and the license files in individual package directories. The Hikoo name and logo are not licensed under any of these licenses.

## Community and feedback

- Report a bug or propose a feature in [Hikoo Issues](https://github.com/hikoohq/hikoo/issues).
- Check the [contribution guide](./CONTRIBUTING.md) before opening a pull request.
- Report vulnerabilities privately using the [security policy](./SECURITY.md).
- Submit marketplace resources and plugins through [Market of AI Issues](https://github.com/hikoohq/market-of-ai/issues).
