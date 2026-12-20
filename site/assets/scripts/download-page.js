/**
 * Hikoo Web Release & Download Page Controller
 * Static-first via ../releases-latest.json with graceful GitHub Releases API fallback,
 * UA platform recommendation, 6-app x multi-platform matrix, SHA256 copy, and safe notes rendering.
 */

import { formatPlatformLabel, getCurrentLang, t } from './i18n.js';
import {
  APP_CATALOG,
  GITHUB_RELEASES_URL,
  PLATFORM_SLOTS,
  detectPlatform,
  formatBytes,
  formatPublishedDate,
  isSafeHttpsUrl,
  loadReleaseData,
  matchArtifactsForSlot,
  truncateHashMiddle,
} from './release-core.js';
import { copyToClipboard, showToast } from './site-chrome.js';

const APP_COPY_KEYS = {
  'desktop-main': { title: 'dl_app_main_title', desc: 'dl_app_main_desc' },
  'sub-gateway': { title: 'dl_app_gateway_title', desc: 'dl_app_gateway_desc' },
  'sub-skill-mcp': { title: 'dl_app_tools_title', desc: 'dl_app_tools_desc' },
  'sub-identity': { title: 'dl_app_identity_title', desc: 'dl_app_identity_desc' },
  'sub-workspace': { title: 'dl_app_workspace_title', desc: 'dl_app_workspace_desc' },
  'sub-session': { title: 'dl_app_session_title', desc: 'dl_app_session_desc' },
};

const SLOT_COPY_KEYS = {
  'macos-arm64': { label: 'dl_slot_macos_arm64', sub: 'dl_slot_macos_arm64_sub' },
  'macos-x64': { label: 'dl_slot_macos_x64', sub: 'dl_slot_macos_x64_sub' },
  'windows-x64': { label: 'dl_slot_windows_x64', sub: 'dl_slot_windows_x64_sub' },
  'linux-x64': { label: 'dl_slot_linux_x64', sub: 'dl_slot_linux_x64_sub' },
};

const SVG_NS = 'http://www.w3.org/2000/svg';

function createIcon(type) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 20 20');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('icon');

  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.6');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');

  if (type === 'download') {
    path.setAttribute('d', 'M10 3.5V12.5M10 12.5L6.5 9M10 12.5L13.5 9M4 15.5H16');
  } else if (type === 'copy') {
    path.setAttribute('d', 'M7.5 7.5H14.5C15.05 7.5 15.5 7.95 15.5 8.5V15.5C15.5 16.05 15.05 16.5 14.5 16.5H7.5C6.95 16.5 6.5 16.05 6.5 15.5V8.5C6.5 7.95 6.95 7.5 7.5 7.5ZM4.5 12.5H4C3.45 12.5 3 12.05 3 11.5V4.5C3 3.95 3.45 3.5 4 3.5H11C11.55 3.5 12 3.95 12 4.5V5');
  } else if (type === 'check') {
    path.setAttribute('d', 'M4.5 10.5L8.2 14.2L15.8 6.2');
  } else if (type === 'external') {
    path.setAttribute('d', 'M11.5 4H16V8.5M15.5 4.5L9.5 10.5M14 11.5V15C14 15.55 13.55 16 13 16H5C4.45 16 4 15.55 4 15V7C4 6.45 4.45 6 5 6H8.5');
  } else if (type === 'refresh') {
    path.setAttribute('d', 'M15.5 10A5.5 5.5 0 1 1 13.9 6.1M15.5 4.5V7.5H12.5');
  }

  svg.appendChild(path);
  return svg;
}

const state = {
  releaseResult: null,
  loading: true,
  platform: detectPlatform({
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    userAgentData: navigator.userAgentData,
  }),
  filterGroup: 'all',
  syncing: false,
};

function getEffectiveManifest() {
  return state.releaseResult?.manifest || null;
}

