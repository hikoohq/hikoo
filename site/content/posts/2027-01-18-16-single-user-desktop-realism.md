---
slug: 16
hidden: true
date: 2027-01-18
kind: article
category: social
reading_min: 8
title_zh: "单人桌面端现实主义：为什么清零 1,172 条告警、用内核沙箱锁边界，却坚决砍掉伪防御？"
title_en: "Single-User Desktop Realism: Why We Cleared 1,172 Alerts and Built Kernel Sandboxes, Yet Cut Security Theater"
summary_zh: "分享希可工作室在自用打磨《如 AI 所书》时沉淀出的安全工程观「单人桌面端现实主义」：公开零遥测与 7 类可关闭出网清单，用 macOS Seatbelt、Linux Bubblewrap 与 socat 端口桥接锁死内核边界，硬把全 8 仓 1,172 条依赖告警清到 0，同时果断砍掉把桌面变牢笼的自我感动式伪防御。"
summary_en: "How Hikoo Studio arrived at 'Single-User Desktop Realism' while building As AI Has Written for ourselves: zero telemetry with a transparent 7-category outbound list, OS kernel sandboxes via macOS Seatbelt, Linux Bubblewrap, and socat port bridges, burning down all 1,172 dependency alerts across 8 repos to zero, and ruthlessly cutting security theater that turns a desktop workbench into a cage."
---

每次跟做开发的朋友聊起我们希可工作室 6 个人平时怎么干活——主力电脑上常年挂着七八个能写代码、能跑单测、能装依赖、还能连网的 AI 席位——对方听完的第一反应往往不是「好酷」，而是下意识护住自己的笔记本：「你们真敢让这么多 AI 直接跑在本机上？万一哪个模型抽风把 `~/.ssh` 读了、把隔壁仓库改乱了，或者手滑清了家目录怎么办？」

可反过来想，如果为了显得「绝对安全」，把一个桌面研发工作台做成走一步弹三次审批、连自己起个本地终端都要反复点确认的卡顿牢笼，那不用等到出安全事故，开发者用半天就会把它卸掉。

过去很长一段时间里，我们每天拿[《如 AI 所书》](/as-ai-has-written/)写代码、跑回归、做发版，在这个矛盾上反复拉扯，最后沉淀出一条很朴素的工程观。我们在团队内部叫它——**「单人桌面端现实主义」**。

说白了就两句话：**把真能酿成研发事故的硬边界交给操作系统内核和实打实的工程死守；把那些照搬公网 SaaS 模板、只用来感动自己的伪防御果断砍掉。**

## 一、先把底牌摊在明面上：零遥测、凭据外置与 7 类透明出网白名单 {#transparent-network-and-zero-telemetry}

做本地优先的桌面软件，安全感的第一步不是吹嘘多高深的加密算法，而是别在用户眼皮底下偷偷联网干活。

翻开开源仓库里的 `PRIVACY.md`，第一段就立了底线：**Hikoo 零分析 SDK、零埋点遥测。** 你在《如 AI 所书》里建的身份、项目组、会话历史和工作区配置，全明明白白留在开放目录 `~/.hikoo`（或你自己通过 `HIKOO_HOME` 指定的路径）里，随时可以用编辑器直接打开看。

但真正碰不得的敏感凭据——Vault 保险箱（`vault.json`、`vault.key`）和桌面主壳通信密钥（`daemon-host.json`）——被强制隔离到操作系统专属的应用私有目录里（macOS 落在 `~/Library/Application Support/Hikoo/private/<tag>`，Linux 在 `$XDG_STATE_HOME/hikoo/private/<tag>`，Windows 在 `%LOCALAPPDATA%\Hikoo\private\<tag>`）。底座代码甚至写了硬断言：只要检测到私有凭据目录解析进了 `~/.hikoo` 内部，守护进程直接报错拒启，防止你备份或分享配置时不小心把私钥一起打进压缩包。

