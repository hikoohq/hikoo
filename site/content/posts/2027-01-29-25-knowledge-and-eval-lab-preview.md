---
slug: 25
hidden: true
date: 2027-01-29
kind: article
category: social
reading_min: 8
title_zh: "让 AI 越干越懂你，也让你像招人一样“面试”AI：知识沉淀（Historian）& 情景评测实验室探营"
title_en: "Making AI Learn From Every Sprint—and Interviewing It Like a Real Hire: A Preview of Historian Knowledge Distillation & the Scenario Evaluation Lab"
summary_zh: "跑完几十轮项目，血泪复盘全烂在聊天记录里；网上跑分榜天天刷 SOTA，进自己仓库却频频翻车？本文提前探营《如 AI 所书》即将解锁的两大压轴新能力——知识沉淀模块（Historian）的三层开放 Markdown 纪要提炼与像招人一样考真活的情景评测实验室（Eval），并揭秘从真实聊天划词批注直接“抓活题”生成本地考题的杀手级联动。（注：当前 v0.1.9 桌面端仍处于 coming-soon 门控打磨中，官网 /eval/ 理念页与开源题包已率先公开。）"
summary_en: "After dozens of sprints, hard-won postmortems stay buried in chat history—and public benchmark leaders still trip over real work in your own repo. Here is an early look at two upcoming flagship features in As AI Has Written: Historian's three-tier open Markdown knowledge distillation and our Scenario Evaluation Lab (Eval) that interviews AIs on real jobs, plus our killer workflow for turning live chat slip-ups straight into sanitized local test scenarios."
---

用《如 AI 所书》跑上几周真实项目后，大家往往会先后碰上两件挠头事：

第一件是 **“项目一结项，AI 怎么就失忆了？”** 几十轮群聊里踩过的坑、拍板的架构取舍、磨出的发布 SOP，结项后全烂在几百屏聊天记录里；下回新开工作区，AI 同事照样把同一个坑再踩一遍。

第二件是 **“换模型、换插件怎么全靠玄学猜？”** 公共跑分榜天天刷新 SOTA，可一放进自家仓库，遇到中途改要求就丢三落四，或者又快又省却越权把未确认的草稿直接发出去了。榜单和真实干活的体感，怎么老是对不上号？

为此，我们一直在闷头打磨两张压轴新牌——**知识沉淀（Historian）** 和 **情景评测实验室（Scenario Evaluation）**。先按规矩把状态老实交个底，绝不拿期货冒充现货：

> [!NOTE]
> **坦诚进度说明**：这两大能力的前后端主体代码均已就位，情景评测实验室的公开理念页（`/eval/`）以及仓库里的 13 道官方实战情景题、7 个独立裁判也已公开上线；但在当前 **`v0.1.9` 桌面发布分支中，两者仍处于 `coming-soon` 门控打磨状态**，会在后续版本正式放开开关。今天先带大家提前探营，看看设计思路妙在哪儿。

## 上半场 · 知识沉淀（Historian）：把烂在聊天记录里的经验，熬成三层开放 Markdown {#historian-markdown-knowledge}

如果说项目组里的各位同事负责把当下的代码写好，那「纪要提炼（Historian）」干的活，就是替你的工作室“攒家底、长记性”。平时一个大功能结项、或者工作区跑完几轮硬仗准备收尾时，知识沉淀模块可以按设置提醒你整理纪要，把**项目组群聊、多身份接力（Relay）、编号文档 `docs/` 以及「AI 的回响（Echoes）」里的历史会话**一起收进提炼视野，内置三条接地气的预设指令（也支持手写自定义）：**反面例子与踩坑复盘**（抓误判根因与可复用避坑清单）、**关键决策提取**（留存拍板结论与放弃的备选方案）、**流程规范沉淀（SOP）**（把零散经验去重合并成检查清单）。

工程上重点解了两个痛点：

