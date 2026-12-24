/* Rewrite <base> on unbuilt GitHub Pages project subpaths without overriding explicit non-root build bases. */
(function () {
  if (location.hostname.endsWith('.github.io')) {
    var b = document.querySelector('base');
    if (!b) return;
    var attr = b.getAttribute('href');
    if (attr && attr !== '/') return;
    var seg = location.pathname.split('/').filter(Boolean)[0];
    if (seg) b.href = '/' + seg + '/';
  }
})();
