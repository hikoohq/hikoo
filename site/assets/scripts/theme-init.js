/* Pre-paint theme, language & cross-site sync initializer to prevent flash of unstyled/wrong theme. */
(function () {
  var root = document.documentElement;
  function sanitizeOrigin(raw) {
    if (!raw || typeof raw !== 'string') return '';
    try {
      var u = new URL(raw.trim());
      if (u.username || u.password || u.search || u.hash) return '';
      if (u.pathname && u.pathname !== '/') return '';
      if (u.protocol === 'https:' && (u.hostname === 'asai.ink' || u.hostname === 'hikoohq.com')) {
        return u.origin;
      }
      if (u.protocol === 'http:' && (u.hostname === '127.0.0.1' || u.hostname === 'localhost') && u.port) {
        return u.origin;
      }
    } catch (_) {}
    return '';
  }

  try {
    var params = new URLSearchParams(window.location.search);
    var urlTheme = params.get('theme');
    var hasSyncParam = false;
    var theme;
    if (urlTheme === 'light' || urlTheme === 'dark') {
      theme = urlTheme;
      hasSyncParam = true;
      try {
        window.localStorage.setItem('hikoo-site-theme', theme);
      } catch (_) {}
    } else {
      var savedTheme = window.localStorage.getItem('hikoo-site-theme');
      theme = (savedTheme === 'light' || savedTheme === 'dark')
        ? savedTheme
        : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    }
    root.dataset.theme = theme;

    var urlLang = params.get('lang');
    var lang;
    if (urlLang === 'en' || urlLang === 'zh') {
      lang = urlLang;
      hasSyncParam = true;
      try {
        window.localStorage.setItem('hikoo-site-lang', lang);
      } catch (_) {}
    } else {
      var savedLang = window.localStorage.getItem('hikoo-site-lang');
      lang = (savedLang === 'en' || savedLang === 'zh') ? savedLang : 'zh';
    }
    root.dataset.lang = lang;
    root.lang = lang === 'en' ? 'en' : 'zh-CN';

    var urlPlatformOrigin = params.get('platform_origin');
    if (urlPlatformOrigin !== null) {
      hasSyncParam = true;
      var cleanOrigin = sanitizeOrigin(urlPlatformOrigin);
      if (cleanOrigin) {
        try {
          window.sessionStorage.setItem('hikoo-platform-origin', cleanOrigin);
        } catch (_) {}
      }
    }
    if (params.has('product_origin')) {
      hasSyncParam = true;
    }

    if (hasSyncParam && window.history && typeof window.history.replaceState === 'function') {
      params.delete('theme');
      params.delete('lang');
      params.delete('platform_origin');
      params.delete('product_origin');
      var qs = params.toString();
      var nextUrl = window.location.pathname + (qs ? '?' + qs : '') + window.location.hash;
      window.history.replaceState(window.history.state, '', nextUrl);
    }
  } catch (_) {
    root.dataset.theme = root.dataset.theme || 'light';
    root.dataset.lang = root.dataset.lang || 'zh';
    root.lang = root.dataset.lang === 'en' ? 'en' : 'zh-CN';
  }
})();