function getSourceBannerCopy(lang) {
  if (state.loading) return t('dl_source_loading', null, lang);
  const res = state.releaseResult;
  if (!res) return t('dl_source_static', null, lang);
  if (res.status === 'ready' && res.source === 'github-api') return t('dl_source_github', null, lang);
  if (res.status === 'ready') return t('dl_source_static', null, lang);
  if (res.status === 'unavailable') return t('dl_source_unavailable', null, lang);
  return t('dl_source_pending', null, lang);
}

function createShaCopyButton(sha256, lang) {
  if (!sha256) {
    const span = document.createElement('span');
    span.className = 'sha-placeholder';
    span.textContent = t('dl_sha_unavailable', null, lang);
    return span;
  }

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'sha-copy-btn';
  btn.title = sha256;
  btn.setAttribute('aria-label', `${t('dl_btn_copy_sha', null, lang)} (${truncateHashMiddle(sha256)})`);

  const hashSpan = document.createElement('code');
  hashSpan.className = 'sha-preview';
  hashSpan.textContent = truncateHashMiddle(sha256);

  const labelSpan = document.createElement('span');
  labelSpan.className = 'sha-copy-label';
  labelSpan.textContent = t('dl_btn_copy_sha', null, lang);

  const iconSlot = document.createElement('span');
  iconSlot.className = 'sha-icon-slot';
  iconSlot.appendChild(createIcon('copy'));

  btn.append(iconSlot, hashSpan, labelSpan);

  let resetTimer = null;
  btn.addEventListener('click', async () => {
    const ok = await copyToClipboard(sha256);
    if (ok) {
      btn.classList.add('is-copied');
      iconSlot.replaceChildren(createIcon('check'));
      labelSpan.textContent = t('dl_btn_copied_sha', null, getCurrentLang());
      showToast(t('dl_copied_toast', null, getCurrentLang()));
      if (resetTimer) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        btn.classList.remove('is-copied');
        iconSlot.replaceChildren(createIcon('copy'));
        labelSpan.textContent = t('dl_btn_copy_sha', null, getCurrentLang());
      }, 2000);
    } else {
      showToast(t('dl_copy_failed_toast', null, getCurrentLang()));
    }
  });

  return btn;
}

function renderReleaseStatus(lang) {
  const statusEl = document.getElementById('release-source-status');
  const versionPillEl = document.getElementById('release-version-pill');
  const dateEl = document.getElementById('release-published-date');
  const channelEl = document.getElementById('release-channel-pill');
  const ghLinkEl = document.getElementById('release-github-direct');
  const manifest = getEffectiveManifest();

  if (statusEl) {
    statusEl.textContent = getSourceBannerCopy(lang);
    statusEl.dataset.state = state.releaseResult?.status || 'pending';
  }

  if (versionPillEl) {
    versionPillEl.textContent = manifest?.version
      ? `v${manifest.version}`
      : t('dl_version_pending', null, lang);
  }

  if (channelEl) {
    const chKey = manifest?.channel === 'prerelease' ? 'dl_channel_prerelease' : 'dl_channel_stable';
    channelEl.textContent = t(chKey, null, lang);
  }

  if (dateEl) {
    const formatted = formatPublishedDate(manifest?.publishedAt, lang);
    if (formatted) {
      dateEl.hidden = false;
      dateEl.textContent = t('dl_published_at', { date: formatted }, lang);
    } else {
      dateEl.hidden = true;
      dateEl.textContent = '';
    }
  }

  if (ghLinkEl) {
    ghLinkEl.href = isSafeHttpsUrl(manifest?.releaseUrl) ? manifest.releaseUrl : GITHUB_RELEASES_URL;
  }
}

