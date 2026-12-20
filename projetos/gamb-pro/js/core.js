/* gamb· pro — núcleo de cálculo (sem DOM). Fórmulas da seção 8 do prompt. */
(function (root) {
  'use strict';
  var ST = ['pend', 'green', 'red', 'void', 'hg', 'hr', 'co', 'cop', 'ref', 'canc'];
  var DECIDED = { green: 1, red: 1, hg: 1, hr: 1 };
  var CASHIN = { ini: 1, dep: 1, bon: 1, aj: 1 };

  function r2(x) { return Math.round((x + Number.EPSILON) * 100) / 100; }
  function num(x) { x = +x; return isFinite(x) ? x : 0; }

  /* lucro de uma aposta */
  function profit(b) {
    var S = num(b.st), O = num(b.odd), s = b.s;
    if (b.fb) {
      if (s === 'green') return S * (O - 1);
      if (s === 'hg') return S / 2 * (O - 1);
      if (s === 'co') return num(b.co);
      if (s === 'cop') return num(b.cpv) + restProfit(b, true);
      return 0;
    }
    switch (s) {
      case 'green': return S * (O - 1);
      case 'red': return -S;
      case 'hg': return S / 2 * (O - 1);
      case 'hr': return -S / 2;
      case 'co': return num(b.co) - S;
      case 'cop': return (num(b.cpv) - num(b.cps)) + restProfit(b, false);
      case 'ref': return b.refT === 'freebet' ? -S : 0;
      default: return 0; // pend, void, canc
    }
  }
  function restProfit(b, fb) {
    var R = Math.max(0, num(b.st) - num(b.cps)), O = num(b.odd);
    switch (b.rest) {
      case 'green': return R * (O - 1);
      case 'red': return fb ? 0 : -R;
      case 'hg': return R / 2 * (O - 1);
      case 'hr': return fb ? 0 : -R / 2;
      default: return 0;
    }
  }
  function settled(b) { return b.s !== 'pend' && !(b.s === 'cop' && (!b.rest || b.rest === 'pend')); }
  function pendingStake(b) {
    if (b.fb) return 0;
    if (b.s === 'pend') return num(b.st);
    if (b.s === 'cop' && (!b.rest || b.rest === 'pend')) return Math.max(0, num(b.st) - num(b.cps));
    return 0;
  }
  /* lucro já realizado (cashout parcial pendente realiza só a parte tirada) */
  function realized(b) {
    if (b.s === 'pend') return 0;
    if (b.s === 'cop' && (!b.rest || b.rest === 'pend')) return b.fb ? num(b.cpv) : num(b.cpv) - num(b.cps);
    return profit(b);
  }
  function inVolume(b) { return !b.fb && settled(b) && b.s !== 'void' && b.s !== 'canc' && !(b.s === 'ref'); }

  /* odd total da múltipla: perna anulada sai da conta */
  function legsOdd(legs) {
    var o = 1, any = false;
    (legs || []).forEach(function (l) {
      if (l.s === 'void' || l.s === 'canc') return;
      var x = num(l.odd); if (x > 1) { o *= l.s === 'hg' ? (1 + (x - 1) / 2) : x; any = true; }
    });
    return any ? Math.round(o * 1000) / 1000 : 0;
  }

  /* caixa */
  function cashBank(cash, house) {
    var v = 0;
    (cash || []).forEach(function (m) {
      if (house && m.h !== house) return;
      if (CASHIN[m.t]) v += num(m.v); else if (m.t === 'saq') v -= Math.abs(num(m.v));
    });
    return v;
  }
  function capital(cash) {
    var v = 0;
    (cash || []).forEach(function (m) { if (m.t === 'ini' || m.t === 'dep') v += num(m.v); else if (m.t === 'saq') v -= Math.abs(num(m.v)); });
    return v;
  }
  function bank(bets, cash, house) {
    var v = cashBank(cash, house);
    (bets || []).forEach(function (b) { if (!house || b.h === house) v += realized(b); });
    return v;
  }
  function available(bets, cash, house) {
    var p = 0; (bets || []).forEach(function (b) { if (b.h === house) p += pendingStake(b); });
    return bank(bets, cash, house) - p;
  }
  function exposure(bets, cash) {
    var p = 0; (bets || []).forEach(function (b) { p += pendingStake(b); });
    var bk = bank(bets, cash); return { v: p, pct: bk > 0 ? p / bk * 100 : 0 };
  }

  /* faixas de odd */
  var BANDS = [[1.01, 1.49], [1.5, 1.79], [1.8, 2.09], [2.1, 2.99], [3, 4.99], [5, 1e9]];
  function band(o) {
    o = num(o);
    for (var i = 0; i < BANDS.length; i++) if (o >= BANDS[i][0] - 1e-9 && o <= BANDS[i][1] + 0.0049) return i;
    return o < 1.01 ? 0 : 5;
  }
  function bandLabel(i) { var b = BANDS[i]; return i === 5 ? '5.00+' : b[0].toFixed(2) + '–' + b[1].toFixed(2); }

  /* métricas de um conjunto de apostas */
  function metrics(bets) {
    var m = { n: 0, set: 0, pend: 0, profit: 0, fbProfit: 0, vol: 0, yield: 0, green: 0, red: 0, hg: 0, hr: 0, dec: 0, hit: 0, exp: 0, diff: 0, oddAvg: 0, oddW: 0, stAvg: 0, pctAvg: 0, maxW: 0, maxL: 0, bestStreakW: 0, bestStreakL: 0, cur: 0, curT: '' };
    var oddS = 0, oddWn = 0, oddWd = 0, impS = 0, stS = 0, stN = 0, pctS = 0, pctN = 0;
    var list = (bets || []).slice().sort(function (a, b) { return (a.at || '').localeCompare(b.at || ''); });
    var run = 0, runT = '';
    list.forEach(function (b) {
      m.n++;
      if (!settled(b)) { m.pend++; }
      if (settled(b)) {
        m.set++;
        var p = profit(b);
        if (b.fb) m.fbProfit += p; else m.profit += p;
        if (p > m.maxW) m.maxW = p; if (p < m.maxL) m.maxL = p;
        if (inVolume(b)) m.vol += num(b.st);
      }
      if (!b.fb && num(b.st) > 0) { stS += num(b.st); stN++; if (b.pct != null) { pctS += num(b.pct); pctN++; } }
      if (DECIDED[b.s]) {
        m.dec++; m[b.s]++;
        var o = num(b.odd); oddS += o; oddWn += o * num(b.st); oddWd += num(b.st); impS += o > 0 ? 1 / o : 0;
        var t = (b.s === 'green' || b.s === 'hg') ? 'W' : 'L';
        if (t === runT) run++; else { run = 1; runT = t; }
        if (t === 'W' && run > m.bestStreakW) m.bestStreakW = run;
        if (t === 'L' && run > m.bestStreakL) m.bestStreakL = run;
      }
    });
    m.cur = run; m.curT = runT;
    m.yield = m.vol > 0 ? m.profit / m.vol * 100 : 0;
    m.hit = m.dec ? (m.green + 0.5 * m.hg) / m.dec * 100 : 0;
    m.exp = m.dec ? impS / m.dec * 100 : 0;
    m.diff = m.hit - m.exp;
    m.oddAvg = m.dec ? oddS / m.dec : 0;
    m.oddW = oddWd ? oddWn / oddWd : 0;
    m.stAvg = stN ? stS / stN : 0;
    m.pctAvg = pctN ? pctS / pctN : 0;
    return m;
  }

  /* série diária da banca + drawdown */
  function dayKey(iso, tz) {
    var d = new Date(iso);
    try { return new Intl.DateTimeFormat('en-CA', { timeZone: tz || undefined, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d); }
    catch (e) { return iso.slice(0, 10); }
  }
  function series(bets, cash, tz) {
    var ev = [];
    (cash || []).forEach(function (m) {
      var v = CASHIN[m.t] ? num(m.v) : m.t === 'saq' ? -Math.abs(num(m.v)) : 0;
      if (v) ev.push({ t: m.at, v: v, c: 1 });
    });
    (bets || []).forEach(function (b) {
      if (b.s === 'cop') {
        var part = b.fb ? num(b.cpv) : num(b.cpv) - num(b.cps);
        ev.push({ t: b.cpAt || b.set || b.at, v: part });
        if (b.rest && b.rest !== 'pend') ev.push({ t: b.set || b.at, v: restProfit(b, b.fb) });
      } else if (settled(b)) ev.push({ t: b.set || b.at, v: profit(b) });
    });
    ev.sort(function (a, b) { return (a.t || '').localeCompare(b.t || ''); });
    var byDay = {}, order = [], bal = 0, pl = 0;
    ev.forEach(function (e) { bal += e.v; if (!e.c) pl += e.v; var k = dayKey(e.t, tz); if (!(k in byDay)) order.push(k); byDay[k] = { v: bal, pl: pl }; });
    var pts = order.map(function (k) { return { d: k, v: r2(byDay[k].v), pl: r2(byDay[k].pl) }; });
    /* drawdown pela curva de lucro das apostas (saque não é perda); % sobre a banca no pico */
    var peak = 0, peakBank = 0, peakD = pts.length ? pts[0].d : null, dd = { v: 0, pct: 0, peakD: null, troughD: null, recD: null, rec: true }, open = null;
    pts.forEach(function (p) {
      if (p.pl >= peak - 1e-9) {
        if (open && !open.recD) open.recD = p.d;
        peak = p.pl; peakBank = p.v; peakD = p.d;
      }
      var drop = peak - p.pl;
      if (drop > dd.v + 1e-9) { dd = { v: r2(drop), pct: peakBank > 0 ? drop / peakBank * 100 : 0, peakD: peakD, troughD: p.d, recD: null, rec: false }; open = dd; }
    });
    dd.rec = dd.v === 0 || !!dd.recD;
    return { pts: pts, dd: dd };
  }
  function daysBetween(a, b) { return Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5); }

  /* agrupamentos */
  function groupBy(bets, keyFn) {
    var g = {};
    (bets || []).forEach(function (b) {
      var ks = keyFn(b); if (ks == null || ks === '') return;
      (Array.isArray(ks) ? ks : [ks]).forEach(function (k) { if (!k) return; (g[k] = g[k] || []).push(b); });
    });
    return Object.keys(g).map(function (k) { var m = metrics(g[k]); m.key = k; m.bets = g[k]; return m; });
  }

  /* código CASA-TIPO-AAAAMMDD-HHhMM-SEQ */
  var TP = { sim: 'SIM', mult: 'MULT', cri: 'CRI' };
  function localParts(iso, tz) {
    var d = new Date(iso), o = {};
    try {
      new Intl.DateTimeFormat('en-GB', { timeZone: tz || undefined, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(d).forEach(function (p) { o[p.type] = p.value; });
    } catch (e) { var s = iso; o = { year: s.slice(0, 4), month: s.slice(5, 7), day: s.slice(8, 10), hour: s.slice(11, 13), minute: s.slice(14, 16) }; }
    if (o.hour === '24') o.hour = '00';
    return o;
  }
  function codeFor(b, all, sigla, tz) {
    var p = localParts(b.at, tz), day = p.year + p.month + p.day;
    var same = (all || []).filter(function (x) {
      if (x.h !== b.h || x.tp !== b.tp) return false;
      var q = localParts(x.at, tz); return q.year + q.month + q.day === day;
    }).concat(all.some(function (x) { return x.id === b.id; }) ? [] : [b]);
    same.sort(function (a, c) { return (a.at || '').localeCompare(c.at || '') || String(a.id).localeCompare(String(c.id)); });
    var seq = 1; for (var i = 0; i < same.length; i++) if (same[i].id === b.id) { seq = i + 1; break; }
    return (sigla || 'CAS').toUpperCase() + '-' + (TP[b.tp] || 'SIM') + '-' + day + '-' + p.hour + 'h' + p.minute + '-' + String(seq).padStart(2, '0');
  }
  function title(b) {
    var conf = [b.ta, b.tb].filter(Boolean).join(' x ');
    var a = [b.mk, b.sel].filter(Boolean).join(' · ');
    if (b.tp !== 'sim' && b.legs && b.legs.length) a = (b.tp === 'cri' ? 'Criar aposta' : 'Múltipla') + ' · ' + b.legs.length + ' seleções';
    return a + (conf ? ' — ' + conf : '');
  }

  root.GPC = { ST: ST, profit: profit, settled: settled, realized: realized, pendingStake: pendingStake, inVolume: inVolume, legsOdd: legsOdd, cashBank: cashBank, capital: capital, bank: bank, available: available, exposure: exposure, band: band, bandLabel: bandLabel, BANDS: BANDS, metrics: metrics, series: series, groupBy: groupBy, codeFor: codeFor, title: title, dayKey: dayKey, localParts: localParts, daysBetween: daysBetween, r2: r2 };
  if (typeof module !== 'undefined') module.exports = root.GPC;
})(typeof window !== 'undefined' ? window : globalThis);
