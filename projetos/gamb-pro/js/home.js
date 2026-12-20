/* gamb· pro — início (placar do dia, cartões, banca) e topo da análise. Mundo: arbitragem. */
(function () {
  'use strict';
  var C = GPC, I = GPI, t = I.t, GP = window.GP, S = GP.S, UI = GP.UI, esc = GP.esc, ic = GP.ic;
  UI.chart = UI.chart || 'mes';

  var SPC = { cs2: '#E07A00', futebol: '#0B8A4C', nba: '#D9261C', nfl: '#2B3F8F', tenis: '#9AA300' };
  var SPA = { cs2: 'CS2', futebol: 'FUT', nba: 'NBA', nfl: 'NFL', tenis: 'TEN' };

  /* número pronto (sem contagem: no app o número aparece na hora) */
  GP.cu = function (v, f, sign, cls) {
    var txt = f === 'pct' ? GP.pct(v, sign) : f === 'int' ? String(Math.round(v)) : GP.money(v, sign);
    return '<span class="tn ' + (cls || '') + '">' + txt + '</span>';
  };
  function chip(v, txt, invert) { var good = invert ? v < 0 : v > 0; if (Math.abs(v) < 0.0005) return '<span class="chip-g" style="background:var(--s2);color:var(--mut)">' + txt + '</span>'; return '<span class="' + (good ? 'chip-g' : 'chip-r') + '">' + txt + '</span>'; }
  GP.chipV = chip;
  function kmoney(v) { var a = Math.abs(v); var s = a >= 1000 ? (a / 1000).toFixed(a >= 10000 ? 0 : 1).replace('.', ',') + 'k' : String(Math.round(a)); return 'R$ ' + (v < 0 ? '−' : '') + s; }
  function greet() { var h = +C.localParts(new Date().toISOString(), GP.tz()).hour; return h < 12 ? 'bom dia' : h < 18 ? 'boa tarde' : 'boa noite'; }

  /* ---------- cartões: o juiz da banca ----------
     vermelho: pausa ativa, stop do dia ou da semana batido (grátis: é cuidado)
     amarelo: entradas acima do limite do dia (grátis) + sequência de reds, stake alta e exposição (pro) */
  GP.cards = function () {
    if (!S.ready) return [];
    var m = S.meta, today = GP.today(), out = [], bets = GP.bets();
    if (GP.pauseLeft && GP.pauseLeft()) out.push({ c: 'vm', t: 'Suspenso pela pausa', s: 'registro de apostas novas travado até ' + GP.fdt(m.pausa.until, { weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }), act: 'pauseInfo' });
    var dr = GP.dayResult(today);
    if (m.stopDia && dr.pct <= -m.stopDia) out.push({ c: 'vm', t: 'Stop do dia batido (' + GP.pct(dr.pct, true) + ')', s: 'bateu o stop, fecha a casa por hoje', go: 'planner' });
    var w = GP.weekResult(GP.weekStart(today));
    if (m.stopSem && w.pct <= -m.stopSem) out.push({ c: 'vm', t: 'Stop da semana batido (' + GP.pct(w.pct, true) + ')', s: 'a semana acabou pra banca', go: 'planner' });
    var dp = GP.dayPlan(today), n = bets.filter(function (b) { return GP.dk(b.at) === today; }).length;
    if (dp.lim && n > dp.lim) out.push({ c: 'am', t: n + ' entradas hoje', s: 'o limite do plano era ' + dp.lim, go: 'planner' });
    if (GP.tem('alertas')) GP.alerts().forEach(function (a) { if (a.k !== 'lim') out.push({ c: 'am', t: a.txt, s: a.k === 'reds' ? 'sequência de reds' : a.k === 'stake' ? 'stake acima do padrão' : 'exposição alta', go: a.go }); });
    return out;
  };
  GP.cardCount = function () { return GP.cards().length; };
  function cardRow(k) {
    var at = k.act ? 'data-act="' + k.act + '"' : 'data-go="' + k.go + '"';
    return '<button type="button" class="ca" ' + at + '><span class="kt ' + k.c + '" aria-hidden="true"></span><span class="t">' + esc(k.t) + '<small>' + esc(k.s) + '</small></span>' + ic('chev') + '</button>';
  }
  function cardsBlock(list) {
    var h = list.map(cardRow).join('');
    if (!list.length) h = '<div class="ca" style="cursor:default"><span class="kt vz" aria-hidden="true"></span><span class="t">Sem cartão hoje<small>stake, stop e limite dentro do combinado</small></span></div>';
    if (!GP.tem('alertas')) h += '<button type="button" class="ca lockd" data-act="pwOpen" data-f="alertas"><span class="kt vz" aria-hidden="true"></span><span class="t">Cartão por sequência de reds, stake alta e exposição<small>' + GP.lockTag() + '</small></span>' + ic('chev') + '</button>';
    return h;
  }
  Object.assign(GP.acts, {
    alertsSheet: function () {
      var list = GP.cards();
      GP.sheet(GP.shHead('cartões de hoje') + '<div class="cartoes" style="margin:0 -20px;border-top:0;background:none">' + cardsBlock(list) + '</div>' +
        '<p class="sm" style="margin:10px 0 0">Vermelho: pausa ou stop batido. Amarelo: passou do combinado. Ajuste os limites em config.</p>');
    }
  });

  /* ---------- lucro x volume ---------- */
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
    [0, .25, .5, .75, 1].forEach(function (f) { h += '<div class="gl" style="top:calc((100% - 26px) * ' + (1 - f) + ')"></div><span class="yl" style="top:calc((100% - 26px) * ' + (1 - f) + ')">' + (f ? kmoney(top * f) : '0') + '</span>'; });
    h += '<div class="cols">' + rows.map(function (r, i) {
      var hv = empty ? 0 : r.vol / top * 100, hp = empty ? 0 : Math.abs(r.pl) / top * 100;
      var tip = '<i style="background:var(--s3)"></i><b>' + GP.money(r.vol) + '</b> volume<br><i style="background:' + (r.pl < 0 ? 'var(--neg)' : 'var(--pos)') + '"></i><b>' + GP.money(r.pl, true) + '</b> lucro · ' + esc(r.l) + (r.vol ? ' · yield ' + GP.pct(r.pl / r.vol * 100, true) : '');
      return '<div class="cg" data-tip="' + esc(tip) + '" aria-label="' + esc(r.l + ': volume ' + GP.money(r.vol) + ', lucro ' + GP.money(r.pl, true)) + '"><i class="v" style="--h:' + (r.vol ? Math.max(hv, 1.5) : 0) + '%"></i><i class="' + (r.pl < 0 ? 'n' : 'p') + '" style="--h:' + (r.pl ? Math.max(hp, 1.5) : 0) + '%"></i><span class="xl">' + esc(r.l) + '</span></div>';
    }).join('') + '</div><div class="tip"></div>' + (empty ? '<div class="sm" style="position:absolute;left:46px;right:0;top:40%;text-align:center">os números aparecem assim que as apostas liquidarem</div>' : '') + '</div>';
    return h;
  };

  /* ---------- início ---------- */
  GP.views.inicio = function () {
    var m = S.meta, bets = GP.bets(), bk = GP.bank(), today = GP.today(), dr = GP.dayResult(today);
    var tsd = bets.filter(function (b) { return C.settled(b) && GP.dk(b.set || b.at) === today; });
    var tg = tsd.filter(function (b) { return b.s === 'green' || b.s === 'hg'; }).length, tr = tsd.filter(function (b) { return b.s === 'red' || b.s === 'hr'; }).length;
    var tb = bets.filter(function (b) { return GP.dk(b.at) === today; });
    var ex = C.exposure(bets, m.cash), mm = C.metrics(GP.monthBets()), dp = GP.dayPlan(today);
    var nPend = bets.filter(function (b) { return C.pendingStake(b) > 0; }).length;
    var mes = GP.fday(today, { month: 'long', year: 'numeric' });
    var h = '<div class="hd"><div><h1>' + greet() + '</h1><div class="sub">' + esc(GP.fdt(new Date().toISOString(), { weekday: 'long', day: 'numeric', month: 'long' })) + '</div></div><div class="acts"><button class="pl mo" type="button" data-go="analise">' + ic('bars', 'width:16px;height:16px') + esc(mes) + '</button></div></div>';
    if (S.drafts.length) h += '<div class="banner clk" data-go="apostas">' + ic('inbox') + '<span class="sp"><b>' + S.drafts.length + ' ' + t('rascunhos') + '</b> pra conferir</span>' + ic('chev') + '</div>';
    if (S.local) h += '<div class="banner w">' + ic('warn') + '<span class="sp">Modo local: os dados ficam só neste aparelho. Abra pelo link do Claude, logado, pra salvar na nuvem.</span></div>';
    if (GP.trialBanner) h += GP.trialBanner();

    /* placar do dia + cartões */
    var lim = dp.lim || m.limPad, stopV = Math.max(0, -dr.pct), stopPct = m.stopDia ? Math.min(100, stopV / m.stopDia * 100) : 0;
    var cards = GP.cards();
    var placar = '<section class="card placar" aria-label="placar de hoje">' +
      '<div class="pl-top"><div class="pl-d">hoje<small>' + tb.length + '/' + lim + ' entradas · ' + (dp.vazio ? 'sem plano' : t(dp.modo || 'operar')) + '</small></div><button class="btn s2 sm2" type="button" data-act="todayBets">ver apostas</button></div>' +
      '<div class="pl-gr"><span class="pl-c"><span class="pl-n g tn">' + tg + '</span><small>green</small></span><span class="pl-x" aria-hidden="true">×</span><span class="pl-c"><span class="pl-n r tn">' + tr + '</span><small>red</small></span>' +
      '<div class="pl-res"><b class="tn ' + GP.cls(dr.v) + '">' + GP.money(dr.v, true) + '</b><span class="tn">' + GP.pct(dr.pct, true) + ' da banca</span></div></div>' +
      '<div class="stop' + (stopPct >= 100 ? ' out' : stopPct >= 60 ? ' hot' : '') + '"><div class="stop-l"><span>stop do dia</span><span>' + (stopPct >= 100 ? '<b>batido</b>' : 'ainda dá <b class="tn">' + GP.pct(m.stopDia - stopV) + '</b> de −' + GP.pct(m.stopDia) + '</span>') + '</div><div class="bar" role="img" aria-label="stop do dia usado em ' + Math.round(stopPct) + '%"><i style="width:' + stopPct + '%"></i></div></div>' +
      '<div class="cartoes' + (cards.length && !UI.cardsShown ? ' show' : '') + '">' + cardsBlock(cards) + '</div></section>';
    if (cards.length) UI.cardsShown = true;

    /* banca */
    var banca = '<section class="card banca" aria-label="banca"><div class="bn-top"><div><div class="lbl">banca</div><div class="bn-v tn">' + GP.money(bk) + '</div></div><button class="btn tx sm2" type="button" data-go="caixa">' + ic('wallet', 'width:17px;height:17px') + 'caixa</button></div>' +
      '<div class="stats"><button type="button" data-act="toAnalise" data-focus="lucro"><b class="tn ' + GP.cls(mm.profit) + '">' + GP.money(mm.profit, true) + '</b><span>lucro no mês · ' + GP.pct(mm.yield, true) + '</span></button>' +
      '<button type="button" data-act="pendBets"><b class="tn">' + GP.money(ex.v) + '</b><span>em jogo · ' + nPend + ' ' + t('pendentes') + '</span></button>' +
      '<button type="button" data-act="toAnalise" data-focus="acerto"><b class="tn">' + GP.pct(mm.hit) + '</b><span>acerto · implícito ' + GP.pct(mm.exp) + '</span></button></div></section>';

    var last = bets.slice().sort(function (a, b) { return (b.at || '').localeCompare(a.at || ''); }).slice(0, 4);
    var ultimas = '<section class="card"><div class="ch"><div class="ct">últimas apostas</div><button class="btn tx sm2" type="button" data-go="apostas">ver todas</button></div><div style="margin-top:4px">' + (last.length ? last.map(function (b) { return GP.betRow(b, true); }).join('') : GP.emptyBets()) + '</div></section>';

    var duo = '<div class="duo">' + (GP.raioxCard ? GP.raioxCard() : '') + (GP.discCard ? GP.discCard() : '') + '</div>';

    var rows = GP.lvSeries(UI.chart), allm = C.metrics(bets);
    var best = C.groupBy(bets.filter(C.settled), function (b) { return b.tp === 'sim' ? String(C.band(+b.odd)) : null; }).filter(function (g) { return g.set >= 3; }).sort(function (a, b) { return b.yield - a.yield; })[0];
    var chart = '<section class="card" id="lvCard"><div class="ch"><div><div class="ct">lucro x volume</div><div class="cs">' + (UI.chart === 'sem' ? 'últimas 6 semanas' : 'últimos 6 meses') + '</div></div><div class="seg" style="width:180px"><button type="button" data-act="lvMode" data-v="sem" aria-pressed="' + (UI.chart === 'sem') + '">semana</button><button type="button" data-act="lvMode" data-v="mes" aria-pressed="' + (UI.chart === 'mes') + '">mês</button></div></div>' +
      '<div class="lgd"><span><i style="background:var(--s3)"></i>volume</span><span><i style="background:var(--pos)"></i>lucro</span><span><i style="background:var(--neg)"></i>prejuízo</span></div>' + GP.lvChart(rows, 'lvC') +
      '<div class="pills2"><span>sequência atual: ' + (allm.cur ? allm.cur + (allm.curT === 'W' ? ' greens' : ' reds') : '—') + '</span><span>melhor sequência: ' + (allm.bestStreakW || 0) + ' greens</span>' + (best ? '<span class="a">melhor faixa: odd ' + esc(C.bandLabel(+best.key).replace(/\./g, ',')) + ' · ' + GP.pct(best.yield, true) + '</span>' : '<span>melhor faixa: aparece com 3+ apostas</span>') + '</div></section>';

    /* coluna da direita */
    var hs = GP.houses();
    var casas = '<section class="card"><div class="ch"><div><div class="ct">casas</div><div class="cs">' + hs.length + (hs.length === 1 ? ' casa' : ' casas') + ' · livre ' + GP.money(C.available(bets, m.cash)) + '</div></div><button class="ib" type="button" data-act="addHouse" aria-label="adicionar casa">' + ic('plus') + '</button></div><div style="margin-top:6px">' +
      (hs.length ? hs.map(function (x) {
        var b = GP.bank(x.id), av = C.available(bets, m.cash, x.id), dv = 0, op = 0;
        bets.forEach(function (q) { if (q.h !== x.id) return; if (C.settled(q) && GP.dk(q.set || q.at) === today) dv += C.profit(q); if (C.pendingStake(q) > 0) op++; });
        return '<button type="button" class="casa" data-act="houseCx" data-h="' + esc(x.id) + '"><span class="sw" style="' + GP.chipStyle(x.color) + '">' + esc(x.sigla || '') + '</span><b>' + esc(x.label) + '</b><span class="v tn">' + GP.money(b) + '</span><small>livre ' + GP.money(av) + (op ? ' · ' + op + (op === 1 ? ' aberta' : ' abertas') : '') + '</small><small class="r tn ' + GP.cls(dv) + '">' + (dv ? GP.money(dv, true) + ' hoje' : '') + '</small></button>';
      }).join('') : '<div class="empty" style="padding:16px 8px"><b>Nenhuma casa ainda</b>Cadastre onde você aposta pra ver a banca de cada uma.<div style="margin-top:12px"><button class="btn sm2" type="button" data-act="addHouse">' + ic('plus') + 'adicionar casa</button></div></div>') + '</div></section>';

    var sps = (m.esportes && m.esportes.length ? m.esportes : GP.SPORTS.map(function (x) { return x[0]; }));
    var rapida = '<section class="card"><div class="ct">entrada rápida</div><div class="cs">toque no esporte e registre</div><div class="qk"><button class="q q0" type="button" data-act="nova">' + ic('plus', 'width:16px;height:16px') + 'aposta</button>' + sps.map(function (sp) { return '<button class="q" type="button" data-act="quickSp" data-sp="' + esc(sp) + '"><i style="background:' + (SPC[sp] || '#8A90A0') + '"></i>' + (SPA[sp] || sp.slice(0, 3).toUpperCase()) + '</button>'; }).join('') + '<button class="q" type="button" data-act="quickMult"><i style="background:var(--acc)"></i>MÚLTIPLA</button></div></section>';

    var gs = m.goals || {}, any = gs.sem && gs.sem.on || gs.mes && gs.mes.on;
    var metas = '<section class="card clk" data-act="goalsCfg"><div class="ch"><div class="ct">metas</div>' + (GP.tem('metas') ? '' : GP.lockTag()) + '</div>' + (any && GP.tem('metas') ? ['sem', 'mes'].filter(function (k) { return gs[k].on; }).map(function (k) { var g = GP.goalProg(k); return '<div style="display:flex;justify-content:space-between;margin-top:14px;font-size:14px"><span>' + (k === 'sem' ? 'semana' : 'mês') + '</span><b class="tn" style="font-weight:600">' + GP.pct(g.pct, false, 0) + '</b></div><div class="bar"><i style="width:' + Math.max(0, Math.min(100, g.pct)) + '%;background:var(--pos)"></i></div>'; }).join('') : '<div class="sm" style="margin-top:8px">' + (GP.tem('metas') ? 'defina metas semanal e mensal: bateu, para.' : 'meta semanal e mensal com barra: bateu, para.') + '</div>') + '</section>';

    h += '<div class="dash"><div class="col">' + placar + banca + ultimas + duo + chart + '</div><div class="col">' + casas + rapida + metas + '</div></div>';
    return h;
  };
  GP.after.inicio = function () { if (GP.fx) GP.fx.chart(GP.$('#lvC')); };

  Object.assign(GP.acts, {
    lvMode: function (el) {
      UI.chart = el.dataset.v; var card = GP.$('#lvCard'); if (!card) return GP.render();
      GP.$$('[data-act=lvMode]', card).forEach(function (b) { b.setAttribute('aria-pressed', b === el); });
      var old = GP.$('#lvC'), nw = document.createElement('div'); nw.innerHTML = GP.lvChart(GP.lvSeries(UI.chart), 'lvC');
      GP.$('.cs', card).textContent = UI.chart === 'sem' ? 'últimas 6 semanas' : 'últimos 6 meses';
      old.replaceWith(nw.firstChild); if (GP.fx) GP.fx.chart(GP.$('#lvC'));
    },
    addHouse: function () { GP.go('config'); setTimeout(function () { GP.acts.cfgHouses(); }, 80); },
    quickSp: function (el) { GP.quickForm({ sp: el.dataset.sp }); },
    quickMult: function () { if (GP.fullForm) GP.fullForm({ tp: 'mult' }); else GP.quickForm({ tp: 'mult' }); }
  });

  /* ---------- topo da análise ---------- */
  var anOrig = GP.views.analise;
  GP.views.analise = function () {
    var out = anOrig();
    var bets = GP.anBets ? GP.anBets() : GP.monthBets(), m = C.metrics(bets), se = C.series(bets, S.meta.cash, GP.tz());
    var k = function (lab, val, ch, cls) { return '<div class="card k"><span class="kl">' + lab + '</span><span class="kn tn ' + (cls || '') + '">' + val + '</span><span class="kc">' + ch + '</span></div>'; };
    var hero = '<div class="kp" style="margin-bottom:14px">' +
      k('lucro no período', GP.money(m.profit, true), chip(m.yield, 'yield ' + GP.pct(m.yield, true)), GP.cls(m.profit)) +
      k('acerto real', GP.pct(m.hit), chip(m.diff, (m.diff >= 0 ? '+' : '−') + GP.n2(Math.abs(m.diff), 1) + ' pp vs ' + GP.pct(m.exp) + ' implícito')) +
      k('volume apostado', GP.money(m.vol), '<span class="chip-g" style="background:var(--s2);color:var(--ink2)">' + m.set + ' liquidadas</span>') +
      k('drawdown máximo', GP.money(-(se.dd ? se.dd.v : 0)), se.dd && se.dd.v ? '<span class="chip-r">pior queda</span>' : '<span class="chip-g">sem queda</span>', se.dd && se.dd.v ? 'neg' : '') + '</div>';
    /* acerto por esporte: barra = acerto real, traço = acerto que a odd pagava */
    var gs = C.groupBy(bets, function (b) { return b.sp; }).filter(function (g) { return g.dec > 0; }).sort(function (a, b) { return b.dec - a.dec; }).slice(0, 5);
    var card1 = '<div class="card pro-an"><div class="ct">acerto por esporte</div><div class="cs">barra: acerto real · traço: o que a odd pagava</div><div style="margin-top:10px">' +
      (gs.length ? gs.map(function (g) { var hit = Math.max(0, Math.min(100, g.hit)), imp = Math.max(0, Math.min(100, g.hit - g.diff)); return '<div class="hbar"><span>' + esc(GP.SPN[g.key] || g.key) + '</span><span class="tr" role="img" aria-label="acerto ' + GP.pct(g.hit, false, 0) + ', implícito ' + GP.pct(imp, false, 0) + '"><i style="left:0;width:' + hit + '%;background:' + (g.diff >= 0 ? 'var(--pos)' : 'var(--neg)') + '"></i><span class="mk" style="left:calc(' + imp + '% - 1px)"></span></span><b class="tn">' + GP.pct(g.hit, false, 0) + '</b></div>'; }).join('') : '<p class="sm">Aparece quando houver apostas decididas.</p>') + '</div></div>';
    /* yield por faixa de odd e por tipo: barra divergente a partir do zero */
    var bands = C.groupBy(bets.filter(C.settled), function (b) { return b.tp === 'sim' ? String(C.band(+b.odd)) : null; }).filter(function (g) { return g.set > 0; }).sort(function (a, b) { return +a.key - +b.key; });
    var tps = C.groupBy(bets.filter(C.settled), function (b) { return b.tp; });
    var all = bands.concat(tps), mx = Math.max.apply(null, all.map(function (g) { return Math.abs(g.yield); }).concat([1]));
    var div = function (lab, g) { var w = Math.min(50, Math.abs(g.yield) / mx * 50); return '<div class="hbar"><span>' + esc(lab) + '</span><span class="tr" role="img" aria-label="yield ' + GP.pct(g.yield, true, 0) + '"><span class="z"></span><i style="' + (g.yield >= 0 ? 'left:50%' : 'left:' + (50 - w) + '%') + ';width:' + w + '%;background:' + (g.yield >= 0 ? 'var(--pos)' : 'var(--neg)') + '"></i></span><b class="tn ' + GP.cls(g.yield) + '">' + GP.pct(g.yield, true, 0) + '</b></div>'; };
    var tpn = { sim: 'simples', mult: 'múltipla', cri: 'criada' };
    var card2 = '<div class="card pro-an"><div class="ct">yield por faixa de odd</div><div class="cs">onde você ganha de verdade (simples liquidadas)</div><div style="margin-top:10px">' +
      (bands.length ? bands.map(function (g) { return div('odd ' + C.bandLabel(+g.key).replace(/\./g, ','), g); }).join('') : '<p class="sm">As faixas aparecem com apostas simples liquidadas.</p>') +
      (tps.length ? '<div class="lbl" style="margin:14px 0 2px">por tipo</div>' + tps.map(function (g) { return div(tpn[g.key] || g.key, g); }).join('') : '') + '</div></div>';
    var block = hero + '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px;margin-bottom:8px">' + card1 + card2 + '</div><h2>todos os indicadores</h2>';
    var at = out.indexOf('<div class="grid g3">');
    return at >= 0 ? out.slice(0, at) + block + out.slice(at) : out + block;
  };
})();