function renderRecommendedCard(lang) {
  const container = document.getElementById('recommended-release-card');
  if (!container) return;
  container.replaceChildren();

  const manifest = getEffectiveManifest();
  const mainApp = manifest?.apps?.['desktop-main'];
  const releaseUrl = isSafeHttpsUrl(manifest?.releaseUrl) ? manifest.releaseUrl : GITHUB_RELEASES_URL;

  const targetSlot = PLATFORM_SLOTS.find((s) => s.id === state.platform.slotId) || PLATFORM_SLOTS[0];
  const matched = mainApp ? matchArtifactsForSlot(mainApp.artifacts, targetSlot) : [];
  const primaryArtifact = matched[0] || (mainApp?.artifacts?.[0] ?? null);

  const infoCol = document.createElement('div');
  infoCol.className = 'rec-info';

  const detectLine = document.createElement('p');
  detectLine.className = 'rec-detect-line';
  if (state.platform.isDesktop && state.platform.slotId) {
    detectLine.textContent = t('dl_rec_detected', { platform: formatPlatformLabel(state.platform, lang) }, lang);
  } else if (state.platform.os === 'mobile') {
    detectLine.textContent = t('dl_rec_mobile', null, lang);
  } else {
    detectLine.textContent = t('dl_rec_unknown', null, lang);
  }

  const heading = document.createElement('h2');
  heading.className = 'rec-title';
  heading.textContent = t('dl_app_main_title', null, lang);

  const desc = document.createElement('p');
  desc.className = 'rec-desc';
  desc.textContent = primaryArtifact
    ? t('dl_app_main_desc', null, lang)
    : t('dl_rec_pending_desc', null, lang);

  infoCol.append(detectLine, heading, desc);

  const actionCol = document.createElement('div');
  actionCol.className = 'rec-actions';

  if (primaryArtifact) {
    const dlBtn = document.createElement('a');
    dlBtn.className = 'btn btn-primary btn-lg';
    dlBtn.href = primaryArtifact.url;
    dlBtn.rel = 'noopener noreferrer';
    dlBtn.append(
      createIcon('download'),
      document.createTextNode(t('dl_rec_cta_download', {
        app: 'Hikoo',
        format: `.${primaryArtifact.format}`,
      }, lang)),
    );

    const metaRow = document.createElement('div');
    metaRow.className = 'rec-meta-row';

    const fileSpan = document.createElement('span');
    fileSpan.className = 'rec-filename';
    fileSpan.textContent = primaryArtifact.filename;
    fileSpan.title = primaryArtifact.filename;

    const sizeText = formatBytes(primaryArtifact.sizeBytes, lang);
    if (sizeText) {
      const sizeSpan = document.createElement('span');
      sizeSpan.className = 'rec-size';
      sizeSpan.textContent = sizeText;
      metaRow.append(fileSpan, sizeSpan);
    } else {
      metaRow.append(fileSpan);
    }

    actionCol.append(dlBtn, metaRow, createShaCopyButton(primaryArtifact.sha256, lang));
  } else {
    const pendingBtn = document.createElement('a');
    pendingBtn.className = 'btn btn-primary btn-lg';
    pendingBtn.href = releaseUrl;
    pendingBtn.target = '_blank';
    pendingBtn.rel = 'noopener noreferrer';
    pendingBtn.append(
      createIcon('external'),
      document.createTextNode(t('dl_rec_cta_pending', null, lang)),
    );

    const secondaryRow = document.createElement('div');
    secondaryRow.className = 'rec-secondary-row';

    const jumpLink = document.createElement('a');
    jumpLink.className = 'text-link';
    jumpLink.href = '#app-matrix';
    jumpLink.textContent = t('dl_rec_other_arch', null, lang);

    secondaryRow.appendChild(jumpLink);
    actionCol.append(pendingBtn, secondaryRow);
  }

  container.append(infoCol, actionCol);
}

function renderFilterTabs(lang) {
  const bar = document.getElementById('platform-filter-bar');
  if (!bar) return;
  bar.replaceChildren();

  const groups = [
    { id: 'all', key: 'dl_filter_all' },
    { id: 'macos', key: 'dl_filter_macos' },
    { id: 'windows', key: 'dl_filter_windows' },
    { id: 'linux', key: 'dl_filter_linux' },
  ];

  for (const group of groups) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-tab';
    const isActive = state.filterGroup === group.id;
    const isRecommended = state.platform.isDesktop && state.platform.filterGroup === group.id;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));

    const label = document.createElement('span');
    label.textContent = t(group.key, null, lang);
    btn.appendChild(label);

    if (isRecommended) {
      const pill = document.createElement('span');
      pill.className = 'rec-dot-pill';
      pill.textContent = t('dl_recommended_pill', null, lang);
      btn.appendChild(pill);
    }

    btn.addEventListener('click', () => {
      state.filterGroup = group.id;
      renderFilterTabs(getCurrentLang());
      renderAppMatrix(getCurrentLang());
    });

    bar.appendChild(btn);
  }
}