至于程序自己什么时候会出网，`PRIVACY.md` 把全部 **7 类可能出网的场景**（含更新检测与下载、代理核安装与测速等共 8 条明细）一条不落摊在桌面上，并且给了界面开关或环境变量让你随时掐掉：

| 出网场景 | 触发时机与去向 | 发送内容 | 关闭或接管方式 |
| --- | --- | --- | --- |
| 市集安装计数 | 从市集装完某项后发一次 `POST` | 仅 URL 路径里的条目 ID，无账号与设备信息 | 设置页关闭，或设 `HIKOO_DISABLE_INSTALL_PING=1` |
| 更新检查与下载 | 启动后检查、手动点下载才拉包 | 应用代号、版本、通道、系统与架构 | 设 `HIKOO_DISABLE_UPDATE_CHECK=1` 关启动检查 |
| 市集目录刷新 | 主动浏览或刷新市集开源仓 | 普通 Git 请求 | 设 `HIKOO_MARKET_REPO` 直接读本地 Git 克隆 |
| 市集账号与评测 | 仅在登录、发布或提交评测时 | 登录态与你明确勾选提交的材料 | 设 `HIKOO_MARKET_ORIGIN` 指向自定义源 |
| 问题反馈 | 仅在你主动点击提交反馈时 | 文字、已打码截图与可选脱敏诊断 | 设 `HIKOO_FEEDBACK_ENDPOINT` 覆盖，或离线导出 |
| Xray 代理核 | 启用加密代理并手动点安装时 | 从 GitHub 官方 Release 拉对应压缩包 | 用普通 HTTP/SOCKS 或直连时绝不触发 |
| 代理节点测速 | 仅在你点「测试节点」时 | 经该节点发空请求到 `gstatic.com/generate_204` | 不点不发 |

除此之外的模型接口和外部渠道流量，全是你自己在[「万径通」](/gate-of-ai/)和「外部渠道」里显式配置的目标，Hikoo 不会在背后多夹带哪怕一个统计包。

## 二、提示词管不住 AI 的手：macOS Seatbelt + Linux Bubblewrap 内核级硬边界 {#kernel-level-workspace-sandbox}

早期我们也试过在项目组员工手册里反复叮嘱 AI：「只许改当前工作区，不许碰外面目录。」但实战很快打了脸：模型上下文一长、排错一上头，随手就能去读 `~/.ssh` 或者顺手改穿隔壁仓库的文件。**靠提示词做安全边界，就像在工地门口贴张「请勿入内」的 A4 纸——完全防不住犯迷糊的 Agent。**

于是我们在 `harness-workspace-sandbox.ts` 和 `harness-linux-sandbox.ts` 里，把这套边界沉进了操作系统内核：**macOS 走 Seatbelt（`/usr/bin/sandbox-exec`），Linux 走 Bubblewrap（`bwrap --die-with-parent --unshare-pid`）**。只要会话跑在受控工作区档位下，越界写入还没碰到磁盘就会被内核拍回 `EPERM`。具体抠细了四个最容易踩坑的地方：

