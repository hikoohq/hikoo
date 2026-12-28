---
slug: 18
hidden: true
date: 2027-01-20
kind: article
category: social
reading_min: 8
title_zh: "手机遥控团队不翻车：9 大外部渠道暗藏的工程细节 + 内置 Xray 代理核"
title_en: "Controlling Your AI Team from Your Phone Without Disasters: 9 Channel Engineering Details & Built-In Xray Core"
summary_zh: "深入拆解《如 AI 所书》远程触达的底层工程：9 大外部消息渠道共享的防爆破配对、安全媒体下载与三态送达诊断，Discord 审批按钮、飞书防串群开关、企微 20KB Markdown 与 AES 解密等实战细节，以及内置 MPL-2.0 Xray-core 代理核如何按节点独占随机回环端口、60 秒闲置回收，配合 5 大渠道与 48 家模型预设告别全局代理打架。"
summary_en: "Under the hood of remote control in As AI Has Written: a shared engine across 9 external messaging channels with brute-force-proof pairing, safe media downloads, and three-state delivery diagnostics; platform-specific craft for Discord, Lark/Feishu, WeCom, DingTalk, and more; plus a built-in MPL-2.0 Xray-core with per-node ephemeral loopback ports, 60-second idle reclamation, and routing presets for 5 channels and 48 model providers."
---

下班挤在地铁里，或者中午刚端起饭碗，电脑上[《如 AI 所书》](/as-ai-has-written/)里的项目组正替你跑着一轮大重构。突然手机震了一下——首席秘书「猫猫」发来审批提醒，问你某个涉及装新依赖的改动要不要放行。

市面上号称「支持接入微信 / 飞书 / Discord 远程遥控 AI」的工具并不少，但我们 6 个人真拿这套流程在通勤和外出时用了一阵子，发现坑全藏在不起眼的最后一公里里：

- 秘书定时巡检报告一不小心刷进了全员几十号人的工作大群，当场社死；
- 手机随手甩一张报错截图过去，遇到跳转不是图丢了，就是把鉴权头和 Cookie 带去了第三方域名；
- 收到审批请求时，得在晃来晃去的屏幕上手敲 `/approve req_8f2a...` 一长串编号；
- 更让人脑壳疼的是网络——想稳定连 Telegram、Discord 和海外模型，又不想开全机全局代理把国内会议软件和公司内网拖成 PPT。

把这几颗钉子一颗一颗拔干净之后，才有了现在《如 AI 所书》里跑得相当踏实的 **9 大外部渠道 + 内置 Xray 代理核**。

## 一、9 个渠道不是临时拼的脚本：先立住同一套硬底座 {#unified-channel-foundation}

无论你接的是微信、飞书（Lark）、钉钉、企业微信，还是 Telegram、Discord、Slack、LINE、WhatsApp，底层都共用 `channel-bridge.ts` 和 `channels/_shared` 这套统一引擎，先把远程操控最容易翻车的五件事兜牢：

1. **多账号分绑 + Vault 加密凭据**：同一个渠道可以挂多个机器人账号，分别绑定不同秘书（比如飞书 1 号绑研发首席秘书，2 号绑日常文案秘书）；所有 Bot Token 和 App Secret 全落进应用私有目录的 Vault 加密区，不在明文 JSON 里裸奔。
2. **6 位动态配对码，连错 3 次立刻销毁**：外部聊天想连上你本机的秘书，必须先在桌面端生成 6 位随机配对码完成白名单绑定。代码在 `pairing.ts` 里写得很绝——只要连续输错 **3 次**，当次配对码立刻自动销毁作废，陌生人搜到机器人想碰运气爆破直接哑火。
3. **24 小时入站去重 + 三态送达诊断**：桥接层维护 24 小时入站消息去重表，防止平台网络抖动重推把同一条「合并代码」指令执行两遍；出站异常也不再只吐一句模糊的「发送失败」，而是精准区分三态——明确未发出（`not-sent`，放心重发）、半途断连结果存疑（`unverified`，提醒你先看原聊天窗口确认没收到再重发）、以及文字已达但后续附件失败（`follow-up-failed`），彻底治好「网络一卡连点五遍刷屏」的尴尬。
4. **安全媒体下载器**：手机发来的截图、语音和文档统一走域名白名单守卫，最多跟踪 5 跳重定向，且**只要跨域立刻剥离 `Authorization` 和 `Cookie` 请求头**防凭据泄露；落盘前按文件头魔数（PNG / JPEG / WebP / PDF / OGG / AMR / SILK 等）校验真实格式（刻意把可能藏脚本的 SVG 降级归类为普通文件而非内联图片），单条消息限 10 个附件，既防 SSRF 也防伪装文件。
5. **随包内置、惰性按需唤醒**：9 个渠道插件都随安装包一起分发，但不启用就零后台进程占用；只有当你启用了账号，桥接层才按需唤醒对应插件，异常退出还会按退避策略自动拉起。