function buildSlotRow(slot, appArtifacts, releaseUrl, lang) {
  const row = document.createElement('div');
  row.className = 'platform-row';
  const isRecommendedSlot = state.platform.isDesktop && state.platform.slotId === slot.id;
  if (isRecommendedSlot) {
    row.classList.add('is-recommended');
  }

  const matches = matchArtifactsForSlot(appArtifacts, slot);
  const slotCopy = SLOT_COPY_KEYS[slot.id];

  const left = document.createElement('div');
  left.className = 'platform-row-label';

  const titleWrap = document.createElement('div');
  titleWrap.className = 'platform-name-wrap';

  const nameSpan = document.createElement('span');
  nameSpan.className = 'platform-name';
  nameSpan.textContent = t(slotCopy.label, null, lang);
  titleWrap.appendChild(nameSpan);

  if (isRecommendedSlot) {
    const recBadge = document.createElement('span');
    recBadge.className = 'badge badge-recommended';
    recBadge.textContent = t('dl_recommended_pill', null, lang);
    titleWrap.appendChild(recBadge);
  }

  const subSpan = document.createElement('span');
  subSpan.className = 'platform-sub';
  subSpan.textContent = t(slotCopy.sub, null, lang);

  left.append(titleWrap, subSpan);

  const right = document.createElement('div');
  right.className = 'platform-row-actions';

  if (matches.length > 0) {
    for (const artifact of matches) {
      const item = document.createElement('div');
      item.className = 'artifact-item';

      const dlLink = document.createElement('a');
      dlLink.className = 'btn btn-secondary btn-sm';
      dlLink.href = artifact.url;
      dlLink.rel = 'noopener noreferrer';
      dlLink.title = artifact.filename;

      const sizeText = formatBytes(artifact.sizeBytes, lang);
      const formatLabel = `.${artifact.format}`;
      dlLink.append(
        createIcon('download'),
        document.createTextNode(sizeText ? `${formatLabel} · ${sizeText}` : `${t('dl_btn_download', null, lang)} ${formatLabel}`),
      );

      item.append(dlLink, createShaCopyButton(artifact.sha256, lang));
      right.appendChild(item);
    }
  } else {
    const emptyWrap = document.createElement('div');
    emptyWrap.className = 'artifact-pending';

    const statusTag = document.createElement('span');
    statusTag.className = 'pending-pill';
    statusTag.textContent = t('dl_btn_coming_soon', null, lang);

    const ghLink = document.createElement('a');
    ghLink.className = 'pending-link';
    ghLink.href = releaseUrl;
    ghLink.target = '_blank';
    ghLink.rel = 'noopener noreferrer';
    ghLink.textContent = t('dl_btn_view_releases', null, lang);

    emptyWrap.append(statusTag, ghLink);
    right.appendChild(emptyWrap);
  }

  row.append(left, right);
  return row;
}

