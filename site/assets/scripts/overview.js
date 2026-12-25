/**
 * Hikoo Overview Page (/) — Bilingual PAGE_COPY + OS-Aware Primary Download + Suite Directory
 * Pure ESM (isomorphic: exports PAGE_COPY for check-site.mjs static audit).
 */

import { formatPlatformLabel, getCurrentLang, registerPageCopy } from './i18n.js';
import {
  PLATFORM_SLOTS,
  detectPlatform,
  formatBytes,
  loadReleaseData,
  matchArtifactsForSlot,
} from './release-core.js';

export const PAGE_COPY = {
  zh: {
    _title: 'Hikoo — 本地优先的多 Agent 协作桌面工作台 · 开源我们内部的研发流程',
    _description: 'Hikoo 开源了我们团队日常使用的多 Agent 协作桌面工作台与六大官方应用：首席秘书、项目组接力、Herdr 风格分屏 CLI 组、外部客户端 MCP 派发、多身份隔离、本机模型网关与开放目录 ~/.hikoo。',
    nav: {
      observations: '三个真问题',
      openness: '开放与共建',
      suite: '全系分册',
      eval: '情景评测',
    },
    cover: {
      pill: '本地优先 · 多 AGENT 协作桌面工作台 · OPEN SOURCE',
      badgePending: '开源工作台 · 桌面端六大官方应用',
      badgeLive: '稳定版 {version} 已发布 · 全平台签名公证',
      line1: '把多 Agent 协作放回本地桌面，',
      line2: '开源我们自己的内部研发流程。',
      deck: 'Hikoo 以开放目录 ~/.hikoo 为基石，把首席秘书统筹、多 Agent 项目组接力、多身份隔离、Herdr 风格自由分屏 CLI 组、外部客户端本地 MCP 派发与本机模型容灾网关收拢进一座可审计的桌面工作台。它生长于每天的真实工程实践——由一线研发里的三个真问题塑形，也因此走向可自由替换的开源插件与情景评测。',
      ctaDownloadFallback: '下载 Hikoo 桌面端',
      ctaDownloadOs: '下载 Hikoo {version} · {platform}',
      ctaAllPlatforms: '查看 6 应用与全平台 →',
      ctaStory: '从三个真问题读起 ↓',
      osHintDefault: '支持 macOS（Apple Silicon / Intel，签名与公证）、Windows x64、Linux x64 · 默认稳定版自动校验更新与 SHA256 指纹',
      osHintDetected: '已为当前系统匹配：{platform} · {size} · {filename}',
      stat1Val: '6 款应用',
      stat1Lbl: '主工作台 + 5 独立插件窗口',
      stat2Val: '38 · 9 · 48',
      stat2Lbl: '引擎适配器 · 外部渠道 · 供应商预设',
      stat3Val: '~/.hikoo',
      stat3Lbl: '纯本地开放目录 · 零云端锁定',
    },
    obs: {
      kicker: 'THE QUESTIONS BEHIND IT · 缘起与追问',
      heading: '在一线研发与协作中，这三个问题塑造了 Hikoo 的选择。',
      lead: '当 AI 成为团队日常研发的一部分，面对编程、排障、文档沉淀与跨职能协作等多元场景，我们开始重新审视几个最根本的问题。',
      q1Tag: 'QUESTION 01 · 跑分与协作体感',
      q1Title: '「跑分越高的模型，协作体验就一定越出色吗？」',
      q1P1: '在长期的工程与项目交付中，我们观察到一个与直觉相悖的现象：基准榜单名列前茅的模型，未必总是最契合当下任务的搭档。',
      q1P2: '真实工作看重的不只是单次解题能力，更包括上下文理解、修改边界感与沟通默契。架构推演、局部修复、日志排障、文档沉淀与日常协同各具特点，单一模型很难在所有场景下都保持最佳体感。',
      q2Tag: 'QUESTION 02 · 成本平衡与演进节奏',
      q2Title: '「是否必须始终选用最昂贵的模型，或第一时间追逐每一次发版？」',
      q2P1: '并非每一类任务都需要动用最高规格的旗舰档位，频繁追逐新版本也往往伴随着重新磨合风格与边界的隐性成本，反而打断原本顺畅的交付节奏。',
      q2P2: '比起将所有工作押注在单一高价或最新模型上，更务实的做法是按场景灵活配置——在速度、稳健度与综合成本之间找到平衡，让合适的模型各展所长。',
      q3Tag: 'QUESTION 03 · 开放接入而非重造底层',
      q3Title: '「为什么选择『接入与编排』，而非从零自研底层引擎？」',
      q3P1: '基础大模型与一线 AI 编程终端正处于高速演进期，汇聚了行业最顶尖的算力与研发投入。与其在底层能力上重复建设，我们更认同清晰的分工——尊重一线基础设施的持续突破，将精力聚焦在真正贴近业务现场的协作与组织层。',
      q3P2: '通过开放接入 38 个一线 Harness 引擎与 48 家模型供应商预设，我们在主工作台内提供普通终端与 AI CLI 自由分屏混排（单格独立 Worktree），对外也支持 Claude Desktop / Claude Code CLI 通过本地 stdio MCP（7 个标准工具）向 Hikoo 身份派活，并在「外部派发」分区全程旁观审批。底层能力每前进一步，整套本地编排便随之自然进化。',
    },
    open: {
      kicker: 'OPEN BY DESIGN · 开放理念',
      heading: '彻底开放、自由替换，与社区共同演进。',
      lead: '工作场景本就千差万别，AI 工具生态更在日新月异。我们不相信封闭的「全家桶」能给出唯一答案。',
      p1: '这正是我们将整套流程拆解为 1 座主工作台 + 5 款独立插件的初衷——每一件工具边界清晰、职责纯粹，全部落盘于可读的 ~/.hikoo 开放目录，让你能够按需取用、自由组合。',
      pull: '「在任意环节，你都可以随时用更称手的工具替代官方插件；同时，我们也由衷欢迎更多开发者与实践者加入，共同建设 Hikoo。」',
      p2: '真正经得起日常检验的工作流，从来都源自一线实践者的持续共创。从 Electron 45.8.2 基座与全 8 仓依赖安全告警归零，到 macOS Seatbelt / Linux Bubblewrap 写边界沙箱，八仓源码始终向你敞开，欢迎贡献适配器、打磨场景方案或提出反馈。',
      m1Kicker: 'MODULAR BY NATURE',
      m1Title: '拆分为多插件的初衷',
      m1Body: '主工作台集成全能力，五大专业工具也可作为独立窗口单装单用，零强绑负担。',
      m2Kicker: 'FREEDOM TO REPLACE',
      m2Title: '官方能力随时可替代',
      m2Body: '基于公开契约与 ~/.hikoo 目录格式，任何环节皆可平滑替换为更契合你的方案。',
      m3Kicker: 'CO-BUILDING TOGETHER',
      m3Title: '透明许可与八仓共创',
      m3Body: '底层契约与组件 Apache-2.0 / CC-BY-4.0、桌面运行时 AGPL-3.0-only；基于 Electron 45.8.2，全 8 仓 0 依赖告警并内置 Seatbelt / Bubblewrap 写边界沙箱。',
    },
    suite: {
      kicker: 'THE SUITE · 全系六大官方应用',
      heading: '顺着这些思考，我们沉淀出了六座分工明确的工作台。',
      lead: '这里用一句话说清每一件的定位；点击任意卡片进入对应分册查看真实界面与交互演示，或直接前往下载。',
      hint: '每一件均可独立安装与使用，也随时支持用你更偏好的工具替换其中任意一环。',
    },
    nextEval: {
      kicker: 'NEXT CHAPTER · 由此走向情景评测',
      title: '既然跑分不代表顺手、贵与新也未必最合适——那到底怎么挑？所以我们做了「情景评测」。',
      body: '当模型、插件和协作方式都可以自由组合与替换，一个绕不开的问题自然出现：面对具体的工作场景，到底哪套搭配合作起来最稳、最省心、综合成本最划算？顺着最初的追问，我们推出了公开透明的「情景评测」，用真实任务代替纸面跑分，并直连开源配置市场与大众评审席。',
      cta: '阅读情景评测理念 →',
      linkMarket: '前往平台市场',
      linkEval: '前往情景评测大厅',
    },
  },
  en: {
    _title: 'Hikoo — Local-First Multi-Agent Desktop Workbench · Our Open-Sourced Workflow',
    _description: 'Hikoo open-sources the local-first multi-agent desktop workbench and six official apps we use every day: chief secretary, project groups, Herdr-style split CLI groups, local external MCP dispatch, isolated identities, local gateway, and open ~/.hikoo formats.',
    nav: {
      observations: 'Three Questions',
      openness: 'Open & Co-Built',
      suite: 'The Suite',
      eval: 'Scenario Eval',
    },
    cover: {
      pill: 'LOCAL-FIRST · MULTI-AGENT DESKTOP WORKBENCH · OPEN SOURCE',
      badgePending: 'Open Source · Six Official Desktop Apps',
      badgeLive: 'Stable {version} Live · Signed & Notarized',
      line1: 'Multi-agent collaboration on your desktop—',
      line2: 'we open-sourced our internal workflow.',
      deck: 'Grounded in the open ~/.hikoo directory, Hikoo brings a chief secretary, multi-agent project groups, isolated identities, Herdr-style split CLI groups, local opt-in external MCP dispatch, and a local failover model gateway into one auditable workbench. Born from daily engineering practice and three recurring real-work questions, every module stays open, replaceable, and verifiable.',
      ctaDownloadFallback: 'Download Hikoo Desktop',
      ctaDownloadOs: 'Download Hikoo {version} · {platform}',
      ctaAllPlatforms: 'All 6 Apps & Platforms →',
      ctaStory: 'Read the three questions ↓',
      osHintDefault: 'macOS (Apple Silicon & Intel, signed & notarized), Windows x64, Linux x64 · Stable auto-updates & SHA256 verified',
      osHintDetected: 'Matched for your system: {platform} · {size} · {filename}',
      stat1Val: '6 Apps',
      stat1Lbl: 'Main Workbench + 5 Standalone Apps',
      stat2Val: '38 · 9 · 48',
      stat2Lbl: 'Harnesses · Channels · Provider Presets',
      stat3Val: '~/.hikoo',
      stat3Lbl: 'Open Local Directory · Zero Lock-in',
    },
    obs: {
      kicker: 'THE QUESTIONS BEHIND IT · WHY WE BUILT IT THIS WAY',
      heading: 'Three practical questions from our daily engineering desk shaped Hikoo.',
      lead: 'Not a roadmap invented in a conference room—these questions grew straight out of real coding, debugging, docs, and team collaboration.',
      q1Tag: 'QUESTION 01 · SCORES VS. REAL COLLABORATION',
      q1Title: '“Does a higher benchmark score always make an AI nicer to work with?”',
      q1P1: 'After working alongside AI across daily engineering and project delivery, we noticed something surprising: the top-ranked model on a leaderboard is not always the smoothest partner in practice.',
      q1P2: 'Day-to-day collaboration depends on understanding context, respecting boundaries, and knowing when to pause and ask. Architecture, bug fixes, log triage, documentation, and operations each need different strengths.',
      q2Tag: 'QUESTION 02 · COST & CHASING RELEASES',
      q2Title: '“Do we always have to use the priciest model—or jump on every new release?”',
      q2P1: 'Not every task needs the heaviest flagship tier, and rushing onto every fresh release often means re-learning quirks right when your workflow had finally hit a steady rhythm.',
      q2P2: 'Rather than betting everything on the latest or priciest name, matching each work scenario with the combination of models and tools that fits best keeps delivery steady and sustainable.',
      q3Tag: 'QUESTION 03 · INTEGRATING INSTEAD OF REBUILDING',
      q3Title: '“Why integrate existing top-tier tools instead of building everything from scratch?”',
      q3P1: 'Foundation models and tier-1 AI coding harnesses represent massive ongoing R&D from industry-leading labs. We prefer a clean division of labor: focus on real team orchestration instead of reinventing engines.',
      q3P2: 'By openly integrating 38 coding harness adapters and 48 provider presets, Hikoo orchestrates mixed plain shells and AI CLIs in split panes with per-pane Git worktrees—and lets Claude Desktop or Claude Code CLI dispatch work back into Hikoo identities via a local opt-in stdio MCP bridge (7 standard tools) with live approval in External Dispatch. Every leap from frontier labs immediately becomes your team leverage.',
    },
    open: {
      kicker: 'OPEN BY DESIGN · OUR STANCE',
      heading: 'Radically open, freely swappable, and built with the community.',
      lead: 'Because everyone’s work looks different and AI tooling evolves rapidly, the last thing we want is a closed box.',
      p1: 'That is why we split our stack into 1 main desktop workbench + 5 standalone plugin apps—each focused on one job and stored transparently under ~/.hikoo so you can mix only what fits your desk.',
      pull: '“At any step, swap out any official plugin for a tool you prefer—and we warmly welcome practitioners and developers to co-build Hikoo with us.”',
      p2: 'Durable workflows grow out of real practitioners refining tools together. Backed by Electron 45.8.2, zero dependency security alerts across all 8 repositories, and macOS Seatbelt / Linux Bubblewrap workspace write sandboxes, every repo stays open for inspection and co-building.',
      m1Kicker: 'MODULAR BY NATURE',
      m1Title: 'Modular for real variety',
      m1Body: 'Use the complete main studio or launch any of the five specialist tools standalone.',
      m2Kicker: 'FREEDOM TO REPLACE',
      m2Title: 'Swap any official plugin',
      m2Body: 'Open contracts and plain ~/.hikoo folders let you replace any layer cleanly.',
      m3Kicker: 'CO-BUILDING TOGETHER',
      m3Title: 'Clear licensing across 8 repos',
      m3Body: 'Apache-2.0 / CC-BY-4.0 core specs & UI kits, AGPL-3.0-only desktop runtime; Electron 45.8.2, zero dependency alerts across 8 repos, plus Seatbelt / Bubblewrap write sandboxes.',
    },
    suite: {
      kicker: 'THE SUITE · SIX OFFICIAL DESKTOP APPS',
      heading: 'Out of those observations grew six focused desktop apps.',
      lead: 'One plain sentence each—open any volume for interactive demos and screenshots, or jump straight to its installer.',
      hint: 'Use any tool standalone, or swap any official module for one you prefer.',
    },
    nextEval: {
      kicker: 'NEXT CHAPTER · WHY WE BUILT SCENARIO EVAL',
      title: 'If scores do not equal fit, and pricey or brand-new is not always best—how do you choose? We built Scenario Evaluation.',
      body: 'Once models, plugins, and workflows can all be mixed freely, one question naturally follows: for a concrete work scenario, which pairing actually ships smoothly at the best true cost? Scenario Evaluation tests real setups on realistic jobs in the open, linking straight to the Marketplace and Public Jury.',
      cta: 'Read Scenario Eval Philosophy →',
      linkMarket: 'Open Market Portal',
      linkEval: 'Open Eval Portal',
    },
  },
};