## 二、逐个拆开 9 大渠道里最实用的实战细节 {#nine-channel-craft}

各家聊天软件的接口脾气差得太远，硬套一层粗糙抽象只会把最好用的能力削没。我们顺着真实踩坑记录，给每个渠道抠了一批实用细节：

### 1. Discord：原生「批准 / 拒绝」按钮卡片 + Thread 父频道追踪 {#channel-discord}

手机上最烦回复审批命令。Discord 出站遇到待审批卡片时，直接挂 Discord 原生 Action Row 交互按钮（绿色「批准」`custom_id: hikoo:approve:<id>` 与红色「拒绝」`custom_id: hikoo:deny:<id>`），大拇指点一下直接把审批打回本地秘书。

如果群里有没权限的成员手痒点了按钮，代码核对完频道、成员和绑定关系后，会回给他一条仅他自己可见的 `ephemeral`（`flags: 64`）私密提示（「此会话没有处理该审批的权限」），绝不泄密也不误批。长连接还实时监听 `GUILD_CREATE` / `THREAD_CREATE` / `THREAD_DELETE` 维护 Thread 父频道映射，拉个子串楼讨论时权限精准继承。

### 2. 飞书 / Lark：三域通吃 + 救命的「防串群开关」 {#channel-feishu-lark}

完整支持中国站（`open.feishu.cn`）、国际站（`open.larksuite.com`）和企业自定义域。最救过我们团队命的是 **`groupPushMode` 默认锁定为 `reply-only`（仅回复群内 @我）**——你在桌面端私聊给秘书布置的巡检任务、或者半夜自动巡逻产出的长篇报告，绝不会手滑错发进几十人的工作大群！搭配默认的 `groupSenderPolicy: allowlist`，没在白名单里的群友随手 @ 机器人也不会白白耗你的额度。

### 3. 企业微信 WeCom：20KB Markdown + 密文解密 + 分片上传 + 抢登感知 {#channel-wecom}

企业微信智能机器人长连接支持高达 **20KB（20,480 字节）UTF-8 Markdown** 推送，一整份代码审查总结可以一次排版发完；入站加密媒体如果带 `aeskey`，内置 **AES-256-CBC** 解密并严校 PKCS7 填充；出站发图或文件按 **512KB 分片**、附带整包 MD5 校验通过三段式上传接口稳定送达；同时监听 `disconnected_event`，一旦检测到同一机器人在别处被抢登，立刻识别报错停手，避免两台电脑互相踢下线死循环。

### 4. 钉钉：Stream 免公网长连接 + `sessionWebhook` 自动降级 + 语音转文字 {#channel-dingtalk}

走官方 Stream 长连接，本机完全免公网 IP 和反代。文字回复优先走免额度的 `sessionWebhook`，但只要检测到 `sessionWebhookExpiredTime` 过期、或者这次回复附带图片与附件，立刻无缝降级到企业 OpenAPI 主动推送并自动刷新过期 Access Token；收到手机发来的语音消息时，顺手把钉钉自带的 `recognition` 语音转文字透传给秘书——路上不方便打字，按住说话照样派活。

### 5. 微信、Telegram、Slack、LINE 与 WhatsApp（风险置顶说透） {#channel-others-and-risks}

