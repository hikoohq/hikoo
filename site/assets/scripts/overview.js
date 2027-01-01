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
    _title: 'Hikoo：多个 AI，在一个软件里分工干活',
    _description: 'Hikoo 是开源的多 Agent 桌面工作台。负责人拆任务，Claude、GPT、Gemini、DeepSeek 分头开发和审查；额度用完有替补接着干，离开电脑也能在微信、飞书里问进度。数据默认存在自己电脑。',
    nav: {
      features: '能做什么',
      more: '还有这些',
      trust: '数据和账号',
      suite: '六个应用',
    },
    cover: {
      pill: '开源 · 数据默认存在自己电脑',
      badgePending: 'macOS · Windows · Linux',
      badgeLive: '{version} 已发布',
      line1: '多个 AI，',
      line2: '在一个软件里分工干活。',
      deck: 'Hikoo 是开源的多 Agent 桌面工作台。你说要做什么，负责人把它拆成任务，Claude、GPT、Gemini、DeepSeek 各管一摊：有的写代码，有的审查，有问题当场改。',
      ctaDownloadFallback: '下载 Hikoo',
      ctaDownloadOs: '下载 Hikoo {version} · {platform}',
      ctaAllPlatforms: '其他系统和安装包',
      osHintDefault: 'macOS（Apple 芯片、Intel）、Windows x64、Linux x64',
      osHintDetected: '已为当前系统匹配：{platform} · {size} · {filename}',
      need: 'Hikoo 不自带模型，电脑上要先装好至少一个它能接的 AI 工具，比如 Claude Code 或 Codex。',
    },
    film: {
      still: '真实界面，演示数据',
      playing: '演示数据 · 过程已加速',
    },
    features: {
      heading: '从派活到验收，都在一个软件里。',
      teamTitle: '一支 AI 团队',
      teamBody: '建一个项目组，定好谁负责、谁开发、谁审查。你在群里说一句要做什么，负责人拆成任务派下去；开发的交活，审查的挑问题，挑出来当场改。',
      teamNote: '谁在干什么、做到第几步，都在群聊里，随时可以插话。',
      mixTitle: '各家模型混着用',
      mixBody: 'Claude、GPT、Gemini、DeepSeek 可以待在同一个项目组里，每个岗位用哪家的模型由你定。难的活给强的，简单的活给便宜的。',
      allTitle: '一个软件全包',
      allBody: '分工协作、模型配置、账号、Skill 和 MCP、用量统计都在 Hikoo 里，不用为每件事再装一个工具。',
      allNote: '能接 38 种 AI 工具、48 个模型服务，在自己电脑上跑的模型也能接。',
      standinTitle: '干到一半不断',
      standinBody: '给岗位排好替补，前一个额度用完，下一个接着干，群里会写明换了谁。是自动换还是先问你，由你设。',
      standinNote: 'API 账号被限流，自动换下一个。对话太长，自动开一个新会话，把进度带过去。',
      awayTitle: '离开电脑也能管',
      awayBody: '把秘书接到微信或飞书，在外面发条消息，就能问进度、交代事情。',
      awayPhone: '手机装上 Hikoo，扫码配对，就能打开完整的工作台：看进度、回消息、批准操作。',
      awayNote: '电脑要开着，Hikoo 要在运行。在聊天里交代的事，需要批准的，回到 Hikoo 里确认。',
      computersTitle: '几台电脑当一台用',
      computersBody: '另一台电脑也装上 Hikoo，项目组的成员就可以放在上面干活。也可以只借它编译、跑真机，那边不用配 AI 账号。',
      outsideTitle: '在常用的 AI 里指挥 Hikoo',
      outsideBody: '把接入指令发给 Claude Code、Codex、Cursor 或 Antigravity，它就能当你的秘书：给项目组派活，干完把结果拿回来。',
    },
    more: {
      heading: '平时用得上的，也都在里面。',
      secretaryTitle: '私人秘书',
      secretaryBody: '有自己的性格和记忆，能按时去各个项目组看一圈，没有异常就不花额度。',
      switchTitle: '换个 AI 接着聊',
      switchBody: '同一段对话里换一个 AI，前面聊过的自动带过去。',
      copiesTitle: '同时改代码不打架',
      copiesBody: '每个 AI 可以有自己的一份代码副本。在 macOS 和 Linux 上，还能限制它只写工作区。',
      searchTitle: '历史对话一起搜',
      searchBody: '在不同 AI 工具里聊过的，都能在一处搜到，接着往下聊。',
      toolsTitle: '工具装一次',
      toolsBody: 'Skill 和 MCP 装好一份，各个 AI 都能用。',
      usageTitle: '用量一本账',
      usageBody: '各个 AI 用了多少都在一处看，能查到额度的还会显示剩多少。',
      termsTitle: '终端分屏',
      termsBody: '一屏最多开 8 个 AI 终端（macOS、Linux）。Windows 上用系统自带的终端打开。',
      templatesTitle: '模板拿来就用',
      templatesBody: '项目组、秘书和 Skill 都有现成的，挑一个就能开始。',
      pluginsTitle: '插件扩展',
      pluginsBody: '功能都是插件，聊天渠道和 AI 适配器可以自己写。',
    },
    trust: {
      heading: '代码是公开的，数据默认在自己电脑里。',
      openTitle: '开源，不用注册',
      openBody: '代码全部公开，不用注册 Hikoo 账号就能用。软件里没有行为统计，检查更新和匿名安装计数都能关。',
      filesTitle: '资料随时能搬走',
      filesBody: '身份、工作区、Skill 和 MCP 默认放在 ~/.hikoo，格式公开，可以直接查看、备份和迁移。模型密钥加密存在本机。',
      accountsTitle: '账号各用各的',
      accountsBody: '从 Claude Code 这类外部 AI 给 Hikoo 派活时，它照常用自己的登录，发过来的只有任务内容，没有账号和密钥。',
      remoteTitle: '别的设备默认连不进来',
      remoteBody: '要从别的设备连 Hikoo，得先打开开关，再用 3 分钟内有效的一次性配对码配对。连接是加密的。',
    },
    suite: {
      heading: '一个主应用，五个可以单独用的小工具。',
      lead: '装主应用就有全部功能。只想用其中一样，也可以单独下载。',
    },
    start: {
      heading: '第一次用，照着手册做一遍。',
      lead: '第一篇从下载安装讲到连上电脑里的 AI 工具。',
      ctaDocs: '打开使用手册',
    },
  },
  en: {
    _title: 'Hikoo: a team of AIs, working together in one app',
    _description: 'Hikoo is an open-source desktop workbench for running several AI agents on the same job. A lead splits the work, Claude, GPT, Gemini and DeepSeek build and review, and stand-ins take over when quota runs out. Your data is stored on your own computer by default.',
    nav: {
      features: 'What it does',
      more: 'Also included',
      trust: 'Data & accounts',
      suite: 'Six apps',
    },
    cover: {
      pill: 'Open source · Data stored on your computer by default',
      badgePending: 'macOS · Windows · Linux',
      badgeLive: '{version} is out',
      line1: 'A team of AIs,',
      line2: 'working together in one app.',
      deck: 'Hikoo is an open-source desktop workbench for running several AI agents on the same job. Say what you need. A lead splits it into tasks, and Claude, GPT, Gemini and DeepSeek each take a seat: some write code, some review it, and problems get fixed on the spot.',
      ctaDownloadFallback: 'Download Hikoo',
      ctaDownloadOs: 'Download Hikoo {version} · {platform}',
      ctaAllPlatforms: 'Other systems and installers',
      osHintDefault: 'macOS (Apple silicon, Intel), Windows x64, Linux x64',
      osHintDetected: 'Matched for your system: {platform} · {size} · {filename}',
      need: 'Hikoo does not include a model. Install at least one AI tool it can connect to first, such as Claude Code or Codex.',
    },
    film: {
      still: 'Real interface, demo data',
      playing: 'Demo data · sped up',
    },
    features: {
      heading: 'From handing out the work to checking it, all in one app.',
      teamTitle: 'A team of AIs',
      teamBody: 'Set up a project group and decide who leads, who builds and who reviews. Say what you want in the chat and the lead hands out the tasks. Builders deliver, reviewers point out problems, and they get fixed right there.',
      teamNote: 'You can see who is doing what and which step they are on, and step in at any time.',
      mixTitle: 'Mix models from different companies',
      mixBody: 'Claude, GPT, Gemini and DeepSeek can sit in the same project group, and you choose which model fills each seat. Give the hard work to a strong model and the simple work to a cheap one.',
      allTitle: 'One app for all of it',
      allBody: 'Teamwork, model setup, accounts, Skills and MCP, and usage are all built into Hikoo, so you don’t need a separate tool for each.',
      allNote: 'It connects to 38 AI tools and 48 model providers, plus models running on your own computer.',
      standinTitle: 'Work that doesn’t stop halfway',
      standinBody: 'Line up stand-ins for a seat. When one runs out of quota, the next carries on and the chat says who stepped in. You choose whether it switches on its own or asks you first.',
      standinNote: 'When an API account hits its rate limit, Hikoo moves to the next one. When a conversation gets too long, it starts a new session and carries the progress over.',
      awayTitle: 'Check in when you’re away',
      awayBody: 'Connect your secretary to WeChat or Lark, then message it from anywhere to ask how things are going or hand over something new.',
      awayPhone: 'Install Hikoo on your phone and pair it with a code to open the full workbench: check progress, reply to messages and approve actions.',
      awayNote: 'Your computer has to be on with Hikoo running. If something you asked for in the chat needs approval, you confirm it in Hikoo.',
      computersTitle: 'Several computers, one workbench',
      computersBody: 'Install Hikoo on the other computer too, and members of a project group can work there. Or just borrow it to build or test on a real device. It doesn’t need an AI account of its own.',
      outsideTitle: 'Run Hikoo from the AI you already use',
      outsideBody: 'Send the setup message to Claude Code, Codex, Cursor or Antigravity and it can act as your secretary: it hands work to your project groups and brings the results back.',
    },
    more: {
      heading: 'The everyday things are in here too.',
      secretaryTitle: 'A personal secretary',
      secretaryBody: 'It has its own personality and memory, and can look in on your project groups on a schedule. If nothing is wrong, the check uses no quota.',
      switchTitle: 'Switch AIs mid-conversation',
      switchBody: 'Bring in a different AI in the same thread, and it picks up what was said before.',
      copiesTitle: 'No clashes over code',
      copiesBody: 'Each AI can work in its own copy of the code. On macOS and Linux you can also limit it to writing inside the workspace.',
      searchTitle: 'Search every past chat',
      searchBody: 'Find conversations from different AI tools in one place and carry on from there.',
      toolsTitle: 'Install tools once',
      toolsBody: 'One set of Skills and MCP servers, shared by every AI.',
      usageTitle: 'One usage ledger',
      usageBody: 'See what each AI has used in one place, plus what is left where the quota can be read.',
      termsTitle: 'Split terminals',
      termsBody: 'Up to 8 AI terminals on one screen (macOS and Linux). On Windows they open in the system terminal.',
      templatesTitle: 'Ready-made templates',
      templatesBody: 'Pick one for a project group, a secretary or a Skill and start from there.',
      pluginsTitle: 'Plugins',
      pluginsBody: 'Every feature is a plugin, and you can write your own chat channels and AI adapters.',
    },
    trust: {
      heading: 'The code is public, and your data is on your computer by default.',
      openTitle: 'Open source, no sign-up',
      openBody: 'All the code is public and you don’t need a Hikoo account to use it. There is no analytics or tracking, and you can turn off the update check and the anonymous install count.',
      filesTitle: 'Files you can take with you',
      filesBody: 'Identities, workspaces, Skills and MCP resources live in ~/.hikoo by default, in open formats you can read, back up and move. Model keys are encrypted and kept on your computer.',
      accountsTitle: 'Accounts stay separate',
      accountsBody: 'When an outside AI such as Claude Code hands work to Hikoo, it keeps its own login. What it sends over is the task, not its account or keys.',
      remoteTitle: 'Closed to other devices by default',
      remoteBody: 'To connect from another device, you first turn access on, then pair it with a one-time code that expires in 3 minutes. The connection is encrypted.',
    },
    suite: {
      heading: 'One main app, and five tools you can use on their own.',
      lead: 'The main app has everything. If you only want one part, download it separately.',
    },
    start: {
      heading: 'First time? Follow the manual.',
      lead: 'The first chapter goes from installing Hikoo to connecting the AI tools on your computer.',
      ctaDocs: 'Open the manual',
    },
  },
};