function renderAppMatrix(lang) {
  const container = document.getElementById('app-matrix-grid');
  if (!container) return;
  container.replaceChildren();

  const manifest = getEffectiveManifest();
  const releaseUrl = isSafeHttpsUrl(manifest?.releaseUrl) ? manifest.releaseUrl : GITHUB_RELEASES_URL;
  const visibleSlots = state.filterGroup === 'all'
    ? PLATFORM_SLOTS
    : PLATFORM_SLOTS.filter((s) => s.filterGroup === state.filterGroup);

  for (const meta of APP_CATALOG) {
    const appData = manifest?.apps?.[meta.id] || { id: meta.id, name: meta.contractName, version: null, artifacts: [] };
    const copyKeys = APP_COPY_KEYS[meta.id];

    const card = document.createElement('article');
    card.id = meta.id;
    card.className = meta.primary ? 'app-card app-card-main' : 'app-card';

    const head = document.createElement('header');
    head.className = 'app-card-header';

    const headLeft = document.createElement('div');
    headLeft.className = 'app-card-heading';

    const badges = document.createElement('div');
    badges.className = 'app-card-badges';

    const roleBadge = document.createElement('span');
    roleBadge.className = meta.primary ? 'badge badge-accent' : 'badge badge-neutral';
    roleBadge.textContent = t(meta.primary ? 'dl_badge_main' : 'dl_badge_plugin', null, lang);

    const verBadge = document.createElement('span');
    verBadge.className = 'badge badge-mono';
    verBadge.textContent = appData.version ? `v${appData.version}` : t('dl_version_pending', null, lang);

    badges.append(roleBadge, verBadge);

    const title = document.createElement('h3');
    title.className = 'app-card-title';
    title.textContent = t(copyKeys.title, null, lang);

    const desc = document.createElement('p');
    desc.className = 'app-card-desc';
    desc.textContent = t(copyKeys.desc, null, lang);

    headLeft.append(badges, title, desc);

    const repoLink = document.createElement('a');
    repoLink.className = 'repo-pill';
    repoLink.href = meta.repoUrl;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.append(document.createTextNode(meta.repoSlug), createIcon('external'));

    head.append(headLeft, repoLink);

    const list = document.createElement('div');
    list.className = 'platform-list';

    for (const slot of visibleSlots) {
      list.appendChild(buildSlotRow(slot, appData.artifacts, releaseUrl, lang));
    }

    card.append(head, list);
    container.appendChild(card);
  }

  // Symmetrical 6th grid cell: Open-source local build companion
  const companion = document.createElement('aside');
  companion.className = 'matrix-companion-card';

  const compTop = document.createElement('div');
  const compBadges = document.createElement('div');
  compBadges.className = 'app-card-badges';
  const compBadge = document.createElement('span');
  compBadge.className = 'badge badge-neutral';
  compBadge.textContent = t('dl_companion_badge', null, lang);
  compBadges.appendChild(compBadge);

  const compTitle = document.createElement('h3');
  compTitle.className = 'app-card-title';
  compTitle.textContent = t('dl_companion_title', null, lang);

  const compDesc = document.createElement('p');
  compDesc.className = 'app-card-desc';
  compDesc.textContent = t('dl_companion_desc', null, lang);

  compTop.append(compBadges, compTitle, compDesc);

  const compCmd = document.createElement('pre');
  compCmd.className = 'companion-cmd';
  const compCode = document.createElement('code');
  compCode.textContent = 'cd vortex-of-ai\npnpm install --frozen-lockfile\npnpm run build && pnpm desktop:dev';
  compCmd.appendChild(compCode);

  const compActions = document.createElement('div');
  compActions.className = 'companion-actions';

  const guideLink = document.createElement('a');
  guideLink.className = 'btn btn-secondary btn-sm';
  guideLink.href = 'https://github.com/hikoohq/hikoo#build-from-source';
  guideLink.target = '_blank';
  guideLink.rel = 'noopener noreferrer';
  guideLink.append(document.createTextNode(t('dl_companion_cta_guide', null, lang)), createIcon('external'));

  const marketLink = document.createElement('a');
  marketLink.className = 'btn btn-ghost btn-sm';
  marketLink.href = 'https://hikoohq.com/market';
  marketLink.target = '_blank';
  marketLink.rel = 'noopener noreferrer';
  marketLink.append(document.createTextNode(t('dl_companion_cta_market', null, lang)), createIcon('external'));

  compActions.append(guideLink, marketLink);
  companion.append(compTop, compCmd, compActions);
  container.appendChild(companion);
}