| 渠道 | 接入方式与工程亮点 | 真实边界与注意事项 |
| --- | --- | --- |
| **微信** | 基于 iLink Bot 扫码登录，桌面端直接渲染二维码矩阵并轮询确认状态 | 若回复凭证过期，按提示在聊天窗口随手发一句「在吗」即可恢复回复 |
| **Telegram** | 官方 Bot API 长轮询，6 位配对白名单、长文自动切片、媒体收发稳健 | 依赖通畅访问 `api.telegram.org`（配合下方内置 Xray 预设一键搞定） |
| **Slack** | 官方 **Socket Mode** 免公网长连接，自动维护 `thread_ts` 串楼不刷屏 | 需配齐 App Token 与 Bot Token，下载私密附件需开放 `files:read` |
| **LINE** | 本地 Webhook 监听器死锁 **`127.0.0.1` 回环** + HMAC 验签，严防内网暴露 | 需自备公网 HTTPS 隧道，且跑通 LINE 官方 `/webhook/test` 探针才标已连 |
| **WhatsApp** | 基于 Baileys 支持**扫码**与**手机号配对码**双登录 | **高风险提示**：非官方协议、`GPL-3.0-only` 许可，存在被官方封号风险，**请勿盲绑主力重要号码** |

## 三、远程渠道和海外模型不断线的底气：内置 Xray 代理核与按域分流 {#builtin-xray-and-routing}

国内开发者远程用 Telegram、Discord 或在[「万径通」](/gate-of-ai/)里接海外模型时，最烦开全机全局代理——全局一开，国内视频会议卡顿、公司内网连不上；不开全局，命令行和海外渠道又天天超时。

我们在底座运行时（`xray-manager.ts`、`xray-kernel.ts`、`network-imports.ts`）和「万径通」（需要单用网关与分流也能单装独立小窗）里，直接内置了对 **MPL-2.0 Xray-core（源码钉固 `v26.11.9`）** 的按需托管能力：

1. **6 平台 SHA-256 硬钉固 + 零外部工具解压**：覆盖 macOS / Linux / Windows 的 `arm64` 与 `x64` 共 6 平台，每个平台官方 ZIP 的 SHA-256 摘要硬编码在源码里并用 `timingSafeEqual` 校验；下载后用纯 TypeScript 手写的 ZIP 解析器核完 CRC32 直接提 `xray` 二进制，无需本机装 `unzip`，也支持直接绑定系统已有 `xray`。
2. **原生加密协议 + 两阶段防 SSRF 安全导入**：原生支持 **VLESS**（含 XTLS `xtls-rprx-vision`、REALITY、`xhttp` / `grpc` / `ws` / `tcp`）、**VMess**、**Trojan**、**Shadowsocks**（含 `2022-blake3`）。支持标准 URI 列表、Clash YAML、JSON 以及 `host:port:user:pass` 四段式导入，全程走**「预览（10 分钟令牌、上限 500 节点）→ 勾选确认写 Vault」两阶段机制**；订阅重定向强制公网 HTTPS，**严格拦截 `127.0.0.1`、`10/8`、`169.254/16`、`172.16/12`、`192.168/16` 及 IPv6 私有段防 SSRF**，也拒绝把密钥塞进传输路径字段的异常配置。
3. **每节点独占随机回环端口与凭据，60 秒闲置自动回收**：每个被路由命中的加密节点，Xray 管理器都会现挑一个随机 **`127.0.0.1` 端口**、现生成 16 字节随机用户名和 24 字节随机密码，开一条仅限本机回环的 `socks5h`（远程 DNS 解析防污染、`udp: false`）通道；一旦连续 **60 秒** 无活跃连接与持有者，进程自动回收退出，不常驻吃内存。
4. **5 大渠道 + 48 家模型域名出口预设一键分流**：在网络路由里直接内置了 **Telegram、WhatsApp、LINE、Lark/飞书、微信** 5 大渠道一键预设和 **48 家模型供应商** 域名预设——几秒就能配出「微信/飞书/国产模型直连，Telegram 和海外模型精准走指定节点」，彻底告别全局代理打架。

