/**
 * Hikoo Docs (/docs/) & Official Posts (/posts/) Interactive Controller
 * Reuses site-chrome.js state & helpers (zero duplicate state machine):
 *  - Listens to `hikoo:lang` to swap cached ZH/EN prose & TOC and refresh cross-site links
 *  - One-click code block copy + post canonical link copy
 *  - Right-rail sticky TOC scroll-spy
 *  - Mobile chapter tree drawer (<= 960px)
 *  - Posts category filter pills with graceful empty-category fallback
 */

import { getCurrentLang, t } from './i18n.js';
import { copyToClipboard, getCurrentTheme, showToast, syncCrossSiteLinks } from './site-chrome.js';

let tocCleanup = null;

function initCodeCopy() {
  const prose = document.getElementById('doc-prose');
  if (!prose) return;

  prose.addEventListener('click', async (ev) => {
    const btn = ev.target.closest('[data-copy-code]');
    if (!btn) return;
    const block = btn.closest('.doc-code-block');
    const code = block?.querySelector('pre code')?.textContent ?? '';
    if (!code) return;

    const ok = await copyToClipboard(code);
    const lang = getCurrentLang();
    if (ok) {
      btn.classList.add('is-copied');
      btn.textContent = t('docs_copied_code', null, lang);
      showToast(t('dl_copied_toast', null, lang));
      window.setTimeout(() => {
        btn.classList.remove('is-copied');
        btn.textContent = t('docs_copy_code', null, getCurrentLang());
      }, 1800);
    } else {
      showToast(t('dl_copy_failed_toast', null, lang));
    }
  });
}

function initPostCopyLink() {
  const btn = document.getElementById('btn-copy-post-link');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    const cleanUrl = `${window.location.origin}${window.location.pathname}`;
    const ok = await copyToClipboard(cleanUrl);
    const lang = getCurrentLang();
    const label = btn.querySelector('[data-copy-link-label]');
    if (ok) {
      btn.classList.add('is-copied');
      if (label) label.textContent = t('posts_copied_link', null, lang);
      showToast(t('posts_link_copied_toast', null, lang));
      window.setTimeout(() => {
        btn.classList.remove('is-copied');
        if (label) label.textContent = t('posts_copy_link', null, getCurrentLang());
      }, 1800);
    } else {
      showToast(t('dl_copy_failed_toast', null, lang));
    }
  });
}

function bindTocScrollSpy() {
  if (typeof tocCleanup === 'function') {
    tocCleanup();
    tocCleanup = null;
  }

  const tocNav = document.getElementById('doc-toc-nav');
  if (!tocNav) return;

  const links = Array.from(tocNav.querySelectorAll('a[href^="#"]'));
  if (!links.length) return;

  const entries = links
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      const heading = id ? document.getElementById(id) : null;
      return heading ? { link, heading } : null;
    })
    .filter(Boolean);

  if (!entries.length) return;

  let raf = 0;
  const update = () => {
    raf = 0;
    const anchorY = window.scrollY + 140;
    let active = entries[0];
    for (const item of entries) {
      if (item.heading.offsetTop <= anchorY) {
        active = item;
      }
    }
    for (const item of entries) {
      item.link.classList.toggle('is-active', item === active);
    }
  };

  const schedule = () => {
    if (!raf) raf = window.requestAnimationFrame(update);
  };

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  update();

  tocCleanup = () => {
    if (raf) window.cancelAnimationFrame(raf);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
  };
}

function initDocsChapterDrawer() {
  const toggleBtn = document.querySelector('[data-docs-drawer-toggle]');
  const drawer = document.getElementById('docs-chapter-drawer');
  const backdrop = document.getElementById('docs-drawer-backdrop');
  const closeBtn = document.querySelector('[data-docs-drawer-close]');
  if (!toggleBtn || !drawer) return;

  const setOpen = (open) => {
    toggleBtn.setAttribute('aria-expanded', String(open));
    drawer.hidden = !open;
    if (backdrop) backdrop.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      drawer.focus({ preventScroll: true });
    }
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  closeBtn?.addEventListener('click', () => {
    setOpen(false);
    toggleBtn.focus();
  });

  backdrop?.addEventListener('click', () => {
    setOpen(false);
    toggleBtn.focus();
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

function initPostsFilter() {
  const filterBar = document.getElementById('posts-filter-bar');
  const cards = Array.from(document.querySelectorAll('[data-post-card]'));
  const momentGrids = Array.from(document.querySelectorAll('[data-timeline-moments]'));
  const dayGroups = Array.from(document.querySelectorAll('[data-timeline-day]'));
  const emptyCard = document.getElementById('posts-empty-state');
  const resetBtn = document.getElementById('posts-empty-reset');
  if (!filterBar || !cards.length) return;

  const buttons = Array.from(filterBar.querySelectorAll('[data-filter-cat]'));

  const applyFilter = (category) => {
    let visibleCount = 0;
    for (const card of cards) {
      const cat = card.getAttribute('data-post-cat') || '';
      const show = category === 'all' || cat === category;
      card.hidden = !show;
      if (show) visibleCount += 1;
    }
    for (const grid of momentGrids) {
      grid.hidden = !grid.querySelector('[data-post-card]:not([hidden])');
    }
    for (const day of dayGroups) {
      const hasVisible = Boolean(day.querySelector('[data-post-card]:not([hidden])'));
      day.hidden = !hasVisible;
    }
    for (const btn of buttons) {
      const active = btn.getAttribute('data-filter-cat') === category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    }
    if (emptyCard) {
      emptyCard.hidden = visibleCount > 0;
    }
  };

  filterBar.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-filter-cat]');
    if (!btn) return;
    applyFilter(btn.getAttribute('data-filter-cat') || 'all');
  });

  resetBtn?.addEventListener('click', () => {
    applyFilter('all');
  });
}