1. **写隔离默认全封，机密读边界精准挖空**：默认拒绝整机写入，仅放行工作区、显式批准路径、引擎必需状态目录与临时目录；读边界严密封锁 `vault.key`、`vault.json`、`daemon-host.json`、`daemon.json`、`~/.ssh`、`~/.aws`、其他成员密钥、普通成员对 `~/.hikoo/secretary` 的访问，以及非首席秘书对其他秘书工作区的读取。在 Linux 上，被屏蔽的目录树直接用 `--tmpfs` 覆盖遮罩，单文件用 `--ro-bind /dev/null <路径>` 置空；在 macOS 上，Seatbelt 额外叠加 `(deny lsopen)(deny user-preference-write)(deny appleevent-send)`，堵死借 AppleEvents 或启动服务绕出沙箱的路子。
2. **专门盯防「Git 钩子提权」后门**：工作区本身允许 AI 写代码，但如果 AI 趁机篡改工作区里的 `.git/config` 或往 `.git/hooks/pre-commit` 里塞脚本，等人类开发者回自己终端敲一句 `git commit`，恶意命令就会在沙箱外以完整权限执行。沙箱构建时会递归扫描主仓库、关联 Git Worktree 以及嵌套 `.git/modules/**`，把每一层的 `config`、`config.worktree` 和整个 `hooks/` 单独钉死为**只读禁写**，同时保护 `.hikoo` 工作区元数据与锁文件防篡改。
3. **Linux `--unshare-net` 下的 Unix Socket + `socat` 按端口精确放行**：日常联调经常需要 AI 访问本机 `3000` 端口的 dev server 和代理端口，但又不想让它顺手扫遍本机 Redis 或内网服务。Linux 开启 `bwrap --unshare-net` 彻底隔离网络命名空间后，宿主机按批准端口在私有临时目录逐一拉起 Unix Domain Socket（`p-<port>.sock`）转发到宿主机 `127.0.0.1:<port>`，只读挂载进沙箱，再由容器内启动脚本自动拉起 `socat` 把每个端口精准映射回容器内 `127.0.0.1`。会话结束，整组桥接和 socket 随租约自动销毁，不留垃圾。
4. **10 类包管理器缓存自动改道 + CLI 组普通终端一键享同款沙箱**：写隔离最容易搞崩开发体验的是「一跑 `npm install`、`cargo test`、`uv sync` 就因写不了 `~/.npm` 或 `~/.cargo` 报错」。我们自动把 `npm_config_cache`、`YARN_CACHE_FOLDER`、`BUN_INSTALL_CACHE_DIR`、`GOCACHE`、`GOMODCACHE`、`GOPATH`、`CARGO_HOME`、`GRADLE_USER_HOME`、`PIP_CACHE_DIR`、`UV_CACHE_DIR` 这 **10 类缓存变量**重定向进工作区的 `.hikoo/cache/<工具名>`，依赖照装、家目录纹丝不动。更顺手的是，在《如 AI 所书》左侧栏的 **CLI 组**里，哪怕你开的是一格普通本地 Shell，只要勾一下「工作区隔离」，后台就会套上完全同一套 OS 内核沙箱——拿来试跑陌生开源脚本特别踏实。

## 三、不写 ignore 敷衍：把全 8 仓 1,172 条依赖告警硬清到 0 {#clearing-1172-dependency-alerts}

此前我们全 8 个开源仓在供应链扫描里积攒了 **1,172 条依赖安全告警**，大部分来自旧大版本 Electron 的传递依赖和 `tar 7` 归档链。

当时有个很省事的诱惑：写一串 `ignore` 规则、注释一句「桌面端不暴露公网」就能把红字盖住。但自己天天面对那一千多条红字实在别扭，以后真出严重漏洞反而会被噪音淹没。于是我们老老实实停下新花活，全 8 仓拉齐升级：把桌面壳基座从 Electron `45.5.0` 升到 **`45.8.2`**，把归档链从 `tar 7` 升到 **`8.1.12`**，删掉一批冗余直接依赖，逐仓重锁 `pnpm-lock.yaml` 并跑完回归测试，实打实把 **1,172 条告警清零至 0**。

## 四、为什么坚决砍掉「伪防御」：单人桌面端不是公网多租户 SaaS {#cutting-security-theater}

做完「加法」，更考验定力的是「减法」。我们代码合入前都会跑一轮多模型盲审，终审坐着两位跑 `DeepSeek-V4.1-Flash-1214` 的**双常识裁判（大肥鱼 / 中肥鱼）**，铁律就一句：**「能复现 ≠ 有道理」**。

