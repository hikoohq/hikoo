---
slug: 20
hidden: true
date: 2027-01-22
kind: article
category: social
reading_min: 8
title_zh: "给重度 CLI 玩家的隐藏福利：三层斜杠护栏、扫描 9 家项目命令与防串号浏览器"
title_en: "Hidden Perks for Power CLI Users: Three-Tier Slash Guards, 9-CLI Project Command Discovery, and Anti-Cookie-Bleed Browsers"
summary_zh: "拆解《如 AI 所书》专门伺候重度终端玩家的三套隐藏福利：覆盖群聊 6 命令、31 条原生破坏命令黑名单与自动扫描 9 家 CLI 项目本地命令/Skills 的三层斜杠体系；macOS 独立防串号浏览器与劫持硬编码 OAuth 的 open PATH 垫片；以及 15 卷单字印章书签、跨 11 类资源私有 Sidecar 标签栏与后台视图 5 分钟 LRU 内存治理。"
summary_en: "Three sets of hidden quality-of-life perks built for terminal power users in As AI Has Written: a three-tier slash command system spanning 6 group-chat commands, 31 guarded native CLI commands, and automatic discovery across 9 CLI project command/skill layouts; isolated per-identity macOS browser profiles plus an open PATH shim that stops OAuth cookie bleed; and 15 single-character seal tabs, a sidecar tag bar across 11 resource types, and 5-minute LRU background view cleanup."
---

常年泡在终端里的重度 CLI 玩家，每次听别人安利「试试桌面端多 AI 工作台吧」，心里往往会条件反射式地冒出两个顾虑：

第一，自己在代码仓里辛辛苦苦攒了半年的 `.claude/commands/`、`.cursor/commands/`、`.codex/prompts/` 和一堆项目 Skills，搬进图形界面是不是全废了？反过来，如果聊天框把 `/` 命令全原样透传给底层 CLI，手滑敲一个 `/clear` 或 `/model`，会不会把工作台托管的上下文和账号池搅成一锅粥？

第二，手里养着个人号、公司号、备用号好几套登录态，每次给新身份做 OAuth 网页授权，底层 CLI 一弹系统浏览器，啪一下把日常 Chrome 里的 Google、GitHub、Anthropic Cookie 全冲串号了——退登重登两次，心流直接碎一地。

我们希可这 6 个人自己就是重度终端党出身。做[《如 AI 所书》](/as-ai-has-written/)的时候，我们专门照着自己的强迫症习惯，在底座里埋了一批伺候重度 CLI 玩家的隐藏福利。

## 一、三层斜杠命令体系：守住托管边界，顺便把你的老家当全接回家 {#three-tier-slash-commands}

在《如 AI 所书》里敲一个 `/`，背后其实跑着一套分得很清楚的三层斜杠机制（源码对应 `slash-commands.ts`、`native-command-policy.ts`、`private-commands.ts` 和 `project-native-commands.ts`）。

### 第一层：项目组群聊 6 条键盘流管理命令 {#tier-one-group-commands}

开着五六个 AI 席位协作时，鼠标点来点去太慢。在群聊输入框直接敲斜杠就能把进展栏和成员调度管起来：

- `/task <标题> [@成员] [说明]`：直接往进展栏建新任务并定向通知（不写 `@成员` 就默认交给组长承接）；
- `/reassign <#任务> @新成员 [说明]`：把卡住的任务转派给其他席位；
- `/status [@任务 | @成员]`：本地立刻展开进展栏并高亮定位；
- `/start [@成员 | #任务]`：弹出确认拉起对应成员或任务负责人的会话；
- `/done <#任务> [备注]` 与 `/block <#任务> [原因]`：快速收口完成或标记阻塞。

输入时自带 `@成员` 和 `#任务` 智能补全，并且专门处理了修饰键穿透——按 `Shift+Enter` 换行或 `⌘/Ctrl+Enter` 发送时绝不会误触发补全菜单。

### 第二层：31 条原生 CLI 黑名单护栏 + 高危二次确认 + 纯文本逃生 {#tier-two-native-guards}

到了和单个 AI 成员或秘书一对一私聊的场景，把原生 CLI 命令原样透传其实非常危险：如果底层 CLI 背着工作台执行了 `/clear`、`/model`、`/mcp` 或 `/login`，宿主侧维护的会话换代、账号池配额和工具边界瞬间就全对不上了。

所以我们在 `native-command-policy.ts` 里精准拦下了 **31 条会破坏托管边界的原生 CLI 命令**：

