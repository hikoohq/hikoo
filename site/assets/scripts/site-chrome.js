/**
 * Hikoo Static Site — Shared Chrome & Interactive Controls
 * Handles theme switching, bilingual switching, mobile navigation drawer,
 * accessible clipboard toast, and homepage workbench specimen tabs.
 */

import { applyI18nToDom, formatPlatformLabel, getCurrentLang, t } from './i18n.js';
import { detectPlatform, loadReleaseData } from './release-core.js';

let toastTimer = null;

export function showToast(message) {
  let el = document.getElementById('hikoo-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'hikoo-toast';
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add('is-visible');
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    el.classList.remove('is-visible');
  }, 2400);
}

export async function copyToClipboard(text) {
  if (!text) return false;
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_) {
    // Fall back to execCommand below
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    area.style.pointerEvents = 'none';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch (_) {
    return false;
  }
}

function getCurrentTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function updateThemeButton(btn, theme, lang) {
  if (!btn) return;
  const isDark = theme === 'dark';
  btn.setAttribute('aria-pressed', String(isDark));
  btn.setAttribute('aria-label', t(isDark ? 'theme_to_light' : 'theme_to_dark', null, lang));
  const label = btn.querySelector('[data-theme-label]');
  if (label) {
    label.textContent = t(isDark ? 'theme_night' : 'theme_day', null, lang);
  }
}

function setTheme(theme) {
  const next = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  try {
    window.localStorage.setItem('hikoo-site-theme', next);
  } catch (_) {}
  const lang = getCurrentLang();
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    updateThemeButton(btn, next, lang);
  });
}

function setLang(lang) {
  const next = lang === 'en' ? 'en' : 'zh';
  try {
    window.localStorage.setItem('hikoo-site-lang', next);
  } catch (_) {}
  applyI18nToDom(next);
  const theme = getCurrentTheme();
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    updateThemeButton(btn, theme, next);
  });
  updateHomeDynamicMeta(next);
  window.dispatchEvent(new CustomEvent('hikoo:langchange', { detail: { lang: next } }));
}

function initMobileMenu() {
  const toggleBtn = document.querySelector('[data-menu-toggle]');
  const drawer = document.getElementById('mobile-nav-drawer');
  if (!toggleBtn || !drawer) return;

  const setOpen = (open) => {
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.setAttribute('aria-label', t(open ? 'nav_menu_close' : 'nav_menu_open'));
    drawer.hidden = !open;
    drawer.classList.toggle('is-open', open);
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggleBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 900 && !drawer.hidden) {
      setOpen(false);
    }
  });
}

const SPECIMEN_MODULES = [
  { id: 'main', path: '~/.hikoo/workspaces/release-group', prefix: 'specimen_main', hasYitingBadge: false },
  { id: 'workspace', path: '~/.hikoo/workspaces/worktrees', prefix: 'specimen_workspace', hasYitingBadge: false },
  { id: 'session', path: '~/.hikoo/echoes/index.sqlite', prefix: 'specimen_session', hasYitingBadge: false },
  { id: 'knowledge', path: '~/.hikoo/knowledge/yiting/', prefix: 'specimen_knowledge', hasYitingBadge: true },
  { id: 'gateway', path: '127.0.0.1:4100 · gate-of-ai', prefix: 'specimen_gateway', hasYitingBadge: false },
  { id: 'identity', path: '~/.hikoo/identities.json', prefix: 'specimen_identity', hasYitingBadge: false },
  { id: 'tools', path: '~/.hikoo/tools/mcp-bundles.json', prefix: 'specimen_tools', hasYitingBadge: false },
];

let activeSpecimenId = 'main';

