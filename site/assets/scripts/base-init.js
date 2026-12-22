/* Rewrite <base> on GitHub Pages project subpaths without requiring inline script CSP exemptions. */
(function () {
  if (location.hostname.endsWith('.github.io')) {
    var seg = location.pathname.split('/').filter(Boolean)[0];
    var b = document.querySelector('base');
    if (seg && b) b.href = '/' + seg + '/';
  }
})();
