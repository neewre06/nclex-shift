/* Shared Recall Queue (v0.54-R44.2; pocket-note "Not yet" R45.2): one dated list for missed card rounds, case questions, sprint questions and
   commissions. Pure logic, no DOM. Saved inside main progress as st.recall.
   A miss comes back tomorrow. Each right answer on a due day moves it to the next gap; five of them repair it.
   Same-day repeats never count, and a right answer before the due day changes nothing. */
(function (root) {
  'use strict';
  var GAPS = [1, 3, 8, 15, 30];            // days to wait at each step
  var CAPS = [['Light', 5], ['Steady', 12], ['Full', 20]], CAP = 12, TIRED = 3, RETRY_AFTER = 3, HIST_MAX = 120;
  var KEY = /^(card:HY-[A-Z]{2}-\d{2}:[0-4]|item:[A-Za-z0-9_-]{1,40}|comm:[A-Za-z0-9]{1,20})$/;
  var DAY = /^\d{4}-\d\d-\d\d$/;
  var WHY = { sure: 1, wrong: 1, partial: 1, unsure: 1, who: 1, trigger: 1, action: 1, self: 1 };

  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function isRec(x) { return x !== null && typeof x === 'object' && !Array.isArray(x); }
  function num(d) { var p = d.split('-').map(Number); return Math.round(Date.UTC(p[0], p[1] - 1, p[2]) / 86400000); }
  function add(d, n) { return new Date((num(d) + n) * 86400000).toISOString().slice(0, 10); }
  function realDay(d) { return typeof d === 'string' && DAY.test(d) && add(d, 0) === d; }
  function int(x, lo, hi, dflt) { return Number.isInteger(x) && x >= lo && x <= hi ? x : dflt; }

  // Saved data is repaired, never rejected: one bad record must not cost the rest.
  function clean(r) {
    var out = { v: 1, items: {}, hist: {}, cap: CAP, again: { day: '', keys: [] } };
    if (!isRec(r)) return out;
    if (CAPS.some(function (c) { return c[1] === r.cap; })) out.cap = r.cap;
    if (isRec(r.items)) Object.keys(r.items).forEach(function (k) {
      var x = r.items[k]; if (!KEY.test(k) || !isRec(x)) return;
      var done = x.done === true; if (!done && !realDay(x.due)) return;
      out.items[k] = { due: done ? null : x.due, step: int(x.step, 0, GAPS.length, 0), misses: int(x.misses, 0, 9999, 0),
        why: WHY[x.why] ? x.why : 'wrong', first: realDay(x.first) ? x.first : (x.due || ''), last: realDay(x.last) ? x.last : '', right: int(x.right, 0, 9999, 0), done: done };
    });
    if (isRec(r.hist)) Object.keys(r.hist).filter(realDay).sort().slice(-HIST_MAX).forEach(function (d) {
      var h = r.hist[d]; if (isRec(h)) out.hist[d] = { n: int(h.n, 0, 9999, 0), ok: int(h.ok, 0, 9999, 0) };
    });
    if (isRec(r.again) && realDay(r.again.day) && Array.isArray(r.again.keys)) out.again = { day: r.again.day, keys: r.again.keys.filter(function (k, i, a) { return out.items[k] && a.indexOf(k) === i; }) };
    return out;
  }
  function ensure(st) { var s = clone(st || {}); s.recall = clean(s.recall); return s; }
  function rec(st, k) { return (st && st.recall && st.recall.items && st.recall.items[k]) || null; }

  // With an exam date set, gaps shrink so a question can still come back at least twice more before the day.
  function gap(step, today, exam) {
    var g = GAPS[Math.min(step, GAPS.length - 1)];
    if (realDay(exam) && num(exam) > num(today)) g = Math.min(g, Math.max(1, Math.floor((num(exam) - num(today)) / 3)));
    return g;
  }
  function examOf(s) { return s.settings && s.settings.examDate; }

  function miss(st, k, today, why) {
    if (!KEY.test(k)) return st;
    var s = ensure(st), x = s.recall.items[k];
    if (!x) x = s.recall.items[k] = { due: null, step: 0, misses: 0, why: 'wrong', first: today, last: '', right: 0, done: false };
    var again = x.last === today && x.step === 0 && x.due === add(today, 1);   // further wrong taps on the same day are one miss
    if (!again) x.misses++;
    if (!(again && x.why === 'sure')) x.why = WHY[why] ? why : 'wrong';
    x.step = 0; x.due = add(today, 1); x.last = today; x.done = false;
    return s;
  }
  // Right but not sure: a new question enters at the 3-day gap; one already due repeats its current gap.
  function unsure(st, k, today) {
    if (!KEY.test(k)) return st;
    var s = ensure(st), x = s.recall.items[k];
    if (!x || x.done) { s.recall.items[k] = { due: add(today, gap(1, today, examOf(s))), step: 1, misses: x ? x.misses : 0, why: 'unsure', first: x ? x.first : today, last: today, right: x ? x.right : 0, done: false }; return s; }
    if (x.due > today) return st;
    x.due = add(today, gap(x.step, today, examOf(s))); x.last = today; return s;
  }
  function right(st, k, today) {
    var x0 = rec(st, k); if (!x0 || x0.done || x0.due > today) return st;
    var s = ensure(st), x = s.recall.items[k]; if (!x) return st;
    x.step++; x.right++; x.last = today;
    if (x.step >= GAPS.length) { x.done = true; x.due = null; } else x.due = add(today, gap(x.step, today, examOf(s)));
    return s;
  }
  // One review answer inside a session: schedule it, count it toward today, and line up a second look after a miss.
  function answer(st, k, res, today) {
    var s = ensure(res.ok ? (res.unsure ? unsure(st, k, today) : right(st, k, today)) : miss(st, k, today, res.why)), r = s.recall;
    var h = r.hist[today] = r.hist[today] || { n: 0, ok: 0 }; h.n++; if (res.ok) h.ok++;
    if (r.again.day !== today) r.again = { day: today, keys: [] };
    if (!res.ok && r.again.keys.indexOf(k) < 0) r.again.keys.push(k);
    return s;
  }
  // R45.2: "Not yet" on a pocket note. The question comes back tomorrow. It is your own rating, not a miss, so the
  // miss count and the step stay; a question already in the queue only comes forward if it was due later.
  function queue(st, k, today) {
    if (!KEY.test(k) || !realDay(today)) return st;
    var s = ensure(st), x = s.recall.items[k], tom = add(today, 1);
    if (x && !x.done) { if (x.due > tom) x.due = tom; return s; }
    s.recall.items[k] = { due: tom, step: 0, misses: x ? x.misses : 0, why: 'self', first: x ? x.first : today, last: '', right: x ? x.right : 0, done: false };
    return s;
  }
  function retried(st, k) { var s = ensure(st); s.recall.again.keys = s.recall.again.keys.filter(function (x) { return x !== k; }); return s; }
  function setCap(st, n) { var s = ensure(st); if (CAPS.some(function (c) { return c[1] === n; })) s.recall.cap = n; return s; }

  function open(st, elig) { var m = (st && st.recall && st.recall.items) || {}; return Object.keys(m).filter(function (k) { return !m[k].done && (!elig || elig(k)); }); }
  // Due now: confident misses first, then the longest overdue.
  function due(st, today, elig) {
    var m = (st && st.recall && st.recall.items) || {};
    return open(st, elig).filter(function (k) { return m[k].due <= today; }).sort(function (a, b) {
      var A = m[a], B = m[b], s = (B.why === 'sure') - (A.why === 'sure');
      return s || (A.due < B.due ? -1 : A.due > B.due ? 1 : 0) || (B.misses - A.misses) || (a < b ? -1 : 1);
    });
  }
  function doneToday(st, today) { var h = st && st.recall && st.recall.hist && st.recall.hist[today]; return h ? h.n : 0; }
  function left(st, today) { return Math.max(0, ((st && st.recall && st.recall.cap) || CAP) - doneToday(st, today)); }
  // Two questions from the same card or case give each other away, so keep them apart when there is a choice.
  function spread(keys, groupOf) {
    var rest = keys.slice(), out = [], last = null;
    while (rest.length) { var i = rest.findIndex(function (k) { return groupOf(k) !== last; }); if (i < 0) i = 0; var k = rest.splice(i, 1)[0]; out.push(k); last = groupOf(k); }
    return out;
  }
  function session(st, today, elig, groupOf, max) {
    var d = due(st, today, elig), n = max == null ? left(st, today) : max, r = (st && st.recall) || {};
    var list = spread(d.slice(0, n), groupOf || function (k) { return k; }).map(function (k) { return { k: k, retry: false }; });
    var again = r.again && r.again.day === today ? r.again.keys.filter(function (k) { return !elig || elig(k); }) : [];
    return list.concat(again.map(function (k) { return { k: k, retry: true }; }));
  }
  function summary(st, today, elig) {
    var m = (st && st.recall && st.recall.items) || {}, d = due(st, today, elig).length, tom = add(today, 1), o = open(st, elig);
    return { open: o.length, due: d, now: Math.min(d, left(st, today)), tomorrow: o.filter(function (k) { return m[k].due <= tom; }).length,
      repaired: Object.keys(m).filter(function (k) { return m[k].done; }).length, doneToday: doneToday(st, today), cap: (st && st.recall && st.recall.cap) || CAP };
  }

  // What a finished commission says about delegation: a miss with its reason, a right answer, or nothing to learn from.
  function commVerdict(res) {
    if (!res) return null;
    if (res.dispatch && res.dispatch.verdict === 'wrong') return { ok: false, why: 'who' };
    if (res.who && res.who[0] === 'rn') return res.dispatch && res.dispatch.verdict === 'best' ? { ok: true } : null;
    if (res.asked === false) return { ok: false, why: 'trigger' };
    if (res.kind === 'trigger' && (!res.grade || res.grade.grade !== 'good')) return { ok: false, why: 'action' };
    return res.dispatch && res.dispatch.verdict === 'best' ? { ok: true } : null;
  }

  // First run only: misses recorded before the queue existed become due today. The daily limit paces them.
  function seed(st, today, hyStats) {
    if (st && isRec(st.recall)) return ensure(st);
    var s = ensure(st), put = function (k, why, step) { if (KEY.test(k) && !s.recall.items[k]) s.recall.items[k] = { due: today, step: step || 0, misses: why === 'unsure' ? 0 : 1, why: why, first: today, last: '', right: 0, done: false }; };
    var bs = isRec(s.blindSpots) ? s.blindSpots : {};
    Object.keys(bs).forEach(function (id) {
      var b = bs[id]; if (!isRec(b) || b.resolved) return;
      if (b.sureWrong > 0) put('item:' + id, 'sure');
      else if (b.unsureRight > 0) put('item:' + id, 'unsure', 1);
      else if (!b.ambiguous && !b.assistedRight) put('item:' + id, 'wrong');   // "not sure" and wrong: logged before, never queued
    });
    if (isRec(hyStats)) Object.keys(hyStats).forEach(function (cid) {
      var h = hyStats[cid]; if (isRec(h) && Array.isArray(h.missedRounds)) h.missedRounds.forEach(function (i) { put('card:' + cid + ':' + i, 'wrong'); });
    });
    var lastBy = {}; ((s.comm && Array.isArray(s.comm.log)) ? s.comm.log : []).forEach(function (l) { if (isRec(l)) lastBy[l.cid] = l; });
    Object.keys(lastBy).forEach(function (cid) {
      var l = lastBy[cid]; if (l.kind === 'bounce' || l.kind === 'unsafe') put('comm:' + cid, 'who'); else if (l.kind === 'missed') put('comm:' + cid, 'trigger'); else if (l.grade === 'poor' || l.grade === 'partial') put('comm:' + cid, 'action');
    });
    return s;
  }

  var api = { GAPS: GAPS, CAPS: CAPS, TIRED: TIRED, RETRY_AFTER: RETRY_AFTER, clean: clean, ensure: ensure, rec: rec, gap: gap, miss: miss, unsure: unsure, right: right, queue: queue, answer: answer, retried: retried,
    setCap: setCap, open: open, due: due, left: left, doneToday: doneToday, spread: spread, session: session, summary: summary, commVerdict: commVerdict, seed: seed, add: add };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.RECALL = api;
})(this);