审查员 AI 有个通病，总爱把单人本地桌面端当成公网百万租户 SaaS 来审——动不动建议在同 UID 本地 `127.0.0.1` 回环上叠加多层令牌轮换，或在用户自己勾选打开的本机 Shell 里强加关不掉的二次确认框。双常识裁判帮我们把这些「自我感动式伪防御」一刀一刀砍干净了：在单人桌面端威胁模型里，如果恶意程序已经拿到你当前 UID 的任意代码执行权，把同 UID 回环包成洋葱根本防不住入侵，只会拖慢性能、把代码写烂、把正常用户烦跑。

| 维度 | 死守的真硬边界 | 果断砍掉的伪防御 |
| --- | --- | --- |
| 网络暴露面 | 网关与守护进程默认只听 `127.0.0.1` 回环，外部 MCP 默认关闭（opt-in） | 对同 UID 本地回环硬套多层令牌轮换 |
| 进程与写隔离 | macOS Seatbelt / Linux `bwrap` 内核写锁、机密读遮罩与 `.git/hooks` 禁写 | 靠提示词念经，或在用户勾选的 Shell 里弹关不掉的二次确认 |
| 凭据保存 | Vault 与主机令牌强隔离在 `~/.hikoo` 之外的 OS 私有目录 | 把密钥放配置目录里再搞一套脆弱混淆 |
| 供应链债务 | 升级 Electron `45.8.2`、`tar 8.1.12` 彻底清零 1,172 条告警 | 写满屏 `audit-ignore` 假装安全 |

## 五、坦白局：当前沙箱的真实边界在哪里 {#honest-sandbox-boundaries}

既然讲现实主义，现在的短板也得摊开说清楚：

1. **Windows 平台目前没有对等内核写沙箱**：OS 级文件写隔离现阶段覆盖 macOS 与 Linux；Windows 下受控工作区会透明降级为依赖引擎权限与代理层约束。
2. **外部桌面 GUI 应用无法套 CLI 进程沙箱**：驱动独立桌面端 AI 应用时无法从外层包 `sandbox-exec` 或 `bwrap`，启动前会明确告知当前边界。
3. **macOS 不支持嵌套 Seatbelt**：极少数内部自启 Seatbelt 的外部 CLI 触发冲突时，探针会给出清晰提示并切由外层代理兜底，绝不假装生效。
4. **Linux 网络命名空间依赖 `bwrap` 与 `socat`**：宿主机缺 `socat` 或使用需宿主回连的 OpenCode v1 时，文件隔离照常生效，网络与本机端口退回代理层约束。

