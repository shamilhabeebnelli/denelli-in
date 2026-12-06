// denelli.in - reveal on scroll + footer year
(function () {
  var els = document.querySelectorAll('.rv');
  setTimeout(function () {
    els.forEach(function (el) { el.classList.add('in'); });
  }, 2500);
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
  var btns = document.querySelectorAll('.theme-btn');
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('dn-theme', t); } catch (e) {}
    for (var i = 0; i < btns.length; i++) {
      if (btns[i].getAttribute('data-set-theme') === t) { btns[i].classList.add('active'); }
      else { btns[i].classList.remove('active'); }
    }
  }
  var cur = document.documentElement.getAttribute('data-theme') || 'light';
  for (var i = 0; i < btns.length; i++) {
    (function (b) {
      b.addEventListener('click', function () { setTheme(b.getAttribute('data-set-theme')); });
    })(btns[i]);
  }
  if (btns.length) setTheme(cur);
})();
