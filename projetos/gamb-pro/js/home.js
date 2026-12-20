/* gamb· pro — início e topo da análise no modelo novo (prévia 2 + casas da prévia 1) */
(function () {
  'use strict';
  var C = GPC, I = GPI, t = I.t, GP = window.GP, S = GP.S, UI = GP.UI, esc = GP.esc, ic = GP.ic;
  UI.chart = UI.chart || 'mes'; UI.hIdx = UI.hIdx || 0;

  var GRADS = [
    'linear-gradient(135deg,#FFB3CF 0%,#C9B6FF 45%,#7DA2FF 100%)',
    'linear-gradient(135deg,#7DA2FF 0%,#5B8CFF 40%,#2F5BFF 100%)',
    'linear-gradient(135deg,#C9B6FF 0%,#FF8FBF 55%,#FF2E88 100%)',
    'linear-gradient(135deg,#8FD3FF 0%,#7DA2FF 50%,#B7A4FF 100%)',
    'linear-gradient(135deg,#0D0F14 0%,#2A2F45 60%,#5B8CFF 140%)'
  ];
  var SPC = { cs2: '#FF8A00', futebol: '#16B364', nba: '#EF3D4F', nfl: '#1F3A93', tenis: '#B9C400' };
  var SPA = { cs2: 'CS', futebol: 'FUT', nba: 'NBA', nfl: 'NFL', tenis: 'TEN' };

  /* número animável: o texto final já vem pronto; o motion conta a partir do zero */
  GP.cu = function (v, f, sign, cls) {
    var txt = f === 'pct' ? GP.pct(v, sign) : f === 'int' ? String(Math.round(v)) : GP.money(v, sign);
    return '<span class="cu tn ' + (cls || '') + '" data-v="' + (+v || 0) + '" data-f="' + f + '"' + (sign ? ' data-s="1"' : '') + '>' + txt + '</span>';
  };
  function chip(v, txt, invert) { var good = invert ? v < 0 : v > 0; if (Math.abs(v) < 0.0005) return '<span class="chip-g" style="background:var(--s2);color:var(--mut)">' + txt + '</span>'; return '<span class="' + (good ? 'chip-g' : 'chip-r') + '">' + txt + '</span>'; }
  function kmoney(v) { var a = Math.abs(v); var s = a >= 1000 ? (a / 1000).toFixed(a >= 10000 ? 0 : 1).replace('.', ',') + 'k' : String(Math.round(a)); return 'R$ ' + (v < 0 ? '−' : '') + s; }
  function greet() { var h = +C.localParts(new Date().toISOString(), GP.tz()).hour; return h < 12 ? 'bom dia' : h < 18 ? 'boa tarde' : 'boa noite'; }

  /* séries do gráfico lucro x volume */
  GP.lvSeries = function (mode, bets) {
    var today = GP.today(), keys = [], lab = [];
    if (mode === 'sem') { var ws = GP.weekStart(today); for (var i = 5; i >= 0; i--) { var k = GP.addDays(ws, -7 * i); keys.push(k); lab.push(GP.fday(k, { day: '2-digit', month: '2-digit' })); } }
    else { var y = +today.slice(0, 4), m = +today.slice(5, 7); for (var j = 5; j >= 0; j--) { var mm = m - j, yy = y; while (mm < 1) { mm += 12; yy--; } var kk = yy + '-' + String(mm).padStart(2, '0'); keys.push(kk); lab.push(GP.fday(kk + '-15', { month: 'short' }).replace('.', '')); } }
    var keyOf = function (dk) { return mode === 'sem' ? GP.weekStart(dk) : dk.slice(0, 7); };
    var rows = keys.map(function (k, i) { return { k: k, l: lab[i], vol: 0, pl: 0, n: 0 }; }), idx = {}; rows.forEach(function (r, i) { idx[r.k] = i; });
    (bets || GP.bets()).forEach(function (b) {
      var ka = keyOf(GP.dk(b.at)); if (idx[ka] != null && C.inVolume(b)) { rows[idx[ka]].vol += +b.st || 0; rows[idx[ka]].n++; }
      if (C.settled(b)) { var ks = keyOf(GP.dk(b.set || b.at)); if (idx[ks] != null && !b.fb) rows[idx[ks]].pl += C.profit(b); }
    });
    return rows;
  };
  GP.lvChart = function (rows, id) {
    var mx = Math.max.apply(null, rows.map(function (r) { return Math.max(r.vol, Math.abs(r.pl)); }).concat([1]));
    var step = Math.pow(10, Math.floor(Math.log10(mx))), top = Math.ceil(mx / step) * step; if (top / step > 6 && step >= 1) top = Math.ceil(mx / (step * 2)) * step * 2;
    var empty = rows.every(function (r) { return !r.vol && !r.pl; });
    var h = '<div class="cht" id="' + id + '">';
    [0, .25, .5, .75, 1].forEach(function (f) { var y = (1 - f) * 100; h += '<div class="gl" style="top:calc((100% - 26px) * ' + (1 - f) + ')"></div><span class="yl" style="top:calc((100% - 26px) * ' + (1 - f) + ')">' + (f ? kmoney(top * f) : '0') + '</span>'; });
    h += '<div class="cols">' + rows.map(function (r, i) {
      var hv = empty ? 4 + (i % 3) * 3 : r.vol / top * 100, hp = empty ? 2 : Math.abs(r.pl) / top * 100;
      var tip = '<i style="background:#DCE0E8"></i><b>' + GP.money(r.vol) + '</b> volume<br><i style="background:' + (r.pl < 0 ? 'var(--brand)' : 'var(--acc)') + '"></i><b>' + GP.money(r.pl, true) + '</b> lucro · ' + esc(r.l) + (r.vol ? ' · yield ' + GP.pct(r.pl / r.vol * 100, true) : '');
      return '<div class="cg" data-tip="' + esc(tip) + '"><i class="v" style="--h:' + Math.max(hv, empty ? hv : 1.5) + '%"></i><i class="' + (r.pl < 0 ? 'n' : 'p') + '" style="--h:' + Math.max(hp, r.pl ? 1.5 : 1) + '%"></i><span class="xl">' + esc(r.l) + '</span></div>';
    }).join('') + '</div><div class="tip"></div>' + (empty ? '<div class="sm" style="position:absolute;left:44px;right:0;top:40%;text-align:center">os números aparecem assim que as apostas liquidarem</div>' : '') + '</div>';
    return h;
  };

  /* cards das casas (pilha em gradiente) */
  function houseCards() {
    var hs = GP.houses(), bets = GP.bets(), m = S.meta, today = GP.today();
    if (!hs.length) return '<div class="stack"><div class="hc p0" style="background:' + GRADS[0] + '"><div class="hl"><span>sua primeira casa</span><span class="sg">+</span></div><div class="hv">cadastre</div><div class="hs">Stake, Thunderpick…</div><div class="hf"><span>toque pra começar</span><span></span></div></div></div>';
    var n = hs.length, cur = ((UI.hIdx % n) + n) % n;
    return '<div class="stack" id="hstack" aria-label="casas, toque pra trocar">' + hs.map(function (x, i) {
      var pos = (i - cur + n) % n, b = GP.bank(x.id), av = C.available(bets, m.cash, x.id), dv = 0, op = 0, opv = 0;
      bets.forEach(function (q) { if (q.h !== x.id) return; if (C.settled(q) && GP.dk(q.set || q.at) === today) dv += C.profit(q); var ps = C.pendingStake(q); if (ps > 0) { op++; opv += ps; } });
      return '<div class="hc p' + Math.min(pos, 3) + '" data-i="' + i + '" data-h="' + esc(x.id) + '" style="background:' + GRADS[i % GRADS.length] + '"><div class="hl"><span>saldo · ' + esc(x.label.toLowerCase()) + '</span><span class="sg">' + esc(x.sigla || '') + '</span></div><div class="hv">' + (pos === 0 ? GP.cu(b, 'money') : esc(GP.money(b))) + '</div><div class="hs">livre ' + esc(GP.money(av)) + '</div><div class="hf"><span>' + op + (op === 1 ? ' aberta' : ' abertas') + ' · ' + esc(GP.money(opv)) + '</span><span>' + (dv ? 'hoje ' + esc(GP.money(dv, true)) : 'caixa ›') + '</span></div></div>';
    }).join('') + '</div>' + (n > 1 ? '<div class="dots">' + hs.map(function (x, i) { return '<i class="' + (i === cur ? 'on' : '') + '"></i>'; }).join('') + '</div>' : '');
  }

  GP.views.inicio = function () {
    var m = S.meta, bets = GP.bets(), bk = GP.bank(), today = GP.today(), dr = GP.dayResult(today);
    var tb = bets.filter(function (b) { return GP.dk(b.at) === today; }), tsd = bets.filter(function (b) { return C.settled(b) && GP.dk(b.set || b.at) === today; }), tg = tsd.filter(function (b) { return b.s === 'green' || b.s === 'hg'; }).length, tr = tsd.filter(function (b) { return b.s === 'red' || b.s === 'hr'; }).length;
    var ex = C.exposure(bets, m.cash), ms = GP.monthBets(), mm = C.metrics(ms), dp = GP.dayPlan(today);
    var nPend = bets.filter(function (b) { return C.pendingStake(b) > 0; }).length;
    var mes = GP.fday(today, { month: 'long', year: 'numeric' });
    var h = '<div class="hd"><div><h1>' + t('inicio') + '</h1><div class="sub">' + greet() + ' · ' + esc(GP.fdt(new Date().toISOString(), { weekday: 'long', day: 'numeric', month: 'short' })) + '</div></div><div class="acts"><button class="pl mo" type="button" data-go="analise">' + ic('plan', 'width:16px;height:16px') + esc(mes) + '</button></div></div>';
    if (S.drafts.length) h += '<div class="banner clk" data-go="apostas">' + ic('inbox') + '<span class="sp"><b>' + S.drafts.length + ' ' + t('rascunhos') + '</b></span>' + ic('chev') + '</div>';
    if (S.local) h += '<div class="banner w">' + ic('warn') + '<span class="sp">Modo local: os dados ficam só neste aparelho. Abra pelo link do Claude, logado, pra salvar na nuvem.</span></div>';
    h += '<div class="dash"><div style="display:grid;gap:18px">';
    /* KPIs */
    h += '<div class="kp">';
    h += '<div class="card k hero clk rv" data-act="toAnalise" data-focus="lucro"><div class="ki">' + ic('trend') + '</div><span class="kc">' + chip(mm.yield, GP.pct(mm.yield, true)) + '</span><div class="kv2"><span class="kn">' + GP.cu(mm.profit, 'money', true) + '</span><span class="kl">lucro<br>no mês</span></div></div>';
    h += '<div class="card k clk rv" data-act="todayBets"><div class="ki">' + ic('coin') + '</div><span class="kc">' + chip(dr.pct, GP.pct(dr.pct, true)) + '</span><div class="kv2"><span class="kn ' + GP.cls(dr.v) + '">' + GP.cu(dr.v, 'money', true) + '</span><span class="kl">hoje<br>' + tsd.length + ' liquidadas · ' + tg + 'G ' + tr + 'R</span></div></div>';
    h += '<div class="card k clk rv" data-act="pendBets"><div class="ki">' + ic('shield') + '</div><span class="kc">' + chip(-ex.pct, GP.pct(ex.pct), false).replace('chip-r', 'chip-r').replace(/class="chip-[gr]"/, 'class="' + (ex.pct > (m.alerts && m.alerts.exp ? m.alerts.exp.n : 30) ? 'chip-r' : 'chip-g') + '"') + '</span><div class="kv2"><span class="kn">' + GP.cu(ex.v, 'money') + '</span><span class="kl">em jogo<br>' + nPend + ' ' + t('pendentes') + '</span></div></div>';
    h += '<div class="card k clk rv" data-act="toAnalise" data-focus="acerto"><div class="ki">' + ic('target') + '</div><span class="kc">' + chip(mm.diff, (mm.diff >= 0 ? '+' : '−') + GP.n2(Math.abs(mm.diff), 1) + ' pp') + '</span><div class="kv2"><span class="kn">' + GP.cu(mm.hit, 'pct') + '</span><span class="kl">acerto real<br>vs ' + GP.pct(mm.exp) + ' implícito</span></div></div>';
    h += '</div>';
    /* gráfico lucro x volume */
    var rows = GP.lvSeries(UI.chart), best = C.groupBy(bets.filter(C.settled), function (b) { return b.tp === 'sim' ? String(C.band(+b.odd)) : null; }).filter(function (g) { return g.set >= 3; }).sort(function (a, b) { return b.yield - a.yield; })[0];
    var allm = C.metrics(bets);
    h += '<div class="card rv" id="lvCard"><div class="ch"><div><div class="ct">lucro x volume</div><div class="cs">' + (UI.chart === 'sem' ? 'últimas 6 semanas' : 'últimos 6 meses') + '</div></div><div class="seg gl" style="width:170px"><span class="glider"></span><button type="button" data-act="lvMode" data-v="sem" aria-pressed="' + (UI.chart === 'sem') + '">semana</button><button type="button" data-act="lvMode" data-v="mes" aria-pressed="' + (UI.chart === 'mes') + '">mês</button></div></div>';
    h += '<div class="lgd"><span><i style="background:#DCE0E8"></i>volume</span><span><i style="background:var(--acc)"></i>lucro</span><span><i style="background:var(--brand)"></i>prejuízo</span></div>' + GP.lvChart(rows, 'lvC');
    h += '<div class="pills2"><span>sequência atual: ' + (allm.cur ? allm.cur + (allm.curT === 'W' ? ' greens' : ' reds') : '—') + '</span><span>melhor sequência: ' + (allm.bestStreakW || 0) + ' greens</span>' + (best ? '<span class="a">melhor faixa: odd ' + esc(C.bandLabel(+best.key).replace('.', ',').replace('.', ',')) + ' · ' + GP.pct(best.yield, true) + '</span>' : '<span class="a">melhor faixa: aparece com 3+ apostas</span>') + '</div></div>';
    h += '</div>';
    /* coluna direita */
    h += '<div style="display:grid;gap:18px">';
    h += '<div class="rv"><div class="hs-h"><div><div class="ct">minhas casas</div><div class="cs">banca ' + GP.cu(bk, 'money') + '</div></div><button class="ib" type="button" data-go="caixa" aria-label="caixa">' + ic('wallet', 'width:18px;height:18px') + '</button></div>' + houseCards() + '<button class="addh" type="button" data-act="addHouse">' + ic('plus', 'width:16px;height:16px') + 'adicionar casa</button></div>';
    var lim = dp.lim || m.limPad, used = tb.length, stopV = Math.max(0, -dr.pct), stopPct = m.stopDia ? Math.min(100, stopV / m.stopDia * 100) : 0;
    h += '<div class="card clk rv" data-go="planner"><div class="ch"><div class="ct">stop do dia</div><span class="tag ' + (stopPct >= 100 ? 'red' : dp.vazio ? '' : 'pend') + '">' + (stopPct >= 100 ? 'batido' : dp.vazio ? 'sem plano' : t(dp.modo || 'operar')) + '</span></div><div style="display:flex;justify-content:space-between;margin-top:16px"><div><div class="lbl">resultado hoje</div><div class="mid ' + GP.cls(dr.v) + '" style="font-size:19px">' + GP.pct(dr.pct, true) + '</div></div><div style="text-align:right"><div class="lbl">limite</div><div class="mid" style="font-size:19px">−' + GP.pct(m.stopDia) + '</div></div></div><div class="prog"><i style="width:' + stopPct + '%"></i></div><div class="sm" style="margin-top:8px">' + used + '/' + lim + ' entradas · ' + (stopPct >= 100 ? 'para por hoje' : 'ainda dá ' + GP.pct(m.stopDia - stopV)) + '</div></div>';
    var gs = m.goals || {}, any = gs.sem && gs.sem.on || gs.mes && gs.mes.on;
    h += '<div class="card clk rv" data-act="goalsCfg"><div class="ch"><div class="ct">metas</div>' + (GP.tem('metas') ? '' : GP.lockTag()) + '</div>' + (any && GP.tem('metas') ? ['sem', 'mes'].filter(function (k) { return gs[k].on; }).map(function (k) { var g = GP.goalProg(k); return '<div style="display:flex;justify-content:space-between;margin-top:14px;font-size:13px"><span>' + (k === 'sem' ? 'semana' : 'mês') + '</span><b style="font-weight:500">' + GP.pct(g.pct, false, 0) + '</b></div><div class="bar"><i style="width:' + Math.max(0, Math.min(100, g.pct)) + '%"></i></div>'; }).join('') : '<div class="sm" style="margin-top:10px">defina metas semanal e mensal</div>') + '</div>';
    var sps = (m.esportes && m.esportes.length ? m.esportes : GP.SPORTS.map(function (x) { return x[0]; }));
    h += '<div class="card rv"><div class="ct">entrada rápida</div><div class="qk"><button class="q0" type="button" data-act="nova" aria-label="nova aposta">' + ic('plus', 'width:18px;height:18px') + '</button>' + sps.map(function (sp) { return '<button class="q" type="button" data-act="quickSp" data-sp="' + esc(sp) + '" style="background:' + (SPC[sp] || '#8A90A0') + '">' + (SPA[sp] || sp.slice(0, 3).toUpperCase()) + '</button>'; }).join('') + '<button class="q" type="button" data-act="quickMult" style="background:#8B5CF6">MÚL</button></div></div>';
    var last = bets.slice().sort(function (a, b) { return (b.at || '').localeCompare(a.at || ''); }).slice(0, 4);
    h += '<div class="card rv"><div class="ch"><div class="ct">últimas apostas</div><button class="btn tx sm2" type="button" data-go="apostas">ver todas</button></div><div style="margin-top:6px">' + (last.length ? last.map(function (b) { return GP.betRow(b, true); }).join('') : GP.emptyBets()) + '</div></div>';
    h += '</div></div>';
    return h;
  };
  GP.after.inicio = function () { stackFx(); if (GP.fx) GP.fx.chart(GP.$('#lvC')); };

  function stackFx() {
    var st = GP.$('#hstack'); if (!st) return;
    var n = GP.houses().length; if (n < 2) { st.onclick = function () { GP.go('caixa'); }; return; }
    var x0 = null, moved = false;
    function cycle(dir) {
      var top = GP.$('.hc.p0', st); if (top) { top.classList.add('fly'); }
      setTimeout(function () { UI.hIdx = (UI.hIdx + (dir || 1) + n) % n; var cards = GP.$$('.hc', st); cards.forEach(function (c) { var i = +c.dataset.i, pos = (i - UI.hIdx + n * 10) % n; c.className = 'hc p' + Math.min(pos, 3); }); GP.$$('.dots i').forEach(function (d, i) { d.classList.toggle('on', i === UI.hIdx % n); }); var nt = GP.$('.hc.p0', st); if (nt) { nt.classList.add('shine'); setTimeout(function () { nt.classList.remove('shine'); }, 1100); var v = GP.$('.hv', nt); if (v && GP.fx) { var hb = GP.bank(nt.dataset.h); v.innerHTML = GP.cu(hb, 'money'); GP.fx.count(v); } } }, 260);
    }
    st.addEventListener('pointerdown', function (e) { x0 = e.clientX; moved = false; });
    st.addEventListener('pointermove', function (e) { if (x0 != null && Math.abs(e.clientX - x0) > 30) moved = true; });
    st.addEventListener('pointerup', function (e) { if (x0 == null) return; var dx = e.clientX - x0; x0 = null; if (moved) cycle(dx < 0 ? 1 : -1); else cycle(1); });
    st.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') cycle(1); if (e.key === 'ArrowLeft') cycle(-1); if (e.key === 'Enter') { UI.cx.h = GP.$('.hc.p0', st).dataset.h; GP.go('caixa'); } });
    st.tabIndex = 0;
    st.addEventListener('dblclick', function () { var tp = GP.$('.hc.p0', st); if (tp) { UI.cx.h = tp.dataset.h; GP.go('caixa'); } });
  }

  Object.assign(GP.acts, {
    lvMode: function (el) {
      UI.chart = el.dataset.v; var card = GP.$('#lvCard'); if (!card) return GP.render();
      GP.$$('[data-act=lvMode]', card).forEach(function (b) { b.setAttribute('aria-pressed', b === el); });
      if (GP.fx) GP.fx.glide(GP.$('.seg', card));
      var old = GP.$('#lvC'), nw = document.createElement('div'); nw.innerHTML = GP.lvChart(GP.lvSeries(UI.chart), 'lvC');
      GP.$('.cs', card).textContent = UI.chart === 'sem' ? 'últimas 6 semanas' : 'últimos 6 meses';
      old.replaceWith(nw.firstChild); if (GP.fx) GP.fx.chart(GP.$('#lvC'), true);
    },
    addHouse: function () { GP.go('config'); setTimeout(function () { GP.acts.cfgHouses(); }, 80); },
    quickSp: function (el) { GP.quickForm({ sp: el.dataset.sp }); },
    quickMult: function () { if (GP.fullForm) GP.fullForm({ tp: 'mult' }); else GP.quickForm({ tp: 'mult' }); }
  });

  /* ---------- topo da análise (cards da prévia 2) ---------- */
  var anOrig = GP.views.analise;
  GP.views.analise = function () {
    var out = anOrig();
    var bets = GP.anBets ? GP.anBets() : GP.monthBets(), m = C.metrics(bets), se = C.series(bets, S.meta.cash, GP.tz());
    var ddp = 0; try { ddp = se.dd && se.dd.pct ? se.dd.pct : 0; } catch (e) { }
    var hero = '<div class="kp" style="margin-bottom:18px">' +
      '<div class="card k hero rv"><div class="ki">' + ic('trend') + '</div><span class="kc">' + chip(m.yield, GP.pct(m.yield, true)) + '</span><div class="kv2"><span class="kn">' + GP.cu(m.profit, 'money', true) + '</span><span class="kl">lucro<br>no período</span></div></div>' +
      '<div class="card k rv"><div class="ki">' + ic('target') + '</div><span class="kc">' + chip(m.diff, (m.diff >= 0 ? '+' : '−') + GP.n2(Math.abs(m.diff), 1) + ' pp') + '</span><div class="kv2"><span class="kn">' + GP.cu(m.hit, 'pct') + '</span><span class="kl">acerto real<br>vs ' + GP.pct(m.exp) + ' implícito</span></div></div>' +
      '<div class="card k rv"><div class="ki">' + ic('coin') + '</div><span class="kc"><span class="chip-g" style="background:var(--s2);color:var(--ink2)">' + m.set + ' liq.</span></span><div class="kv2"><span class="kn">' + GP.cu(m.vol, 'money') + '</span><span class="kl">volume<br>apostado</span></div></div>' +
      '<div class="card k rv"><div class="ki">' + ic('dd') + '</div><span class="kc">' + (se.dd && se.dd.v ? '<span class="chip-r">pior queda</span>' : '<span class="chip-g">sem queda</span>') + '</span><div class="kv2"><span class="kn ' + (se.dd && se.dd.v ? 'neg' : '') + '">' + GP.cu(-(se.dd ? se.dd.v : 0), 'money') + '</span><span class="kl">drawdown<br>máximo</span></div></div></div>';
    /* acerto por esporte (anéis) + yield por faixa (bolhas) */
    var gs = C.groupBy(bets, function (b) { return b.sp; }).filter(function (g) { return g.dec > 0; }).sort(function (a, b) { return b.dec - a.dec; }).slice(0, 3);
    var R = [100, 78, 56], cols = ['var(--acc)', 'var(--acc2)', 'var(--brand)'];
    var rings = '<svg width="236" height="236" viewBox="0 0 236 236" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-width="13">' + R.map(function (r, i) { var c = 2 * Math.PI * r, arc = c * .75, g = gs[i], v = g ? Math.max(0, Math.min(100, g.hit)) / 100 : 0; return '<circle cx="118" cy="118" r="' + r + '" stroke="var(--s2)" stroke-dasharray="' + arc.toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(135 118 118)"/><circle class="arc" cx="118" cy="118" r="' + r + '" stroke="' + cols[i] + '" stroke-dasharray="' + arc.toFixed(1) + ' ' + c.toFixed(1) + '" style="stroke-dashoffset:' + (arc * (1 - v)).toFixed(1) + '" data-full="' + arc.toFixed(1) + '" transform="rotate(135 118 118)"/>'; }).join('') + '</g></svg>';
    var card1 = '<div class="card rv"><div class="ch"><div><div class="ct">acerto por esporte</div><div class="cs">real vs implícito</div></div></div><div class="rings">' + rings + '<div class="rc"><div style="font:600 26px/1 Outfit;letter-spacing:-.6px">' + GP.cu(m.hit, 'pct') + '</div><div class="sm" style="font-size:11.5px">acerto geral</div></div></div>' +
      (gs.length ? gs.map(function (g, i) { return '<div class="hrow"><span class="hdot" style="background:' + cols[i] + '"></span><span class="n">' + esc(GP.SPN[g.key] || g.key) + '</span><span class="v tn">' + GP.pct(g.hit, false, 0) + '</span>' + chip(g.diff, (g.diff >= 0 ? '+' : '−') + GP.n2(Math.abs(g.diff), 0) + ' pp') + '</div>'; }).join('') : '<div class="sm" style="text-align:center">aparece quando houver apostas decididas</div>') + '</div>';
    var bands = C.groupBy(bets.filter(C.settled), function (b) { return b.tp === 'sim' ? String(C.band(+b.odd)) : null; }).filter(function (g) { return g.set > 0; }).sort(function (a, b) { return b.vol - a.vol; }).slice(0, 4);
    var spots = [[66, 14, 150], [0, 0, 92], [6, 120, 98], [184, 124, 88]], bmx = Math.max.apply(null, bands.map(function (b) { return b.vol; }).concat([1]));
    var bub = bands.length ? bands.map(function (g, i) { var s = spots[i], sz = Math.round(s[2] * (.75 + .25 * g.vol / bmx)), bg = g.yield >= 0 ? (i === 0 ? 'linear-gradient(140deg,#4F86FF,#2F5BFF)' : 'rgba(111,150,255,.85)') : 'rgba(255,46,136,.88)'; return '<div class="b" style="left:' + s[0] + 'px;top:' + s[1] + 'px;width:' + sz + 'px;height:' + sz + 'px;background:' + bg + ';z-index:' + (4 - i) + '"><b style="font-size:' + (i === 0 ? 22 : 16) + 'px">' + GP.pct(g.yield, true, 0) + '</b><span>' + esc(C.bandLabel(+g.key).replace(/\./g, ',')) + '</span></div>'; }).join('') : '<div class="sm" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center">as faixas de odd aparecem<br>com apostas simples liquidadas</div>';
    var tps = C.groupBy(bets.filter(C.settled), function (b) { return b.tp; }), tpx = Math.max.apply(null, tps.map(function (g) { return Math.abs(g.yield); }).concat([1]));
    var side = '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;font-size:13px;margin-top:14px">' + [['sim', 'simples'], ['mult', 'múltipla'], ['cri', 'criada']].map(function (x) { var g = tps.filter(function (q) { return q.key === x[0]; })[0]; return '<div>' + x[1] + ' <span class="sm ' + (g ? GP.cls(g.yield) : '') + '">' + (g ? GP.pct(g.yield, true, 0) : '—') + '</span><div class="bar" style="height:6px;margin-top:5px"><i style="width:' + (g ? Math.abs(g.yield) / tpx * 100 : 0) + '%;' + (g && g.yield < 0 ? 'background:var(--brand)' : '') + '"></i></div></div>'; }).join('') + '</div>';
    var card2 = '<div class="card rv"><div class="ct">yield por faixa de odd</div><div class="cs">onde você ganha de verdade</div><div class="bub" style="max-width:290px;margin-left:auto;margin-right:auto">' + bub + '</div>' + side + '</div>';
    var block = hero + '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px;margin-bottom:8px">' + card1 + card2 + '</div><h2>todos os indicadores</h2>';
    var at = out.indexOf('<div class="grid g3">');
    return at >= 0 ? out.slice(0, at) + block + out.slice(at) : out + block;
  };
  var anAfter = GP.after.analise;
  GP.after.analise = function () { if (anAfter) anAfter(); };
})();