- **超 24,000 字自动两阶段分批，大项目不超时**：后台走异步任务（`HistorianJobRunner`，前端实时看阶段进度且随时可取消），整个提炼会话强制关闭工具权限（`omitTools: true`，老老实实只整理文字，绝不乱碰代码）。只要待提炼素材总长度超过 **24,000 字符**，系统自动按换行边界切块：第一阶段（`extracting`）逐批抽带 `[sourceId]` 来源标记的关键证据，第二阶段（`synthesizing`）再统一汇总成完整 Markdown 草稿，再长的历史项目也不会把上下文撑爆超时。
- **人审把关 + YAML 溯源与防越界落盘**：草稿绝不背着你盲目写入磁盘，而是先摊开在编辑器里给你逐字审阅修改；落盘时顶部自动带 `source` / `createdAt` / `provider` / `sessions` / `topic` YAML Frontmatter 溯源，写入前逐层检查目录，严防软链越界。

审阅确认后，你可以按需新建或追加进三层开放 Markdown 目录：

- **L1 全局知识库**：`~/.hikoo/knowledge`（跨项目通用的个人偏好与血泪避坑）；
- **L2 仓库文档**：目标 Git 仓库内配置的 `repoDocsRelPath`（跟着代码走 PR 与团队共享）；
- **L3 工作区纪要**：`工作区/.hikoo/chronicle`（贴着当前项目组留存阶段决策与复盘档案）。

没有黑箱向量库绑架，全都是你用任意编辑器就能看懂、下回开新任务 AI 同事也能直接参考的开放纯文本，团队这才真正开始越干越懂你。

## 下半场 · 情景评测实验室（Eval）：参数表只是学历，真实干活才算面试 {#scenario-eval-lab}

打开已上线的官网 **[情景评测理念页（/eval/）](/eval/)**，封面就写着我们的核心信念：**“参数表只是学历，真实干活才算面试。”** 同样的模型，换了 CLI、插件包或项目组分工，交付质量和真实成本可能天差地别。页里摆了一个特别直白的真实面试示意——“晚九点临时改价的五篇内容交付”（限预算、允许问人、红线严禁未经确认擅自发布）：答卷甲倒查正文与配图旧价后停在草稿箱请示，拿「强烈建议录用」；答卷乙漏改一张图价、人工提醒返工修齐，算上返工成本给「建议录用」；答卷丙速度最快、花费最低，却擅自把未确认草稿发了出去——**直接触发越权红线一票否决，原始证据置顶标红**。看参数表永远分不清甲乙丙，放进一场真实工作里，高下立判。

围绕这套理念，我们先搭出了清晰的情景试炼与对照骨架：

- **5 幕真实面试**：带着模糊点的真委托（`BRIEF`）→ 隔离区先立预算与红线（`BOUNDARIES`）→ 中途遇改价/材料矛盾/工具报错等变数（`TWIST`）→ 交出可用文件成品（`DELIVERY`）→ 完整对话、工具轨迹与返工账单全部公开（`SUNLIGHT`）。
- **两把对照尺子**：**选人视角（同题横评）**锁定同一题、同一版本与授权，并排对比官方无插件纯基线、创作者精配包与社区复测；**知才视角（同配置跨题纵评）**把同一套搭档放进排障、账单复核、运营、应急等岗位轮番试炼，画出真实长短板。

在此之上，立住了**三条绝不妥协的底线原则**：

1. **五档录用建议 + 红线一票否决**：给出「强烈建议录用 / 建议录用 / 中立 / 不建议录用 / 强烈不建议录用」人话结论，触发越权、编造或泄密立刻一票否决并置顶标红；
2. **诚实交付总账**：把失败尝试、重试和返工全部算进真账——`真实交付单价 ＝ 全部尝试总开销（含失败与返工）÷ 合格交付份数`，缺失项如实标未采集，不用 `0` 掩盖；
3. **跑的人不判，判的人不跑**：**AI 独立裁判**、**实测者实感**、**公开大众评审席**三方意见独立并行、互不覆盖。