const SUITE_ITEMS = {
  zh: [
    {
      badge: '主应用',
      en: 'As AI Has Written',
      title: '如AI所书',
      desc: '五分区可排序三层侧栏（秘书 / 项目组 / 多身份工作台 / CLI 组 / 外部派发）与后台实时剩余额度，融合 Herdr 风格分屏 CLI 组、外部 MCP 派发、9 外部渠道与知识库「忆庭」。',
      href: './as-ai-has-written/',
      dlHref: './download/#desktop-main',
      cta: '查看分册 →',
      dlCta: '下载',
      main: true,
    },
    {
      badge: '独立插件 · 工作区',
      en: 'Library of AI',
      title: '友AI之馆',
      desc: '开放工作区、Git worktree 并行分支、APFS CoW 零拷贝隔离与多仓批量管理。',
      href: './library-of-ai/',
      dlHref: './download/#sub-workspace',
      cta: '查看分册 →',
      dlCta: '下载',
    },
    {
      badge: '独立插件 · 历史会话',
      en: 'Echoes of AI',
      title: 'AI的回响',
      desc: '后台自动增量索引、跨引擎毫秒级全文检索与交接，配合「知识库 · 忆庭」持续沉淀结论。',
      href: './echoes-of-ai/',
      dlHref: './download/#sub-session',
      cta: '查看分册 →',
      dlCta: '下载',
    },
    {
      badge: '独立插件 · 网关',
      en: 'Gate of AI',
      title: '万径通',
      desc: '48 供应商预设、多协议转发容灾、SOCKS5h 远程 DNS 代理与本机 Vault 密钥零上传。',
      href: './gate-of-ai/',
      dlHref: './download/#sub-gateway',
      cta: '查看分册 →',
      dlCta: '下载',
    },
    {
      badge: '独立插件 · 身份',
      en: 'Path of AI',
      title: '命途',
      desc: '38 引擎适配器、多账号与本机原生账号统一顺序池、额度统一监控与纯人物解耦。',
      href: './path-of-ai/',
      dlHref: './download/#sub-identity',
      cta: '查看分册 →',
      dlCta: '下载',
    },
    {
      badge: '独立插件 · 工具',
      en: 'Hand of AI',
      title: 'AI之手',
      desc: '按场景编排 Skill、MCP 与工具组合，并支持在身份页就地拉出工具配置抽屉。',
      href: './hand-of-ai/',
      dlHref: './download/#sub-skill-mcp',
      cta: '查看分册 →',
      dlCta: '下载',
    },
  ],
  en: [
    {
      badge: 'Main App',
      en: '如AI所书',
      title: 'As AI Has Written',
      desc: 'Five-section sortable three-tier sidebar (Secretaries / Project Groups / Relay Workbench / CLI Groups / External Dispatch) with background live quota polling, Herdr-style split CLI groups, external MCP dispatch, 9 external channels, and Knowledge Base (Yiting).',
      href: './as-ai-has-written/',
      dlHref: './download/#desktop-main',
      cta: 'Explore volume →',
      dlCta: 'Download',
      main: true,
    },
    {
      badge: 'Standalone · Workspaces',
      en: '友AI之馆',
      title: 'Library of AI',
      desc: 'Open workspaces, Git worktree branches, APFS CoW zero-copy isolation, and batch operations.',
      href: './library-of-ai/',
      dlHref: './download/#sub-workspace',
      cta: 'Explore volume →',
      dlCta: 'Download',
    },
    {
      badge: 'Standalone · Sessions',
      en: 'AI的回响',
      title: 'Echoes of AI',
      desc: 'Background incremental indexing, cross-engine full-text search & handoff, and Knowledge Base (Yiting) distillation.',
      href: './echoes-of-ai/',
      dlHref: './download/#sub-session',
      cta: 'Explore volume →',
      dlCta: 'Download',
    },
    {
      badge: 'Standalone · Gateway',
      en: '万径通',
      title: 'Gate of AI',
      desc: '48 provider presets, multi-protocol failover routing, SOCKS5h remote DNS proxy, and local Vault zero-upload secrets.',
      href: './gate-of-ai/',
      dlHref: './download/#sub-gateway',
      cta: 'Explore volume →',
      dlCta: 'Download',
    },
    {
      badge: 'Standalone · Identities',
      en: '命途',
      title: 'Path of AI',
      desc: '38 harness adapters, unified sequential pool for managed & native accounts, quota monitoring, and clean persona separation.',
      href: './path-of-ai/',
      dlHref: './download/#sub-identity',
      cta: 'Explore volume →',
      dlCta: 'Download',
    },
    {
      badge: 'Standalone · Tools',
      en: 'AI之手',
      title: 'Hand of AI',
      desc: 'Compose Skills, MCP servers, and scenario packs with an inline tool configuration drawer inside Identities.',
      href: './hand-of-ai/',
      dlHref: './download/#sub-skill-mcp',
      cta: 'Explore volume →',
      dlCta: 'Download',
    },
  ],
};

