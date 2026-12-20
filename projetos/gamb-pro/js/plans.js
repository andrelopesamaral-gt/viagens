/* gamb· pro — monetização v3
   - 3 planos: grátis, pro (mensal ou anual) e vitalício de fundador
   - checkout honesto: pede no WhatsApp, paga no Pix, recebe um código e ativa aqui
   - códigos guardados em db (lic/<sha256 do código>), conferidos a cada abertura; o dono gera e revoga
   - raio-x da banca: mostra quanto vazou de verdade; onde vazou é do pro
   - teste de 7 dias continua, com aviso antes de acabar */
(function () {
  'use strict';
  var C = GPC, GP = window.GP, S = GP.S, UI = GP.UI, esc = GP.esc, ic = GP.ic;
  var PRICE = { mes: 19.90, ano: 167.00, vit: 297.00 };
  var WA = 'https://wa.me/5538999980891?text=';
  var TIERS = {
    mes: { n: 'pro mensal', days: 31 },
    ano: { n: 'pro anual', days: 366 },
    vit: { n: 'pro vitalício', days: 0 },
    tst: { n: 'pro cortesia (30 dias)', days: 30 }
  };
  UI.bill = UI.bill || 'ano';
  function money(v) { return GP.money(v); }
  function brl(v) { try { return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v); } catch (e) { return 'R$ ' + v.toFixed(2); } }

  /* ---------- plano efetivo ---------- */
  function licOk() { var l = S.meta && S.meta.lic; if (!l) return false; return !l.until || Date.parse(l.until) > Date.now(); }
  GP.trialLeft = function () { var m = S.meta; if (!m || !m.trialEnd || GP.paid()) return 0; var d = (Date.parse(m.trialEnd) - Date.now()) / 864e5; return d > 0 ? Math.ceil(d) : 0; };
  GP.paid = function () { return !!(S.owner || (S.meta && S.meta.plan === 'pro' && (!S.meta.lic || licOk()))); };
  GP.isPro = function () { return !!(S.meta && (GP.paid() || GP.trialLeft() > 0)); };
  GP.trialUsed = function () { return !!(S.meta && S.meta.trialEnd); };
  GP.startTrial = function () { if (GP.trialUsed()) return false; S.meta.trialEnd = new Date(Date.now() + 7 * 864e5).toISOString(); GP.saveMeta(); return true; };
  GP.planName = function () { if (S.owner) return 'dono'; if (GP.paid()) return S.meta.lic ? (TIERS[S.meta.lic.tier] || TIERS.mes).n : 'pro'; if (GP.trialLeft()) return 'teste pro'; return 'grátis'; };

  /* ---------- códigos ---------- */
  var ALPH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  function newCode() { var a = new Uint8Array(8), s = ''; crypto.getRandomValues(a); for (var i = 0; i < 8; i++) s += ALPH[a[i] % ALPH.length]; return 'GAMB-' + s.slice(0, 4) + '-' + s.slice(4); }
  function norm(c) { c = String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (c.indexOf('GAMB') === 0) c = c.slice(4); return c.length === 8 ? 'GAMB-' + c.slice(0, 4) + '-' + c.slice(4) : ''; }
  function sha(txt) { return crypto.subtle.digest('SHA-256', new TextEncoder().encode('gamb-lic:' + txt)).then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }); }
  function db() { return S.db || null; }

  GP.redeem = function (raw) {
    var code = norm(raw);
    if (!code) return Promise.reject(new Error('O código tem o formato GAMB-XXXX-XXXX. Confira e cole de novo.'));
    if (!db()) return Promise.reject(new Error('Abra o app logado na sua conta Claude pra ativar o código.'));
    return sha(code).then(function (h) {
      return db().doc('lic/' + h).get().then(function (s) {
        if (!s.exists) throw new Error('Código não encontrado. Confira as letras ou peça um novo no WhatsApp.');
        var d = s.data() || {};
        if (d.until && Date.parse(d.until) < Date.now()) throw new Error('Esse código venceu em ' + GP.fdt(d.until, { day: '2-digit', month: '2-digit', year: 'numeric' }) + '. Renove no WhatsApp.');
        S.meta.plan = 'pro'; S.meta.lic = { h: h, tier: d.tier || 'mes', until: d.until || null, at: new Date().toISOString() };
        GP.saveMeta(); return S.meta.lic;
      });
    });
  };
  /* confere a licença ao abrir: revogada ou vencida volta pro grátis, sem apagar nada */
  function recheck() {
    var l = S.meta && S.meta.lic; if (!l || !db()) return;
    db().doc('lic/' + l.h).get().then(function (s) {
      var d = s.exists ? s.data() : null;
      if (!d || (d.until && Date.parse(d.until) < Date.now())) { S.meta.plan = 'free'; S.meta.licOld = l; delete S.meta.lic; GP.saveMeta(); GP.render(); GP.toast('Seu plano pro venceu. Seus dados continuam aqui; renove em planos.', 4500); }
      else if ((d.until || null) !== (l.until || null)) { l.until = d.until || null; GP.saveMeta(); }
    }, function () { });
  }

  /* ---------- o que cada recurso entrega (texto do paywall) ---------- */
  var FEAT = {
    casasIlim: ['Todas as suas casas num lugar só', 'No grátis cabem 2 casas. No pro você cadastra quantas quiser e vê a banca somada, sem planilha paralela.'],
    print: ['Lance a aposta com um print', 'Tira print do bilhete e a IA preenche evento, mercado, odd e stake. Você só confere e salva.'],
    voz: ['Lance a aposta falando', 'Fala "Vitality ML 1.72, 2% da banca" e a IA monta o registro pra você.'],
    agente: ['O Claude lança por você', 'Peça pro Claude ler o histórico da casa e deixar as apostas como rascunho. Você só aprova.'],
    analiseFull: ['Descubra onde você ganha e onde perde', 'Yield por esporte, campeonato, mercado e faixa de odd, acerto real contra o implícito e drawdown. É aqui que a banca para de vazar.'],
    raiox: ['Veja exatamente onde a banca vaza', 'O raio-x aponta os mercados, esportes e faixas de odd que estão tirando dinheiro de você, com o valor de cada um.'],
    perLong: ['Veja o seu histórico inteiro', 'Semestre, ano e período personalizado pra enxergar padrão de verdade, não só a semana boa ou ruim.'],
    gradeValor: ['Os mercados com valor da grade', 'Em cada jogo, o mercado em que a chance estimada passa a da odd, com a odd mínima pra entrar.'],
    alertas: ['Alertas antes do estrago', 'Aviso de sequência de reds, stake acima do padrão, exposição alta e stop do dia batido.'],
    metas: ['Metas que seguram a disciplina', 'Meta semanal e mensal com barra de progresso. Bateu, para.'],
    pdf: ['Relatório em PDF', 'O seu mês inteiro num PDF limpo pra guardar, comparar ou mandar pra quem você quiser.'],
    notif: ['Lembretes do planner', 'Aviso na hora certa pra revisar o plano do dia antes de abrir a casa.'],
    _: ['Desbloqueie o gamb· pro', 'Raio-x da banca, análise completa, grade com valor, IA pra lançar apostas, alertas, metas e relatórios.']
  };

  function priceBlock() {
    return '<div class="pw-opts">' +
      '<button type="button" class="pw-o' + (UI.bill === 'ano' ? ' on' : '') + '" data-act="bill2" data-v="ano"><span>anual</span><b>' + brl(PRICE.ano / 12) + '<small>/mês</small></b><em>' + brl(PRICE.ano) + ' por ano · economiza 30%</em></button>' +
      '<button type="button" class="pw-o' + (UI.bill === 'mes' ? ' on' : '') + '" data-act="bill2" data-v="mes"><span>mensal</span><b>' + brl(PRICE.mes) + '<small>/mês</small></b><em>cancela quando quiser</em></button>' +
      '<button type="button" class="pw-o' + (UI.bill === 'vit' ? ' on' : '') + '" data-act="bill2" data-v="vit"><span>vitalício</span><b>' + brl(PRICE.vit) + '</b><em>paga uma vez, pro pra sempre</em></button></div>';
  }
  GP.paywall = function (feat) {
    UI.pwFeat = feat;
    var f = FEAT[feat] || FEAT._, canTrial = !GP.trialUsed() && !GP.paid();
    var h = '<div class="pw-hero"><span class="lock" style="font-size:12px">' + ic('lock', 'width:12px;height:12px') + 'recurso pro</span><h3>' + esc(f[0]) + '</h3><p class="sm">' + esc(f[1]) + '</p></div>';
    if (!feat || feat === '_' || feat === 'raiox' || feat === 'analiseFull') h += '<div class="pw-var"><span class="scr" aria-hidden="true">VAR</span><p><b>O raio-x é o VAR da sua banca.</b> No grátis o juiz marca a falta: você vê quanto vazou. No pro você vê o replay: em qual mercado, esporte e faixa de odd.</p></div>';
    h += priceBlock();
    h += canTrial ? '<button class="btn w big" type="button" data-act="pwTrial">testar 7 dias grátis</button><p class="sm" style="text-align:center;margin:8px 0 4px">sem cartão e sem compromisso: depois volta pro grátis sozinho</p>'
      : '<button class="btn w big" type="button" data-act="checkout">assinar o ' + esc(TIERS[UI.bill].n) + '</button>';
    h += '<div class="pw-sub"><button class="btn tx" type="button" data-act="pwPlans">comparar planos</button><button class="btn tx" type="button" data-act="redeemSheet">já tenho um código</button></div>';
    GP.sheet(h);
  };

  /* ---------- checkout: WhatsApp + Pix + código ---------- */
  GP.checkout = function () {
    var t = TIERS[UI.bill], pr = PRICE[UI.bill];
    var msg = 'Oi André! Quero assinar o gamb· pro: ' + t.n + ' (' + brl(pr) + (UI.bill === 'mes' ? '/mês' : UI.bill === 'ano' ? '/ano' : ', pagamento único') + ').';
    var h = GP.shHead('assinar o ' + t.n);
    h += '<div class="ck-sum"><span>' + esc(t.n) + '</span><b class="tn">' + brl(pr) + (UI.bill === 'mes' ? '<small>/mês</small>' : UI.bill === 'ano' ? '<small>/ano</small>' : '') + '</b></div>';
    h += '<ol class="ck-steps">' +
      '<li><b>Peça no WhatsApp</b><span>A mensagem já vai pronta com o plano escolhido.</span><a class="btn w" target="_blank" rel="noopener" href="' + WA + encodeURIComponent(msg) + '">' + ic('chat') + 'pedir no WhatsApp</a></li>' +
      '<li><b>Pague no Pix</b><span>Você recebe a chave Pix na conversa. Sem cartão e sem cobrança automática.</span></li>' +
      '<li><b>Cole o código aqui</b><span>Depois do Pix chega um código GAMB-XXXX-XXXX. Ele libera o pro na hora, neste e nos outros aparelhos.</span>' +
      '<div class="ck-code"><input class="inp" id="lcode" placeholder="GAMB-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="código de ativação"><button class="btn br" type="button" data-act="redeem">ativar</button></div><p class="sm ck-err" id="lerr" role="alert"></p></li></ol>';
    h += '<p class="sm" style="margin:6px 2px 0">Mensal e anual não renovam sozinhos: perto do vencimento o app avisa e você decide se renova.</p>';
    GP.sheet(h);
  };
  GP.redeemSheet = function () {
    var h = GP.shHead('ativar código');
    h += '<p class="sm" style="margin-top:-4px">Cole o código que você recebeu depois do Pix.</p><div class="ck-code"><input class="inp" id="lcode" placeholder="GAMB-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="código de ativação"><button class="btn br" type="button" data-act="redeem">ativar</button></div><p class="sm ck-err" id="lerr" role="alert"></p>';
    h += '<p class="sm" style="margin-top:14px">Ainda não tem? <a href="#" data-act="checkout">assinar agora</a></p>';
    GP.sheet(h);
  };

  /* ---------- raio-x da banca ---------- */
  GP.raiox = function () {
    var all = GP.bets().filter(function (b) { return C.settled(b) && !b.fb; });
    var mon = GP.monthBets().filter(function (b) { return C.settled(b) && !b.fb; });
    var src = mon.length >= 10 ? mon : all, scope = mon.length >= 10 ? 'este mês' : 'no seu histórico';
    if (src.length < 10) return { ready: false, need: 10 - src.length };
    var dims = [
      ['mercado', function (b) { return b.mk || null; }],
      ['esporte', function (b) { return GP.SPN[b.sp] || null; }],
      ['faixa de odd', function (b) { return b.tp === 'sim' ? 'odd ' + C.bandLabel(C.band(+b.odd)) : null; }],
      ['tipo', function (b) { return b.tp === 'mult' ? 'múltiplas' : b.tp === 'cri' ? 'apostas criadas' : null; }],
      ['momento', function (b) { return b.live ? 'ao vivo' : null; }]
    ], leaks = [];
    dims.forEach(function (d) {
      C.groupBy(src, d[1]).forEach(function (g) { if (g.key && g.set >= 3 && g.profit < -0.5) leaks.push({ dim: d[0], key: g.key, v: g.profit, n: g.set, y: g.yield }); });
    });
    leaks.sort(function (a, b) { return a.v - b.v; });
    /* não soma o mesmo dinheiro duas vezes: o total é o maior vazamento de cada dimensão, limitado ao prejuízo bruto */
    var byDim = {}; leaks.forEach(function (l) { if (!byDim[l.dim]) byDim[l.dim] = l.v; });
    var worst = Math.min.apply(null, Object.keys(byDim).map(function (k) { return byDim[k]; }).concat([0]));
    return { ready: true, scope: scope, leaks: leaks.slice(0, 4), total: worst, n: src.length };
  };
  function raioxCard() {
    var r = GP.raiox(), pro = GP.isPro();
    if (!r.ready) return '<div class="card rx rv"><div class="rx-h"><span class="rx-ic" aria-hidden="true">VAR</span><div><div class="ct">raio-x da banca</div><div class="cs">liquide mais ' + r.need + (r.need === 1 ? ' aposta' : ' apostas') + ' e o app mostra onde o seu dinheiro escapa</div></div></div><div class="prog"><i style="width:' + Math.round((10 - r.need) * 10) + '%"></i></div></div>';
    if (!r.leaks.length) return '<div class="card rx rv"><div class="rx-h"><span class="rx-ic ok" aria-hidden="true">VAR</span><div><div class="ct">raio-x da banca</div><div class="cs">nenhum ponto fraco claro ' + esc(r.scope) + '. Segue o plano.</div></div></div></div>';
    var h = '<div class="card rx rv' + (pro ? '' : ' clk') + '"' + (pro ? '' : ' data-act="pwOpen" data-f="raiox"') + '><div class="rx-h"><span class="rx-ic" aria-hidden="true">VAR</span><div><div class="ct">raio-x da banca</div><div class="cs">' + esc(r.scope) + ', em ' + r.n + ' apostas liquidadas</div></div></div>';
    h += '<div class="rx-big"><span class="tn neg">' + money(r.total) + '</span><span class="sm">escaparam no seu ponto mais fraco</span></div>';
    h += '<div class="rx-list' + (pro ? '' : ' blur') + '"' + (pro ? '' : ' aria-hidden="true"') + '>' + r.leaks.map(function (l) { return '<div class="kv"><span>' + esc(l.dim) + ' · <b>' + esc(pro ? l.key : '•••••••') + '</b> · ' + l.n + ' apostas</span><b class="tn neg">' + money(l.v) + '</b></div>'; }).join('') + '</div>';
    if (!pro) h += '<div class="rx-cta"><span>' + ic('lock', 'width:15px;height:15px') + 'ver o replay: onde vazou</span>' + ic('chev') + '</div>';
    return h + '</div>';
  }
  GP.raioxCard = raioxCard;

  /* ---------- página de planos ---------- */
  var ROWS = [
    ['Casas', 'até 2', 'ilimitadas'], ['Registro, caixa e banca por casa', '✓', '✓'], ['Planner, stop do dia e pausa', '✓', '✓'], ['Placar de disciplina', '✓', '✓'], ['Grade: jogos, forma e campanha', '✓', '✓'],
    ['Raio-x: onde a banca vaza', 'só o valor', 'completo'], ['Análise por esporte, mercado e odd', '—', '✓'], ['Acerto real x implícito e drawdown', '—', '✓'], ['Semestre, ano e período livre', '—', '✓'],
    ['Lançar por print e por voz (IA)', '—', '✓'], ['Claude lança como rascunho', '—', '✓'], ['Grade com mercados de valor', '—', '✓'], ['Alertas e metas', '—', '✓'], ['Relatório em PDF', '—', '✓']
  ];
  var FAQ = [
    ['Preciso pôr cartão pro teste?', 'Não. São 7 dias com tudo liberado. Depois, se não assinar, o app volta pro grátis e nada do que você lançou se perde.'],
    ['Como eu pago?', 'Pelo Pix. Você pede no WhatsApp, paga e recebe um código que libera o pro. Não existe cobrança automática: perto do vencimento o app avisa.'],
    ['O gamb· aposta por mim ou dá dica certeira?', 'Não. Ele registra, organiza e mostra os seus números. A decisão e o dinheiro continuam com você, na sua casa de apostas. Nenhum app garante lucro.'],
    ['Funciona com qualquer casa?', 'Sim. Você cadastra as casas que usa, com a moeda de cada uma.'],
    ['Meus dados ficam seguros?', 'Ficam ligados à sua conta e só você vê. Se o app mostrar o aviso de modo local, eles ficam neste aparelho: copie o backup em config de vez em quando.'],
    ['E o vitalício?', 'É a oferta de lançamento: paga uma vez e fica com o pro pra sempre, com todas as novidades que entrarem.']
  ];
  GP.views.planos = function () {
    var paid = GP.paid(), tl = GP.trialLeft(), canTrial = !GP.trialUsed() && !paid, l = S.meta.lic;
    var mt = C.metrics(GP.bets()), st = mt.stAvg > 0 ? mt.stAvg : 50;
    var sub = S.owner ? 'você é o dono · tudo liberado' : paid ? GP.planName() + (l && l.until ? ' · vale até ' + GP.fdt(l.until, { day: '2-digit', month: '2-digit', year: 'numeric' }) : ' · tudo liberado') : tl ? 'teste pro · faltam ' + tl + (tl === 1 ? ' dia' : ' dias') : 'você está no grátis';
    var h = '<div class="hd"><div><h1>planos</h1><div class="sub">' + esc(sub) + '</div></div>' + (paid ? '' : '<button class="pl" type="button" data-act="redeemSheet">' + ic('lock', 'width:15px;height:15px') + 'tenho um código</button>') + '</div>';
    var rx = GP.raiox(), rxLine = rx.ready && rx.leaks.length ? '<p class="plh-p" style="margin-top:12px"><b style="color:var(--onshell)">' + esc(rx.scope.charAt(0).toUpperCase() + rx.scope.slice(1)) + ', ' + esc(money(Math.abs(rx.total))) + ' escaparam no seu ponto mais fraco.</b> ' + (GP.isPro() ? 'O replay está no início.' : 'O replay mostra onde.') + '</p>' : '';
    h += '<section class="card pl-hero" aria-label="gamb· pro"><span class="lock">' + ic('lock', 'width:12px;height:12px') + 'gamb· pro</span><div class="plh-t">Pare de adivinhar onde a banca vaza.</div><p class="plh-p">O grátis organiza. O pro mostra, com os seus números, em qual mercado, esporte e faixa de odd você perde dinheiro, e te segura antes do tilt.</p>' + rxLine +
      '<div class="plh-var"><div><b>grátis: o juiz marca a falta</b><span>o raio-x mostra quanto vazou</span></div><div class="on"><b>pro: o VAR mostra o replay</b><span>onde vazou, com o valor de cada ponto fraco</span></div></div></section>';
    h += '<div class="plg3">';
    h += '<div class="card rv plc"><div class="ct">grátis</div><div class="cs">pra organizar a banca</div><div class="plp">R$ 0</div><div class="sm">pra sempre</div><ul>' + ['Até 2 casas', 'Registro e caixa completos', 'Planner, stop e pausa', 'Placar de disciplina', 'Valor total do raio-x'].map(function (x) { return '<li>' + ic('check', 'width:16px;height:16px') + esc(x) + '</li>'; }).join('') + '</ul><div class="btn s2 w" style="pointer-events:none">' + (paid || tl ? 'incluso' : 'seu plano atual') + '</div></div>';
    var anoTab = UI.bill === 'mes' ? 'mes' : 'ano';
    h += '<div class="card rv plc hot"><span class="pltag">recomendado</span><div class="ct">pro</div><div class="cs">pra parar de vazar banca</div><div class="seg mini">' + [['ano', 'anual −30%'], ['mes', 'mensal']].map(function (x) { return '<button type="button" data-act="bill" data-v="' + x[0] + '" aria-pressed="' + (anoTab === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div><div class="plp">' + brl(anoTab === 'ano' ? PRICE.ano / 12 : PRICE.mes) + '<span>/mês</span></div><div class="sm">' + (anoTab === 'ano' ? 'cobrado ' + brl(PRICE.ano) + ' por ano' : 'sem fidelidade') + '</div><ul>' + ['Tudo do grátis, com casas ilimitadas', 'Raio-x completo: onde e quanto vaza', 'Análise completa e drawdown', 'Print e voz com IA pra lançar', 'Alertas, metas e PDF'].map(function (x) { return '<li>' + ic('check', 'width:16px;height:16px') + esc(x) + '</li>'; }).join('') + '</ul>' +
      (paid ? '<div class="btn w" style="pointer-events:none">' + ic('check', 'width:16px;height:16px') + 'ativo</div>' : canTrial ? '<button class="btn w" type="button" data-act="pwTrial">testar 7 dias grátis</button><button class="btn tx w" type="button" data-act="checkoutT" data-v="' + anoTab + '">ou assinar agora</button>' : '<button class="btn w" type="button" data-act="checkoutT" data-v="' + anoTab + '">assinar o pro ' + (anoTab === 'ano' ? 'anual' : 'mensal') + '</button>') + '</div>';
    h += '<div class="card rv plc vit"><span class="pltag dk">lançamento</span><div class="ct">vitalício</div><div class="cs">pra quem já decidiu</div><div class="plp">' + brl(PRICE.vit) + '</div><div class="sm">pagamento único, sem mensalidade</div><ul>' + ['Tudo do pro, pra sempre', 'Todas as novidades que entrarem', 'Equivale a menos de 2 anos do anual', 'Atendimento direto no WhatsApp'].map(function (x) { return '<li>' + ic('check', 'width:16px;height:16px') + esc(x) + '</li>'; }).join('') + '</ul>' + (paid && l && l.tier === 'vit' ? '<div class="btn br w" style="pointer-events:none">ativo</div>' : '<button class="btn br w" type="button" data-act="checkoutT" data-v="vit">quero o vitalício</button>') + '</div>';
    h += '</div>';
    /* calculadora do tilt */
    h += '<div class="card rv tiltc"><div><div class="ct">quanto custa um tilt</div><div class="cs">' + (mt.stAvg > 0 ? 'com a sua stake média de ' + money(st) : 'com uma stake de ' + money(st)) + '</div></div><div class="tilt-row"><div><span class="sm">1 aposta no impulso por mês, perdida</span><b class="tn neg">' + money(-st) + '</b></div><div><span class="sm">o pro anual custa por mês</span><b class="tn">' + brl(PRICE.ano / 12) + '</b></div><div><span class="sm">uma red evitada paga</span><b class="tn pos">' + Math.max(1, Math.floor(st / (PRICE.ano / 12))) + (Math.floor(st / (PRICE.ano / 12)) === 1 ? ' mês' : ' meses') + '</b></div></div></div>';
    h += '<h2>grátis x pro</h2><div class="card rv cmp"><div class="cmp-r cmp-h"><span>recurso</span><span>grátis</span><span>pro</span></div>' + ROWS.map(function (r) { return '<div class="cmp-r"><span>' + esc(r[0]) + '</span><span class="mut">' + esc(r[1]) + '</span><span class="acc">' + esc(r[2]) + '</span></div>'; }).join('') + '</div>';
    h += '<h2>perguntas</h2><div class="card rv">' + FAQ.map(function (q) { return '<details class="faq"><summary>' + esc(q[0]) + ic('chev', 'width:18px;height:18px') + '</summary><p class="sm">' + esc(q[1]) + '</p></details>'; }).join('') + '</div>';
    h += '<p class="sm" style="text-align:center;margin:22px 0 4px">Aposta envolve risco de perda. O gamb· organiza e mostra números; não garante resultado. Proibido para menores de 18 anos. Se apostar deixou de ser diversão, ligue 188 (CVV, gratuito, 24h).</p>';
    if (S.owner) h += '<p style="text-align:center;margin:6px 0 0"><button class="btn tx sm2" type="button" data-act="licAdmin">' + ic('gear', 'width:16px;height:16px') + 'gerar e revogar códigos</button></p>';
    return h;
  };

  /* ---------- painel do dono: códigos ---------- */
  GP.licAdmin = function () {
    if (!S.owner || !db()) { GP.toast('Só o dono, logado, gera códigos.'); return; }
    var h = GP.shHead('códigos de ativação');
    h += '<p class="sm" style="margin-top:-4px">Gere um código depois do Pix e mande pro cliente. Revogar tira o pro dele na próxima vez que abrir o app.</p>';
    h += '<div class="fl"><label class="fd">plano<select class="inp" id="lt">' + Object.keys(TIERS).map(function (k) { return '<option value="' + k + '">' + esc(TIERS[k].n) + '</option>'; }).join('') + '</select></label><label class="fd">anotação (só você vê)<input class="inp" id="ln" placeholder="nome ou @ do cliente" autocomplete="off"></label><div class="f"><button class="btn w" type="button" data-act="licNew">gerar código</button></div></div>';
    h += '<div id="lout"></div><h3 class="lic-h">emitidos</h3><div id="llist" class="sm">carregando…</div>';
    GP.sheet(h); licList();
  };
  function licList() {
    var el = GP.$('#llist'); if (!el) return;
    db().collection('licadm').get().then(function (q) {
      var rows = (q.docs || []).map(function (d) { var x = d.data(); return { id: d.id, code: x.code, note: x.note, tier: x.tier, until: x.until, at: x.at }; }).sort(function (a, b) { return (b.at || '').localeCompare(a.at || ''); });
      el.innerHTML = rows.length ? rows.map(function (r) { var dead = r.until && Date.parse(r.until) < Date.now(); return '<div class="row"><span class="t"><b>' + esc(r.code) + '</b><small>' + esc((TIERS[r.tier] || TIERS.mes).n) + ' · ' + (r.until ? (dead ? 'venceu ' : 'até ') + GP.fdt(r.until, { day: '2-digit', month: '2-digit', year: '2-digit' }) : 'sem vencimento') + (r.note ? ' · ' + esc(r.note) : '') + '</small></span><button class="btn dg sm2" type="button" data-act="licDel" data-id="' + esc(r.id) + '">revogar</button></div>'; }).join('') : 'nenhum código ainda';
    }, function (e) { el.textContent = 'Não consegui ler os códigos: ' + (e && e.message || 'erro'); });
  }

  /* ---------- ações ---------- */
  Object.assign(GP.acts, {
    bill: function (el) { UI.bill = el.dataset.v; GP.render(); },
    bill2: function (el) { UI.bill = el.dataset.v; GP.paywall(UI.pwFeat); },
    checkout: function () { GP.checkout(); },
    checkoutT: function (el) { UI.bill = el.dataset.v; GP.checkout(); },
    redeemSheet: function () { GP.redeemSheet(); },
    redeem: function (el) {
      var inp = GP.$('#lcode'), err = GP.$('#lerr'); el.disabled = true; err.textContent = '';
      GP.redeem(inp.value).then(function (l) { GP.close(); GP.render(); GP.renderNav(); GP.toast('Pro ativado' + (l.until ? ' até ' + GP.fdt(l.until, { day: '2-digit', month: '2-digit', year: 'numeric' }) : ' pra sempre') + '. Bom proveito!', 4000); }, function (e) { el.disabled = false; err.textContent = e.message; });
    },
    pwTrial: function () { if (GP.startTrial()) { GP.close(); GP.render(); GP.toast('Teste pro ativado: 7 dias com tudo liberado.'); } else GP.toast('O teste já foi usado nesta conta.'); },
    pwPlans: function () { GP.close(); GP.go('planos'); },
    goPlanos: function () { GP.go('planos'); },
    pwOpen: function (el) { GP.paywall(el.dataset.f); },
    licAdmin: function () { GP.licAdmin(); },
    licNew: function () {
      var tier = GP.$('#lt').value, note = GP.$('#ln').value.trim().slice(0, 60), code = newCode(), days = TIERS[tier].days;
      var until = days ? new Date(Date.now() + days * 864e5).toISOString() : null, at = new Date().toISOString();
      sha(code).then(function (h) {
        return Promise.all([db().doc('lic/' + h).set({ tier: tier, until: until, v: 1 }), db().doc('licadm/' + h).set({ code: code, note: note, tier: tier, until: until, at: at })]).then(function () {
          var msg = 'Pronto! Seu código do gamb· pro (' + TIERS[tier].n + ') é ' + code + '. Abra o app, vá em planos > tenho um código e cole.';
          GP.$('#lout').innerHTML = '<div class="lic-new"><b class="tn">' + esc(code) + '</b><div class="lic-acts"><button class="btn sm2" type="button" data-act="licCopy" data-t="' + esc(msg) + '">' + ic('copy', 'width:15px;height:15px') + 'copiar mensagem</button></div></div>';
          licList();
        });
      }).catch(function (e) { GP.toast('Não gerou: ' + (e && e.message || 'erro'), 4000); });
    },
    licCopy: function (el) { try { navigator.clipboard.writeText(el.dataset.t).then(function () { GP.toast('Mensagem copiada.'); }, function () { GP.toast('Copie manualmente: ' + el.dataset.t, 6000); }); } catch (e) { GP.toast(el.dataset.t, 6000); } },
    licDel: function (el) {
      var id = el.dataset.id; el.disabled = true;
      Promise.all([db().doc('lic/' + id).delete(), db().doc('licadm/' + id).delete()]).then(licList, function (e) { el.disabled = false; GP.toast('Não revogou: ' + (e && e.message || 'erro')); });
    },
    setPlan: function (el) { if (el.dataset.v === 'free') { S.meta.plan = 'free'; delete S.meta.lic; GP.saveMeta(); GP.render(); GP.toast('Voltou pro grátis.'); } }
  });

  /* ---------- início: faixa do teste e aviso de vencimento ---------- */
  GP.trialBanner = function () {
    var tl = GP.trialLeft(), l = S.meta.lic;
    if (tl) return '<div class="banner clk' + (tl <= 2 ? ' w' : '') + '" data-go="planos">' + ic('lock') + '<span class="sp"><b>Teste pro: ' + (tl === 1 ? 'último dia' : 'faltam ' + tl + ' dias') + '.</b> ' + (tl <= 2 ? 'Assine pra não perder o raio-x e a análise completa.' : 'Tudo liberado até lá.') + '</span>' + ic('chev') + '</div>';
    if (GP.paid() && l && l.until) { var dl = Math.ceil((Date.parse(l.until) - Date.now()) / 864e5); if (dl <= 5) return '<div class="banner w clk" data-go="planos">' + ic('warn') + '<span class="sp"><b>Seu pro vence em ' + dl + (dl === 1 ? ' dia' : ' dias') + '.</b> Renove no WhatsApp pra continuar com tudo.</span>' + ic('chev') + '</div>'; return ''; }
    if (!GP.paid() && S.meta.licOld) return '<div class="banner clk" data-go="planos">' + ic('lock') + '<span class="sp"><b>Seu pro venceu.</b> Renove pra voltar a ver o replay do raio-x.</span>' + ic('chev') + '</div>';
    return '';
  };

  /* ---------- análise: recortes travados aparecem borrados, não somem ---------- */
  var anAfterOrig = GP.after.analise;
  GP.after.analise = function () {
    if (anAfterOrig) anAfterOrig();
    if (GP.tem('analiseFull')) return;
    GP.$$('#view .pro-an').forEach(function (c) { if (!c || c.querySelector('.lk-ov')) return; c.classList.add('locked'); var o = document.createElement('button'); o.type = 'button'; o.className = 'lk-ov'; o.dataset.act = 'pwOpen'; o.dataset.f = 'analiseFull'; o.innerHTML = ic('lock') + '<b>recurso pro</b><span class="sm">toque pra ver</span>'; c.appendChild(o); });
  };

  /* ---------- config: plano e códigos ---------- */
  var cfgOrig = GP.views.config;
  GP.views.config = function () {
    var out = cfgOrig(), mark = '<h2>' + GPI.t('plano') + '</h2>', at = out.indexOf(mark);
    if (at < 0) return out;
    var end = out.indexOf('</div>', at + mark.length) + 6;
    var row = function (act, a, b) { return '<button type="button" class="row" style="width:100%;text-align:left" data-act="' + act + '"><span class="t"><b>' + esc(a) + '</b><small>' + esc(b) + '</small></span>' + ic('chev') + '</button>'; };
    var blk = mark + '<div class="card">' + row('goPlanos', 'plano ' + GP.planName(), GP.isPro() ? 'todos os recursos liberados' : 'veja o que o pro libera') + (GP.paid() ? '' : row('redeemSheet', 'ativar código', 'cole o código que chegou depois do Pix')) + (S.owner ? row('licAdmin', 'códigos de ativação', 'gerar e revogar (só você vê)') : '') + '</div>';
    return out.slice(0, at) + blk + out.slice(end);
  };

  /* ---------- novas contas ganham a oferta do teste depois do início guiado; licença conferida ao abrir ---------- */
  var renderOrig = GP.render, checked = false;
  GP.render = function () {
    if (S.ready && S.meta) {
      if (!checked) { checked = true; setTimeout(recheck, 1500); }
      if (S.meta.onb === 2 && !GP.paid() && !S.meta.trialEnd && !S.meta.trialOffer) { S.meta.trialOffer = 1; GP.saveMeta(); setTimeout(function () { GP.paywall('_'); }, 1200); }
    }
    return renderOrig.apply(this, arguments);
  };
})();
