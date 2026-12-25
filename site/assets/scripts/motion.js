/**
 * Hikoo · Editorial Motion Controller (Pure ESM — loaded by monograph promo pages only)
 * GPU-composited reading progress thread, split-character cover reveal,
 * sliding tab/pill indicators (no first-paint slide-in), flying link chips,
 * 3D showcase tilt + hotspot sync, scroll-scrubbed quote fill, and scroll reveals.
 */

const reducedMotion = () =>
  typeof window !== 'undefined' &&
  Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

function initReadingProgress() {
  const header = document.querySelector('.site-header');
  if (!header || header.querySelector('.reading-progress')) return;
  const bar = document.createElement('div');
  bar.className = 'reading-progress';
  bar.setAttribute('aria-hidden', 'true');
  header.appendChild(bar);

  let raf = 0;
  const update = () => {
    raf = 0;
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, window.scrollY / max));
    bar.style.transform = `scaleX(${pct.toFixed(4)})`;
  };
  const schedule = () => {
    if (!raf) raf = window.requestAnimationFrame(update);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  update();
}

function splitCoverLines() {
  if (reducedMotion()) return;
  const isEn = document.documentElement.lang === 'en';
  const lines = Array.from(document.querySelectorAll('.cover-title .cover-line'));
  let unitIndex = 0;

  lines.forEach((line, lineIdx) => {
    const raw = line.textContent || '';
    if (!raw.trim()) return;
    const units = isEn ? raw.split(/(\s+)/) : Array.from(raw);
    line.textContent = '';
    units.forEach((unit) => {
      if (/^\s+$/.test(unit)) {
        line.appendChild(document.createTextNode(unit));
        return;
      }
      const span = document.createElement('span');
      span.className = 'split-unit';
      const delay = lineIdx * 55 + unitIndex * (isEn ? 14 : 10);
      span.style.setProperty('--char-delay', `${Math.min(delay, 180)}ms`);
      span.textContent = unit;
      line.appendChild(span);
      unitIndex += 1;
    });
  });
  document.documentElement.classList.add('motion-ready');
}

function syncSlider(container, instant = false) {
  if (!container) return;
  const isPill = container.hasAttribute('data-slide-pill');
  const cls = isPill ? 'motion-pill-slider' : 'motion-ink-bar';
  let slider = container.querySelector(`:scope > .${cls}`);
  let created = false;
  if (!slider) {
    slider = document.createElement('span');
    slider.className = cls;
    slider.setAttribute('aria-hidden', 'true');
    container.appendChild(slider);
    created = true;
  }
  const active = container.querySelector('[role="tab"].is-active, .is-active');
  if (!active) {
    slider.style.opacity = '0';
    return;
  }
  const cRect = container.getBoundingClientRect();
  const aRect = active.getBoundingClientRect();
  if (cRect.width === 0 || aRect.width === 0) return;

  const left = aRect.left - cRect.left + container.scrollLeft;
  if (created || instant) {
    slider.style.transition = 'none';
  }
  slider.style.opacity = '1';
  slider.style.width = `${aRect.width}px`;
  slider.style.transform = `translate3d(${left}px, 0, 0)`;
  if (created || instant) {
    void slider.offsetWidth;
    slider.style.transition = '';
  }
}

function syncAllSliders(instant = false) {
  document.querySelectorAll('[data-slide-tabs], [data-slide-pill]').forEach((el) => syncSlider(el, instant));
}

function launchFlyingChips(sourceSelectors, targetEl, labels) {
  if (reducedMotion() || !targetEl) return;
  let sources = [];
  if (typeof sourceSelectors === 'string') {
    sources = Array.from(document.querySelectorAll(sourceSelectors));
  } else if (sourceSelectors instanceof Element) {
    sources = [sourceSelectors];
  } else if (Array.isArray(sourceSelectors)) {
    sources = sourceSelectors.filter(Boolean);
  }
  if (!sources.length) return;
  const tRect = targetEl.getBoundingClientRect();
  const targetX = tRect.left + Math.min(180, tRect.width * 0.35);
  const targetYBase = tRect.top + 115;

  const count = labels && labels.length > sources.length ? Math.min(4, labels.length) : Math.min(4, sources.length);
  for (let idx = 0; idx < count; idx += 1) {
    const srcEl = sources[idx] || sources[0];
    const sRect = srcEl.getBoundingClientRect();
    if (sRect.width === 0) continue;
    const startX = sRect.right - Math.min(70, sRect.width * 0.35);
    const startY = sRect.top + sRect.height * 0.5 - 12 + (sources.length === 1 ? idx * 18 : 0);
    const endX = targetX;
    const endY = targetYBase + idx * 42;

    const chip = document.createElement('span');
    chip.className = 'flying-link-chip';
    const rawLabel = (labels?.[idx] || srcEl.querySelector('strong')?.textContent || srcEl.textContent || 'Link').trim();
    chip.textContent = rawLabel.length > 18 ? `${rawLabel.slice(0, 16).trimEnd()}…` : rawLabel;
    document.body.appendChild(chip);

    const delay = idx * 80;
    const duration = 540;
    const arcLift = -52 - idx * 12;
    const startAt = performance.now() + delay;

    chip.style.opacity = '0';
    chip.style.transform = `translate3d(${startX}px, ${startY}px, 0) scale(0.86)`;

    function frame(now) {
      if (now < startAt) {
        window.requestAnimationFrame(frame);
        return;
      }
      const rawT = Math.min(1, (now - startAt) / duration);
      const ease = 1 - Math.pow(1 - rawT, 3);
      const x = startX + (endX - startX) * ease;
      const linearY = startY + (endY - startY) * ease;
      const parabola = 4 * ease * (1 - ease) * arcLift;
      const y = linearY + parabola;
      const scale = rawT < 0.2 ? 0.88 + rawT * 0.8 : rawT > 0.82 ? 1.04 - (rawT - 0.82) * 1.4 : 1.04;
      const opacity = rawT < 0.12 ? rawT / 0.12 : rawT > 0.82 ? Math.max(0, (1 - rawT) / 0.18) : 1;

      chip.style.opacity = opacity.toFixed(3);
      chip.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      if (rawT < 1) window.requestAnimationFrame(frame);
      else chip.remove();
    }
    window.requestAnimationFrame(frame);
  }
}

