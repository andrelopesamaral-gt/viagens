/* gamb· pro — base: estado, dados na nuvem, utilidades, navegação, início, apostas e formulários */
(function () {
  'use strict';
  var C = GPC, I = GPI, t = I.t;
  var GP = window.GP = { views: {} };

  /* ---------- ícones ---------- */
  var ICO = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    tiles: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    bars: '<path d="M4 19V9M10 19V5M16 19v-7M21 19H3"/>',
    trend: '<path d="m3 17 6-6 4 4 8-8M14 7h7v7"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".6"/>',
    coin: '<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    shield: '<path d="M12 3l7 3v6c0 5-3 8-7 9-4-1-7-4-7-9V6z"/>',
    dd: '<path d="M3 3v18h18"/><path d="m7 8 4 4 3-3 5 6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    grade: '<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4"/>',
    dots: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
    plan: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="m9 12 2 2 4-4"/>',
    wallet: '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    cam: '<path d="M14.5 4h-5L7.5 7H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1h-3.5z"/><circle cx="12" cy="13" r="3.5"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>',
    chev: '<path d="m9 6 6 6-6 6"/>', chevL: '<path d="m15 6-6 6 6 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z"/>',
    down: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>', filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    warn: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>', edit: '<path d="M4 20h4L20 8l-4-4L4 16z"/>',
    chat: '<path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"/>',
    check: '<path d="m5 12 5 5 9-10"/>', up: '<path d="M12 19V5M5 12l7-7 7 7"/>'
  };
  GP.ic = function (n, st) { return '<svg class="ico" viewBox="0 0 24 24"' + (st ? ' style="' + st + '"' : '') + '>' + (ICO[n] || '') + '</svg>'; };
  var ic = GP.ic;

  /* ---------- catálogos ---------- */
  GP.SPORTS = [['cs2', 'CS2'], ['futebol', 'Futebol'], ['nba', 'NBA'], ['nfl', 'NFL'], ['tenis', 'Tênis']];
  GP.SPN = { cs2: 'CS2', futebol: 'Futebol', nba: 'NBA', nfl: 'NFL', tenis: 'Tênis' };
  GP.MARKETS = {
    futebol: ['Resultado final (1X2)', 'Dupla chance', 'Empate anula', 'Ambas marcam', 'Total de gols', 'Gols do time', 'Handicap asiático', 'Handicap europeu', 'Escanteios', 'Cartões', 'Resultado do 1º tempo', 'Gols no 1º tempo', 'Jogador marca', 'Finalizações do jogador', 'Placar exato'],
    cs2: ['Vencedor da partida', 'Handicap de mapas', 'Total de mapas', 'Vencedor do mapa', 'Handicap de rounds (mapa)', 'Total de rounds (mapa)', 'Kills do jogador (mapa)', 'Kills do jogador (série)', 'Pistol round', 'Primeiro a X rounds'],
    nba: ['Moneyline', 'Handicap (spread)', 'Total de pontos', 'Pontos do time', 'Pontos do jogador', 'Rebotes do jogador', 'Assistências do jogador', 'PRA do jogador', '3 pontos do jogador', 'Duplo-duplo do jogador', 'Resultado do 1º tempo', 'Total do 1º quarto'],
    nfl: ['Moneyline', 'Handicap (spread)', 'Total de pontos', 'Pontos do time', 'Jardas de passe do jogador', 'Jardas corridas do jogador', 'Jardas recebidas do jogador', 'Recepções do jogador', 'Touchdown a qualquer momento', 'Passes para TD do jogador', 'Resultado do 1º tempo'],
    tenis: ['Vencedor', 'Handicap de games', 'Total de games', 'Handicap de sets', 'Total de sets', 'Vencedor do set', 'Placar exato (sets)', 'Total de aces do jogador', 'Haverá tie-break']
  };
  GP.COMPS = {
    futebol: ['Premier League', 'La Liga', 'Serie A', 'Bundesliga', 'Ligue 1', 'Champions League', 'Europa League', 'Libertadores', 'Sul-Americana', 'Brasileirão Série A', 'Copa do Brasil'],
    cs2: ['Major', 'IEM', 'BLAST Premier', 'ESL Pro League', 'PGL', 'StarSeries', 'Esports World Cup'],
    nba: ['NBA'], nfl: ['NFL'],
    tenis: ['Australian Open', 'Roland Garros', 'Wimbledon', 'US Open', 'ATP Masters 1000', 'WTA 1000', 'ATP Finals', 'WTA Finals']
  };
  GP.CURS = ['BRL', 'USD', 'EUR', 'GBP', 'ARS', 'CLP', 'COP', 'MXN', 'PEN', 'CAD', 'JPY', 'KRW', 'INR', 'IDR', 'PHP', 'VND', 'TRY', 'PLN', 'NGN', 'CNY'];
  GP.CRYPTO = ['USDT', 'USDC', 'BTC', 'ETH', 'LTC', 'SOL', 'TRX', 'BNB', 'XRP', 'DOGE'];
  GP.TZS = ['America/Sao_Paulo', 'America/Manaus', 'America/Fortaleza', 'America/Noronha', 'America/Rio_Branco', 'Europe/Lisbon', 'America/New_York', 'UTC'];
  GP.STATUS = C.ST;
  GP.CASHT = [['dep', 'deposito'], ['saq', 'saque'], ['bon', 'bonus'], ['fbr', 'fbRecebida'], ['aj', 'ajuste'], ['ini', 'depInicial']];
  GP.COLORS = ['#62C4F4', '#FF5F1F', '#1FA2FF', '#FF2D87', '#16A34A', '#7C3AED', '#F59E0B', '#0EA5E9', '#13141B', '#E11D48'];

  /* ---------- estado ---------- */
  var S = GP.S = { db: null, uid: null, local: false, ready: false, meta: null, months: {}, drafts: [], grade: null, gradeErr: false, user: null, sample: null, dict: null, dl: null, owner: false };
  var UI = GP.UI = { route: 'inicio', homeMore: false, aTab: 'pend', q: '', f: { per: 'tudo', h: '', sp: '', tp: '', live: '', st: '' }, an: { per: 'mensal', from: '', to: '', dim: 'sp', val: 'profit', f: {} }, gr: { sp: '', day: 'hoje' }, pl: { off: 0 }, cx: { h: '', t: '' } };

  function defMeta() {
    return {
      v: 2, cur: 'BRL', lang: 'pt-BR', tz: 'America/Sao_Paulo', theme: 'auto', plan: 'free', onb: 0, houseList: [], cash: [],
      stakePad: 2, stopDia: 5, stopSem: 10, limPad: 4, esportes: ['cs2', 'futebol', 'nba', 'nfl', 'tenis'],
      alerts: { reds: { on: 1, n: 3 }, stake: { on: 1, n: 3 }, exp: { on: 1, n: 10 }, lim: { on: 1 } },
      goals: { sem: { on: 0, tipo: 'pct', v: 5 }, mes: { on: 0, tipo: 'pct', v: 15 } },
      planner: {}, reminders: [
        { id: 'r1', txt: 'Stake de 1–2% da banca', on: 1 }, { id: 'r2', txt: 'Bateu o stop, encerra o dia', on: 1 },
        { id: 'r3', txt: 'Escolha os jogos na véspera', on: 1 }, { id: 'r4', txt: 'Menos tempo de tela: entra, registra, sai', on: 1 }],
      notifHora: '21:00', seen: {}
    };
  }
  function sigla(label) {
    var l = String(label || '').toLowerCase();
    if (l.indexOf('stake') === 0) return 'STK'; if (l.indexOf('thunder') === 0) return 'TPK'; if (l.indexOf('roobet') === 0) return 'ROO';
    return String(label || 'CAS').replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase().padEnd(3, 'X');
  }
  GP.sigla = sigla;
  function migrate(m) {
    var d = defMeta();
    if (!m) return d;
    if (m.v === 2) { Object.keys(d).forEach(function (k) { if (m[k] == null) m[k] = d[k]; }); return m; }
    /* v1 → v2 */
    var n = d; n.cur = m.cur || 'BRL'; n.onb = 0; n.legacy = { stake: m.stake };
    n.houseList = (m.houseList || []).map(function (h) { return { id: h.id, label: h.label, sigla: sigla(h.label), color: h.color || '#1FA2FF', arch: 0 }; });
    var hs = m.houses || {};
    Object.keys(hs).forEach(function (id) {
      var h = hs[id] || {};
      if (+h.initial) n.cash.push({ id: uid('c'), t: 'ini', h: id, v: +h.initial, at: new Date().toISOString(), note: 'migrado' });
      (h.txns || []).forEach(function (x) {
        var tp = /saq|with/i.test(x.type || x.t || '') ? 'saq' : /bon/i.test(x.type || x.t || '') ? 'bon' : 'dep';
        n.cash.push({ id: uid('c'), t: tp, h: id, v: Math.abs(+x.amount || +x.v || 0), at: x.at || x.date || new Date().toISOString(), cv: x.crypto || null, cm: x.coin || null, note: x.note || '' });
      });
    });
    return n;
  }

  /* ---------- utilidades ---------- */
  function uid(p) { return (p || 'b') + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  GP.uid = uid;
  var esc = GP.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  GP.$ = function (s, r) { return (r || document).querySelector(s); };
  GP.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function locale() { return S.meta && S.meta.lang === 'en' ? 'en-US' : S.meta && S.meta.lang === 'es' ? 'es-ES' : 'pt-BR'; }
  GP.locale = locale;
  GP.tz = function () { return (S.meta && S.meta.tz) || 'America/Sao_Paulo'; };
  GP.money = function (v, sign) {
    var c = (S.meta && S.meta.cur) || 'BRL', s;
    try { s = new Intl.NumberFormat(locale(), { style: 'currency', currency: c, minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Math.abs(v || 0)); }
    catch (e) { s = c + ' ' + Math.abs(v || 0).toFixed(2); }
    if (v < -0.004) return '−' + s; if (sign && v > 0.004) return '+' + s; return s;
  };
  GP.pct = function (v, sign, d) { var s = Math.abs(v || 0).toFixed(d == null ? 1 : d).replace('.', locale() === 'en-US' ? '.' : ',') + '%'; if (v < -0.0004) return '−' + s; if (sign && v > 0.0004) return '+' + s; return s; };
  GP.n2 = function (v, d) { return (+v || 0).toFixed(d == null ? 2 : d).replace('.', locale() === 'en-US' ? '.' : ','); };
  GP.cls = function (v) { return v > 0.004 ? 'pos' : v < -0.004 ? 'neg' : ''; };
  GP.parseNum = function (s) { s = String(s == null ? '' : s).trim(); if (!s) return NaN; if (s.indexOf(',') >= 0) s = s.replace(/\./g, '').replace(',', '.'); return parseFloat(s); };
  GP.today = function () { return C.dayKey(new Date().toISOString(), GP.tz()); };
  GP.dk = function (iso) { return iso ? C.dayKey(iso, GP.tz()) : ''; };
  GP.addDays = function (dkey, n) { var d = new Date(dkey + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  GP.weekStart = function (dkey) { var d = new Date(dkey + 'T12:00:00Z'), w = (d.getUTCDay() + 6) % 7; return GP.addDays(dkey, -w); };
  GP.fdt = function (iso, o) { try { return new Intl.DateTimeFormat(locale(), Object.assign({ timeZone: GP.tz() }, o || { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })).format(new Date(iso)); } catch (e) { return iso; } };
  GP.fday = function (dkey, o) { try { return new Intl.DateTimeFormat(locale(), Object.assign({ timeZone: 'UTC' }, o || { weekday: 'short', day: '2-digit', month: '2-digit' })).format(new Date(dkey + 'T12:00:00Z')); } catch (e) { return dkey; } };
  /* datetime-local <-> ISO no fuso do usuário */
  GP.toLocalInput = function (iso) { var p = C.localParts(iso || new Date().toISOString(), GP.tz()); return p.year + '-' + p.month + '-' + p.day + 'T' + p.hour + ':' + p.minute; };
  GP.fromLocalInput = function (v) {
    if (!v) return new Date().toISOString();
    var guess = new Date(v + ':00Z'), p = C.localParts(guess.toISOString(), GP.tz());
    var shown = new Date(p.year + '-' + p.month + '-' + p.day + 'T' + p.hour + ':' + p.minute + ':00Z');
    return new Date(guess.getTime() - (shown - guess)).toISOString();
  };
  GP.toast = function (m, ms) { var e = GP.$('#toast'); e.textContent = m; e.hidden = false; clearTimeout(GP.toast.t); GP.toast.t = setTimeout(function () { e.hidden = true; }, ms || 2600); };
  GP.house = function (id) { return (S.meta.houseList || []).filter(function (h) { return h.id === id; })[0] || { id: id, label: id || '—', sigla: 'CAS', color: '#8A919E' }; };
  GP.houses = function (all) { return (S.meta.houseList || []).filter(function (h) { return all || !h.arch; }); };
  GP.isPro = function () { return S.meta && S.meta.plan === 'pro'; };
  var FEAT_PRO = { casasIlim: 1, print: 1, voz: 1, agente: 1, analiseFull: 1, gradeValor: 1, alertas: 1, metas: 1, pdf: 1, notif: 1, perLong: 1 };
  GP.tem = function (r) { return GP.isPro() || !FEAT_PRO[r]; };
  GP.lockTag = function () { return '<span class="lock">' + ic('lock', 'width:12px;height:12px') + 'pro</span>'; };

  /* ---------- apostas: acesso ---------- */
  GP.bets = function () { var o = []; Object.keys(S.months).forEach(function (k) { (S.months[k].entries || []).forEach(function (b) { o.push(b); }); }); return o; };
  GP.bet = function (id) { return GP.bets().filter(function (b) { return b.id === id; })[0] || null; };
  GP.bank = function (h) { return C.bank(GP.bets(), S.meta.cash, h); };
  function mkey(iso) { return GP.dk(iso).slice(0, 7); }

  /* ---------- persistência ---------- */
  var LKEY = 'gp2_local_v1';
  function base() { return 'ge/' + S.uid; }
  var wq = {};
  function queueWrite(path, data) {
    if (S.local) { saveLocal(); return Promise.resolve(); }
    var q = wq[path] || (wq[path] = { busy: false, next: null });
    q.next = data;
    if (q.busy) return Promise.resolve();
    function run() {
      if (!q.next) { q.busy = false; return; }
      var d = q.next; q.next = null; q.busy = true;
      S.db.doc(path).set(d).then(run, function (e) { q.busy = false; GP.toast('Não salvou na nuvem: ' + (e && e.message || 'erro') + '. Tente de novo.', 4000); });
    }
    run(); return Promise.resolve();
  }
  function saveLocal() { try { localStorage.setItem(LKEY, JSON.stringify({ meta: S.meta, months: S.months, drafts: S.drafts })); } catch (e) { } }
  var mt = null;
  GP.saveMeta = function () { clearTimeout(mt); mt = setTimeout(function () { queueWrite(base(), JSON.parse(JSON.stringify(S.meta))); }, 300); };
  GP.saveMonth = function (k) { var m = S.months[k] || { entries: [] }; queueWrite(base() + '/m/' + k, { entries: JSON.parse(JSON.stringify(m.entries)) }); };
  GP.saveDrafts = function () { queueWrite(base() + '/x/drafts', { items: JSON.parse(JSON.stringify(S.drafts)) }); };
  GP.putBet = function (b) {
    var old = GP.bet(b.id), k = mkey(b.at);
    if (old) {
      var ok = mkey(old.at);
      if (ok !== k) { S.months[ok].entries = S.months[ok].entries.filter(function (x) { return x.id !== b.id; }); GP.saveMonth(ok); }
      else { S.months[k].entries = S.months[k].entries.map(function (x) { return x.id === b.id ? b : x; }); GP.saveMonth(k); return; }
    }
    S.months[k] = S.months[k] || { entries: [] };
    S.months[k].entries.push(b); GP.saveMonth(k);
  };
  GP.delBet = function (id) { var b = GP.bet(id); if (!b) return; var k = mkey(b.at); S.months[k].entries = S.months[k].entries.filter(function (x) { return x.id !== id; }); GP.saveMonth(k); };

  function withTimeout(p, ms) { return Promise.race([p, new Promise(function (r) { setTimeout(function () { r(null); }, ms); })]); }
  GP.boot = function () {
    applyTheme('auto'); renderNav(); route();
    var hasClaude = !!(window.claude && window.claude.use);
    var go = hasClaude ? withTimeout(window.claude.use('user'), 12000) : Promise.resolve(null);
    go.then(function (user) {
      if (!user) return startLocal();
      S.user = user; try { var un = user.name || user.displayName; un = typeof un === 'function' ? un.call(user) : un; Promise.resolve(un).then(function (v) { if (typeof v === 'string' && v.trim()) { S.userName = v; renderNav(); } }, function () { }); } catch (e) { }
      return Promise.all([window.claude.use('db'), user.id(), user.isOwner ? user.isOwner() : false]).then(function (r) {
        if (!r[0] || !r[1]) return startLocal();
        S.db = r[0]; S.uid = r[1]; S.owner = !!r[2];
        return loadCloud();
      });
    }).catch(function () { startLocal(); });
    if (hasClaude) {
      window.claude.use('sample').then(function (x) { S.sample = x; }).catch(function () { });
      window.claude.use('dictation').then(function (x) { S.dict = x; }).catch(function () { });
      window.claude.use('downloads').then(function (x) { S.dl = x; }).catch(function () { });
    }
    loadGrade();
  };
  function startLocal() {
    S.local = true; var d = null;
    try { d = JSON.parse(localStorage.getItem(LKEY) || 'null'); } catch (e) { }
    S.meta = migrate(d && d.meta); S.months = (d && d.months) || {}; S.drafts = (d && d.drafts) || [];
    ready();
  }
  function loadCloud() {
    var db = S.db, timer = setTimeout(function () { if (!S.ready) GP.toast('A nuvem está demorando. Os dados aparecem assim que chegarem.', 4000); }, 10000);
    return Promise.all([db.doc(base()).get(), db.collection(base() + '/m').get(), db.doc(base() + '/x/drafts').get()]).then(function (r) {
      clearTimeout(timer);
      var meta = r[0].exists ? r[0].data() : null;
      S.meta = migrate(meta ? JSON.parse(JSON.stringify(meta)) : null);
      if (!meta || meta.v !== 2) GP.saveMeta();
      S.months = {};
      (r[1].docs || []).forEach(function (d) { var x = d.data(); S.months[d.id] = { entries: JSON.parse(JSON.stringify(x.entries || [])) }; });
      S.drafts = r[2].exists ? JSON.parse(JSON.stringify(r[2].data().items || [])) : [];
      ready();
      /* sincronização entre aparelhos */
      try {
        db.doc(base()).onSnapshot(function (s) { if (!s.exists || (s.metadata && (s.metadata.hasPendingWrites || s.metadata.fromCache))) return; if (wq[base()] && (wq[base()].busy || wq[base()].next)) return; S.meta = migrate(JSON.parse(JSON.stringify(s.data()))); applyTheme(); GP.render(); });
        db.collection(base() + '/m').onSnapshot(function (s) { if (s.metadata && (s.metadata.hasPendingWrites || s.metadata.fromCache)) return; var busy = Object.keys(wq).some(function (k) { return k.indexOf('/m/') > 0 && (wq[k].busy || wq[k].next); }); if (busy) return; var nm = {}; (s.docs || []).forEach(function (d) { nm[d.id] = { entries: JSON.parse(JSON.stringify(d.data().entries || [])) }; }); S.months = nm; GP.render(); });
        db.doc(base() + '/x/drafts').onSnapshot(function (s) { if (s.metadata && (s.metadata.hasPendingWrites || s.metadata.fromCache)) return; S.drafts = s.exists ? JSON.parse(JSON.stringify(s.data().items || [])) : []; GP.render(); });
      } catch (e) { }
    }, function (e) { clearTimeout(timer); GP.toast('Não consegui abrir seus dados na nuvem. Usando o modo local neste aparelho.', 5000); startLocal(); });
  }
  function ready() {
    S.ready = true; I.lang = S.meta.lang || 'pt-BR'; document.documentElement.lang = I.lang; applyTheme(); renderNav(); GP.render();
    if (GP.splashOut) GP.splashOut(); else { var sp = GP.$('#splash'); sp.classList.add('out'); setTimeout(function () { sp.hidden = true; }, 550); }
    if (S.meta.onb !== 2) setTimeout(function () { GP.onboarding(0); }, 1900);
  }
  function loadGrade() {
    fetch('grade.json', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { S.grade = j; S.gradeErr = false; if (UI.route === 'grade' || UI.route === 'inicio') GP.render(); }, function () { S.gradeErr = true; if (UI.route === 'grade') GP.render(); });
  }
  GP.loadGrade = loadGrade;

  /* ---------- tema ---------- */
  function applyTheme() {
    var th = S.meta ? S.meta.theme : 'auto', r = document.documentElement;
    if (th === 'dark' || th === 'light') r.dataset.mode = th;
    else { var pt = r.getAttribute('data-theme'); if (pt === 'dark' || pt === 'light') r.dataset.mode = pt; else delete r.dataset.mode; }
  }
  GP.applyTheme = applyTheme;
  try { new MutationObserver(function () { applyTheme(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); } catch (e) { }

  /* ---------- navegação ---------- */
  var ROUTES = ['inicio', 'apostas', 'analise', 'grade', 'planner', 'caixa', 'config', 'planos'];
  var NAVI = [['inicio', 'tiles'], ['apostas', 'list'], ['analise', 'bars'], ['grade', 'grade']];
  var MORE = [['planner', 'plan'], ['caixa', 'wallet'], ['config', 'gear'], ['planos', 'star']];
  GP.MARK = '<svg viewBox="0 0 100 110"><path class="mkr" fill-rule="evenodd" d="M50 17a28 28 0 1 1 0 56a28 28 0 1 1 0-56zm0 12.5a15.5 15.5 0 1 0 0 31a15.5 15.5 0 1 0 0-31z"/><path class="mkr" d="M24 86.5L76.5 71.5V87L24 102z"/><circle class="mkd" cx="80" cy="18" r="7.2"/></svg>';
  GP.logoHTML = function (pro) { return '<span class="mk">' + GP.MARK + '</span>amb' + (pro === false ? '' : '<span class="pr">pro</span>'); };
  function renderNav() {
    var r = UI.route, inMore = MORE.some(function (m) { return m[0] === r; }), al = S.ready ? GP.alerts().length : 0;
    var nb = function (n) { return '<button type="button" data-go="' + n[0] + '" aria-label="' + t(n[0]) + '" aria-current="' + (r === n[0]) + '">' + ic(n[1]) + '</button>'; };
    var fanB = function (a, i, l) { return '<button type="button" data-act="' + a + '" aria-label="' + l + '">' + ic(i) + '<span>' + l + '</span></button>'; };
    GP.$('#nav').innerHTML = '<svg class="nbg" preserveAspectRatio="none" aria-hidden="true"><path/></svg>' + nb(NAVI[0]) + nb(NAVI[1]) + '<span></span>' + nb(NAVI[2]) + nb(NAVI[3]) + '<div class="fan">' + fanB('fanNova', 'list', 'rápida') + fanB('fanPrint', 'cam', 'print') + fanB('fanVoz', 'mic', 'voz') + fanB('fanCx', 'wallet', 'caixa') + '</div><button type="button" class="fab" data-act="fanToggle" aria-label="' + t('novaAposta') + '" aria-expanded="false">' + ic('plus') + '</button>';
    if (GP.navShape) GP.navShape();
    GP.$('#tabs').innerHTML = '<span class="glider"></span>' + NAVI.map(function (n) { return '<button type="button" data-go="' + n[0] + '" aria-current="' + (r === n[0]) + '">' + ic(n[1]) + t(n[0]) + '</button>'; }).join('');
    GP.$('#rail').innerHTML = '<button type="button" data-go="inicio" data-tip="' + t('inicio') + '" aria-current="' + (r === 'inicio') + '">' + ic('tiles') + '</button><span class="sep"></span>' + MORE.map(function (n) { return '<button type="button" data-go="' + n[0] + '" data-tip="' + t(n[0]) + '" aria-current="' + (r === n[0]) + '">' + ic(n[1]) + '</button>'; }).join('');
    var bell = ic('bell') + (al ? '<span class="dot">' + al + '</span>' : '');
    ['#topBell', '#mBell'].forEach(function (q) { var e = GP.$(q); if (e) e.innerHTML = bell; });
    ['#topLogo', '#mLogo'].forEach(function (q) { var e = GP.$(q); if (e && !e.innerHTML) e.innerHTML = GP.logoHTML(GP.isPro ? GP.isPro() : true); });
    var nm = S.userName || '', ini = nm ? nm.trim().split(/\s+/).map(function (w) { return w[0]; }).slice(0, 2).join('').toUpperCase() : '';
    ['#topAv', '#mAv'].forEach(function (q) { var e = GP.$(q); if (e) e.innerHTML = ini || ic('user', 'width:18px;height:18px'); });
    GP.$('#fab').hidden = !(r === 'inicio' || r === 'apostas' || r === 'grade');
    GP.$('#fabT').textContent = t('novaAposta').replace('+ ', '');
    if (GP.navFx) GP.navFx();
  }
  GP.renderNav = renderNav;
  function route() { var h = (location.hash || '').slice(1); UI.route = ROUTES.indexOf(h) >= 0 ? h : 'inicio'; renderNav(); GP.render(); }
  window.addEventListener('hashchange', route);
  GP.go = function (r) { if (location.hash.slice(1) === r) { UI.route = r; renderNav(); GP.render(); } else location.hash = r; window.scrollTo(0, 0); };
  GP.render = function () {
    var v = GP.$('#view');
    if (!S.ready) { v.innerHTML = '<div class="hd"><h1>' + t(UI.route) + '</h1></div><div class="grid"><div class="card skel" style="height:150px;grid-column:1/-1"></div><div class="card skel" style="height:110px"></div><div class="card skel" style="height:110px"></div></div>'; return; }
    var fn = GP.views[UI.route] || GP.views.inicio;
    var y = window.scrollY; v.innerHTML = fn(); window.scrollTo(0, y);
    if (GP.after[UI.route]) GP.after[UI.route]();
    renderNav();
  };
  GP.after = {};

  /* ---------- folha (sheet) ---------- */
  GP.sheet = function (html) { GP.$('#sheet').innerHTML = '<div class="grab"></div>' + html; GP.$('#ov').hidden = false; document.body.style.overflow = 'hidden'; GP.$('#sheet').scrollTop = 0; };
  GP.close = function () { GP.$('#ov').hidden = true; document.body.style.overflow = ''; };
  GP.$('#ov').addEventListener('click', function (e) { if (e.target.id === 'ov') GP.close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !GP.$('#ov').hidden) GP.close(); });
  GP.shHead = function (title) { return '<div class="sh-h"><h3>' + esc(title) + '</h3><button class="ib" type="button" data-act="close" aria-label="' + t('fechar') + '">' + ic('x') + '</button></div>'; };

  /* ---------- alertas ---------- */
  GP.alerts = function () {
    var m = S.meta, a = m.alerts, out = [], bets = GP.bets(), bk = GP.bank();
    if (!GP.tem('alertas')) return out;
    var met = C.metrics(bets);
    if (a.reds.on && met.curT === 'L' && met.cur >= a.reds.n) out.push({ k: 'reds', txt: met.cur + ' reds seguidos. Respira antes da próxima.', go: 'apostas' });
    if (a.stake.on) { var hi = bets.filter(function (b) { return GP.dk(b.at) === GP.today() && !b.fb && +b.pct > a.stake.n; }); if (hi.length) out.push({ k: 'stake', txt: hi.length + (hi.length > 1 ? ' apostas' : ' aposta') + ' hoje acima de ' + a.stake.n + '% da banca.', go: 'apostas' }); }
    if (a.exp.on) { var ex = C.exposure(bets, m.cash); if (ex.pct > a.exp.n) out.push({ k: 'exp', txt: 'Exposição em ' + GP.pct(ex.pct) + ' da banca (limite ' + a.exp.n + '%).', go: 'apostas', f: 'pend' }); }
    if (a.lim.on) {
      var d = GP.dayPlan(GP.today()), n = bets.filter(function (b) { return GP.dk(b.at) === GP.today(); }).length, r = GP.dayResult(GP.today());
      if (d.lim && n > d.lim) out.push({ k: 'lim', txt: n + ' entradas hoje, acima do limite de ' + d.lim + '.', go: 'planner' });
      if (r.pct <= -m.stopDia) out.push({ k: 'lim', txt: 'Stop diário batido (' + GP.pct(r.pct) + ').', go: 'planner' });
      var w = GP.weekResult(GP.weekStart(GP.today())); if (w.pct <= -m.stopSem) out.push({ k: 'lim', txt: 'Stop semanal batido (' + GP.pct(w.pct) + ').', go: 'planner' });
    }
    return out;
  };
  /* resultado do dia: lucro das apostas liquidadas no dia ÷ banca no início do dia */
  GP.bankAt = function (iso) {
    var v = 0;
    (S.meta.cash || []).forEach(function (c) { if ((c.at || '') < iso) { if (c.t === 'saq') v -= Math.abs(+c.v); else if (c.t !== 'fbr') v += +c.v; } });
    GP.bets().forEach(function (b) { var when = b.set || b.at; if (C.settled(b) && when < iso) v += C.profit(b); });
    return v;
  };
  GP.dayResult = function (dkey) {
    var p = 0; GP.bets().forEach(function (b) { if (C.settled(b) && GP.dk(b.set || b.at) === dkey) p += C.profit(b); });
    var start = GP.bankAt(GP.fromLocalInput(dkey + 'T00:00'));
    if (start <= 0 && dkey === GP.today()) start = GP.bank() - p;
    return { v: p, pct: start > 0 ? p / start * 100 : 0 };
  };
  GP.weekResult = function (ws) {
    var we = GP.addDays(ws, 7), p = 0;
    GP.bets().forEach(function (b) { var k = GP.dk(b.set || b.at); if (C.settled(b) && k >= ws && k < we) p += C.profit(b); });
    var start = GP.bankAt(GP.fromLocalInput(ws + 'T00:00'));
    if (start <= 0 && ws === GP.weekStart(GP.today())) start = GP.bank() - p;
    return { v: p, pct: start > 0 ? p / start * 100 : 0 };
  };
  GP.dayPlan = function (dkey) {
    var ws = GP.weekStart(dkey), w = S.meta.planner[ws], d = w && w.days && w.days[dkey];
    return d || { modo: '', esp: [], lim: 0, nota: '', seguiu: null, vazio: true };
  };

  /* ---------- delegação de cliques ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-go],[data-act]'); if (!el) return;
    if (el.dataset.go) { GP.close(); GP.go(el.dataset.go); return; }
    var a = el.dataset.act, fn = GP.acts[a];
    if (fn) { e.preventDefault(); fn(el, e); }
  });
  GP.acts = {
    close: function () { GP.close(); },
    more: function () {
      GP.sheet(GP.shHead(t('mais')) + MORE.map(function (m) { return '<button type="button" class="row" style="width:100%;text-align:left" data-go="' + m[0] + '">' + ic(m[1]) + '<span class="t"><b>' + t(m[0]) + '</b></span>' + ic('chev') + '</button>'; }).join(''));
    },
    nova: function () { GP.quickForm({}); },
    homeMore: function () { UI.homeMore = !UI.homeMore; GP.render(); },
    alertsSheet: function () {
      var al = GP.alerts();
      GP.sheet(GP.shHead(t('alertas')) + (al.length ? al.map(function (x) { return '<button type="button" class="row" style="width:100%;text-align:left" data-go="' + x.go + '">' + ic('warn', 'color:var(--warn)') + '<span class="t"><b style="white-space:normal">' + esc(x.txt) + '</b></span>' + ic('chev') + '</button>'; }).join('') : '<div class="empty">' + ic('check') + '<b>Tudo tranquilo</b>Nenhum alerta agora.</div>') + (GP.tem('alertas') ? '' : '<p class="sm">Alertas fazem parte do plano pro.</p>'));
    },
    houseCx: function (el) { UI.cx.h = el.dataset.h; GP.go('caixa'); },
    todayBets: function () { UI.f = { per: 'hoje', h: '', sp: '', tp: '', live: '', st: '' }; UI.aTab = 'todas'; GP.go('apostas'); },
    pendBets: function () { UI.f = { per: 'tudo', h: '', sp: '', tp: '', live: '', st: '' }; UI.aTab = 'pend'; GP.go('apostas'); },
    toAnalise: function (el) { if (el.dataset.focus) UI.an.focus = el.dataset.focus; GP.go('analise'); },
    betOpen: function (el) { GP.detail(el.dataset.id); },
    goalsCfg: function () { GP.go('config'); setTimeout(function () { GP.acts.cfgGoals(); }, 50); }
  };

  /* ---------- início ---------- */
  function greet() { var h = +C.localParts(new Date().toISOString(), GP.tz()).hour; return h < 12 ? 'bom dia' : h < 18 ? 'boa tarde' : 'boa noite'; }
  GP.escudo = function (sig, cor) { return '<span class="esc" style="background:' + esc(cor || '#8A919E') + '">' + esc(String(sig || '?').slice(0, 3)) + '</span>'; };
  GP.betRow = function (b, quick) {
    var h = GP.house(b.h), p = C.profit(b), set = C.settled(b);
    var right = set ? '<b class="tn ' + GP.cls(p) + '">' + GP.money(p, true) + '</b>' : '<b class="tn">' + GP.money(b.st) + '</b>';
    var qs = quick && b.s === 'pend' ? '<div class="qs"><button type="button" class="g" data-act="qset" data-id="' + esc(b.id) + '" data-s="green">green</button><button type="button" class="r" data-act="qset" data-id="' + esc(b.id) + '" data-s="red">red</button><button type="button" data-act="settle" data-id="' + esc(b.id) + '">' + t('mais2') + '</button></div>' : '';
    var a = (b.ta || '?').slice(0, 3).toUpperCase(), c = (b.tb || '').slice(0, 3).toUpperCase();
    return '<div class="row clk" data-act="betOpen" data-id="' + esc(b.id) + '"><span class="escs">' + GP.escudo(a, h.color) + (c ? GP.escudo(c, '#8A919E') : '') + '</span><span class="t"><b>' + esc(b.tit || C.title(b)) + '</b><small>' + esc(h.label) + ' · ' + esc(GP.SPN[b.sp] || '') + ' · ' + GP.n2(b.odd) + ' · ' + GP.fdt(b.at) + (b.fb ? ' · freebet' : '') + (b.live ? ' · ' + t('aoVivo') : '') + (b.inc ? ' · faltam detalhes' : '') + '</small>' + qs + '</span><span class="r">' + right + '<span class="tag ' + b.s + '">' + t('st_' + b.s) + '</span></span></div>';
  };
  GP.views.inicio = function () {
    var m = S.meta, bets = GP.bets(), bk = GP.bank(), today = GP.today(), dr = GP.dayResult(today);
    var tb = bets.filter(function (b) { return GP.dk(b.at) === today; }), tg = tb.filter(function (b) { return b.s === 'green' || b.s === 'hg'; }).length, tr = tb.filter(function (b) { return b.s === 'red' || b.s === 'hr'; }).length;
    var ex = C.exposure(bets, m.cash), al = GP.alerts(), dp = GP.dayPlan(today), w = GP.weekResult(GP.weekStart(today));
    var h = '<div class="hd"><div><h1>' + greet() + '</h1><div class="sub">' + esc(GP.fdt(new Date().toISOString(), { weekday: 'long', day: 'numeric', month: 'long' })) + '</div></div><div class="acts"><button class="ib" type="button" data-act="alertsSheet" aria-label="' + t('alertas') + '">' + ic('bell') + (al.length ? '<span class="dot">' + al.length + '</span>' : '') + '</button></div></div>';
    if (S.drafts.length) h += '<div class="banner clk" data-go="apostas">' + ic('inbox') + '<span class="sp"><b>' + S.drafts.length + ' ' + t('rascunhos') + '</b></span>' + ic('chev') + '</div>';
    if (S.local) h += '<div class="banner w">' + ic('warn') + '<span class="sp">Modo local: os dados ficam só neste aparelho. Abra pelo link do Claude, logado, pra salvar na nuvem.</span></div>';
    h += '<div class="grid">';
    h += '<div class="card bk clk" data-go="caixa"><div class="lbl">' + t('banca') + '</div><div class="big tn">' + GP.money(bk) + '</div><div class="sm" style="margin-top:6px">' + (m.houseList.length ? GP.houses().length + ' casas · ' + t('emJogo') + ' ' + GP.money(ex.v) : 'Cadastre suas casas na config') + '</div></div>';
    h += '<div class="card" style="grid-column:1/-1"><div class="lbl">' + t('saldoCasa') + '</div>' + (GP.houses().length ? GP.houses().map(function (x) {
      var b = GP.bank(x.id), av = C.available(bets, m.cash, x.id), dv = 0; bets.forEach(function (q) { if (q.h === x.id && C.settled(q) && GP.dk(q.set || q.at) === today) dv += C.profit(q); });
      return '<div class="hrow clk" data-act="houseCx" data-h="' + esc(x.id) + '"><span class="hdot" style="background:' + esc(x.color) + '"></span><span class="n">' + esc(x.label) + '<div class="sm">' + t('livre') + ' ' + GP.money(av) + '</div></span><span class="v tn">' + GP.money(b) + '<div class="sm ' + GP.cls(dv) + '">' + (dv ? GP.money(dv, true) + ' ' + t('hoje') : '') + '</div></span></div>';
    }).join('') : '<div class="empty" style="padding:14px"><button class="btn sm2" type="button" data-go="config">Cadastrar casas</button></div>') + '</div>';
    h += '<div class="card clk" data-act="todayBets"><div class="lbl">' + t('hoje') + '</div><div class="mid tn ' + GP.cls(dr.v) + '">' + GP.money(dr.v, true) + '</div><div class="sm tn">' + GP.pct(dr.pct, true) + ' · ' + tb.length + ' ' + t('nApostas') + ' · ' + tg + 'G ' + tr + 'R</div></div>';
    h += '<div class="card clk" data-act="pendBets"><div class="lbl">' + t('emJogo') + '</div><div class="mid tn">' + GP.money(ex.v) + '</div><div class="sm tn">' + t('exposicao') + ' ' + GP.pct(ex.pct) + ' · ' + bets.filter(function (b) { return C.pendingStake(b) > 0; }).length + ' ' + t('pendentes') + '</div></div>';
    var used = tb.length, lim = dp.lim || m.limPad, stopLeft = m.stopDia + dr.pct;
    h += '<div class="card clk" data-go="planner"><div class="lbl">' + t('planoHoje') + '</div><div class="mid">' + (dp.vazio ? 'sem plano' : t(dp.modo || 'operar')) + '</div><div class="sm tn">' + used + '/' + lim + ' entradas · stop ' + (stopLeft > 0 ? 'faltam ' + GP.pct(stopLeft) : 'batido') + '</div><div class="bar"><i style="width:' + Math.min(100, used / Math.max(1, lim) * 100) + '%"></i></div></div>';
    var gs = m.goals || {}, any = gs.sem && gs.sem.on || gs.mes && gs.mes.on;
    h += '<div class="card clk" data-act="goalsCfg"><div class="lbl">' + t('metas') + (GP.tem('metas') ? '' : ' ' + GP.lockTag()) + '</div>' + (any && GP.tem('metas') ? ['sem', 'mes'].filter(function (k) { return gs[k].on; }).map(function (k) { var g = GP.goalProg(k); return '<div class="sm" style="margin-top:8px">' + (k === 'sem' ? 'semana' : 'mês') + ' · ' + GP.pct(g.pct, false, 0) + '</div><div class="bar br"><i style="width:' + Math.max(0, Math.min(100, g.pct)) + '%"></i></div>'; }).join('') : '<div class="mid" style="font-size:16px">definir metas</div><div class="sm">semanal e mensal</div>') + '</div>';
    h += '</div>';
    /* ver mais */
    if (UI.homeMore) {
      var ms = GP.monthBets(), mm = C.metrics(ms), se = C.series(bets, m.cash, GP.tz());
      var ind = [['lucro', GP.money(mm.profit, true), GP.cls(mm.profit)], ['yield', GP.pct(mm.yield, true), GP.cls(mm.yield)], ['roi', GP.pct(GP.roi(), true), GP.cls(GP.roi())], ['acerto', GP.pct(mm.hit), ''], ['oddMedia', GP.n2(mm.oddAvg), ''], ['stakeMedia', GP.money(mm.stAvg), ''], ['drawdown', GP.money(se.dd.v), se.dd.v ? 'neg' : ''], ['seqAtual', mm.cur ? mm.cur + (mm.curT === 'W' ? ' greens' : ' reds') : '—', mm.curT === 'W' ? 'pos' : mm.curT === 'L' ? 'neg' : '']];
      h += '<h2>este mês</h2><div class="grid g4">' + ind.map(function (x) { return '<div class="card clk" data-act="toAnalise" data-focus="' + x[0] + '"><div class="lbl">' + t(x[0]) + '</div><div class="mid tn ' + x[2] + '" style="font-size:19px">' + x[1] + '</div></div>'; }).join('') + '</div>';
      h += '<h2>' + t('linhaBanca') + ' · 30 dias</h2><div class="card clk" data-go="analise"><div id="miniLine" style="height:120px"></div></div>';
      var last = bets.slice().sort(function (a, b) { return (b.at || '').localeCompare(a.at || ''); }).slice(0, 5);
      h += '<h2>' + t('ultimas') + '</h2><div class="card">' + (last.length ? last.map(function (b) { return GP.betRow(b); }).join('') : GP.emptyBets()) + '</div>';
    }
    h += '<button class="more" type="button" data-act="homeMore">' + (UI.homeMore ? t('verMenos') : t('verMais')) + ic(UI.homeMore ? 'up' : 'chev', UI.homeMore ? '' : 'transform:rotate(90deg)') + '</button>';
    return h;
  };
  GP.after.inicio = function () { var el = GP.$('#miniLine'); if (el && GP.lineChart) { var pts = C.series(GP.bets(), S.meta.cash, GP.tz()).pts, from = GP.addDays(GP.today(), -30); GP.lineChart(el, pts.filter(function (p) { return p.d >= from; }), { mini: true }); } };
  GP.emptyBets = function () { return '<div class="empty">' + ic('inbox') + '<b>' + t('semAposta') + '</b>Registre a primeira e o app começa a analisar.<div style="margin-top:12px"><button class="btn br sm2" type="button" data-act="nova">' + ic('plus') + t('registrar') + '</button></div></div>'; };
  GP.monthBets = function () { var k = GP.today().slice(0, 7); return GP.bets().filter(function (b) { return GP.dk(b.at).slice(0, 7) === k; }); };
  GP.roi = function () { var cap = C.capital(S.meta.cash); return cap > 0 ? (GP.bank() - cap) / cap * 100 : 0; };
  GP.goalProg = function (k) {
    var g = S.meta.goals[k], today = GP.today(), start = k === 'sem' ? GP.weekStart(today) : today.slice(0, 8) + '01', p = 0;
    GP.bets().forEach(function (b) { var d = GP.dk(b.set || b.at); if (C.settled(b) && d >= start) p += C.profit(b); });
    var bk0 = GP.bankAt(GP.fromLocalInput(start + 'T00:00'));
    var val = g.tipo === 'rs' ? p : (bk0 > 0 ? p / bk0 * 100 : 0);
    return { v: val, pct: g.v ? val / g.v * 100 : 0 };
  };

  /* ---------- apostas ---------- */
  function perRange(per) {
    var td = GP.today();
    if (per === 'hoje') return [td, td];
    if (per === 'semana') return [GP.weekStart(td), td];
    if (per === 'mes') return [td.slice(0, 8) + '01', td];
    return null;
  }
  GP.filterBets = function () {
    var f = UI.f, q = UI.q.trim().toLowerCase(), r = perRange(f.per);
    return GP.bets().filter(function (b) {
      if (UI.aTab === 'pend' && C.settled(b)) return false;
      if (UI.aTab === 'liq' && !C.settled(b)) return false;
      if (r) { var d = GP.dk(b.at); if (d < r[0] || d > r[1]) return false; }
      if (f.h && b.h !== f.h) return false; if (f.sp && b.sp !== f.sp) return false; if (f.tp && b.tp !== f.tp) return false;
      if (f.live === 'live' && !b.live) return false; if (f.live === 'pre' && b.live) return false;
      if (f.st && b.s !== f.st) return false;
      if (q) { var hay = [b.tit, b.ta, b.tb, b.comp, b.mk, b.sel, b.code, b.note].concat((b.legs || []).map(function (l) { return [l.conf, l.comp, l.mk, l.sel].join(' '); })).join(' ').toLowerCase(); if (hay.indexOf(q) < 0) return false; }
      return true;
    }).sort(function (a, b) { return (b.at || '').localeCompare(a.at || ''); });
  };
  GP.views.apostas = function () {
    var f = UI.f, list = GP.filterBets(), active = ['per', 'h', 'sp', 'tp', 'live', 'st'].some(function (k) { return f[k] && f[k] !== 'tudo'; }) || UI.q;
    var h = '<div class="hd"><div><h1>' + t('apostas') + '</h1><div class="sub tn">' + list.length + ' ' + t('nApostas') + '</div></div><div class="acts">' +
      '<button class="ib" type="button" data-act="print" aria-label="' + t('print') + '">' + ic('cam') + '</button><button class="ib" type="button" data-act="voz" aria-label="' + t('voz') + '">' + ic('mic') + '</button></div></div>';
    if (S.drafts.length) h += '<div class="banner clk" data-act="drafts">' + ic('inbox') + '<span class="sp"><b>' + S.drafts.length + ' ' + t('rascunhos') + '</b></span><span class="btn sm2">' + t('conferir') + '</span></div>';
    h += '<div style="position:relative;margin-bottom:10px">' + ic('search', 'position:absolute;left:12px;top:13px;color:var(--mut)') + '<input class="inp" id="q" type="search" placeholder="' + esc(t('buscar')) + '" value="' + esc(UI.q) + '" style="padding-left:40px"></div>';
    var per = [['tudo', t('tudo')], ['hoje', t('hoje')], ['semana', t('semana')], ['mes', 'mês']];
    h += '<div class="chips" style="margin-bottom:8px">' + per.map(function (p) { return '<button type="button" class="chip" data-act="af" data-k="per" data-v="' + p[0] + '" aria-pressed="' + ((f.per || 'tudo') === p[0]) + '">' + p[1] + '</button>'; }).join('') +
      GP.houses(true).map(function (x) { return '<button type="button" class="chip" data-act="af" data-k="h" data-v="' + esc(x.id) + '" aria-pressed="' + (f.h === x.id) + '"><span class="hdot" style="background:' + esc(x.color) + '"></span>' + esc(x.label) + '</button>'; }).join('') +
      GP.SPORTS.map(function (s) { return '<button type="button" class="chip" data-act="af" data-k="sp" data-v="' + s[0] + '" aria-pressed="' + (f.sp === s[0]) + '">' + s[1] + '</button>'; }).join('') +
      [['sim', t('simples')], ['mult', t('multipla')], ['cri', t('criar')]].map(function (s) { return '<button type="button" class="chip" data-act="af" data-k="tp" data-v="' + s[0] + '" aria-pressed="' + (f.tp === s[0]) + '">' + s[1] + '</button>'; }).join('') +
      [['live', t('aoVivo')], ['pre', t('preJogo')]].map(function (s) { return '<button type="button" class="chip" data-act="af" data-k="live" data-v="' + s[0] + '" aria-pressed="' + (f.live === s[0]) + '">' + s[1] + '</button>'; }).join('') +
      (active ? '<button type="button" class="chip" data-act="aclr">' + ic('x', 'width:14px;height:14px') + t('limpar') + '</button>' : '') + '</div>';
    h += '<div class="seg" style="margin-bottom:12px">' + [['pend', t('pendentes')], ['liq', t('liquidadas')], ['todas', t('todas')]].map(function (s) { return '<button type="button" data-act="atab" data-v="' + s[0] + '" aria-pressed="' + (UI.aTab === s[0]) + '">' + s[1] + '</button>'; }).join('') + '</div>';
    h += '<div class="card">' + (list.length ? list.slice(0, 300).map(function (b) { return GP.betRow(b, true); }).join('') + (list.length > 300 ? '<p class="sm">Mostrando 300 de ' + list.length + '. Use os filtros.</p>' : '') : (GP.bets().length ? '<div class="empty">' + ic('search') + '<b>Nada com esses filtros</b><button class="btn s2 sm2" type="button" data-act="aclr">' + t('limpar') + '</button></div>' : GP.emptyBets())) + '</div>';
    return h;
  };
  GP.after.apostas = function () { var q = GP.$('#q'); if (q) q.addEventListener('input', function () { UI.q = q.value; var p = q.selectionStart; GP.render(); var n = GP.$('#q'); n.focus(); try { n.setSelectionRange(p, p); } catch (e) { } }); };
  Object.assign(GP.acts, {
    af: function (el) { var k = el.dataset.k, v = el.dataset.v; UI.f[k] = UI.f[k] === v && k !== 'per' ? '' : v; GP.render(); },
    aclr: function () { UI.f = { per: 'tudo', h: '', sp: '', tp: '', live: '', st: '' }; UI.q = ''; GP.render(); },
    atab: function (el) { UI.aTab = el.dataset.v; GP.render(); },
    qset: function (el, e) { e.stopPropagation(); GP.settleTo(el.dataset.id, el.dataset.s); },
    settle: function (el, e) { if (e) e.stopPropagation(); GP.settleSheet(el.dataset.id); }
  });

  /* ---------- formulário ---------- */
  function opt(v, lbl, sel) { return '<option value="' + esc(v) + '"' + (sel ? ' selected' : '') + '>' + esc(lbl) + '</option>'; }
  GP.opt = opt;
  function houseOpts(sel) { var hs = GP.houses(); if (!hs.length) return opt('', 'cadastre uma casa na config', true); return hs.map(function (h) { return opt(h.id, h.label, h.id === sel); }).join(''); }
  function sportOpts(sel) { return GP.SPORTS.map(function (s) { return opt(s[0], s[1], s[0] === sel); }).join(''); }
  function usedVals(key, sp) { var o = {}; GP.bets().forEach(function (b) { if (!sp || b.sp === sp) { if (b[key]) o[b[key]] = 1; (b.legs || []).forEach(function (l) { if (key === 'comp' && l.comp) o[l.comp] = 1; }); } }); return Object.keys(o); }
  function dl(id, arr) { var u = {}; return '<datalist id="' + id + '">' + arr.filter(function (x) { if (!x || u[x]) return false; u[x] = 1; return true; }).map(function (x) { return '<option value="' + esc(x) + '">'; }).join('') + '</datalist>'; }
  function needs(sp, mk) {
    mk = (mk || '').toLowerCase(); var o = {};
    o.ply = /jogador|kills|aces|jardas|recep|touchdown|passes|pontos do jogador|rebotes|assist|pra|3 pontos|duplo|finaliza|marca$/.test(mk) || /jogador/.test(mk);
    o.map = sp === 'cs2' && /mapa|round|pistol/.test(mk) && !/vencedor da partida|handicap de mapas|total de mapas/.test(mk);
    o.ln = /total|handicap|over|under|linha|pontos|kills|rounds|games|gols|escanteios|cart|jardas|recep|aces|spread|rebotes|assist|pra|3 pontos|primeiro a/.test(mk);
    o.set = sp === 'tenis' && /set|game|tie/.test(mk);
    o.tempo = sp === 'futebol' && /tempo|gols|escanteios|cart|resultado|placar/.test(mk);
    return o;
  }
  GP.needs = needs;
  function extrasHtml(sp, mk, ex) {
    ex = ex || {}; var n = needs(sp, mk), h = '';
    function f(k, lbl, ph, full) { return '<label class="fd' + (full ? ' f' : '') + '">' + esc(lbl) + '<input class="inp" data-x="' + k + '" value="' + esc(ex[k] || '') + '" placeholder="' + esc(ph || '') + '"></label>'; }
    function s(k, lbl, arr) { return '<label class="fd">' + esc(lbl) + '<select class="inp" data-x="' + k + '">' + opt('', '—', !ex[k]) + arr.map(function (a) { return opt(a, a, ex[k] === a); }).join('') + '</select></label>'; }
    if (sp === 'cs2') { h += s('fmt', 'formato', ['BO1', 'BO3', 'BO5']); if (n.map) h += s('mapa', 'mapa', ['Mapa 1', 'Mapa 2', 'Mapa 3', 'Mapa 4', 'Mapa 5', 'Mirage', 'Inferno', 'Nuke', 'Ancient', 'Anubis', 'Dust2', 'Train', 'Overpass', 'Vertigo']); }
    if (sp === 'futebol') { h += f('rodada', 'rodada / fase', 'ex.: 17ª rodada'); if (n.tempo) h += s('tempo', 'tempo', ['Jogo todo', '1º tempo', '2º tempo']); }
    if (sp === 'nba') h += s('fase2', 'fase', ['Temporada regular', 'Copa NBA', 'Play-in', 'Playoffs', 'Finais']);
    if (sp === 'nfl') { h += f('semana', 'semana', 'ex.: semana 15'); h += s('fase2', 'fase', ['Temporada regular', 'Wild card', 'Divisional', 'Final de conferência', 'Super Bowl']); }
    if (sp === 'tenis') { h += s('cat', 'categoria', ['Grand Slam', 'ATP Masters 1000', 'WTA 1000', 'ATP 500', 'WTA 500', 'ATP 250', 'WTA 250', 'Finals', 'Challenger']); h += s('sup', 'superfície', ['Dura', 'Saibro', 'Grama', 'Indoor']); if (n.set) h += s('set', 'set', ['Jogo todo', 'Set 1', 'Set 2', 'Set 3', 'Set 4', 'Set 5']); }
    if (n.ply) h += f('ply', 'jogador', 'nome do jogador');
    return h;
  }
  GP.extrasHtml = extrasHtml;

  /* registro rápido */
  GP.quickForm = function (pre) {
    if (!GP.houses().length) { GP.toast('Cadastre uma casa primeiro.'); GP.go('config'); setTimeout(function () { GP.acts.cfgHouses(); }, 60); return; }
    var b = Object.assign({ h: (GP.houses()[0] || {}).id, sp: (S.meta.esportes || [])[0] || 'futebol', tp: 'sim', live: false, at: new Date().toISOString() }, pre || {});
    GP.sheet(GP.shHead(t('registrar')) + '<form id="qf" class="fl" autocomplete="off">' +
      '<label class="fd">' + t('casa') + '<select class="inp" name="h">' + houseOpts(b.h) + '</select></label>' +
      '<label class="fd">' + t('esporte') + '<select class="inp" name="sp">' + sportOpts(b.sp) + '</select></label>' +
      '<label class="fd">' + t('timeA') + '<input class="inp" name="ta" list="dlT" value="' + esc(b.ta || '') + '" required></label>' +
      '<label class="fd">' + t('timeB') + '<input class="inp" name="tb" list="dlT" value="' + esc(b.tb || '') + '"></label>' +
      '<label class="fd f">' + t('mercado') + '<input class="inp" name="mk" list="dlM" value="' + esc(b.mk || '') + '" required></label>' +
      '<label class="fd f">' + t('selecao') + '<input class="inp" name="sel" value="' + esc(b.sel || '') + '" required></label>' +
      '<label class="fd">' + t('odd') + '<input class="inp tn" name="odd" inputmode="decimal" value="' + (b.odd ? GP.n2(b.odd) : '') + '" required></label>' +
      '<label class="fd">' + t('stake') + ' <span id="stTog" class="sm">R$ · <a href="#" data-act="stmode">usar %</a></span><input class="inp tn" name="st" inputmode="decimal" value="' + (b.st ? GP.n2(b.st) : '') + '" required></label>' +
      '<div class="fd f"><div class="seg">' + [['sim', t('simples')], ['mult', t('multipla')], ['cri', t('criar')]].map(function (x) { return '<button type="button" data-act="qtp" data-v="' + x[0] + '" aria-pressed="' + (b.tp === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="fd f"><div class="seg">' + [['pre', t('preJogo')], ['live', t('aoVivo')]].map(function (x) { return '<button type="button" data-act="qlive" data-v="' + x[0] + '" aria-pressed="' + ((x[0] === 'live') === !!b.live) + '">' + x[1] + '</button>'; }).join('') + '</div></div>' +
      '<label class="fd f">' + t('dataHora') + '<input class="inp" type="datetime-local" name="at" value="' + GP.toLocalInput(b.at) + '"></label>' +
      '<div class="f" id="qwarn"></div>' +
      '<div class="f" style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="btn s2" type="button" data-act="qfull">' + t('completar') + '</button><button class="btn br" type="submit">' + t('salvar') + '</button></div>' +
      dl('dlT', usedVals('ta').concat(usedVals('tb'))) + dl('dlM', GP.MARKETS[b.sp] || []) + '</form>');
    var fm = GP.$('#qf'); fm._tp = b.tp; fm._live = !!b.live; fm._pct = false; fm._pre = pre || {};
    fm.sp.addEventListener('change', function () { GP.$('#dlM').outerHTML = dl('dlM', GP.MARKETS[fm.sp.value] || []); });
    ['st', 'h', 'at', 'sp'].forEach(function (k) { fm[k].addEventListener('input', function () { GP.warnInto(GP.$('#qwarn'), readQuick(fm)); }); });
    fm.addEventListener('submit', function (e) { e.preventDefault(); var x = readQuick(fm); if (!validate(x)) return; x.inc = !x.comp; GP.saveBet(x, true); });
    GP.warnInto(GP.$('#qwarn'), readQuick(fm));
  };
  function readQuick(fm) {
    var st = GP.parseNum(fm.st.value), bk = GP.bank();
    if (fm._pct) st = bk * st / 100;
    var pre = fm._pre || {};
    return Object.assign({}, pre, { id: pre.id || uid('b'), h: fm.h.value, sp: fm.sp.value, ta: fm.ta.value.trim(), tb: fm.tb.value.trim(), mk: fm.mk.value.trim(), sel: fm.sel.value.trim(), odd: GP.parseNum(fm.odd.value), st: C.r2(st), tp: fm._tp, live: fm._live, at: GP.fromLocalInput(fm.at.value), s: pre.s || 'pend', src: pre.src || 'rapido' });
  }
  function validate(x) {
    if (!x.h) { GP.toast('Escolha a casa.'); return false; }
    if (!(x.odd > 1)) { GP.toast('Odd decimal maior que 1.'); return false; }
    if (!(x.st > 0)) { GP.toast('Informe a stake.'); return false; }
    if (x.tp === 'sim' && !x.sel) { GP.toast('Informe a seleção.'); return false; }
    return true;
  }
  Object.assign(GP.acts, {
    stmode: function (el, e) { var fm = GP.$('#qf') || GP.$('#ff'); fm._pct = !fm._pct; GP.$('#stTog').innerHTML = fm._pct ? '% da banca · <a href="#" data-act="stmode">usar R$</a>' : 'R$ · <a href="#" data-act="stmode">usar %</a>'; if (fm._pct && !fm.st.value) fm.st.value = GP.n2(S.meta.stakePad, 1); },
    qtp: function (el) { var fm = GP.$('#qf'); fm._tp = el.dataset.v; GP.$$('[data-act=qtp]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === el)); }); if (fm._tp !== 'sim') GP.acts.qfull(); },
    qlive: function (el) { var fm = GP.$('#qf') || GP.$('#ff'); fm._live = el.dataset.v === 'live'; GP.$$('[data-act=qlive]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === el)); }); },
    qfull: function () { var fm = GP.$('#qf'); var x = readQuick(fm); if (isNaN(x.odd)) delete x.odd; if (isNaN(x.st)) delete x.st; GP.fullForm(x, !GP.bet(x.id)); }
  });

  /* avisos não bloqueantes (planner, stake, stop) */
  GP.warnInto = function (el, x) {
    if (!el) return; var w = [], m = S.meta, d = GP.dk(x.at || new Date().toISOString()), dp = GP.dayPlan(d), bk = GP.bank(), pct = bk > 0 && x.st ? x.st / bk * 100 : 0;
    if (!x.fb && m.alerts.stake.on && pct > m.alerts.stake.n) w.push('Stake de ' + GP.pct(pct) + ' da banca, acima do seu normal (' + m.alerts.stake.n + '%).');
    if (!dp.vazio) {
      if (dp.modo === 'folga') w.push('Hoje está marcado como folga no planner.');
      if (dp.esp && dp.esp.length && x.sp && dp.esp.indexOf(x.sp) < 0) w.push((GP.SPN[x.sp] || x.sp) + ' não está no foco de hoje.');
      var n = GP.bets().filter(function (b) { return GP.dk(b.at) === d && b.id !== x.id; }).length;
      if (dp.lim && n >= dp.lim) w.push('Limite de ' + dp.lim + ' entradas do dia já atingido.');
    }
    var r = GP.dayResult(d); if (r.pct <= -m.stopDia) w.push('Stop diário já batido (' + GP.pct(r.pct) + ').');
    el.innerHTML = w.length ? '<div class="banner w" style="margin:0">' + GP.ic('warn') + '<span class="sp">' + w.map(esc).join('<br>') + '</span></div>' : '';
  };

  /* formulário completo */
  GP.fullForm = function (b, isNew, dub) {
    b = Object.assign({ h: (GP.houses()[0] || {}).id, sp: 'futebol', tp: 'sim', at: new Date().toISOString(), s: 'pend', ex: {}, legs: [] }, b || {});
    dub = dub || {};
    if (b.tp !== 'sim' && !b.legs.length) b.legs = [{ sp: b.sp, comp: b.comp || '', conf: [b.ta, b.tb].filter(Boolean).join(' x '), mk: b.mk || '', sel: b.sel || '', ln: '', odd: '', s: 'pend' }, { sp: b.sp, comp: b.comp || '', conf: b.tp === 'cri' ? [b.ta, b.tb].filter(Boolean).join(' x ') : '', s: 'pend' }];
    var D = function (k) { return dub[k] ? ' dub' : ''; };
    var h = GP.shHead(isNew ? t('registrar') : t('editar')) + '<form id="ff" class="fl" autocomplete="off">' +
      (Object.keys(dub).length ? '<div class="f banner w" style="margin:0">' + ic('warn') + '<span class="sp">Confira os campos em amarelo: a leitura ficou com dúvida. Nada foi salvo ainda.</span></div>' : '') +
      '<label class="fd">' + t('casa') + '<select class="inp' + D('h') + '" name="h">' + houseOpts(b.h) + '</select></label>' +
      '<label class="fd">' + t('esporte') + '<select class="inp' + D('sp') + '" name="sp">' + sportOpts(b.sp) + '</select></label>' +
      '<div class="fd f"><div class="seg">' + [['sim', t('simples')], ['mult', t('multipla')], ['cri', t('criar')]].map(function (x) { return '<button type="button" data-act="ftp" data-v="' + x[0] + '" aria-pressed="' + (b.tp === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="f fl" id="simBox"' + (b.tp !== 'sim' ? ' hidden' : '') + ' style="grid-column:1/-1">' +
      '<label class="fd f">' + t('competicao') + '<input class="inp' + D('comp') + '" name="comp" list="dlC" value="' + esc(b.comp || '') + '" placeholder="nome oficial do torneio"></label>' +
      '<label class="fd">' + t('timeA') + '<input class="inp' + D('ta') + '" name="ta" list="dlT" value="' + esc(b.ta || '') + '"></label>' +
      '<label class="fd">' + t('timeB') + '<input class="inp' + D('tb') + '" name="tb" list="dlT" value="' + esc(b.tb || '') + '"></label>' +
      '<label class="fd">' + t('fase') + '<input class="inp" name="fase" value="' + esc(b.fase || '') + '" placeholder="ex.: fase de grupos"></label>' +
      '<label class="fd">' + t('mercado') + '<input class="inp' + D('mk') + '" name="mk" list="dlM" value="' + esc(b.mk || '') + '"></label>' +
      '<label class="fd">' + t('selecao') + '<input class="inp' + D('sel') + '" name="sel" value="' + esc(b.sel || '') + '"></label>' +
      '<label class="fd" id="lnBox">' + t('linha') + '<input class="inp' + D('ln') + '" name="ln" value="' + esc(b.ln || '') + '" placeholder="ex.: 2.5, -1.5, 24.5"></label>' +
      '<div class="f fl" id="exBox" style="grid-column:1/-1">' + extrasHtml(b.sp, b.mk, b.ex) + '</div></div>' +
      '<div class="f" id="legBox"' + (b.tp === 'sim' ? ' hidden' : '') + '></div>' +
      '<label class="fd">' + t('odd') + (b.tp !== 'sim' ? ' (' + t('oddTotal') + ')' : '') + '<input class="inp tn' + D('odd') + '" name="odd" inputmode="decimal" value="' + (b.odd ? GP.n2(b.odd) : '') + '"></label>' +
      '<label class="fd">' + t('stake') + ' <span id="stTog" class="sm">R$ · <a href="#" data-act="stmode">usar %</a></span><input class="inp tn' + D('st') + '" name="st" inputmode="decimal" value="' + (b.st ? GP.n2(b.st) : '') + '"></label>' +
      '<label class="fd f">' + t('dataHora') + '<input class="inp' + D('at') + '" type="datetime-local" name="at" value="' + GP.toLocalInput(b.at) + '"></label>' +
      '<div class="fd f"><div class="seg">' + [['pre', t('preJogo')], ['live', t('aoVivo')]].map(function (x) { return '<button type="button" data-act="qlive" data-v="' + x[0] + '" aria-pressed="' + ((x[0] === 'live') === !!b.live) + '">' + x[1] + '</button>'; }).join('') + '</div></div>' +
      '<label class="sw f">' + t('freebet') + '<input type="checkbox" name="fb"' + (b.fb ? ' checked' : '') + '></label>' +
      '<label class="fd">' + t('cripto') + '<input class="inp tn" name="cv" inputmode="decimal" value="' + esc(b.cv || '') + '" placeholder="opcional"></label>' +
      '<label class="fd">' + t('moedaCripto') + '<select class="inp" name="cm">' + opt('', '—', !b.cm) + GP.CRYPTO.map(function (c) { return opt(c, c, b.cm === c); }).join('') + '</select></label>' +
      '<label class="fd f">' + t('titulo') + ' <span class="sm">(gerado sozinho, pode editar)</span><input class="inp" name="tit" value="' + esc(b.tit || '') + '"></label>' +
      '<label class="fd f">' + t('comentario') + '<textarea class="inp" name="note" rows="2">' + esc(b.note || '') + '</textarea></label>' +
      (b.code ? '<div class="f sm">' + t('codigo') + ': <b class="tn">' + esc(b.code) + '</b></div>' : '<div class="f sm">O código CASA-TIPO-AAAAMMDD-HHhMM-SEQ é gerado ao salvar.</div>') +
      '<div class="f" id="fwarn"></div>' +
      '<div class="f" style="display:grid;grid-template-columns:' + (isNew ? '1fr 1fr' : '1fr 1fr 1fr') + ';gap:8px">' + (isNew ? '' : '<button class="btn dg" type="button" data-act="fdel" data-id="' + esc(b.id) + '">' + t('apagar') + '</button>') + '<button class="btn s2" type="button" data-act="close">' + t('cancelar') + '</button><button class="btn br" type="submit">' + t('salvar') + '</button></div>' +
      dl('dlT', usedVals('ta').concat(usedVals('tb'))) + dl('dlM', GP.MARKETS[b.sp] || []) + dl('dlC', (GP.COMPS[b.sp] || []).concat(usedVals('comp', b.sp))) + '</form>';
    GP.sheet(h);
    var fm = GP.$('#ff'); fm._b = b; fm._tp = b.tp; fm._live = !!b.live; fm._pct = false; fm._titEdited = !!(b.tit && b.tit !== C.title(b)); fm._legs = JSON.parse(JSON.stringify(b.legs || [])); fm._dub = dub;
    renderLegs(fm);
    function refresh() {
      var sp = fm.sp.value, mk = fm.mk.value, n = needs(sp, mk);
      GP.$('#exBox').innerHTML = extrasHtml(sp, mk, readEx(fm)); GP.$('#lnBox').hidden = !n.ln && !fm.ln.value;
      GP.$('#dlM').outerHTML = dl('dlM', GP.MARKETS[sp] || []); GP.$('#dlC').outerHTML = dl('dlC', (GP.COMPS[sp] || []).concat(usedVals('comp', sp)));
    }
    GP.$('#lnBox').hidden = !needs(b.sp, b.mk).ln && !b.ln;
    fm.sp.addEventListener('change', refresh); fm.mk.addEventListener('change', refresh);
    fm.tit.addEventListener('input', function () { fm._titEdited = true; });
    fm.addEventListener('input', function (e) {
      if (e.target.name !== 'tit' && !fm._titEdited) fm.tit.value = C.title(readFull(fm));
      if (e.target.dataset && e.target.dataset.leg != null) { var i = +e.target.dataset.leg; fm._legs[i][e.target.dataset.k] = e.target.value; if (e.target.dataset.k === 'odd') autoOdd(fm); }
      GP.warnInto(GP.$('#fwarn'), readFull(fm));
    });
    if (!fm.tit.value) fm.tit.value = C.title(readFull(fm));
    fm.addEventListener('submit', function (e) { e.preventDefault(); var x = readFull(fm); if (!validate(x)) return; GP.saveBet(x, isNew); });
    GP.warnInto(GP.$('#fwarn'), b);
  };
  function readEx(fm) { var o = {}; GP.$$('[data-x]', fm).forEach(function (i) { if (i.value) o[i.dataset.x] = i.value; }); return o; }
  function autoOdd(fm) { var o = C.legsOdd(fm._legs.map(function (l) { return { odd: GP.parseNum(l.odd), s: l.s }; })); if (o > 1) fm.odd.value = GP.n2(o); }
  function renderLegs(fm) {
    var box = GP.$('#legBox'); if (!box) return;
    box.innerHTML = '<div class="lbl" style="margin:4px 0 8px">' + (fm._tp === 'cri' ? 'seleções do criar aposta (mesmo jogo)' : 'pernas da múltipla (uma por jogo)') + '</div>' + fm._legs.map(function (l, i) {
      return '<div class="leg" style="margin-bottom:8px"><label class="fd">' + t('esporte') + '<select class="inp" data-leg="' + i + '" data-k="sp">' + sportOpts(l.sp || fm.sp.value) + '</select></label><label class="fd">' + t('competicao') + '<input class="inp" data-leg="' + i + '" data-k="comp" value="' + esc(l.comp || '') + '"></label>' +
        '<label class="fd f">' + t('confronto') + '<input class="inp" data-leg="' + i + '" data-k="conf" value="' + esc(l.conf || '') + '" placeholder="Time A x Time B"></label>' +
        '<label class="fd">' + t('mercado') + '<input class="inp" data-leg="' + i + '" data-k="mk" list="dlM" value="' + esc(l.mk || '') + '"></label><label class="fd">' + t('selecao') + '<input class="inp" data-leg="' + i + '" data-k="sel" value="' + esc(l.sel || '') + '"></label>' +
        '<label class="fd">' + t('linha') + '<input class="inp" data-leg="' + i + '" data-k="ln" value="' + esc(l.ln || '') + '"></label><label class="fd">' + t('odd') + '<input class="inp tn" data-leg="' + i + '" data-k="odd" inputmode="decimal" value="' + esc(l.odd ? GP.n2(GP.parseNum(String(l.odd))) : '') + '"></label>' +
        '<label class="fd">status<select class="inp" data-leg="' + i + '" data-k="s">' + ['pend', 'green', 'red', 'void', 'hg', 'hr'].map(function (s) { return opt(s, t('st_' + s), (l.s || 'pend') === s); }).join('') + '</select></label>' +
        '<div style="display:flex;align-items:end;justify-content:flex-end"><button class="btn tx sm2" type="button" data-act="legDel" data-i="' + i + '">' + ic('trash') + 'tirar</button></div></div>';
    }).join('') + '<button class="btn ol w sm2" type="button" data-act="legAdd">' + t('addPerna') + '</button>';
    GP.$$('select[data-leg]', box).forEach(function (s) { s.addEventListener('change', function () { fm._legs[+s.dataset.leg][s.dataset.k] = s.value; if (s.dataset.k === 's') autoOdd(fm); }); });
  }
  function readFull(fm) {
    var b = fm._b, st = GP.parseNum(fm.st.value); if (fm._pct) st = GP.bank() * st / 100;
    var x = Object.assign({}, b, {
      h: fm.h.value, sp: fm.sp.value, tp: fm._tp, comp: fm.comp.value.trim(), ta: fm.ta.value.trim(), tb: fm.tb.value.trim(), fase: fm.fase.value.trim(), mk: fm.mk.value.trim(), sel: fm.sel.value.trim(), ln: fm.ln.value.trim(), ex: readEx(fm),
      odd: GP.parseNum(fm.odd.value), st: C.r2(st), at: GP.fromLocalInput(fm.at.value), live: fm._live, fb: fm.fb.checked, cv: fm.cv.value.trim() ? GP.parseNum(fm.cv.value) : null, cm: fm.cm.value || null, note: fm.note.value.trim(), tit: fm.tit.value.trim()
    });
    if (!x.id) x.id = uid('b');
    if (x.tp !== 'sim') {
      x.legs = fm._legs.map(function (l) { return { sp: l.sp || x.sp, comp: (l.comp || '').trim(), conf: (l.conf || '').trim(), mk: (l.mk || '').trim(), sel: (l.sel || '').trim(), ln: (l.ln || '').trim(), odd: GP.parseNum(String(l.odd || '')) || null, s: l.s || 'pend' }; });
      if (!x.comp && x.legs[0]) x.comp = x.legs[0].comp;
      if (x.tp === 'cri' && x.legs[0] && x.legs[0].conf && !x.ta) { var cc = x.legs[0].conf.split(/\s+x\s+/i); x.ta = cc[0] || ''; x.tb = cc[1] || ''; }
    } else x.legs = [];
    return x;
  }
  Object.assign(GP.acts, {
    ftp: function (el) { var fm = GP.$('#ff'); fm._tp = el.dataset.v; GP.$$('[data-act=ftp]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === el)); }); GP.$('#simBox').hidden = fm._tp !== 'sim'; GP.$('#legBox').hidden = fm._tp === 'sim'; if (fm._tp !== 'sim' && !fm._legs.length) { fm._legs = [{ sp: fm.sp.value, comp: fm.comp.value, conf: [fm.ta.value, fm.tb.value].filter(Boolean).join(' x '), mk: fm.mk.value, sel: fm.sel.value, ln: fm.ln.value, odd: fm.odd.value, s: 'pend' }, { sp: fm.sp.value, s: 'pend' }]; } renderLegs(fm); if (!fm._titEdited) fm.tit.value = C.title(readFull(fm)); },
    legAdd: function () { var fm = GP.$('#ff'); fm._legs.push({ sp: fm.sp.value, s: 'pend' }); renderLegs(fm); },
    legDel: function (el) { var fm = GP.$('#ff'); fm._legs.splice(+el.dataset.i, 1); renderLegs(fm); autoOdd(fm); },
    fdel: function (el) { if (el.dataset.ok) { GP.delBet(el.dataset.id); GP.close(); GP.toast('Aposta apagada.'); GP.render(); return; } el.dataset.ok = 1; el.textContent = 'confirmar'; setTimeout(function () { if (el.isConnected) { delete el.dataset.ok; el.textContent = t('apagar'); } }, 3500); }
  });

  /* salvar: código, % da banca, título */
  GP.saveBet = function (x, isNew) {
    var all = GP.bets().filter(function (b) { return b.id !== x.id; });
    var old = GP.bet(x.id);
    if (isNew || !old || old.at !== x.at || old.h !== x.h || old.st !== x.st) {
      var bk = C.bank(all, S.meta.cash) - 0; var bAt = GP.bankAt(x.at); var basis = bAt > 0 ? bAt : bk;
      x.pct = basis > 0 && !x.fb ? C.r2(x.st / basis * 100) : 0;
    }
    if (!x.tit) x.tit = C.title(x);
    x.code = C.codeFor(x, all, GP.house(x.h).sigla, GP.tz());
    x.inc = !(x.comp || (x.legs && x.legs.length && x.legs[0].comp));
    if (x.draftId) { S.drafts = S.drafts.filter(function (d) { return d.id !== x.draftId; }); delete x.draftId; GP.saveDrafts(); }
    GP.putBet(x);
    /* recalcula a sequência dos outros bilhetes do mesmo dia/casa/tipo */
    var day = GP.dk(x.at);
    GP.bets().forEach(function (b) { if (b.id !== x.id && b.h === x.h && b.tp === x.tp && GP.dk(b.at) === day) { var c = C.codeFor(b, GP.bets(), GP.house(b.h).sigla, GP.tz()); if (c !== b.code) { b.code = c; GP.saveMonth(mkey(b.at)); } } });
    GP.close(); GP.toast(isNew ? 'Aposta salva · ' + x.code : 'Aposta atualizada.'); GP.render();
  };

  /* ---------- detalhe e liquidação ---------- */
  GP.detail = function (id) {
    var b = GP.bet(id); if (!b) return; var h = GP.house(b.h), p = C.profit(b);
    var kv = [[t('casa'), h.label], [t('esporte'), GP.SPN[b.sp]], [t('competicao'), b.comp || '—'], [t('fase'), b.fase], [t('confronto'), [b.ta, b.tb].filter(Boolean).join(' x ')], [t('mercado'), b.mk], [t('selecao'), b.sel], [t('linha'), b.ln], [t('tipo'), t(b.tp === 'sim' ? 'simples' : b.tp === 'mult' ? 'multipla' : 'criar')], [t('odd'), GP.n2(b.odd)], [t('stake'), GP.money(b.st) + (b.pct ? ' · ' + GP.pct(b.pct) + ' da banca' : '')], ['', b.fb ? 'freebet (não sai da banca)' : ''], [t('dataHora'), GP.fdt(b.at, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })], [b.live ? t('aoVivo') : t('preJogo'), ''], [t('cripto'), b.cv ? b.cv + ' ' + (b.cm || '') : ''], [t('codigo'), b.code], [t('comentario'), b.note]];
    Object.keys(b.ex || {}).forEach(function (k) { kv.push([{ fmt: 'formato', mapa: 'mapa', rodada: 'rodada', tempo: 'tempo', fase2: 'fase', semana: 'semana', cat: 'categoria', sup: 'superfície', set: 'set', ply: 'jogador' }[k] || k, b.ex[k]]); });
    if (b.s === 'co') kv.push(['valor do cashout', GP.money(b.co)]);
    if (b.s === 'cop') kv.push(['cashout parcial', GP.money(b.cpv) + ' por ' + GP.money(b.cps) + ' da stake · restante: ' + t('st_' + (b.rest || 'pend'))]);
    if (b.s === 'ref') kv.push(['reembolso', b.refT === 'freebet' ? 'em freebet' : 'em saldo']);
    var legs = (b.legs || []).length ? '<h2 style="margin-top:18px">' + t('perna') + 's</h2><div class="card" style="box-shadow:none;background:var(--s2)">' + b.legs.map(function (l, i) { return '<div class="row"><span class="t"><b>' + esc([l.mk, l.sel].filter(Boolean).join(' · ') || '—') + '</b><small>' + esc([l.conf, l.comp, l.ln].filter(Boolean).join(' · ')) + '</small></span><span class="r"><b class="tn">' + (l.odd ? GP.n2(l.odd) : '') + '</b><select class="inp" style="height:32px;font-size:13px;margin-top:4px" data-legset="' + i + '" data-id="' + esc(b.id) + '">' + ['pend', 'green', 'red', 'void', 'hg', 'hr'].map(function (s) { return opt(s, t('st_' + s), (l.s || 'pend') === s); }).join('') + '</select></span></div>'; }).join('') + '<p class="sm" style="margin:8px 0 0">As pernas mostram quem bateu. As análises usam só o resultado do bilhete.</p></div>' : '';
    GP.sheet(GP.shHead(b.tit || C.title(b)) + '<div style="display:flex;gap:8px;align-items:center;margin-bottom:12px"><span class="tag ' + b.s + '">' + t('st_' + b.s) + '</span>' + (C.settled(b) ? '<b class="tn ' + GP.cls(p) + '">' + GP.money(p, true) + '</b>' : '') + '</div>' +
      '<div>' + kv.filter(function (x) { return x[1] || (x[0] && !x[1] && (x[0] === t('aoVivo') || x[0] === t('preJogo'))); }).map(function (x) { return '<div class="kv"><span>' + esc(x[0]) + '</span><b>' + esc(x[1] || '') + '</b></div>'; }).join('') + '</div>' + legs +
      '<div class="kv"><span>registrada</span><b>' + (b.created ? GP.fdt(b.created) : '—') + '</b></div>' + (b.set ? '<div class="kv"><span>liquidada</span><b>' + GP.fdt(b.set) + '</b></div>' : '') +
      '<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:16px"><button class="btn s2 sm2" type="button" data-act="dEdit" data-id="' + esc(b.id) + '">' + t('editar') + '</button><button class="btn sm2" type="button" data-act="settle" data-id="' + esc(b.id) + '">' + t('liquidar') + '</button><button class="btn s2 sm2" type="button" data-act="dDup" data-id="' + esc(b.id) + '">' + t('duplicar') + '</button><button class="btn dg sm2" type="button" data-act="fdel" data-id="' + esc(b.id) + '">' + t('apagar') + '</button></div>');
    GP.$$('[data-legset]').forEach(function (s) { s.addEventListener('change', function () { var x = GP.bet(s.dataset.id); x.legs[+s.dataset.legset].s = s.value; GP.putBet(x); GP.toast('Perna atualizada.'); }); });
  };
  Object.assign(GP.acts, {
    dEdit: function (el) { GP.fullForm(JSON.parse(JSON.stringify(GP.bet(el.dataset.id))), false); },
    dDup: function (el) { var b = JSON.parse(JSON.stringify(GP.bet(el.dataset.id))); b.id = uid('b'); b.s = 'pend'; b.at = new Date().toISOString(); delete b.set; delete b.code; delete b.co; delete b.cpv; delete b.cps; delete b.rest; (b.legs || []).forEach(function (l) { l.s = 'pend'; }); GP.fullForm(b, true); }
  });
  GP.settleTo = function (id, s, extra) {
    var b = GP.bet(id); if (!b) return;
    b = JSON.parse(JSON.stringify(b)); b.s = s; Object.assign(b, extra || {});
    if (s === 'pend') { delete b.set; } else b.set = new Date().toISOString();
    if (s === 'cop' && !b.cpAt) b.cpAt = new Date().toISOString();
    if (s === 'ref' && b.refT === 'freebet') { S.meta.cash.push({ id: uid('c'), t: 'fbr', h: b.h, v: b.st, at: new Date().toISOString(), note: 'reembolso em freebet · ' + (b.code || '') }); GP.saveMeta(); }
    GP.putBet(b); GP.close(); GP.toast(t('st_' + s) + ' · ' + GP.money(C.profit(b), true)); GP.render();
    var al = GP.alerts().filter(function (a) { return a.k === 'reds' || a.k === 'lim'; }); if (al.length) setTimeout(function () { GP.toast(al[0].txt, 3500); }, 2700);
  };
  GP.settleSheet = function (id) {
    var b = GP.bet(id); if (!b) return;
    GP.sheet(GP.shHead(t('liquidar')) + '<p class="sm" style="margin-top:-6px">' + esc(b.tit || C.title(b)) + ' · ' + GP.n2(b.odd) + ' · ' + GP.money(b.st) + '</p><div class="stg">' +
      C.ST.map(function (s) { return '<button type="button" data-act="setS" data-id="' + esc(id) + '" data-s="' + s + '" class="' + (b.s === s ? 'tag ' + s : '') + '" style="height:44px;border-radius:12px">' + t('st_' + s) + '</button>'; }).join('') + '</div><div id="setX" style="margin-top:12px"></div>');
  };
  Object.assign(GP.acts, {
    setS: function (el) {
      var id = el.dataset.id, s = el.dataset.s, b = GP.bet(id), box = GP.$('#setX');
      if (s === 'co') { box.innerHTML = '<form id="sx" class="fl"><label class="fd f">valor recebido no cashout<input class="inp tn" name="v" inputmode="decimal" required></label><button class="btn br f" type="submit">' + t('confirmar') + '</button></form>'; GP.$('#sx').onsubmit = function (e) { e.preventDefault(); var v = GP.parseNum(this.v.value); if (!(v >= 0)) return; GP.settleTo(id, 'co', { co: v }); }; return; }
      if (s === 'cop') { box.innerHTML = '<form id="sx" class="fl"><label class="fd">valor tirado<input class="inp tn" name="v" inputmode="decimal" value="' + (b.cpv ? GP.n2(b.cpv) : '') + '" required></label><label class="fd">parte da stake que saiu<input class="inp tn" name="p" inputmode="decimal" value="' + (b.cps ? GP.n2(b.cps) : '') + '" required></label><label class="fd f">o restante<select class="inp" name="r">' + ['pend', 'green', 'red', 'hg', 'hr', 'void'].map(function (x) { return opt(x, t('st_' + x), (b.rest || 'pend') === x); }).join('') + '</select></label><button class="btn br f" type="submit">' + t('confirmar') + '</button></form>'; GP.$('#sx').onsubmit = function (e) { e.preventDefault(); var v = GP.parseNum(this.v.value), p = GP.parseNum(this.p.value); if (!(v >= 0) || !(p > 0) || p > b.st) { GP.toast('Parte da stake entre 0 e ' + GP.money(b.st) + '.'); return; } GP.settleTo(id, 'cop', { cpv: v, cps: p, rest: this.r.value }); }; return; }
      if (s === 'ref') { box.innerHTML = '<div class="stg"><button type="button" data-act="setRef" data-id="' + esc(id) + '" data-v="saldo">devolveu em saldo</button><button type="button" data-act="setRef" data-id="' + esc(id) + '" data-v="freebet">devolveu em freebet</button></div>'; return; }
      GP.settleTo(id, s);
    },
    setRef: function (el) { GP.settleTo(el.dataset.id, 'ref', { refT: el.dataset.v }); }
  });
})();