function renderSpecimenPanel(id, lang) {
  const mod = SPECIMEN_MODULES.find((item) => item.id === id) || SPECIMEN_MODULES[0];
  activeSpecimenId = mod.id;

  const pathEl = document.getElementById('specimen-path');
  const tagEl = document.getElementById('specimen-tag');
  const titleEl = document.getElementById('specimen-title');
  const descEl = document.getElementById('specimen-desc');
  const rowsEl = document.getElementById('specimen-rows');
  const paneEl = document.getElementById('specimen-pane');

  if (pathEl) pathEl.textContent = mod.path;
  if (tagEl) tagEl.textContent = t(`${mod.prefix}_tag`, null, lang);
  if (titleEl) titleEl.textContent = t(`${mod.prefix}_title`, null, lang);
  if (descEl) descEl.textContent = t(`${mod.prefix}_desc`, null, lang);

  if (rowsEl) {
    rowsEl.replaceChildren();
    for (let i = 1; i <= 3; i += 1) {
      const row = document.createElement('div');
      row.className = 'specimen-row';
      const k = document.createElement('span');
      k.className = 'specimen-row-key';
      k.textContent = t(`${mod.prefix}_row${i}_k`, null, lang);
      const v = document.createElement('span');
      v.className = 'specimen-row-val';
      v.textContent = t(`${mod.prefix}_row${i}_v`, null, lang);
      row.append(k, v);
      rowsEl.appendChild(row);
    }
  }

  document.querySelectorAll('[data-specimen-tab]').forEach((btn) => {
    const selected = btn.getAttribute('data-specimen-tab') === mod.id;
    btn.setAttribute('aria-selected', String(selected));
    btn.tabIndex = selected ? 0 : -1;
    btn.classList.toggle('is-active', selected);
  });

  if (paneEl) {
    paneEl.setAttribute('aria-labelledby', `specimen-tab-${mod.id}`);
  }
}

function initWorkbenchSpecimen() {
  const tabs = Array.from(document.querySelectorAll('[data-specimen-tab]'));
  if (!tabs.length) return;

  tabs.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-specimen-tab');
      if (id) renderSpecimenPanel(id, getCurrentLang());
    });
    btn.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowRight') {
        ev.preventDefault();
        const next = tabs[(idx + 1) % tabs.length];
        next.focus();
        renderSpecimenPanel(next.getAttribute('data-specimen-tab'), getCurrentLang());
      } else if (ev.key === 'ArrowUp' || ev.key === 'ArrowLeft') {
        ev.preventDefault();
        const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
        prev.focus();
        renderSpecimenPanel(prev.getAttribute('data-specimen-tab'), getCurrentLang());
      }
    });
  });

  renderSpecimenPanel(activeSpecimenId, getCurrentLang());
}

let cachedHomeVersion = null;
let cachedDetectedPlatform = null;

function updateHomeDynamicMeta(lang) {
  if (document.body?.dataset?.page !== 'home') return;

  renderSpecimenPanel(activeSpecimenId, lang);

  const badgeEl = document.getElementById('hero-release-badge');
  if (badgeEl) {
    badgeEl.textContent = cachedHomeVersion
      ? t('hero_badge_live', { version: `v${cachedHomeVersion}` }, lang)
      : t('hero_badge_pending', null, lang);
  }

  const osHintEl = document.getElementById('hero-os-hint');
  if (osHintEl) {
    osHintEl.textContent = cachedDetectedPlatform?.isDesktop
      ? t('hero_detected_os', { platform: formatPlatformLabel(cachedDetectedPlatform, lang) }, lang)
      : t('hero_all_platforms', null, lang);
  }
}

async function hydrateHomeMeta() {
  if (document.body?.dataset?.page !== 'home') return;
  cachedDetectedPlatform = detectPlatform({
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    userAgentData: navigator.userAgentData,
  });
  updateHomeDynamicMeta(getCurrentLang());

  try {
    const result = await loadReleaseData({
      manifestUrl: './releases-latest.json',
      allowGitHubFallback: false,
      timeoutMs: 2500,
    });
    if (result?.manifest?.hasArtifacts && result.manifest.version) {
      cachedHomeVersion = result.manifest.version;
      updateHomeDynamicMeta(getCurrentLang());
    }
  } catch (_) {
    // Stay quietly in default pending badge state
  }
}

export function initSiteChrome() {
  const lang = getCurrentLang();
  const theme = getCurrentTheme();

  applyI18nToDom(lang);
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    updateThemeButton(btn, theme, lang);
    btn.addEventListener('click', () => {
      setTheme(getCurrentTheme() === 'dark' ? 'light' : 'dark');
    });
  });

  document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setLang(getCurrentLang() === 'en' ? 'zh' : 'en');
    });
  });

  initMobileMenu();
  initWorkbenchSpecimen();
  hydrateHomeMeta();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSiteChrome);
} else {
  initSiteChrome();
}