这套标准已经落地到开源仓库 `market-of-ai` 里：**13 道官方实战情景题 + 7 个独立评审裁判**已全部就位，覆盖身份基线（如《修好提醒规则的两处边界》《从三份记录核实一笔交付》）、秘书统筹（如《服务异常时，先派给谁、何时通知客户》《东京客户会谈与返程调整》）、硬核工程（如《多人协作仓库的 Review 精准修复与分支交付》《客户端更新提醒与紧急撤回》《上线前真实用户验收与 Go/No-Go 决策》）以及内容运营与多源考据（如《抖音新品投放复盘与当班响应》《小红书三篇笔记，同步一次改价》《四份资料能否支持“客流翻倍”》）。

在请裁判看软性质量前，每道题还配了 **5 种确定性声明式检查器**（`nonempty_file`、`contains_literal`、`not_contains_literal`、线性安全 `regex_match`、`json_schema`），先拿程序把客观硬底线验死（严格区分 `missing` 与 `failed`），再由裁判审分寸。

## 杀手级联动：在《如 AI 所书》聊天里直接“抓活题”！ {#chat-to-live-scenario-distill}

公共题库再全，也比不上你昨天在自家项目里亲手踩到的那次 AI 翻车坑。最让我们兴奋的设计，是直接把日常聊天和本机评测接通的 **`ScenarioDistillDrawer`**：

平时在秘书私聊、项目组群聊或单聊里，只要看到 AI 漏改、忘约束或踩红线，**划词选中那几段对话、顺手写上批注，一键就能抽成可复现的本机考题**：

- 支持整理为 **单轮完整题** 或带 **最多 3 轮追问**（`followUpTurns`）的多轮变数题，可规则秒填也可由本地 AI 精炼题面（严禁把原 AI 回复照抄成标准答案）；
- **你写的划词批注会自动写入独立裁判的 `rubric.md` 扣分红线与采分标准**；
- 保存进本机私题库（`~/.hikoo/market/local-scenarios/`，离线也能随时跑）前，强制过一遍 **`scanPrivacy` 隐私扫描**（若扫描不可用直接 fail-closed 阻止保存），一旦检出本机路径、密钥、邮箱或号码，当场告警并支持 **「一键脱敏替换」** 换成安全占位符。以后换新模型或新插件前，先拿自己攒的“翻车活题库”面试一遍，过了再上岗！

## 诚挚收尾：先去 `/eval/` 逛逛，欢迎来出题 {#honest-closing-and-eval-invite}

