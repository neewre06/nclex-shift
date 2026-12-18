/* Readiness ladder (v0.54-R45.0; night chest and Weekly Shift Report data R45.1; answers per bed and single-card beds R45.3). Pure logic, no DOM. Saved inside main progress as st.ready.
   Every high-yield card and every case question sits on a five-step ladder, shown as a card frame:
     New → Common (Seen) → Uncommon (Learned) → Rare (Held) → Holo (Locked in)
   Rules:
   - Only an answer given without help moves a frame up. A hint, the Strategy Lens or a revealed answer still
     counts as Seen, never more.
   - Uncommon: right without help once.
   - Rare: right without help again on a day 7 or more days after the first unaided right answer.
   - Holo: right without help 21 or more days after it. A card also needs one linked case question right without
     help on or after that first day. A case question is already a case question.
   - A miss restarts the spacing clock. Anything ever Learned stays at least Uncommon.
   - Same-day repeats never add a new day; days are calendar days on the app's clock.
   Area and topic links for cards are builder metadata (draft, for E to correct), like registry.js. */
(function (root) {
  'use strict';
  var FRAMES = ['New', 'Common', 'Uncommon', 'Rare', 'Holo'];
  var STEPS = ['New', 'Seen', 'Learned', 'Held', 'Locked in'];
  var HELD = 7, LOCKED = 21, OK_MAX = 7, LOG_MAX = 120, SNAP_MAX = 10, LIST_MAX = 20;
  // Per-day log: r/h rises to Rare/Holo, l rises to Uncommon, d drops after a miss, u unaided right answers, a answers,
  // s1/s1r answers marked sure (and right), s0/s0r marked not sure (and right); sw sure-but-wrong keys; dk drops [key, from, to];
  // ar answers per bed (client-need area code → count, R45.3).
  var LOG_N = ['r', 'h', 'd', 'l', 'u', 'a', 's1', 's1r', 's0', 's0r'];
  function blank() { var e = {}; LOG_N.forEach(function (f) { e[f] = 0; }); e.sw = []; e.dk = []; e.ar = {}; return e; }
  var KEY = /^(c:HY-[A-Z]{2}-\d{2}|i:[A-Za-z0-9_-]{1,40})$/;
  var DAY = /^\d{4}-\d\d-\d\d$/;

  // The 8 NCLEX-RN client-need areas, biggest exam share first (2026 test plan, share of the exam in %).
  var AREAS = [
    ['CN-MOC', 'Management of Care', 15, 21], ['CN-PPT', 'Pharmacological and Parenteral Therapies', 13, 19],
    ['CN-PA', 'Physiological Adaptation', 11, 17], ['CN-SIPC', 'Safety and Infection Prevention and Control', 10, 16],
    ['CN-RRP', 'Reduction of Risk Potential', 9, 15], ['CN-HPM', 'Health Promotion and Maintenance', 6, 12],
    ['CN-PSY', 'Psychosocial Integrity', 6, 12], ['CN-BCC', 'Basic Care and Comfort', 6, 12]
  ];
  var AREA_OF_NAME = {}, AREA_OF_CODE = {}; AREAS.forEach(function (a) { AREA_OF_NAME[a[1]] = a[0]; AREA_OF_CODE[a[0]] = a; });
  // Card system text → client-need area. First match wins. Draft metadata.
  // Single cards whose bed differs from the rule below (R45.3, from the reviewed care-bundle grouping). Draft metadata.
  var CARD_AREA_ID = {
    'HY-MC-03': 'CN-SIPC', 'HY-MC-07': 'CN-SIPC', 'HY-MC-04': 'CN-SIPC', 'HY-MC-05': 'CN-SIPC',
    'HY-PS-01': 'CN-PPT', 'HY-PS-02': 'CN-PPT', 'HY-PS-13': 'CN-PPT',
    'HY-OB-11': 'CN-PA', 'HY-OB-17': 'CN-PA', 'HY-OB-18': 'CN-PA', 'HY-OB-02': 'CN-PA', 'HY-OB-10': 'CN-PA', 'HY-OB-14': 'CN-PA', 'HY-SG-01': 'CN-PA'
  };
  var CARD_AREA = [
    [/^Pharmacology/, 'CN-PPT'], [/^Management of Care/, 'CN-MOC'], [/^Infection Control/, 'CN-SIPC'], [/^Psychiatric/, 'CN-PSY'],
    [/^IV Therapy/, 'CN-PPT'],
    [/Nutrition|Mobility|Wound|Integumentary|Comfort|Elimination|Post-Amputation|Rehab/, 'CN-BCC'],
    [/Safety|Endoscopy|Interventional|Decompression|Diagnostic|Dialysis Access|Procedure|Perioperative|Monitoring|Mechanical Support/, 'CN-RRP'],
    [/Antepartum|Early Pregnancy|Postpartum|Newborn Care|Growth|Development|Environmental Health|Immuniz|Screening|Prenatal|Metabolic & Nutrition/, 'CN-HPM']
  ];
  // Card ID prefix → case-file branches (registry.js) that count as "a case question on this topic". Draft metadata.
  var CARD_BRANCH = {
    AN: ['Respiratory', 'Emergency & Critical Care'], CC: ['Emergency & Critical Care'], CV: ['Cardiovascular'],
    EL: ['Renal & Urological', 'Cardiovascular'], EN: ['Endocrine'], GI: ['Gastrointestinal & Hepatic'], HM: ['Hematology & Oncology'],
    IC: ['Safety & Infection Prevention'], IM: ['Hematology & Oncology', 'Safety & Infection Prevention'], IV: ['Pharmacology', 'Fundamentals'],
    MC: ['Leadership & Management'], MS: ['Musculoskeletal', 'Geriatric'], NE: ['Neurological'], OB: ['Maternal & Newborn'], PD: ['Pediatric'],
    PH: ['Pharmacology'], PS: ['Psychiatric'], RE: ['Respiratory'], RN: ['Renal & Urological'], SG: ['Perioperative', 'Integumentary & Burns']
  };

  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function isRec(x) { return x !== null && typeof x === 'object' && !Array.isArray(x); }
  function num(d) { var p = d.split('-').map(Number); return Math.round(Date.UTC(p[0], p[1] - 1, p[2]) / 86400000); }
  function add(d, n) { return new Date((num(d) + n) * 86400000).toISOString().slice(0, 10); }
  function realDay(d) { return typeof d === 'string' && DAY.test(d) && add(d, 0) === d; }
  function int(x, lo, hi, dflt) { return Number.isInteger(x) && x >= lo && x <= hi ? x : dflt; }
  function gap(a, b) { return num(b) - num(a); }

  // Saved data is repaired, never rejected: one bad record must not cost the rest.
  function clean(r) {
    var out = { v: 1, items: {}, log: {}, seeded: '', chest: { o: '' }, snaps: {}, focus: null, rep: '' };
    if (!isRec(r)) return out;
    if (realDay(r.seeded)) out.seeded = r.seeded;
    if (isRec(r.items)) Object.keys(r.items).forEach(function (k) {
      var x = r.items[k]; if (!KEY.test(k) || !isRec(x) || !realDay(x.f)) return;
      var ok = Array.isArray(x.ok) ? x.ok.filter(function (d, i, a) { return realDay(d) && a.indexOf(d) === i; }).sort() : [];
      if (ok.length > OK_MAX) ok = [ok[0]].concat(ok.slice(-(OK_MAX - 1)));
      out.items[k] = { f: x.f, l: realDay(x.l) ? x.l : x.f, n: int(x.n, 1, 99999, 1), ok: ok, L: x.L === 1 || ok.length ? 1 : 0,
        m: realDay(x.m) ? x.m : '', r: realDay(x.r) ? x.r : (ok.length ? ok[ok.length - 1] : ''), hi: int(x.hi, 0, 4, 0) };
    });
    if (isRec(r.log)) Object.keys(r.log).filter(realDay).sort().slice(-LOG_MAX).forEach(function (d) {
      var h = r.log[d]; if (!isRec(h)) return;
      var e = blank(); LOG_N.forEach(function (f) { e[f] = int(h[f], 0, 99999, 0); });
      e.sw = Array.isArray(h.sw) ? h.sw.filter(function (k, i, a) { return typeof k === 'string' && KEY.test(k) && a.indexOf(k) === i; }).slice(0, LIST_MAX) : [];
      if (isRec(h.ar)) AREAS.forEach(function (a) { var v = int(h.ar[a[0]], 1, 99999, 0); if (v) e.ar[a[0]] = v; });
      e.dk = Array.isArray(h.dk) ? h.dk.filter(function (x) { return Array.isArray(x) && typeof x[0] === 'string' && KEY.test(x[0]) && int(x[1], 0, 4, -1) >= 0 && int(x[2], 0, 4, -1) >= 0; }).slice(0, LIST_MAX).map(function (x) { return [x[0], x[1], x[2]]; }) : [];
      out.log[d] = e;
    });
    if (isRec(r.chest) && realDay(r.chest.o)) out.chest.o = r.chest.o;
    if (isRec(r.snaps)) Object.keys(r.snaps).filter(realDay).sort().slice(-SNAP_MAX).forEach(function (w) {
      var x = r.snaps[w]; if (!isRec(x)) return;
      var j = Array.isArray(x.j) && x.j.length === 6 ? x.j.map(function (v) { return v === null ? null : int(v, 0, 100, null); }) : [null, null, null, null, null, null];
      var b = {}; if (isRec(x.b)) AREAS.forEach(function (a) { var v = int(x.b[a[0]], 0, 100, -1); if (v >= 0) b[a[0]] = v; });
      out.snaps[w] = { j: j, b: b };
    });
    if (isRec(r.focus) && AREA_OF_CODE[r.focus.a] && realDay(r.focus.w)) out.focus = { a: r.focus.a, w: r.focus.w };
    if (realDay(r.rep)) out.rep = r.rep;
    return out;
  }
  function ensure(st) { var s = clone(st || {}); s.ready = clean(s.ready); return s; }
  function rec(st, k) { return (st && st.ready && st.ready.items && st.ready.items[k]) || null; }

  // ctx: { area: {key: areaCode}, link: {cardKey: [itemKeys]}, back: {itemKey: [cardKeys]} } from build().
  function caseLinked(st, k, x, ctx) {
    var L = ctx && ctx.link && ctx.link[k]; if (!L || !L.length || !x.ok.length) return false;
    var from = x.ok[0];
    return L.some(function (ik) { var y = rec(st, ik); return y && y.r && y.r >= from; });
  }
  // 0 New, 1 Common, 2 Uncommon, 3 Rare, 4 Holo
  function step(st, k, ctx) {
    var x = rec(st, k); if (!x) return 0;
    if (!x.ok.length) return x.L ? 2 : 1;
    var span = gap(x.ok[0], x.ok[x.ok.length - 1]);
    if (span >= LOCKED && (k.charAt(0) === 'i' || caseLinked(st, k, x, ctx))) return 4;
    if (span >= HELD) return 3;
    return 2;
  }
  // What the next step needs, in plain words, and the first day it can happen.
  function next(st, k, ctx) {
    var x = rec(st, k), s = step(st, k, ctx);
    if (s === 0) return { step: 0, text: 'Answer it once to start.', on: '' };
    if (s === 1) return { step: 1, text: 'Get it right without a hint to reach Uncommon.', on: '' };
    if (!x.ok.length) return { step: 2, text: 'Get it right without a hint to restart the clock.', on: '' };
    if (s === 2) return { step: 2, text: 'Right without a hint on or after this day makes it Rare.', on: add(x.ok[0], HELD) };
    if (s === 3) {
      var timeOk = gap(x.ok[0], x.ok[x.ok.length - 1]) >= LOCKED;
      if (timeOk && k.charAt(0) === 'c') return { step: 3, text: 'One linked case question right without a hint makes it Holo.', on: '', needsCase: true };
      return { step: 3, text: k.charAt(0) === 'c' ? 'Right without a hint on or after this day, plus one linked case question, makes it Holo.' : 'Right without a hint on or after this day makes it Holo.', on: add(x.ok[0], LOCKED) };
    }
    return { step: 4, text: 'Locked in. A miss would restart the clock.', on: '' };
  }

  function logDay(s, today) { var L = s.ready.log; return L[today] = L[today] || blank(); }
  function trimLog(s) { var L = s.ready.log, ks = Object.keys(L).sort(); while (ks.length > LOG_MAX) delete L[ks.shift()]; }

  // One answer. res = { ok, unaided }. Returns { st, ups: [{k, from, to}], downs: [{k, from, to}] }.
  function note(st, k, res, today, ctx) {
    if (!KEY.test(k) || !realDay(today)) return { st: st, ups: [], downs: [] };
    var s = ensure(st), linked = k.charAt(0) === 'i' && ctx && ctx.back && ctx.back[k] ? ctx.back[k] : [];
    var before = {}; [k].concat(linked).forEach(function (q) { before[q] = step(s, q, ctx); });
    var x = s.ready.items[k];
    if (!x) x = s.ready.items[k] = { f: today, l: today, n: 0, ok: [], L: 0, m: '', r: '', hi: 0 };
    x.n++; x.l = today;
    if (res && res.ok && res.unaided) {
      if (x.ok.indexOf(today) < 0) { x.ok.push(today); x.ok.sort(); if (x.ok.length > OK_MAX) x.ok = [x.ok[0]].concat(x.ok.slice(-(OK_MAX - 1))); }
      x.L = 1; x.r = today;
    } else if (res && !res.ok) {
      x.ok = []; x.m = today;
    }
    var ups = [], downs = [], D = logDay(s, today), bed = ctx && ctx.area && ctx.area[k];
    D.a++;
    if (bed) { if (!isRec(D.ar)) D.ar = {}; D.ar[bed] = (D.ar[bed] || 0) + 1; }
    if (res && res.ok && res.unaided) D.u++;
    if (res && typeof res.sure === 'boolean') {
      if (res.sure) { D.s1++; if (res.ok) D.s1r++; else if (D.sw.indexOf(k) < 0 && D.sw.length < LIST_MAX) D.sw.push(k); }
      else { D.s0++; if (res.ok) D.s0r++; }
    }
    Object.keys(before).forEach(function (q) {
      var a = before[q], b = step(s, q, ctx), y = s.ready.items[q];
      if (y && b > y.hi) y.hi = b;
      if (b > a && b >= 3) { ups.push({ k: q, from: a, to: b }); if (b === 3) D.r++; else D.h++; }
      if (b > a && b === 2) D.l++;
      if (b < a && a >= 3) { downs.push({ k: q, from: a, to: b }); D.d++; if (D.dk.length < LIST_MAX) D.dk.push([q, a, b]); }
    });
    trimLog(s);
    return { st: s, ups: ups, downs: downs };
  }

  // Spaced checks: keys whose next step can be earned today. skip(k) leaves out keys handled elsewhere (open misses).
  // A card that only lacks its case question is checked with one of its linked case questions.
  function checks(st, today, ctx, skip, max) {
    var m = (st && st.ready && st.ready.items) || {}, out = [], seen = {};
    Object.keys(m).forEach(function (k) {
      var x = m[k]; if (x.l === today || (skip && skip(k))) return;
      var s = step(st, k, ctx), due = null, ask = k;
      if (s === 1) due = add(x.l, 1);
      else if (s === 2) due = x.ok.length ? add(x.ok[0], HELD) : add(x.l, 1);
      else if (s === 3) {
        var nx = next(st, k, ctx);
        if (nx.needsCase) {
          var L = (ctx && ctx.link && ctx.link[k]) || [];
          ask = L.filter(function (ik) { var y = m[ik]; return !(skip && skip(ik)) && !(y && (y.l === today || (y.r && y.r >= x.ok[0]))); })
            .sort(function (a, b) { var A = m[a] ? 1 : 0, B = m[b] ? 1 : 0; return A - B || (a < b ? -1 : 1); })[0] || null;
          due = ask ? add(x.l, 1) : null;
        } else due = add(x.ok[0], LOCKED);
      }
      if (!due || due > today || !ask || seen[ask]) return;
      seen[ask] = 1; out.push({ k: ask, for: k, due: due, step: s });
    });
    out.sort(function (a, b) { return (a.due < b.due ? -1 : a.due > b.due ? 1 : 0) || (b.step - a.step) || (a.k < b.k ? -1 : 1); });
    return max == null ? out : out.slice(0, max);
  }

  // Ladder totals over a list of keys: [New, Common, Uncommon, Rare, Holo]
  function counts(st, keys, ctx) { var c = [0, 0, 0, 0, 0]; keys.forEach(function (k) { c[step(st, k, ctx)]++; }); return c; }
  // Rises to Rare/Holo and drops from them, over the 7 days ending today.
  function week(st, today) {
    var L = (st && st.ready && st.ready.log) || {}, o = { r: 0, h: 0, d: 0 };
    for (var i = 0; i < 7; i++) { var h = L[add(today, -i)]; if (h) { o.r += h.r; o.h += h.h; o.d += h.d; } }
    return o;
  }
  // Weeks run Monday to Sunday on the app's clock.
  function weekStart(d) { var w = new Date(num(d) * 86400000).getUTCDay(); return add(d, -((w + 6) % 7)); }
  // Night chest: one lamp per answer right without help, on every day since it was last opened, not counting today.
  // Nothing expires and nothing speeds it up; opening it only starts reviews that are already due.
  function lamps(st, today) {
    var R = st && st.ready, L = (R && R.log) || {}, from = R && R.chest && R.chest.o ? R.chest.o : '', n = 0, days = 0;
    Object.keys(L).forEach(function (d) { if (d < today && (!from || d > from) && L[d].u) { n += L[d].u; days++; } });
    return { n: n, days: days, since: from };
  }
  function openChest(st, today) { var s = ensure(st); s.ready.chest.o = today; return s; }
  // Totals for the days from a to b inclusive.
  function span(st, a, b) {
    var L = (st && st.ready && st.ready.log) || {}, o = blank(), days = [];
    Object.keys(L).sort().forEach(function (d) {
      if (d < a || d > b) return; var e = L[d];
      LOG_N.forEach(function (f) { o[f] += e[f] || 0; });
      (e.sw || []).forEach(function (k) { if (o.sw.indexOf(k) < 0) o.sw.push(k); });
      (e.dk || []).forEach(function (x) { o.dk.push(x); });
      if (isRec(e.ar)) Object.keys(e.ar).forEach(function (a) { o.ar[a] = (o.ar[a] || 0) + (e.ar[a] || 0); });
      if (e.a) days.push(d);
    });
    o.days = days; return o;
  }
  function setSnap(st, week, snap) { var s = ensure(st); s.ready.snaps[week] = snap; var ks = Object.keys(s.ready.snaps).sort(); while (ks.length > SNAP_MAX) delete s.ready.snaps[ks.shift()]; return s; }
  function setFocus(st, area, week) { var s = ensure(st); s.ready.focus = area && AREA_OF_CODE[area] ? { a: area, w: week } : null; return s; }
  function focusArea(st, today) { var f = st && st.ready && st.ready.focus; return f && f.w === weekStart(today) ? f.a : null; }
  function upsToday(st, today) { var h = st && st.ready && st.ready.log && st.ready.log[today]; return h ? h.r + h.h : 0; }

  // Lamp: one level per tenth of the area at Rare or Holo.
  function lamp(held, total) {
    if (!total) return { lv: 0, need: 0, pct: 0 };
    var pct = Math.round(100 * held / total), lv = Math.min(10, Math.floor(10 * held / total));
    return { lv: lv, pct: pct, need: lv >= 10 ? 0 : Math.max(1, Math.ceil(total * (lv + 1) / 10) - held) };
  }

  function cardArea(card) {
    if (card && CARD_AREA_ID[card.id]) return CARD_AREA_ID[card.id];
    var sys = String(card.system || '');
    for (var i = 0; i < CARD_AREA.length; i++) if (CARD_AREA[i][0].test(sys)) return CARD_AREA[i][1];
    return 'CN-PA';
  }
  // Built once from content: areas for every key, card→case-question links and the reverse.
  function build(cards, cases, registry) {
    var area = {}, link = {}, back = {}, byBranch = {}, keys = [];
    (cases || []).forEach(function (cs) {
      var a = AREA_OF_NAME[cs.client_need] || 'CN-PA', m = registry && registry.MAP && registry.MAP[cs.id];
      (cs.items || []).forEach(function (it) {
        var k = 'i:' + it.id; if (!KEY.test(k) || area[k]) return; area[k] = a; keys.push(k);
        (m ? m.b : []).forEach(function (b) { (byBranch[b] = byBranch[b] || []).push(k); });
      });
    });
    (cards || []).forEach(function (c) {
      var k = 'c:' + c.id; if (!KEY.test(k)) return; area[k] = cardArea(c); keys.push(k);
      var L = []; (CARD_BRANCH[c.id.slice(3, 5)] || []).forEach(function (b) { (byBranch[b] || []).forEach(function (ik) { if (L.indexOf(ik) < 0) L.push(ik); }); });
      link[k] = L; L.forEach(function (ik) { (back[ik] = back[ik] || []).push(k); });
    });
    return { area: area, link: link, back: back, keys: keys };
  }

  // First run only: earlier answers become Seen or Learned. Their dates are not known, so spacing starts today.
  // src: { hyStats: {cid: {firstTryKeys, missedRounds, attempts}}, hyGlances: {cid: n}, closedBest: {caseId: pct}, caseItems: {caseId: [itemIds]} }
  function seed(st, today, src) {
    if (st && isRec(st.ready)) return ensure(st);
    var s = ensure(st), it = s.ready.items; src = src || {};
    function put(k, learned) {
      if (!KEY.test(k)) return;
      var x = it[k] || (it[k] = { f: today, l: today, n: 1, ok: [], L: 0, m: '', r: '', hi: 1 });
      if (learned && !x.ok.length) { x.ok = [today]; x.L = 1; x.r = today; x.hi = 2; }
    }
    var hs = isRec(src.hyStats) ? src.hyStats : {}, hg = isRec(src.hyGlances) ? src.hyGlances : {};
    Object.keys(hs).forEach(function (cid) { var h = hs[cid]; if (!isRec(h)) return; var right = Array.isArray(h.firstTryKeys) && h.firstTryKeys.length > 0; if (right || (h.attempts || 0) > 0) put('c:' + cid, right); });
    Object.keys(hg).forEach(function (cid) { if ((hg[cid] || 0) > 0) put('c:' + cid, false); });
    var bad = {}, bs = isRec(s.blindSpots) ? s.blindSpots : {};
    Object.keys(bs).forEach(function (id) { var b = bs[id]; if (!isRec(b)) return; if (b.sureWrong > 0 || b.assistedRight > 0) bad[id] = 1; put('i:' + id, !bad[id] && b.unsureRight > 0); });
    var rq = s.recall && isRec(s.recall.items) ? s.recall.items : {};
    Object.keys(rq).forEach(function (k) {
      var x = rq[k], p = k.split(':'); if (!isRec(x)) return;
      if (p[0] === 'item') put('i:' + p[1], x.right > 0 || x.done);
      if (p[0] === 'card') put('c:' + p[1], x.right > 0 || x.done);
    });
    var cb = isRec(src.closedBest) ? src.closedBest : {}, ci = isRec(src.caseItems) ? src.caseItems : {};
    Object.keys(cb).forEach(function (cid) { (ci[cid] || []).forEach(function (id) { put('i:' + id, cb[cid] === 100 && !bad[id]); }); });
    s.ready.seeded = today;
    return s;
  }

  var api = { FRAMES: FRAMES, STEPS: STEPS, HELD: HELD, LOCKED: LOCKED, AREAS: AREAS, CARD_BRANCH: CARD_BRANCH, clean: clean, ensure: ensure, rec: rec,
    step: step, next: next, note: note, weekStart: weekStart, lamps: lamps, openChest: openChest, span: span, setSnap: setSnap, setFocus: setFocus, focusArea: focusArea, checks: checks, counts: counts, week: week, upsToday: upsToday, lamp: lamp, cardArea: cardArea, build: build, seed: seed, add: add };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.READY = api;
})(this);
