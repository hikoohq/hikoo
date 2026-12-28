---
slug: 19
hidden: true
date: 2027-01-21
kind: article
category: engineering
reading_min: 5
title_zh: "写代码也配拥有书卷气：物理软纸翻页、焦纸溶解、叩木音效与本地马赛克打码"
title_en: "Coding Deserves Paper Craft: Soft-Sheet Page Turns, Scorched-Paper Dissolves, Study Audio, and Local Mosaic Redaction"
summary_zh: "盘点希可工作室在《如 AI 所书》界面手感与体贴细节上夹带的 6 个工程私货：典籍画框与无边框热切换、半平面裁剪软纸翻页与 OKLab 提亮、焦纸烧灼与纯 Web Audio 零素材微音效、WCAG 强迫症终端色板、流式 Markdown 尾部局部重绘、AiContextIndicator 上下文诚实标记，以及原图绝不离机的本地马赛克打码与离线 0600 ZIP32 导出。"
summary_en: "Six craft details Hikoo Studio sneaked into As AI Has Written: instant Book Frame vs. borderless hot-swapping with half-plane soft-sheet page physics and OKLab highlights, scorched-paper Canvas dissolves and zero-asset Web Audio study chimes, WCAG-verified terminal palettes with tail-only streaming Markdown, honest AiContextIndicator badges, and local-only mosaic redaction with offline 0600 ZIP32 exports."
---

不少朋友第一次打开[《如 AI 所书》](/as-ai-has-written/)都会愣上两秒：「等等，写代码的 AI 工具不都该长得像冷冰冰的黑底赛博仪表盘吗？你们怎么做成了一本摊在案头的宣纸典籍？」

真没那么多玄乎的设计理论——纯粹是因为我们希可 6 个人自己每天对着这个窗口干 10 个小时活。纯黑高亮的监控大屏盯久了眼睛发涩、人也跟着紧绷；既然是自己攒出来天天用的家伙，我们干脆在视觉手感、微音效和隐私小细节上正大光明地「夹带了一堆私货」。

今天挑 6 个藏在 `ai-weaver-ui` 和 `ai-sky-shell` 源码里、最容易让颜值控和细节控会心一笑的偏执设计聊一聊。

## 一、典籍画框 vs 简洁无边框：要仪式感还是屏效，免重启一键切 {#book-frame-and-soft-sheet-physics}

不赶死线的时候，开着「典籍画框」翻卷看项目进展和记忆库，真的挺治愈。为了不像廉价的 CSS 3D 硬纸板翻卡片，`folding-sheet.ts` 与 `book.ts` 里塞了一套纯 TypeScript 写的**半平面多边形裁剪物理软纸引擎**：实时算出翻折线、镜像纸背、投射阴影，以及折页脊部在 **OKLab 色彩空间**下的自然提亮（`color-mix(in oklab, ...)`）；跨多卷跳转时最多连续 **6 页加速连翻**（错峰按 `0.76` 衰减，手感「越翻越快」），翻过去的纸背还会交替露出淡淡的**银杏叶暗纹**。

真到赶版本、每一像素都金贵的时候，也不用忍着外框——顶栏一键**免重启热切「简洁无边框」**，瞬间退掉书卷画框把整块屏幕让给代码和对话。

## 二、像素溶解、焦纸烧灼，以及「零音频文件」的书斋微音效 {#canvas-dissolve-and-web-audio}

页签切换时，`dissolve.ts` 手搓了两种 Canvas 动效（均可关闭，并全程遵循系统 `prefers-reduced-motion: reduce` 减弱动态）：

- **`partition` 像素溶解**：224×140 网格叠加双倍频 Value Noise 有机斑块，分 4 波 19 阶把旧页像墨雾般散开；
- **`focusEdge` 焦纸烧灼**：双离屏 Canvas 分别算遮罩与焦边，随机散布最多 **8 个次生火星点**，沿着火星、炭黑、焦褐三层边缘把旧纸慢慢烧穿。

声音上我们同样克制——安装包里**一个 MP3 或 WAV 音频素材都没有**！`sound.ts` 纯靠原生 Web Audio 振荡器加低通滤波器实时合成 4 种提示音（默认关闭，开启后单次全部 `< 110ms`、峰值增益 `<= 0.10`）：**叩木 `knock`**（约 72ms，秘书待审批或手机渠道来指令）、**落印 `stamp`**（约 95ms，审批通过或发布成功）、**沉响 `thud`**（约 100ms，硬安全拦停或全路由不可用）、**谐音 `chime`**（约 105ms，D5+A5 纯五度，网关健康探针全绿）。而且特意不向挂起的 `AudioContext` 排队，防止挂机后刚点一下鼠标就炸出一串延迟连响。

## 三、WCAG 强迫症色板 & 流式 Markdown 尾部零重绘 {#wcag-palettes-and-streaming-markdown}

