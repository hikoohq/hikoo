---
slug: 24
hidden: true
date: 2027-01-28
kind: article
category: engineering
reading_min: 5
title_zh: "把你的神仙编组分享给所有人：AI 市集的“不可变发行链”与社区一键投稿"
title_en: "Sharing Your Best Squad Blueprints Safely: AI Marketplace's Immutable Release Chain and One-Click Community Publishing"
summary_zh: "在《如 AI 所书》里调教出一套顺手的项目组模板、秘书人设或 Skill，想分享给团队和社区，又怕手滑带出本地 API Key、或者担心别人装完后上游被偷偷篡改？本文直击 AI 市集的端内自动脱敏投稿、Owner + 独立 Admin 双审安检，以及基于 GitHub Immutable Releases 与字节级 SHA-256 回读核验的不可变发行链。"
summary_en: "Built a great project-group template, secretary persona, or Skill in As AI Has Written and want to share it—without leaking local API keys or leaving installers exposed to upstream tampering? Here is how the AI Marketplace combines one-click sanitized in-app publishing, Owner + independent Admin dual approval, and an immutable release chain verified byte-for-byte via GitHub Immutable Releases and SHA-256 readback."
---

在《如 AI 所书》里折腾了一阵子，你很可能会迎来一个特别有成就感的瞬间：你终于按自家业务脾气，磨出了一套既省钱又稳的研发项目组模板、一位嘴甜干活稳的秘书人设，或者一个百试百灵的团队规范 Skill。

这时候顺理成章想分享给同事或发到社区，可手指刚悬在“分享”上，两件最膈应的事往往同时冒出来：

- **作为投稿人，怕手滑“社死”**：万一导出的时候，把我本地目录里随手留的 `.env`、私密笔记 `.hikoo-skill.json`，或者模板里绑着的本机引擎名和私有 `userTags` 一块传上公开 GitHub 了怎么办？
- **作为安装人，怕上游投毒、更怕更新毁配置**：今天装了个口碑很好的 Skill，明天维护者账号改名被抢注、或者发行包在下载链路里被人偷偷调包怎么办？还有，等原作者发新版我点“更新”，会不会把我本地辛辛苦苦绑好的引擎和私有侧车笔记一把全抹平？

