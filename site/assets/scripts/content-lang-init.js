/* Pre-paint synchronous bilingual content swap for /docs/ and /posts/ pages.
 * Keeps active DOM heading IDs strictly unique so native #hash anchors work in both ZH and EN.
 */
(function () {
  if (typeof document === 'undefined') return;

  var cache = { prose: null, toc: null };
  var proseEl = document.getElementById('doc-prose');
  var tocEl = document.getElementById('doc-toc-nav');
  var enProseTpl = document.getElementById('tpl-en-prose');
  var enTocTpl = document.getElementById('tpl-en-toc');

  if (proseEl) {
    cache.prose = {
      zh: proseEl.innerHTML,
      en: enProseTpl ? enProseTpl.innerHTML : proseEl.innerHTML,
    };
    proseEl.dataset.renderedLang = 'zh';
  }

  if (tocEl) {
    cache.toc = {
      zh: tocEl.innerHTML,
      en: enTocTpl ? enTocTpl.innerHTML : tocEl.innerHTML,
    };
    tocEl.dataset.renderedLang = 'zh';
  }

  function applyContentLang(lang) {
    var target = lang === 'en' ? 'en' : 'zh';

    if (proseEl && cache.prose && proseEl.dataset.renderedLang !== target) {
      proseEl.innerHTML = cache.prose[target];
      proseEl.dataset.renderedLang = target;
    }

    if (tocEl && cache.toc && tocEl.dataset.renderedLang !== target) {
      tocEl.innerHTML = cache.toc[target];
      tocEl.dataset.renderedLang = target;
    }

    var attr = target === 'en' ? 'data-en' : 'data-zh';
    var nodes = document.querySelectorAll('[data-zh][data-en]');
    for (var i = 0; i < nodes.length; i += 1) {
      var val = nodes[i].getAttribute(attr);
      if (val !== null) nodes[i].textContent = val;
    }

    var altAttr = target === 'en' ? 'data-alt-en' : 'data-alt-zh';
    var imgs = document.querySelectorAll('[data-alt-zh][data-alt-en]');
    for (var j = 0; j < imgs.length; j += 1) {
      var altVal = imgs[j].getAttribute(altAttr);
      if (altVal !== null) imgs[j].setAttribute('alt', altVal);
    }

    var srcAttr = target === 'en' ? 'data-src-en' : 'data-src-zh';
    var srcImgs = document.querySelectorAll('[data-src-zh][data-src-en]');
    for (var k = 0; k < srcImgs.length; k += 1) {
      var srcVal = srcImgs[k].getAttribute(srcAttr);
      if (srcVal !== null && srcImgs[k].getAttribute('src') !== srcVal) {
        srcImgs[k].setAttribute('src', srcVal);
      }
    }

    var body = document.body;
    if (body) {
      var nextTitle = body.getAttribute(target === 'en' ? 'data-title-en' : 'data-title-zh');
      if (nextTitle) document.title = nextTitle;
      var nextDesc = body.getAttribute(target === 'en' ? 'data-desc-en' : 'data-desc-zh');
      if (nextDesc) {
        var meta = document.querySelector('meta[name="description"]');
        if (meta) meta.setAttribute('content', nextDesc);
      }
    }
  }

  window.__HIKOO_APPLY_CONTENT_LANG__ = applyContentLang;

  var initialLang = document.documentElement.dataset.lang === 'en' ? 'en' : 'zh';
  if (initialLang === 'en') {
    applyContentLang('en');
  }
})();