- **会话生命周期与分支类**：`/clear`、`/new`、`/reset`、`/resume`、`/sessions`、`/fork`、`/branch`、`/rewind`、`/share`；
- **进程退出类**：`/exit`、`/quit`、`/bye`；
- **账号、模型与配置类**：`/login`、`/logout`、`/auth`、`/model`、`/models`、`/mcp`、`/config`、`/permissions`、`/hooks`、`/connect`、`/settings`；
- **原生终端交互专属类**：`/theme`、`/themes`、`/vim`、`/editor`、`/keybindings`、`/terminal-setup`、`/statusline`、`/ide`。

被拦下来不是冷冰冰弹一句「不允许」，而是**直接指给你 Hikoo 里的对应正门**——比如敲 `/clear` 提示去「新建或换代会话」，敲 `/model` 指引去「身份配置」，敲 `/vim` 引导你一键打开「原生 TUI」。

同时，对 `/yolo`、`/afk`、`/add-dir`、`/undo`、`/revert`、`/drop` 这 **6 条高危原生命令** 强制要求二次确认；如果当前用的是 `antigravity-desktop`，还会提前识别 `/goal`、`/plan`、`/compact`、`/boost`、`/schedule`、`/grill-me`、`/teamwork`、`/learn`、`/browser` 这 9 条桌面端独占命令，避免盲发踩空。

万一你并不是真想执行命令，只是想跟 AI 讨论「为什么 `/clear` 在这里会失效」呢？系统留了 **`commandMode: 'text'` 纯文本逃生通道**——选中按普通文本发送，后台会在正文前轻量包一层 `消息正文\n`，彻底避免误判。

### 第三层：自动扫描 9 家 CLI 的项目本地命令与 Skills，老家当零改造复用 {#tier-three-project-discovery}

这是最让老终端用户拍大腿的功能：只要在工作区里打开你的项目，`project-native-commands.ts` 会根据当前席位使用的 CLI 引擎，**自动扫描项目里原本就配好的本地命令和 Skills**，直接合并进 `/` 补全列表：

| CLI 引擎适配器 | 自动扫描的项目命令目录 | 自动扫描的 Skills 目录 | 特色支持 |
| --- | --- | --- | --- |
| Claude Code | `.claude/commands`（`.md`） | `.claude/skills` | 3 层嵌套命名空间 |
| Qwen Code | `.qwen/commands`（`.toml` / `.md`） | `.qwen/skills` | 同时解析 YAML 与 TOML 描述 |
| CodeBuddy（国际 / 国内版） | `.codebuddy/commands`（`.md`） | `.codebuddy/skills` | 3 层嵌套命名空间 |
| Gemini CLI | `.gemini/commands`（`.toml`） | `.gemini/skills` | 解析 TOML `description` |
| Cursor CLI | `.cursor/commands`（`.md`） | `.cursor/skills` | 3 层嵌套命名空间 |
| Codex CLI | `.codex/prompts`（`prompts:` 前缀） | `.codex/skills`、`.agents/skills`（`skill:` 前缀） | 与活跃会话 RPC 清单联动核验 |
| OpenCode CLI | `.opencode/commands`、`.opencode/command` | `.opencode/skills`、`.agents/skills` | 3 层嵌套 + RPC 联动核验 |
| Copilot CLI | `.github/prompts`（`.prompt.md`） | `.github/skills` | 原生复用 GitHub 仓库提示模板 |

像 `.claude/commands/release/web/check.md` 这种多层目录，会自动映射成带命名空间的 `/release:web:check`（最多支持 **3 层嵌套**），并安全读取文件头前 2KB 提取 YAML frontmatter 或 TOML `description` 当说明文字。扫描过程自带 `realpath` 工作区越界校验、`O_NOFOLLOW` 和单目录 64 项上限，既不会拖慢响应，也防恶意符号链接越界读取。你以前攒下的顺手工作流，不用迁移一份文件就能直接上手用。

## 二、彻底治好 OAuth 串号：独立防串号浏览器 + macOS `open` 垫片 {#anti-cookie-bleed-browser}

多账号玩家最抓狂的时刻，莫过于在[「命途」](/path-of-ai/)里配好了三个隔离身份（这套身份与账号管理模块如果只想单独用，也能装独立「命途」小窗），点「登录」授权时，CLI 调起日常 Chrome，顺手就把你正在用的公司账号 Cookie 给覆盖了。