做开源配置市场 [AI 市集（market-of-ai）](https://github.com/hikoohq/market-of-ai) 时，我们 6 个人在这两件安全感大事上一点没含糊：前端把投稿体验做得尽量一键顺手，后台把安检和发行链锁得一点不留后门。

## 端内一键投稿：自动脱敏剥离，拉更新不毁本地配置 {#in-app-publishing-and-sanitization}

在《如 AI 所书》内置的市场面板里，已经支持 **全品类端内一键投稿与版本修订**（Skill、MCP、身份、项目组模板、秘书模板、供应商预设），还配了受限纯文本模式的 **AI 辅助提炼发布用途**（无工具权限，绝不乱读外部文件），帮不爱写文案的开发者把简介理清爽。

脱敏和防覆写全是硬编码兜底：

- **导出自动剥干净**：项目组模板导出自动剔除 `members[].harness`、`workspaceId`、`secretaryId` 及私有 `userTags`；Skill 导出由 `skillMarketExclusions` 硬过滤 **`.hikoo-*`、`.env*`、`.git`、`.DS_Store`**；MCP 导出剥离宿主来源，敏感键统一转 `$secret` 占位，绝不碰本地加密 Vault 明文。
- **升级带乐观锁且无损留本地家当**：拉取上游更新先校验 64 位摘要乐观修订锁（`expectedRevision`），防并发误覆盖；应用更新时，你本地早已配好的成员引擎绑定、权限偏好、个人标签以及 Skill 目录里的嵌套 `.hikoo-*` 私有侧车文件全部**无损保留**。

## 进仓前的铁面安检：数字作者锁、双审与静态扫雷 {#pr-supply-chain-gates}

投稿进入 `hikoohq/market-of-ai` 仓库后，零依赖脚本 `scripts/validate.mjs` 会拉起四道铁闸：

1. **绑定不可篡改的 GitHub 数字 `owner_github_id`**：用户名可改可抢注，数字 ID 终身唯一。资源所有权强绑定数字 ID，更新 PR 严禁替换原维护者身份。
2. **强制 Owner + 独立 Admin 双审**：修改既有资源必须同时具备原创建者本人提交/批准（或有效 `author-attestation` 签名证明）加独立管理员 Approve，缺一不可。
3. **禁止“既改规则又投稿”**：同一 PR 严禁同时修改 `.github/`、`scripts/`、`plugins/`、`release-receipts.json` 和任何投稿内容，也禁止手工改自动生成的根索引文件。
4. **静态扫雷**：拦截 `.env`（仅放行 `.example`/`.sample`/`.template`）、`.pem`/`.key`/`id_rsa`/`.npmrc` 等凭证，拦截未声明的 `.exe`/`.dmg`/`.zip`/`.wasm` 等二进制归档，用正则扫遍 `sk-`、`ghp_`、`AKIA`、`PRIVATE KEY` 与硬编码密码，并递归追踪软链（最多 40 跳）严拦任何越出包目录边界的符号链接。

## GitHub Immutable Releases 不可变发行链与字节级回读核验 {#immutable-releases-and-readback}

过审合并后，`scripts/market-release.mjs` 与 `release-assets.mjs` 会接手完成最后一道死锁：

- **确定性 ZIP + 不可变 Release 封存**：多文件 Skill 按路径排序、固定时间戳 `1980-01-01 00:00:00`、精确保留 Git 权限位打成确定性 ZIP（零间隙零尾随字节）；脚本先验证仓库已开启 **GitHub Immutable Releases**，将 ZIP 锚定已审 `commit_sha` 封存为不可变 Release，回读校验 `release.immutable === true` 与资产 `sha256` 后，写入 **`release-receipts.json`** 和 **`release-assets.json`**（锁定 `content_sha256`）。封存后连管理员也无法在同一标签下偷换资产。
- **线上同步后字节级 SHA-256 回读核验**：这是脚本里最带点“偏执狂”气质的一步——通过 HMAC-SHA256 签名 Webhook 通知线上市场同步后，流水线压根不轻信服务端回的那一句 `HTTP 200`，而是立刻调用 `verifyPublicReadback` 去拉 `/api/market/taxonomy` 核对 `catalog_revision` 与 `head_sha`，再亲自向 `/api/market/download` 下载样本文件与 `skill_zip`，**逐字节比对文件大小与 SHA-256 摘要**，确认最终落到用户本机里的每一个字节，和 Git 里过审封存的那份快照分毫不差，才算真正放行亮绿灯。

## 一句坦诚的安全边界 {#honest-security-boundary}

不可变发行链保证的是“绝不被中途调包、不带出明文密钥”；但如果某个社区 Skill 或 MCP 本身就需要 `shell` / `network` / `filesystem` 权限（`manifest.json` 会强制明码声明），安装前仍建议扫一眼权限声明和 `readme.md`。放心把你调教顺手的编组和工具一键分享到 [AI 市集](https://hikoohq.com/market) 吧，剩下的脱敏、双审与不可变锁链，全交给后台守门！

<!-- lang:en -->

After spending a few weeks inside **As AI Has Written**, you usually hit a really satisfying milestone: you've dialed in a budget-friendly, rock-solid project-group template tailored to your stack, a secretary persona that hits the exact right tone, or a team-standard Skill that just works every time.

Naturally, you want to share it with teammates or publish it to the community—until your finger hovers over "Share" and two deeply uncomfortable worries pop up at once:

- **As a publisher, fear of an accidental leak**: What if exporting accidentally drags along that `.env` sitting in my folder, my private `.hikoo-skill.json` sidecar notes, or my local engine bindings and private `userTags` straight onto public GitHub?
- **As an installer, fear of supply-chain tampering—and destructive updates**: What if I install a well-loved Skill today, and tomorrow the maintainer renames their handle, someone squats it, or the download archive gets silently swapped in transit? And when the author ships an update, will clicking "Update" wipe out all the local engine bindings and private sidecar notes I carefully customized?

When our six-person team built the open-source configuration hub [AI Marketplace (`market-of-ai`)](https://github.com/hikoohq/market-of-ai), we refused to cut corners on either front: publishing in the app feels effortless, while the backend inspection and release chain leave zero backdoors.

## One-Click In-App Publishing: Automatic Sanitization and Non-Destructive Updates {#in-app-publishing-and-sanitization}

Right inside the built-in Marketplace panel of **As AI Has Written**, you can **publish and revise every item category in one click** (Skills, MCP servers, identities, project-group templates, secretary templates, and provider presets). For builders who hate writing changelogs, there's even a **restricted plain-text AI summary helper** (zero tool access—it can never poke at local files) to polish your submission description.

Sanitization and update safety are hardcoded, never left to memory:

- **Clean stripping on export**: Project-group exports automatically strip `members[].harness`, `workspaceId`, `secretaryId`, and private `userTags`. Skill exports run through `skillMarketExclusions` to hard-filter **`.hikoo-*`, `.env*`, `.git`, and `.DS_Store`**. MCP exports strip host provenance and convert sensitive keys into `$secret` placeholders—never touching plaintext inside your encrypted local Vault.
- **Optimistic revision locks + lossless local preservation**: Pulling upstream updates first checks a 64-char digest optimistic lock (`expectedRevision`) to prevent concurrent overwrites. When an update applies, your local member engine bindings, permission preferences, personal tags, and nested `.hikoo-*` sidecar files inside Skill directories stay **100% intact**.

## Strict Pre-Merge Security Gates: Numeric Author Locks, Dual Approval, and Static Sweeps {#pr-supply-chain-gates}

The moment a submission opens a PR against `hikoohq/market-of-ai`, our zero-dependency script `scripts/validate.mjs` drops four iron gates:

1. **Immutable numeric GitHub `owner_github_id` ownership**: Usernames can be renamed and squatted; numeric IDs are permanent. Every resource is bound to a numeric ID, and update PRs are forbidden from swapping the original owner.
2. **Mandatory Owner + independent Admin dual approval**: Updating an existing item requires *both* the original creator's submission/approval (or a valid `author-attestation` signature) *and* an independent Admin approval—neither alone can merge.
3. **No mixing rule edits with catalog submissions**: A single PR is forbidden from touching `.github/`, `scripts/`, `plugins/`, or `release-receipts.json` alongside catalog content, and manual edits to auto-generated root index files are rejected outright.
4. **Static minefield sweep**: Blocks `.env` files (allowing only `.example`, `.sample`, and `.template`), blocks `.pem`, `.key`, `id_rsa`, and `.npmrc` credentials, rejects undeclared binaries like `.exe`, `.dmg`, `.zip`, and `.wasm`, scans regex patterns for `sk-`, `ghp_`, `AKIA`, `PRIVATE KEY`, and hardcoded secrets, and recursively follows symlinks (up to 40 hops) to block any link escaping the package boundary.

## GitHub Immutable Releases and Byte-Level SHA-256 Readback Verification {#immutable-releases-and-readback}

Once approved and merged, `scripts/market-release.mjs` and `release-assets.mjs` bolt down the final chain:

- **Deterministic ZIPs sealed in Immutable Releases**: Multi-file Skills are packed with sorted paths, fixed timestamp `1980-01-01 00:00:00`, and preserved Git file modes into deterministic ZIPs (zero padding gaps, zero trailing bytes). Before publishing, the script verifies that **GitHub Immutable Releases** is enabled on the repo, pins the archive to the reviewed `commit_sha`, reads back `release.immutable === true` and asset `sha256`, and records the locks into **`release-receipts.json`** and **`release-assets.json`** (`content_sha256`). Once sealed, not even a repository admin can quietly swap an asset under that tag.
- **Byte-for-byte live readback verification after sync**: Easily our most delightfully paranoid step—after notifying the live marketplace via an HMAC-SHA256 signed webhook, the pipeline refuses to blindly trust an `HTTP 200`. It immediately calls `verifyPublicReadback` to query `/api/market/taxonomy`, verify `catalog_revision` and `head_sha`, and actually download sample artifacts and `skill_zip` packages from `/api/market/download`, **comparing exact byte length and SHA-256 digests**. Only when every single byte served to users matches the sealed Git release snapshot bit-for-bit does the pipeline turn green.

## One Candid Security Boundary {#honest-security-boundary}

An immutable release chain guarantees that nobody tampered with a package in transit and no plaintext secrets leaked during export. However, if a community Skill or MCP server legitimately requests `shell`, `network`, or `filesystem` access (always declared explicitly in `manifest.json`), you should still glance over its permission declarations and `readme.md` before installing. Go ahead and share the squads and tools you're proud of to the [AI Marketplace](https://hikoohq.com/market)—let the backend handle sanitization, dual review, and cryptographic locking for you.