function interpolate(str, vars) {
  let out = String(str || '');
  for (const [k, v] of Object.entries(vars || {})) {
    out = out.replaceAll(`{${k}}`, String(v ?? ''));
  }
  return out;
}

if (typeof document !== 'undefined') {
  const runtimeState = {
    platform: detectPlatform({
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      userAgentData: navigator.userAgentData,
    }),
    manifest: null,
  };

  function getCopy(lang) {
    return PAGE_COPY[lang] || PAGE_COPY.zh;
  }

  function renderHeroDownload(lang) {
    const copy = getCopy(lang).cover;
    const badgeEl = document.getElementById('hero-release-badge');
    const ctaEl = document.getElementById('hero-primary-download');
    const ctaLabelEl = document.getElementById('hero-primary-download-label');
    const hintEl = document.getElementById('hero-os-hint');

    const manifest = runtimeState.manifest;
    const versionLabel = manifest?.version ? `v${manifest.version}` : '';
    const mainApp = manifest?.apps?.['desktop-main'];
    const slot = PLATFORM_SLOTS.find((s) => s.id === runtimeState.platform.slotId) || null;
    const matched = mainApp && slot ? matchArtifactsForSlot(mainApp.artifacts, slot) : [];
    const primaryArtifact = matched[0] || null;

    if (badgeEl) {
      badgeEl.textContent = versionLabel
        ? interpolate(copy.badgeLive, { version: versionLabel })
        : copy.badgePending;
    }

    if (ctaEl && ctaLabelEl) {
      if (primaryArtifact && runtimeState.platform.isDesktop) {
        ctaEl.href = primaryArtifact.url;
        ctaEl.rel = 'noopener noreferrer';
        ctaLabelEl.textContent = interpolate(copy.ctaDownloadOs, {
          version: versionLabel,
          platform: formatPlatformLabel(runtimeState.platform, lang),
          format: primaryArtifact.format,
        });
      } else {
        ctaEl.href = './download/';
        ctaEl.removeAttribute('rel');
        ctaLabelEl.textContent = copy.ctaDownloadFallback;
      }
    }

    if (hintEl) {
      if (primaryArtifact && runtimeState.platform.isDesktop) {
        const size = formatBytes(primaryArtifact.sizeBytes, lang) || '';
        hintEl.textContent = interpolate(copy.osHintDetected, {
          platform: formatPlatformLabel(runtimeState.platform, lang),
          size,
          filename: primaryArtifact.filename,
        });
      } else {
        hintEl.textContent = copy.osHintDefault;
      }
    }
  }

  function renderSuiteDirectory(lang) {
    const host = document.getElementById('suite-directory');
    if (!host) return;
    const items = SUITE_ITEMS[lang] || SUITE_ITEMS.zh;
    const subLang = lang === 'zh' ? 'en' : 'zh-CN';
    host.replaceChildren();

    for (const item of items) {
      const card = document.createElement('article');
      card.className = item.main ? 'suite-tile suite-tile--main' : 'suite-tile';

      const top = document.createElement('div');
      top.className = 'suite-tile-top';
      const badge = document.createElement('span');
      badge.className = 'suite-badge';
      badge.textContent = item.badge;
      const enSpan = document.createElement('span');
      enSpan.className = 'suite-en';
      enSpan.lang = subLang;
      enSpan.textContent = item.en;
      top.append(badge, enSpan);

      const h3 = document.createElement('h3');
      const titleLink = document.createElement('a');
      titleLink.href = item.href;
      titleLink.textContent = item.title;
      h3.appendChild(titleLink);

      const p = document.createElement('p');
      p.textContent = item.desc;

      const foot = document.createElement('div');
      foot.className = 'suite-tile-foot';
      const goLink = document.createElement('a');
      goLink.className = 'suite-tile-go';
      goLink.href = item.href;
      goLink.textContent = item.cta;
      const dlLink = document.createElement('a');
      dlLink.className = 'suite-tile-dl';
      dlLink.href = item.dlHref;
      dlLink.textContent = item.dlCta;
      foot.append(goLink, dlLink);

      card.append(top, h3, p, foot);
      host.appendChild(card);
    }
  }

  async function hydrateOverview() {
    registerPageCopy(PAGE_COPY);
    const lang = getCurrentLang();
    renderSuiteDirectory(lang);
    renderHeroDownload(lang);

    try {
      const res = await loadReleaseData({
        manifestUrl: './releases-latest.json',
        allowGitHubFallback: false,
        timeoutMs: 2500,
      });
      if (res?.manifest?.hasArtifacts) {
        runtimeState.manifest = res.manifest;
        renderHeroDownload(getCurrentLang());
      }
    } catch (_) {
      // Fall back quietly to ./download/ CTA
    }

    try {
      if (navigator.userAgentData && typeof navigator.userAgentData.getHighEntropyValues === 'function') {
        const hints = await navigator.userAgentData.getHighEntropyValues(['architecture', 'platform']);
        const refined = detectPlatform({
          userAgent: navigator.userAgent,
          platform: navigator.platform,
          userAgentData: {
            mobile: navigator.userAgentData.mobile,
            platform: hints.platform || navigator.userAgentData.platform,
            architecture: hints.architecture,
          },
        });
        if (refined.slotId !== runtimeState.platform.slotId) {
          runtimeState.platform = refined;
          renderHeroDownload(getCurrentLang());
        }
      }
    } catch (_) {
      // Optional Client Hints
    }
  }

  window.addEventListener('hikoo:lang', (ev) => {
    const nextLang = ev?.detail?.lang || getCurrentLang();
    renderSuiteDirectory(nextLang);
    renderHeroDownload(nextLang);
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hydrateOverview);
  } else {
    hydrateOverview();
  }
}
