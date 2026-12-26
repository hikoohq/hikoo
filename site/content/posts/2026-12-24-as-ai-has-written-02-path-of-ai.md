---
slug: as-ai-has-written-02-path-of-ai
date: 2026-12-24
category: social
reading_min: 8
cover: /assets/posts/as-ai-has-written-02/cover.webp
cover_en: /assets/posts/as-ai-has-written-02/cover-en.webp
cover_alt_zh: AI 的命途 — 给每个 AI 一条清晰可复用的成长路径 · 希可工作室
cover_alt_en: Path of AI — Give Every AI Teammate a Clear, Reusable Growth Path · Hikoo Studio
title_zh: 平安夜，送给 Vibe Coder 的第二份开源礼物：让同一款 AI 分身有术
title_en: "A Second Christmas Eve Gift for Vibe Coders: Teaching One Local AI to Play Many Roles"
summary_zh: 平安夜继续拆礼物！聊聊 Hikoo 最底层也最让我们兴奋的身份模块《命途》：为什么把“上学打的个人底子”和“工位发的入职装备”拆开，能让手头两三款 CLI 拉起一整支不怕换模型、也不怕半夜限流的 AI 团队？哪怕你平时只一个人敲终端，也能把它当成独立多开小工具单拎出来用。
summary_en: Unwrapping our second Christmas Eve gift—Path of AI, the foundational Identity module underneath Hikoo: why separating "schooling that follows the person" from "gear that stays at the desk" lets two or three local CLIs staff a resilient AI squad, and how you can also run it solo as a tiny standalone app.
---

大家平安夜好呀！在[前几天的第一篇分享](/posts/as-ai-has-written-01-ten-agent-dev-group/)里，我们把工作室攒了小半年的「如AI所书」端了出来，也顺带介绍了天天陪我们熬夜写代码的 9 位 AI 同事（猫猫、大圣女、大龙女、大肥鱼那一家子）。

今晚趁着平安夜继续拆礼物，**我们想为大家带来一款绝妙的设计！当我想到这个天才般（划掉）的设计时，总会感觉到令人兴奋！这就是我们在 Hikoo 最底层的身份模块——[《命途》（Path of AI）](/path-of-ai/)。**

先别被“最底层模块”这几个字劝退，它一点都不枯燥。要说清楚它到底妙在哪儿，不如先讲一个我们平时在工作室里“养 AI 同事”的小故事。

以前大家折腾多 Agent 的时候，最容易顺手干的一件事，就是把所有配置“一锅炖”：用哪个模型、说话什么脾气、挂哪些代码插件、归哪个项目管、能改哪些目录……一股脑全塞进同一个角色配置里。刚开始跑起来挺开心，可只要过上两周——要么某家实验室突然发了更强的新模型你想换，要么项目跑一半限流了得换人顶班，你就得把整套配置拆开重糊一遍。

后来我们就琢磨：现实里一家正常的工作室，难道招个人进来，会把“这人自己的本事”和“办公桌上的规矩”绑死在一起吗？当然不会嘛！现实里明明是分两步走的：

第一步，相当于**在“学校”里打底子，这身本事是跟人走的**。
不同的基础大模型，脾气和天赋其实差得挺远：有的脑子活、嘴也甜，写起前端交互来特别灵（比如我们家的**猫猫**）；有的沉稳克制，一眼能看穿系统骨架（比如**大圣女**）；还有的一根筋到底，抓起边缘漏洞来六亲不认（说的就是**特大龙女**）。在它们还没进任何项目组之前，我们会先顺着各自的天赋因材施教，给每个人配好自己的说话风格和常备工具包（常驻的 Skill / MCP 身份插件）。哪怕这时候还没给它派具体项目，单拎出来聊天，它也已经是一位有性格、有看家手艺的独立搭档了——这就是它的**「身份」**。

第二步，才是**来工作室入职坐工位，桌上的装备是跟岗走的**。
等真正开了新项目，屋里摆着的是**首席秘书、全局架构师、方向负责人、多头审查员**这一张张固定的办公桌。俗话说“铁打的营盘流水的兵”，每张桌子上，早就放好了这个位置专属的岗位手册、目录权限，以及干这个活儿必须用到的岗位插件组。不管今天是谁坐上这把椅子，坐下就领走桌上的装备，按这张桌子的规矩干活。

说白了，一位真正完整上岗的 AI 同事 = **它自己带来的「个人底子」** + **工位发给它的「入职装备」**。

你可能会问：费这劲拆成两半，图啥呀？嘿，妙就妙在后面——只要你的项目跑上一阵子，两件特别省心的“长江后浪推前浪”就会自动发生：