function createAutoCycle({ containerSelector = '.cover-plate', fillId = 'cover-auto-fill', keys, getCurrent, onSelect, intervalMs = 4600 }) {
  let timer = null;
  let paused = false;

  function restartBar() {
    const fill = document.getElementById(fillId);
    if (!fill) return;
    fill.classList.remove('is-running');
    if (paused || reducedMotion()) return;
    void fill.offsetWidth;
    fill.classList.add('is-running');
  }

  function start() {
    window.clearInterval(timer);
    if (reducedMotion() || !keys?.length) return;
    restartBar();
    timer = window.setInterval(() => {
      if (paused) return;
      const idx = keys.indexOf(getCurrent());
      const nextKey = keys[(idx + 1) % keys.length];
      onSelect(nextKey);
      restartBar();
    }, intervalMs);
  }

  const plate = document.querySelector(containerSelector);
  if (plate) {
    plate.addEventListener('mouseenter', () => {
      paused = true;
      const fill = document.getElementById(fillId);
      if (fill) fill.style.animationPlayState = 'paused';
    });
    plate.addEventListener('mouseleave', () => {
      paused = false;
      const fill = document.getElementById(fillId);
      if (fill) fill.style.animationPlayState = 'running';
    });
  }

  return { start, restartBar };
}

function initSpotlightsAndMagnets() {
  if (reducedMotion()) return;
  if (window.matchMedia && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.querySelectorAll('.cover-plate, .entry-plate, .catalog-ledger li, .lookbook, .mock-window, .library-specimen, .kinetic-stage').forEach((el) => {
    el.classList.add('paper-spotlight');
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
      el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
    }, { passive: true });
  });

  document.querySelectorAll('.ink-action, .mock-launch-btn').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
      const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 4;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    }, { passive: true });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });
}

function initShowcaseExhibit() {
  const mount = document.querySelector('.showcase-mount');
  const mat = document.querySelector('.showcase-mat');
  const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (mount && mat && !reducedMotion() && finePointer) {
    mount.addEventListener('pointermove', (e) => {
      const rect = mat.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      mat.style.transform = `rotateX(${(-py * 4.5).toFixed(2)}deg) rotateY(${(px * 5.2).toFixed(2)}deg) translateY(-3px)`;
    }, { passive: true });
    mount.addEventListener('pointerleave', () => {
      mat.style.transform = '';
    });
  }

  const pins = Array.from(document.querySelectorAll('[data-hotspot]'));
  const callouts = Array.from(document.querySelectorAll('[data-callout]'));
  if (!pins.length || !callouts.length) return;

  function focusSpot(id) {
    pins.forEach((p) => p.classList.toggle('is-active', p.dataset.hotspot === id));
    callouts.forEach((c) => c.classList.toggle('is-active', c.dataset.callout === id));
  }

  pins.forEach((p) => {
    p.addEventListener('mouseenter', () => focusSpot(p.dataset.hotspot));
    p.addEventListener('click', (e) => {
      e.stopPropagation();
      focusSpot(p.dataset.hotspot);
    });
  });
  callouts.forEach((c) => {
    c.addEventListener('mouseenter', () => focusSpot(c.dataset.callout));
    c.addEventListener('click', () => focusSpot(c.dataset.callout));
  });
  focusSpot('1');
}

