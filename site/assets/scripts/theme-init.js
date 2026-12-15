/* Pre-paint theme & language initializer to prevent flash of unstyled/wrong theme. */
(function () {
  var root = document.documentElement;
  try {
    var params = new URLSearchParams(window.location.search);
    var urlTheme = params.get('theme');
    var savedTheme = window.localStorage.getItem('hikoo-site-theme');
    var theme = (urlTheme === 'light' || urlTheme === 'dark')
      ? urlTheme
      : (savedTheme === 'light' || savedTheme === 'dark')
        ? savedTheme
        : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    root.dataset.theme = theme;

    var urlLang = params.get('lang');
    var savedLang = window.localStorage.getItem('hikoo-site-lang');
    var lang = (urlLang === 'en' || urlLang === 'zh')
      ? urlLang
      : (savedLang === 'en' || savedLang === 'zh')
        ? savedLang
        : 'zh';
    root.dataset.lang = lang;
    root.lang = lang === 'en' ? 'en' : 'zh-CN';
  } catch (_) {
    root.dataset.theme = root.dataset.theme || 'light';
    root.dataset.lang = root.dataset.lang || 'zh';
  }
})();