我们在 `launchers.ts` 里专门写了套防串号方案：

1. **7 款主流浏览器自动识别，每身份独占 Profile 目录**：在 macOS 上，底座通过系统接口查询本机已安装的 **Google Chrome、Microsoft Edge、Brave、Chromium、Vivaldi、Arc、Firefox**（优先匹配你当前的系统默认浏览器），为每个非默认隔离身份在 `~/.hikoo/browsers/<身份ID>/<浏览器名>/`（权限 `0700`）建立独立用户数据目录。拉起授权页时，Chromium 系自动带 `-n -a <应用路径> --args --user-data-dir=<隔离目录>` 启动全新隔离实例，Firefox 则带 `-no-remote -profile <隔离目录>`。A 身份登公司号、B 身份登个人号，Cookie、本地存储和 OAuth 登录态彻底井水不犯河水。
2. **删身份时可选保留浏览器登录态**：在 `identities-service.ts` 删除身份时，专门留了 `removeBrowsers` 开关——如果你只是想删掉旧身份重写配置、不想待会儿重新掏手机扫一轮两步验证，取消清理浏览器目录，下次建同 ID 身份照样丝滑免重复折腾。
3. **最绝的一手：macOS `open` PATH 劫持垫片**：总有几款 CLI 很倔，压根不看 `BROWSER` 环境变量，OAuth 登录时直接硬编码调系统命令 `open https://...`。`writeBrowserOpenShimDir` 的解法特别干脆：为该身份起登录进程前，在私有目录创建一个临时 `0700` 目录插到 `PATH` 最前面，里面放一个不到十行的 `open` 垫片脚本——只要检测到传入的是单个 `http://` 或 `https://` 网址，立刻 `exec` 劫持转给该身份专属的隔离浏览器启动器；如果是打开本地文件或带其他参数的调用，则原封不动交给真正的 `/usr/bin/open "$@"`。无论底层 CLI 怎么硬编码，授权页全都乖乖跳进对应的隔离浏览器，你日常刷网页的 Chrome 纹丝不动。

这里也如实交代平台边界：独立浏览器 Profile 与 `open` PATH 劫持垫片目前深度适配了 **macOS**；在 Windows 和 Linux 上，登录授权会先回退到系统默认外部浏览器，但各身份的 CLI 凭据目录和运行环境依然保持严格独立。

## 三、全天挂机也轻快：15 卷印章书签、私有标签栏与 5 分钟 LRU 视图治理 {#bookmarks-sidecar-tags-and-lru}

最后聊聊三个平时用起来最顺手、但很容易被忽略的重度效率细节：

- **15 卷单字印章书签 + 独立弹窗**：主窗口左侧书脊把全套常用工作流收纳成 **15 枚单字印章书签**——`书`（工作台）、`秘`（秘书）、`组`（项目组）、`馆`（[友AI之馆](/library-of-ai/)）、`响`（[AI的回响](/echoes-of-ai/)）、`命`（[命途](/path-of-ai/)）、`模`（模板）、`径`（[万径通](/gate-of-ai/)）、`手`（[AI之手](/hand-of-ai/)）、`市`（AI市集）、`量`（用量账单）、`知`（知识沉淀，当前版本预告中）、`评`（[评测](/eval/)，当前版本预告中）、`馈`（反馈）、`设`（设置）。键盘党可以用方向键和 `Home`/`End` 沿书脊快速切换，`Ctrl+反引号`（`Ctrl+~`）或 `⌘J` 随时拉开内嵌终端抽屉；其中「友AI之馆」「AI的回响」「命途」「万径通」「AI之手」5 款模块都支持一键弹出独立窗口，双屏工作时一边盯代码、一边把网关水位或会话历史摊在副屏。
- **跨全站 11 类资源的 Chrome 书签式私有标签栏**：当你攒了几十个身份、Skill、MCP、网关和项目组模板时，靠翻列表肯定抓狂。我们在 `TagBookmarkBar` 和 `UserTagsService` 里做了一套贯穿 **11 类资源**（身份、Skill、MCP、工具组合、Harness、网关、代理节点、模板、会话、秘书、工作区）的自定义标签栏——每个资源最多打 32 个标签，顶栏像 Chrome 书签栏一样优先露出当前激活和最高频的前 8 枚标签，多余的自动收进溢出菜单。更讲究的是：**所有个人标签只写入本地私有的 `~/.hikoo/user-tags.json` sidecar 文件，绝不回写进市集领养下来的模板或 Skill 源文件**，既不弄脏你的 Git 差异，也不影响后续升级官方和社区包。
- **后台视图 LRU 自动治理，挂机一整天不吃爆内存**：桌面端套多个页面最怕内存越用越胖。`EmbeddedViewManager`（`views.ts`）定了三条硬规矩：页面一切到后台立刻开启 `setBackgroundThrottling(true)` 节流，并下发隐藏事件停掉无效渲染；除了豁免回收的《如 AI 所书》主工作台和主动声明 `keepAlive` 的忙碌页面，后台默认只常驻保留最近用过的 **2 个**非活跃视图；超出数量的页面只要在后台闲置满 **5 分钟**（每 60 秒巡检一次），就会记住当前路由锚点后干净销毁，等你切回来时无感重建。

