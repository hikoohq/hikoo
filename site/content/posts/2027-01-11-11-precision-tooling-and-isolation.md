---
slug: 11
hidden: true
date: 2027-01-11
kind: article
category: social
reading_min: 7
title_zh: 如何给不同岗位的 AI 精准递刀子，还不把电脑上的旧配置搞脏？
title_en: How to Hand Each AI Seat the Exact Tools It Needs Without Trashing Your Local CLI Config
summary_zh: 在《如 AI 所书》多 AI 项目组里，给每个岗位塞满全套 Skill 与 MCP 只会把上下文撑爆、把模型搞笨。本文拆解「AI 之手」与跨引擎资产隔离机制：三层工具叠加与发车前冲突预检、递归反向影响追踪图谱、跨引擎只读软链与 Vault 密钥剥离、一键纯净隔离模式，以及团队缺工具时秘书自动检索、预检、报批并增配的完整流程。
summary_en: "In a multi-AI squad inside As AI Has Written, strapping every Skill and MCP onto every seat only bloats context windows and dumbs models down. Here is how Hand of AI and cross-engine asset isolation solve it: three-layer tool stacking with pre-launch conflict checks, recursive reverse-impact tracking, read-only symlinks with local Vault secret stripping, one-click Clean Isolation mode, and self-serve tool discovery with strict preview-before-install approvals."
---

用多 AI 写代码，最容易踩的坑不是“模型不够聪明”，而是**给所有人都塞了同一把瑞士军刀**。

在我们的[《如 AI 所书》](/as-ai-has-written/)项目组里，分工很明确：黑盒样式审查 `氦猫猫`（Gemini Helium）需要浏览器 MCP 看真机渲染；纯后端 `大龙女`（GPT-6.2 Sol）要跑联调与排障 Skill；全局架构师 `大圣女`（Claude Opus 5.6）只需要安安静静读文档、看代码。

早期我们图省事，把一堆 MCP 和十几个 Skill 全挂进了全局配置，很快连撞三堵墙：还没开口聊需求，工具 Schema 就吃掉一大截上下文把模型搞变笨；给某个 CLI 试新插件顺手改坏了本机原有的配置；在几个终端间抄 JSON 时，还差点把 `GITHUB_TOKEN` 等明文密钥写进普通文件。

被折腾够了，我们把工具治理拧成了嵌在《如 AI 所书》右栏书签里的 **[「AI 之手（Hand of AI）」](/hand-of-ai/)**，再配合底座的跨引擎隔离，目标就两句：**按岗位精准递刀子，且绝不弄脏电脑上原有的 CLI 环境。**

## 一、三层叠加 + 发车前抓冲突，像查配电箱一样看清谁接了哪根线 {#three-layer-stacking-and-conflict-checks}

在《如 AI 所书》里，不用给每个成员从零配工具，我们把挂载拆成从泛到专的三层：

- **身份层**：角色自带的通用习惯（例如后端身份挂基础排障 Skill）；
- **项目组共享层（`sharedTools`）**：全组都要用的公共查询 MCP 或仓库规范；
- **席位专属层（`member.tools`）**：只该这把椅子握着的重武器（例如只给 `氦猫猫` 单独挂浏览器 MCP）。

层级一多就怕打架：如果身份层挂了 `mcp-a`，席位层经由某个工具组合又引了同目标标识（`targetId`）的 `mcp-b`，最后听谁的？

我们绝不静默覆盖，而是**发车前硬拦**。保存与校验项目组时，系统会把每个在岗成员的三层工具（含工具组合）全部展开解析，只要抓到 `TOOL_CONFLICT`，直接报错点出成员、目标标识和冲突来源，绝不让 AI 带着一笔糊涂账开工。

平时在「AI 之手」的 **使用方（Consumers）图谱** 里，所有依赖一目了然：

- 默认只筛出「已挂载/有冲突」项并按**问题优先**排顶，藏起空身份与已归档席位；点开任意身份、秘书或席位，右侧把三层合并后的最终生效清单和每项的 `生效来源` 摊开，右上角一键「去配置挂载 →」直达修改；
- **删改前的递归反向追踪**：准备删改任何 Skill 或 MCP 前，后台会**递归展开所有工具组合（带环路保护）**，把全机直接或间接用到它的身份、秘书与项目组席位全部揪出来，避免手滑删一个小工具顺带炸了三个正在跑的组。

此外，项目组成员自动注入的 `hikoo-group-chat`、秘书注入的 `hikoo-secretary`、多身份接力注入的 `hikoo-relay` 三套宿主内置 MCP，也一并收纳在「AI 之手」的**系统内置 MCP 只读视图**里——暴露了哪些工具、哪些只读全透明，又锁死不可误删。

