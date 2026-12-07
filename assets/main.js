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

  var RTL = { ar: true };
  var langBtns = document.querySelectorAll('.lang-btn');
  var nodes = [];
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: function (n) {
      var p = n.parentNode;
      if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      if (p.closest('script,style,noscript,.langs')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  while (walker.nextNode()) {
    var n = walker.currentNode;
    nodes.push({ node: n, en: n.nodeValue, key: n.nodeValue.replace(/\s+/g, ' ').trim() });
  }
  var titleEn = document.title;
  var descEl = document.querySelector('meta[name=description]');
  var descEn = descEl ? descEl.getAttribute('content') : '';
  function loadFont(id, file) {
    if (document.getElementById(id)) return;
    var src = document.querySelector('script[src*="main.js"]').getAttribute('src');
    var k = document.createElement('link');
    k.rel = 'stylesheet';
    k.id = id;
    k.href = src.replace(/main\.js.*$/, file);
    document.head.appendChild(k);
  }
  function setLang(l) {
    var pack = l === 'en' ? null : (window.DN_LANGS || {})[l];
    if (l !== 'en' && !pack) l = 'en';
    var dict = pack ? pack.s : null;
    if (l === 'ar') loadFont('amiri-css', 'amiri.css?v=2');
    if (l === 'ml') loadFont('ml-font-css', 'malayalam.css?v=1');
    for (var i = 0; i < nodes.length; i++) {
      var item = nodes[i];
      var tr = dict ? dict[item.key] : undefined;
      if (tr === undefined) { item.node.nodeValue = item.en; continue; }
      var keepsSpace = tr.charAt(0) === ' ' || tr.charAt(tr.length - 1) === ' ';
      if (keepsSpace) { item.node.nodeValue = tr; continue; }
      var lead = item.en.match(/^\s*/)[0];
      var trail = item.en.match(/\s*$/)[0];
      item.node.nodeValue = lead + tr + trail;
    }
    var t2 = dict && dict[titleEn.replace(/\s+/g, ' ').trim()];
    document.title = t2 || titleEn;
    if (descEl) { descEl.setAttribute('content', (dict && dict[descEn]) || descEn); }
    document.documentElement.setAttribute('lang', l);
    document.documentElement.setAttribute('dir', RTL[l] ? 'rtl' : 'ltr');
    try { localStorage.setItem('dn-lang', l); } catch (e) {}
    for (var j = 0; j < langBtns.length; j++) {
      if (langBtns[j].getAttribute('data-set-lang') === l) { langBtns[j].classList.add('active'); }
      else { langBtns[j].classList.remove('active'); }
    }
  }
  for (var k = 0; k < langBtns.length; k++) {
    (function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-set-lang')); });
    })(langBtns[k]);
  }
  setLang(document.documentElement.getAttribute('lang') || 'en');
})();