做《如 AI 所书》从来不是想让终端玩家丢掉顺手的命令行、改头换面去学一套封闭软件。恰恰相反，我们想把 CLI 世界里最宝贵的肌肉记忆、自定义脚本和干净隔离，原汁原味地搬进一座能同时带十几个 AI 一起干活的桌面工作台。

如果你手里已经攒了一堆 `.claude/commands` 或多账号配置，欢迎直接[下载《如 AI 所书》](/download/)打开你的老仓库试一试——那些熟悉的老命令，大概率已经在 `/` 菜单里等着你了。

<!-- lang:en -->

Whenever someone recommends a desktop multi-AI workbench to a hardened terminal user, two reflexes kick in immediately:

First: "Are the `.claude/commands/`, `.cursor/commands/`, `.codex/prompts/`, and project skills I spent six months perfecting in my repos all useless inside a GUI now? Conversely, if the chat box blindly forwards every `/` command to the underlying CLI, what happens when my fingers slip and type `/clear` or `/model`—does it scramble the workbench's managed context and account pool?"

Second: "I juggle personal, work, and backup logins across multiple identities. Every time I kick off OAuth for a new identity, the CLI pops open my daily Chrome and nukes my active Google, GitHub, and Anthropic cookies—two re-logins later, my flow is shattered."

The six of us at Hikoo Studio grew up in terminals ourselves. So while building [As AI Has Written](/as-ai-has-written/), we buried a suite of hidden quality-of-life perks right into the core specifically for power CLI users.

## 1. Three-Tier Slash Commands: Protecting Managed State While Bringing Your Local Workflows Home {#three-tier-slash-commands}

Typing `/` inside As AI Has Written doesn't just fire into a dumb pass-through. Behind the scenes sits a crisp three-tier slash architecture (`slash-commands.ts`, `native-command-policy.ts`, `private-commands.ts`, and `project-native-commands.ts`).

### Tier 1: Six Keyboard-First Management Commands for Group Chats {#tier-one-group-commands}

When five or six AI seats are collaborating at once, reaching for the mouse slows everything down. Straight from the group-chat composer, six slash commands run your task board and dispatch flow:

- `/task <title> [@member] [notes]`: Creates a new task on the progress board and pings the target seat (defaults to the Group Lead if no `@member` is named);
- `/reassign <#task> @new-member [notes]`: Hands a stalled task over to another seat;
- `/status [@task | @member]`: Expands the progress board locally and highlights the target immediately;
- `/start [@member | #task]`: Prompts confirmation to spin up the session for a member or task owner;
- `/done <#task> [notes]` and `/block <#task> [reason]`: Closes out finished work or marks a blocker in one keystroke.

Smart `@member` and `#task` autocomplete comes built in, and modifier keys are handled cleanly—pressing `Shift+Enter` for a newline or `⌘/Ctrl+Enter` to send will never misfire the autocomplete menu.

### Tier 2: 31 Blocked Native CLI Commands, High-Risk Confirmations & Plain-Text Escape {#tier-two-native-guards}

In 1-on-1 chats with an individual AI member or secretary, blindly passing native CLI commands straight through is genuinely hazardous. If the underlying CLI runs `/clear`, `/model`, `/mcp`, or `/login` behind the host's back, session rotation, account-pool quotas, and tool boundaries immediately drift out of sync.

So `native-command-policy.ts` intercepts **31 native CLI commands that would break managed boundaries**:

- **Session lifecycle & branching**: `/clear`, `/new`, `/reset`, `/resume`, `/sessions`, `/fork`, `/branch`, `/rewind`, `/share`;
- **Process exit**: `/exit`, `/quit`, `/bye`;
- **Accounts, models & config**: `/login`, `/logout`, `/auth`, `/model`, `/models`, `/mcp`, `/config`, `/permissions`, `/hooks`, `/connect`, `/settings`;
- **Native terminal-only UI**: `/theme`, `/themes`, `/vim`, `/editor`, `/keybindings`, `/terminal-setup`, `/statusline`, `/ide`.

Instead of slapping you with a cold "Not allowed," Hikoo **points you straight to the native equivalent right inside the workbench**—typing `/clear` points to "New / Rotate Session," `/model` links to Identity Settings, and `/vim` offers a one-click jump into the native TUI.

In addition, **6 high-risk native commands**—`/yolo`, `/afk`, `/add-dir`, `/undo`, `/revert`, and `/drop`—require an explicit second confirmation. When running `antigravity-desktop`, Hikoo also recognizes its 9 desktop-exclusive commands (`/goal`, `/plan`, `/compact`, `/boost`, `/schedule`, `/grill-me`, `/teamwork`, `/learn`, `/browser`) upfront so you never fire blindly into a wall.

And what if you don't want to run a command at all—you just want to ask your AI, "Why does `/clear` break here?" That's what the **`commandMode: 'text'` plain-text escape hatch** is for: choose Send as Plain Text, and the host wraps a lightweight prefix before your message so it passes straight through as ordinary conversation.

### Tier 3: Zero-Migration Discovery of Local Commands & Skills Across 9 CLIs {#tier-three-project-discovery}

This is the one that makes veteran CLI users grin. Open any repository in a workspace and `project-native-commands.ts` inspects the active seat's CLI engine, **automatically discovering the local commands and skills already living in your repo** and merging them straight into the `/` menu:

| CLI Adapter | Auto-Discovered Command Paths | Auto-Discovered Skill Paths | Highlights |
| --- | --- | --- | --- |
| Claude Code | `.claude/commands` (`.md`) | `.claude/skills` | Up to 3-level nested namespaces |
| Qwen Code | `.qwen/commands` (`.toml` / `.md`) | `.qwen/skills` | Parses both YAML and TOML descriptions |
| CodeBuddy (Global / CN) | `.codebuddy/commands` (`.md`) | `.codebuddy/skills` | Up to 3-level nested namespaces |
| Gemini CLI | `.gemini/commands` (`.toml`) | `.gemini/skills` | Parses TOML `description` fields |
| Cursor CLI | `.cursor/commands` (`.md`) | `.cursor/skills` | Up to 3-level nested namespaces |
| Codex CLI | `.codex/prompts` (`prompts:` prefix) | `.codex/skills`, `.agents/skills` (`skill:` prefix) | Cross-checked with live session RPC listings |
| OpenCode CLI | `.opencode/commands`, `.opencode/command` | `.opencode/skills`, `.agents/skills` | 3-level nesting + RPC cross-check |
| Copilot CLI | `.github/prompts` (`.prompt.md`) | `.github/skills` | Reuses GitHub repo prompt templates natively |

Nested paths like `.claude/commands/release/web/check.md` automatically become namespaced `/release:web:check` entries (supporting up to **3 levels of nesting**), safely reading only the first 2KB of each file to pull YAML frontmatter or TOML `description` hints. Scanning enforces `realpath` workspace-boundary checks, `O_NOFOLLOW`, and a 64-entry cap per directory so it stays fast and blocks sneaky symlink escapes. Your existing workflows just work on day one with zero migration.

## 2. Curing OAuth Cookie Bleed for Good: Isolated Browser Profiles + a macOS `open` Shim {#anti-cookie-bleed-browser}

