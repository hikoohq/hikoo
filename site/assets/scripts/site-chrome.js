/**
 * Hikoo Static Site — Shared Chrome & Single State Controller
 * Sole owner of:
 *  - Theme (`hikoo-site-theme`) & Language (`hikoo-site-lang`) state + events (`hikoo:theme`, `hikoo:lang`)
 *  - Unified 9-item Series Tab Bar (`#hikoo-series-bar`) + mobile drawer directory
 *  - Scroll-spy for `.primary-nav` section anchors
 *  - Shared showcase lightbox (`#showcase-lightbox`) & launch-tip toggle (`#btn-get-started`)
 *  - Accessible clipboard copy + toast feedback
 */

import { applyI18nToDom, getCurrentLang, t } from './i18n.js';

export const SERIES_ITEMS = Object.freeze([
  Object.freeze({ id: 'index', href: '', zh: '全系总览', en: 'Overview' }),
  Object.freeze({ id: 'as-ai-has-written', href: 'as-ai-has-written/', zh: '如AI所书', en: 'As AI Has Written' }),
  Object.freeze({ id: 'library-of-ai', href: 'library-of-ai/', zh: '友AI之馆', en: 'Library of AI' }),
  Object.freeze({ id: 'echoes-of-ai', href: 'echoes-of-ai/', zh: 'AI的回响', en: 'Echoes of AI' }),
  Object.freeze({ id: 'gate-of-ai', href: 'gate-of-ai/', zh: '万径通', en: 'Gate of AI' }),
  Object.freeze({ id: 'path-of-ai', href: 'path-of-ai/', zh: '命途', en: 'Path of AI' }),
  Object.freeze({ id: 'hand-of-ai', href: 'hand-of-ai/', zh: 'AI之手', en: 'Hand of AI' }),
  Object.freeze({ id: 'eval', href: 'eval/', zh: '情景评测', en: 'Scenario Eval' }),
  Object.freeze({ id: 'download', href: 'download/', zh: '下载', en: 'Download' }),
]);

let toastTimer = null;

export function showToast(message) {
  if (typeof document === 'undefined') return;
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
  if (!text || typeof document === 'undefined') return false;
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

export function getCurrentTheme() {
  if (typeof document === 'undefined') return 'light';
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

export function setTheme(theme) {
  const next = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  try {
    window.localStorage.setItem('hikoo-site-theme', next);
  } catch (_) {}
  const lang = getCurrentLang();
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    updateThemeButton(btn, next, lang);
  });
  window.dispatchEvent(new CustomEvent('hikoo:theme', { detail: { theme: next } }));
}

export function setLang(lang) {
  const next = lang === 'en' ? 'en' : 'zh';
  try {
    window.localStorage.setItem('hikoo-site-lang', next);
  } catch (_) {}
  applyI18nToDom(next);
  renderSeriesBar(next, false);
  renderMobileDrawerSections(next);
  renderMobileDrawerSeries(next);
  const theme = getCurrentTheme();
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    updateThemeButton(btn, theme, next);
  });
  window.dispatchEvent(new CustomEvent('hikoo:lang', { detail: { lang: next } }));
}

function resolveSeriesHref(base, itemHref) {
  const normalizedBase = base || './';
  return itemHref ? `${normalizedBase}${itemHref}` : normalizedBase;
}

export function renderSeriesBar(lang = getCurrentLang(), centerCurrent = true) {
  const mount = document.getElementById('hikoo-series-bar');
  if (!mount) return;

  const base = mount.dataset.siteRoot || './';
  const current = mount.dataset.current || '';
  const isEn = lang === 'en';

  const inner = document.createElement('div');
  inner.className = 'container series-inner';

  const kicker = document.createElement('span');
  kicker.className = 'series-kicker';
  kicker.textContent = t('series_kicker', null, lang);

  const nav = document.createElement('nav');
  nav.className = 'series-links';
  nav.setAttribute('aria-label', t('series_nav_aria', null, lang));

  let activeEl = null;
  for (const item of SERIES_ITEMS) {
    const a = document.createElement('a');
    a.href = resolveSeriesHref(base, item.href);
    a.textContent = isEn ? item.en : item.zh;
    if (item.id === current) {
      a.className = 'is-current';
      a.setAttribute('aria-current', 'page');
      activeEl = a;
    }
    nav.appendChild(a);
  }

  inner.append(kicker, nav);
  mount.replaceChildren(inner);

  if (centerCurrent && activeEl) {
    window.requestAnimationFrame(() => {
      if (inner.scrollWidth > inner.clientWidth + 2) {
        const targetLeft = activeEl.offsetLeft - (inner.clientWidth - activeEl.offsetWidth) / 2;
        inner.scrollLeft = Math.max(0, targetLeft);
      }
    });
  }
}

