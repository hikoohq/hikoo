---
slug: 14
hidden: true
date: 2027-01-14
kind: article
category: engineering
reading_min: 4
title_zh: "改完前端不用切浏览器：《如 AI 所书》的内置原生预览、自动抓 localhost 芯片与一键截屏入群"
title_en: "Stop Alt-Tabbing to Chrome: Built-In Native Preview, Auto-Detected Localhost Chips, and One-Click Screenshot-to-Chat"
summary_zh: 让 AI 改完前端，最烦的就是“切 Chrome 刷新 → 切手机模式 → 手动截屏 → 切回聊天粘贴”的循环。本文拆解《如 AI 所书》右侧内置原生预览：未点零内存懒加载与临时隔离会话、自动抓群聊 localhost 变可点芯片（自动改写 0.0.0.0 与剥离中文标点）、390px 手机视口切换与 2 MiB 内自动缩放一键截屏入群，以及弹窗避让与同侧工作区文件快扫。
summary_en: "After an AI edits your frontend, nothing drains your soul faster than the Alt-Tab loop: Chrome refresh -> mobile DevTools -> manual screenshot -> paste back into chat. Here is how As AI Has Written packs it into two clicks: zero-memory lazy WebContentsView in an ephemeral sandbox, auto-detected localhost chips (rewriting 0.0.0.0 and stripping stray CJK punctuation), a 390px mobile toggle with auto-scaled sub-2 MiB screenshot-to-chat, automatic modal dodging, and side-by-side workspace file browsing."
---

让 AI 改前端页面，最磨人的从来不是等它写代码，而是写完后的机械循环：切去 Chrome 刷新 → 开 DevTools 切手机宽度 → 系统截屏 → 切回聊天粘贴吐槽 → 再来十遍。

我们自己在[《如 AI 所书》](/as-ai-has-written/)里每天让 `氦猫猫` 和前端席位调桌面端与移动端页面，实在烦透了，干脆在项目组右侧抽屉里塞了一块**内置原生预览面板**，把这一串动作压成了同一个窗口里的两下点击。

## 一、未点零内存，点开就是干净的临时沙盒 + 自动抓 `localhost` 芯片 {#lazy-sandbox-and-localhost-chips}

往桌面客户端塞浏览器最怕吃内存。我们在壳层做了**严格懒加载**：只要你不点开「预览」并加载网址，底层原生 `WebContentsView` 压根不会创建，**零额外内存占用**；关掉抽屉或切走时自动隐藏释放。

打开后，它跑在全新的临时隔离会话里，四道安全阀门拧死：**禁下载**、**禁弹窗**、**禁索权**、**只放行无内嵌账密的 `http(s)://`**，清清爽爽绝不污染你日常 Chrome 的 Cookie 与登录态。

更省事的是**群聊链接自动提取**。AI 把开发服务起好后，常会在群里顺口说一句“预览已经起在 `http://0.0.0.0:5173/设置页。` 啦”。普通聊天气泡里要么末尾黏着中文句号点不开，要么 `0.0.0.0` 在本地打开直接报错，你还得手动复制再删字改地址。我们的预览子栏会自动倒序扫描近期群聊（连分段消息都不漏），捞出最多 **6 个** `localhost` / `127.0.0.1` / `[::1]` / `0.0.0.0` 地址变成可点芯片：

- 自动把 **`0.0.0.0` 改写成 `127.0.0.1`**，AI 刚报出端口，点一下芯片页面就亮出来；
- 兼容中文路径段，精细剥掉句子末尾黏住的中英文标点，同时小心放过 IPv6 `[::1]` 结尾的右方括号不误砍。

## 二、一键切 390px 手机视口，再一键「截图发到群里」 {#mobile-viewport-and-screenshot-to-chat}

工具栏一颗按钮即可在**桌面全宽**和 **390px 手机视口**之间一键切换，并且**按工作区记住各自的网址与视口偏好**——A 项目盯 PC 后台，B 项目调移动端页面，来回切换不用反复重选。

看到样式歪了？直接点蓝色的 **「截图发到群里」**：底层 `preview.capture` 调用原生页面截图抓高清 PNG（同时比对页面版本防截屏途中跳页错位），如果高分屏原图超过 **2 MiB** 附件上限，会自动按 0.75 倍迭代等比缩放直到稳稳落进 2 MiB 内，然后直接塞进左侧群聊输入框。顺手敲一句“`@氦猫猫` 手机端顶部按钮偏了 4px，顺手修一下”按回车，从看页面、切手机宽度、截高清图到派活，全程不离主窗口。

## 三、原生视图的体面避让 + 同侧「工作区文件」好搭档 {#modal-dodging-and-workspace-files}

Electron 嵌入 `WebContentsView` 有个经典顽疾：原生视图永远盖在网页 DOM 层之上，主界面一弹确认框就被它死死挡住。我们让前端订阅全局 `dialogStack`、壳层同步联动窗口弹窗状态：**只要任意弹窗或浮层打开，原生预览立刻自动隐身避让**；弹窗一关，下一帧精准贴回原位，丝毫不闪不挡。

同侧紧挨着的 **`工作区文件`** 页签和本地文件直读也把顺手看代码无缝接上了：展开大仓库走**两段式快扫**（第一段浅扫秒出文件名树，第二段再异步补目录体积与 Git 状态，大仓库绝不白屏干等）；勾选 **「仅看变更」** 直奔 AI 刚改过的脏文件；点击聊天里的 `文件路径#L10-L20` 自动居中滚动并高亮目标行区间；512 KiB 以内的文本既能秒读也能在右侧安全就地微调保存（带空字节二进制检测与 10 MiB 内图片原图预览），改个小文案再也不用专门切回 IDE。