好工具的安全感，从来不是靠满屏吓人的审批弹窗堆出来的，而是关上设置页后，你知道它**不偷跑流量、不乱碰私钥、不让 AI 写穿工作区，也不拿没道理的繁文缛节打断心流**。欢迎[下载《如 AI 所书》](/download/)亲自试试（像[「万径通」](/gate-of-ai/)这类模块如果需要单用，也能单独装独立小窗），所有沙箱源码和 `PRIVACY.md` 都在[开源仓](https://github.com/hikoohq/hikoo)里明码放着，欢迎懂行的朋友来翻代码挑刺。

<!-- lang:en -->

Whenever we tell developer friends how the six of us at Hikoo Studio actually work day to day—seven or eight AI seats permanently parked on our main laptops, writing code, running unit tests, installing dependencies, and hitting the network—their first reaction is rarely "that's cool." It's clutching their own MacBook and asking: "You really let that many AIs run straight on your local machine? What if one hallucinates, reads `~/.ssh`, trashes the repo next door, or wipes your home directory?"

Flip it around, though. If you chase the illusion of "absolute safety" by turning a local dev workbench into a sluggish cage that pops three approval dialogs per step—even asking you to double-confirm before launching your own local terminal—you won't even live long enough to see a security incident. Developers will uninstall it before lunch.

We've spent months building, testing, and releasing software every single day inside [As AI Has Written](/as-ai-has-written/), pulling back and forth on this exact tension. What finally crystallized is a plain-spoken engineering philosophy we call **Single-User Desktop Realism**.

It comes down to two sentences: **hand the hard boundaries that can actually cause real engineering disasters to the OS kernel and real engineering rigor; ruthlessly cut the SaaS-template security theater that only exists to make auditors feel good.**

## 1. Putting Our Cards on the Table: Zero Telemetry, Externalized Secrets, and 7 Outbound Categories {#transparent-network-and-zero-telemetry}

For local-first desktop software, trust doesn't start with bragging about fancy cryptography. It starts with not quietly phoning home behind the user's back.

Open `PRIVACY.md` in our open-source repo and the baseline is right in paragraph one: **zero analytics SDKs, zero telemetry.** Your identities, project groups, session histories, and workspace configs in As AI Has Written live plainly in `~/.hikoo` (or wherever you point `HIKOO_HOME`), ready to inspect in any text editor.

Actual secrets, however—the Vault (`vault.json`, `vault.key`) and the desktop-to-daemon host key (`daemon-host.json`)—are forced out into OS-native application-private directories (`~/Library/Application Support/Hikoo/private/<tag>` on macOS, `$XDG_STATE_HOME/hikoo/private/<tag>` on Linux, `%LOCALAPPDATA%\Hikoo\private\<tag>` on Windows). The core even enforces a hard startup assertion: if the private secret directory ever resolves inside `~/.hikoo`, the daemon refuses to boot, so backing up or sharing your config folder can never accidentally zip up your private keys.

As for when the app itself touches the network, `PRIVACY.md` lays out all **7 outbound categories** (8 specific paths including update checks/downloads and proxy core installs/speed tests) in plain sight, each with a UI switch or environment variable so you can shut it off or reroute it anytime:

| Outbound Category | Trigger & Destination | What Gets Sent | How to Disable or Override |
| --- | --- | --- | --- |
| Marketplace install ping | One `POST` after installing an item from Marketplace | Item ID in the URL path only—no account or device info | Toggle off in Settings, or set `HIKOO_DISABLE_INSTALL_PING=1` |
| Update check & download | Check on launch; binary downloaded only when you click download | App code, version, channel, OS, and CPU arch | Set `HIKOO_DISABLE_UPDATE_CHECK=1` to skip startup checks |
| Marketplace catalog refresh | Only when you browse or refresh the open catalog repo | Standard Git requests | Set `HIKOO_MARKET_REPO` to read a local Git clone |
| Marketplace account & evals | Only when signing in, publishing, or submitting an evaluation | Session state and the materials you explicitly select | Set `HIKOO_MARKET_ORIGIN` to a custom origin |
| Feedback submission | Only when you explicitly submit feedback | Message text, redacted screenshots, and optional scrubbed diagnostics | Set `HIKOO_FEEDBACK_ENDPOINT`, or export an offline bundle |
| Xray proxy core | Only when enabling encrypted proxies and clicking install | Downloads the matching official GitHub Release archive | Never triggered when using direct connections or plain HTTP/SOCKS |
| Proxy latency probe | Only when you click "Test Node" | Empty request through that node to `gstatic.com/generate_204` | Never fires unless clicked |

Every other model API call or messaging connection goes strictly to endpoints you explicitly configured in [Gate of AI](/gate-of-ai/) and External Channels—Hikoo never smuggles a single hidden tracking ping alongside them.

## 2. Prompts Won't Hold Back a Confused AI: macOS Seatbelt + Linux Bubblewrap Hard Boundaries {#kernel-level-workspace-sandbox}

Early on, we tried scolding our AIs in project handbooks: "Only edit the current workspace; never touch anything outside." Reality humbled us fast. Once a context window grows long and debugging heats up, an agent will casually peek at `~/.ssh` or wander into the repo next door. **Enforcing security boundaries with prompts is like taping a "Please Do Not Enter" sheet of paper onto a construction site—it won't stop a spacey agent for a second.**

So in `harness-workspace-sandbox.ts` and `harness-linux-sandbox.ts`, we pushed the boundary down into the OS kernel: **Seatbelt (`/usr/bin/sandbox-exec`) on macOS, and Bubblewrap (`bwrap --die-with-parent --unshare-pid`) on Linux**. Whenever a session runs in controlled-workspace mode, an out-of-bounds write gets slapped back with `EPERM` by the kernel before a single byte hits disk. We sweated four traps that usually ruin sandboxes in practice:

1. **Default-deny writes, surgically masked secret reads**: All host writes are denied by default except the workspace, explicitly approved paths, required engine state dirs, and temp dirs. Read boundaries seal off `vault.key`, `vault.json`, `daemon-host.json`, `daemon.json`, `~/.ssh`, `~/.aws`, other members' credentials, regular-member access to `~/.hikoo/secretary`, and cross-secretary workspace reads for non-chief secretaries. On Linux, blocked trees are shadowed with `--tmpfs` and individual files are zeroed with `--ro-bind /dev/null <path>`. On macOS, Seatbelt adds `(deny lsopen)(deny user-preference-write)(deny appleevent-send)` to shut down escapes via AppleEvents or Launch Services.
2. **Locking down the Git-hook privilege escalation trick**: An agent has to write inside the workspace, sure—but if it edits `.git/config` or slips a script into `.git/hooks/pre-commit`, the next time a human runs `git commit` outside the sandbox, that payload executes with full host privileges. When building the sandbox, Hikoo recursively walks the main repo, linked Git worktrees, and nested `.git/modules/**`, pinning every layer's `config`, `config.worktree`, and entire `hooks/` directory as **read-only**, while also protecting `.hikoo` workspace metadata and lockfiles from tampering.
3. **Per-port precision under Linux `--unshare-net` via Unix sockets + `socat`**: Real debugging often needs an agent to hit a local dev server on port `3000` or your local proxy—without letting it scan your local Redis or LAN services. With `bwrap --unshare-net` severing the network namespace, the host spins up one Unix domain socket (`p-<port>.sock`) per approved port inside a private temp dir forwarding to host `127.0.0.1:<port>`, bind-mounts it read-only into the sandbox, and launches an in-sandbox `socat` wrapper mapping each port cleanly back onto container `127.0.0.1`. When the session ends, the entire bridge and socket set tears down automatically with the lease.
4. **Auto-redirecting 10 package-manager caches + one-click sandboxing for regular CLI shells**: Nothing breaks write isolation faster than `npm install`, `cargo test`, or `uv sync` crashing because `~/.npm` or `~/.cargo` isn't writable. We automatically redirect **10 cache variables**—`npm_config_cache`, `YARN_CACHE_FOLDER`, `BUN_INSTALL_CACHE_DIR`, `GOCACHE`, `GOMODCACHE`, `GOPATH`, `CARGO_HOME`, `GRADLE_USER_HOME`, `PIP_CACHE_DIR`, and `UV_CACHE_DIR`—straight into `<workspace>/.hikoo/cache/<tool>`. Packages install normally; your home directory stays spotless. Even better, in the left sidebar's **CLI Group**, even a plain local shell gets the exact same OS kernel sandbox with one checkbox ("Workspace Isolation")—incredibly reassuring when test-driving unfamiliar open-source scripts.

## 3. No Audit-Ignore Shortcuts: Burning 1,172 Dependency Alerts Across 8 Repos Down to Zero {#clearing-1172-dependency-alerts}

Across our eight open-source repositories, supply-chain scanners had piled up **1,172 dependency security alerts**—most coming from transitive packages under an older Electron major and the `tar 7` archive chain.

There was an easy temptation: drop in a pile of `ignore` rules, leave a comment saying "desktop app, not exposed to the public internet," and hide the red wall. Staring at a thousand-plus red alerts every day felt wrong, though—and worse, when a genuine critical vulnerability eventually lands, it gets drowned in noise. So we paused shiny features and did the unglamorous work across all 8 repos: upgraded the desktop shell from Electron `45.5.0` to **`45.8.2`**, moved the archive chain from `tar 7` to **`8.1.12`**, pruned redundant direct dependencies, re-locked every `pnpm-lock.yaml`, ran full regressions, and burned **all 1,172 alerts cleanly down to 0**.

## 4. Why We Ruthlessly Cut Security Theater: A Single-User Desktop App Is Not Multi-Tenant SaaS {#cutting-security-theater}

Adding real defenses is hard; saying "no" to fake ones takes even more discipline. Before merging code, we run multi-model blind reviews judged at the end by our **dual common-sense arbitrators (Big Fatfish / Fatfish)** running `DeepSeek-V4.1-Flash-1214`, bound by one iron rule: **"Reproducible does not mean reasonable."**

AI code reviewers share an occupational hazard: they love auditing a single-user local desktop app as if it were a million-tenant public SaaS. They will earnestly propose multi-layer token rotation over same-UID `127.0.0.1` loopback, or undismissable confirmation modals inside a local shell the user explicitly enabled. Our dual arbitrators helped us slice away every layer of that self-congratulatory theater. Under a single-user desktop threat model, if malware already has arbitrary code execution under your current UID, wrapping same-UID loopback in five layers of onion ceremony won't stop anything—it just slows things down, rots the codebase, and drives normal users away.

| Dimension | Hard Boundaries We Defend | Security Theater We Cut |
| --- | --- | --- |
| Network exposure | Gateway and daemon bind `127.0.0.1` loopback by default; external MCP is strictly opt-in | Multi-layer token rotation over same-UID local loopback |
| Process & write isolation | macOS Seatbelt / Linux `bwrap` kernel write locks, secret read masking, and read-only `.git/hooks` | Begging in prompts, or forcing un-disableable confirmation modals inside user-enabled shells |
| Credential storage | Vault and host keys strictly isolated in OS-private dirs outside `~/.hikoo` | Leaving keys inside the config folder wrapped in brittle obfuscation |
| Supply-chain debt | Upgrading to Electron `45.8.2` and `tar 8.1.12` to clear all 1,172 alerts | Burying real debt under walls of `audit-ignore` |

## 5. Honest Disclosure: Where Our Sandbox Stops Today {#honest-sandbox-boundaries}

If we're going to talk realism, we owe you the current gaps upfront too:

1. **No equivalent kernel write sandbox on Windows yet**: OS-level filesystem write confinement currently covers macOS and Linux. On Windows, controlled workspaces degrade transparently to engine-level permissions and proxy-layer constraints.
2. **External desktop GUI apps can't wear a CLI process sandbox**: When driving standalone desktop AI apps, we cannot wrap them externally in `sandbox-exec` or `bwrap`, and Hikoo tells you that explicitly before launch.
3. **macOS does not support nested Seatbelt**: If a rare external CLI tries to initialize its own Seatbelt profile inside ours and conflicts, our probe reports it clearly and falls back to outer proxy enforcement—never silently pretending isolation is active.
4. **Linux network isolation requires `bwrap` and `socat`**: If the host lacks `socat`, or when running OpenCode v1 (which requires host callbacks), filesystem isolation still holds while network and localhost ports fall back to proxy-layer controls.

Real peace of mind in a developer tool never comes from drowning you in scary approval dialogs. It comes from closing the settings panel and knowing it **doesn't phone home behind your back, doesn't touch your private keys, won't let an AI write past the workspace, and won't shatter your flow with pointless ceremony**. Go ahead and [download As AI Has Written](/download/) to try it yourself (and if you only want a standalone module like [Gate of AI](/gate-of-ai/), you can install it on its own too). Every line of our sandbox code and `PRIVACY.md` is right there in the [open-source repository](https://github.com/hikoohq/hikoo)—sharp eyes and tough critiques are always welcome.
