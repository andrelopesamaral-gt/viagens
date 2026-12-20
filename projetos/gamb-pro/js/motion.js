/* gamb· pro — camada de movimento: abertura, troca de tela, números contando, gráficos se desenhando */
(function () {
  'use strict';
  var GP = window.GP, S = GP.S, UI = GP.UI;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var raf = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };
  var easeOut = function (x) { return x === 1 ? 1 : 1 - Math.pow(2, -10 * x); };
  var fx = GP.fx = {};

  /* ---------- abertura ---------- */
  var sp = GP.$('#splash'), t0 = Date.now();
  if (sp) { if (RM) sp.classList.add('go'); else raf(function () { sp.classList.add('go'); }); }
  GP.splashOut = function () {
    if (!sp || sp.hidden) return;
    var wait = RM ? 0 : Math.max(0, 1500 - (Date.now() - t0));
    setTimeout(function () {
      sp.classList.add('out'); fx.enter(true);
      setTimeout(function () { sp.hidden = true; }, 600);
    }, wait);
  };

  /* ---------- números contando ---------- */
  fx.count = function (root) {
    GP.$$('.cu', root).forEach(function (el, i) {
      var v = +el.dataset.v || 0, f = el.dataset.f, sg = !!el.dataset.s, fin = el.textContent;
      if (RM || !v) { el.textContent = fin; return; }
      var dur = 1100 + Math.min(500, i * 60), st = null, d0 = 120 + i * 40;
      var fmt = function (x) { return f === 'pct' ? GP.pct(x, sg) : f === 'int' ? String(Math.round(x)) : GP.money(x, sg); };
      el.textContent = fmt(0);
      setTimeout(function () {
        function step(ts) { if (st == null) st = ts; var p = Math.min(1, (ts - st) / dur); el.textContent = p < 1 ? fmt(v * easeOut(p)) : fin; if (p < 1) raf(step); }
        raf(step);
      }, d0);
    });
  };

  /* ---------- gráficos e barras crescendo ---------- */
  fx.chart = function (ch, now) {
    if (!ch) return;
    var cols = GP.$$('.cg', ch);
    if (!RM) {
      cols.forEach(function (c, i) { GP.$$('i', c).forEach(function (b, j) { var h = b.style.getPropertyValue('--h'); b.dataset.h = h; b.style.setProperty('--h', '0%'); b.style.transitionDelay = (now ? 0 : 250) + i * 70 + j * 60 + 'ms'; }); });
      raf(function () { raf(function () { cols.forEach(function (c) { GP.$$('i', c).forEach(function (b) { b.style.setProperty('--h', b.dataset.h); }); }); }); });
    }
    var tip = GP.$('.tip', ch);
    function show(c) {
      cols.forEach(function (x) { x.classList.toggle('on', x === c); }); ch.classList.add('hov');
      tip.innerHTML = c.dataset.tip; var r = c.getBoundingClientRect(), R = ch.getBoundingClientRect(), tall = Math.max.apply(null, GP.$$('i', c).map(function (b) { return b.getBoundingClientRect().top; }).concat([R.top + 30]).map(function (y) { return y; }));
      var topI = Math.min.apply(null, GP.$$('i', c).map(function (b) { return b.getBoundingClientRect().top; }));
      var x = r.left - R.left + r.width / 2; x = Math.max(90, Math.min(R.width - 90, x));
      tip.style.left = x + 'px'; tip.style.top = Math.max(56, topI - R.top - 8) + 'px'; tip.classList.add('on');
    }
    function hide() { ch.classList.remove('hov'); cols.forEach(function (x) { x.classList.remove('on'); }); tip.classList.remove('on'); }
    cols.forEach(function (c) { c.addEventListener('mouseenter', function () { show(c); }); c.addEventListener('click', function (e) { e.stopPropagation(); if (c.classList.contains('on')) hide(); else show(c); }); });
    ch.addEventListener('mouseleave', hide);
  };
  fx.grow = function (root) {
    if (RM) return;
    GP.$$('.bar i, .prog i', root).forEach(function (b, i) { var w = b.style.width; b.style.transition = 'none'; b.style.width = '0%'; raf(function () { raf(function () { b.style.transition = 'width 1.1s cubic-bezier(.22,1,.36,1) ' + (300 + i * 80) + 'ms'; b.style.width = w; }); }); });
    GP.$$('.rings .arc', root).forEach(function (a, i) { var off = a.style.strokeDashoffset; a.style.transition = 'none'; a.style.strokeDashoffset = a.dataset.full; raf(function () { raf(function () { a.style.transition = 'stroke-dashoffset 1.5s cubic-bezier(.22,1,.36,1) ' + (350 + i * 140) + 'ms'; a.style.strokeDashoffset = off; }); }); });
    GP.$$('.bub .b', root).forEach(function (b, i) { b.style.transition = 'none'; b.style.transform = 'scale(0)'; raf(function () { raf(function () { b.style.transition = 'transform .9s cubic-bezier(.34,1.56,.64,1) ' + (400 + i * 110) + 'ms'; b.style.transform = ''; }); }); });
    GP.$$('svg path[stroke]', root).forEach(function (p) { if (!p.getTotalLength || p.closest('.nbg')) return; try { var L = p.getTotalLength(); if (L < 40) return; p.style.strokeDasharray = L; p.style.strokeDashoffset = L; p.getBoundingClientRect(); p.style.transition = 'stroke-dashoffset 1.6s cubic-bezier(.22,1,.36,1) .35s'; p.style.strokeDashoffset = 0; setTimeout(function () { p.style.strokeDasharray = ''; }, 2100); } catch (e) { } });
  };

  /* ---------- entrada da tela ---------- */
  fx.enter = function (first) {
    var v = GP.$('#view'); if (!v) return;
    var items = GP.$$('.rv', v);
    if (!items.length) items = GP.$$('#view > .card, #view > .grid > .card, #view > .chips, #view > .banner, #view > h2, #view > div > .card', v);
    if (RM) { items.forEach(function (e) { e.classList.add('rv', 'in'); }); return; }
    items.forEach(function (e) { e.classList.remove('in'); e.classList.add('rv'); });
    var hd = GP.$('.hd', v); if (hd) { hd.classList.add('rv'); hd.classList.remove('in'); items.unshift(hd); }
    raf(function () { raf(function () { items.forEach(function (e, i) { setTimeout(function () { e.classList.add('in'); }, (first ? 80 : 0) + i * 55); }); }); });
    fx.count(v); fx.grow(v); fx.glideAll();
  };

  /* ---------- glider das pílulas ---------- */
  fx.glide = function (box) {
    if (!box) return; var g = GP.$('.glider', box), on = GP.$('[aria-current=true],[aria-pressed=true]', box);
    if (!g) return; if (!on) { g.style.opacity = 0; return; }
    g.style.opacity = 1; g.style.left = on.offsetLeft + 'px'; g.style.width = on.offsetWidth + 'px';
  };
  fx.glideAll = function () { GP.$$('.seg.gl').forEach(fx.glide); fx.glide(GP.$('#tabs')); };
  var lastTab = null;
  GP.navFx = function () {
    var tabs = GP.$('#tabs'); if (!tabs) return; var g = GP.$('.glider', tabs);
    if (lastTab && g) { g.style.transition = 'none'; g.style.left = lastTab[0] + 'px'; g.style.width = lastTab[1] + 'px'; g.getBoundingClientRect(); g.style.transition = ''; }
    raf(function () { fx.glide(tabs); var on = GP.$('[aria-current=true]', tabs); if (on) lastTab = [on.offsetLeft, on.offsetWidth]; });
  };
  window.addEventListener('resize', function () { fx.glideAll(); GP.navShape(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fx.glideAll(); });

  /* ---------- barra de baixo com recorte ---------- */
  GP.navShape = function () {
    var nav = GP.$('#nav'), svg = nav && GP.$('.nbg', nav); if (!svg) return;
    var W = nav.clientWidth, H = nav.clientHeight, r = 26, c = W / 2, d = 30;
    if (!W) return;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('width', W); svg.setAttribute('height', H);
    GP.$('path', svg).setAttribute('d', 'M' + r + ' 0H' + (c - 66) + 'C' + (c - 42) + ' 0 ' + (c - 40) + ' ' + d + ' ' + c + ' ' + d + 'C' + (c + 40) + ' ' + d + ' ' + (c + 42) + ' 0 ' + (c + 66) + ' 0H' + (W - r) + 'Q' + W + ' 0 ' + W + ' ' + r + 'V' + (H - r) + 'Q' + W + ' ' + H + ' ' + (W - r) + ' ' + H + 'H' + r + 'Q0 ' + H + ' 0 ' + (H - r) + 'V' + r + 'Q0 0 ' + r + ' 0Z');
  };
  function fan(open) {
    var nav = GP.$('#nav'), dim = GP.$('#navDim'); if (!nav) return;
    if (open == null) open = !nav.classList.contains('open');
    nav.classList.toggle('open', open); dim.classList.toggle('on', open);
    var f = GP.$('.fab', nav); if (f) f.setAttribute('aria-expanded', open);
  }
  GP.$('#navDim').addEventListener('click', function () { fan(false); });
  Object.assign(GP.acts, {
    fanToggle: function () { fan(); },
    fanNova: function () { fan(false); setTimeout(function () { GP.acts.nova(); }, 180); },
    fanPrint: function () { fan(false); setTimeout(function () { GP.acts.print ? GP.acts.print() : GP.acts.nova(); }, 180); },
    fanVoz: function () { fan(false); setTimeout(function () { GP.acts.voz ? GP.acts.voz() : GP.acts.nova(); }, 180); },
    fanCx: function () { fan(false); setTimeout(function () { GP.go('caixa'); setTimeout(function () { if (GP.acts.cxNew) GP.acts.cxNew(); }, 120); }, 180); }
  });

  /* ---------- troca de tela ---------- */
  var orig = GP.render, lastRoute = null, busy = false;
  GP.render = function () {
    var v = GP.$('#view'), changed = S.ready && UI.route !== lastRoute;
    if (!changed || RM || lastRoute === null || !v) {
      orig();
      if (changed) { lastRoute = UI.route; if (GP.$('#splash').hidden || GP.$('#splash').classList.contains('out')) fx.enter(); }
      else fx.glideAll();
      return;
    }
    if (busy) { orig(); return; }
    busy = true; v.classList.add('leave');
    setTimeout(function () { v.classList.remove('leave'); orig(); lastRoute = UI.route; busy = false; fx.enter(); }, 170);
  };

  /* ---------- brilho que segue o cursor + toque ---------- */
  document.addEventListener('pointermove', function (e) {
    var c = e.target.closest && e.target.closest('.card'); if (!c || RM) return;
    var sh = c.querySelector(':scope > .sheen'); if (!sh) { sh = document.createElement('span'); sh.className = 'sheen'; c.appendChild(sh); }
    var r = c.getBoundingClientRect(); sh.style.setProperty('--mx', (e.clientX - r.left) + 'px'); sh.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });
  document.addEventListener('pointerdown', function (e) {
    if (RM) return; var b = e.target.closest && e.target.closest('.btn,.chip,.pl,.more,.addh,#fab'); if (!b) return;
    var r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, s = document.createElement('span');
    s.className = 'rip'; s.style.width = s.style.height = d + 'px'; s.style.left = (e.clientX - r.left - d / 2) + 'px'; s.style.top = (e.clientY - r.top - d / 2) + 'px';
    if (getComputedStyle(b).position === 'static') b.style.position = 'relative'; b.style.overflow = 'hidden'; b.appendChild(s); setTimeout(function () { s.remove(); }, 650);
  }, { passive: true });

  /* busca do topo leva para apostas */
  var sr = GP.$('#srch'); if (sr) sr.addEventListener('keydown', function (e) { if (e.key === 'Enter') { UI.q = sr.value; UI.aTab = 'todas'; UI.f = { per: 'tudo', h: '', sp: '', tp: '', live: '', st: '' }; GP.go('apostas'); } });

  GP.boot();
})();
