---
slug: 5
hidden: true
date: 2026-12-31
kind: article
category: social
reading_min: 7
title_zh: "2026 最后一天，把收尾活交给微信里的猫猫秘书，你去跨年吧"
title_en: "On the Last Day of 2026, Hand the Wrap-Up to Your WeChat Neko Secretary and Go Celebrate the New Year"
summary_zh: "2026 年最后一天，出门吃跨年饭、看零点倒数时，怎么放心把收尾活交给电脑上的 AI 团队？拆解《如 AI 所书》的多秘书与首席治理（6 大权限域、100+ 受控动作、安全元锁 Meta-Lock、审批前改字、工具自发现增配与 prepare_restart 自主重启恢复）、9 大外部消息渠道远程触达与敏感路径外发防火墙，顺带聊聊怎么把 2026 的家当无损带进 2027。"
summary_en: "On the final night of 2026, how can you leave year-end wrap-up tasks running on your computer while you go out for dinner and countdowns—without worrying your AI will go rogue? Inside As AI Has Written's Multi-Secretary & Chief Governance (6 permission domains, 177 controlled actions, hardcoded Meta-Lock, edit-before-approve, self-service tool installation, prepare_restart recovery), 9 external messaging channels with a strict sensitive-path outbound firewall, and carrying your entire 2026 local ~/.hikoo setup cleanly into 2027."
---

今天是 2026 年的最后一天。

每年到这个节点，写代码的人心里多少有点纠结：晚上约了朋友吃跨年饭、看零点倒数，电脑上却还挂着几个年底收尾活——上线前最后一轮回归、漏补的变更文档、或一个跑了半截的修补分支。留下来加班太惨，合盖走人又心里发毛。

其实完全可以换个活法：把收尾清单交给家里电脑上的项目组，让你的猫猫秘书在后台替你盯着。火锅刚下毛肚，手机轻轻一震，微信或 Discord 里弹来一条极简播报——项目组刚跑完最后一轮回归，但在合入预发分支前按规矩停下来等你拍板。你单手瞄一眼截图和改动摘要，顺手点下「批准」，收起手机继续举杯倒数，剩下的交接和收口让团队自己跑完。

前两篇聊了工作台日常四档换挡，也拆了项目组无人值守自愈引擎。今天跨年，正好讲清这最后一块拼图：**人离开电脑桌出门去玩时，我们靠什么确保手机里的秘书既管得住场面，又绝不会在你没看见的时候越权乱来？**

## 一、敢放手给秘书管事，因为权责全写死在代码里 {#chief-governance-hard-locks}

很多人一听让 AI 秘书管项目组、装插件、发群消息，第一反应是心里打鼓：万一我吃火锅时它自己改权限、乱删分支怎么办？

我们自己比谁都怕翻车，所以给秘书上了 **「多秘书与首席治理（Chief Governance）」**——不是靠提示词哄 AI 听话，而是直接写死在权限与执行层里的硬锁：

- **多秘书主副协作 + 唯一首席移交**：你可以养多位不同性格的秘书，单个项目组支持配一位**主责秘书**加多位**副秘书**；但全局同时只有**唯一一位首席秘书**（支持平滑移交）。像渠道配置、插件启停回滚、接力会话、应用重启这类全局动作，**副秘书压根无权调用**，全部收口由首席负责。
- **6 大权限域 + 100+ 受控动作（精确 177 项），默认只开一半**：**默认开启** 3 个低险域——个人与偏好（`selfAndPreferences`）、项目组事务（`groupOperations`）、知识与归档（`knowledgeAndArchive`）；**默认关闭** 3 个高险域——工作区与代码仓库（`workspaceAndRepos`）、AI 底座与工具（`aiInfraAndTooling`）、渠道与插件（`channelsAndPlugins`，仅首席可用）。没开开关的域，秘书连列表都看不到。
- **三档审批 + 安全元锁（Meta-Lock）**：信任度可在 **全人工（`manual`）**、**常规自动（`auto-routine`）**、**全自动（`auto-all`）** 三档自由切。最硬的一道闸是 **安全元锁（Meta-Lock）**：源码写死禁止秘书修改自己的权限开关和审批档位（一旦越线直接抛 `SECRETARY_META_LOCKED` 拒绝），调档位永远只能由你在桌面设置里亲手拨动。
- **审批前现场改字 + 高权组队自动降回人工**：即便开了全自动，只要组长递交的组队方案里给任何席位申请了高权执行模式，系统都会**强制降回人工审批**，绝不让 AI 自批提权。平时待发群消息审批卡还支持你**批准前就地改字**——随手把“今晚发版”改成“跑完回归合进预发，明天我再发”，改完一点批准原样送进群。

