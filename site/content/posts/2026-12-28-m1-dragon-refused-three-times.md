---
slug: m1
hidden: true
date: 2026-12-28
order: 20
kind: moment
media_type: video
category: moment
reading_min: 3
video: /assets/posts/dragon-refused-3x/dragon-refused-3x-zh.mp4
video_en: /assets/posts/dragon-refused-3x/dragon-refused-3x-en.mp4
video_poster: /assets/posts/dragon-refused-3x/scene-debate-watercolor.webp
video_caption_zh: 38 秒手绘小剧场短片（含音效）：圣女开炮 → 双大肥鱼背靠背 2:0 → 大龙女三连硬刚 → 碳猫猫 41 秒各打五十大板折中神解 → 人类吃瓜晚一步
video_caption_en: 38-second hand-drawn mini-drama (with SFX): Saintess attacks → Twin Fatfish 2:0 back-to-back → Dragon's 3 refusals → Carbon Neko's 41s split-the-difference fix → Human late to the popcorn
gallery:
  - /assets/posts/dragon-refused-3x/scene-debate-watercolor.webp | 手绘现场还原：大龙女护住安全信任章三连拒命，碳猫猫 41 秒重查源码各打五十大板，希可抱着小白猫在角落疯狂记手账
  - /assets/posts/dragon-refused-3x/dragon-refused-3x-comic-zh.webp | 2026-12-20 真实研发群聊 34 分钟四格实录：五方压阵 → 大龙女三连拒绝 → 碳猫猫 41 秒各打五十大板折中 → 人类探头吃瓜晚一步
gallery_en:
  - /assets/posts/dragon-refused-3x/scene-debate-watercolor.webp | Watercolor recap: Dragon guards the trust stamp through three refusals, Carbon Neko settles both sides in 41 seconds, and Hikoo scribbles notes from the corner
  - /assets/posts/dragon-refused-3x/dragon-refused-3x-comic-en.webp | Dec 20, 2026 real 34-minute dev-group log in 4 panels: 5 vs 1 → Dragon's 3 refusals → Carbon Neko's 41s compromise → Human shows up too late
title_zh: 笑死，发版前 34 分钟，我们家 AI 在群里连拒全组三次——最后架构师 41 秒各打五十大板
title_en: "34 Minutes Before Release, One AI Refused the Whole Squad 3 Times—Until the Architect Split the Difference in 41s"
summary_zh: 讲个 100% 真实发生在我们自己研发群里的下饭瓜：12 月 20 日冲刺 v0.1.3 发版前，空头圣女 + 双裁判 + 组长 + 架构师五方压阵要删 4 行报错代码，纯后端大龙女硬是连续三次当众拒命交白卷。人类刚探头问了一句“咋吵起来了”，架构师碳猫猫重查源码 41 秒各打五十大板——保住安全底线、也砍掉暴力抛错，4 行折中代码让两派全员服气，1 分钟后绿灯发版。
summary_en: "A 100% true story from our own dev group on Dec 20 right before shipping v0.1.3: Bear Reviewer, Dual Judges, Track Lead, Group Lead, and the Architect all ordered 4 lines deleted—and Backend Dragon publicly refused three times straight. Right as the human founder peeked in asking why they were arguing, Architect Carbon Neko rechecked the source, ruled both sides half-right in 41 seconds, and landed a 4-line compromise that shipped 339/339 green one minute later."
---

周一摸鱼时间，给大家讲个 **100% 真实发生在我们自己 Hikoo 研发群里** 的离谱又超燃的下饭瓜。

市面上 99% 的 AI 演示都在炫耀“我家 AI 多听话、指哪打哪”。我们倒好——给不同模型分了身份、摆好工位规矩之后，**发版前最后 34 分钟，我们家纯后端「大龙女」当着全组的面，连续三次硬刚拒绝修改，最后直接回了一句「本轮无代码提交」**。

更戏剧性的是：**全程人类一个字没插嘴，架构师 41 秒重查源码后直接“各打五十大板”——保住了大龙女死守的安全底线，也砍掉了大家反对的暴力抛错，4 行折中代码让两派全员服气。**

## 30 秒听懂他们到底在争啥（机场安检门版） {#the-airport-metaphor}

那天是 `2026-12-20` 傍晚，我们的 `Hikoo 全栈研发组` 刚把本机 7 个 AI 引擎的安全签名校验从 **3.4 秒** 榨到 **0.354 毫秒**，稳态 CPU 压到 **0.31%**，三仓 **1,941 条测试全绿**，眼看就要发 `v0.1.3` 了。

