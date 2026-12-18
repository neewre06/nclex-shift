/* Pearl satchel (v0.47; integrity fixes v0.48): small cited facts you keep only by recalling them.
   Schedule follows successive relearning (Rawson & Dunlosky): recall on separate days at growing gaps,
   then keep stretching the gap. The knowledge bank is an estimate (0.9^(t/S)), labelled as one in the UI. */
(function (root) {
  var DAY = 86400000;
  var SCHED = [1, 3, 8, 15, 30, 60, 120];   // days until the next refresher, by step
  var RATE_MIN = 96;                         // one pearl gathered every 96 minutes away
  var CAP = 5;                               // the satchel holds 5 (one 8-hour shift)
  var NEW_PER_DAY = 3;                       // v0.48: start small; review load grows with every pearl kept
  var SHINES = ['dull', 'bright', 'gleaming', 'heirloom'];
  var STAB = { dull: 1, bright: 3, gleaming: 8, heirloom: 30 };  // days for recall chance to fall to 90%

  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function dayNum(d) { return Math.round(Date.parse(d + 'T00:00:00Z') / DAY); }
  function addDays(d, n) { return new Date((dayNum(d) + n) * DAY).toISOString().slice(0, 10); }

  function ensure(st, now) {
    var s = clone(st || {});
    var p = s.pearls = s.pearls || {};
    p.kept = p.kept || {};
    p.seen = p.seen || {};
    p.newDay = p.newDay || { date: '', n: 0 };
    p.ev = p.ev || [];
    // First visit: three pearls are already waiting, so the loop can be tried at once.
    if (!p.sat) p.sat = { at: (now || Date.now()) - 3 * RATE_MIN * 60000, ids: [] };
    return s;
  }

  // First sentence of a card back is the pearl's answer; the rest is "more".
  function split(back) {
    var t = String(back || '').trim(), m = t.match(/^[\s\S]*?[.!?](\s|$)/);
    var first = m ? m[0].trim() : t;
    return { answer: first, more: t.slice(first.length).trim() };
  }

  function shine(rec) {
    if (!rec || !rec.days || !rec.days.length) return null;
    if (rec.heir) return 'heirloom';
    return rec.days.length >= 3 ? 'gleaming' : rec.days.length === 2 ? 'bright' : 'dull';
  }

  // elig: optional {id: true} of pearls whose source card is still released. Withdrawn content is never scheduled.
  function due(st, today, elig) {
    var k = (st.pearls && st.pearls.kept) || {};
    return Object.keys(k).filter(function (id) { return k[id].due && k[id].due <= today && (!elig || elig[id]); })
      .sort(function (a, b) { return k[a].due < k[b].due ? -1 : 1; });
  }

  // Gather NEW pearls for the time away. v0.48: due refreshers no longer compete for satchel slots; they are
  // reviewed from their own queue at any time (see due()).
  function fill(st, pool, now, today, newCap) {
    var s = ensure(st, now), p = s.pearls, sat = p.sat;
    var earned = Math.floor((now - sat.at) / (RATE_MIN * 60000));
    var room = CAP - sat.ids.length;
    var n = Math.max(0, Math.min(earned, room));
    if (p.newDay.date !== today) p.newDay = { date: today, n: 0 };
    var add = [], cap = newCap == null ? NEW_PER_DAY : newCap, ok = {};
    (pool || []).forEach(function (c) { ok[c.id] = 1; });
    sat.ids = sat.ids.filter(function (id) { return ok[id]; });   // withdrawn since gathered: drop quietly
    (pool || []).forEach(function (c) {
      if (add.length >= n || p.newDay.n >= cap) return;
      if (p.kept[c.id] || sat.ids.indexOf(c.id) >= 0 || add.indexOf(c.id) >= 0) return;
      add.push(c.id); p.newDay.n++;
    });
    sat.ids = sat.ids.concat(add);
    // Time keeps counting only while there is room; a full satchel stops filling (nothing is lost).
    sat.at = sat.ids.length >= CAP ? now : sat.at + add.length * RATE_MIN * 60000;
    if (sat.at > now) sat.at = now;
    return { st: s, added: add.length };
  }

  // ok: counts as a successful recall for scheduling. opt.kind: 'self' (thought, flipped, self-graded) or
  // 'commit' (typed answer checked against approved answer words). opt.result: 'right' | 'wrong' | 'unverified'.
  // Only committed right answers count as demonstrated recall. Every attempt is logged.
  function recall(st, id, ok, today, opt) {
    opt = opt || {};
    var s = ensure(st), p = s.pearls, rec = p.kept[id];
    p.sat.ids = p.sat.ids.filter(function (x) { return x !== id; });
    var before = shine(rec), last = rec && rec.days[rec.days.length - 1];
    p.ev.push({ id: id, day: today, k: opt.kind || 'self', r: opt.result || (ok ? 'right' : 'wrong'), conf: opt.conf || null, v: opt.v || null, n: p.ev.length + 1 });
    if (p.ev.length > 1500) p.ev = p.ev.slice(-1500);
    if (!rec) rec = p.kept[id] = { days: [], step: 0, due: null, heir: false, first: today, commits: [] };
    rec.commits = rec.commits || [];
    if (opt.kind === 'commit' && opt.result === 'right' && rec.commits.indexOf(today) < 0) rec.commits.push(today);
    if (ok) {
      if (last === today) return { st: s, before: before, after: shine(rec), back: rec.due, same: true };  // same day: no advance
      if (last && dayNum(today) - dayNum(last) >= 30) rec.heir = true;
      rec.days.push(today);
      rec.due = addDays(today, SCHED[Math.min(rec.step, SCHED.length - 1)]);
      rec.step = Math.min(rec.step + 1, SCHED.length - 1);
      rec.recheck = false;
    } else {
      // Not yet: it comes back tomorrow and the spacing starts again. Collected shine stays (it is history);
      // the pearl is marked "needs recheck" until it is recalled again.
      rec.step = 0; rec.due = addDays(today, 1);
      if (!rec.days.length) { delete p.kept[id]; p.seen[id] = today; return { st: s, before: before, after: null, back: addDays(today, 1) }; }
      rec.recheck = true;
    }
    return { st: s, before: before, after: shine(rec), back: rec.due };
  }

  // Verified: typed answers checked correct on at least 2 different days, one of them 2+ days after the pearl was first
  // kept, and not overdue or awaiting a recheck. A study-progress definition, not a validated mastery threshold.
  function verified(rec, today) {
    if (!rec || !rec.commits || rec.commits.length < 2 || rec.recheck) return false;
    if (rec.due && rec.due < today) return false;
    var first = dayNum(rec.first || rec.commits[0]);
    return rec.commits.some(function (d) { return dayNum(d) - first >= 2; });
  }
  function stats(st, today, elig) {
    var k = (st.pearls && st.pearls.kept) || {}, o = { studied: 0, verified: 0, recheck: 0, due: 0 };
    Object.keys(k).forEach(function (id) {
      if (elig && !elig[id]) return; var r = k[id]; if (!r.days.length) return;
      o.studied++; if (verified(r, today)) o.verified++;
      if (r.recheck || (r.due && r.due < today)) o.recheck++;
      if (r.due && r.due <= today) o.due++;
    });
    return o;
  }

  // Pearls never kept but tried come back the next day through the pool order.
  function poolOrder(pool, st, today) {
    var seen = (st.pearls && st.pearls.seen) || {};
    var again = pool.filter(function (c) { return seen[c.id] && seen[c.id] < today; });
    var fresh = pool.filter(function (c) { return !seen[c.id]; });
    return again.concat(fresh);
  }

  // Estimated number of kept pearls you would recall today: sum of 0.9^(t/S).
  function bank(st, today) {
    var k = (st.pearls && st.pearls.kept) || {}, sum = 0;
    Object.keys(k).forEach(function (id) {
      var r = k[id], sh = shine(r); if (!sh) return;
      var t = Math.max(0, dayNum(today) - dayNum(r.days[r.days.length - 1]));
      sum += Math.pow(0.9, t / STAB[sh]);
    });
    return Math.round(sum);
  }

  function counts(st) {
    var k = (st.pearls && st.pearls.kept) || {}, c = { dull: 0, bright: 0, gleaming: 0, heirloom: 0 };
    Object.keys(k).forEach(function (id) { var sh = shine(k[id]); if (sh) c[sh]++; });
    return c;
  }

  // Upcoming refresher days (for calendar reminders): [{date, n}]
  function upcoming(st, today, max, elig) {
    var k = (st.pearls && st.pearls.kept) || {}, by = {};
    Object.keys(k).forEach(function (id) { var d = k[id].due; if (d && d > today && (!elig || elig[id])) by[d] = (by[d] || 0) + 1; });
    return Object.keys(by).sort().slice(0, max || 7).map(function (d) { return { date: d, n: by[d] }; });
  }

  var api = { SCHED: SCHED, RATE_MIN: RATE_MIN, CAP: CAP, NEW_PER_DAY: NEW_PER_DAY, SHINES: SHINES, STAB: STAB,
    ensure: ensure, split: split, shine: shine, due: due, fill: fill, recall: recall, verified: verified, stats: stats, poolOrder: poolOrder, bank: bank, counts: counts, upcoming: upcoming, addDays: addDays };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PEARLS = api;
})(this);
