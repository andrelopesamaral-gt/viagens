/* gamb· pro — análise, grade, planner, caixa, config, planos, onboarding, print/voz, PDF */
(function () {
  'use strict';
  var C = GPC, I = GPI, t = I.t, GP = window.GP, S = GP.S, UI = GP.UI, esc = GP.esc, ic = GP.ic, opt = GP.opt;

  /* ---------- gráfico de linha (SVG) ---------- */
  GP.lineChart = function (el, pts, o) {
    o = o || {};
    function draw() {
      var W = el.clientWidth || 300, H = el.clientHeight || 160, pad = o.mini ? 6 : 28;
      if (!pts.length) { el.innerHTML = '<div class="sm" style="display:flex;height:100%;align-items:center;justify-content:center">sem movimentos no período</div>'; return; }
      var vs = pts.map(function (p) { return p.v; }), mn = Math.min.apply(null, vs), mx = Math.max.apply(null, vs); if (mx - mn < 1) { mx += 1; mn -= 1; }
      var X = function (i) { return pad + (pts.length < 2 ? (W - 2 * pad) / 2 : i * (W - 2 * pad) / (pts.length - 1)); }, Y = function (v) { return H - pad - (v - mn) / (mx - mn) * (H - 2 * pad); };
      var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(p.v).toFixed(1); }).join(' ');
      var area = d + ' L' + X(pts.length - 1).toFixed(1) + ' ' + (H - pad) + ' L' + X(0).toFixed(1) + ' ' + (H - pad) + ' Z';
      var pk = 0; pts.forEach(function (p, i) { if (p.v > pts[pk].v) pk = i; });
      var s = '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="evolução da banca"><defs><linearGradient id="lg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--acc)" stop-opacity=".22"/><stop offset="1" stop-color="var(--acc)" stop-opacity="0"/></linearGradient></defs>';
      if (!o.mini) { [mn, (mn + mx) / 2, mx].forEach(function (v) { s += '<line x1="' + pad + '" x2="' + (W - pad) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="var(--ln)" stroke-dasharray="3 4"/><text x="' + (pad - 4) + '" y="' + (Y(v) + 4) + '" text-anchor="end" font-size="10" fill="var(--mut)">' + esc(Math.round(v)) + '</text>'; }); }
      s += '<path d="' + area + '" fill="url(#lg)"/><path d="' + d + '" fill="none" stroke="var(--acc)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>';
      if (o.dd && o.dd.v > 0) {
        var a = -1, b = -1; pts.forEach(function (p, i) { if (p.d === o.dd.peakD) a = i; if (p.d === o.dd.troughD) b = i; });
        if (a >= 0 && b >= 0) s += '<circle cx="' + X(a) + '" cy="' + Y(pts[a].v) + '" r="4.5" fill="var(--pos)"/><circle cx="' + X(b) + '" cy="' + Y(pts[b].v) + '" r="4.5" fill="var(--neg)"/><line x1="' + X(a) + '" x2="' + X(b) + '" y1="' + Y(pts[a].v) + '" y2="' + Y(pts[b].v) + '" stroke="var(--neg)" stroke-dasharray="4 3"/>';
      } else if (!o.mini) s += '<circle cx="' + X(pk) + '" cy="' + Y(pts[pk].v) + '" r="4" fill="var(--pos)"/>';
      s += '<circle cx="' + X(pts.length - 1) + '" cy="' + Y(pts[pts.length - 1].v) + '" r="4" fill="var(--brand)"/>';
      if (!o.mini && pts.length > 1) s += '<text x="' + pad + '" y="' + (H - 6) + '" font-size="10" fill="var(--mut)">' + esc(GP.fday(pts[0].d, { day: '2-digit', month: '2-digit' })) + '</text><text x="' + (W - pad) + '" y="' + (H - 6) + '" text-anchor="end" font-size="10" fill="var(--mut)">' + esc(GP.fday(pts[pts.length - 1].d, { day: '2-digit', month: '2-digit' })) + '</text>';
      el.innerHTML = s + '</svg>';
    }
    draw(); try { if (el._ro) el._ro.disconnect(); el._ro = new ResizeObserver(draw); el._ro.observe(el); } catch (e) { }
  };

  /* ---------- análise ---------- */
  function anRange() {
    var p = UI.an.per, td = GP.today(), y = td.slice(0, 4), mo = +td.slice(5, 7);
    if (p === 'semanal') return [GP.weekStart(td), td];
    if (p === 'mensal') return [td.slice(0, 8) + '01', td];
    if (p === 'semestral') return [y + (mo <= 6 ? '-01-01' : '-07-01'), td];
    if (p === 'anual') return [y + '-01-01', td];
    if (p === 'personalizado') return [UI.an.from || GP.addDays(td, -30), UI.an.to || td];
    return null;
  }
  function anBets() {
    var r = anRange(), f = UI.an.f;
    return GP.bets().filter(function (b) {
      var d = GP.dk(b.at); if (r && (d < r[0] || d > r[1])) return false;
      if (f.h && b.h !== f.h) return false; if (f.sp && b.sp !== f.sp) return false; if (f.tp && b.tp !== f.tp) return false;
      if (f.comp && b.comp !== f.comp) return false; if (f.mk && b.mk !== f.mk) return false; if (f.band !== undefined && f.band !== '' && C.band(b.odd) !== +f.band) return false;
      if (f.team && [b.ta, b.tb, b.sel].indexOf(f.team) < 0) return false; if (f.live === 'live' && !b.live) return false; if (f.live === 'pre' && b.live) return false;
      return true;
    });
  }
  var DIMS = [['sp', 'porEsporte'], ['comp', 'porComp'], ['mk', 'porMercado'], ['band', 'porOdd'], ['tp', 'porTipo'], ['team', 'porEquipe'], ['h', 'porCasa']];
  GP.anBets = anBets; GP.anRange = anRange;
  function dimKey(dim) {
    return function (b) {
      if (dim === 'sp') return GP.SPN[b.sp] || b.sp; if (dim === 'comp') return b.comp || null; if (dim === 'mk') return b.mk || (b.tp !== 'sim' ? t(b.tp === 'mult' ? 'multipla' : 'criar') : null);
      if (dim === 'band') return C.bandLabel(C.band(b.odd)); if (dim === 'tp') return t(b.tp === 'sim' ? 'simples' : b.tp === 'mult' ? 'multipla' : 'criar');
      if (dim === 'h') return GP.house(b.h).label;
      if (dim === 'team') { var s = (b.sel || '').toLowerCase(); if (b.ta && s.indexOf(b.ta.toLowerCase()) >= 0) return b.ta; if (b.tb && s.indexOf(b.tb.toLowerCase()) >= 0) return b.tb; return [b.ta, b.tb].filter(Boolean); }
      return null;
    };
  }
  GP.views.analise = function () {
    var full = GP.tem('analiseFull'), pers = [['semanal', t('semanal')], ['mensal', t('mensal')], ['semestral', t('semestral')], ['anual', t('anual')], ['personalizado', t('personalizado')], ['tudo', t('tudo')]];
    if (!full && ['semestral', 'anual', 'personalizado'].indexOf(UI.an.per) >= 0) UI.an.per = 'mensal';
    var bets = anBets(), m = C.metrics(bets), se = C.series(GP.bets(), S.meta.cash, GP.tz()), r = anRange();
    var pts = r ? se.pts.filter(function (p) { return p.d >= r[0] && p.d <= r[1]; }) : se.pts;
    var sub = C.series(bets, [], GP.tz()); /* drawdown das apostas filtradas */
    var nf = Object.keys(UI.an.f).filter(function (k) { return UI.an.f[k] !== '' && UI.an.f[k] != null; }).length;
    var h = '<div class="hd"><div><h1>' + t('analise') + '</h1><div class="sub">' + (r ? esc(GP.fday(r[0], { day: '2-digit', month: '2-digit', year: '2-digit' })) + ' a ' + esc(GP.fday(r[1], { day: '2-digit', month: '2-digit', year: '2-digit' })) : t('tudo')) + ' · ' + m.n + ' ' + t('nApostas') + '</div></div><div class="acts"><button class="ib" type="button" data-act="anFilt" aria-label="' + t('filtros') + '">' + ic('filter') + (nf ? '<span class="dot">' + nf + '</span>' : '') + '</button><button class="ib" type="button" data-act="pdf" aria-label="' + t('relatorio') + '">' + ic('down') + '</button></div></div>';
    h += '<div class="chips" style="margin-bottom:12px">' + pers.map(function (p) { var lk = !full && ['semestral', 'anual', 'personalizado'].indexOf(p[0]) >= 0; return '<button type="button" class="chip" data-act="anPer" data-v="' + p[0] + '" aria-pressed="' + (UI.an.per === p[0]) + '">' + p[1] + (lk ? ' ' + ic('lock', 'width:13px;height:13px;color:var(--brand)') : '') + '</button>'; }).join('') + '</div>';
    if (UI.an.per === 'personalizado') h += '<div class="fl" style="margin-bottom:12px"><label class="fd">' + t('de') + '<input class="inp" type="date" id="anFrom" value="' + esc(r[0]) + '"></label><label class="fd">' + t('ate') + '<input class="inp" type="date" id="anTo" value="' + esc(r[1]) + '"></label></div>';
    if (!m.n) return h + '<div class="card">' + (GP.bets().length ? '<div class="empty">' + ic('chart') + '<b>Nada nesse período</b>Troque o período ou os filtros.</div>' : GP.emptyBets()) + '</div>';
    var ind = [['lucro', GP.money(m.profit, true), GP.cls(m.profit), 'all'], ['yield', GP.pct(m.yield, true), GP.cls(m.yield), 'all'], ['roi', GP.pct(GP.roi(), true), GP.cls(GP.roi()), 'all'], ['acerto', GP.pct(m.hit), '', 'dec'], ['acertoEsp', GP.pct(m.exp), '', 'dec'], ['diferenca', GP.pct(m.diff, true) + ' p.p.', GP.cls(m.diff), 'dec'], ['oddMedia', GP.n2(m.oddAvg), '', 'dec'], ['oddPond', GP.n2(m.oddW), '', 'dec'], ['stakeMedia', GP.money(m.stAvg) + ' · ' + GP.pct(m.pctAvg), '', 'all'], ['nApostas', m.n + ' (' + m.pend + ' pend.)', '', 'all'], ['maiorGreen', GP.money(m.maxW, true), 'pos', 'maxW'], ['maiorRed', GP.money(m.maxL, true), 'neg', 'maxL'], ['drawdown', GP.money(sub.dd.v) + ' · ' + GP.pct(sub.dd.pct), sub.dd.v ? 'neg' : '', 'all'], ['recuperacao', sub.dd.v ? (sub.dd.rec ? C.daysBetween(sub.dd.troughD, sub.dd.recD) + ' dias' : 'em recuperação') : '—', '', 'all'], ['seqW', m.bestStreakW + ' greens', 'pos', 'dec'], ['seqL', m.bestStreakL + ' reds', 'neg', 'dec'], ['seqAtual', m.cur ? m.cur + (m.curT === 'W' ? ' greens' : ' reds') : '—', m.curT === 'W' ? 'pos' : m.curT === 'L' ? 'neg' : '', 'dec'], ['volume', GP.money(m.vol), '', 'all']];
    if (!full) ind = ind.filter(function (x) { return ['lucro', 'yield', 'acerto', 'nApostas'].indexOf(x[0]) >= 0; });
    h += '<div class="grid g3">' + ind.map(function (x) { return '<div class="card clk" data-act="anList" data-k="' + x[3] + '" data-lbl="' + esc(t(x[0])) + '"' + (UI.an.focus === x[0] ? ' style="box-shadow:inset 0 0 0 2px var(--acc),var(--sh)"' : '') + '><div class="lbl">' + esc(t(x[0])) + '</div><div class="mid tn ' + x[2] + '" style="font-size:19px">' + x[1] + '</div></div>'; }).join('') + '</div>';
    if (m.fbProfit) h += '<p class="sm">Lucro com freebet: <b class="' + GP.cls(m.fbProfit) + '">' + GP.money(m.fbProfit, true) + '</b> (fora do yield, não saiu da banca).</p>';
    if (!full) return h + '<div class="banner clk" style="margin-top:16px" data-go="planos">' + ic('lock') + '<span class="sp">Recortes, gráficos, drawdown e relatório PDF ficam no plano <b>pro</b>.</span>' + ic('chev') + '</div>';
    h += '<h2>' + t('linhaBanca') + '</h2><div class="card"><div id="anLine" style="height:200px"></div><div class="sm" style="margin-top:6px">' + ic('check', 'display:inline;width:12px;height:12px;color:var(--pos)') + ' pico ' + (se.dd.v ? '· <span class="neg">maior queda: ' + GP.money(se.dd.v) + ' (' + GP.pct(se.dd.pct) + ')</span>' : '') + '</div></div>';
    /* barras por recorte */
    var dim = UI.an.dim, val = UI.an.val, groups = C.groupBy(bets.filter(C.settled), dimKey(dim)).filter(function (g) { return g.set > 0; });
    groups.sort(function (a, b) { return (val === 'yield' ? b.yield - a.yield : b.profit - a.profit); });
    var mxv = Math.max.apply(null, groups.map(function (g) { return Math.abs(val === 'yield' ? g.yield : g.profit); }).concat([1]));
    h += '<h2>por recorte</h2><div class="chips" style="margin-bottom:8px">' + DIMS.map(function (d) { return '<button type="button" class="chip" data-act="anDim" data-v="' + d[0] + '" aria-pressed="' + (dim === d[0]) + '">' + t(d[1]) + '</button>'; }).join('') + '</div>';
    h += '<div class="seg" style="margin-bottom:10px;max-width:280px"><button type="button" data-act="anVal" data-v="profit" aria-pressed="' + (val === 'profit') + '">' + t('lucro') + '</button><button type="button" data-act="anVal" data-v="yield" aria-pressed="' + (val === 'yield') + '">' + t('yield') + '</button></div>';
    h += '<div class="card">' + (groups.length ? groups.slice(0, 25).map(function (g, i) {
      var v = val === 'yield' ? g.yield : g.profit, w = Math.abs(v) / mxv * 100, best = i === 0 && v > 0, worst = i === groups.length - 1 && v < 0;
      return '<div class="clk" data-act="anGroup" data-dim="' + dim + '" data-key="' + esc(g.key) + '" style="padding:10px 8px;border-radius:12px;margin:2px -8px;' + (best ? 'box-shadow:inset 0 0 0 1.5px var(--pos)' : worst ? 'box-shadow:inset 0 0 0 1.5px var(--neg)' : '') + '"><div style="display:flex;justify-content:space-between;gap:10px;font-size:14px"><b style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(g.key) + '</b><span class="tn ' + GP.cls(v) + '" style="font-weight:700;white-space:nowrap">' + (val === 'yield' ? GP.pct(v, true) : GP.money(v, true)) + '</span></div><div class="sm tn">' + g.set + ' apostas · acerto ' + GP.pct(g.hit, false, 0) + ' · ' + (val === 'yield' ? GP.money(g.profit, true) : 'yield ' + GP.pct(g.yield, true)) + '</div><div class="bar"><i style="width:' + w + '%;background:' + (v >= 0 ? 'var(--pos)' : 'var(--neg)') + '"></i></div></div>';
    }).join('') : '<div class="empty" style="padding:16px">Sem apostas liquidadas nesse recorte.</div>') + '</div>';
    /* calendário */
    h += '<h2>' + t('calendario') + '</h2><div class="card" id="anCal"></div>';
    /* distribuição */
    h += '<h2>' + t('distribuicao') + '</h2><div class="card">' + [['sp', t('porEsporte')], ['mk', t('porMercado')], ['h', t('porCasa')]].map(function (d) {
      var g = {}, tot = 0; bets.forEach(function (b) { if (b.fb) return; var k = dimKey(d[0])(b); if (Array.isArray(k)) k = k[0]; k = k || 'outros'; g[k] = (g[k] || 0) + (+b.st || 0); tot += +b.st || 0; });
      var arr = Object.keys(g).map(function (k) { return [k, g[k]]; }).sort(function (a, b) { return b[1] - a[1]; }); if (arr.length > 6) { var o = arr.slice(5).reduce(function (s, x) { return s + x[1]; }, 0); arr = arr.slice(0, 5).concat([['outros', o]]); }
      var cols = ['#1FA2FF', '#FF2D87', '#16A34A', '#F59E0B', '#7C3AED', '#8A919E'];
      return '<div style="margin:6px 0 14px"><div class="lbl">' + esc(d[1]) + '</div><div style="display:flex;height:14px;border-radius:999px;overflow:hidden;margin:8px 0">' + arr.map(function (x, i) { return '<i title="' + esc(x[0]) + '" style="width:' + (tot ? x[1] / tot * 100 : 0) + '%;background:' + cols[i % 6] + '"></i>'; }).join('') + '</div><div style="display:flex;flex-wrap:wrap;gap:6px 14px">' + arr.map(function (x, i) { return '<span class="sm"><span class="hdot" style="display:inline-block;background:' + cols[i % 6] + ';margin-right:5px"></span>' + esc(x[0]) + ' ' + GP.pct(tot ? x[1] / tot * 100 : 0, false, 0) + '</span>'; }).join('') + '</div></div>';
    }).join('') + '</div>';
    h += '<button class="btn ol w" type="button" data-act="pdf" style="margin-top:18px">' + ic('down') + t('relatorio') + (GP.tem('pdf') ? '' : ' ' + GP.lockTag()) + '</button>';
    return h;
  };
  GP.after.analise = function () {
    var el = GP.$('#anLine'), se = C.series(GP.bets(), S.meta.cash, GP.tz()), r = anRange();
    if (el) GP.lineChart(el, r ? se.pts.filter(function (p) { return p.d >= r[0] && p.d <= r[1]; }) : se.pts, { dd: se.dd });
    var cal = GP.$('#anCal'); if (cal) cal.innerHTML = calendar(anBets(), r);
    var f = GP.$('#anFrom'), tt = GP.$('#anTo'); if (f) { f.onchange = function () { UI.an.from = f.value; GP.render(); }; tt.onchange = function () { UI.an.to = tt.value; GP.render(); }; }
    if (UI.an.focus) { UI.an.focus = null; }
  };
  function calendar(bets, r) {
    var byDay = {}; bets.forEach(function (b) { if (!C.settled(b)) return; var k = GP.dk(b.set || b.at); byDay[k] = (byDay[k] || 0) + C.profit(b); });
    var end = r ? r[1] : GP.today(), start = r ? r[0] : (Object.keys(byDay).sort()[0] || GP.today());
    if (GP.addDays(start, 0) < GP.addDays(end, -92)) start = GP.addDays(end, -92);
    var mx = Math.max.apply(null, Object.keys(byDay).map(function (k) { return Math.abs(byDay[k]); }).concat([1]));
    var months = [], cur = start.slice(0, 7);
    while (cur <= end.slice(0, 7)) { months.push(cur); var y = +cur.slice(0, 4), m = +cur.slice(5, 7) + 1; if (m > 12) { m = 1; y++; } cur = y + '-' + String(m).padStart(2, '0'); }
    var wd = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
    return months.reverse().map(function (mo) {
      var first = mo + '-01', off = (new Date(first + 'T12:00:00Z').getUTCDay() + 6) % 7, days = new Date(Date.UTC(+mo.slice(0, 4), +mo.slice(5, 7), 0)).getUTCDate(), cells = '';
      for (var i = 0; i < off; i++) cells += '<span></span>';
      for (var d = 1; d <= days; d++) {
        var k = mo + '-' + String(d).padStart(2, '0'), v = byDay[k], a = v ? 0.25 + 0.75 * Math.min(1, Math.abs(v) / mx) : 0;
        var bg = v > 0 ? 'rgba(22,163,74,' + a + ')' : v < 0 ? 'rgba(220,38,38,' + a + ')' : 'var(--s2)';
        cells += '<button type="button" ' + (v != null ? 'data-act="calDay" data-d="' + k + '"' : 'tabindex="-1"') + ' title="' + k + (v != null ? ' · ' + esc(GP.money(v, true)) : '') + '" style="aspect-ratio:1;border-radius:8px;background:' + bg + ';font-size:11px;font-weight:600;color:' + (a > 0.6 ? '#fff' : 'var(--ink2)') + (k === GP.today() ? ';box-shadow:inset 0 0 0 2px var(--acc)' : '') + '">' + d + '</button>';
      }
      return '<div style="margin-bottom:14px"><div class="lbl" style="margin-bottom:8px">' + esc(GP.fday(first, { month: 'long', year: 'numeric' })) + '</div><div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;max-width:420px">' + wd.map(function (x) { return '<span class="sm" style="text-align:center;font-size:11px">' + x + '</span>'; }).join('') + cells + '</div></div>';
    }).join('') || '<div class="sm">Sem dias com resultado.</div>';
  }
  function listSheet(title, bets) {
    bets = bets.slice().sort(function (a, b) { return (b.at || '').localeCompare(a.at || ''); }); var m = C.metrics(bets);
    GP.sheet(GP.shHead(title) + '<p class="sm tn" style="margin-top:-6px">' + bets.length + ' apostas · ' + GP.money(m.profit, true) + ' · yield ' + GP.pct(m.yield, true) + '</p><div>' + (bets.length ? bets.slice(0, 200).map(function (b) { return GP.betRow(b); }).join('') : '<div class="empty">Nenhuma aposta.</div>') + '</div>');
  }
  Object.assign(GP.acts, {
    anPer: function (el) { var v = el.dataset.v; if (!GP.tem('perLong') && ['semestral', 'anual', 'personalizado'].indexOf(v) >= 0) { GP.paywall('perLong'); return; } UI.an.per = v; GP.render(); },
    anDim: function (el) { UI.an.dim = el.dataset.v; GP.render(); },
    anVal: function (el) { UI.an.val = el.dataset.v; GP.render(); },
    anList: function (el) {
      var k = el.dataset.k, bets = anBets(), sel = bets;
      if (k === 'dec') sel = bets.filter(function (b) { return ['green', 'red', 'hg', 'hr'].indexOf(b.s) >= 0; });
      if (k === 'maxW' || k === 'maxL') { var s = bets.filter(C.settled).sort(function (a, b) { return C.profit(b) - C.profit(a); }); sel = k === 'maxW' ? s.slice(0, 1) : s.slice(-1); }
      listSheet(el.dataset.lbl, sel);
    },
    anGroup: function (el) { var dim = el.dataset.dim, key = el.dataset.key, fn = dimKey(dim); listSheet(key, anBets().filter(function (b) { var k = fn(b); return Array.isArray(k) ? k.indexOf(key) >= 0 : k === key; })); },
    calDay: function (el) { var d = el.dataset.d; listSheet(GP.fday(d, { weekday: 'long', day: 'numeric', month: 'long' }), GP.bets().filter(function (b) { return C.settled(b) && GP.dk(b.set || b.at) === d; })); },
    anFilt: function () {
      var f = UI.an.f, bets = GP.bets(); function uniq(fn) { var o = {}; bets.forEach(function (b) { var v = fn(b); (Array.isArray(v) ? v : [v]).forEach(function (x) { if (x) o[x] = 1; }); }); return Object.keys(o).sort(); }
      function sel(name, lbl, arr) { return '<label class="fd">' + esc(lbl) + '<select class="inp" name="' + name + '">' + opt('', t('todas'), !f[name]) + arr.map(function (a) { return opt(a[0], a[1], String(f[name]) === String(a[0])); }).join('') + '</select></label>'; }
      GP.sheet(GP.shHead(t('filtros')) + '<form id="anF" class="fl">' + sel('h', t('casa'), GP.houses(true).map(function (h) { return [h.id, h.label]; })) + sel('sp', t('esporte'), GP.SPORTS) + sel('comp', t('competicao'), uniq(function (b) { return b.comp; }).map(function (x) { return [x, x]; })) + sel('mk', t('mercado'), uniq(function (b) { return b.mk; }).map(function (x) { return [x, x]; })) + sel('tp', t('tipo'), [['sim', t('simples')], ['mult', t('multipla')], ['cri', t('criar')]]) + sel('band', t('porOdd'), C.BANDS.map(function (b, i) { return [String(i), C.bandLabel(i)]; })) + sel('team', t('porEquipe'), uniq(function (b) { return [b.ta, b.tb]; }).map(function (x) { return [x, x]; })) + sel('live', t('aoVivo') + ' / ' + t('preJogo'), [['live', t('aoVivo')], ['pre', t('preJogo')]]) +
        '<div class="f" style="display:grid;grid-template-columns:1fr 1.4fr;gap:8px;margin-top:6px"><button class="btn s2" type="button" data-act="anFclr">' + t('limpar') + '</button><button class="btn" type="submit">aplicar</button></div></form>');
      GP.$('#anF').onsubmit = function (e) { e.preventDefault(); var o = {}; GP.$$('select', this).forEach(function (s) { if (s.value !== '') o[s.name] = s.value; }); UI.an.f = o; GP.close(); GP.render(); };
    },
    anFclr: function () { UI.an.f = {}; GP.close(); GP.render(); }
  });

  /* ---------- grade ---------- */
  var SPG = { cs: 'cs2', futebol: 'futebol', nba: 'nba', nfl: 'nfl', tenis: 'tenis' };
  function evDay(ev) { return GP.dk(ev.inicio); }
  function topAng(ev) { var a = (ev.angulos || []).slice(); a.sort(function (x, y) { return ((y.p || 0) - (y.pm || y.p || 0)) - ((x.p || 0) - (x.pm || x.p || 0)); }); return a[0] || null; }
  function forma(s) { return '<span style="display:inline-flex;gap:3px">' + String(s || '').split('').slice(-5).map(function (c) { var w = c === 'W', l = c === 'L'; return '<i style="font-style:normal;width:18px;height:18px;border-radius:5px;display:inline-flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:800;background:' + (w ? 'var(--poss)' : l ? 'var(--negs)' : 'var(--s2)') + ';color:' + (w ? 'var(--pos)' : l ? 'var(--neg)' : 'var(--mut)') + '">' + (w ? 'V' : l ? 'D' : 'E') + '</i>'; }).join('') + '</span>'; }
  function rot(r) { var k = /confirm/i.test(r || '') ? 'green' : /parcial/i.test(r || '') ? 'pend' : 'warn'; return '<span class="tag ' + k + '">' + esc(/confirm/i.test(r || '') ? 'confirmado' : /parcial/i.test(r || '') ? 'parcial' : t('confirmar2')) + '</span>'; }
  GP.views.grade = function () {
    var g = S.grade, h = '<div class="hd"><div><h1>' + t('grade') + '</h1><div class="sub">' + t('gradeTop') + (g && g.gerado ? ' · ' + t('atualizada') + ' ' + esc(GP.fdt(g.gerado)) : '') + '</div></div><div class="acts"><button class="ib" type="button" data-act="gradeReload" aria-label="atualizar">' + ic('up', 'transform:rotate(45deg)') + '</button></div></div>';
    if (!g) return h + (S.gradeErr ? '<div class="card"><div class="empty">' + ic('warn') + '<b>Não consegui carregar a grade</b><button class="btn s2 sm2" type="button" data-act="gradeReload">tentar de novo</button></div></div>' : '<div class="grid"><div class="card skel" style="height:140px;grid-column:1/-1"></div><div class="card skel" style="height:140px;grid-column:1/-1"></div></div>');
    var age = (Date.now() - new Date(g.gerado).getTime()) / 36e5;
    if (age > 30) h += '<div class="banner w">' + ic('warn') + '<span class="sp">A grade não é atualizada desde ' + esc(GP.fdt(g.gerado)) + '. Os jogos abaixo podem já ter passado.</span></div>';
    var td = GP.today(), tm = GP.addDays(td, 1), dayK = UI.gr.day === 'amanha' ? tm : td;
    var evs = (g.eventos || []).filter(function (e) { return (!UI.gr.sp || SPG[e.esporte] === UI.gr.sp) && evDay(e) === dayK; }).sort(function (a, b) { return a.inicio.localeCompare(b.inicio); });
    h += '<div class="seg" style="margin-bottom:10px;max-width:300px"><button type="button" data-act="grDay" data-v="hoje" aria-pressed="' + (UI.gr.day !== 'amanha') + '">' + t('hoje') + '</button><button type="button" data-act="grDay" data-v="amanha" aria-pressed="' + (UI.gr.day === 'amanha') + '">' + t('amanha') + '</button></div>';
    h += '<div class="chips" style="margin-bottom:12px"><button type="button" class="chip" data-act="grSp" data-v="" aria-pressed="' + (!UI.gr.sp) + '">' + t('tudo') + '</button>' + GP.SPORTS.map(function (s) { var n = (g.eventos || []).filter(function (e) { return SPG[e.esporte] === s[0] && evDay(e) === dayK; }).length; return n ? '<button type="button" class="chip" data-act="grSp" data-v="' + s[0] + '" aria-pressed="' + (UI.gr.sp === s[0]) + '">' + s[1] + ' · ' + n + '</button>' : ''; }).join('') + '</div>';
    var av = g.avisos || {}, notes = [];
    if (av.tenis && (!UI.gr.sp || UI.gr.sp === 'tenis')) notes.push(av.tenis);
    if (notes.length) h += '<p class="sm">' + notes.map(esc).join(' ') + '</p>';
    if (!evs.length) return h + '<div class="card"><div class="empty">' + ic('grade') + '<b>Sem jogos top ' + (UI.gr.day === 'amanha' ? 'amanhã' : 'hoje') + '</b>' + (UI.gr.day !== 'amanha' ? '<button class="btn s2 sm2" type="button" data-act="grDay" data-v="amanha">ver amanhã</button>' : '') + '</div></div>';
    var pro = GP.tem('gradeValor');
    h += '<div style="display:grid;gap:12px">' + evs.map(function (e) {
      var a = topAng(e), cs = e.casa || {}, fo = e.fora || {};
      var mk = a ? '<div style="margin-top:12px;padding:12px;border-radius:12px;background:var(--accs)"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span class="lbl" style="color:var(--acc)">' + t('mercadoValor') + '</span>' + (pro ? rot(a.rotulo) : GP.lockTag()) + '</div>' + (pro ? '<div style="font-weight:700;margin-top:4px">' + esc(a.m) + '</div><div class="sm tn" style="margin-top:2px">odd mín. ' + GP.n2(a.min) + (a.pm ? ' · ' + t('impl') + ' ' + GP.pct(a.pm * 100, false, 0) : '') + ' · ' + t('estim') + ' ' + GP.pct((a.p || 0) * 100, false, 0) + '</div>' : '<div class="sm">Disponível no plano pro.</div>') + '</div>' : '';
      return '<div class="card clk" data-act="grOpen" data-id="' + esc(e.id) + '"><div style="display:flex;justify-content:space-between;gap:10px;font-size:12.5px;color:var(--mut)"><span>' + esc(e.liga || '') + (e.torneio ? ' · ' + esc(e.torneio) : '') + '</span><b class="tn" style="color:var(--ink)">' + esc(GP.fdt(e.inicio, { hour: '2-digit', minute: '2-digit' })) + '</b></div>' +
        [cs, fo].map(function (tm2) { return '<div style="display:flex;align-items:center;gap:10px;margin-top:10px">' + GP.escudo(tm2.sigla, tm2.cor) + '<span style="flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(tm2.nome || '') + '<div class="sm" style="font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(tm2.campanha || '') + '</div></span>' + forma(tm2.ult5) + '</div>'; }).join('') + mk + '</div>';
    }).join('') + '</div><p class="sm" style="margin-top:14px">' + t('fontes') + ': ' + esc(g.fonte || '') + '</p>';
    return h;
  };
  Object.assign(GP.acts, {
    grDay: function (el) { UI.gr.day = el.dataset.v; GP.render(); },
    grSp: function (el) { UI.gr.sp = el.dataset.v; GP.render(); },
    gradeReload: function () { S.grade = null; S.gradeErr = false; GP.render(); GP.loadGrade(); },
    grOpen: function (el) {
      var e = (S.grade.eventos || []).filter(function (x) { return x.id === el.dataset.id; })[0]; if (!e) return;
      var o = e.odds || {}, ab = o.abre || {}, pro = GP.tem('gradeValor'), cs = e.casa || {}, fo = e.fora || {};
      var oddRows = [['casa', o.casa, ab.casa], ['empate', o.empate, ab.empate], ['fora', o.fora, ab.fora]].filter(function (x) { return x[1]; }).map(function (x) { return '<div class="kv"><span>ML ' + esc(x[0] === 'casa' ? cs.nome : x[0] === 'fora' ? fo.nome : 'empate') + '</span><b class="tn">' + GP.n2(x[1]) + (x[2] ? ' <span class="sm">(abriu ' + GP.n2(x[2]) + ')</span>' : '') + '</b></div>'; }).join('');
      if (o.linha) oddRows += '<div class="kv"><span>handicap</span><b>' + esc(o.linha) + (ab.linha && ab.linha !== o.linha ? ' <span class="sm">(abriu ' + esc(ab.linha) + ')</span>' : '') + '</b></div>';
      if (o.total) oddRows += '<div class="kv"><span>total</span><b class="tn">' + esc(o.total) + (o.over ? ' · over ' + GP.n2(o.over) + ' / under ' + GP.n2(o.under) : '') + (ab.total && ab.total !== o.total ? ' <span class="sm">(abriu ' + esc(ab.total) + ')</span>' : '') + '</b></div>';
      var angs = (e.angulos || []).slice().sort(function (x, y) { return ((y.p || 0) - (y.pm || y.p || 0)) - ((x.p || 0) - (x.pm || x.p || 0)); });
      GP.sheet(GP.shHead([cs.nome, fo.nome].join(' x ')) + '<p class="sm" style="margin-top:-6px">' + esc([e.liga, e.torneio, GP.fdt(e.inicio, { weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }), e.local].filter(Boolean).join(' · ')) + '</p>' +
        [cs, fo].map(function (x) { return '<div class="row">' + GP.escudo(x.sigla, x.cor) + '<span class="t"><b>' + esc(x.nome || '') + '</b><small>' + esc(x.campanha || '') + '</small></span>' + forma(x.ult5) + '</div>'; }).join('') +
        (e.prob ? '<div class="kv"><span>chance pelo modelo</span><b class="tn">' + esc(cs.sigla) + ' ' + GP.pct(e.prob.casa * 100, false, 0) + ' · ' + esc(fo.sigla) + ' ' + GP.pct(e.prob.fora * 100, false, 0) + '</b></div>' : '') +
        '<div class="kv"><span>' + t('h2h') + '</span><b>' + t('confirmar2') + '</b></div>' +
        (oddRows ? '<h2 style="margin-top:18px">odds de referência ' + (o.casaApostas ? '<span class="sm">(' + esc(o.casaApostas) + ')</span>' : '') + '</h2>' + oddRows : '') +
        '<h2 style="margin-top:18px">' + t('mercadoValor') + (pro ? '' : ' ' + GP.lockTag()) + '</h2>' + (pro ? (angs.length ? angs.map(function (a) { return '<div class="row"><span class="t"><b>' + esc(a.m) + '</b><small style="white-space:normal">' + esc(a.porque || '') + '</small></span><span class="r"><b class="tn">mín. ' + GP.n2(a.min) + '</b><span class="sm tn">' + (a.pm ? GP.pct(a.pm * 100, false, 0) + ' → ' : '') + GP.pct((a.p || 0) * 100, false, 0) + '</span><div>' + rot(a.rotulo) + '</div></span></div>'; }).join('') : '<p class="sm">' + t('confirmar2') + '</p>') : '<p class="sm">Mercados com valor ficam no plano pro.</p>') +
        '<p class="sm" style="margin-top:12px">Números: chance que a odd paga → chance pelos dados. Sem palpite: a decisão é sua.</p>' +
        '<button class="btn br w" type="button" data-act="grBet" data-id="' + esc(e.id) + '" style="margin-top:8px">' + ic('plus') + t('registrar') + '</button>');
    },
    grBet: function (el) { var e = (S.grade.eventos || []).filter(function (x) { return x.id === el.dataset.id; })[0]; GP.close(); GP.quickForm({ sp: SPG[e.esporte] || 'futebol', ta: (e.casa || {}).nome, tb: (e.fora || {}).nome, comp: e.liga, fase: e.torneio }); }
  });

  /* ---------- planner ---------- */
  function wkStart() { return GP.addDays(GP.weekStart(GP.today()), 7 * UI.pl.off); }
  GP.views.planner = function () {
    var ws = wkStart(), m = S.meta, w = m.planner[ws] || { days: {} }, td = GP.today(), bets = GP.bets(), wr = GP.weekResult(ws);
    var days = []; for (var i = 0; i < 7; i++) days.push(GP.addDays(ws, i));
    var plannedN = 0, follow = 0, inPlanP = 0, outPlanP = 0;
    days.forEach(function (d) { var dp = w.days[d]; if (dp && dp.seguiu) { plannedN++; if (dp.seguiu === 'sim') follow++; } var r = GP.dayResult(d).v; if (dp && dp.seguiu === 'sim') inPlanP += r; else if (dp && dp.seguiu) outPlanP += r; });
    var h = '<div class="hd"><div><h1>' + t('planner') + '</h1><div class="sub">' + t('semana') + ' de ' + esc(GP.fday(ws, { day: '2-digit', month: '2-digit' })) + ' a ' + esc(GP.fday(GP.addDays(ws, 6), { day: '2-digit', month: '2-digit' })) + '</div></div><div class="acts"><button class="ib" type="button" data-act="plWk" data-v="-1" aria-label="semana anterior">' + ic('chevL') + '</button><button class="ib" type="button" data-act="plWk" data-v="1" aria-label="próxima semana">' + ic('chev') + '</button></div></div>';
    if (UI.pl.off) h += '<button class="btn tx sm2" type="button" data-act="plWk" data-v="0" style="margin:-8px 0 8px">voltar pra esta semana</button>';
    h += '<div class="grid">';
    h += '<div class="card"><div class="lbl">' + t('stopSemana') + ' (−' + m.stopSem + '%)</div><div class="mid tn ' + GP.cls(wr.v) + '">' + GP.pct(wr.pct, true) + '</div><div class="bar br"><i style="width:' + Math.min(100, Math.max(0, -wr.pct / m.stopSem * 100)) + '%"></i></div></div>';
    h += '<div class="card"><div class="lbl">' + t('seguiu') + '</div><div class="mid tn">' + follow + '/' + (plannedN || 0) + ' dias</div><div class="sm tn">no plano ' + GP.money(inPlanP, true) + ' · fora ' + GP.money(outPlanP, true) + '</div></div></div>';
    h += '<h2>dias</h2><div class="card">' + days.map(function (d) {
      var dp = w.days[d] || null, n = bets.filter(function (b) { return GP.dk(b.at) === d; }).length, r = GP.dayResult(d), lim = dp ? dp.lim : 0, isT = d === td;
      var mt = dp ? '<span class="tag ' + (dp.modo === 'folga' ? '' : dp.modo === 'leve' ? 'warn' : 'pend') + '">' + t(dp.modo || 'operar') + '</span>' : '<span class="tag">sem plano</span>';
      return '<div class="row clk" data-act="plDay" data-d="' + d + '"' + (isT ? ' style="background:var(--accs);margin:0 -16px;padding:12px 18px"' : '') + '><span class="t"><b>' + esc(GP.fday(d)) + (isT ? ' · hoje' : '') + '</b><small>' + (dp && dp.esp && dp.esp.length ? dp.esp.map(function (s) { return GP.SPN[s]; }).join(', ') : 'foco livre') + (dp && dp.nota ? ' · ' + esc(dp.nota) : '') + '</small>' + (lim ? '<div class="bar" style="max-width:220px"><i style="width:' + Math.min(100, n / lim * 100) + '%;' + (n > lim ? 'background:var(--neg)' : '') + '"></i></div>' : '') + '</span><span class="r">' + mt + '<div class="sm tn" style="margin-top:4px">' + n + (lim ? '/' + lim : '') + ' · <span class="' + GP.cls(r.v) + '">' + GP.money(r.v, true) + '</span></div>' + (dp && dp.seguiu ? '<div class="sm">' + (dp.seguiu === 'sim' ? '✓ seguiu' : dp.seguiu === 'parcial' ? '≈ em parte' : '✗ não seguiu') + '</div>' : '') + '</span></div>';
    }).join('') + '</div>';
    h += '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button class="btn s2 sm2" type="button" data-act="plCopy">copiar semana anterior</button><button class="btn s2 sm2" type="button" data-act="plFill">planejar a semana toda</button></div>';
    h += '<h2>' + t('lembretes') + '</h2><div class="card">' + m.reminders.map(function (r) { return '<label class="sw"><span style="font-weight:500">' + esc(r.txt) + '</span><input type="checkbox" data-rem="' + esc(r.id) + '"' + (r.on ? ' checked' : '') + '></label>'; }).join('') + '<form id="remF" style="display:flex;gap:8px;margin-top:10px"><input class="inp" name="txt" placeholder="novo lembrete"><button class="btn sm2" type="submit" style="height:46px">' + ic('plus') + '</button></form>' +
      '<p class="sm" style="margin:10px 0 0">Os lembretes aparecem aqui e quando você registra uma aposta fora do plano. Notificação no celular não funciona dentro do Claude (o navegador não deixa).</p></div>';
    var on = m.reminders.filter(function (r) { return r.on; }); if (on.length && !UI.pl.off) h = h.replace('<h2>dias</h2>', '<div class="banner" style="margin-top:14px">' + ic('bell') + '<span class="sp">' + esc(on[new Date().getDate() % on.length].txt) + '</span></div><h2>dias</h2>');
    return h;
  };
  GP.after.planner = function () {
    GP.$$('[data-rem]').forEach(function (c) { c.onchange = function () { S.meta.reminders.forEach(function (r) { if (r.id === c.dataset.rem) r.on = c.checked ? 1 : 0; }); GP.saveMeta(); }; });
    var f = GP.$('#remF'); if (f) f.onsubmit = function (e) { e.preventDefault(); var v = this.txt.value.trim(); if (!v) return; S.meta.reminders.push({ id: GP.uid('r'), txt: v, on: 1 }); GP.saveMeta(); GP.render(); };
  };
  function setDay(d, dp) { var ws = GP.weekStart(d), P = S.meta.planner; P[ws] = P[ws] || { days: {} }; P[ws].days = P[ws].days || {}; if (dp) P[ws].days[d] = dp; else delete P[ws].days[d]; GP.saveMeta(); }
  Object.assign(GP.acts, {
    plWk: function (el) { var v = +el.dataset.v; UI.pl.off = v === 0 ? 0 : UI.pl.off + v; GP.render(); },
    plDay: function (el) {
      var d = el.dataset.d, cur = GP.dayPlan(d), dp = cur.vazio ? { modo: 'operar', esp: S.meta.esportes.slice(0, 2), lim: S.meta.limPad, nota: '', seguiu: null } : JSON.parse(JSON.stringify(cur));
      function draw() {
        GP.sheet(GP.shHead(GP.fday(d, { weekday: 'long', day: 'numeric', month: 'long' })) + '<div class="lbl">' + t('modo') + '</div><div class="seg" style="margin:6px 0 14px">' + ['operar', 'leve', 'folga'].map(function (x) { return '<button type="button" data-act="pdM" data-v="' + x + '" aria-pressed="' + (dp.modo === x) + '">' + t(x) + '</button>'; }).join('') + '</div>' +
          '<div class="lbl">' + t('foco') + '</div><div class="chips" style="margin:6px 0 14px;flex-wrap:wrap">' + GP.SPORTS.map(function (s) { return '<button type="button" class="chip" data-act="pdE" data-v="' + s[0] + '" aria-pressed="' + (dp.esp.indexOf(s[0]) >= 0) + '">' + s[1] + '</button>'; }).join('') + '</div>' +
          '<div class="lbl">' + t('limite') + '</div><div style="display:flex;align-items:center;gap:12px;margin:6px 0 14px"><button class="ib" type="button" data-act="pdL" data-v="-1">−</button><b class="mid tn" style="margin:0;min-width:30px;text-align:center">' + dp.lim + '</b><button class="ib" type="button" data-act="pdL" data-v="1">+</button></div>' +
          '<label class="fd">' + t('nota') + '<input class="inp" id="pdN" value="' + esc(dp.nota || '') + '" placeholder="ex.: só NBA à noite"></label>' +
          '<div class="lbl" style="margin-top:14px">' + t('seguiu') + '</div><div class="seg" style="margin:6px 0 16px">' + [['sim', t('sim')], ['parcial', t('emParte')], ['nao', t('nao')]].map(function (x) { return '<button type="button" data-act="pdS" data-v="' + x[0] + '" aria-pressed="' + (dp.seguiu === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1.4fr;gap:8px"><button class="btn s2" type="button" data-act="pdClr">tirar plano</button><button class="btn br" type="button" data-act="pdSave">' + t('salvar') + '</button></div>');
      }
      GP._pd = { d: d, dp: dp, draw: draw }; draw();
    },
    pdM: function (el) { var p = GP._pd; p.dp.nota = GP.$('#pdN').value; p.dp.modo = el.dataset.v; if (p.dp.modo === 'folga') p.dp.lim = 0; else if (!p.dp.lim) p.dp.lim = p.dp.modo === 'leve' ? 2 : S.meta.limPad; p.draw(); },
    pdE: function (el) { var p = GP._pd, i = p.dp.esp.indexOf(el.dataset.v); p.dp.nota = GP.$('#pdN').value; if (i >= 0) p.dp.esp.splice(i, 1); else p.dp.esp.push(el.dataset.v); p.draw(); },
    pdL: function (el) { var p = GP._pd; p.dp.nota = GP.$('#pdN').value; p.dp.lim = Math.max(0, p.dp.lim + +el.dataset.v); p.draw(); },
    pdS: function (el) { var p = GP._pd; p.dp.nota = GP.$('#pdN').value; p.dp.seguiu = p.dp.seguiu === el.dataset.v ? null : el.dataset.v; p.draw(); },
    pdSave: function () { var p = GP._pd; p.dp.nota = GP.$('#pdN').value.trim(); setDay(p.d, p.dp); GP.close(); GP.render(); GP.toast('Plano salvo.'); },
    pdClr: function () { setDay(GP._pd.d, null); GP.close(); GP.render(); },
    plCopy: function () { var ws = wkStart(), prev = S.meta.planner[GP.addDays(ws, -7)]; if (!prev || !prev.days) { GP.toast('A semana anterior não tem plano.'); return; } for (var i = 0; i < 7; i++) { var src = prev.days[GP.addDays(ws, i - 7)]; if (src) { var c = JSON.parse(JSON.stringify(src)); c.seguiu = null; setDay(GP.addDays(ws, i), c); } } GP.render(); GP.toast('Semana copiada. Ajuste na véspera.'); },
    plFill: function () { var ws = wkStart(); for (var i = 0; i < 7; i++) { var d = GP.addDays(ws, i); if (GP.dayPlan(d).vazio) setDay(d, { modo: i === 6 ? 'folga' : 'operar', esp: S.meta.esportes.slice(0, 3), lim: i === 6 ? 0 : S.meta.limPad, nota: '', seguiu: null }); } GP.render(); GP.toast('Semana planejada com o padrão. Toque num dia pra ajustar.'); }
  });

  /* ---------- caixa ---------- */
  var CXN = {}; GP.CASHT.forEach(function (c) { CXN[c[0]] = c[1]; });
  GP.views.caixa = function () {
    var m = S.meta, bets = GP.bets(), f = UI.cx, list = (m.cash || []).filter(function (c) { return (!f.h || c.h === f.h) && (!f.t || c.t === f.t); }).sort(function (a, b) { return (b.at || '').localeCompare(a.at || ''); });
    var h = '<div class="hd"><div><h1>' + t('caixa') + '</h1><div class="sub">depósitos, saques, bônus e freebets</div></div><div class="acts"><button class="btn br sm2" type="button" data-act="cxNew" style="height:42px">' + ic('plus') + t('movimento').replace('+ ', '') + '</button></div></div>';
    h += '<div class="grid"><div class="card bk"><div class="lbl">' + t('banca') + '</div><div class="big tn">' + GP.money(GP.bank()) + '</div><div class="sm">capital líquido ' + GP.money(C.capital(m.cash)) + ' · ROI ' + GP.pct(GP.roi(), true) + '</div></div>' +
      GP.houses(true).map(function (x) { return '<div class="card clk" data-act="cxH" data-h="' + esc(x.id) + '"' + (f.h === x.id ? ' style="box-shadow:inset 0 0 0 2px var(--acc)"' : '') + '><div class="lbl"><span class="hdot" style="display:inline-block;background:' + esc(x.color) + ';margin-right:6px"></span>' + esc(x.label) + (x.arch ? ' (arquivada)' : '') + '</div><div class="mid tn">' + GP.money(GP.bank(x.id)) + '</div><div class="sm tn">' + t('livre') + ' ' + GP.money(C.available(bets, m.cash, x.id)) + '</div></div>'; }).join('') + '</div>';
    h += '<div class="chips" style="margin:16px 0 10px"><button type="button" class="chip" data-act="cxT" data-v="" aria-pressed="' + (!f.t) + '">' + t('tudo') + '</button>' + GP.CASHT.map(function (c) { return '<button type="button" class="chip" data-act="cxT" data-v="' + c[0] + '" aria-pressed="' + (f.t === c[0]) + '">' + t(c[1]) + '</button>'; }).join('') + (f.h ? '<button type="button" class="chip" data-act="cxH" data-h="">' + ic('x', 'width:14px;height:14px') + esc(GP.house(f.h).label) + '</button>' : '') + '</div>';
    h += '<div class="card">' + (list.length ? list.map(function (c) { var neg = c.t === 'saq', fb = c.t === 'fbr'; return '<div class="row clk" data-act="cxEdit" data-id="' + esc(c.id) + '"><span class="hdot" style="background:' + esc(GP.house(c.h).color) + '"></span><span class="t"><b>' + esc(t(CXN[c.t] || c.t)) + ' · ' + esc(GP.house(c.h).label) + '</b><small>' + esc(GP.fdt(c.at)) + (c.cv ? ' · ' + esc(c.cv) + ' ' + esc(c.cm || '') : '') + (c.note ? ' · ' + esc(c.note) : '') + '</small></span><span class="r"><b class="tn ' + (neg ? 'neg' : fb ? '' : 'pos') + '">' + (neg ? '−' : fb ? '' : '+') + GP.money(Math.abs(c.v)) + '</b>' + (fb ? '<span class="sm">fora da banca</span>' : c.t === 'bon' ? '<span class="sm">não é depósito</span>' : '') + '</span></div>'; }).join('') : '<div class="empty">' + ic('wallet') + '<b>Nenhum movimento</b>Lance o saldo inicial e os depósitos de cada casa.<div style="margin-top:12px"><button class="btn br sm2" type="button" data-act="cxNew">' + ic('plus') + t('movimento').replace('+ ', '') + '</button></div></div>') + '</div>';
    h += '<p class="sm" style="margin-top:12px">Bônus entra na banca mas não conta como capital investido. Freebet recebida fica anotada e só o lucro dela entra quando você usar.</p>';
    return h;
  };
  function cxForm(c, isNew) {
    c = Object.assign({ t: 'dep', h: (UI.cx.h || (GP.houses()[0] || {}).id), v: '', at: new Date().toISOString() }, c || {});
    GP.sheet(GP.shHead(isNew ? 'novo movimento' : 'editar movimento') + '<form id="cxF" class="fl"><div class="f chips" style="flex-wrap:wrap">' + GP.CASHT.map(function (x) { return '<button type="button" class="chip" data-act="cxTp" data-v="' + x[0] + '" aria-pressed="' + (c.t === x[0]) + '">' + t(x[1]) + '</button>'; }).join('') + '</div>' +
      '<label class="fd">' + t('casa') + '<select class="inp" name="h">' + GP.houses(true).map(function (h) { return opt(h.id, h.label, h.id === c.h); }).join('') + '</select></label><label class="fd">' + t('valor') + ' (' + esc(S.meta.cur) + ')<input class="inp tn" name="v" inputmode="decimal" value="' + (c.v ? GP.n2(Math.abs(c.v)) : '') + '" required></label>' +
      '<label class="fd">' + t('cripto') + '<input class="inp tn" name="cv" inputmode="decimal" value="' + esc(c.cv || '') + '" placeholder="opcional"></label><label class="fd">' + t('moedaCripto') + '<select class="inp" name="cm">' + opt('', '—', !c.cm) + GP.CRYPTO.map(function (x) { return opt(x, x, c.cm === x); }).join('') + '</select></label>' +
      '<label class="fd f">data e hora<input class="inp" type="datetime-local" name="at" value="' + GP.toLocalInput(c.at) + '"></label><label class="fd f">' + t('nota') + '<input class="inp" name="note" value="' + esc(c.note || '') + '"></label>' +
      '<p class="f sm" style="margin:0">No ajuste, use valor negativo pra tirar (ex.: −10).</p>' +
      '<div class="f" style="display:grid;grid-template-columns:' + (isNew ? '1fr 1fr' : '1fr 1fr 1fr') + ';gap:8px">' + (isNew ? '' : '<button class="btn dg" type="button" data-act="cxDel" data-id="' + esc(c.id) + '">' + t('apagar') + '</button>') + '<button class="btn s2" type="button" data-act="close">' + t('cancelar') + '</button><button class="btn br" type="submit">' + t('salvar') + '</button></div></form>');
    var f = GP.$('#cxF'); f._t = c.t;
    f.onsubmit = function (e) {
      e.preventDefault(); var v = GP.parseNum(f.v.value); if (isNaN(v) || (f._t !== 'aj' && v <= 0)) { GP.toast('Informe o valor.'); return; }
      var x = { id: c.id || GP.uid('c'), t: f._t, h: f.h.value, v: f._t === 'aj' ? v : Math.abs(v), at: GP.fromLocalInput(f.at.value), cv: f.cv.value ? GP.parseNum(f.cv.value) : null, cm: f.cm.value || null, note: f.note.value.trim() };
      if (isNew) S.meta.cash.push(x); else S.meta.cash = S.meta.cash.map(function (y) { return y.id === x.id ? x : y; });
      GP.saveMeta(); GP.close(); GP.render(); GP.toast('Movimento salvo.');
    };
  }
  Object.assign(GP.acts, {
    cxNew: function () { if (!GP.houses().length) { GP.toast('Cadastre uma casa primeiro.'); GP.acts.cfgHouses(); return; } cxForm({}, true); },
    cxEdit: function (el) { cxForm(JSON.parse(JSON.stringify(S.meta.cash.filter(function (c) { return c.id === el.dataset.id; })[0])), false); },
    cxTp: function (el) { GP.$('#cxF')._t = el.dataset.v; GP.$$('[data-act=cxTp]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === el)); }); },
    cxDel: function (el) { if (!el.dataset.ok) { el.dataset.ok = 1; el.textContent = 'confirmar'; return; } S.meta.cash = S.meta.cash.filter(function (c) { return c.id !== el.dataset.id; }); GP.saveMeta(); GP.close(); GP.render(); },
    cxH: function (el) { UI.cx.h = UI.cx.h === el.dataset.h ? '' : el.dataset.h; GP.render(); },
    cxT: function (el) { UI.cx.t = el.dataset.v; GP.render(); }
  });

  /* ---------- config ---------- */
  function row(act, title, sub, extra) { return '<button type="button" class="row" style="width:100%;text-align:left" data-act="' + act + '"><span class="t"><b>' + esc(title) + '</b><small>' + esc(sub || '') + '</small></span>' + (extra || '') + ic('chev') + '</button>'; }
  GP.views.config = function () {
    var m = S.meta, al = m.alerts;
    var h = '<div class="hd"><div><h1>' + t('config') + '</h1><div class="sub">' + (S.local ? 'modo local' : 'conta Claude · dados na nuvem') + '</div></div></div>';
    h += '<div class="card">' + row('cfgHouses', t('casas'), GP.houses().map(function (x) { return x.label; }).join(', ') || 'nenhuma') + row('cfgLang', t('idioma') + ' · ' + t('moeda') + ' · ' + t('fuso'), (GP.I18 || '') + m.lang + ' · ' + m.cur + ' · ' + m.tz.replace('America/', '').replace('_', ' ')) + row('cfgStake', t('stakePad') + ' e stops', m.stakePad + '% · stop ' + m.stopDia + '% dia / ' + m.stopSem + '% semana · limite ' + m.limPad + '/dia') + row('cfgGoals', t('metas'), (m.goals.sem.on ? 'semana ' + (m.goals.sem.tipo === 'rs' ? GP.money(m.goals.sem.v) : m.goals.sem.v + '%') : 'semana off') + ' · ' + (m.goals.mes.on ? 'mês ' + (m.goals.mes.tipo === 'rs' ? GP.money(m.goals.mes.v) : m.goals.mes.v + '%') : 'mês off'), GP.tem('metas') ? '' : GP.lockTag()) + row('cfgAlerts', t('alertas'), [al.reds.on ? al.reds.n + ' reds' : '', al.stake.on ? 'stake > ' + al.stake.n + '%' : '', al.exp.on ? 'exposição > ' + al.exp.n + '%' : '', al.lim.on ? 'limite/stop' : ''].filter(Boolean).join(' · ') || 'desligados', GP.tem('alertas') ? '' : GP.lockTag()) + '</div>';
    h += '<h2>' + t('tema') + '</h2><div class="seg">' + [['auto', t('auto')], ['light', t('claro')], ['dark', t('escuro')]].map(function (x) { return '<button type="button" data-act="cfgTheme" data-v="' + x[0] + '" aria-pressed="' + (m.theme === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>';
    h += '<h2>mais</h2><div class="card">' + row('cfgSports', 'esportes que acompanho', m.esportes.map(function (s) { return GP.SPN[s]; }).join(', ')) + row('cfgAgent', t('agente') + ' e rascunhos', 'pedir pro Claude lançar apostas como rascunho', GP.tem('agente') ? '' : GP.lockTag()) + row('cfgNotif', t('notificacoes'), 'lembrete às ' + m.notifHora) + row('pdf', t('relatorio'), 'período e filtros da aba análise', GP.tem('pdf') ? '' : GP.lockTag()) + row('cfgData', 'dados', 'copiar backup, apagar tudo') + row('cfgOnb', 'refazer o início guiado', 'idioma, casas, saldos e stops') + '</div>';
    h += '<h2>' + t('plano') + '</h2><div class="card">' + row('goPlanos', 'plano ' + (GP.isPro() ? 'pro' : 'grátis'), GP.isPro() ? 'todos os recursos liberados' : 'veja o que o pro libera') + '</div>';
    h += '<h2>' + t('termos') + '</h2><div class="card"><p style="margin:0 0 8px">O gamb· pro é uma ferramenta de registro e análise. Não faz apostas, não movimenta dinheiro e não garante resultado. Uso só para maiores de 18 anos.</p><p class="sm" style="margin:0">Se apostar deixar de ser diversão, procure ajuda: CVV 188 (ligação gratuita, 24h) ou jogadoresanonimos.com.br. Seus dados ficam na sua conta e você pode copiar ou apagar tudo na opção "dados".</p></div>';
    return h;
  };
  Object.assign(GP.acts, {
    goPlanos: function () { GP.go('planos'); },
    cfgTheme: function (el) { S.meta.theme = el.dataset.v; GP.applyTheme(); GP.saveMeta(); GP.render(); },
    cfgHouses: function () {
      var lim = GP.tem('casasIlim') ? 99 : 2;
      GP.sheet(GP.shHead(t('casas')) + GP.houses(true).map(function (x) { return '<div class="row"><span class="hdot" style="background:' + esc(x.color) + '"></span><span class="t"><b>' + esc(x.label) + (x.arch ? ' · arquivada' : '') + '</b><small>sigla ' + esc(x.sigla) + '</small></span><button class="btn s2 sm2" type="button" data-act="hEdit" data-id="' + esc(x.id) + '">' + t('editar') + '</button></div>'; }).join('') + (GP.houses().length < lim ? '<button class="btn br w" type="button" data-act="hEdit" style="margin-top:12px">' + ic('plus') + 'adicionar casa</button>' : '<p class="sm">O plano grátis tem até 2 casas. ' + GP.lockTag() + '</p>'));
    },
    hEdit: function (el) {
      var id = el.dataset.id, x = id ? JSON.parse(JSON.stringify(GP.house(id))) : { id: '', label: '', sigla: '', color: GP.COLORS[GP.houses(true).length % GP.COLORS.length], arch: 0 };
      var sug = ['Stake', 'Thunderpick', 'Roobet', 'Betano', 'Superbet', 'bet365', 'Pinnacle', 'Betfair', 'KTO', 'Estrela Bet', 'Novibet', 'Sportingbet'];
      GP.sheet(GP.shHead(id ? 'editar casa' : 'nova casa') + '<form id="hF" class="fl"><label class="fd f">nome<input class="inp" name="label" list="dlH" value="' + esc(x.label) + '" required></label><datalist id="dlH">' + sug.map(function (s) { return '<option value="' + s + '">'; }).join('') + '</datalist>' +
        '<label class="fd">sigla (3 letras, vai no código)<input class="inp" name="sigla" maxlength="3" value="' + esc(x.sigla) + '" style="text-transform:uppercase"></label><label class="fd">cor<input class="inp" type="color" name="color" value="' + esc(x.color) + '" style="padding:4px"></label>' +
        (id ? '<label class="sw f">arquivar (some dos formulários, o histórico fica)<input type="checkbox" name="arch"' + (x.arch ? ' checked' : '') + '></label>' : '') +
        '<div class="f" style="display:grid;grid-template-columns:1fr 1.4fr;gap:8px"><button class="btn s2" type="button" data-act="cfgHouses">' + t('voltar') + '</button><button class="btn br" type="submit">' + t('salvar') + '</button></div></form>');
      var f = GP.$('#hF'); f.label.addEventListener('input', function () { if (!id) f.sigla.value = GP.sigla(f.label.value); });
      f.onsubmit = function (e) {
        e.preventDefault(); var lbl = f.label.value.trim(); if (!lbl) return;
        var nx = { id: id || lbl.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '') || GP.uid('h'), label: lbl, sigla: (f.sigla.value || GP.sigla(lbl)).toUpperCase().slice(0, 3), color: f.color.value, arch: f.arch && f.arch.checked ? 1 : 0 };
        if (!id && S.meta.houseList.some(function (h) { return h.id === nx.id; })) nx.id = nx.id + Date.now().toString(36).slice(-3);
        if (id) S.meta.houseList = S.meta.houseList.map(function (h) { return h.id === id ? nx : h; }); else S.meta.houseList.push(nx);
        GP.saveMeta(); GP.toast('Casa salva.'); GP.acts.cfgHouses(); GP.render();
      };
    },
    cfgLang: function () {
      var m = S.meta;
      GP.sheet(GP.shHead(t('idioma') + ', ' + t('moeda') + ' e ' + t('fuso')) + '<form id="lF" class="fl"><label class="fd f">' + t('idioma') + '<select class="inp" name="lang">' + GPI.LANGS.map(function (l) { return opt(l[0], l[1], m.lang === l[0]); }).join('') + '</select></label><label class="fd">' + t('moeda') + '<select class="inp" name="cur">' + GP.CURS.map(function (c) { return opt(c, c, m.cur === c); }).join('') + '</select></label><label class="fd">' + t('fuso') + '<select class="inp" name="tz">' + GP.TZS.map(function (z) { return opt(z, z.replace('_', ' '), m.tz === z); }).join('') + '</select></label><p class="f sm" style="margin:0">A moeda troca o símbolo e o formato. O app não converte valores: lance tudo na moeda escolhida e anote a cripto.</p><button class="btn br f" type="submit">' + t('salvar') + '</button></form>');
      GP.$('#lF').onsubmit = function (e) { e.preventDefault(); m.lang = this.lang.value; m.cur = this.cur.value; m.tz = this.tz.value; GPI.lang = m.lang; document.documentElement.lang = m.lang; GP.saveMeta(); GP.close(); GP.renderNav(); GP.render(); };
    },
    cfgStake: function () {
      var m = S.meta;
      GP.sheet(GP.shHead('stake e stops') + '<form id="sF" class="fl"><label class="fd">' + t('stakePad') + '<input class="inp tn" name="a" inputmode="decimal" value="' + GP.n2(m.stakePad, 1) + '"></label><label class="fd">limite de entradas por dia<input class="inp tn" name="l" inputmode="numeric" value="' + m.limPad + '"></label><label class="fd">' + t('stopDia') + ' (% da banca)<input class="inp tn" name="d" inputmode="decimal" value="' + GP.n2(m.stopDia, 1) + '"></label><label class="fd">' + t('stopSemana') + ' (% da banca)<input class="inp tn" name="w" inputmode="decimal" value="' + GP.n2(m.stopSem, 1) + '"></label><p class="f sm" style="margin:0">São lembretes: o app avisa, nunca bloqueia.</p><button class="btn br f" type="submit">' + t('salvar') + '</button></form>');
      GP.$('#sF').onsubmit = function (e) { e.preventDefault(); m.stakePad = GP.parseNum(this.a.value) || 2; m.limPad = parseInt(this.l.value, 10) || 4; m.stopDia = GP.parseNum(this.d.value) || 5; m.stopSem = GP.parseNum(this.w.value) || 10; GP.saveMeta(); GP.close(); GP.render(); };
    },
    cfgGoals: function () {
      if (!GP.tem('metas')) { GP.paywall('metas'); return; }
      var g = S.meta.goals;
      function blk(k, lbl) { return '<div class="f" style="border:1.5px solid var(--ln);border-radius:14px;padding:12px"><label class="sw" style="border:0;padding-top:0">' + lbl + '<input type="checkbox" name="' + k + 'On"' + (g[k].on ? ' checked' : '') + '></label><div class="fl"><label class="fd">tipo<select class="inp" name="' + k + 'T">' + opt('pct', '% de crescimento da banca', g[k].tipo === 'pct') + opt('rs', 'lucro em ' + S.meta.cur, g[k].tipo === 'rs') + '</select></label><label class="fd">valor<input class="inp tn" name="' + k + 'V" inputmode="decimal" value="' + GP.n2(g[k].v, g[k].tipo === 'rs' ? 2 : 1) + '"></label></div></div>'; }
      GP.sheet(GP.shHead(t('metas')) + '<form id="gF" class="fl">' + blk('sem', 'meta semanal') + blk('mes', 'meta mensal') + '<p class="f sm" style="margin:0">Meta é norte, não obrigação. Bater a meta cedo é um bom motivo pra parar.</p><button class="btn br f" type="submit">' + t('salvar') + '</button></form>');
      GP.$('#gF').onsubmit = function (e) { e.preventDefault(); var f = this; ['sem', 'mes'].forEach(function (k) { g[k] = { on: f[k + 'On'].checked ? 1 : 0, tipo: f[k + 'T'].value, v: GP.parseNum(f[k + 'V'].value) || 0 }; }); GP.saveMeta(); GP.close(); GP.render(); };
    },
    cfgAlerts: function () {
      if (!GP.tem('alertas')) { GP.paywall('alertas'); return; }
      var a = S.meta.alerts;
      GP.sheet(GP.shHead(t('alertas')) + '<form id="aF">' + [['reds', t('a_reds'), 'quantos seguidos'], ['stake', t('a_stake'), '% da banca'], ['exp', t('a_exp'), '% da banca em jogo'], ['lim', t('a_lim'), '']].map(function (x) { return '<label class="sw">' + esc(x[1]) + '<input type="checkbox" name="' + x[0] + 'On"' + (a[x[0]].on ? ' checked' : '') + '></label>' + (x[2] ? '<label class="fd" style="margin-bottom:8px">' + esc(x[2]) + '<input class="inp tn" name="' + x[0] + 'N" inputmode="decimal" value="' + a[x[0]].n + '"></label>' : ''); }).join('') + '<p class="sm">Alertas aparecem no sino do início e ao registrar. Nada é bloqueado.</p><button class="btn br w" type="submit">' + t('salvar') + '</button></form>');
      GP.$('#aF').onsubmit = function (e) { e.preventDefault(); var f = this; ['reds', 'stake', 'exp', 'lim'].forEach(function (k) { a[k].on = f[k + 'On'].checked ? 1 : 0; if (f[k + 'N']) a[k].n = GP.parseNum(f[k + 'N'].value) || a[k].n; }); GP.saveMeta(); GP.close(); GP.render(); };
    },
    cfgSports: function () {
      var es = S.meta.esportes;
      GP.sheet(GP.shHead('esportes que acompanho') + '<div class="chips" style="flex-wrap:wrap">' + GP.SPORTS.map(function (s) { return '<button type="button" class="chip" data-act="spT" data-v="' + s[0] + '" aria-pressed="' + (es.indexOf(s[0]) >= 0) + '">' + s[1] + '</button>'; }).join('') + '</div><p class="sm">O primeiro marcado vira o esporte padrão do registro rápido.</p>');
    },
    spT: function (el) { var es = S.meta.esportes, i = es.indexOf(el.dataset.v); if (i >= 0) { if (es.length > 1) es.splice(i, 1); } else es.push(el.dataset.v); GP.saveMeta(); el.setAttribute('aria-pressed', String(es.indexOf(el.dataset.v) >= 0)); GP.render(); },
    cfgAgent: function () {
      if (!GP.tem('agente')) { GP.paywall('agente'); return; }
      var txt = 'Lança como rascunho no meu gamb· pro (slug 3e0f3676-ccd1-45d5-8686-89d95aa05a91, doc ge/<meu id>/x/drafts, campo items): [cole aqui a aposta ou o print]. Não salve direto nas apostas: é rascunho pra eu conferir.';
      GP.sheet(GP.shHead(t('agente')) + '<p style="margin-top:0">O Claude (no chat ou no Claude in Chrome lendo o histórico da casa) pode colocar apostas na fila de <b>rascunhos</b>. Elas aparecem em apostas e só viram aposta quando você confere e salva.</p><p class="sm">Frase pra pedir ao Claude:</p><div class="card" style="box-shadow:none;background:var(--s2);font-size:13px">' + esc(txt) + '</div><button class="btn s2 w" type="button" data-act="copyTxt" data-t="' + esc(txt) + '" style="margin-top:10px">' + ic('copy') + 'copiar</button><p class="sm">Fila agora: ' + S.drafts.length + ' rascunho(s).</p>');
    },
    copyTxt: function (el) { try { navigator.clipboard.writeText(el.dataset.t).then(function () { GP.toast('Copiado.'); }, function () { GP.toast('Não deu pra copiar. Segure no texto e copie.'); }); } catch (e) { GP.toast('Não deu pra copiar.'); } },
    cfgNotif: function () {
      GP.sheet(GP.shHead(t('notificacoes')) + '<p style="margin-top:0">Notificação no celular precisa de um app instalado com servidor próprio. Dentro do Claude o navegador não permite, então os lembretes aparecem no planner e quando você registra uma aposta.</p><label class="fd">horário do lembrete da noite (aparece no planner)<input class="inp" type="time" id="nH" value="' + esc(S.meta.notifHora) + '"></label><button class="btn br w" type="button" data-act="nSave" style="margin-top:12px">' + t('salvar') + '</button>');
    },
    nSave: function () { S.meta.notifHora = GP.$('#nH').value || '21:00'; GP.saveMeta(); GP.close(); GP.render(); },
    cfgData: function () {
      GP.sheet(GP.shHead('dados') + '<p style="margin-top:0">' + GP.bets().length + ' apostas, ' + S.meta.cash.length + ' movimentos de caixa.</p><button class="btn s2 w" type="button" data-act="bkCopy">' + ic('copy') + 'copiar backup (JSON)</button><button class="btn dg w" type="button" data-act="wipe" style="margin-top:10px">' + ic('trash') + 'zerar histórico e caixa (mantém as casas)</button>');
    },
    bkCopy: function () { var j = JSON.stringify({ meta: S.meta, months: S.months }); try { navigator.clipboard.writeText(j).then(function () { GP.toast('Backup copiado. Cole num lugar seguro.'); }, function () { GP.toast('Não deu pra copiar.'); }); } catch (e) { GP.toast('Não deu pra copiar.'); } },
    wipe: function (el) {
      if (!el.dataset.ok) { el.dataset.ok = 1; el.innerHTML = 'toque de novo pra confirmar: apaga tudo e não dá pra desfazer'; return; }
      Object.keys(S.months).forEach(function (k) { S.months[k].entries = []; GP.saveMonth(k); }); S.meta.cash = []; S.meta.planner = {}; GP.saveMeta(); GP.close(); GP.render(); GP.toast('Histórico zerado.');
    },
    cfgOnb: function () { GP.onboarding(0); }
  });

  /* ---------- planos ---------- */
  GP.views.planos = function () {
    var rows = [['Casas', 'até 2', 'ilimitadas'], ['Registro manual e rápido', '✓', '✓'], ['Caixa completo', '✓', '✓'], ['Início com resumo', '✓', '✓'], ['Planner (modo, limite, "segui o plano?")', '✓', '✓'], ['Grade: jogos, forma e campanha', '✓', '✓'], ['Print e voz com IA', '—', '✓'], ['Rascunhos pelo agente (Claude)', '—', '✓'], ['Análise completa: recortes, gráficos, drawdown', '—', '✓'], ['Períodos semestral, anual e personalizado', '—', '✓'], ['Grade com mercados destacados', '—', '✓'], ['Alertas e metas', '—', '✓'], ['Relatório PDF', '—', '✓']];
    var h = '<div class="hd"><div><h1>' + t('planos') + '</h1><div class="sub">você está no plano ' + (GP.isPro() ? 'pro' : 'grátis') + '</div></div></div>';
    h += '<div class="card" style="padding:0;overflow:hidden"><div style="display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,.7fr) minmax(0,.7fr);font-size:14px"><div style="padding:14px;font-weight:700">recurso</div><div style="padding:14px;font-weight:700;text-align:center">' + t('gratis') + '</div><div style="padding:14px;font-weight:700;text-align:center;background:var(--brands);color:var(--brand)">pro</div>' +
      rows.map(function (r) { return '<div style="padding:11px 14px;border-top:1px solid var(--ln)">' + esc(r[0]) + '</div><div style="padding:11px 6px;border-top:1px solid var(--ln);text-align:center;color:var(--mut)">' + esc(r[1]) + '</div><div style="padding:11px 6px;border-top:1px solid var(--ln);text-align:center;font-weight:700;background:var(--brands)">' + esc(r[2]) + '</div>'; }).join('') + '</div></div>';
    h += '<div class="card" style="margin-top:14px"><b>Assinatura</b><p class="sm" style="margin:6px 0 12px">Pagamento ainda não está ativo nesta versão: o preço dos planos está a confirmar. Enquanto isso, o seu acesso é pro. Pra ver como fica o grátis, troque abaixo (dá pra voltar quando quiser).</p><div class="seg"><button type="button" data-act="setPlan" data-v="free" aria-pressed="' + !GP.isPro() + '">ver como grátis</button><button type="button" data-act="setPlan" data-v="pro" aria-pressed="' + GP.isPro() + '">pro</button></div></div>';
    return h;
  };
  GP.acts.setPlan = function (el) { S.meta.plan = el.dataset.v; GP.saveMeta(); GP.render(); GP.toast(el.dataset.v === 'pro' ? 'Plano pro.' : 'Vendo como grátis.'); };

  /* ---------- onboarding ---------- */
  GP.onboarding = function (step) {
    var m = S.meta, steps = 5;
    var head = '<div style="display:flex;gap:4px;margin-bottom:14px">' + [0, 1, 2, 3, 4].map(function (i) { return '<i style="flex:1;height:4px;border-radius:4px;background:' + (i <= step ? 'var(--brand)' : 'var(--ln)') + '"></i>'; }).join('') + '</div>';
    var nav = function (canNext) { return '<div style="display:grid;grid-template-columns:1fr 1.4fr;gap:8px;margin-top:16px"><button class="btn s2" type="button" data-act="onb" data-s="' + (step + 1) + '">pular</button><button class="btn br" type="button" data-act="onbNext" data-s="' + step + '">' + (step === steps - 1 ? 'começar' : 'continuar') + '</button></div>'; };
    var body = '';
    if (step === 0) body = '<span class="logo" style="font-size:30px">gamb<i>·</i></span><span class="pro">pro</span><h3 style="font:700 20px/1.2 Outfit,system-ui,sans-serif;margin:14px 0 6px">vamos deixar do seu jeito</h3><p class="sm" style="margin-top:0">5 passos rápidos. Dá pra mudar tudo depois na config.</p><div class="fl"><label class="fd">' + t('idioma') + '<select class="inp" id="o_lang">' + GPI.LANGS.map(function (l) { return opt(l[0], l[1], m.lang === l[0]); }).join('') + '</select></label><label class="fd">' + t('moeda') + '<select class="inp" id="o_cur">' + GP.CURS.map(function (c) { return opt(c, c, m.cur === c); }).join('') + '</select></label></div>';
    if (step === 1) body = '<h3 style="font:700 20px/1.2 Outfit,system-ui,sans-serif;margin:0 0 6px">suas casas</h3><p class="sm" style="margin-top:0">Toque pra marcar as que você usa.</p><div class="chips" style="flex-wrap:wrap">' + ['Stake', 'Thunderpick', 'Roobet', 'Betano', 'Superbet', 'bet365', 'Pinnacle', 'Betfair'].map(function (n) { var on = m.houseList.some(function (h) { return h.label.toLowerCase() === n.toLowerCase(); }); return '<button type="button" class="chip" data-act="onbH" data-v="' + n + '" aria-pressed="' + on + '">' + n + '</button>'; }).join('') + '</div><p class="sm">Outra casa? Adicione depois em config › casas.</p>';
    if (step === 2) body = '<h3 style="font:700 20px/1.2 Outfit,system-ui,sans-serif;margin:0 0 6px">saldo inicial de cada casa</h3><p class="sm" style="margin-top:0">Vira o "saldo inicial" no caixa. Deixe vazio se já lançou.</p><div class="fl">' + GP.houses().map(function (h) { var has = m.cash.some(function (c) { return c.h === h.id && c.t === 'ini'; }); return '<label class="fd">' + esc(h.label) + (has ? ' (já lançado)' : '') + '<input class="inp tn" data-oini="' + esc(h.id) + '" inputmode="decimal" placeholder="0,00"' + (has ? ' disabled' : '') + '></label>'; }).join('') + '</div>';
    if (step === 3) body = '<h3 style="font:700 20px/1.2 Outfit,system-ui,sans-serif;margin:0 0 6px">disciplina</h3><p class="sm" style="margin-top:0">Lembretes, nunca bloqueio.</p><div class="fl"><label class="fd">stake padrão (% da banca)<input class="inp tn" id="o_st" value="' + GP.n2(m.stakePad, 1) + '"></label><label class="fd">limite de entradas/dia<input class="inp tn" id="o_lim" value="' + m.limPad + '"></label><label class="fd">stop diário (%)<input class="inp tn" id="o_sd" value="' + GP.n2(m.stopDia, 1) + '"></label><label class="fd">stop semanal (%)<input class="inp tn" id="o_sw" value="' + GP.n2(m.stopSem, 1) + '"></label></div>';
    if (step === 4) body = '<h3 style="font:700 20px/1.2 Outfit,system-ui,sans-serif;margin:0 0 6px">esportes que você acompanha</h3><div class="chips" style="flex-wrap:wrap">' + GP.SPORTS.map(function (s) { return '<button type="button" class="chip" data-act="spT" data-v="' + s[0] + '" aria-pressed="' + (m.esportes.indexOf(s[0]) >= 0) + '">' + s[1] + '</button>'; }).join('') + '</div><p class="sm">Pronto. Use o botão rosa "+ aposta" pra registrar.</p>';
    GP.sheet(head + body + nav());
  };
  Object.assign(GP.acts, {
    onb: function (el) { var s = +el.dataset.s; if (s >= 5) { S.meta.onb = 2; GP.saveMeta(); GP.close(); GP.render(); return; } GP.onboarding(s); },
    onbNext: function (el) {
      var s = +el.dataset.s, m = S.meta;
      if (s === 0) { m.lang = GP.$('#o_lang').value; m.cur = GP.$('#o_cur').value; GPI.lang = m.lang; GP.renderNav(); }
      if (s === 2) GP.$$('[data-oini]').forEach(function (i) { var v = GP.parseNum(i.value); if (v > 0) m.cash.push({ id: GP.uid('c'), t: 'ini', h: i.dataset.oini, v: v, at: new Date().toISOString(), note: 'saldo inicial' }); });
      if (s === 3) { m.stakePad = GP.parseNum(GP.$('#o_st').value) || 2; m.limPad = parseInt(GP.$('#o_lim').value, 10) || 4; m.stopDia = GP.parseNum(GP.$('#o_sd').value) || 5; m.stopSem = GP.parseNum(GP.$('#o_sw').value) || 10; }
      GP.saveMeta(); GP.acts.onb({ dataset: { s: s + 1 } }); GP.render();
    },
    onbH: function (el) { var n = el.dataset.v, m = S.meta, ex = m.houseList.filter(function (h) { return h.label.toLowerCase() === n.toLowerCase(); })[0]; if (ex) { ex.arch = ex.arch ? 0 : 1; el.setAttribute('aria-pressed', String(!ex.arch)); } else { m.houseList.push({ id: n.toLowerCase().replace(/[^a-z0-9]/g, ''), label: n, sigla: GP.sigla(n), color: n === 'Stake' ? '#62C4F4' : n === 'Thunderpick' ? '#FF5F1F' : GP.COLORS[m.houseList.length % GP.COLORS.length], arch: 0 }); el.setAttribute('aria-pressed', 'true'); } GP.saveMeta(); }
  });

  /* ---------- print, voz e rascunhos ---------- */
  var SCHEMA = 'Responda só um JSON neste formato: {"casa": string|null, "data_hora": "AAAA-MM-DDTHH:MM" no horário local ou null, "tipo": "sim"|"mult"|"cri"|null, "odd": número decimal da odd total|null, "stake": número|null, "moeda": string|null, "status": "pend"|"green"|"red"|"void"|"hg"|"hr"|"co"|"cop"|"ref"|"canc"|null, "freebet": true|false|null, "ao_vivo": true|false|null, "cashout_valor": número|null, "pernas": [{"esporte": "cs2"|"futebol"|"nba"|"nfl"|"tenis"|null, "competicao": string|null, "time_a": string|null, "time_b": string|null, "mercado": string|null, "selecao": string|null, "linha": string|null, "odd": número|null, "status": string|null}], "duvidosos": [nomes dos campos com pouca certeza, entre: casa,data_hora,odd,stake,status,competicao,time_a,time_b,mercado,selecao,linha]}. Regras: nunca invente; o que não aparecer fica null. Odds americanas viram decimais (negativa: 1+100/|x|; positiva: 1+x/100). "tipo" é "cri" quando várias seleções do mesmo jogo (criar aposta / bet builder) e "mult" quando são jogos diferentes. Mercado em português, curto (ex.: "Total de gols", "Vencedor do mapa", "Pontos do jogador").';
  function ctx() { return 'Casas cadastradas: ' + GP.houses().map(function (h) { return h.label; }).join(', ') + '. Hoje é ' + GP.today() + ', fuso ' + GP.tz() + '.'; }
  function toForm(j, src) {
    j = j || {}; var legs = j.pernas || [], dub = {}, L0 = legs[0] || {};
    (j.duvidosos || []).forEach(function (k) { var map = { casa: 'h', data_hora: 'at', odd: 'odd', stake: 'st', status: 's', competicao: 'comp', time_a: 'ta', time_b: 'tb', mercado: 'mk', selecao: 'sel', linha: 'ln' }; if (map[k]) dub[map[k]] = 1; });
    var hs = GP.houses(), h = hs.filter(function (x) { return j.casa && x.label.toLowerCase().indexOf(String(j.casa).toLowerCase().split(' ')[0]) >= 0; })[0];
    if (!h) { dub.h = 1; h = hs[0] || {}; }
    var tp = j.tipo || (legs.length > 1 ? 'mult' : 'sim');
    var b = { id: GP.uid('b'), h: h.id, sp: L0.esporte || (S.meta.esportes[0] || 'futebol'), tp: tp, odd: +j.odd || (+L0.odd || ''), st: +j.stake || '', live: !!j.ao_vivo, fb: !!j.freebet, s: GPC.ST.indexOf(j.status) >= 0 ? j.status : 'pend', src: src, at: j.data_hora ? GP.fromLocalInput(String(j.data_hora).slice(0, 16)) : new Date().toISOString() };
    if (!j.data_hora) dub.at = 1; if (!b.odd) dub.odd = 1; if (!b.st) dub.st = 1;
    if (b.s === 'co' && j.cashout_valor) b.co = +j.cashout_valor;
    if (tp === 'sim') Object.assign(b, { comp: L0.competicao || '', ta: L0.time_a || '', tb: L0.time_b || '', mk: L0.mercado || '', sel: L0.selecao || '', ln: L0.linha || '' });
    else b.legs = legs.map(function (l) { return { sp: l.esporte || b.sp, comp: l.competicao || '', conf: [l.time_a, l.time_b].filter(Boolean).join(' x '), mk: l.mercado || '', sel: l.selecao || '', ln: l.linha || '', odd: +l.odd || '', s: GPC.ST.indexOf(l.status) >= 0 ? l.status : 'pend' }; });
    if (b.s !== 'pend') b.set = new Date().toISOString();
    return { b: b, dub: dub };
  }
  GP.toForm = toForm;
  Object.assign(GP.acts, {
    print: function () {
      if (!GP.tem('print')) { GP.paywall('print'); return; }
      GP.sheet(GP.shHead(t('print')) + '<p style="margin-top:0">Envie o print do bilhete (simples ou múltipla). A IA preenche o formulário e você confere antes de salvar.</p><label class="btn br w" style="cursor:pointer">' + ic('cam') + 'escolher imagem<input type="file" id="pf" accept="image/*" hidden></label><div id="pst" class="sm" style="margin-top:12px"></div>');
      GP.$('#pf').onchange = function () {
        var f = this.files && this.files[0]; if (!f) return; var st = GP.$('#pst');
        if (!S.sample) { st.textContent = 'A leitura por IA só funciona dentro do Claude, logado. Registre pelo formulário.'; return; }
        st.innerHTML = '<span class="skel" style="display:block;height:10px;margin-bottom:8px"></span>lendo o print…';
        Promise.resolve(S.sample.limits ? S.sample.limits() : { images: true }).then(function (lim) {
          if (lim && lim.images === false) throw { message: 'imagens indisponíveis' };
          return S.sample.json('Você lê prints de bilhetes de casas de apostas esportivas. ' + ctx() + ' ' + SCHEMA, { images: [f], modelTier: 'default' });
        }).then(function (j) { var r = toForm(j, 'print'); GP.fullForm(r.b, true, r.dub); }, function (e) { st.textContent = e && e.code === 'not_granted' ? 'Sem permissão pra usar a IA aqui.' : 'Não consegui ler: ' + (e && e.message || 'erro') + '. Tente outro print ou use o formulário.'; });
      };
    },
    voz: function () {
      if (!GP.tem('voz')) { GP.paywall('voz'); return; }
      GP.sheet(GP.shHead(t('voz')) + '<p style="margin-top:0">Fale do seu jeito: "apostei 20 reais no Vitality vencer o mapa 1 contra a FaZe a 1.85 na Stake". Ou digite.</p><textarea class="inp" id="vt" rows="4" placeholder="o que você falar aparece aqui"></textarea><div style="display:grid;grid-template-columns:1fr 1.4fr;gap:8px;margin-top:10px"><button class="btn s2" type="button" id="vmic">' + ic('mic') + 'falar</button><button class="btn br" type="button" data-act="vozGo">montar aposta</button></div><div id="vst" class="sm" style="margin-top:10px"></div>');
      var btn = GP.$('#vmic'); if (!S.dict) { btn.disabled = true; btn.style.opacity = .5; GP.$('#vst').textContent = 'Ditado indisponível neste navegador: digite o texto e toque em "montar aposta".'; return; }
      var base = '', live = false;
      S.dict.onPartial(function (x) { GP.$('#vt') && (GP.$('#vt').value = (base + ' ' + x.text).trim()); });
      S.dict.onFinal(function (x) { base = (base + ' ' + x.text).trim(); GP.$('#vt') && (GP.$('#vt').value = base); });
      S.dict.onState(function (x) { live = x.state === 'listening'; if (GP.$('#vmic')) GP.$('#vmic').innerHTML = ic('mic') + (live ? 'parar' : 'falar'); });
      btn.onclick = function () { if (live) { S.dict.stop(); return; } base = GP.$('#vt').value.trim(); S.dict.start().catch(function (e) { GP.$('#vst').textContent = e && e.code === 'not_granted' ? 'Microfone não liberado. Digite o texto.' : 'Não deu pra ouvir agora. Digite o texto.'; }); };
    },
    vozGo: function () {
      var txt = (GP.$('#vt').value || '').trim(), st = GP.$('#vst'); if (!txt) { st.textContent = 'Fale ou digite a aposta primeiro.'; return; }
      if (S.dict) try { S.dict.stop(); } catch (e) { }
      if (!S.sample) { st.textContent = 'A montagem por IA só funciona dentro do Claude. Use o formulário.'; return; }
      st.textContent = 'montando…';
      S.sample.json('Você estrutura apostas esportivas ditadas em português. ' + ctx() + ' Texto: """' + txt + '""". ' + SCHEMA, { modelTier: 'default' }).then(function (j) { var r = toForm(j, 'voz'); GP.fullForm(r.b, true, r.dub); }, function (e) { st.textContent = 'Não consegui montar: ' + (e && e.message || 'erro') + '.'; });
    },
    drafts: function () {
      GP.sheet(GP.shHead(t('rascunhos')) + S.drafts.map(function (d) { var p = d.payload || {}, x = p.pernas ? toForm(p, d.src || 'agente').b : p; return '<div class="row"><span class="t"><b>' + esc(x.tit || GPC.title(x) || 'rascunho') + '</b><small>' + esc((d.src || 'agente') + ' · ' + (d.at ? GP.fdt(d.at) : '')) + '</small></span><button class="btn sm2" type="button" data-act="draftOpen" data-id="' + esc(d.id) + '">' + t('conferir') + '</button><button class="ib" type="button" data-act="draftDel" data-id="' + esc(d.id) + '" aria-label="descartar">' + ic('trash') + '</button></div>'; }).join('') || '<div class="empty">Nenhum rascunho.</div>');
    },
    draftOpen: function (el) {
      var d = S.drafts.filter(function (x) { return x.id === el.dataset.id; })[0]; if (!d) return; var p = d.payload || {}, r;
      if (p.pernas) r = toForm(p, d.src || 'agente'); else { r = { b: Object.assign({ id: GP.uid('b'), s: 'pend', tp: 'sim', at: new Date().toISOString() }, p), dub: {} }; (d.duvidosos || []).forEach(function (k) { r.dub[k] = 1; }); }
      r.b.draftId = d.id; GP.fullForm(r.b, true, r.dub);
    },
    draftDel: function (el) { S.drafts = S.drafts.filter(function (x) { return x.id !== el.dataset.id; }); GP.saveDrafts(); GP.acts.drafts(); GP.render(); }
  });

  /* ---------- relatório PDF ---------- */
  function loadPdf() { return new Promise(function (res, rej) { if (window.jspdf) return res(window.jspdf); var s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'; s.onload = function () { res(window.jspdf); }; s.onerror = rej; document.head.appendChild(s); }); }
  GP.acts.pdf = function () {
    if (!GP.tem('pdf')) { GP.paywall('pdf'); return; }
    if (!S.dl) { GP.toast('Download indisponível aqui. Abra o app pelo link do Claude, logado.', 3500); return; }
    GP.toast('Gerando o relatório…');
    loadPdf().then(function (lib) {
      var bets = anBets(), m = C.metrics(bets), r = anRange(), doc = new lib.jsPDF({ unit: 'pt', format: 'a4' }), y = 56, W = 595;
      function tx(s, x, yy, sz, b, col) { doc.setFont('helvetica', b ? 'bold' : 'normal'); doc.setFontSize(sz || 10); doc.setTextColor.apply(doc, col || [19, 20, 27]); doc.text(String(s), x, yy); }
      function plain(s) { return String(s).replace(/[−]/g, '-').normalize('NFC'); }
      tx('gamb· pro', 48, y, 22, true); tx('pro', 158, y - 8, 9, true, [255, 45, 135]);
      tx(plain('relatório · ' + (r ? r[0] + ' a ' + r[1] : 'todo o histórico') + ' · gerado ' + GP.fdt(new Date().toISOString())), 48, y += 20, 10, false, [138, 145, 158]);
      var f = UI.an.f, fl = Object.keys(f).map(function (k) { return k + ': ' + f[k]; }).join(' · '); if (fl) tx(plain('filtros: ' + fl), 48, y += 14, 9, false, [138, 145, 158]);
      y += 24; var kp = [['banca', GP.money(GP.bank())], ['lucro', GP.money(m.profit, true)], ['yield', GP.pct(m.yield, true)], ['ROI', GP.pct(GP.roi(), true)], ['acerto', GP.pct(m.hit)], ['acerto esperado', GP.pct(m.exp)], ['odd média', GP.n2(m.oddAvg)], ['stake média', GP.money(m.stAvg)], ['apostas', String(m.n)], ['maior sequência de reds', String(m.bestStreakL)]];
      kp.forEach(function (k, i) { var col = i % 2, x = 48 + col * 260; if (col === 0 && i) y += 30; tx(k[0], x, y, 9, false, [138, 145, 158]); tx(plain(k[1]), x, y + 14, 13, true); });
      y += 50;
      [['por esporte', 'sp'], ['por mercado', 'mk'], ['por faixa de odd', 'band'], ['por competição', 'comp']].forEach(function (d) {
        var g = C.groupBy(bets.filter(C.settled), dimKey(d[1])).sort(function (a, b) { return b.profit - a.profit; }).slice(0, 8); if (!g.length) return;
        if (y > 700) { doc.addPage(); y = 56; }
        tx(d[0], 48, y, 12, true); y += 16; tx('recorte', 48, y, 8, false, [138, 145, 158]); tx('apostas', 300, y, 8, false, [138, 145, 158]); tx('lucro', 380, y, 8, false, [138, 145, 158]); tx('yield', 470, y, 8, false, [138, 145, 158]); y += 12;
        g.forEach(function (x) { tx(plain(String(x.key).slice(0, 40)), 48, y, 9); tx(String(x.set), 300, y, 9); tx(plain(GP.money(x.profit, true)), 380, y, 9, true, x.profit >= 0 ? [22, 163, 74] : [220, 38, 38]); tx(plain(GP.pct(x.yield, true)), 470, y, 9); y += 13; });
        y += 14;
      });
      if (y > 640) { doc.addPage(); y = 56; }
      tx('apostas do período', 48, y, 12, true); y += 16;
      bets.slice().sort(function (a, b) { return (a.at || '').localeCompare(b.at || ''); }).forEach(function (b) {
        if (y > 790) { doc.addPage(); y = 56; }
        tx(plain(GP.fdt(b.at)), 48, y, 8, false, [138, 145, 158]); tx(plain((b.tit || C.title(b)).slice(0, 62)), 120, y, 8); tx(GP.n2(b.odd), 420, y, 8); tx(plain(t('st_' + b.s)), 455, y, 8); var p = C.profit(b); tx(plain(C.settled(b) ? GP.money(p, true) : GP.money(b.st)), 510, y, 8, true, C.settled(b) ? (p >= 0 ? [22, 163, 74] : [220, 38, 38]) : [19, 20, 27]); y += 12;
      });
      tx('gamb· pro registra e analisa. Não faz apostas e não garante resultado. 18+.', 48, 820, 7, false, [138, 145, 158]);
      var blob = doc.output('blob');
      return S.dl.save({ filename: 'gamb-pro-relatorio-' + GP.today() + '.pdf', data: blob });
    }).then(function () { GP.toast('Relatório pronto.'); }, function (e) { GP.toast(e && e.code === 'declined' ? 'Download cancelado.' : 'Não consegui gerar o PDF agora.', 3500); });
  };

  /* corrige data de criação nas apostas novas */
  var _save = GP.saveBet; GP.saveBet = function (x, isNew) { if (isNew && !x.created) x.created = new Date().toISOString(); return _save(x, isNew); };

})();