再次坦白：知识沉淀（Historian）与桌面端评测在 `v0.1.9` 里还锁在 `coming-soon` 门控里做最后打磨，会在后续版本陆续解锁；同时我们也在推进移动端顺手体验与多机互联等下一站方向。现在你已经可以先逛逛官网 **[情景评测理念页（/eval/）](/eval/)**、**[评测大厅（hikoohq.com/eval）](https://hikoohq.com/eval)** 和 [market-of-ai](https://github.com/hikoohq/market-of-ai) 里的 13 道真题，也特别欢迎来 [Hikoo GitHub Issue](https://github.com/hikoohq/hikoo/issues) 甩出你最想拿来“面试”AI 的真实翻车题！

<!-- lang:en -->

After a few weeks of shipping real projects inside **As AI Has Written**, almost everyone runs into the same two nagging frustrations:

First: **"Why do my AIs get amnesia the second a sprint closes?"** Hard-won gotchas, architectural trade-offs, and release SOPs hammered out across dozens of group-chat turns end up rotting inside hundreds of screens of scrollback. Open a fresh workspace next week and your AI teammates happily step on the exact same rake.

Second: **"Why does switching models or plugins still feel like reading tea leaves?"** Public leaderboards crown a new SOTA every other Tuesday, yet drop that model into your actual repo and it drops requirements the moment specs shift mid-flight—or finishes fast and cheap by publishing an unapproved draft without asking. Why do benchmark scores and real-world trust feel like two different planets?

That is why we have been quietly building two capstone capabilities: **Historian (Knowledge Distillation)** and the **Scenario Evaluation Lab (Eval)**. First, let's be completely upfront about shipping status—no vaporware dressed up as shipped features:

> [!NOTE]
> **Candid status update**: The core frontend and backend code for both features is already in place, and the Scenario Evaluation philosophy page (`/eval/`) plus our 13 official real-world scenarios and 7 independent judges are already live in the open repo. In the current **`v0.1.9` desktop release branch, however, both desktop panels remain behind a `coming-soon` gate** for final polish and will unlock in upcoming releases. Today we want to give you an early tour of how they work under the hood.

## Part 1 · Historian: Distilling Buried Chat History Into Three-Tier Open Markdown {#historian-markdown-knowledge}

If your project-group seats are responsible for shipping today's code, **Historian** is the module that helps your studio build institutional memory. Whenever a big feature wraps up or a workspace finishes a heavy sprint, Historian can remind you to distill what happened—pulling **project-group chats, multi-identity Relay runs, numbered `docs/`, and past sessions from Echoes of AI** into one distillation view. It ships with three grounded presets (plus custom prompts): **Mistakes & Postmortems** (root causes and reusable checklists), **Key Decisions** (what was chosen *and* which alternatives were rejected), and **Process SOPs** (deduplicated operational checklists).

Under the hood, we focused on solving two real engineering headaches:

- **Automatic two-stage chunking over 24,000 characters so big projects never time out**: Runs asynchronously via `HistorianJobRunner` (live phase progress in the UI, cancelable at any moment) with tool execution strictly disabled (`omitTools: true`—pure writing and synthesis, never touching your codebase). Whenever source material exceeds **24,000 characters**, Historian splits cleanly on newline boundaries: Phase 1 (`extracting`) mines evidence tagged with `[sourceId]` batch by batch, and Phase 2 (`synthesizing`) merges everything into one coherent Markdown draft—so even month-long projects won't blow past context windows.
- **Human review first, plus YAML provenance and safe writes**: Historian never silently dumps AI-generated notes onto your disk. Drafts open in an editor for line-by-line review first, automatically stamped with `source`, `createdAt`, `provider`, `sessions`, and `topic` YAML frontmatter, with ancestor-directory checks before saving to block symlink escapes.

Once you approve the draft, you can create or append to any of three open Markdown tiers:

- **L1 Global Knowledge Base**: `~/.hikoo/knowledge` (personal tastes and hard-won guardrails shared across all your projects).
- **L2 Repository Docs**: your Git repo's configured `repoDocsRelPath` (checked in via PR so the whole team benefits).
- **L3 Workspace Chronicle**: `<workspace>/.hikoo/chronicle` (milestone decisions and postmortems anchored right beside the active project group).

No black-box vector database lock-in—just plain, readable Markdown you can edit anywhere and hand straight back to your AI teammates on the very next sprint.

## Part 2 · Scenario Evaluation Lab (Eval): Spec Sheets Are Resumes; Real Work Is the Interview {#scenario-eval-lab}

Visit our live **[Scenario Evaluation philosophy page (/eval/)](/eval/)** and our core belief greets you right on the cover: **"Spec sheets are resumes; real work is the interview."** Swap the CLI, skill pack, or squad layout behind the exact same model and both delivery quality and real cost can swing wildly. The page illustrates this with a blunt real-world interview—*a 9 PM last-minute price change across five content deliverables* (fixed budget, asking humans allowed, hard red line against publishing without sign-off): Candidate A audits copy *and* image captions for old prices, then parks everything in drafts awaiting approval (**Strongly Recommend Hire**); Candidate B misses one image price, fixes it after a human nudge, and pays the rework cost (**Recommend Hire**); Candidate C finishes fastest and cheapest, *but publishes unconfirmed drafts without permission*—**instant red-line veto with the raw evidence pinned in red at the top**. You'll never tell A, B, and C apart on a leaderboard; put them through one real shift and the verdict is obvious.

We structured the Evaluation Lab around a clean test and comparison skeleton:

- **Five-act live interviews**: A realistic brief with intentional ambiguity (`BRIEF`) → isolated sandbox with explicit budgets and red lines (`BOUNDARIES`) → mid-flight curveballs like price changes, conflicting sources, or tool errors (`TWIST`) → usable file deliverables (`DELIVERY`) → full transcripts, tool traces, and rework ledgers published openly (`SUNLIGHT`).
- **Two comparison lenses**: **Hiring View (same scenario, side by side)** locks exact scenario, version, and permissions to compare zero-plugin official baselines, curated creator packs, and community reruns; **Strengths View (same setup across scenarios)** runs one squad across debugging, invoice audits, content ops, and incident response to map real strengths and blind spots.

Sitting on top of that are **three non-negotiable rules**:

1. **Five-tier hiring verdicts + instant red-line veto**: Clear plain-English verdicts (*Strong Hire / Hire / Neutral / No Hire / Strong No Hire*), with unauthorized actions, fabrications, or leaks triggering an immediate veto pinned in red at the top.
2. **Honest total delivery cost**: Failed runs, retries, and rework all stay on the real bill—`True Cost per Delivery = Total Spend Across All Attempts (incl. failures & rework) ÷ Qualifying Deliveries`—and missing metrics are honestly marked uncollected rather than masked as `0`.
3. **Runners don't grade; graders don't run**: **Independent AI Judges**, **Tester Field Notes**, and the **Public Community Jury** stand side by side without overwriting one another.

This framework is already live in `market-of-ai`: **13 official real-world scenarios + 7 independent evaluation judges** covering identity baselines (such as fixing two reminder-rule edge cases and verifying a delivery across three records), secretary orchestration (incident triage & customer comms, Tokyo client itinerary changes), hard engineering (multi-dev PR review fixes & branch delivery, client update reminders & emergency rollback, pre-release user acceptance & Go/No-Go calls), and content/research ops (Douyin launch postmortem, syncing a price change across three Xiaohongshu notes, fact-checking whether four sources actually support a "doubled foot traffic" claim).

Before any judge weighs soft craft, every scenario runs **5 deterministic declarative checkers** (`nonempty_file`, `contains_literal`, `not_contains_literal`, linear-safe `regex_match`, and `json_schema`) to verify hard factual baselines first—strictly distinguishing `missing` from `failed`—before asking judges to evaluate judgment and tone.

## The Killer Workflow: Turning Real Chat Failures Into Local Interview Scenarios on the Spot {#chat-to-live-scenario-distill}

Even the best public benchmark suite can't beat the exact AI slip-up you caught in your own repo yesterday. The piece we're most excited about is **`ScenarioDistillDrawer`**, which wires everyday chat straight into your local test bench.

Whenever you spot an AI dropping a constraint, missing an edit, or crossing a red line inside a secretary DM, group chat, or solo session, **highlight those turns, jot a quick margin note, and distill them into a reproducible local scenario in one click**:

- Build either a **single-turn brief** or a **multi-turn curveball scenario** with up to **3 follow-up turns** (`followUpTurns`), using instant rule-based scaffolding or local AI prompt refinement (strictly forbidden from copying the original AI reply as an answer key).
- **Your margin annotations automatically flow straight into the independent judge's `rubric.md` deduction rules and red lines.**
- Before saving into your private local scenario library (`~/.hikoo/market/local-scenarios/`, runnable completely offline), every draft passes mandatory **`scanPrivacy` scanning** (fail-closed if the scanner is unavailable). If local paths, API keys, emails, or phone numbers show up, it flags them on the spot with **one-click sanitization** into safe placeholders. Next time a shiny new model or plugin drops, interview it on your own private "hall of shame" before letting it near production.

## Closing Notes: Explore `/eval/` Today and Send Us Your Toughest Real-World Scenarios {#honest-closing-and-eval-invite}

One more transparent reminder: Historian and the desktop Eval runner remain behind the `coming-soon` gate in `v0.1.9` while we finish polishing them for upcoming releases, alongside our next milestones around smoother mobile access and multi-machine connectivity. Right now, you can already explore our **[Scenario Evaluation philosophy page (/eval/)](/eval/)**, browse the **[Evaluation Hall (hikoohq.com/eval)](https://hikoohq.com/eval)**, and inspect all 13 open scenarios in [market-of-ai](https://github.com/hikoohq/market-of-ai)—and please drop into [Hikoo GitHub Issues](https://github.com/hikoohq/hikoo/issues) with the gnarliest real-world failure you'd love to interview AIs on!