## 四、诚实交代几处真实边界 {#honest-channel-and-proxy-boundaries}

最后把现阶段的边界说清：Xray 核目前专注 **VLESS / VMess / Trojan / Shadowsocks** 与标准 HTTP/SOCKS5，Hysteria/TUIC/WireGuard 及 Shadowsocks SIP003 插件会在预览时标明跳过原因，并遵循 Xray v26 规范拒绝 `allowInsecure`；LINE 因官方接口特性仍需用户自备 HTTPS 隧道指向本机回环；WhatsApp 属非官方协议存在封号风险，请谨慎取舍。

把远程触达和精细分流的脏活全吞进底座后，下班路上在手机上点一下「批准」，推开家门验收《如 AI 所书》里已经跑通测试的改动——这大概就是本地多 AI 协作最舒服的状态。

<!-- lang:en -->

Picture this: you're packed onto the evening subway, or you just sat down for lunch, while your project group inside [As AI Has Written](/as-ai-has-written/) back on your desk is running a big refactor. Your phone buzzes—Chief Secretary "Neko" sends an approval ping asking whether to green-light a change that pulls in a new dependency.

Plenty of tools claim "remote-control your AI over WeChat, Lark, or Discord." When the six of us actually lived on that workflow during commutes and errands, though, every painful trap turned out to hide in the unglamorous last mile:

- A secretary's scheduled patrol report accidentally drops into a 50-person company group chat—instant social death;
- You snap an error screenshot on your phone, and one redirect later either the image vanishes or your `Authorization` and `Cookie` headers leak to a third-party domain;
- Approving a request means thumb-typing `/approve req_8f2a...` on a shaking train;
- Worst of all is networking—you want Telegram, Discord, and overseas model APIs to stay rock-solid without flipping on a system-wide VPN that turns local video calls and corporate intranets into a slideshow.

Pulling out those exact nails one by one is how we ended up with the **9 external messaging channels + built-in Xray proxy core** shipping inside As AI Has Written today.

## 1. Nine Channels, Not Nine Glue Scripts: One Hardened Shared Foundation {#unified-channel-foundation}

Whether you hook up WeChat, Feishu (Lark), DingTalk, WeCom, Telegram, Discord, Slack, LINE, or WhatsApp, all nine ride on the same `channel-bridge.ts` and `channels/_shared` engine, locking down the five easiest ways remote control goes sideways:

1. **Multi-account binding + Vault-encrypted credentials**: One channel can host multiple bot accounts bound to different secretaries (say, Lark bot #1 for your lead engineering secretary and bot #2 for docs). Every Bot Token and App Secret lives encrypted in the OS-private Vault—never sitting naked in plaintext JSON.
2. **6-digit dynamic pairing codes that self-destruct after 3 wrong tries**: Before an external chat can talk to your local secretary, you generate a random 6-digit pairing code on desktop to bind the allowlist. `pairing.ts` is ruthless—**3 consecutive wrong guesses immediately burn the code**, shutting down strangers trying to brute-force a bot they stumbled across.
3. **24-hour inbound deduplication + three-state delivery diagnostics**: The bridge keeps a 24-hour inbound dedup table so platform retry hiccups never execute the same "merge now" command twice. Outbound failures stop hiding behind a vague "Send failed" and classify cleanly into three states: definitely never sent (`not-sent`, safe to retry), mid-flight disconnect with uncertain outcome (`unverified`, check the chat before resending), and text delivered with a failed follow-up attachment (`follow-up-failed`)—curing the classic five-duplicate-messages spam reflex on flaky subway reception.
4. **Hardened media downloader**: Screenshots, voice clips, and documents sent from mobile go through a domain allowlist guard, follow at most 5 redirects, and **strip `Authorization` and `Cookie` headers the instant a redirect crosses origins**. Before writing to disk, files are verified by header magic bytes (PNG, JPEG, WebP, PDF, OGG, AMR, SILK, etc.)—with potentially script-bearing SVGs deliberately downgraded to plain files rather than inline images—and capped at 10 attachments per message, shutting down both SSRF and spoofed payloads.
5. **Bundled on disk, lazily woken on demand**: All 9 channel plugins ship inside the app bundle, yet consume zero background processes while disabled. The bridge only wakes a plugin once you enable an account, and restarts it with backoff if it crashes.

## 2. Channel by Channel: The Battle-Tested Details That Actually Save Your Day {#nine-channel-craft}

Every chat platform has its own quirks, and forcing them through a lowest-common-denominator wrapper strips away what makes each one genuinely good to use. Following our own bruises, we tailored the craft per channel:

### 1. Discord: Native Approve / Deny Action Buttons & Thread Parent Tracking {#channel-discord}

Typing approval IDs on a phone screen is miserable. Whenever an approval card heads out to Discord, Hikoo attaches native Action Row interactive buttons—a green **Approve** (`custom_id: hikoo:approve:<id>`) and a red **Deny** (`custom_id: hikoo:deny:<id>`)—so one thumb tap routes your decision straight back to your local secretary.

If an unauthorized member in a shared server gets curious and taps a button anyway, the bridge validates channel, member, and binding rules and replies with an `ephemeral` (`flags: 64`) notice visible only to them ("This conversation isn't authorized to act on this approval")—zero leaks, zero accidental sign-offs. The gateway also tracks `GUILD_CREATE`, `THREAD_CREATE`, and `THREAD_DELETE` in real time to map threads back to their parent channel so permissions inherit cleanly inside sub-threads.

### 2. Feishu / Lark: All Three Domains & the Lifesaving Anti-Cross-Post Switch {#channel-feishu-lark}

Full support across China (`open.feishu.cn`), International (`open.larksuite.com`), and custom enterprise domains. The feature that saved our own necks most often is **`groupPushMode` defaulting strictly to `reply-only` (only reply when `@mentioned` in a group)**—so patrol checklists you assign in a private DM or overnight summary reports can never wander into a 50-person company channel. Paired with the default `groupSenderPolicy: allowlist`, random coworkers pinging the bot won't silently drain your model quota either.

### 3. WeCom: 20KB Markdown, AES Decryption, Chunked Uploads & Session Kick Detection {#channel-wecom}

WeCom's smart-bot persistent connection supports up to **20KB (20,480 bytes) of UTF-8 Markdown** per message, letting an entire formatted code-review report land in one clean shot. Encrypted inbound media carrying an `aeskey` is decrypted via built-in **AES-256-CBC** with strict PKCS7 padding checks; outbound images and files stream through the three-step upload API in **512KB chunks** with full-payload MD5 verification. It also listens for `disconnected_event` so if another machine kicks the same bot offline, Hikoo surfaces the conflict immediately instead of entering an infinite kick-and-reconnect tug-of-war.

### 4. DingTalk: Public-IP-Free Stream Mode, Automatic OpenAPI Fallback & Voice-to-Text {#channel-dingtalk}

Runs over DingTalk's official Stream long connection—no public IP or reverse proxy required. Text replies prefer the quota-free `sessionWebhook`, but the moment `sessionWebhookExpiredTime` lapses—or the reply includes images or attachments—it transparently falls back to proactive enterprise OpenAPI delivery with automatic Access Token refresh. When you send a voice message from your phone, DingTalk's built-in `recognition` transcript is forwarded straight to your secretary—hold to talk while walking and still dispatch work.

### 5. WeChat, Telegram, Slack, LINE & WhatsApp (With Risks Up Front) {#channel-others-and-risks}

| Channel | Integration & Craft Highlights | Real Boundaries & Caveats |
| --- | --- | --- |
| **WeChat** | QR login via iLink Bot; renders the QR matrix natively on desktop and polls confirmation | If the reply token expires, just send a quick message in chat as prompted to restore replies |
| **Telegram** | Official Bot API long polling, 6-digit allowlist pairing, smart long-message splitting, solid media I/O | Requires clean reachability to `api.telegram.org` (one-click via the built-in Xray preset below) |
| **Slack** | Official **Socket Mode** without a public endpoint; tracks `thread_ts` cleanly so channels stay tidy | Requires both App Token and Bot Token; private file downloads need the `files:read` scope |
| **LINE** | Local webhook listener locked strictly to **`127.0.0.1` loopback** with HMAC signature verification | Requires your own public HTTPS tunnel and must pass LINE's `/webhook/test` probe before marking connected |
| **WhatsApp** | Powered by Baileys with both **QR scan** and **phone-number pairing code** login | **High-risk warning**: Unofficial protocol (`GPL-3.0-only`) carrying account-ban risk—**never bind your primary critical phone number casually** |

## 3. Keeping Remote Channels and Global Models Online: Built-In Xray Core & Domain Routing {#builtin-xray-and-routing}

If you're working behind regional network constraints and want Telegram, Discord, or overseas models inside [Gate of AI](/gate-of-ai/) without turning on a system-wide proxy that wrecks domestic video meetings and company intranets, you know how miserable global-proxy juggling gets.

So inside the core runtime (`xray-manager.ts`, `xray-kernel.ts`, `network-imports.ts`) and Gate of AI (also installable as a standalone window if you only need the gateway and routing), we built on-demand management for **MPL-2.0 Xray-core (pinned in source to `v26.11.9`)**:

1. **6-platform SHA-256 pinning + zero external unzip dependencies**: Covers `arm64` and `x64` across macOS, Linux, and Windows, with every official ZIP's SHA-256 digest hardcoded in source and verified via `timingSafeEqual`. Extraction uses a pure-TypeScript ZIP parser that validates CRC32 before pulling out the `xray` binary—no system `unzip` required, while also letting you bind an existing system `xray` binary if you prefer.
2. **Native encrypted protocols + two-stage anti-SSRF imports**: Native support for **VLESS** (including XTLS `xtls-rprx-vision`, REALITY, `xhttp`, `grpc`, `ws`, and `tcp`), **VMess**, **Trojan**, and **Shadowsocks** (including `2022-blake3`). Accepts standard URI lists, Clash YAML, JSON, and `host:port:user:pass` tuples through a **two-stage flow: Preview (10-minute token, 500-node cap) → Explicit Select & Save to Vault**. Subscription fetches enforce public HTTPS redirects, **strictly block `127.0.0.1`, `10/8`, `169.254/16`, `172.16/12`, `192.168/16`, and private IPv6 ranges against SSRF**, and reject malformed configs smuggling secrets inside transport paths.
3. **Per-node ephemeral loopback port & credentials, reclaimed after 60s idle**: For each encrypted node matched by routing, the Xray manager grabs a fresh random **`127.0.0.1` port**, generates a 16-byte random username and 24-byte random password, and exposes a loopback-only `socks5h` tunnel (remote DNS resolution, `udp: false`). Once idle for **60 continuous seconds** with no active connections or holders, the process cleanly exits so nothing sits around burning RAM.
4. **One-click egress presets for 5 channels + 48 model providers**: Built-in presets cover **Telegram, WhatsApp, LINE, Lark/Feishu, and WeChat** alongside **48 model provider domains**—in seconds you can route WeChat, Feishu, and domestic models direct while sending Telegram and overseas models through dedicated nodes, leaving global-proxy collisions behind for good.

## 4. Honest Disclosure: A Few Real Boundaries {#honest-channel-and-proxy-boundaries}

To be upfront about current limits: the Xray core focuses on **VLESS / VMess / Trojan / Shadowsocks** plus standard HTTP/SOCKS5—Hysteria, TUIC, WireGuard, and Shadowsocks SIP003 plugins are flagged clearly with skip reasons during preview, and per Xray v26 rules `allowInsecure` is refused. Because of LINE's webhook model, you still need your own HTTPS tunnel pointing to local loopback. And WhatsApp relies on an unofficial protocol with real ban risk, so weigh that carefully before connecting an important number.

Once all that remote-delivery and split-routing plumbing disappears into the core, tapping "Approve" on your phone on the commute home and walking through the door to find green tests waiting in As AI Has Written—that's about as comfortable as local multi-AI collaboration gets.