function initImageLightbox() {
  let lightbox = null;
  let lastTrigger = null;

  const ensureLightbox = () => {
    if (lightbox) return lightbox;
    const el = document.createElement('div');
    el.id = 'doc-lightbox';
    el.className = 'doc-lightbox';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.hidden = true;

    const backdrop = document.createElement('div');
    backdrop.className = 'doc-lightbox-backdrop';
    backdrop.setAttribute('data-doc-lightbox-close', '');

    const panel = document.createElement('div');
    panel.className = 'doc-lightbox-panel';

    const bar = document.createElement('div');
    bar.className = 'doc-lightbox-bar';

    const caption = document.createElement('p');
    caption.className = 'doc-lightbox-caption';
    caption.id = 'doc-lightbox-caption';

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'doc-lightbox-close';
    closeBtn.setAttribute('data-doc-lightbox-close', '');

    bar.append(caption, closeBtn);

    const stage = document.createElement('div');
    stage.className = 'doc-lightbox-stage';

    const img = document.createElement('img');
    img.className = 'doc-lightbox-img';
    img.alt = '';
    stage.appendChild(img);

    panel.append(bar, stage);
    el.append(backdrop, panel);
    document.body.appendChild(el);

    el.addEventListener('click', (ev) => {
      if (ev.target === el || ev.target.closest('[data-doc-lightbox-close]')) {
        closeLightbox();
      }
    });

    lightbox = { el, panel, caption, closeBtn, img };
    return lightbox;
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.el.hidden) return;
    lightbox.el.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
    lastTrigger = null;
  };

  const openLightbox = (imgEl, triggerEl) => {
    if (!imgEl) return;
    const src = imgEl.currentSrc || imgEl.getAttribute('src');
    if (!src) return;
    const lb = ensureLightbox();
    const lang = getCurrentLang();
    const figCap = imgEl.closest('figure')?.querySelector('figcaption')?.textContent?.trim();
    const text = figCap || imgEl.getAttribute('alt') || '';

    lastTrigger = triggerEl || document.activeElement;
    lb.el.setAttribute('aria-label', t('docs_lightbox_aria', null, lang));
    lb.closeBtn.textContent = t('docs_lightbox_close', null, lang);
    lb.caption.textContent = text;
    lb.img.src = src;
    lb.img.alt = text;
    lb.el.hidden = false;
    document.body.style.overflow = 'hidden';
    lb.closeBtn.focus();
  };

  document.addEventListener('click', (ev) => {
    const trigger = ev.target.closest('[data-lightbox-trigger]');
    if (trigger) {
      const img = trigger.querySelector('img[data-lightbox-img]');
      if (img) {
        ev.preventDefault();
        openLightbox(img, trigger);
      }
      return;
    }
    const directImg = ev.target.closest('img[data-lightbox-img]');
    if (directImg && !directImg.closest('.post-card')) {
      ev.preventDefault();
      openLightbox(directImg, directImg);
    }
  });

  document.addEventListener('keydown', (ev) => {
    if (!lightbox || lightbox.el.hidden) return;
    if (ev.key === 'Escape') {
      ev.preventDefault();
      closeLightbox();
      return;
    }
    if (ev.key === 'Tab') {
      const focusables = Array.from(
        lightbox.panel.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'),
      );
      if (!focusables.length) {
        ev.preventDefault();
        lightbox.closeBtn.focus();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (focusables.length === 1) {
        ev.preventDefault();
        first.focus();
      } else if (ev.shiftKey && (document.activeElement === first || !lightbox.panel.contains(document.activeElement))) {
        ev.preventDefault();
        last.focus();
      } else if (!ev.shiftKey && (document.activeElement === last || !lightbox.panel.contains(document.activeElement))) {
        ev.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener('hikoo:lang', (ev) => {
    if (!lightbox) return;
    const nextLang = ev?.detail?.lang || getCurrentLang();
    lightbox.el.setAttribute('aria-label', t('docs_lightbox_aria', null, nextLang));
    lightbox.closeBtn.textContent = t('docs_lightbox_close', null, nextLang);
  });
}

function alignToCurrentHash() {
  if (!window.location.hash || window.location.hash.length <= 1) return;
  let targetId;
  try {
    targetId = decodeURIComponent(window.location.hash.slice(1));
  } catch (_) {
    targetId = window.location.hash.slice(1);
  }
  const targetEl = document.getElementById(targetId);
  if (!targetEl) return;
  window.requestAnimationFrame(() => {
    targetEl.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
}

function initDocsPosts() {
  initCodeCopy();
  initPostCopyLink();
  bindTocScrollSpy();
  initDocsChapterDrawer();
  initPostsFilter();
  initImageLightbox();

  // If page loaded with a #hash (e.g. EN pre-paint swap), align below sticky chrome after layout settles
  alignToCurrentHash();

  window.addEventListener('hikoo:lang', (ev) => {
    const nextLang = ev?.detail?.lang || getCurrentLang();
    if (typeof window.__HIKOO_APPLY_CONTENT_LANG__ === 'function') {
      window.__HIKOO_APPLY_CONTENT_LANG__(nextLang);
    }
    bindTocScrollSpy();
    syncCrossSiteLinks(getCurrentTheme(), nextLang);
    alignToCurrentHash();
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDocsPosts);
  } else {
    initDocsPosts();
  }
}
