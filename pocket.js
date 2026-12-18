/* Pocket notes and memory hooks (v0.54-R45.2; audit fixes R45.2.1). Pure logic, no DOM. Saved inside main progress as st.pocket.
   A "fact" is one card round: 'HY-CV-01:2' is round 3 of the beta-blocker card.
   Pocket notes: a short daily stack of facts from cards already met. Say the answer in your head, then check.
   - "Knew it" and "Not yet" are your own ratings. They never move a frame and never count as an answer.
   - "Not yet" brings the note back tomorrow. The app also lines up the card's question for the next review.
   Hooks: your own memory hook for one fact, up to 120 characters.
   - It stays a draft until you check it side by side with the card.
   - It shows after you answer. Opened before you answer, it is a hint: that answer counts as Seen only.
   - Hooks never earn points. "Did it help?" answers and a one-week check (facts with a hook against facts missed
     without one) show whether hooks help you. */
(function (root) {
  'use strict';
  var PER_DAY = 5, MAX_LEN = 120, HOOK_MAX = 400, WK_MAX = 300, WEEK = 7, REST = 3, SEEN_MAX = 1100;
  var FID = /^HY-[A-Z]{2}-\d{2}:[0-4]$/;
  var DAY = /^\d{4}-\d\d-\d\d$/;

  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function isRec(x) { return x !== null && typeof x === 'object' && !Array.isArray(x); }
  function num(d) { var p = d.split('-').map(Number); return Math.round(Date.UTC(p[0], p[1] - 1, p[2]) / 86400000); }
  function add(d, n) { return new Date((num(d) + n) * 86400000).toISOString().slice(0, 10); }
  function realDay(d) { return typeof d === 'string' && DAY.test(d) && add(d, 0) === d; }
  function int(x, lo, hi, dflt) { return Number.isInteger(x) && x >= lo && x <= hi ? x : dflt; }
  // Cut by characters (code points), never through the middle of an emoji. R45.2.1.
  function text(t) { return Array.from(String(t == null ? '' : t).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim()).slice(0, MAX_LEN).join('').trim(); }
  function dayMap(m, max) {
    var out = {}; if (!isRec(m)) return out;
    Object.keys(m).filter(function (f) { return FID.test(f) && realDay(m[f]); }).sort(function (a, b) { return m[a] < m[b] ? -1 : m[a] > m[b] ? 1 : 0; })
      .slice(-max).forEach(function (f) { out[f] = m[f]; });
    return out;
  }

  // Saved data is repaired, never rejected: one bad record must not cost the rest.
  function clean(r) {
    var out = { v: 1, day: { d: '', keys: [], r: {} }, back: {}, seen: {}, hooks: {}, wk: {}, tally: { h: [0, 0], u: [0, 0] }, hint: { d: '', f: [] } };
    if (!isRec(r)) return out;
    if (isRec(r.day) && realDay(r.day.d) && Array.isArray(r.day.keys)) {
      var keys = r.day.keys.filter(function (f, i, a) { return typeof f === 'string' && FID.test(f) && a.indexOf(f) === i; }).slice(0, PER_DAY * 2), rr = {};
      if (isRec(r.day.r)) keys.forEach(function (f) { if (r.day.r[f] === 'k' || r.day.r[f] === 'n') rr[f] = r.day.r[f]; });
      out.day = { d: r.day.d, keys: keys, r: rr };
    }
    out.back = dayMap(r.back, SEEN_MAX); out.seen = dayMap(r.seen, SEEN_MAX);
    if (isRec(r.hooks)) Object.keys(r.hooks).filter(function (f) { return FID.test(f); }).forEach(function (f) {
      var h = r.hooks[f], t = isRec(h) ? text(h.t) : ''; if (!t || !realDay(h.d)) return;
      out.hooks[f] = { t: t, d: h.d, c: realDay(h.c) ? h.c : '', e: realDay(h.e) ? h.e : h.d, y: int(h.y, 0, 9999, 0), n: int(h.n, 0, 9999, 0), a: realDay(h.a) ? h.a : '' };
    });
    var hk = Object.keys(out.hooks).sort(function (a, b) { return out.hooks[a].e < out.hooks[b].e ? -1 : out.hooks[a].e > out.hooks[b].e ? 1 : 0; });
    while (hk.length > HOOK_MAX) delete out.hooks[hk.shift()];
    if (isRec(r.wk)) Object.keys(r.wk).filter(function (f) { return FID.test(f); }).forEach(function (f) {
      var w = r.wk[f]; if (!isRec(w) || (w.g !== 'h' && w.g !== 'u') || !realDay(w.s)) return;
      out.wk[f] = { g: w.g, s: w.s };
    });
    trimWk(out);
    if (isRec(r.tally)) ['h', 'u'].forEach(function (g) { var x = r.tally[g]; if (Array.isArray(x)) { var n = int(x[1], 0, 99999, 0); out.tally[g] = [Math.min(n, int(x[0], 0, 99999, 0)), n]; } });
    if (isRec(r.hint) && realDay(r.hint.d) && Array.isArray(r.hint.f)) out.hint = { d: r.hint.d, f: r.hint.f.filter(function (f, i, a) { return typeof f === 'string' && FID.test(f) && a.indexOf(f) === i; }).slice(0, 50) };
    return out;
  }
  // Open one-week checks; the oldest go first when there is no room.
  function trimWk(p) {
    var ks = Object.keys(p.wk); if (ks.length <= WK_MAX) return;
    ks.sort(function (a, b) { return p.wk[a].s < p.wk[b].s ? -1 : p.wk[a].s > p.wk[b].s ? 1 : 0; });
    while (ks.length > WK_MAX) delete p.wk[ks.shift()];
  }
  function ensure(st) { var s = clone(st || {}); s.pocket = clean(s.pocket); return s; }
  // R45.2.1: a saved record of the wrong shape is read as repaired, so no reader can trip on it. The app also repairs it at start.
  function P(st) {
    var p = st && st.pocket;
    return isRec(p) && isRec(p.day) && Array.isArray(p.day.keys) && isRec(p.day.r) && isRec(p.back) && isRec(p.seen) && isRec(p.hooks) && isRec(p.wk) && isRec(p.tally) && Array.isArray(p.tally.h) && Array.isArray(p.tally.u) && isRec(p.hint) && Array.isArray(p.hint.f) ? p : clean(p);
  }
  function hook(st, f) { var h = P(st).hooks; return (h && h[f]) || null; }

  // ---------- Pocket notes ----------
  // Today's stack, picked once a day. cands: [{ f, s }] facts from cards already met, s = the card's frame step.
  // skip(f): facts whose question is waiting in today's review; a new pick leaves them out. Notes brought back with
  // "Not yet" always come first. Then facts with your hook, then facts you have not had as a note for longest,
  // lower frames first. The order inside a day is stable.
  // R45.2.1: a returned note whose question waits in today's review still comes back today (it shows once the question
  // is answered), but it no longer takes one of the day's 5 places. A returned note for a fact no longer in the app is dropped.
  function pick(st, today, cands, skip, salt) {
    var p = P(st); if (!realDay(today) || p.day.d === today) return st;
    var s = ensure(st), q = s.pocket, have = {}, keys = [], held = 0, C = (cands || []).filter(function (c) { return c && FID.test(c.f); });
    C.forEach(function (c) { have[c.f] = c; });
    var waits = function (f) { return !!(skip && skip(f)); };
    if (C.length) Object.keys(q.back).forEach(function (f) { if (!have[f] && !waits(f)) delete q.back[f]; });
    Object.keys(q.back).filter(function (f) { return q.back[f] <= today; }).sort(function (a, b) { return q.back[a] < q.back[b] ? -1 : q.back[a] > q.back[b] ? 1 : a < b ? -1 : 1; })
      .forEach(function (f) { if (keys.indexOf(f) >= 0) return; if (waits(f)) { if (held < PER_DAY) { keys.push(f); held++; } } else if (keys.length - held < PER_DAY) keys.push(f); });
    var h = function (x) { var n = 0, t = today + (salt || '') + x; for (var i = 0; i < t.length; i++) n = (n * 31 + t.charCodeAt(i)) >>> 0; return n; };
    var rest = C.filter(function (c) { var sn = q.seen[c.f]; return keys.indexOf(c.f) < 0 && !(skip && skip(c.f)) && !(sn && num(today) - num(sn) < REST); });
    rest.sort(function (a, b) {
      var ha = q.hooks[a.f] ? 0 : 1, hb = q.hooks[b.f] ? 0 : 1, sa = q.seen[a.f] || '', sb = q.seen[b.f] || '';
      return ha - hb || (sa < sb ? -1 : sa > sb ? 1 : 0) || (a.s - b.s) || (h(a.f) - h(b.f));
    });
    rest.forEach(function (c) { if (keys.length - held < PER_DAY) keys.push(c.f); });
    q.day = { d: today, keys: keys, r: {} };
    return s;
  }
  function day(st, today) { var d = P(st).day; return d.d === today ? d : { d: today, keys: [], r: {} }; }
  // Knew it / Not yet. Returns the new state; the caller lines up the review question after "Not yet".
  function rate(st, f, knew, today) {
    if (!FID.test(f) || !realDay(today)) return st;
    var s = ensure(st), q = s.pocket;
    if (q.day.d === today && q.day.keys.indexOf(f) >= 0) q.day.r[f] = knew ? 'k' : 'n';
    q.seen[f] = today;
    if (knew) delete q.back[f]; else q.back[f] = add(today, 1);
    return s;
  }

  // ---------- Hooks ----------
  function setHook(st, f, t, today) {
    if (!FID.test(f) || !realDay(today)) return st;
    var s = ensure(st), q = s.pocket, v = text(t), h = q.hooks[f];
    if (!v) { delete q.hooks[f]; if (q.wk[f] && q.wk[f].g === 'h') delete q.wk[f]; return s; }
    if (h) { if (h.t !== v) { h.t = v; h.c = ''; h.e = today; } return s; }
    q.hooks[f] = { t: v, d: today, c: '', e: today, y: 0, n: 0, a: '' };
    q.wk[f] = { g: 'h', s: today }; trimWk(q);
    var ks = Object.keys(q.hooks).sort(function (a, b) { return q.hooks[a].e < q.hooks[b].e ? -1 : q.hooks[a].e > q.hooks[b].e ? 1 : 0; });
    while (ks.length > HOOK_MAX) delete q.hooks[ks.shift()];
    return s;
  }
  function check(st, f, today) { var s = ensure(st), h = s.pocket.hooks[f]; if (!h || !realDay(today)) return st; h.c = today; return s; }
  // A deleted hook takes its open one-week check with it, so the hook side counts only facts that had a hook. R45.2.1.
  function delHook(st, f) { if (!hook(st, f)) return st; var s = ensure(st); delete s.pocket.hooks[f]; if (s.pocket.wk[f] && s.pocket.wk[f].g === 'h') delete s.pocket.wk[f]; return s; }
  // "Did it help?" after an answer, once a day per hook.
  function helped(st, f, yes, today) {
    var h0 = hook(st, f); if (!FID.test(f) || !realDay(today) || !h0 || !(h0.d < today) || h0.a === today) return st;
    var s = ensure(st), h = s.pocket.hooks[f]; if (yes) h.y++; else h.n++; h.a = today; return s;
  }
  function asked(st, f, today) { var h = hook(st, f); return !!(h && h.a === today); }
  // Opening a hook before answering is a hint for that fact, today.
  function useHint(st, f, today) {
    if (!FID.test(f) || !realDay(today)) return st;
    var s = ensure(st), q = s.pocket; if (q.hint.d !== today) q.hint = { d: today, f: [] };
    if (q.hint.f.indexOf(f) < 0) q.hint.f.push(f); return s;
  }
  function hinted(st, f, today) { var h = P(st).hint; return h.d === today && h.f.indexOf(f) >= 0; }

  // One real answer to a fact's question (not a pocket rating). Feeds the one-week check:
  // a fact with a hook is checked on its first unaided answer 7+ days after the hook was written; a fact missed
  // without a hook, 7+ days after the miss. Answers with a hint open settle nothing.
  // A miss settles nothing new on its own day; after a settled miss without a hook, the next week's check starts.
  function answer(st, f, ok, unaided, today) {
    if (!FID.test(f) || !realDay(today)) return st;
    var q0 = P(st), w0 = q0.wk[f], settle = !!(unaided && w0 && num(today) - num(w0.s) >= WEEK), start = !ok && !q0.hooks[f] && (!w0 || settle);
    if (!settle && !start) return st;
    var s = ensure(st), q = s.pocket;
    if (settle) { var g = q.wk[f].g; q.tally[g][1]++; if (ok) q.tally[g][0]++; delete q.wk[f]; }
    if (start) { q.wk[f] = { g: 'u', s: today }; trimWk(q); }
    return s;
  }
  // { h: [right, checked], u: [right, checked], open }: finished one-week checks, and how many are still waiting.
  function compare(st) {
    var p = P(st); return { h: p.tally.h.slice(), u: p.tally.u.slice(), open: Object.keys(p.wk).length };
  }
  function stats(st) {
    var h = P(st).hooks, ks = Object.keys(h), o = { n: ks.length, draft: 0, y: 0, asked: 0 };
    ks.forEach(function (f) { if (!h[f].c) o.draft++; o.y += h[f].y; o.asked += h[f].y + h[f].n; });
    return o;
  }

  var api = { PER_DAY: PER_DAY, MAX_LEN: MAX_LEN, WEEK: WEEK, REST: REST, FID: FID, clean: clean, ensure: ensure, text: text, pick: pick, day: day, rate: rate,
    hook: hook, setHook: setHook, check: check, delHook: delHook, helped: helped, asked: asked, useHint: useHint, hinted: hinted, answer: answer, compare: compare, stats: stats, add: add };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.POCKET = api;
})(this);