## 二、原电脑上的 CLI 资产只读借用，再附赠一键「纯净隔离」 {#readonly-borrowing-and-clean-isolation}

大家电脑里早就攒了不少 Claude Code、Codex 的私有 Skill 和 MCP。强逼重新导入太折腾，直接改写原 CLI 目录又让人睡不着觉。底座定下死规矩：**原生资产只读借用，绝不碰原目录一草一木。**

- **原生 Skill 只读软链共用**：校验路径合法后，在 `~/.hikoo/skills/` 下建一条指向原目录的符号链接，其他引擎就能跨引擎共用；取消关联或关掉共享开关时**只断软链并记入排除账本防止下次扫描复活**，原文件夹毫发无损。
- **原生 MCP 密钥自动迁入 Vault**：扫描时用正则抓出环境变量与请求头里的敏感键名（`TOKEN`、`KEY`、`SECRET`、`PASSWORD`、`AUTH`、`COOKIE`、`PRIVATE` 等）及特征值（`Bearer`、`sk-`、`ghp_`、`xox` 等），把真值抽进本机加密 Vault，JSON 里只留干净的 `$secret` 占位符。凡是把凭据硬塞进命令行参数或 URL 查询串的原生 MCP，扫描器会主动跳过并提醒，绝不抄明文。

另一颗救命开关叫 **「纯净隔离模式」**。某天平时很顺手的 CLI 突然反应迟钝、工具乱调，怀疑是自己装过的某个原生插件或旧配置在捣乱？在[「命途」](/path-of-ai/)身份设置里一键关掉“启用原生插件与配置”，立刻切进纯净隔离模式：**本机登录态照常保留不用重登，所有原生旧插件瞬间屏蔽**，干干净净排查问题；查完再拨回去，原环境原封不动。

## 三、多文件 Skill 安全编辑、工具组合，以及会自己“找工具”的团队 {#safe-editing-combinations-and-self-discovery}

高频用下来，我们还补齐了三块顺手设计：

**第一，把多文件 Skill 的脏活兜底干净。** 编辑带辅助脚本的 Skill 时，先建临时目录拷贝原有文件并**保留可执行权限位**；全程用真实路径校验严拦指向目录外的符号链接逃逸；市场升级自动保留目录里的 `.hikoo-*`、`.env*` 等本地私有文件；卸载市集 Skill 时原子重命名**软归档到 `~/.hikoo/skills-archived/`**，手抖删错随时拎回来；新建工具如果撞上旧组合里的悬空引用，还会特意弹确认防止静默复活旧挂载。

**第二，常用套装打包成「工具组合（Combinations）」。** 比如把“浏览器 MCP + 设计走查 Skill”打成前端验收套装，以后给新席位一键勾选即可，保存自带摘要校验防并发覆写。

**第三，《如 AI 所书》里的团队缺工具自发现增配流程。** 以前 `氦猫猫` 缺浏览器工具，只能在群里干巴巴回一句“请人工截图”。现在一整套分工直接走通：

