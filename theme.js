(function () {
  var root = document.documentElement;
  function apply(t) { root.setAttribute('data-theme', t); }
  var saved = null;
  try { saved = localStorage.getItem('rg-theme'); } catch (e) {}
  var q = (location.search.match(/[?&]theme=(light|dark)/) || [])[1];
  apply(q || saved || 'light');
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-theme-toggle]');
    if (!b) return;
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    apply(next);
    try { localStorage.setItem('rg-theme', next); } catch (err) {}
  });
})();