function renderMobileDrawerSections(lang = getCurrentLang()) {
  const drawer = document.getElementById('mobile-nav-drawer');
  if (!drawer) return;
  const anchorLinks = Array.from(document.querySelectorAll('.primary-nav a[href^="#"]'));
  const existing = drawer.querySelector('[data-mobile-sections-wrap]');
  if (!anchorLinks.length) {
    if (existing) existing.remove();
    return;
  }

  let wrap = existing;
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.className = 'mobile-drawer-section';
    wrap.setAttribute('data-mobile-sections-wrap', '');

    const heading = document.createElement('p');
    heading.className = 'mobile-drawer-heading';
    heading.setAttribute('data-i18n', 'nav_drawer_sections');

    const list = document.createElement('div');
    list.className = 'mobile-drawer-list';
    list.setAttribute('data-mobile-sections', '');

    wrap.append(heading, list);
    drawer.prepend(wrap);
  }

  const headingEl = wrap.querySelector('.mobile-drawer-heading');
  if (headingEl) headingEl.textContent = t('nav_drawer_sections', null, lang);

  const listEl = wrap.querySelector('[data-mobile-sections]');
  if (!listEl) return;
  listEl.replaceChildren();

  for (const src of anchorLinks) {
    const a = document.createElement('a');
    a.className = 'mobile-drawer-link';
    a.href = src.getAttribute('href') || '#';
    const i18nKey = src.getAttribute('data-i18n');
    if (i18nKey) a.setAttribute('data-i18n', i18nKey);
    a.textContent = src.textContent?.trim() || '';
    listEl.appendChild(a);
  }
}

function renderMobileDrawerSeries(lang = getCurrentLang()) {
  const host = document.querySelector('[data-mobile-series]');
  const mount = document.getElementById('hikoo-series-bar');
  if (!host || !mount) return;

  const base = mount.dataset.siteRoot || './';
  const current = mount.dataset.current || '';
  const isEn = lang === 'en';
  host.replaceChildren();

  for (const item of SERIES_ITEMS) {
    const a = document.createElement('a');
    a.className = 'mobile-drawer-link';
    if (item.id === current) {
      a.classList.add('is-current');
      a.setAttribute('aria-current', 'page');
    } else if (item.id === 'download') {
      a.classList.add('is-accent');
    }
    a.href = resolveSeriesHref(base, item.href);
    a.textContent = isEn ? item.en : item.zh;
    host.appendChild(a);
  }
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

  drawer.addEventListener('click', (ev) => {
    if (ev.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggleBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 960 && !drawer.hidden) {
      setOpen(false);
    }
  });
}

function initScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('.primary-nav a[href^="#"]'));
  if (!navLinks.length) return;

  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      const el = id ? document.getElementById(id) : null;
      return el ? { link, el } : null;
    })
    .filter(Boolean);
  if (!sections.length) return;

  let raf = 0;
  const syncActiveNav = () => {
    raf = 0;
    if (window.scrollY < 90) {
      navLinks.forEach((l) => l.classList.remove('is-current'));
      return;
    }
    const anchorY = window.scrollY + 170;
    let active = sections[0];
    for (const s of sections) {
      if (s.el.offsetTop <= anchorY) active = s;
    }
    navLinks.forEach((l) => l.classList.toggle('is-current', l === active.link));
  };

  const schedule = () => {
    if (!raf) raf = window.requestAnimationFrame(syncActiveNav);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  syncActiveNav();
}

function initLightboxAndTip() {
  const lightbox = document.getElementById('showcase-lightbox');
  let lastTrigger = null;

  const openLightbox = (ev) => {
    if (!lightbox) return;
    lastTrigger = ev?.currentTarget || document.activeElement;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('btn-close-lightbox')?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  document.getElementById('showcase-zoom-trigger')?.addEventListener('click', openLightbox);
  document.getElementById('showcase-zoom-btn')?.addEventListener('click', openLightbox);
  document.getElementById('btn-close-lightbox')?.addEventListener('click', closeLightbox);
  document.querySelectorAll('[data-close-lightbox]').forEach((el) => el.addEventListener('click', closeLightbox));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  const getStartedBtn = document.getElementById('btn-get-started');
  const launchTip = document.getElementById('launch-tip');
  const closeTipBtn = document.getElementById('btn-close-tip');
  const setTipOpen = (open) => {
    if (!launchTip || !getStartedBtn) return;
    launchTip.hidden = !open;
    getStartedBtn.setAttribute('aria-expanded', String(open));
  };
  getStartedBtn?.addEventListener('click', () => setTipOpen(Boolean(launchTip?.hidden)));
  closeTipBtn?.addEventListener('click', () => setTipOpen(false));
}

let initialized = false;

export function initSiteChrome() {
  if (initialized || typeof document === 'undefined') return;
  initialized = true;

  const lang = getCurrentLang();
  const theme = getCurrentTheme();

  applyI18nToDom(lang);
  renderSeriesBar(lang, true);
  renderMobileDrawerSections(lang);
  renderMobileDrawerSeries(lang);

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
  initScrollSpy();
  initLightboxAndTip();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSiteChrome);
  } else {
    initSiteChrome();
  }
}