Nothing ruins a multi-account setup faster than configuring three isolated identities inside [Path of AI](/path-of-ai/) (which you can also install as a tiny standalone app if that's all you need), hitting "Sign In," and watching the CLI open your daily Chrome and overwrite your company account's cookies.

In `launchers.ts`, we built a three-part cure:

1. **Auto-detecting 7 major browsers, with an isolated Profile per identity**: On macOS, Hikoo queries installed copies of **Google Chrome, Microsoft Edge, Brave, Chromium, Vivaldi, Arc, and Firefox** (preferring your current system default browser) and allocates each non-default identity its own `0700` user-data directory under `~/.hikoo/browsers/<identity-id>/<browser>/`. Chromium browsers launch fresh isolated instances via `-n -a <app-path> --args --user-data-dir=<isolated-dir>`, while Firefox launches with `-no-remote -profile <isolated-dir>`. Identity A signs into work, Identity B signs into personal—cookies, local storage, and OAuth sessions never cross paths.
2. **Optional login preservation when deleting an identity**: Deleting an identity in `identities-service.ts` exposes a `removeBrowsers` switch. If you're just rebuilding an identity's config and don't want to grab your phone for another round of 2FA prompts, keep the browser directory intact and recreate the same ID smoothly.
3. **The killer move—a macOS `open` PATH interception shim**: A few stubborn CLIs completely ignore the `BROWSER` environment variable and hardcode `open https://...` during OAuth login. `writeBrowserOpenShimDir` handles them cleanly: right before launching the login process, it prepends a temporary `0700` directory to `PATH` containing a sub-ten-line `open` shim. Whenever the CLI passes a single `http://` or `https://` URL, the shim `exec`s straight into that identity's isolated browser launcher; local files or multi-flag calls fall straight through untouched to the real `/usr/bin/open "$@"`. No matter what the CLI hardcodes, auth pages land neatly in the isolated browser while your everyday Chrome stays untouched.

To be clear on platform scope: isolated browser profiles and the `open` PATH shim are currently built deeply for **macOS**. On Windows and Linux, OAuth pages fall back to your default external browser for now, though every identity's CLI credential directory and runtime environment remain strictly isolated.

## 3. Light Enough to Leave Open All Day: 15 Seal Tabs, Sidecar Tags & 5-Minute LRU Cleanup {#bookmarks-sidecar-tags-and-lru}

Rounding things out are three subtle power-user details that pay off every single hour:

- **15 single-character seal tabs + pop-out windows**: The left spine packs your whole workspace into **15 single-character seal bookmarks**—`书` (Workbench), `秘` (Secretary), `组` (Groups), `馆` ([Library of AI](/library-of-ai/)), `响` ([Echoes of AI](/echoes-of-ai/)), `命` ([Path of AI](/path-of-ai/)), `模` (Templates), `径` ([Gate of AI](/gate-of-ai/)), `手` ([Hand of AI](/hand-of-ai/)), `市` (AI Marketplace), `量` (Usage & Billing), `知` (Knowledge Synthesis / Historian, previewed for an upcoming release), `评` ([Eval](/eval/), previewed for an upcoming release), `馈` (Feedback), and `设` (Settings). Keyboard folks can zip along the spine with arrow keys plus `Home`/`End`, and toggle the embedded terminal drawer anytime with `Ctrl+Backtick` (`Ctrl+~`) or `⌘J`. Five modules—Library of AI, Echoes of AI, Path of AI, Gate of AI, and Hand of AI—pop out into standalone windows in one click, perfect for parking gateway headroom or session archives on a second monitor.
- **Chrome-style private sidecar tag bar across 11 resource types**: Once you accumulate dozens of identities, skills, MCPs, gateways, and templates, endless scrolling gets old fast. `TagBookmarkBar` and `UserTagsService` span **11 resource classes** (identities, skills, MCPs, toolkits, harnesses, gateways, proxy nodes, templates, sessions, secretaries, and workspaces), allowing up to 32 tags per item and surfacing the active and 8 most frequent tags along the top bar like Chrome bookmarks, with the rest tucked cleanly into an overflow menu. Best of all: **every personal tag lives strictly in a private local sidecar (`~/.hikoo/user-tags.json`) and never mutates adopted Marketplace templates or skill source files**, keeping your Git diffs spotless and future package updates conflict-free.
- **5-minute LRU background view cleanup**: Desktop shells with lots of embedded views love leaking memory over a long workday. `EmbeddedViewManager` (`views.ts`) enforces three crisp rules: the instant a view moves to the background, `setBackgroundThrottling(true)` kicks in alongside a hide event to halt pointless renders; aside from the exempt main workbench and actively busy views declaring `keepAlive`, at most **2 recent inactive views** stay resident; anything beyond that sitting idle for **5 minutes** (checked every 60 seconds) saves its route anchor and tears down cleanly, rebuilding seamlessly when you switch back.

Building As AI Has Written was never about asking terminal power users to abandon their command line for a walled garden. Just the opposite: we wanted to carry the best parts of the CLI world—your muscle memory, custom commands, and clean isolation—straight into a workbench capable of running a dozen AIs side by side.

If you've already built up a stash of `.claude/commands` or multi-account setups, [download As AI Has Written](/download/) and open one of your existing repos—odds are your favorite old commands are already waiting in the `/` menu.