- **出了更聪明的新模型？老手艺直接跟着涨功力**：大模型的迭代速度大家懂的，隔两个月就出个新王炸。拆开之后，哪天想升级模型，根本不用把团队推倒重配——只要给「猫猫」换颗更强的新模型内核，她在“学校”里攒下的那套个人插件和解题习惯原封不动留着。新天赋接过老手艺，干活直接更上一层楼。
- **半夜有人额度见底去歇了？接班同事坐下就能继承全套“遗产”**：更实在的是，万一凌晨两点赶工时，坐在“全局架构师”椅子上的大圣女额度耗尽去休息了，替补的碳猫猫一屁股坐上同一把椅子——桌上原有的**全套岗位插件、架构师手册、群聊前情提要和编号设计文档这笔“岗位遗产”**全在桌上摊着呢！新同事零磨合接着往下跑，完全不用你半夜爬起来重新喂一遍上下文。

![为什么「身份」和「岗位」都要配插件：双层解耦——左侧身份维度「上学打底（跟人走）」沉淀模型与身份插件组，右侧岗位维度「入职装备（跟岗走）」配置岗位职责与岗位插件组；下方展示换更强模型复用身份插件、换更强身份继承岗位遗产两大好处](/assets/posts/as-ai-has-written-02/identity-seat-decouple.webp "「如AI所书」里的身份与岗位双层解耦 · 上学打底（跟人走）+ 入职装备（跟岗走），换模型或换人接班都能自然演进")

而在整个 Hikoo 体系里，专门负责上半场——帮每个 AI 建好独立身份、管好各自的粮草供能、留出一条可复用成长路径的底座，就是今天的主角 **[《命途》（Path of AI）](/path-of-ai/)**。

故事讲完，咱们聊点最实在的：这套设计落到你每天写代码的屏幕上，到底能帮你省多少事？而如果你平时压根不拉群、只爱一个人敲终端，文章最后还藏了一个小彩蛋——它其实也能**单拎出来当个超轻量的独立小工具用**。

## 落到「如AI所书」里，这套身份到底能帮你省多少事？ {#benefits-in-workbench}

看完第一篇里那 9 位花名同事热热闹闹地组队，估计不少朋友心里都在犯嘀咕：**“看着是挺爽，但我电脑上平时就装了两三个顺手的 CLI，总不能为了凑齐这一桌人，逼我去装七八个没用过的客户端吧？”**

放心，真不用。「如AI所书」没有重造封闭的编程引擎，而是直接靠「命途」接管你电脑上现成的一线工具——内置了 **38 款官方引擎适配**，其中大家最常用的 Claude Code、Codex、Antigravity CLI、Gemini CLI、OpenCode 等 **27 款 CLI** 都原生支持按身份拆出独立的运行目录和登录态（同时在列表最顶部原样保留你本机原有的只读**「默认身份」**兜底，一点不乱动老配置）。

真用起来，最直观的爽点有三个：

### 1. 手头两三款工具就能拉起一整支队伍，“劳模同事”还能一人坐三把椅子 {#multi-role-and-reuse}

原版 CLI 默认就一个全局坑位，登了 A 账号就会顶掉 B 账号；有了「命途」拆出独立身份之后，组队一下子就自由了：