书卷气绝不能牺牲代码可读性。`terminal-themes.ts` 里的**日间羊皮纸**（暖羊皮纸底色 `rgb(250, 246, 238)`、朱砂红光标 `rgb(158, 69, 54)`）与**夜间靛墨**（深靛墨底色 `rgb(13, 20, 44)`、暖金光标 `rgb(216, 189, 134)`）两套 16 色 ANSI 色板，所有前景字与语义色全员逐一验过对比度：**日间 `>= 5.45:1`（稳过 WCAG AA 的 4.5:1），夜间 `>= 6.66:1`**。

群聊里七八个 AI 同时流式刷长代码和表格时，最烦页面狂抖、复制按钮刚要按就重置。`markdown.ts` 的 `renderMarkdownTail` 会把已经闭合的历史段落、代码块和表格全部标成 `settledNodes`，后续吐字**只增量重绘尾部未定型块**，上面的历史代码块和表格纹丝不动。

## 四、`AiContextIndicator`：不让你猜哪几个输入框会真正发给 AI {#ai-context-indicator}

多 Agent 工具的设置页摆满输入框，最容易让人犯嘀咕：哪些只是给自己看的本地备注，哪些会真正拼接进系统提示词吃 Token？我们给所有真正进入 AI 上下文的字段（比如成员「岗位职责短称」「员工手册」、协作规则、秘书角色设定）都挂了一枚克制的 **`AiContextIndicator`** 小图标（支持星芒 / 机器人 / 眼睛 / 大脑四种风格，嫌多也可设 `off` 关掉），鼠标悬停直接明说注入方式，绝不搞黑盒。

## 五、反馈浮窗本地马赛克打码 + 离线 `0600` ZIP32 {#local-mosaic-and-offline-zip}

开发者提 Bug 最怕一件事：截图角落不小心露了公司代码、内网地址或半截 API Key。右下角反馈浮窗支持一键截当前页或直接 `⌘V / Ctrl+V` 贴图（最多 4 张、单张 ≤ 5 MiB、魔数校验 PNG/JPEG/WebP），点图即开**本地 Canvas 马赛克编辑器**（`FeedbackMosaicModal.tsx`），支持**矩形框选**和**画笔涂抹**（带撤销与还原）。铁规矩只有一条：**点「应用脱敏」瞬间编码出打完码的成品并立刻丢弃原图，未脱敏原图绝不离机。**

附带的可选诊断日志也会先经 `redactFeedbackText` 正则洗掉家目录路径、Bearer/Basic 令牌、`sk-`/`ghp_`/`github_pat_`/`xox*-`/`AIza`/`AKIA` 密钥、JWT、邮箱与手机号。哪怕身处断网内网，点「导出本地包」也能通过纯 TypeScript 手写的 **ZIP32 打包器**把脱敏日志和打码图写成 `0600` 权限的本地 `.zip`，自己先拆开验完放心，再手动贴进 GitHub Issue。

顺带交个底：翻页和溶解动效配有 64 MiB 快照 LRU 缓存与 900ms 超时看门狗，老旧机器或系统开启减弱动态时会自动退回干脆利落的零动效秒切，绝不耽误干正事。写代码已经够烧脑了，每天面对的工作台，配得上多一点克制、顺手又让人会心一笑的书卷气。

<!-- lang:en -->

Most friends pause for two seconds the first time they open [As AI Has Written](/as-ai-has-written/): "Wait—aren't AI coding tools supposed to look like cold, neon-on-black cyber dashboards? Why does yours look like an open rice-paper codex sitting on a study desk?"

No pretentious design manifesto behind it—honestly, the six of us at Hikoo Studio stare at this window ten hours a day. Pitch-black telemetry dashboards fry your eyes and keep your shoulders tense. Since we were building the tool we'd live inside every single day, we shamelessly sneaked a bunch of obsessive craft details into its visual feel, micro-audio, and privacy polish.

Here are six of those little indulgences tucked inside `ai-weaver-ui` and `ai-sky-shell` for anyone who appreciates software that feels good in the hand.

## 1. Book Frame vs. Borderless Focus: Ritual or Screen Real Estate in One Instant Toggle {#book-frame-and-soft-sheet-physics}

When you're not racing a deadline, flipping through project progress and memory volumes inside **Book Frame** mode is genuinely soothing. Rather than faking it with stiff CSS 3D cardboard flips, `folding-sheet.ts` and `book.ts` run a pure-TypeScript **half-plane polygon-clipping soft-sheet engine**. It computes the fold line, mirrored back-page face, cast shadow, and a natural crease highlight in **OKLab color space** (`color-mix(in oklab, ...)`) on the fly. Jumping across several volumes triggers up to **6 accelerating page flips** (staggered with a `0.76` decay so momentum genuinely builds), revealing a faint alternating **ginkgo-leaf watermark** on the turned sheet backs.