/**
 * Places kept for the promo films. A place shows its picture, or nothing, until a film is set.
 * To fill one: put the file in site/assets/films/ and write './assets/films/<name>.mp4' here, per language.
 */
const FILMS = {
  hero: { zh: '', en: '' }, // 1 · first screen, 20 s
  standin: { zh: '', en: '' }, // 2 · a stand-in takes over, 20 s
  phone: { zh: '', en: '' }, // 3 · on a phone, 20 s, needs the phone app
  computers: { zh: '', en: '' }, // 4 · several computers, 30 s, needs v0.1.13
  outside: { zh: '', en: '' }, // 5 · run Hikoo from another AI, 30 s, needs v0.1.13
  models: { zh: '', en: '' }, // 6 · setting up models, 20 s
  start: { zh: '', en: '' }, // 7 · first steps, 90 s, needs v0.1.13
};

const SUITE_ITEMS = {
  zh: [
    {
      badge: '主应用',
      en: 'As AI Has Written',
      title: '如AI所书',
      desc: '项目组、秘书、多 AI 对话和终端分屏都在这里，也装着下面五个工具。',
      href: './as-ai-has-written/',
      dlHref: './download/#desktop-main',
      cta: '看介绍',
      dlCta: '下载',
      main: true,
    },
    {
      badge: '可单独用',
      en: 'Library of AI',
      title: '友AI之馆',
      desc: '管工作区和代码分支。一个项目开几份副本，各改各的。',
      href: './library-of-ai/',
      dlHref: './download/#sub-workspace',
      cta: '看介绍',
      dlCta: '下载',
    },
    {
      badge: '可单独用',
      en: 'Echoes of AI',
      title: 'AI的回响',
      desc: '搜历史对话。在各个 AI 工具里聊过的，都能找到、接着聊。',
      href: './echoes-of-ai/',
      dlHref: './download/#sub-session',
      cta: '看介绍',
      dlCta: '下载',
    },
    {
      badge: '可单独用',
      en: 'Gate of AI',
      title: '万径通',
      desc: '管模型。48 个模型服务都有现成配置，一个出错自动换下一个，密钥存在本机。',
      href: './gate-of-ai/',
      dlHref: './download/#sub-gateway',
      cta: '看介绍',
      dlCta: '下载',
    },
    {
      badge: '可单独用',
      en: 'Path of AI',
      title: '命途',
      desc: '管身份。38 种 AI 工具的账号、额度和人设都在这里设置。',
      href: './path-of-ai/',
      dlHref: './download/#sub-identity',
      cta: '看介绍',
      dlCta: '下载',
    },
    {
      badge: '可单独用',
      en: 'Hand of AI',
      title: 'AI之手',
      desc: '管工具。Skill 和 MCP 装好一份，分给不同的 AI 用。',
      href: './hand-of-ai/',
      dlHref: './download/#sub-skill-mcp',
      cta: '看介绍',
      dlCta: '下载',
    },
  ],
  en: [
    {
      badge: 'Main app',
      en: '如AI所书',
      title: 'As AI Has Written',
      desc: 'Project groups, secretaries, multi-AI chats and split terminals, with the five tools below built in.',
      href: './as-ai-has-written/',
      dlHref: './download/#desktop-main',
      cta: 'Learn more',
      dlCta: 'Download',
      main: true,
    },
    {
      badge: 'Works on its own',
      en: '友AI之馆',
      title: 'Library of AI',
      desc: 'Workspaces and code branches. Open several copies of one project and change each on its own.',
      href: './library-of-ai/',
      dlHref: './download/#sub-workspace',
      cta: 'Learn more',
      dlCta: 'Download',
    },
    {
      badge: 'Works on its own',
      en: 'AI的回响',
      title: 'Echoes of AI',
      desc: 'Past chats. Find conversations from any of your AI tools and carry on from there.',
      href: './echoes-of-ai/',
      dlHref: './download/#sub-session',
      cta: 'Learn more',
      dlCta: 'Download',
    },
    {
      badge: 'Works on its own',
      en: '万径通',
      title: 'Gate of AI',
      desc: 'Models. Ready-made setups for 48 providers, automatic failover, and keys kept on your computer.',
      href: './gate-of-ai/',
      dlHref: './download/#sub-gateway',
      cta: 'Learn more',
      dlCta: 'Download',
    },
    {
      badge: 'Works on its own',
      en: '命途',
      title: 'Path of AI',
      desc: 'Identities. Accounts, quotas and personas for 38 AI tools, set up in one place.',
      href: './path-of-ai/',
      dlHref: './download/#sub-identity',
      cta: 'Learn more',
      dlCta: 'Download',
    },
    {
      badge: 'Works on its own',
      en: 'AI之手',
      title: 'Hand of AI',
      desc: 'Tools. Install Skills and MCP servers once and share them between your AIs.',
      href: './hand-of-ai/',
      dlHref: './download/#sub-skill-mcp',
      cta: 'Learn more',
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

  function renderFilms(lang) {
    const copy = getCopy(lang).film;
    for (const figure of document.querySelectorAll('[data-film]')) {
      const src = FILMS[figure.dataset.film]?.[lang];
      const caption = figure.querySelector('figcaption');
      figure.querySelector('video')?.remove();
      figure.classList.toggle('has-film', Boolean(src));
      if (caption) caption.textContent = src ? copy.playing : copy.still;
      if (!src) continue;
      const video = document.createElement('video');
      video.src = src;
      video.controls = true;
      video.playsInline = true;
      const still = figure.querySelector(`img[data-lang-only="${lang}"]`);
      // Without a still for the cover, load just enough to show the first frame.
      video.preload = still ? 'none' : 'metadata';
      if (still) {
        video.poster = still.src;
        video.setAttribute('aria-label', still.alt);
      }
      figure.prepend(video);
    }
  }

  /** Shows the parts of the page that need a version once that version is the released one. */
  function revealReleased(version) {
    for (const el of document.querySelectorAll('[data-since]')) {
      el.hidden = version.localeCompare(el.dataset.since, 'en', { numeric: true }) < 0;
    }
  }

  async function hydrateOverview() {
    registerPageCopy(PAGE_COPY);
    const lang = getCurrentLang();
    renderSuiteDirectory(lang);
    renderHeroDownload(lang);
    renderFilms(lang);

    try {
      const res = await loadReleaseData({
        manifestUrl: './releases-latest.json',
        allowGitHubFallback: false,
        timeoutMs: 2500,
      });
      if (res?.manifest?.hasArtifacts) {
        runtimeState.manifest = res.manifest;
        renderHeroDownload(getCurrentLang());
        revealReleased(res.manifest.version);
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
    renderFilms(nextLang);
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hydrateOverview);
  } else {
    hydrateOverview();
  }
}
