/* gamb· pro — disciplina e jogo responsável (grátis pra todo mundo: cuidado não é recurso pago)
   - placar de disciplina da semana (0–100) com o ponto que mais pesa
   - pausa: trava o registro de apostas novas por 24h, 3 dias, 7 dias ou 30 dias, sem botão de desfazer
   - limite mensal de depósito com barra
   - onde pedir ajuda */
(function () {
  'use strict';
  var C = GPC, GP = window.GP, S = GP.S, esc = GP.esc, ic = GP.ic;

  /* ---------- pausa ---------- */
  GP.pauseLeft = function () { var p = S.meta && S.meta.pausa; if (!p || !p.until) return 0; var ms = Date.parse(p.until) - Date.now(); return ms > 0 ? ms : 0; };
  function fmtLeft(ms) { var h = Math.ceil(ms / 36e5); return h > 48 ? Math.ceil(h / 24) + ' dias' : h + (h === 1 ? ' hora' : ' horas'); }
  function untilTxt() { return GP.fdt(S.meta.pausa.until, { weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); }
  function pauseSheet() {
    GP.sheet(GP.shHead('você está em pausa') + '<p style="margin:0 0 10px;line-height:1.5">Faltam <b>' + fmtLeft(GP.pauseLeft()) + '</b> (até ' + esc(untilTxt()) + '). Até lá o registro de apostas novas fica travado. Dá pra ver o histórico e liquidar o que já estava em jogo.</p><p class="sm" style="margin:0 0 16px">Quem escolheu parar foi você, num momento de cabeça fria. Vale respeitar.</p><button class="btn s2 w" type="button" data-act="helpSheet">' + ic('shield') + 'onde pedir ajuda</button>');
  }
  ['quickForm', 'fullForm'].forEach(function (fn) {
    var orig = GP[fn]; if (!orig) return;
    GP[fn] = function (b, isNew) {
      var creating = fn === 'quickForm' || isNew || !(b && b.id && GP.bet(b.id));
      if (creating && GP.pauseLeft()) { pauseSheet(); return; }
      return orig.apply(this, arguments);
    };
  });

  /* ---------- placar de disciplina (últimos 7 dias) ---------- */
  GP.discipline = function () {
    var m = S.meta, today = GP.today(), from = GP.addDays(today, -6), bets = GP.bets().filter(function (b) { var d = GP.dk(b.at); return d >= from && d <= today; });
    if (!bets.length) return { empty: true };
    var days = {}; bets.forEach(function (b) { var d = GP.dk(b.at); (days[d] = days[d] || []).push(b); });
    var dk = Object.keys(days), cap = (m.stakePad || 2) * 1.5;
    var withPct = bets.filter(function (b) { return !b.fb && +b.pct > 0; });
    var stake = withPct.length ? withPct.filter(function (b) { return +b.pct <= cap; }).length / withPct.length : 1;
    var lim = dk.filter(function (d) { var p = GP.dayPlan(d), l = p.lim || m.limPad || 4; return days[d].length <= l; }).length / dk.length;
    var stop = dk.filter(function (d) { return GP.dayResult(d).pct > -(m.stopDia || 5) - 0.0001; }).length / dk.length;
    var plan = dk.filter(function (d) { return !GP.dayPlan(d).vazio; }).length / dk.length;
    var parts = [
      { k: 'stake', w: 30, v: stake, bad: 'Stake acima de ' + GP.n2(cap, 1) + '% da banca em ' + Math.round((1 - stake) * 100) + '% das apostas. Volte pro padrão de ' + GP.n2(m.stakePad, 1) + '%.' },
      { k: 'stop', w: 30, v: stop, bad: 'Você passou do stop diário em ' + Math.round((1 - stop) * dk.length) + (Math.round((1 - stop) * dk.length) === 1 ? ' dia' : ' dias') + '. Bateu o stop, fecha a casa.' },
      { k: 'limite', w: 25, v: lim, bad: 'Mais entradas que o limite em ' + Math.round((1 - lim) * dk.length) + (Math.round((1 - lim) * dk.length) === 1 ? ' dia' : ' dias') + '. Menos jogos, mais escolha.' },
      { k: 'plano', w: 15, v: plan, bad: 'Só ' + Math.round(plan * dk.length) + ' de ' + dk.length + ' dias com plano. Escolha os jogos na véspera, no planner.' }
    ];
    var score = Math.round(parts.reduce(function (s, p) { return s + p.w * p.v; }, 0));
    var worst = parts.slice().sort(function (a, b) { return a.w * (1 - a.v) > b.w * (1 - b.v) ? -1 : 1; })[0];
    return { score: score, parts: parts, tip: worst.v < 1 ? worst.bad : 'Semana redonda: stake, stop, limite e plano respeitados.', days: dk.length, n: bets.length };
  };
  function depMonth() { var k = GP.today().slice(0, 7), v = 0; (S.meta.cash || []).forEach(function (c) { if (c.t === 'dep' && GP.dk(c.at).slice(0, 7) === k) v += Math.abs(+c.v || 0); }); return v; }

  function discCard() {
    var d = GP.discipline(), m = S.meta, lim = +m.depLim || 0, dep = depMonth();
    var h = '<div class="card dsc rv clk" data-act="discSheet">';
    if (d.empty) h += '<div class="ch"><div><div class="ct">disciplina da semana</div><div class="cs">nenhuma aposta nos últimos 7 dias</div></div><span class="tag green">em dia</span></div>';
    else {
      var tone = d.score >= 80 ? 'green' : d.score >= 60 ? 'warn' : 'red', lab = d.score >= 80 ? 'no controle' : d.score >= 60 ? 'atenção' : 'perigo';
      var R = 30, c = 2 * Math.PI * R;
      h += '<div class="dsc-top"><svg class="dsc-ring" viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="' + R + '" fill="none" stroke="var(--s2)" stroke-width="8"/><circle cx="36" cy="36" r="' + R + '" fill="none" stroke="var(--' + (tone === 'green' ? 'pos' : tone === 'warn' ? 'warn' : 'neg') + ')" stroke-width="8" stroke-linecap="round" stroke-dasharray="' + (c * d.score / 100).toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 36 36)"/><text x="36" y="42" text-anchor="middle" font-size="19" font-weight="600" fill="currentColor">' + d.score + '</text></svg>';
      h += '<div><div class="ct">disciplina da semana <span class="tag ' + tone + '">' + lab + '</span></div><div class="cs" style="margin-top:4px">' + esc(d.tip) + '</div></div></div>';
    }
    if (lim) { var p = Math.min(100, dep / lim * 100); h += '<div class="sm" style="margin-top:12px;display:flex;justify-content:space-between"><span>depósitos do mês</span><span class="tn ' + (dep > lim ? 'neg' : '') + '">' + GP.money(dep) + ' de ' + GP.money(lim) + '</span></div><div class="bar' + (dep > lim ? ' br' : '') + '"><i style="width:' + p + '%"></i></div>'; }
    return h + '</div>';
  }
  function pauseBanner() { return '<div class="banner pz clk" data-act="pauseInfo">' + ic('shield') + '<span class="sp"><b>Pausa ativa:</b> faltam ' + fmtLeft(GP.pauseLeft()) + '. Registro de apostas novas travado até ' + esc(untilTxt()) + '.</span>' + ic('chev') + '</div>'; }

  var homeOrig = GP.views.inicio;
  GP.views.inicio = function () {
    var out = homeOrig(), card = discCard(), dash = out.indexOf('<div class="dash">'), rx = out.indexOf('<div class="card rx');
    if (rx >= 0 && dash > rx) out = out.slice(0, rx) + '<div class="duo">' + card + out.slice(rx, dash) + '</div>' + out.slice(dash);
    else if (dash >= 0) out = out.slice(0, dash) + card + out.slice(dash);
    if (GP.pauseLeft()) { var at = out.indexOf('<div class="duo">'); if (at < 0) at = out.indexOf('<div class="card dsc'); out = at >= 0 ? out.slice(0, at) + pauseBanner() + out.slice(at) : pauseBanner() + out; }
    return out;
  };

  /* ---------- folhas ---------- */
  function discSheet() {
    var d = GP.discipline(), m = S.meta;
    var h = GP.shHead('disciplina e jogo responsável');
    if (!d.empty) h += '<p class="sm" style="margin-top:-4px">Últimos 7 dias · ' + d.n + ' apostas em ' + d.days + (d.days === 1 ? ' dia' : ' dias') + '.</p>' + d.parts.map(function (p) { var lab = { stake: 'stake no padrão', stop: 'stop diário respeitado', limite: 'dentro do limite de entradas', plano: 'dias com plano' }[p.k]; return '<div class="sm" style="display:flex;justify-content:space-between;margin-top:12px"><span>' + lab + '</span><b class="tn">' + Math.round(p.v * 100) + '%</b></div><div class="bar"><i style="width:' + Math.round(p.v * 100) + '%"></i></div>'; }).join('') + '<p class="sm" style="margin:12px 0 0">Peso: stake e stop 30 cada, limite 25, plano 15.</p>';
    h += '<h3 class="lic-h">ferramentas</h3>';
    var row = function (act, a, b) { return '<button type="button" class="row" style="width:100%;text-align:left" data-act="' + act + '"><span class="t"><b>' + esc(a) + '</b><small style="white-space:normal">' + esc(b) + '</small></span>' + ic('chev') + '</button>'; };
    h += row(GP.pauseLeft() ? 'pauseInfo' : 'pauseSheet', GP.pauseLeft() ? 'pausa ativa' : 'fazer uma pausa', GP.pauseLeft() ? 'faltam ' + fmtLeft(GP.pauseLeft()) : 'trava o registro de apostas novas por um tempo que você escolhe');
    h += row('depLimSheet', 'limite mensal de depósito', +m.depLim ? GP.money(+m.depLim) + ' por mês · já depositou ' + GP.money(depMonth()) : 'defina quanto pode entrar na banca por mês');
    h += row('cfgStake', 'stake padrão e stops', GP.n2(m.stakePad, 1) + '% · stop ' + m.stopDia + '% dia / ' + m.stopSem + '% semana');
    h += row('helpSheet', 'onde pedir ajuda', 'quando apostar deixa de ser diversão');
    GP.sheet(h);
  }
  var PZ = [['24h', 1], ['3 dias', 3], ['7 dias', 7], ['30 dias', 30]];
  Object.assign(GP.acts, {
    discSheet: discSheet,
    pauseInfo: pauseSheet,
    pauseSheet: function () {
      GP.sheet(GP.shHead('fazer uma pausa') + '<p style="margin:0 0 6px;line-height:1.5">Durante a pausa você <b>não consegue registrar apostas novas</b> aqui. O histórico continua aberto e dá pra liquidar o que já estava em jogo.</p><p class="sm" style="margin:0 0 14px">A pausa não pode ser desfeita antes do fim. Se for usar, aproveite e peça a autoexclusão também na sua casa de apostas.</p><div class="stg">' + PZ.map(function (p) { return '<button type="button" data-act="pauseGo" data-d="' + p[1] + '">' + p[0] + '</button>'; }).join('') + '</div>');
    },
    pauseGo: function (el) {
      var d = +el.dataset.d;
      GP.sheet(GP.shHead('confirmar pausa de ' + (d === 1 ? '24h' : d + ' dias')) + '<p style="margin:0 0 16px">Até ' + esc(GP.fdt(new Date(Date.now() + d * 864e5).toISOString(), { weekday: 'long', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })) + ' sem registrar apostas novas.</p><div style="display:grid;grid-template-columns:1fr 1.4fr;gap:8px"><button class="btn s2" type="button" data-act="close">voltar</button><button class="btn br" type="button" data-act="pauseOk" data-d="' + d + '">pausar</button></div>');
    },
    pauseOk: function (el) { var d = +el.dataset.d; S.meta.pausa = { at: new Date().toISOString(), until: new Date(Date.now() + d * 864e5).toISOString() }; GP.saveMeta(); GP.close(); GP.render(); GP.toast('Pausa ativada. Boa decisão.'); },
    depLimSheet: function () {
      GP.sheet(GP.shHead('limite mensal de depósito') + '<p class="sm" style="margin-top:-4px">Quanto pode entrar na banca por mês, somando todas as casas. Passou, o app avisa no início. Deixe vazio pra desligar.</p><label class="fd">valor por mês<input class="inp tn" id="dl" inputmode="decimal" value="' + (+S.meta.depLim ? GP.n2(+S.meta.depLim) : '') + '"></label><div style="display:grid;grid-template-columns:1fr 1.4fr;gap:8px;margin-top:14px"><button class="btn s2" type="button" data-act="close">cancelar</button><button class="btn br" type="button" data-act="depLimOk">salvar</button></div>');
    },
    depLimOk: function () { var v = GP.parseNum(GP.$('#dl').value); S.meta.depLim = v > 0 ? v : 0; GP.saveMeta(); GP.close(); GP.render(); GP.toast(v > 0 ? 'Limite salvo.' : 'Limite desligado.'); },
    helpSheet: function () {
      GP.sheet(GP.shHead('onde pedir ajuda') + '<p style="margin:0 0 12px;line-height:1.5">Apostar para recuperar perdas, esconder quanto gasta ou sentir que não consegue parar são sinais de que vale conversar com alguém.</p>' +
        '<div class="kv"><span>CVV, apoio emocional, gratuito e 24h</span><b>ligue 188</b></div><div class="kv"><span>Jogadores Anônimos</span><b><a href="https://www.jogadoresanonimos.com.br" target="_blank" rel="noopener">jogadoresanonimos.com.br</a></b></div><div class="kv"><span>Autoexclusão</span><b>peça na sua casa de apostas</b></div>' +
        '<p class="sm" style="margin:14px 0 0">O gamb· organiza números. Ele não substitui ajuda profissional.</p>');
    }
  });

  /* ---------- config: seção própria ---------- */
  var cfgOrig = GP.views.config;
  GP.views.config = function () {
    var out = cfgOrig(), mark = '<h2>' + GPI.t('tema') + '</h2>', at = out.indexOf(mark);
    var row = function (act, a, b) { return '<button type="button" class="row" style="width:100%;text-align:left" data-act="' + act + '"><span class="t"><b>' + esc(a) + '</b><small>' + esc(b) + '</small></span>' + ic('chev') + '</button>'; };
    var blk = '<h2>jogo responsável</h2><div class="card">' + row(GP.pauseLeft() ? 'pauseInfo' : 'pauseSheet', GP.pauseLeft() ? 'pausa ativa' : 'fazer uma pausa', GP.pauseLeft() ? 'faltam ' + fmtLeft(GP.pauseLeft()) : '24h, 3, 7 ou 30 dias sem registrar apostas') + row('depLimSheet', 'limite mensal de depósito', +S.meta.depLim ? GP.money(+S.meta.depLim) : 'desligado') + row('helpSheet', 'onde pedir ajuda', 'CVV 188 e Jogadores Anônimos') + '</div>';
    return at >= 0 ? out.slice(0, at) + blk + out.slice(at) : out + blk;
  };
})();