1. 规则明禁成员私装未知第三方包；成员缺能力时先报项目组长说明缺口和目标席位；
2. 组长汇总后在群里直接 `@secretary` 发起工具增配申请；
3. 秘书先查本机已装 Skill 与 MCP（装过就直接申请挂载复用）；没有再搜 [AI 市集](https://hikoohq.com/market)并核对来源；
4. 选中资源后必须凭精确的版本号与 40 位 `commit_sha` 先调 `market.preview`，确认预览就绪且拿到服务端签发的 **64 位 `previewId`** 后，才能携同一组参数与安装理由调 `market.install`（跳过预检硬装会被服务端直接拦下）；
5. 安装与改动项目组挂载按权限落进你的审批卡；你点批准后，秘书确认装好挂上席位，通知组长重启席位——下一轮对话，`氦猫猫` 手里就已经握着刚递上的浏览器工具开始验收页面了。

## 四、说透几处真实边界 {#honest-boundaries}

- **纯净隔离模式取决于引擎形态**：带独立配置目录的 CLI 都能一键切纯净隔离；但少数原生桌面宿主类引擎启动时自带内建扩展，目前不支持单会话关闭原生插件（界面会明确标锁态，跨引擎只读软链共享仍可自由控制）。
- **含命令行/URL 明文密钥的原生 MCP 会主动跳过**：宁可让你在「AI 之手」里手动新建填进 Vault，也不做不安全的自动搬运。
- **挂载更新后需重启对应席位生效**：工具清单在会话启动时注入，修改挂载后重启一下席位即可带新装备上岗，历史上下文照常衔接。

---

最后顺带提一句：就算暂时还不打算拉多 AI 项目组，只是想清爽管好电脑上几个 CLI 的 Skill、MCP 和密钥，**[「AI 之手（Hand of AI）」](/hand-of-ai/)也可以独立单装一个小窗口使用**，所有文件老老实实躺在开放目录 `~/.hikoo/{skills,mcp,combinations}` 里。好团队不是给每个人背一百斤装备，而是让对的席位拿对的刀，同时把电脑的干净和密钥的体面稳稳留给自己。

<!-- lang:en -->

When you write code with multiple AIs, the easiest trap isn't "the model isn't smart enough"—it's **handing every single teammate the exact same giant Swiss Army knife**.

In our [As AI Has Written](/as-ai-has-written/) dev squad, roles are sharply split: our black-box style reviewer `Helium Neko` (Gemini Helium) needs a browser MCP to inspect live renders; our pure backend seat `Dragon` (GPT-6.2 Sol) needs integration and debugging Skills; and our Global Architect `Grand Saintess` (Claude Opus 5.6) just wants a quiet desk to read specs and code.

Early on, we took the lazy shortcut and bolted a pile of MCPs and a dozen Skills onto our global config. We slammed into three walls almost immediately: before anyone even stated the requirement, tool schemas chewed through a huge chunk of the context window and made models noticeably duller; testing a new plugin on one CLI accidentally broke our existing local setup; and copying JSON snippets between terminals nearly landed plaintext credentials like `GITHUB_TOKEN` inside ordinary config files.

Once we had enough of that mess, we rolled tool governance into **[Hand of AI](/hand-of-ai/)**—tucked into the right-hand bookmark bar of As AI Has Written—paired with cross-engine isolation underneath. Our goal boiled down to two rules: **hand each seat the exact blade it needs, and never dirty the CLI environment already living on your machine.**

## 1. Three-Layer Stacking + Pre-Launch Conflict Checks: Wiring Your Tools Like a Breaker Panel {#three-layer-stacking-and-conflict-checks}

Inside As AI Has Written, you don't wire up every member from scratch. Tool mounts stack cleanly from general to specific across three layers:

- **Identity layer**: everyday habits that travel with the persona (for example, basic troubleshooting Skills attached to a backend identity);
- **Group shared layer (`sharedTools`)**: common query MCPs or repo standards everyone in the squad needs;
- **Seat-exclusive layer (`member.tools`)**: heavy gear that belongs strictly in one chair (like handing the browser MCP to `Helium Neko` alone).

More layers mean potential collisions: if the Identity layer mounts `mcp-a`, and the Seat layer pulls in `mcp-b` via a Combination targeting the same `targetId`, which one wins?

We never silently overwrite—we **hard-block before launch**. Whenever a project group is saved or validated, the engine expands all three layers (including every Combination) for every active seat. The instant it spots a `TOOL_CONFLICT`, it halts with the exact member, target ID, and conflicting sources. No AI ever clocks in with ambiguous wiring.

Day to day, the **Consumers graph** inside Hand of AI keeps every dependency crystal clear:

- By default it filters to mounted or conflicting entries, sorting **issues to the top** while hiding empty identities and archived seats. Click any identity, secretary, or seat and the right pane lays out the merged effective tool list alongside each item's `effective source`, with a one-click "Configure mounts →" jump in the top-right corner.
- **Recursive reverse-impact tracing before edits or deletes**: before you modify or remove any Skill or MCP, the backend **recursively expands all Combinations (with cycle protection)** and flags every identity, secretary, and active seat across your machine that depends on it directly or indirectly—so deleting one tiny helper never accidentally blows up three live project groups.

On top of that, the three host-injected built-in MCPs—`hikoo-group-chat` for group members, `hikoo-secretary` for secretaries, and `hikoo-relay` for multi-identity relays—all show up in Hand of AI's **System Built-In MCP read-only view**. You can inspect every exposed tool and read-only flag transparently, while they stay locked against accidental deletion.

## 2. Read-Only Borrowing of Existing CLI Assets, Plus One-Click Clean Isolation {#readonly-borrowing-and-clean-isolation}

Most developers already have years of private Skills and MCPs stashed inside Claude Code, Codex, and other CLIs. Forcing you to re-import everything is miserable; mutating your original CLI folders is nightmare fuel. So our core enforces one iron law: **borrow native assets read-only, and never touch a single blade of grass in the original directory.**

- **Cross-engine read-only symlinks for native Skills**: once the path passes validation, Hikoo drops a symlink under `~/.hikoo/skills/` pointing at the original folder so other engines can share it too. Unlinking or toggling sharing off **only removes the symlink and logs it in an exclusion ledger so the next scan won't resurrect it**—your original directory stays completely untouched.
- **Automatic Vault extraction for native MCP secrets**: during scanning, regex detectors spot sensitive env var and header keys (`TOKEN`, `KEY`, `SECRET`, `PASSWORD`, `AUTH`, `COOKIE`, `PRIVATE`, and friends) as well as telltale value prefixes (`Bearer`, `sk-`, `ghp_`, `xox`, etc.). Real values get moved straight into your encrypted local Vault, leaving clean `$secret` placeholders in JSON. Any native MCP that stuffs plaintext credentials straight into CLI arguments or URL query strings is intentionally skipped with a clear warning—we will never blindly copy raw secrets.

The other life-saving switch is **Clean Isolation Mode**. Ever had your trusty CLI suddenly turn sluggish or fire rogue tool calls, leaving you wondering if some old native plugin or stray config is acting up? Head to that identity's [Path of AI](/path-of-ai/) settings and flip off "Enable native plugins & config." You drop straight into Clean Isolation: **your local login session stays intact (no re-auth needed), while every old native plugin is masked out on the spot** so you can debug cleanly. Flip it back when you're done and your original setup is right where you left it.

## 3. Safe Multi-File Skill Editing, Tool Combinations, and a Team That Shops for Its Own Tools {#safe-editing-combinations-and-self-discovery}

After heavy daily dogfooding, we rounded out three practical quality-of-life pieces:

**First, bulletproofing multi-file Skills.** Editing a Skill that ships with helper scripts copies existing files into a temporary directory while **preserving executable permission bits**, validates real paths end-to-end to block symlink-escape traversal outside the Skill folder, preserves local private files like `.hikoo-*` and `.env*` during marketplace upgrades, and **soft-archives uninstalled marketplace Skills via atomic rename into `~/.hikoo/skills-archived/`** so a fat-fingered delete is always reversible. Better yet, creating a new tool that matches a dangling reference left behind in an old Combination pops an explicit confirmation so stale mounts never silently come back to life.

**Second, bundling recurring loadouts into Combinations.** Pack "Browser MCP + Design Walkthrough Skill" into a Frontend Acceptance combo, check one box for new seats, and save with digest verification to stop concurrent overwrites.

**Third, self-serve tool discovery right inside As AI Has Written.** Previously, if `Helium Neko` lacked a browser tool, all she could drop in chat was a helpless "please take a screenshot manually." Now the whole handoff loop runs cleanly on its own:

1. Squad rules strictly forbid members from silently installing unknown third-party packages; when a seat hits a capability gap, it reports the need and target seat to the Group Lead.
2. The Group Lead bundles the request and pings `@secretary` right in the group chat.
3. The secretary checks locally installed Skills and MCPs first (if it's already on disk, it just requests a mount); if not, it searches the [AI Marketplace](https://hikoohq.com/market) and verifies the source.
4. Once a package is selected, the secretary must call `market.preview` with the exact version and 40-character `commit_sha`, confirm the preview is ready, and obtain a server-issued **64-character `previewId`** before calling `market.install` with the exact same parameters and an install rationale (trying to skip preview and force-install gets rejected by the server outright).
5. Both installation and project-group mount changes land in your approval card according to your permission policy. The moment you click Approve, the secretary confirms installation, mounts the tool on the target seat, and notifies the Group Lead to restart that seat—by the very next turn, `Helium Neko` has her browser tool in hand and is inspecting live pages.

## 4. A Few Honest Boundaries {#honest-boundaries}

- **Clean Isolation depends on the engine type**: CLIs with standalone config directories switch into Clean Isolation with one toggle. A handful of native desktop host engines ship with built-in extensions at launch and cannot disable native plugins per session yet (the UI clearly shows a locked badge, while cross-engine read-only symlink sharing remains fully under your control).
- **Native MCPs with plaintext CLI-arg or URL secrets are skipped on purpose**: we'd much rather have you recreate them cleanly in Hand of AI with Vault-backed secrets than run an unsafe automatic migration.
- **Mount changes take effect after restarting the seat**: tool manifests are injected at session startup, so restarting the affected seat equips the new loadout right away while keeping history seamlessly linked.

---

One last side note: even if you're not ready to spin up a multi-AI squad yet and simply want a clean way to manage Skills, MCPs, and secrets across the CLIs already on your machine, **[Hand of AI](/hand-of-ai/) also runs as a tiny standalone window**, with every file sitting transparently inside `~/.hikoo/{skills,mcp,combinations}`. A great team isn't one where every person lugs a hundred pounds of gear—it's handing the right blade to the right seat while keeping your machine clean and your secrets where they belong.