const RELEASE_NOTE_EN_TRANSLATIONS = [
  [
    /macOS（Apple Silicon \/ Intel）、Windows x64、Linux x64/g,
    'macOS (Apple Silicon / Intel), Windows x64, Linux x64',
  ],
  [
    /主应用安装包见下方[，,]\s*5\s*款独立应用安装包在各自源码仓发布/g,
    'Main app installers are listed below; the 5 standalone apps are published in their respective repositories:',
  ],
  [
    /macOS\s*安装包已签名及公证/g,
    'macOS installers are Developer ID signed and notarized',
  ],
];

function localizeNoteLine(text, lang) {
  if (lang !== 'en') return text;
  let out = text;
  for (const [pattern, replacement] of RELEASE_NOTE_EN_TRANSLATIONS) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

function appendInlineMarkdown(parent, text) {
  const tokenRe = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|`([^`]+)`/g;
  let lastIndex = 0;
  let match;
  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
    }
    if (match[1] && match[2]) {
      if (isSafeHttpsUrl(match[2])) {
        const a = document.createElement('a');
        a.className = 'text-link';
        a.href = match[2];
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = match[1];
        parent.appendChild(a);
      } else {
        parent.appendChild(document.createTextNode(match[1]));
      }
    } else if (match[3]) {
      const code = document.createElement('code');
      code.textContent = match[3];
      parent.appendChild(code);
    }
    lastIndex = tokenRe.lastIndex;
  }
  if (lastIndex < text.length) {
    parent.appendChild(document.createTextNode(text.slice(lastIndex)));
  }
}

function renderSafeNotes(notesText, lang) {
  const container = document.getElementById('release-notes-body');
  if (!container) return;
  container.replaceChildren();

  const cleaned = typeof notesText === 'string' ? notesText.trim() : '';
  if (!cleaned) {
    const emptyTitle = document.createElement('p');
    emptyTitle.className = 'notes-empty-title';
    emptyTitle.textContent = t('dl_notes_empty_title', null, lang);

    const emptyBody = document.createElement('p');
    emptyBody.className = 'notes-empty-body';
    emptyBody.textContent = t('dl_notes_empty_body', null, lang);

    container.append(emptyTitle, emptyBody);
    return;
  }

  const lines = cleaned.split(/\r?\n/);
  let currentList = null;
  let currentSubList = null;
  let lastTopItem = null;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      currentList = null;
      currentSubList = null;
      lastTopItem = null;
      continue;
    }

    const indent = rawLine.length - rawLine.trimStart().length;

    if (/^#{1,3}\s+/.test(trimmed)) {
      currentList = null;
      currentSubList = null;
      lastTopItem = null;
      const h = document.createElement('h4');
      h.className = 'notes-subheading';
      appendInlineMarkdown(h, localizeNoteLine(trimmed.replace(/^#{1,3}\s+/, ''), lang));
      container.appendChild(h);
    } else if (/^[-*]\s+/.test(trimmed)) {
      const itemText = localizeNoteLine(trimmed.replace(/^[-*]\s+/, ''), lang);
      if (indent >= 2 && lastTopItem) {
        if (!currentSubList) {
          currentSubList = document.createElement('ul');
          currentSubList.className = 'notes-sublist';
          lastTopItem.appendChild(currentSubList);
        }
        const subLi = document.createElement('li');
        appendInlineMarkdown(subLi, itemText);
        currentSubList.appendChild(subLi);
      } else {
        currentSubList = null;
        if (!currentList) {
          currentList = document.createElement('ul');
          currentList.className = 'notes-list';
          container.appendChild(currentList);
        }
        const li = document.createElement('li');
        appendInlineMarkdown(li, itemText);
        currentList.appendChild(li);
        lastTopItem = li;
      }
    } else {
      currentList = null;
      currentSubList = null;
      lastTopItem = null;
      const p = document.createElement('p');
      p.className = 'notes-para';
      appendInlineMarkdown(p, localizeNoteLine(trimmed, lang));
      container.appendChild(p);
    }
  }
}

function renderAll() {
  if (state.loading) return;
  const recCard = document.getElementById('recommended-release-card');
  const grid = document.getElementById('app-matrix-grid');
  recCard?.removeAttribute('aria-busy');
  grid?.removeAttribute('aria-busy');
  const lang = getCurrentLang();
  renderReleaseStatus(lang);
  renderRecommendedCard(lang);
  renderFilterTabs(lang);
  renderAppMatrix(lang);
  renderSafeNotes(getEffectiveManifest()?.notes || '', lang);
}

async function refinePlatformFromClientHints() {
  try {
    if (navigator.userAgentData && typeof navigator.userAgentData.getHighEntropyValues === 'function') {
      const hints = await navigator.userAgentData.getHighEntropyValues(['architecture', 'platform']);
      const nextPlatform = detectPlatform({
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        userAgentData: {
          mobile: navigator.userAgentData.mobile,
          platform: hints.platform || navigator.userAgentData.platform,
          architecture: hints.architecture,
        },
      });
      if (
        nextPlatform.slotId !== state.platform.slotId ||
        nextPlatform.os !== state.platform.os ||
        nextPlatform.filterGroup !== state.platform.filterGroup
      ) {
        state.platform = nextPlatform;
        renderAll();
      }
    }
  } catch (_) {
    // Client Hints optional
  }
}

async function handleLiveRefresh() {
  if (state.syncing) return;
  const btn = document.getElementById('refresh-github-btn');
  state.syncing = true;
  if (btn) {
    btn.disabled = true;
    btn.textContent = t('dl_refreshing');
  }

  try {
    const result = await loadReleaseData({
      manifestUrl: '../releases-latest.json',
      forceGitHub: true,
      allowGitHubFallback: true,
      timeoutMs: 5000,
    });
    if (result.status === 'ready') {
      state.releaseResult = result;
      renderAll();
      showToast(t('dl_sync_found_toast', { version: `v${result.manifest.version || ''}` }));
    } else if (result.fallbackReason === 'not_found') {
      showToast(t('dl_sync_none_toast'));
    } else {
      showToast(t('dl_sync_error_toast'));
    }
  } finally {
    state.syncing = false;
    if (btn) {
      btn.disabled = false;
      btn.textContent = t('dl_refresh_btn');
    }
  }
}

function initVerifyCopyButtons() {
  document.querySelectorAll('[data-copy-cmd]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const cmd = btn.getAttribute('data-copy-cmd');
      const ok = await copyToClipboard(cmd);
      showToast(t(ok ? 'dl_copied_toast' : 'dl_copy_failed_toast'));
    });
  });
}

function scrollToHashTarget() {
  const rawHash = window.location.hash;
  if (!rawHash || rawHash.length < 2) return;
  let targetId;
  try {
    targetId = decodeURIComponent(rawHash.slice(1));
  } catch (_) {
    targetId = rawHash.slice(1);
  }
  window.requestAnimationFrame(() => {
    const target = document.getElementById(targetId);
    if (!target || !target.isConnected) return;
    target.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
}

async function initDownloadPage() {
  if (document.body?.dataset?.page !== 'download') return;

  const params = new URLSearchParams(window.location.search);
  const manifestUrl = document.body.dataset.manifestUrl || '../releases-latest.json';
  const liveMode = params.get('live') === '1';

  const refreshBtn = document.getElementById('refresh-github-btn');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', handleLiveRefresh);
  }
  initVerifyCopyButtons();

  window.addEventListener('hashchange', scrollToHashTarget);
  window.addEventListener('hikoo:lang', () => {
    renderAll();
  });

  state.releaseResult = await loadReleaseData({
    manifestUrl,
    allowGitHubFallback: true,
    fallbackOnEmptyManifest: liveMode,
    timeoutMs: 4000,
  });
  state.loading = false;

  renderAll();
  scrollToHashTarget();
  refinePlatformFromClientHints();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDownloadPage);
} else {
  initDownloadPage();
}