长任务跨夜时最常遇到的两个坎，也都有现成闭环：

- **工具自发现增配闭环**：组里干活发现缺某个 MCP 或 Skill，成员报给组长 → 组长 `@` 秘书 → 秘书先查本机已装工具库，没装就去市集检索，拿着 `id`、`version` 与 40 位 `commit` 调 **`market.preview`** 做安全与冲突预检，取得 **64 位 `previewId`** 后附理由提交 `market.install` 审批 → 你确认装好后挂载到目标席位并通知组长重启生效。
- **跨日记忆与 `prepare_restart` 自主重启**：秘书的人格和说话脾气落在 `SOUL.md`（上限 32 KiB），平时和你磨合出的习惯——比如“汇报先讲结论别超五行”“节假日只合预发不直接推线上”——会持续沉淀在 `MEMORY.md`，全为开放可读的纯 Markdown，不用每次重开会话反复叮嘱。如果中途需要升级或重启应用，首席秘书还能先调 **`prepare_restart`** 写好交接说明与待续盯的项目组清单，重启回来自动读回恢复上下文，无缝接续不失忆。

## 二、9 大外部消息渠道：吃着跨年饭也能随手遥控 {#nine-external-channels}

有了这套治理底座，通过开源插件仓 **[market-of-ai](https://github.com/hikoohq/market-of-ai)** 按需挂载 **9 大外部消息渠道**，手机立刻变成顺手的遥控器：

| 生态分类 | 已支持渠道 | 关键亮点与提醒 |
| --- | --- | --- |
| **国内与亚太办公** | **微信（个人扫码）**、**飞书（Lark）**、**钉钉（DingTalk）**、**企业微信（WeCom）** | 微信个人扫码几秒直连最顺手；办公套件走官方机器人/应用凭据 |
| **开发者与社群** | **Telegram**、**Discord**、**Slack** | **Discord 原生带「批准 / 拒绝」交互按钮**，点一下直接过审批（底层细节留给后续专篇细拆） |
| **移动即时通讯** | **LINE**、**WhatsApp** | **诚实提醒**：WhatsApp 基于 Baileys 走非官方 Web 协议，采用 `GPL-3.0-only` 许可，存在官方条款限制与**封号风险**，请务必谨慎评估、切勿拿主力大号冒险 |

路由守三条铁律：**一外部账号最多绑一位秘书**（绝不抢答）；**一位秘书可同时照看微信、飞书、Discord**，共用同一份记忆；**外部消息只进 1 对 1 秘书私聊**，绝不向研发群灌水。

出门验收页面截图或报表也省心：只要秘书回复里用 Markdown 贴了本机绝对路径的图片（自动跳过代码块里的示例语法），系统会自动抽取并作为渠道图片推到你手机上。同时我们在外发口横了一道极其死板的 **敏感路径防火墙**：

- 仅放行秘书工作区、附件与受管项目目录内的常规文件（上限 10 MiB、`O_NOFOLLOW` 拒软链绕过、验图片魔数）；
- 硬拦截家目录下的 `.ssh`、`.aws`、`.gnupg`、`.kube`、`.docker`、`.npmrc`、`.netrc`、`.git-credentials`、`Library/Keychains`，拦截 `~/.hikoo` 里的 `vault`/`secrets`/`channels`/`gateways`/`identities`/`runtime`，拦截 `/etc`、`/System`，更硬拦截一切 `.env`（仅放行 `.env.example`/`.sample`/`.template` 等样例）、私钥及 `.pem`/`.key`/`.p12`/`.pfx` 证书文件。

## 三、把 2026 的家当完整带进 2027 {#carry-2026-into-2027}

跨年复盘最怕一件事：辛苦攒了一整年的提示词、记忆、工具组合和文档全锁在某个云端黑盒里，换个工具就得重头再来。

在《如 AI 所书》里，你 2026 年攒下的全部家当——`SOUL.md`、`MEMORY.md`、在 **[命途](/path-of-ai/)** 养熟的身份、在 **[AI之手](/hand-of-ai/)** 折好的工具包、项目组编号文档与本地 Markdown 知识库——**整整齐齐存在自己硬盘的开放目录 `~/.hikoo` 里**，零强制账号、零遥测上报。

2027 年无论哪家实验室又掏出多猛的新一代模型，你都不用搬家，给熟面孔换颗更强的内核，2026 年攒下的人格、规矩、工具组合和老文档原封不动一起升级。甚至哪天你想把其中某一环换成自己写的小工具，`~/.hikoo` 的开放目录规范（`SPEC.md`）也完全公开透明，数据始终稳稳攥在你自己手里。

## 跨年坦白局，祝大家 2027 快乐！ {#new-years-eve-confessions}

照例先交代两处实在边界：一是手机远程指挥依赖你家里或工位上跑着《如 AI 所书》的电脑保持开机联网（合盖深度休眠或断网需等重连）；二是手机端最适合看汇报、看截图和一键批准/拒绝，逐段精改大方案还是桌面端最趁手（再次提醒 WhatsApp 为非官方 `GPL-3.0-only` 协议，存在封号风险）。

回看 2026 年底，我们 6 个昼伏夜出的朋友第一次把内部磨了半年的工具开源出来，收到大家一条条真心的 Issue、PR 和建议，心里特别踏实。今晚就别再盯着终端改 Bug 啦——把收尾活交代给微信里的猫猫秘书，放心去吃顿热腾腾的跨年饭吧！节后随时来 [下载页](/download/) 或 [GitHub（hikoohq/hikoo）](https://github.com/hikoohq/hikoo) 抱一份回家折腾，右下角 **「提反馈」** 浮窗一直亮着等你。

希可工作室 6 人小团队，祝每一位 Vibe Coder：

**2026 平安收官，2027 吃好睡好，少踩怪坑，代码尽量一遍过！跨年快乐，咱们新一年见！**

<!-- lang:en -->

Today is the final day of 2026.

Every year around this exact hour, developers wrestle with the same dilemma: you've got New Year's Eve dinner and midnight countdown plans with friends, yet a few year-end wrap-up tasks are still sitting on your desk—one last pre-release regression pass, a missing changelog note, or a half-finished hotfix branch. Staying late to babysit terminals feels miserable; slamming the laptop shut feels reckless.

There's a better way to spend tonight: hand that checklist to the project group running on your computer at home, and put your Neko secretary on watch in the background. Right as the hotpot starts bubbling, your phone buzzes softly with a crisp WeChat or Discord update—the squad just finished the final regression run and paused right before merging into staging, waiting for your sign-off. You glance at the screenshot and diff summary one-handed, tap **Approve**, pocket your phone, and raise your glass for the countdown while the team finishes the wrap-up cleanly on its own.

Over the last two posts, we unpacked our four-gear daily workbench and our unattended self-healing project-group engine. For New Year's Eve, here is the final piece of the puzzle: **when you step away from your desk to actually enjoy the night, how do we make sure the secretary in your pocket can hold down the fort—and never overstep while you aren't looking?**

## 1. Why You Can Actually Trust Your Secretary With the Keys: Every Boundary Lives in Code {#chief-governance-hard-locks}

The moment people hear about letting an AI secretary manage project groups, install plugins, or post to team chats, their first instinct is healthy paranoia: *What if it edits its own permissions or deletes branches while I'm out at dinner?*

We're just as paranoid about our own repos. That's why we built **Multi-Secretary & Chief Governance**—not polite prompt nudges asking the model to behave, but hard locks baked straight into the permission and execution layers:

- **Primary + deputy secretaries with one single Chief handover**: You can keep multiple secretaries with different personalities, and any project group can pair one **primary secretary** with multiple **deputy secretaries**. Globally, however, there is only ever **one Chief Secretary** at a time (with smooth handover). Global actions like channel setup, plugin toggles or rollbacks, relay sessions, and app restarts are **completely unavailable to deputies**—everything funnels through the Chief.
- **6 permission domains + 100+ controlled actions (177 exact), half locked off by default**: Three low-risk domains start **enabled by default**—`selfAndPreferences`, `groupOperations`, and `knowledgeAndArchive`; three high-risk domains start **disabled by default**—`workspaceAndRepos`, `aiInfraAndTooling`, and `channelsAndPlugins` (Chief-only). If a domain toggle is off, the secretary can't even see those actions exist.
- **Three approval tiers + hardcoded Meta-Lock**: Dial your trust level freely between **full manual (`manual`)**, **auto-routine (`auto-routine`)**, and **full auto (`auto-all`)**. The hardest gate of all is **Meta-Lock**: the source code unconditionally blocks any secretary from editing its own permission toggles or approval tier (any attempt immediately throws `SECRETARY_META_LOCKED`). Only your own mouse click inside Desktop Settings can move those switches.
- **Edit-before-approve + automatic downgrade on elevated squad plans**: Even in `auto-all` mode, if a Group Lead submits a squad plan requesting elevated execution privileges for any seat, the runtime **forces it back down to manual human approval**—an AI can never approve its own privilege escalation. Better yet, queued group-message approval cards let you **edit the message in place before approving**: tweak "Ship to prod tonight" into "Merge to staging after regression; I'll release tomorrow," tap Approve, and your edited version goes straight to the group.

Two classic stumbling blocks on overnight runs already have end-to-end loops built in:

- **Self-discovery tool installation loop**: Suppose a team member realizes they're missing an MCP or Skill mid-run. Member tells Group Lead → Group Lead `@`-mentions the secretary → secretary checks local tools first, then searches the marketplace, calls **`market.preview`** with exact `id`, `version`, and 40-char `commit` to run security and conflict checks, obtains a **64-char `previewId`**, and submits a `market.install` approval card with its rationale → once you approve, it installs, mounts onto the target seat, and notifies the Group Lead to restart that seat cleanly.
- **Cross-day memory + `prepare_restart` autonomous recovery**: Your secretary's persona and tone live in `SOUL.md` (capped at 32 KiB), while habits learned working alongside you—"lead with conclusions in five lines or less," "only merge to staging on holidays"—accumulate in `MEMORY.md`, all plain readable Markdown so you never repeat yourself across sessions. When an update or app restart is needed mid-run, the Chief Secretary calls **`prepare_restart`** first to save a handoff note and the list of active project groups, then automatically reloads that context right after reboot without losing a step.

## 2. Nine External Messaging Channels: Steer Your Squad Over New Year's Eve Dinner {#nine-external-channels}

With governance nailed down, mount any of **9 external messaging channels** on demand from our open-source plugin repo **[market-of-ai](https://github.com/hikoohq/market-of-ai)**, and your phone becomes a pocket remote control:

| Ecosystem | Supported Channels | Highlights & Honest Notes |
| --- | --- | --- |
| **China & APAC Workplace** | **WeChat (personal QR scan)**, **Lark (Feishu)**, **DingTalk**, **WeCom** | Personal WeChat QR scan connects in seconds; workplace suites use official bot/app credentials |
| **Developers & Communities** | **Telegram**, **Discord**, **Slack** | **Discord ships native interactive Approve / Reject buttons** for one-tap sign-offs (we'll unpack the engineering in a dedicated post) |
| **Mobile Messengers** | **LINE**, **WhatsApp** | **Honest warning**: WhatsApp uses Baileys over the unofficial Web protocol under `GPL-3.0-only`, which carries Terms-of-Service restrictions and **account ban risk**—evaluate carefully and never risk your primary account |

Routing obeys three iron rules: **at most one secretary per external account** (no two bots fighting to reply); **one secretary can watch WeChat, Lark, and Discord simultaneously** with one unified memory; and **external messages land strictly in 1-on-1 secretary DMs**, never flooding your engineering group chats.

Reviewing UI screenshots or reports on the go is effortless too: whenever your secretary's reply includes a Markdown image pointing to a local absolute path (automatically ignoring example syntax inside code blocks), Hikoo extracts it and sends it straight to your phone as a channel image. Standing guard at the outbound door is an uncompromising **sensitive-path firewall**:

- Only regular files inside the secretary workspace, attachments folder, or managed project directories may pass (capped at 10 MiB, `O_NOFOLLOW` blocking symlink escapes, plus image magic-byte verification);
- Hard-blocks `~/.ssh`, `~/.aws`, `~/.gnupg`, `~/.kube`, `~/.docker`, `~/.npmrc`, `~/.netrc`, `~/.git-credentials`, `Library/Keychains`, internal `~/.hikoo` directories (`vault`/`secrets`/`channels`/`gateways`/`identities`/`runtime`), `/etc`, `/System`, and every `.env` file (allowing only sample templates like `.env.example`/`.sample`/`.template`), private keys, and `.pem`/`.key`/`.p12`/`.pfx` certificates.

## 3. Carrying Everything You Built in 2026 Straight Into 2027 {#carry-2026-into-2027}

The worst feeling during a year-end review is realizing a full year of tuned prompts, memory, toolkits, and docs is trapped inside some cloud black box—switch tools and you start from zero.

In **As AI Has Written**, every single asset you built in 2026—`SOUL.md`, `MEMORY.md`, the identities you raised in **[Path of AI](/path-of-ai/)**, the toolkits you curated in **[Hand of AI](/hand-of-ai/)**, your project groups' numbered docs, and your local Markdown knowledge base—sits **neatly on your own drive inside the open `~/.hikoo` directory**, with zero mandatory accounts and zero telemetry.

No matter which lab drops the wildest next-generation model in 2027, you never have to move house. Swap a stronger model core into your familiar teammates, and every habit, rule, toolkit, and document you built in 2026 upgrades right along with them. Even if you decide to replace one piece with your own custom script someday, the `~/.hikoo` directory layout (`SPEC.md`) is completely open and documented—your data stays firmly in your own hands.

## New Year's Eve Honest Notes — and Happy 2027! {#new-years-eve-confessions}

As always, two practical limits worth flagging up front: first, mobile remote control requires the computer running As AI Has Written at home or at your desk to stay powered on and online (if the lid sleeps deeply or Wi-Fi drops, it catches up on reconnect); second, phones shine for summaries, screenshots, and one-tap Approve/Reject decisions, while line-by-line editing of big specs still belongs on desktop (and again, remember WhatsApp uses an unofficial `GPL-3.0-only` protocol with real ban risk).

Looking back at late 2026, when six night-owl friends open-sourced the workbench we'd quietly polished for half a year, reading every thoughtful Issue, PR, and note from the community meant the world to us. Step away from your terminal tonight—hand the wrap-up checklist to your Neko secretary on WeChat, and go enjoy a steaming hot New Year's Eve meal! Whenever you're back after the holiday, grab a build from the [download page](/download/) or drop by [GitHub (hikoohq/hikoo)](https://github.com/hikoohq/hikoo)—our bottom-right **Feedback** popover stays lit whenever you need us.

From all six of us at Hikoo Studio to every Vibe Coder out there:

**May 2026 wrap up cleanly—and in 2027, eat well, sleep well, dodge weird bugs, and ship on the first try! Happy New Year, and see you in 2027!**
