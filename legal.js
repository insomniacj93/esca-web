// Language for the legal pages: ?lang=pt|es|en, else the browser language, else Portuguese. Buttons switch it.
(function () {
  var langs = ['pt', 'es', 'en'];
  var q = new URLSearchParams(location.search).get('lang');
  var nav = (navigator.language || 'pt').slice(0, 2);
  var cur = langs.indexOf(q) >= 0 ? q : langs.indexOf(nav) >= 0 ? nav : 'pt';
  function show(l) {
    cur = l;
    document.documentElement.lang = l;
    document.querySelectorAll('main [lang]').forEach(function (el) { el.classList.toggle('on', el.getAttribute('lang') === l); });
    document.querySelectorAll('.langs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === l)); });
    var t = document.querySelector('main [lang="' + l + '"] h1');
    if (t) document.title = 'Esca · ' + t.textContent;
  }
  document.querySelectorAll('.langs button').forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.l); }); });
  show(cur);
})();