- **同一款客户端直接“影分身”**：哪怕你主力只习惯用两三款 CLI，也能把同一款工具拆成好几位性格迥异的同事同台在线——比如同样基于 Claude Code，一位绑主力订阅号跑 `Opus 5.6 Max` 当把控全局的**大圣女**，另一位走本地网关接 `DeepSeek` 当每 10 分钟巡逻催进度的**中肥鱼**；同样基于 Antigravity CLI，一口气拆出**猫猫**、**碳猫猫**和黑盒体验官**氦猫猫**，并排干活谁也不挤谁的登录态。
- **调顺手的一位同事，能同时兼任好几个岗位**：有些模型调顺手了就是让人忍不住想“多派点活”——比如你养好了一只得力的**猫猫**（要是懒得从零写人设提示词，去[公开市场](https://hikoohq.com/market)顺个现成模板回来改两句就行），完全可以让她一边在私聊里当你的 **1 对 1 首席秘书**，一边进项目组同时兼任**方向 1 负责人**和**方向 2 负责人**。不用担心她记忆串台：坐到哪张桌子上，系统才按工位给她叠上哪张桌子的规矩——写代码的席位限定在工作区或独立 Git Worktree 分支里动刀，审代码的席位锁成 `read-only` 只读外加 `stateless` 无记忆独立盲审；想临时给她个人或者某个工位加减工具，顺手从侧边滑出内置的 [AI之手](/hand-of-ai/) 抽屉勾一下就行，清爽不串味。

### 2. 订阅号和 API 随便混搭，但绝不偷偷跨路扣你的钱 {#supply-and-resilience}

玩多 Agent 另一个让人心里打鼓的地方就是**限流和账单**：全靠单个订阅号吧，正跑到关键处突然撞上 5 小时限额；混着配了 API Key 吧，又怕工具在后台“自作聪明”静默回退，一觉醒来发现烧了一宿按量计费。

在「命途」里，你可以给不同身份挑最划算的供能路子，全组自由混搭：

| 供能路子 | 怎么跑 | 什么时候最顺手 |
| --- | --- | --- |
| **本机原装登录** | 直接沿用电脑上该客户端现成的登录态，免二次授权 | 刚装好想零配置先跑一局，或组里只单席出场的工具 |
| **官方账号 / 顺序账号池** | 绑单个托管订阅号，或把几个订阅号 + 本机原装号排成一队顺位接力 | 秘书、方向负责人这类高频主力，A 号限流了 B 号自动顶上 |
| **模型网关（万径通）** | 接内置「万径通」多供应商模型组，遇 `429` 或超时自动跨协议换路 | 巡检组长、双常识裁判，或想按成本混搭各家 API 与本地 Ollama 的角色 |

而在大家最关心的钱包安全感上，我们的规矩立得特别死：

> [!IMPORTANT]
> **跨身份随便混搭，单身份内部绝不串扣。**
> 组里完全可以让架构师刷订阅顺序池、让巡检员走网关 API；但在**同一个身份自己身上**，优先级固定为 `模型网关 > 托管官方账号/顺序池 > 本机原装`——只要你给这个身份绑了模型网关，它就彻底不看本机 CLI 的订阅登录态了，**绝对不会在后台静默回退去扣另一条路的额度**。谁吃了多少 Token、订阅号还剩多少 5h / 7d 配额，打开 **「身份用量」** 面板一眼就能查清。

![命途「身份用量」真实界面：上方汇总 Claude Code、Codex、OpenCode 各顺序池账号的 5h / 7d 实时配额余量与重置倒计时，下方一屏展示 7 天总 Token 消耗、等效 API 费用、缓存命中率、请求回合数与按日用量趋势柱状图](/assets/posts/as-ai-has-written-02/path-usage-zh.webp "命途「身份用量」总账实景 · 多账号 5h/7d 实时配额卡 + 跨身份 Token 消耗、缓存命中与趋势柱状图")

### 3. 不拉群的时候，单聊换人接棒也不用“人肉复制粘贴” {#cross-identity-relay}

平时不想兴师动众开项目组，只想先找擅长发散的身份把方案草稿聊透，再换另一款引擎上写代码更稳的身份来落地？以前只能滑上去翻几十屏聊天记录，自己当人肉复制粘贴机。现在在**多身份接力工作台**里勾一下最近的关键轮次，系统会自动理出一份**发出去前还能随手改两句的交接单**，点一下就能直接喊下一位同事开干净的新会话接着干。

## “道理我都懂，但我平时就一个人敲终端”——那你可以单装《命途》小窗 {#standalone-path-of-ai}

聊到这儿，肯定有朋友会说：**“你们这套多 AI 组队是挺好玩，但我平时八成时间就是自己开个终端写写小脚本、周末剪个视频查点资料，暂时用不上十几个 AI 开会——装一整个主工作台是不是有点杀鸡用牛刀？”**

哈哈，这正是我们把「身份」抽成 Hikoo 最底层模块的原因：**它不光能撑起「如AI所书」，还被我们单独拎出来打包成了一款开箱即用的轻量桌面小应用——[《命途》（Path of AI）](/path-of-ai/)**（[可单独下载安装包](/download/#sub-identity)）。

![命途（Path of AI）日间羊皮纸独立窗口真实界面：左侧顶部保留 Claude Code、Codex、OpenCode 等本机引擎的只读默认身份兜底，下方并排陈列自定义多开身份；右侧一站配置底层引擎、默认模型、推理强度、供能路线与跨引擎共享](/assets/showcase/path-standalone-day.webp "命途独立窗口实景 · 左侧保留只读默认身份兜底并陈列自定义多开身份，右侧配置模型、顺序账号池与启动入口")

只要你手头同时有公司配的工作号和自己买的个人号，或者平时会拿 CLI 干不同性质的活儿，大概早就受够了原版客户端“一个默认坑位装所有”的小憋屈：切个号就把上一边的登录踢掉了，点开网页授权顺手把日常 Chrome 里的账号 Cookie 也给覆盖了，写代码的重型插件和日常闲聊的提示词全挤在一块儿。

只单装一个「命途」小窗，完全不碰多 AI 群聊，平时就能这么偷懒：

### 1. 不动老配置，哪怕只有一个号也送你两个“救急开关” {#standalone-native-switches}

点一下顶栏 **「本机引擎」** 扫描完，你电脑上原有的工具会以只读**「默认身份」**排在最上头，不改原目录一个字节。哪怕你手头只有一个账号，也能随手用上两个很香的小开关——觉得今天 CLI 突然变笨、怀疑是哪个旧插件污染了上下文？点开**「纯净隔离模式」**（关闭直通原生插件与配置），保留原生登录态、一秒屏蔽本机旧插件做个干净排查；反过来，不想在三四个 CLI 里重复配同一套工具？打开 **「共享原生 Skills 与 MCP 到 Hikoo（跨引擎可用）」**，标准 Skills 软链共用、MCP 敏感键存入本机 Vault，一处配好跨引擎通用，关掉就无损断开。

![命途本机基类引擎「原生扩展与资产共享」真实界面：选中 Claude Code CLI 基类后，一键切换「共享原生 Skills 与 MCP 到 Hikoo（跨引擎可用）」与「本机原生引擎直通原生插件与配置」两大开关，下方自动列出已扫描的 3 个 Skills、2 个 MCP 与 1 个原生插件](/assets/posts/as-ai-has-written-02/path-native-switches-zh.webp "本机基类「原生扩展与资产共享」实景 · 跨引擎 Skills/MCP 只读软链共享与原生插件纯净隔离开关")

### 2. 同款 CLI 左右多开不顶号，网页登录也不碰日常浏览器 {#standalone-multi-open}

在支持的 **27 款 CLI** 上，按活计随手拆出「上班写代码」「周末搞副业」「剪视频写文档」几个独立身份（想拿现成身份派生副号时，点**「复制」**只带走模型和提示词，绝不把旧登录态和 Cookie 一块拷过去添乱）。切到 **「启动与独立浏览器」**，点 **「启动 AI CLI（工作台 / 默认终端）」**（或直接用内置 **「CLI 工作台」**），左边窗口挂工作号改业务，右边窗口挂个人号跑脚本，井水不犯河水；需要网页 OAuth 授权或看官方额度页时，点 **「打开独立隔离浏览器」** 会在独立 `--user-data-dir` 目录里弹窗，再也不会搅乱你日常 Chrome / Safari 里的登录态。

![命途自定义身份「启动与独立浏览器」真实界面：针对「大圣女 · 全局架构」一键提供「启动 AI CLI（工作台 / 默认终端）」、「打开独立隔离浏览器」与「纯 Shell 调试环境」三大隔离入口，上方同步显示顺序池 #1 工作订阅号实时 5h / 7d 额度](/assets/posts/as-ai-has-written-02/path-launch-browser-zh.webp "自定义身份「启动与独立浏览器」实景 · 一键拉起隔离终端、独立防串号浏览器与纯 Shell 调试环境")

### 3. 所有家当都在 `~/.hikoo`，以后想进群随时“拎包入职” {#standalone-zero-migration}

![命途单装与四阶渐进选搭路线图：上方展示从①单装命途小窗、②按需加装万径通网关、③按需加装AI之手工具，到④零迁移合体主应用如AI所书（单装养好的身份直接进群继承岗位手册与插件）；左下方展示单身份三路供能互斥优先级，右下方展示原生默认身份的纯净隔离与跨引擎共享开关](/assets/posts/as-ai-has-written-02/progressive-pairing.webp "单装与按需选搭路线 · 单装「命途」即用，按需可搭「万径通」「AI之手」，养好的身份随时零迁移进「如AI所书」上岗")

平时只装一个 **[命途](/path-of-ai/)** 就足够轻快；哪天手头 API 多了想配跨协议自动换路，再按需加装 **[万径通](/gate-of-ai/)**；想按场景折包挂载不同插件，再搭个 **[AI之手](/hand-of-ai/)**。等哪天你突然手痒，想试试开篇故事里那种“一群 AI 替你打工”的项目组，直接打开 **[如AI所书](/as-ai-has-written/)**——**你在小窗里养熟的所有身份早就整整齐齐等在 `~/.hikoo` 里了，连导入导出都不用，挑把椅子坐下就能领手册开工**。

## 最后老实交个底，也诚邀大家一起来共建 {#limits-and-closing}

在大家拆礼物动手折腾之前，也有两处受限于宿主架构或官方规则的边界得先坦白说在前头，免得大家白跑冤枉路——当然，如果你在这些硬骨头上有妙招，我们更期待你来一起搭把手：

- **部分桌面 GUI 客户端没法像 CLI 那样强拆多开目录**：内置的 38 款引擎适配里，独立目录多开目前支持的是 **27 款 CLI 工具**；像 Windsurf、Antigravity 桌面端这类本身把配置绑在全局单实例目录里的桌面 GUI 软件，目前只能走「本机原装登录」或接模型网关使用（部分自带封闭扩展体系的桌面宿主也暂时不支持按单次会话屏蔽原生插件）。如果你熟悉某款宿主的底层机制、摸索出了更优雅的隔离方案，特别欢迎来共创突破。
- **官方对“同一个账号并发”的限制没法靠多开绕过去**：本地目录隔离解决的是“工作号和个人号互顶、不同活计串插件”。如果某家官方服务端本身限制**同一个订阅账号**同时猛跑多个高负载窗口，两边登同一个号照样会撞上官方限流——真要多路并发，还是给不同身份绑不同账号，或者排进统一顺序账号池接力最稳妥。

如果你想先看看它长什么样，可以直接去 **[命途专题页（asai.ink/path-of-ai）](/path-of-ai/)** 或 **[如AI所书专题页](/as-ai-has-written/)** 在网页上点一点交互演示，也可以去 **[下载页](/download/)** 挑主应用或独立小窗安装包。

说到底，这套小工具只是我们 6 个人每天写代码时被自己的痛点逼出来的开端。市面上的 AI 客户端每个月都在冒新面孔，光靠我们几个人日常用到的工具和电脑环境，肯定覆盖不全所有人的顺手兵器。「命途」本体和全部 38 款引擎适配器代码都完全开源在 GitHub 上——不管你是想给常驻的新 CLI 补一个多开适配器、修一处跨平台小毛病，还是单纯用着觉得哪儿别扭想吐个槽，都特别欢迎直接到 [Hikoo 主仓库](https://github.com/hikoohq/hikoo) 与 [开源配置与适配器仓（market-of-ai）](https://github.com/hikoohq/market-of-ai) 提 PR / [Issue](https://github.com/hikoohq/hikoo/issues)，或者随手点一下应用右下角的**「提反馈」**小浮窗。咱们一起边用边改，把这块最底层的身份地基打得更扎实！

祝各位 Vibe Coder 平安夜快乐，圣诞吃好睡好，代码一遍过！下一篇，我们再接着聊聊怎么给这些身份配上跨协议自动换路的本地模型网关和按需折包的工具库，咱们下期见啦！

<!-- lang:en -->

Happy Christmas Eve, everyone! In [our first post a few days ago](/posts/as-ai-has-written-01-ten-agent-dev-group/), we unwrapped *As AI Has Written*—the multi-AI workbench our six-person crew spent the past six months building—and introduced the nine AI coworkers who stay up late shipping code with us (Hachimi, Saintess, the Dragons, the Fatfish, and the rest of the gang).

Tonight, for Christmas Eve, **we want to bring you a wonderfully clever piece of design! Honestly, every time I think about this genius (scratch that) design, I still get genuinely excited! It is the lowest-level Identity module underneath all of Hikoo: [Path of AI (命途)](/path-of-ai/).**

Don't let the phrase "lowest-level module" scare you off—there's nothing dry about it. To see why we love this idea so much, let's start with a quick story about how our little studio actually "raises" AI coworkers.

When most of us first tinker with multi-agent setups, the natural instinct is to throw everything into one big pot: which model to run, how it talks, which coding plugins it carries, which project it belongs to, which folders it's allowed to touch—all crammed into one giant role config. It feels fine on day one. Two weeks later, a lab drops a shiny new model you want to swap in—or somebody hits a rate limit at 2 a.m. and needs a substitute—and suddenly you're ripping the whole config apart to glue it back together by hand.

So we stopped and asked ourselves: in a real studio, when someone joins a team, do you weld *who that person is* to *the rules sitting on their office desk*? Of course not! Real teams naturally split that into two steps:

Step one happens **"in school"—building a personal foundation that follows the person.**
Different foundation models honestly feel like kids born with wildly different talents and quirks: one is quick-witted, chatty, and has great intuition for frontend flow (that's our **Hachimi**); another is calm, disciplined, and sees system skeletons at a glance (**Saintess**); another is stubbornly thorough and hunts edge-case bugs without mercy (looking at you, **Grand Dragon**). Before any project even starts, we teach to each one's strengths—giving them their own voice and an everyday toolkit (their personal Skill / MCP Identity Plugin Pack). Even before joining a team, pull any one of them aside for a chat and they're already a capable partner with real craft—that's their **Identity**.

Step two happens **when they walk into the studio and take a desk—picking up role gear that stays with the seat.**
Once a project kicks off, the room is lined with permanent desks: **Chief Secretary, Global Architect, Track Lead, Bull Reviewer**. Desks outlast any single shift. Waiting right on top of each desk are that post's role manual, folder permissions, and the Seat Plugin Pack required for the job. Whoever sits in that chair picks up the gear on that desk and plays by that desk's rules.

In plain terms, a ready-to-ship AI teammate = **the personal craft they bring with their Identity** + **the role gear waiting on their Seat**.

"Okay," you might ask, "why go to the trouble of splitting those in half?" Because the moment you run real projects for more than a week, two effortlessly cool payoffs start happening on their own:

- **A smarter new model drops? Your teammate levels up without losing their old craft**: Foundation models leapfrog each other every couple of months. When they do, you don't tear down your team—just swap the stronger new model brain into Hachimi's Identity, and every personal plugin and problem-solving habit she picked up "in school" stays intact. Better raw talent, same trusted craft.
- **Someone hits a quota wall at 2 a.m.? Their replacement sits down and inherits the desk's full "legacy"**: Even better, suppose Saintess burns through her quota on the Global Architect desk in the middle of a late-night sprint. Backup Carbon Hachimi slides into that exact same chair—and **the entire seat legacy is already spread out on the desk: every architect plugin, the role manual, group chat history, and numbered design docs**. Zero warm-up, zero climbing out of bed to re-paste context.

![Why equip plugins on both Identities and Seats: dual-layer decoupling—on the left, the Identity Layer ("Schooling · Follows Person") pairs base models with personal Identity Plugin Packs; on the right, the Seat Layer ("Role Gear · Follows Seat") pairs seat duties with Seat Plugin Packs & Manuals; below, upgrading models reuses Identity plugins while swapping identities inherits the seat's full legacy](/assets/posts/as-ai-has-written-02/identity-seat-decouple-en.webp "Dual-Layer Decoupling in As AI Has Written · Schooling (Follows the Person) + Role Gear (Follows the Seat) for Seamless Model Upgrades & Seat Handoffs")

Inside Hikoo, the foundational module in charge of that first half—raising independent AI Identities, keeping their power supplies straight, and giving each one a clear growth path—is **[Path of AI (命途)](/path-of-ai/)**.

Now let's get practical: what headaches does this actually save you when coding inside *As AI Has Written*? And if you mostly work solo in a terminal without group chats, stick around to the end—because you can also **pull Path of AI out and run it all by itself as a tiny standalone desktop app**.

## What Headaches Does This Actually Save You Inside As AI Has Written? {#benefits-in-workbench}

After seeing our nine nicknamed AI teammates working together in Post 1, we bet plenty of you had the exact same reaction: **"Looks fun, sure—but I only keep two or three favorite CLIs on my laptop. Don't tell me I have to install eight unfamiliar clients just to fill a room!"**

Good news: you don't. Instead of locking you into a proprietary coding engine, *As AI Has Written* uses *Path of AI* to wrap the tools already on your machine—shipping **38 official harness adapters**, with **27 everyday CLIs** (Claude Code, Codex, Antigravity CLI, Gemini CLI, OpenCode, and friends) supporting fully isolated runtime directories and login states per identity, while keeping your original untouched **Native Default Identity** safe and read-only right at the top of the list.

In day-to-day builds, three perks stand out immediately:

### 1. Two or Three Favorite CLIs Can Staff a Whole Squad—and Your Star Player Can Sit in Three Chairs at Once {#multi-role-and-reuse}

Out of the box, a native CLI only gives you one global slot—log into Account B and goodbye Account A. Once *Path of AI* splits a client into isolated Identities, staffing a squad gets way easier:

- **One CLI, instant shadow clones**: Even if you live inside just two or three CLIs, one tool can branch into several distinct teammates online at the same time—on Claude Code, one identity runs `Opus 5.6 Max` on your main subscription as **Saintess** while another hooks into `DeepSeek` through the local gateway as **Mid Fatfish** running 10-minute patrols; on Antigravity CLI, **Hachimi**, **Carbon Hachimi**, and black-box UX tester **Helium Hachimi** work side by side without stepping on each other's sessions.
- **One favorite teammate can wear multiple hats at once**: When you get an identity dialed in just right, you naturally want to put her everywhere—take **Hachimi** (and if you don't feel like writing persona prompts from scratch, grab a ready-made template from the [open Marketplace](https://hikoohq.com/market) and tweak two lines). She can chat with you 1-on-1 as **Chief Secretary** while simultaneously serving as **Track 1 Lead** and **Track 2 Lead** inside your project group. No split-personality chaos, either: each chair applies its own desk rules on sit-down—builders stay scoped to the workspace or an isolated Git worktree branch, reviewers lock into `read-only` plus `stateless` blind review, and sliding open the built-in [Hand of AI](/hand-of-ai/) drawer lets you toggle personal vs. desk tools on the fly.

### 2. Mix Subscriptions and APIs However You Want—With Zero Sneaky Cross-Billing {#supply-and-resilience}

The second thing everyone worries about with multi-agent runs is **rate limits and surprise bills**: rely on one subscription and a 5-hour cap stalls your sprint; mix in API keys and you worry the app might "helpfully" fall back in the background and burn pay-as-you-go credits overnight.

With *Path of AI*, every identity picks whichever fuel line makes the most sense, and you can mix them freely across your team:

| Fuel Line | How It Runs | When It Shines |
| --- | --- | --- |
| **Native Local Login** | Uses the sign-in already on your machine with zero extra auth | Trying things out in 30 seconds, or a CLI only sitting in one chair |
| **Official Account / Sequential Pool** | Bind a managed subscription, or line up multiple subscriptions + your native login to relay in order | Heavy hitters like Secretary or Track Leads—when Account A rests, Account B takes the baton |
| **Model Gateway (Gate of AI)** | Points to a multi-provider group in built-in Gate of AI with automatic failover on `429` or timeouts | Patrol leads, dual arbitrators, or seats mixing fast APIs and local Ollama on a budget |

And when it comes to your wallet, we drew a crystal-clear boundary:

> [!IMPORTANT]
> **Mix freely across teammates; strictly one active wallet inside a single identity.**
> Let your Architect sip from a subscription pool while your Patrol Lead uses gateway APIs. Inside **any single identity**, though, priority is locked to `Model Gateway > Managed Account / Sequential Pool > Native Default`—the moment an identity is wired to a gateway, it stops looking at your local CLI subscription completely and **never quietly falls back in the background to charge a different route**. Check **Identity Usage** anytime to see exact token spend and readable 5h / 7d quota balances in one place.

![Real Identity Usage dashboard inside Path of AI: top band tracks live 5h / 7d quotas across Claude Code, Codex, and OpenCode pool accounts; below, unified 7-day total tokens, equivalent API cost, cache hit rate, request count, and daily stacked usage trend chart](/assets/posts/as-ai-has-written-02/path-usage-en.webp "Path of AI Identity Usage Dashboard · Live 5h/7d Account Pool Quotas Alongside Unified Token Spend, Cache Hit Rate & Daily Trends")

### 3. Switching Teammates in 1-on-1 Chats Without Playing Human Copy-Paste {#cross-identity-relay}

Don't need a full project group today—just want one creative identity to riff on a design sketch, then pass it to a sharper backend identity on another CLI to write the code? Instead of scrolling up forty screens to copy-paste chat logs, pick the key turns in **Multi-Identity Relay** to generate a short **handoff note you can edit right before sending**, and launch the next teammate in a fresh window in one click.

## "Cool Story, But I Mostly Code Solo in a Terminal"—Meet Standalone Path of AI {#standalone-path-of-ai}

At this point, some of you are probably thinking: **"Multi-AI squads sound neat, sure, but 80% of my week is just me in a terminal writing quick scripts, reviewing a PR, or hacking on a weekend project—isn't installing a full multi-agent workbench overkill?"**

Haha—that's the *other* reason we built Identities as Hikoo's lowest-level module! **Not only does it power *As AI Has Written*, we also packaged [Path of AI (命途)](/path-of-ai/) as a tiny, standalone desktop app you can install all by itself** ([grab the standalone installer](/download/#sub-identity)).

![Real daylight parchment window of standalone Path of AI: read-only native default identities preserved at the top left for Claude Code, Codex, OpenCode, and other local engines, custom multi-open identities listed below, and one-stop engine, model, sequential pool, and launcher controls on the right](/assets/posts/as-ai-has-written-02/path-standalone-en.webp "Path of AI Standalone Window · Read-Only Default Fallbacks & Custom Multi-Open Identities on the Left, Supply & Launch Controls on the Right")

If you juggle both a company subscription and a personal subscription—or bounce between serious coding and weekend side quests—you already know the annoyance of a native CLI's single global slot: switching accounts kicks the previous one out, clicking browser OAuth overwrites your daily Chrome cookies, and heavy dev MCPs stay loaded when you just want to draft docs.

Install standalone *Path of AI* on its own—zero group chats required—and here's how you can use it every day:

### 1. Zero Edits to Your Existing Folders—Plus Two Handy Rescue Switches Even With One Account {#standalone-native-switches}

Hit **Local Engines** in the top bar and your installed tools show up at the top as read-only **Default Identities**, leaving your original config directories completely untouched. Even with a single account, you immediately get two switches worth keeping around: CLI suddenly acting weird and you suspect a stale plugin polluted the context? Toggle off **Pass through native plugins & config** to launch in **Pure Isolation Mode** while keeping your sign-in. Tired of configuring the same tools across four CLIs? Flip **Share native Skills & MCP into Hikoo (cross-engine)** to symlink standard Skills and map MCP secrets into Vault—and unlink cleanly whenever you switch it off.

![Real Base Harness Native Assets & Read-Only Sharing view in Path of AI: selecting Claude Code CLI reveals two instant toggles—Share native Skills & MCP into Hikoo (cross-engine) and Pass through native plugins & config—plus scanned native assets summary (3 Skills, 2 MCPs, 1 plugin)](/assets/posts/as-ai-has-written-02/path-native-switches-en.webp "Base Harness Native Assets & Sharing · One-Click Cross-Engine Symlink Sharing and Pure Isolation Toggle Without Touching Native Folders")

### 2. Side-by-Side CLI Windows Without Kicking Yourself Offline + a Cookie-Safe OAuth Browser {#standalone-multi-open}

Across **27 supported CLIs**, spin up separate identities like *"Day Job Coding"*, *"Weekend Side Project"*, or *"Video & Docs"* (hit **Duplicate** anytime to clone model settings and prompts without dragging old cookies or login sessions along). Open **Launch & Browser** and click **Launch AI CLI (Workbench / Default Terminal)** (or use the built-in **CLI Bench**) to run work and personal accounts side by side in peace; hit **Open Isolated Browser** (`--user-data-dir`) whenever you need web OAuth login or quota pages without hijacking your everyday Chrome or Safari.

![Real Launch & Browser panel for a custom identity in Path of AI: one-click Launch AI CLI (Workbench / Default Terminal), Open Isolated Browser, and Pure Shell Debug controls paired with live #1 Work Sub sequential pool 5h / 7d quota readout](/assets/posts/as-ai-has-written-02/path-launch-browser-en.webp "Custom Identity Launch & Browser Panel · One-Click Isolated CLI Terminal, Dedicated OAuth Browser Profile & Pure Shell Debug")

### 3. Everything Lives in `~/.hikoo`—So If You Ever Try Team Mode Later, Everyone's Already Hired {#standalone-zero-migration}

![Path of AI four-stage progressive pairing and supply rules: top row shows starting solo with Path of AI, optionally adding Gate of AI (gateway) or Hand of AI (tools), and stepping into As AI Has Written where solo-trained identities join groups and inherit seat manuals & plugins with zero migration; bottom left shows single-identity 3-way mutually exclusive supply priority; bottom right shows Native Default Identity's Pure Isolation and Skills/MCP cross-engine sharing switches](/assets/posts/as-ai-has-written-02/progressive-pairing-en.webp "Solo Multi-Open & Progressive Pairing · Start Solo With Path of AI, Optionally Layer Gate of AI or Hand of AI, and Seat Your Identities Straight Into As AI Has Written Anytime")

Keep things feather-light with standalone **[Path of AI](/path-of-ai/)**; add **[Gate of AI](/gate-of-ai/)** only if you ever want 48 provider presets and automatic cross-protocol failover; add **[Hand of AI](/hand-of-ai/)** if you want folded tool packs per task. And the day curiosity strikes and you open **[As AI Has Written](/as-ai-has-written/)** to try a full AI dev squad—**every identity you raised solo is already waiting under `~/.hikoo`, ready to pick a chair, grab the desk manual, and start working with zero migration**.

## Honest Boundaries Up Front—and an Open Invitation to Co-Build {#limits-and-closing}

Before you dive in, let's be upfront about two real-world limits imposed by host architectures and upstream providers so nobody wastes an evening debugging ghosts—and if you've cracked cleaner workarounds on any of these tough nuts, we'd love to build alongside you:

- **Desktop GUI apps can't be force-split into multi-open folders like CLIs**: Out of 38 official adapters, isolated multi-open directories currently work across **27 CLI tools**. Desktop GUI apps wired around a single global app folder (like Windsurf or Antigravity Desktop) currently connect via Native Local Login or Model Gateways instead (and closed built-in extension systems on some desktop hosts can't mask native plugins per session yet). If you know a host's internals well and spot a clean isolation hook, PRs are hugely welcome.
- **Splitting local folders won't bypass a provider's single-account concurrency cap**: Directory isolation keeps *different* accounts and workflows from trampling each other locally. If an official provider throttles the *exact same subscription account* from blasting two heavy sessions at once, logging both windows into that one account will still meet their server-side rate limit—give busy identities separate accounts or line them up in a sequential relay pool instead.

Want to poke around before installing? Try the interactive web demos right on the **[Path of AI page (asai.ink/path-of-ai)](/path-of-ai/)** or **[As AI Has Written page](/as-ai-has-written/)**, or grab either installer on the **[Download page](/download/)**.

At the end of the day, this tool is just a starting point born out of six friends scratching our own daily coding itches. New AI clients pop up every month, and our own laptops and habits only cover a fraction of the setups out there. Both *Path of AI* and all 38 engine adapters are completely open-source on GitHub—whether you want to contribute an adapter for your favorite new CLI, fix a cross-platform quirk, or simply tell us where an interaction feels clunky, jump into the [Hikoo main repo](https://github.com/hikoohq/hikoo) and [open adapter repo (market-of-ai)](https://github.com/hikoohq/market-of-ai) with a PR or [Issue](https://github.com/hikoohq/hikoo/issues), or hit the **"Feedback"** popover in the bottom-right corner of the app. Let's keep shaping this identity foundation together!

Wishing every Vibe Coder a cozy Christmas Eve, great food, good rest, and code that compiles on the first run! Next time, we'll dig into how we pair these identities with automatic cross-protocol model failover and folded plugin packs—see you in the next post!