And when a release crunch hits and every last pixel counts, you never have to suffer the frame—one click in the top bar **hot-swaps to Borderless Focus without restarting**, peeling away the book surround so code and chat claim the full viewport.

## 2. Pixel Dissolves, Scorched Paper, and Zero-Asset Study Micro-Audio {#canvas-dissolve-and-web-audio}

Switching tabs runs two hand-crafted Canvas transitions inside `dissolve.ts` (both toggleable and strictly honoring OS `prefers-reduced-motion: reduce`):

- **`partition` pixel dissolve**: A 224×140 grid driven by two-octave Value Noise breaks the outgoing page apart like drifting ink mist across 4 waves and 19 steps;
- **`focusEdge` scorched paper**: Dual offscreen canvases compute the mask and charred rim separately, scattering up to **8 secondary ember points** that burn cleanly through the sheet along ember, charcoal, and scorched-brown edges.

We kept audio just as restrained—there is **not a single MP3 or WAV asset** anywhere in the installer. `sound.ts` synthesizes 4 micro-cues live using native Web Audio oscillators and low-pass filters (off by default; every cue stays `< 110ms` with peak gain `<= 0.10`): **woodblock `knock`** (~72ms, pending secretary approval or mobile channel command), **seal `stamp`** (~95ms, approval signed or publish succeeded), **muted `thud`** (~100ms, hard security block or all routes unavailable), and **harmonic `chime`** (~105ms, a D5+A5 perfect fifth when gateway health probes turn all-green). We also deliberately never queue cues onto a suspended `AudioContext`, so waking your machine never triggers a machine-gun burst of delayed chimes.

## 3. WCAG-Obsessed Terminal Palettes & Tail-Only Streaming Markdown {#wcag-palettes-and-streaming-markdown}

Paper craft should never compromise code legibility. Both 16-color ANSI themes in `terminal-themes.ts`—**Daylight Parchment** (warm parchment canvas `rgb(250, 246, 238)` with a vermilion cursor `rgb(158, 69, 54)`) and **Night Indigo Ink** (deep indigo canvas `rgb(13, 20, 44)` with a warm gold cursor `rgb(216, 189, 134)`)—have every foreground and semantic hue verified for contrast: **`>= 5.45:1` in daylight (comfortably clearing WCAG AA's 4.5:1) and `>= 6.66:1` at night**.

When seven or eight AIs stream long code blocks and tables simultaneously in group chat, nothing is more infuriating than a jittery page resetting the Copy button right under your cursor. `renderMarkdownTail` in `markdown.ts` freezes every closed paragraph, code fence, and table as `settledNodes`, **incrementally re-rendering only the unfinished trailing block** while everything above stays rock-steady.

## 4. `AiContextIndicator`: Never Guess Which Fields Actually Reach the Model {#ai-context-indicator}

Settings screens in multi-agent tools are notorious for mystery text boxes: which ones are just local notes for you, and which ones get spliced into the system prompt and burn tokens? Every field that actually enters AI context—short role descriptions, employee handbooks, collaboration rules, secretary personas—wears a subtle **`AiContextIndicator`** icon (choose sparkle, bot, eye, or brain, or set it to `off` anytime). Hover over it and it tells you plainly how that field is injected—no black boxes.

## 5. Local Mosaic Screenshot Redaction & Offline `0600` ZIP32 Export {#local-mosaic-and-offline-zip}

Every developer filing a bug report fears one thing: accidentally leaking proprietary code, an internal URL, or half an API key in the corner of a screenshot. Our bottom-right feedback popover captures the current view in one click or accepts `⌘V / Ctrl+V` pastes (up to 4 images, ≤ 5 MiB each, magic-byte checked for PNG/JPEG/WebP). Clicking any thumbnail opens a **local Canvas mosaic editor** (`FeedbackMosaicModal.tsx`) with **rectangle masking** and **brush painting** (with undo and reset). One iron rule governs it: **the moment you click "Apply Redaction," the mosaic version is encoded and the original image is discarded immediately—an unredacted screenshot never leaves your machine.**

Optional diagnostic logs run through `redactFeedbackText` first, scrubbing home-directory paths, Bearer/Basic tokens, `sk-`/`ghp_`/`github_pat_`/`xox*-`/`AIza`/`AKIA` secrets, JWTs, email addresses, and phone numbers. Even on an air-gapped intranet, clicking "Export Local Bundle" invokes a pure-TypeScript **ZIP32 packager** to write the scrubbed logs and redacted images into a `0600`-permission `.zip` on disk—so you can unzip, inspect every byte yourself, and attach it to a GitHub Issue with total confidence.

One quick footnote on pragmatism: page flips and dissolves are backed by a 64 MiB snapshot LRU cache and a 900ms watchdog timeout, automatically falling back to crisp zero-animation instant cuts on older hardware or when Reduced Motion is enabled. Writing code burns enough brainpower already—the workbench you spend your day inside deserves a little restraint, tactile grace, and quiet bookish charm.
