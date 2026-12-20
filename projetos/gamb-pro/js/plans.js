/* gamb· pro — planos pagos: teste de 7 dias, paywall por recurso, página de planos que vende */
(function () {
  'use strict';
  var C = GPC, GP = window.GP, S = GP.S, UI = GP.UI, esc = GP.esc, ic = GP.ic;
  var PRICE = { mes: 19.90, ano: 167.00 };
  var WA = 'https://wa.me/5538999980891?text=';
  UI.bill = UI.bill || 'ano';

  /* ---------- plano efetivo: pro pago ou teste ativo ---------- */
  GP.trialLeft = function () { var m = S.meta; if (!m || !m.trialEnd || m.plan === 'pro') return 0; var d = (Date.parse(m.trialEnd) - Date.now()) / 864e5; return d > 0 ? Math.ceil(d) : 0; };
  GP.isPro = function () { return !!(S.meta && (S.meta.plan === 'pro' || GP.trialLeft() > 0)); };
  GP.trialUsed = function () { return !!(S.meta && S.meta.trialEnd); };
  GP.startTrial = function () { if (GP.trialUsed()) return false; S.meta.trialEnd = new Date(Date.now() + 7 * 864e5).toISOString(); GP.saveMeta(); return true; };

  /* ---------- o que cada recurso entrega (texto do paywall) ---------- */
  var FEAT = {
    casasIlim: ['Todas as suas casas num lugar só', 'No grátis cabem 2 casas. No pro você cadastra quantas quiser e vê a banca somada, sem planilha paralela.'],
    print: ['Lance a aposta com um print', 'Tira print do bilhete e a IA preenche evento, mercado, odd e stake. Você só confere e salva.'],
    voz: ['Lance a aposta falando', 'Fala "Vitality ML 1.72, 2% da banca" e pronto: a IA monta o registro pra você.'],
    agente: ['O Claude lança por você', 'Peça pro Claude ler o histórico da casa e deixar as apostas como rascunho. Você só aprova.'],
    analiseFull: ['Descubra onde você ganha e onde perde', 'Yield por esporte, campeonato, mercado e faixa de odd, acerto real contra o implícito e drawdown. É aqui que a banca para de vazar.'],
    perLong: ['Veja o seu histórico inteiro', 'Semestre, ano e período personalizado pra enxergar padrão de verdade, não só a semana boa ou ruim.'],
    gradeValor: ['Os mercados com valor da grade', 'Em cada jogo, o mercado em que a chance estimada passa a da odd, com a odd mínima pra entrar.'],
    alertas: ['Alertas antes do estrago', 'Aviso de sequência de reds, stake acima do padrão, exposição alta e stop do dia batido.'],
    metas: ['Metas que seguram a disciplina', 'Meta semanal e mensal com barra de progresso. Bateu, para. Simples assim.'],
    pdf: ['Relatório em PDF', 'O seu mês inteiro num PDF limpo pra guardar, comparar ou mandar pra quem você quiser.'],
    notif: ['Lembretes do planner', 'Aviso na hora certa pra revisar o plano do dia antes de abrir a casa.'],
    _: ['Desbloqueie o gamb· pro', 'Análise completa, grade com valor, IA pra lançar apostas, alertas, metas e relatórios.']
  };
  function money(v) { return GP.money(v); }
  function perMonth() { return UI.bill === 'ano' ? PRICE.ano / 12 : PRICE.mes; }

  GP.paywall = function (feat) {
    var f = FEAT[feat] || FEAT._, canTrial = !GP.trialUsed() && !(S.meta && S.meta.plan === 'pro');
    var h = '<div class="pw-hero"><span class="lock" style="font-size:12px">' + ic('lock', 'width:12px;height:12px') + 'recurso pro</span><h3 style="font:600 24px/1.15 Outfit;letter-spacing:-.02em;margin:14px 0 8px">' + esc(f[0]) + '</h3><p class="sm" style="font-size:14.5px;line-height:1.5;margin:0">' + esc(f[1]) + '</p></div>';
    h += '<div class="pw-price"><div><div class="lbl">pro anual</div><div style="font:600 30px/1 Outfit;letter-spacing:-.03em;margin-top:4px">' + money(PRICE.ano / 12) + '<span class="sm" style="font-size:13px">/mês</span></div><div class="sm">cobrado ' + money(PRICE.ano) + ' por ano · ou ' + money(PRICE.mes) + ' no mensal</div></div><span class="chip-g">−30%</span></div>';
    h += '<p class="sm" style="margin:12px 2px 16px">Uma red de R$ 50 evitada já paga quase 4 meses de pro.</p>';
    h += canTrial ? '<button class="btn w" type="button" data-act="pwTrial" style="height:52px;font-size:16px">testar 7 dias grátis</button><p class="sm" style="text-align:center;margin:8px 0 4px">sem cartão, sem compromisso</p>' : '<a class="btn w" href="' + WA + encodeURIComponent('Oi André! Quero assinar o gamb· pro (anual).') + '" target="_blank" rel="noopener" style="height:52px;font-size:16px;text-decoration:none">assinar o pro</a>';
    h += '<button class="btn tx w" type="button" data-act="pwPlans" style="margin-top:6px">ver tudo que o pro libera</button>';
    GP.sheet(h);
  };

  /* ---------- página de planos ---------- */
  var ROWS = [
    ['Casas', 'até 2', 'ilimitadas'], ['Registro rápido e completo', '✓', '✓'], ['Caixa, banca e saldo por casa', '✓', '✓'], ['Início com resumo do mês', '✓', '✓'], ['Planner e stop do dia', '✓', '✓'], ['Grade: jogos, forma e campanha', '✓', '✓'],
    ['Lançar por print e por voz (IA)', '—', '✓'], ['Claude lança como rascunho', '—', '✓'], ['Análise completa por recorte', '—', '✓'], ['Acerto real x implícito e drawdown', '—', '✓'], ['Semestre, ano e período livre', '—', '✓'], ['Grade com mercados de valor', '—', '✓'], ['Alertas e metas', '—', '✓'], ['Relatório PDF', '—', '✓']
  ];
  var FAQ = [
    ['Preciso pôr cartão pro teste?', 'Não. São 7 dias com tudo liberado. Depois, se não assinar, o app volta pro grátis e nada do que você lançou se perde.'],
    ['O gamb· aposta por mim?', 'Não. Ele registra, organiza e mostra os números. A decisão e o dinheiro continuam com você, na sua casa de apostas.'],
    ['Funciona com qualquer casa?', 'Sim. Você cadastra as casas que usa (Stake, Thunderpick, Betano, qualquer uma), com a moeda de cada uma.'],
    ['Posso cancelar quando quiser?', 'Pode. No mensal, cancela e não renova. No anual, o acesso vale até o fim do período pago.'],
    ['Meus dados ficam seguros?', 'Ficam salvos na nuvem, ligados à sua conta, e só você vê. Dá pra copiar um backup a qualquer hora.']
  ];
  GP.views.planos = function () {
    var pro = GP.isPro(), paid = S.meta.plan === 'pro', tl = GP.trialLeft(), canTrial = !GP.trialUsed() && !paid;
    var h = '<div class="hd"><div><h1>planos</h1><div class="sub">' + (paid ? 'você é pro · tudo liberado' : tl ? 'teste pro · faltam ' + tl + (tl === 1 ? ' dia' : ' dias') : 'você está no grátis') + '</div></div></div>';
    h += '<div class="card rv pl-hero"><div class="pl-glow"></div><div style="position:relative"><span class="lock">' + ic('lock', 'width:12px;height:12px') + 'gamb· pro</span><div style="font:600 clamp(28px,5vw,44px)/1.05 Outfit;letter-spacing:-.035em;margin:14px 0 10px;max-width:620px">Aposte com método, não no impulso.</div><p style="margin:0;max-width:560px;font-size:15.5px;line-height:1.55;opacity:.9">Quem perde dinheiro em aposta quase nunca perde por falta de palpite: perde por não saber onde está vazando. O pro mostra exatamente isso, e te segura quando a vontade é recuperar.</p></div></div>';
    h += '<div style="display:flex;justify-content:center;margin:22px 0 16px"><div class="seg gl" style="width:260px"><span class="glider"></span><button type="button" data-act="bill" data-v="mes" aria-pressed="' + (UI.bill === 'mes') + '">mensal</button><button type="button" data-act="bill" data-v="ano" aria-pressed="' + (UI.bill === 'ano') + '">anual · −30%</button></div></div>';
    h += '<div class="plg">';
    h += '<div class="card rv plc"><div class="ct">grátis</div><div class="cs">pra começar a organizar</div><div class="plp">R$ 0</div><div class="sm">pra sempre</div><ul>' + ['Até 2 casas', 'Registro e caixa completos', 'Início, planner e grade', 'Resumo do mês'].map(function (x) { return '<li>' + ic('check', 'width:16px;height:16px') + x + '</li>'; }).join('') + '</ul>' + (pro ? '' : '<div class="btn s2 w" style="pointer-events:none">seu plano atual</div>') + '</div>';
    h += '<div class="card rv plc hot"><span class="pltag">mais escolhido</span><div class="ct">pro</div><div class="cs">pra parar de vazar banca</div><div class="plp">' + money(perMonth()) + '<span>/mês</span></div><div class="sm">' + (UI.bill === 'ano' ? 'cobrado ' + money(PRICE.ano) + ' por ano · economiza ' + money(PRICE.mes * 12 - PRICE.ano) : 'cobrado todo mês, cancele quando quiser') + '</div><ul>' + ['Tudo do grátis', 'Análise completa e drawdown', 'Grade com mercados de valor', 'Print, voz e Claude lançando por você', 'Alertas, metas e relatório PDF', 'Casas ilimitadas'].map(function (x) { return '<li>' + ic('check', 'width:16px;height:16px') + x + '</li>'; }).join('') + '</ul>' +
      (paid ? '<div class="btn w" style="pointer-events:none">você é pro ✓</div>' : canTrial ? '<button class="btn w" type="button" data-act="pwTrial">testar 7 dias grátis</button><div class="sm" style="text-align:center;margin-top:8px">sem cartão</div>' : '<a class="btn w" style="text-decoration:none" target="_blank" rel="noopener" href="' + WA + encodeURIComponent('Oi André! Quero assinar o gamb· pro (' + (UI.bill === 'ano' ? 'anual' : 'mensal') + ').') + '">assinar o pro</a>') + '</div>';
    h += '</div>';
    h += '<div class="card rv" style="margin-top:18px;display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">' + [['trend', 'Uma red evitada paga meses', 'Um stake de R$ 50 que você deixou de fazer no tilt cobre quase 4 meses do anual.'], ['target', 'Número, não sensação', 'Acerto real contra o que a odd prometia. Você descobre se tem vantagem ou se deu sorte.'], ['shield', 'Disciplina no automático', 'Stop do dia, limite de entradas e alerta de sequência pra você não entrar no modo recuperar.']].map(function (x) { return '<div><div class="ki" style="width:42px;height:42px;border-radius:13px;background:var(--accs);color:var(--acc);display:flex;align-items:center;justify-content:center">' + ic(x[0]) + '</div><div style="font-weight:600;margin-top:10px">' + x[1] + '</div><div class="sm" style="margin-top:3px;line-height:1.45">' + x[2] + '</div></div>'; }).join('') + '</div>';
    h += '<h2>grátis x pro</h2><div class="card rv" style="padding:0;overflow:hidden"><div style="display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,.6fr) minmax(0,.6fr);font-size:14px"><div style="padding:14px;font-weight:600">recurso</div><div style="padding:14px;font-weight:600;text-align:center">grátis</div><div style="padding:14px;font-weight:600;text-align:center;background:var(--accs);color:var(--acc)">pro</div>' +
      ROWS.map(function (r) { return '<div style="padding:11px 14px;border-top:1px solid var(--ln)">' + esc(r[0]) + '</div><div style="padding:11px 6px;border-top:1px solid var(--ln);text-align:center;color:var(--mut)">' + esc(r[1]) + '</div><div style="padding:11px 6px;border-top:1px solid var(--ln);text-align:center;font-weight:600;background:var(--accs);color:var(--acc)">' + esc(r[2]) + '</div>'; }).join('') + '</div></div>';
    h += '<h2>perguntas</h2><div class="card rv">' + FAQ.map(function (q) { return '<details class="faq"><summary>' + esc(q[0]) + ic('chev', 'width:18px;height:18px') + '</summary><p class="sm">' + esc(q[1]) + '</p></details>'; }).join('') + '</div>';
    h += '<p class="sm" style="text-align:center;margin:22px 0 4px">Aposta envolve risco de perda. O gamb· organiza e mostra números; não garante resultado. Proibido para menores de 18 anos.</p>';
    h += '<p style="text-align:center;margin:0">' + (paid ? '<button class="btn tx sm2" type="button" data-act="setPlan" data-v="free">ver como fica o grátis</button>' : '<a class="btn tx sm2" style="text-decoration:none" target="_blank" rel="noopener" href="' + WA + encodeURIComponent('Oi André! Já paguei o gamb· pro e quero ativar na minha conta.') + '">já paguei, quero ativar</a>') + '</p>';
    return h;
  };
  GP.after.planos = function () { if (GP.fx) GP.fx.glideAll(); };

  Object.assign(GP.acts, {
    bill: function (el) { UI.bill = el.dataset.v; GP.render(); },
    pwTrial: function () { if (GP.startTrial()) { GP.close(); GP.render(); GP.toast('Teste pro ativado: 7 dias com tudo liberado.'); } else GP.toast('O teste já foi usado nesta conta.'); },
    pwPlans: function () { GP.close(); GP.go('planos'); },
    goPlanos: function () { GP.go('planos'); },
    setPlan: function (el) { S.meta.plan = el.dataset.v; GP.saveMeta(); GP.render(); GP.toast(el.dataset.v === 'pro' ? 'Plano pro.' : 'Vendo como grátis.'); }
  });

  /* ---------- início: faixa do teste e vitrine do pro pra quem está no grátis ---------- */
  var homeOrig = GP.views.inicio;
  GP.views.inicio = function () {
    var out = homeOrig(), tl = GP.trialLeft(), extra = '';
    if (tl) extra = '<div class="banner clk" data-go="planos">' + ic('lock') + '<span class="sp"><b>Teste pro ativo:</b> faltam ' + tl + (tl === 1 ? ' dia' : ' dias') + '. Tudo liberado até lá.</span>' + ic('chev') + '</div>';
    else if (!GP.isPro()) extra = '<div class="card clk pro-tease" data-act="pwOpen" data-f="analiseFull"><div class="pt-blur"><div class="kp" style="gap:10px"><div class="pt-k">futebol · yield<br><b>+14,2%</b></div><div class="pt-k">odd 1,70–2,00<br><b>+21%</b></div><div class="pt-k">múltiplas<br><b>−18%</b></div><div class="pt-k">tilt pós-red<br><b>3x/mês</b></div></div></div><div class="pt-cta"><span class="lock">' + ic('lock', 'width:12px;height:12px') + 'pro</span><b>Onde a sua banca está vazando?</b><span class="sm">' + (GP.trialUsed() ? 'Assine e veja os seus números por recorte' : 'Teste 7 dias grátis e veja os seus números por recorte') + '</span></div></div>';
    if (!extra) return out;
    var at = out.indexOf('<div class="dash">');
    return at >= 0 ? out.slice(0, at) + extra + out.slice(at) : out + extra;
  };
  GP.acts.pwOpen = function (el) { GP.paywall(el.dataset.f); };

  /* ---------- análise: recortes travados aparecem borrados, não somem ---------- */
  var anAfterOrig = GP.after.analise;
  GP.after.analise = function () {
    if (anAfterOrig) anAfterOrig();
    if (GP.tem('analiseFull')) return;
    GP.$$('#view .rings, #view .bub').forEach(function (el) { var c = el.closest('.card'); if (!c || c.querySelector('.lk-ov')) return; c.classList.add('locked'); var o = document.createElement('button'); o.type = 'button'; o.className = 'lk-ov'; o.dataset.act = 'pwOpen'; o.dataset.f = 'analiseFull'; o.innerHTML = '<span class="lock">' + ic('lock', 'width:12px;height:12px') + 'pro</span><b>Libere este recorte</b>'; c.appendChild(o); });
  };

  /* ---------- novas contas ganham o teste depois do início guiado ---------- */
  var renderOrig = GP.render;
  GP.render = function () {
    if (S.ready && S.meta && S.meta.onb === 2 && S.meta.plan === 'free' && !S.meta.trialEnd && !S.meta.trialOffer) { S.meta.trialOffer = 1; GP.saveMeta(); setTimeout(function () { GP.paywall('_'); }, 1200); }
    return renderOrig.apply(this, arguments);
  };
})();