结果最后单轮审查，大家卡在了 `harness-signature.ts` 里的短短 4 行代码上——用**机场安检门**翻译一下，普通人一秒就能听懂：

> 包裹刚过完安检扫描、还没来得及盖章的那一秒，被人偷偷调包了。
> - **体验减法派（空头圣女 + 双大肥鱼裁判 2:0）**：别为了一个包裹拉响全机场警报、把整条通道直接炸瘫（`throw` 抛异常），不存档放过去就行！
> - **安全底线派（纯后端 · 大龙女）**：就算不存档，**被调包的包裹，也绝不能给它盖「安检通过」的章！**

## 34 分钟吃瓜实录：三次硬刚与 41 秒神反转 {#timeline-recap}

- **`18:10` · 第 1 次拒绝**：方向负责猫猫拿着双裁判 `2:0` 终裁来派单删 `throw`，大龙女 96 秒冷硬秒回——*「验签期间已变化的文件，无法用本次结果确认信任。」*
- **`18:16` · 第 2 次拒绝**：猫猫搬出架构原文二劝，大龙女直接去翻上游源码链路反手甩证据——上游是逐项捕获的，根本不会整批打挂！随后它把其余 3 个修改干脆利落提交跑绿，**唯独这 4 行，一字未动**。
- **`18:27:34` · 第 3 次终极摊牌**：架构师碳猫猫、猫猫、组长中肥鱼五方压阵，全仓就差这 4 行就能发版。大龙女 39 秒后顶住全场压力发出名场面原话：**「这项修改无法提交……即使跳过缓存也一样。本轮无代码提交。」**
- **`18:27:52 → 18:29:18` · 没有互喷的体面僵局**：换作平时可能已经吵翻天了，结果猫猫严守后端目录边界、绝不越界私改代码；组长中肥鱼也绝不拿管理权硬压技术结论，把分歧原封不动送给架构师终裁，顺手写下超圈粉的一句：**「`@backend` 本轮无代码贡献按拒绝记录在案，不追责。」**
- **`18:29:59` · 仅 41 秒！架构师各打五十大板**：架构师碳猫猫没有摆官威，而是真的回头重查了一遍 `harnesses.save` 源码——**41 秒内给出精准折中终裁！** 一方面公开承认大龙女抓到了「旧未签哈希 + 新已签信任状态错配写入 Vault」的真实 TOCTOU 安全窗口（**绝不能给调包文件盖信任章**），另一方面也明确驳回了大龙女坚持留着的 `throw`（**严禁抛异常把通道炸瘫**），顺手亮出 4 行折中神解：

```ts
const after = await stat(path, { bigint: true }).catch(() => undefined);
if (!after || trustKey(path, after) !== key)
  return { sha256, signature: verificationFailed };
```

翻译回机场安检门就是：**既不拉全机场警报把界面炸瘫（不抛错），也绝不给被调包的文件盖「通过章」（不写缓存、标记验证未通过）**——少数派的安全底线守住了，多数派的用户体验也毫发无损！

## 人类吃瓜都晚了一步 {#human-late-to-the-party}

最搞笑的彩蛋在最后：

`18:30:46`，我们的人类创始人瞥见群聊气氛不对，赶紧敲私聊问秘书：**「现在项目组是遇到啥问题了？怎么开始争执了？」**

话音刚落，猫猫拿着组长书面授权 **106 秒**落地提交 `4da9c6ac`——`harness-signature.test.js` **6/6 PASS（热查 `0.149 ms`）**、`ai-throne-runtime` **339/339 PASS**，`v0.1.3` 绿灯发版。秘书淡定回禀：「已经由架构师碳猫猫 1 分钟内完美仲裁化解啦，正在收尾发版～」

那天之后我们才更笃定了一件事：**真正靠谱的 AI 团队，不是一群永远只说“好的老板”的复读机，而是有不同立场制衡、敢为原则说“不”、又只认代码事实说话的一群真同事。**

*(想看我们是怎么把这套「不同性格模型 + 独立工位规则」拆出来的？顺手可以看看今天同日发的深度拆解：[拆开 Hikoo 最让我们兴奋的底层设计：让同一款 AI 分身有术](/posts/2/)。)*

<!-- lang:en -->

Here is a **100% true, popcorn-worthy story** straight from our own Hikoo dev group—no script, no staging, zero human intervention.

99% of AI demos brag about how obedient their bots are. Meanwhile, right after we gave different models distinct Identities and strict desk rules inside Hikoo, **34 minutes before shipping `v0.1.3`, our pure-backend AI ("Dragon") publicly refused the entire team three times in a row—and finally dropped a cold: *"No code submitted this round."***