function initScrollChoreography() {
  const quote = document.querySelector('.interlude-quote');
  const numerals = Array.from(document.querySelectorAll('.act-numeral'));
  let words = [];

  function tokenizeQuote() {
    if (!quote) return;
    const isEn = document.documentElement.lang === 'en';
    words = [];
    quote.querySelectorAll('p').forEach((p) => {
      const text = p.textContent || '';
      const chunks = isEn ? text.split(/(\s+)/) : Array.from(text);
      p.textContent = '';
      chunks.forEach((ch) => {
        if (/^\s+$/.test(ch)) {
          p.appendChild(document.createTextNode(ch));
          return;
        }
        const s = document.createElement('span');
        s.className = reducedMotion() ? 'ink-word is-lit' : 'ink-word';
        s.textContent = ch;
        p.appendChild(s);
        words.push(s);
      });
    });
  }

  let raf = 0;
  function onScroll() {
    raf = 0;
    const vh = window.innerHeight || 900;

    if (!reducedMotion() && numerals.length) {
      for (const el of numerals) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) continue;
        const progress = (rect.top + rect.height * 0.5) / vh - 0.5;
        const offset = Math.max(-24, Math.min(24, progress * -38));
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      }
    }

    if (quote && words.length) {
      if (reducedMotion()) {
        quote.style.setProperty('--quote-progress', '1');
        words.forEach((w) => w.classList.add('is-lit'));
        return;
      }
      const rect = quote.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.88 - rect.top) / (vh * 0.54)));
      quote.style.setProperty('--quote-progress', p.toFixed(3));
      const litCount = Math.round(p * words.length);
      words.forEach((w, idx) => w.classList.toggle('is-lit', idx < litCount));
    }
  }

  const schedule = () => {
    if (!raf) raf = window.requestAnimationFrame(onScroll);
  };
  tokenizeQuote();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('hikoo:lang', () => {
    window.requestAnimationFrame(() => {
      tokenizeQuote();
      splitCoverLines();
      onScroll();
      syncAllSliders(true);
    });
  });
  onScroll();
}

function initScrollReveals() {
  const targets = Array.from(
    document.querySelectorAll(
      '.contrast-ledger, .kinetic-stage, .lookbook, .sync-workbench, .showcase-stage, .library-row, .steps-grid li, .colophon-cta, .catalog-ledger li, .qa-plate, .openness-sheet, .story-stage, .lens-plate, .portal-card'
    )
  );
  if (!targets.length) return;
  if (reducedMotion() || typeof window.IntersectionObserver !== 'function') {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const vh = window.innerHeight || 900;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -32px 0px' }
  );

  const revealHashTarget = () => {
    if (!window.location.hash || window.location.hash.length <= 1) return;
    let id;
    try {
      id = decodeURIComponent(window.location.hash.slice(1));
    } catch (_) {
      id = window.location.hash.slice(1);
    }
    const section = document.getElementById(id);
    if (!section) return;
    targets.forEach((el) => {
      if (el === section || section.contains(el)) {
        el.classList.add('is-visible');
        observer.unobserve(el);
      }
    });
  };

  const revealInViewport = () => {
    revealHashTarget();
    const curVh = window.innerHeight || 900;
    targets.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < curVh * 0.98 && rect.bottom > 0) {
        el.classList.add('is-visible');
        observer.unobserve(el);
      }
    });
  };

  targets.forEach((el, idx) => {
    const rect = el.getBoundingClientRect();
    el.classList.add('t-reveal');
    if (el.matches('.steps-grid li')) {
      const siblingIdx = Array.from(el.parentElement?.children || []).indexOf(el);
      el.style.transitionDelay = `${Math.max(0, siblingIdx) * 80}ms`;
    } else {
      el.style.transitionDelay = `${(idx % 2) * 40}ms`;
    }
    if (rect.top < vh * 0.94 && rect.bottom > 0) {
      el.classList.add('is-visible');
    } else {
      observer.observe(el);
    }
  });

  revealHashTarget();
  window.addEventListener('hashchange', () => window.requestAnimationFrame(revealInViewport), { passive: true });
  window.addEventListener('load', () => window.requestAnimationFrame(revealInViewport), { once: true });
  window.requestAnimationFrame(revealInViewport);
}

function blurSwap(el) {
  if (!el || reducedMotion()) return;
  el.classList.remove('t-swap-in');
  void el.offsetWidth;
  el.classList.add('t-swap-in');
}

function animateNumber(el, fromVal, toVal, formatFn, duration = 420) {
  if (!el) return;
  if (reducedMotion() || fromVal === toVal) {
    el.textContent = formatFn(toVal);
    return;
  }
  const start = performance.now();
  function tick(now) {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = formatFn(Math.round(fromVal + (toVal - fromVal) * eased));
    if (progress < 1) window.requestAnimationFrame(tick);
    else el.textContent = formatFn(toVal);
  }
  window.requestAnimationFrame(tick);
}

export const HikooMotion = Object.freeze({
  syncSlider,
  syncAllSliders,
  blurSwap,
  animateNumber,
  launchFlyingChips,
  createAutoCycle,
});

let booted = false;

function boot() {
  if (booted || typeof document === 'undefined') return;
  booted = true;
  initReadingProgress();
  initSpotlightsAndMagnets();
  initShowcaseExhibit();
  initScrollReveals();
  window.requestAnimationFrame(() => {
    splitCoverLines();
    initScrollChoreography();
    syncAllSliders(true);
  });
  window.addEventListener('resize', () => syncAllSliders(true), { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => syncAllSliders(true)).catch(() => {});
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
}