---

也提前交个底：内置预览刻意跑在干净的临时隔离会话里，不继承 Chrome 登录态，也不塞重型 DevTools——需要带个人账号或抓网络瀑布流时，点地址栏最右边的「在外部浏览器打开」即可一键切出；超 512 KiB 的大文件也会自动切只读截断防卡顿。它不取代浏览器和 IDE，只把一天发生几十次的“看页面 → 截屏 → 让 AI 再改”，磨到像呼吸一样顺手。

<!-- lang:en -->

When you ask an AI to tweak a frontend page, waiting for the code is never the annoying part—the soul-crushing part is the mechanical loop right after: Alt-Tab to Chrome → refresh → open DevTools for mobile width → take an OS screenshot → Alt-Tab back to chat → paste and complain → repeat ten times.

Inside [As AI Has Written](/as-ai-has-written/), we had `Helium Neko` and our frontend seats tuning desktop and mobile layouts all day long. After getting thoroughly fed up with that ritual, we tucked a **built-in native preview pane** right inside the project group's right-hand drawer, collapsing the whole dance into two clicks inside the same window.

## 1. Zero RAM Until Clicked, Clean Ephemeral Sandbox, and Auto-Detected `localhost` Chips {#lazy-sandbox-and-localhost-chips}

Embedding a browser inside a desktop app usually screams memory bloat. We built **strict lazy loading** into the shell: until you actually open Preview and load a URL, the underlying native `WebContentsView` isn't even instantiated—**zero extra RAM footprint**. Close the drawer or switch away and it automatically hides and releases resources.

Once opened, it runs inside a fresh ephemeral isolated session with four safety valves bolted shut: **no downloads**, **no popups**, **no permission prompts**, and **only plain `http(s)://` URLs with zero embedded credentials**. It stays spotless and never touches your everyday Chrome cookies or logins.

Even nicer is **automatic URL extraction from group chat**. After spinning up a dev server, an AI will casually say something like "Preview is live at `http://0.0.0.0:5173/设置页。`!" In an ordinary chat bubble, either the trailing Chinese period breaks the link or `0.0.0.0` errors out locally, forcing you to copy, trim, and rewrite the address by hand. Our preview bar scans recent group messages in reverse (including every part of segmented messages) and surfaces up to **6** `localhost` / `127.0.0.1` / `[::1]` / `0.0.0.0` URLs as clickable chips:

- Automatically **rewrites `0.0.0.0` to `127.0.0.1`**, so the moment an AI reports a port, one click brings the page right up;
- Handles CJK path segments cleanly, stripping trailing English or Chinese sentence punctuation while carefully preserving the closing square bracket on IPv6 `[::1]`.

## 2. One-Click 390px Mobile Viewport and Instant “Send Screenshot to Chat” {#mobile-viewport-and-screenshot-to-chat}

One toolbar toggle switches between **full desktop width** and a **390px mobile viewport**, remembering **each workspace's own URL and viewport preference**—so Project A stays locked on a desktop dashboard while Project B stays in mobile mode with zero re-toggling as you bounce between squads.

Spot something misaligned? Hit the blue **“Send Screenshot to Chat”** button. Under the hood, `preview.capture` grabs a crisp native PNG (verifying the page version so a mid-capture navigation never produces a mismatched shot). If a HiDPI capture exceeds the **2 MiB** attachment cap, it iteratively scales down by `0.75x` until it fits comfortably under 2 MiB, then drops the image straight into the group-chat composer on the left. Type “`@Helium Neko` the top mobile button is off by 4px—mind fixing it?” and hit Enter. Viewing the page, testing mobile width, snapping a sharp screenshot, and assigning the fix all happen without ever leaving the main window.

## 3. Graceful Modal Dodging + Your Side-by-Side “Workspace Files” Companion {#modal-dodging-and-workspace-files}

Embedding an Electron `WebContentsView` comes with a notorious classic bug: the native view always paints above the web DOM, burying any confirmation modal that pops up underneath it. We wired the frontend to subscribe to the global `dialogStack` and sync modal state straight into the shell: **the instant any dialog or overlay opens, the native preview automatically steps aside and hides**; close the modal and it snaps right back on the very next frame—no flicker, no covered buttons.

Sitting right next to it, the **`Workspace Files`** tab completes the loop for quick code inspection: expanding large repositories runs a **two-phase fast scan** (phase one draws the file tree immediately; phase two backfills folder sizes and Git status asynchronously so huge repos never freeze on a blank screen). Toggle **“Changes Only”** to jump straight to dirty files the AI just touched; click `path/to/file#L10-L20` inside chat to center-scroll and highlight the exact line range; and read or safely edit plain text files up to 512 KiB right in place (complete with null-byte binary detection and native image previews up to 10 MiB). Fixing a tiny copy typo never requires switching back to your IDE.

---

A quick heads-up on deliberate boundaries: the built-in preview intentionally runs in a clean ephemeral session without Chrome logins or heavy DevTools—whenever you need personal session cookies or a network waterfall, hit "Open in External Browser" at the far right of the address bar to jump straight out. Files larger than 512 KiB also switch automatically to truncated read-only mode to keep scrolling snappy. It isn't trying to replace your browser or your IDE; it just makes the "check page → screenshot → tell AI to tweak it" loop you run fifty times a day feel as effortless as breathing.
