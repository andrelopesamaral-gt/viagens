/* gamb· pro — movimento: só o que mostra estado. Abertura curta, dica do gráfico, menu do botão de nova aposta. */
(function () {
  'use strict';
  var GP = window.GP, S = GP.S, UI = GP.UI;
  var fx = GP.fx = {};

  /* ---------- abertura: some assim que os dados chegam ---------- */
  var sp = GP.$('#splash');
  GP.splashOut = function () {
    if (!sp || sp.hidden) return;
    sp.classList.add('out');
    setTimeout(function () { sp.hidden = true; }, 220);
  };

  /* compatibilidade: números aparecem prontos, sem contagem */
  fx.count = function () { };
  fx.glide = function () { };
  fx.glideAll = function () { };
  fx.enter = function () { };

  /* ---------- dica do gráfico lucro x volume ---------- */
  fx.chart = function (ch) {
    if (!ch) return;
    var cols = GP.$$('.cg', ch), tip = GP.$('.tip', ch);
    function show(c) {
      cols.forEach(function (x) { x.classList.toggle('on', x === c); }); ch.classList.add('hov');
      tip.innerHTML = c.dataset.tip; var r = c.getBoundingClientRect(), R = ch.getBoundingClientRect();
      var topI = Math.min.apply(null, GP.$$('i', c).map(function (b) { return b.getBoundingClientRect().top; }));
      var x = r.left - R.left + r.width / 2; x = Math.max(90, Math.min(R.width - 90, x));
      tip.style.left = x + 'px'; tip.style.top = Math.max(56, topI - R.top - 8) + 'px'; tip.classList.add('on');
    }
    function hide() { ch.classList.remove('hov'); cols.forEach(function (x) { x.classList.remove('on'); }); tip.classList.remove('on'); }
    cols.forEach(function (c) { c.addEventListener('mouseenter', function () { show(c); }); c.addEventListener('click', function (e) { e.stopPropagation(); if (c.classList.contains('on')) hide(); else show(c); }); });
    ch.addEventListener('mouseleave', hide);
  };

  /* ---------- botão de nova aposta: abre as quatro formas de lançar ---------- */
  function fan(open) {
    var nav = GP.$('#nav'), dim = GP.$('#navDim'); if (!nav) return;
    if (open == null) open = !nav.classList.contains('open');
    nav.classList.toggle('open', open); dim.classList.toggle('on', open);
    var f = GP.$('.fab', nav); if (f) f.setAttribute('aria-expanded', open);
    if (open) { var first = GP.$('.fan button', nav); if (first) setTimeout(function () { first.focus(); }, 30); }
  }
  GP.$('#navDim').addEventListener('click', function () { fan(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && GP.$('#nav').classList.contains('open')) { fan(false); var f = GP.$('#nav .fab'); if (f) f.focus(); } });
  Object.assign(GP.acts, {
    fanToggle: function () { fan(); },
    fanNova: function () { fan(false); GP.acts.nova(); },
    fanPrint: function () { fan(false); if (GP.acts.print) GP.acts.print(); else GP.acts.nova(); },
    fanVoz: function () { fan(false); if (GP.acts.voz) GP.acts.voz(); else GP.acts.nova(); },
    fanCx: function () { fan(false); GP.go('caixa'); setTimeout(function () { if (GP.acts.cxNew) GP.acts.cxNew(); }, 60); }
  });

  /* busca da lateral leva para apostas */
  var sr = GP.$('#srch'); if (sr) sr.addEventListener('keydown', function (e) { if (e.key === 'Enter') { UI.q = sr.value; UI.aTab = 'todas'; UI.f = { per: 'tudo', h: '', sp: '', tp: '', live: '', st: '' }; GP.go('apostas'); } });

  GP.boot();
})();