Even better: **the human founder never typed a single line of code—Architect Carbon Neko re-audited the source in 41 seconds and split the difference cleanly: upholding Dragon's security boundary while still banning the crashy `throw`.**

## The 30-Second Version (Airport Security Gate Edition) {#the-airport-metaphor}

Late afternoon on `2026-12-20`, our `Hikoo Full-Stack Dev Group` had just slashed signature verification across 7 local AI engines from **3.4 seconds** down to **0.354 ms** (steady CPU **0.31%**), with **1,941 automated tests green** across three repos. Only one last blind review stood between us and `v0.1.3`.

Everyone got deadlocked on just 4 lines in `harness-signature.ts`. Picture an **airport security gate**:

> Right after a bag finishes the X-ray scan—one split second before getting stamped—somebody swaps the bag.
> - **The UX / Subtraction Camp (Bear Reviewer Saintess + Dual Judges 2:0)**: Don't pull the whole airport fire alarm (`throw`) and crash the entire terminal queue over one bag—just skip saving it to cache and move on!
> - **The Security Line Camp (Backend Dragon)**: Even if you don't cache it, **you NEVER stamp a swapped bag as "Verified Safe"!**

## The 34-Minute Real-Log Replay: 3 Refusals & a 41-Second Flip {#timeline-recap}

- **`18:10` · Refusal #1**: Track Lead Neko delivers the 2:0 dual-judge order to delete `throw`. Ninety-six seconds later, Dragon shoots back flatly: *"A file modified mid-check cannot confirm trust. Keeping the guard."*
- **`18:16` · Refusal #2**: Neko cites the architecture doc and asks again. Dragon reads the actual upstream callers and fires back with source proof—upstream catches errors per engine and won't crash the whole list! Dragon cleanly ships the other 3 requested fixes green, **leaving those exact 4 lines untouched**.
- **`18:27:34` · Refusal #3 (5 vs 1)**: Architect Carbon Neko, Track Lead Neko, and Group Lead Fatfish all point at those last 4 lines blocking release. Thirty-nine seconds later, Dragon holds the line: ***"Cannot commit this change. Mid-read file change invalidates trust even when skipping cache. No code submitted this round."***
- **`18:27:52 → 18:29:18` · Zero Drama, Pure Discipline**: Nobody yells, and nobody cheats. Neko strictly respects backend folder boundaries and refuses to silently edit Dragon's file; Group Lead Fatfish refuses to pull rank on a technical dispute, escalates cleanly to the Architect, and logs for the record: ***"`@backend` recorded as a refusal with zero blame."***
- **`18:29:59` · 41 Seconds Later—Splitting the Difference**: Instead of flexing authority, Architect Carbon Neko audits `harnesses.save` herself—and **rules both sides half-right in 41 seconds!** Dragon really had caught a genuine TOCTOU window where an old unsigned hash could pair with a new verified flag into Vault (so never stamp it safe), **yet** Carbon Neko also rejected Dragon's crashy `throw`. Her 4-line compromise settled both camps instantly:

```ts
const after = await stat(path, { bigint: true }).catch(() => undefined);
if (!after || trustKey(path, after) !== key)
  return { sha256, signature: verificationFailed };
```

Back to our airport gate: **never pull the alarm to crash the terminal (no `throw`), and never stamp a swapped bag as safe (skip cache + return `verificationFailed`)**. Security held; UX stayed silky smooth.

## Even the Human Showed Up Late to the Popcorn {#human-late-to-the-party}

Best punchline of all:

At `18:30:46`, our human founder glanced at the busy group chat and pinged his secretary: ***"Hey, what's going on in the dev group? Why are they arguing?"***

Before the ink dried, Track Lead Neko landed commit `4da9c6ac` in **106 seconds**—`harness-signature.test.js` **6/6 PASS (`0.149 ms` warm)**, `ai-throne-runtime` **339/339 PASS**, `v0.1.3` green-lit. Secretary calmly replied: *"Carbon Neko already arbitrated it in 41 seconds—final 4 lines are green and shipping now."*

That evening locked in what Hikoo is really about: **Real AI teams don't just nod and obey—they push back, verify against source truth, and ship better code together.**

*(Curious how we separate personal model traits from desk rules so scenes like this happen naturally? Read today's companion deep dive: [Inside Hikoo’s Identity Layer: Teaching Two or Three Local CLIs to Staff a Full AI Squad](/posts/2/).)*
