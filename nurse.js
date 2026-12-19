/* NCLEX Shift R46.0/R46.1: Your nurse.
   Level and rank from frames, judgement stats from case questions answered without help, the training set
   for the weakest step, and the charge nurse's report. Pure logic, no page code. Saved in main progress as
   st.nurse = { v: 1, peak: highest level reached, tint, pin, title } (R46.1 badge styling, from Gemini's
   R46.1-G: a colour, an emblem pin and an optional nameplate; ranks stay Benner's stages). Nothing here is
   random: the same progress gives the same answer on any day and any device. */
(function (root) {
  'use strict';

  var STEPS = ['Recognize cues', 'Analyze cues', 'Prioritize hypotheses', 'Generate solutions', 'Take action', 'Evaluate outcomes'];
  var SHORT = ['Recognize', 'Analyze', 'Prioritize', 'Generate', 'Take action', 'Evaluate'];
  // Benner's five stages as names for ranks. They picture practice in this app, never a pass prediction.
  var RANKS = [
    { name: 'Novice', level: 1 },
    { name: 'Advanced beginner', level: 10 },
    { name: 'Competent', level: 25 },
    { name: 'Proficient', level: 50 },
    { name: 'Expert', level: 75 }
  ];
  var PER_LEVEL = 10, TOP = 100, MIN_N = 3, OLD_DAYS = 7, SET_SIZE = 5, INTER_AT = 2;
  // R46.1 badge styling (from Gemini's R46.1-G). Looks only: none of it changes points, levels or ranks.
  var TINTS = [{ id: 'teal', name: 'Scrub teal', swatch: '#245B5D' }, { id: 'navy', name: 'Night navy', swatch: '#1F3A60' },
    { id: 'plum', name: 'Ward plum', swatch: '#5A2E54' }, { id: 'sage', name: 'Sage', swatch: '#285A47' }, { id: 'clay', name: 'Terracotta', swatch: '#7E3B2C' }];
  var PINS = [{ id: 'steth', name: 'Stethoscope' }, { id: 'lamp', name: 'Night lamp' }, { id: 'heart', name: 'Heart' }, { id: 'compass', name: 'Compass' }];
  var TITLE_MAX = 24;
  function pick(list, v, fb) { for (var i = 0; i < list.length; i++) if (list[i].id === v) return v; return fb; }
  function cleanTitle(t) { return typeof t === 'string' ? t.replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, TITLE_MAX) : ''; }

  function isRec(x) { return x !== null && typeof x === 'object' && !Array.isArray(x); }
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function num(d) { var p = d.split('-').map(Number); return Math.round(Date.UTC(p[0], p[1] - 1, p[2]) / 86400000); }
  function realDay(d) { return typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d); }

  function clean(n) {
    var r = isRec(n), peak = r && Number.isInteger(n.peak) && n.peak >= 1 && n.peak <= TOP ? n.peak : 1;
    return { v: 1, peak: peak, tint: pick(TINTS, r ? n.tint : '', 'teal'), pin: pick(PINS, r ? n.pin : '', 'steth'), title: cleanTitle(r ? n.title : '') };
  }
  // Change the badge colour, pin or nameplate. Unknown values keep the current choice.
  function setPrefs(st, patch) {
    var s = clone(st || {}), cur = clean(s.nurse), p = isRec(patch) ? patch : {};
    s.nurse = clean({ v: 1, peak: cur.peak, tint: 'tint' in p ? pick(TINTS, p.tint, cur.tint) : cur.tint,
      pin: 'pin' in p ? pick(PINS, p.pin, cur.pin) : cur.pin, title: 'title' in p ? p.title : cur.title });
    return s;
  }
  function ensure(st) { var s = clone(st || {}); s.nurse = clean(s.nurse); return s; }

  // Level = floor(points / 10) + 1, shown up to 100 (1,002 points is the most possible).
  function levelOf(points) { return Math.min(TOP, Math.floor(Math.max(0, points | 0) / PER_LEVEL) + 1); }
  function startOf(level) { return (Math.max(1, Math.min(TOP, level)) - 1) * PER_LEVEL; }
  function rankOf(level) { var r = 0; RANKS.forEach(function (x, i) { if (level >= x.level) r = i; }); return r; }

  // Points: 1 for each card or case question at Rare, 2 at Holo.
  function points(st, R, ctx) {
    var rare = 0, holo = 0;
    ((ctx && ctx.keys) || []).forEach(function (k) { var s = R.step(st, k, ctx); if (s === 3) rare++; else if (s === 4) holo++; });
    return { rare: rare, holo: holo, points: rare + 2 * holo };
  }

  // Everything the header needs. The level shown never drops: it is the highest of the saved peak and today's.
  function profile(st, R, ctx) {
    var p = points(st, R, ctx), now = levelOf(p.points), n = clean(st && st.nurse), peak = n.peak;
    var level = Math.max(now, peak), start = startOf(level), next = level >= TOP ? null : level * PER_LEVEL;
    var rank = rankOf(level), nr = RANKS[rank + 1] || null;
    return {
      rare: p.rare, holo: p.holo, points: p.points, level: level, rank: rank, rankName: RANKS[rank].name,
      tint: n.tint, pin: n.pin, title: n.title,
      toNext: next === null ? 0 : Math.max(0, next - p.points),
      behind: Math.max(0, start - p.points),            // points that slipped below this level's start
      pct: next === null ? 100 : Math.max(0, Math.min(100, Math.round(100 * (p.points - start) / PER_LEVEL))),
      nextRank: nr, levelsToRank: nr ? nr.level - level : 0
    };
  }
  // Raise the saved peak when today's level is higher. Returns the same object when nothing changes.
  function lift(st, R, ctx) {
    var lv = levelOf(points(st, R, ctx).points), n = clean(st && st.nurse);
    if (lv <= n.peak && isRec(st.nurse) && JSON.stringify(st.nurse) === JSON.stringify(n)) return st;
    var s = clone(st); n.peak = Math.max(lv, n.peak); s.nurse = n; return s;
  }

  // A question counts once it has been answered without help: right (ok has a day), or missed (m has a day).
  // Right now: its last answer without help was right (a miss empties ok). Held: Rare or Holo.
  // Old: first answered 7 or more days ago; only these decide the weakest step by Held.
  function stats(st, items, R, ctx, today) {
    var rows = STEPS.map(function (name, i) { return { i: i, name: name, short: SHORT[i], n: 0, now: 0, held: 0, old: 0, oldHeld: 0 }; });
    var by = {}; rows.forEach(function (r) { by[r.name] = r; });
    var t = realDay(today) ? num(today) : null;
    (items || []).forEach(function (it) {
      var r = by[it.cjmm]; if (!r) return;
      var x = R.rec(st, 'i:' + it.id); if (!x || !(x.ok.length || x.m)) return;
      r.n++; if (x.ok.length) r.now++;
      var held = R.step(st, 'i:' + it.id, ctx) >= 3; if (held) r.held++;
      if (t !== null && realDay(x.f) && t - num(x.f) >= OLD_DAYS) { r.old++; if (held) r.oldHeld++; }
    });
    rows.forEach(function (r) {
      r.ok = r.n >= MIN_N;
      r.nowPct = r.ok ? Math.round(100 * r.now / r.n) : null;
      r.heldPct = r.ok ? Math.round(100 * r.held / r.n) : null;
      r.oldPct = r.old >= MIN_N ? Math.round(100 * r.oldHeld / r.old) : null;
    });
    return rows;
  }
  // One score per ready step: the lower of Right now and Held among questions first answered 7+ days ago
  // (Right now alone until a step has 3 such questions). New questions never make a step look weak by Held, and a
  // step whose older questions are held but whose newer answers are going wrong still counts as weak.
  function score(r) { return r.oldPct === null ? r.nowPct : Math.min(r.nowPct, r.oldPct); }
  // Steps from weakest to strongest: by score, then Right now, then more answers, then step order.
  function order(rows) {
    return rows.filter(function (r) { return r.ok; }).sort(function (a, b) {
      return score(a) - score(b) || a.nowPct - b.nowPct || b.n - a.n || a.i - b.i;
    });
  }
  function weakest(rows) { return order(rows)[0] || null; }

  // Training set: 4 questions from the step, 1 from the next weakest step at place 3, each from a different case.
  // Order within a step: due misses (in review order), spaced checks due, seen but not Held, new, then Held.
  // Questions answered today go last. Ties keep the content's own order.
  function trainSet(st, step, items, R, ctx, due, checks, today) {
    var rows = stats(st, items, R, ctx, today), ord = order(rows);
    var dueAt = {}; (due || []).forEach(function (id, i) { dueAt[id] = i; });
    var chk = {}; (checks || []).forEach(function (id) { chk[id] = 1; });
    var pos = {}; (items || []).forEach(function (it, i) { pos[it.id] = i; });
    function rank(list) {
      return list.map(function (it) {
        var x = R.rec(st, 'i:' + it.id), s = x ? R.step(st, 'i:' + it.id, ctx) : 0;
        var tier = it.id in dueAt ? 1 : chk[it.id] ? 2 : x && s < 3 ? 3 : !x ? 4 : 5;
        return { it: it, tier: tier, sub: tier === 1 ? dueAt[it.id] : 0, today: x && x.l === today ? 1 : 0 };
      }).sort(function (a, b) { return a.today - b.today || a.tier - b.tier || a.sub - b.sub || pos[a.it.id] - pos[b.it.id]; })
        .map(function (o) { return o.it; });
    }
    var used = {}, main = [];
    rank((items || []).filter(function (it) { return it.cjmm === step; })).forEach(function (it) {
      if (main.length < SET_SIZE - 1 && !used[it.caseId]) { main.push(it); used[it.caseId] = 1; }
    });
    if (!main.length) return null;
    var inter = null, interStep = null;
    // The mixed-in question: from the next weakest ready step; if none has a question from an unused case,
    // from the other steps in their usual order (a new question is fine).
    var others = ord.filter(function (r) { return r.name !== step; });
    STEPS.forEach(function (n, i) { if (n !== step && !others.some(function (r) { return r.name === n; })) others.push({ name: n, i: i }); });
    for (var i = 0; i < others.length && !inter; i++) {
      var pick = rank((items || []).filter(function (it) { return it.cjmm === others[i].name && !used[it.caseId]; }))[0];
      if (pick) { inter = pick; interStep = others[i].name; }
    }
    var out = main.map(function (it) { return { id: it.id, caseId: it.caseId, mixed: false }; });
    if (inter) { used[inter.caseId] = 1; out.splice(Math.min(INTER_AT, out.length), 0, { id: inter.id, caseId: inter.caseId, mixed: true }); }
    else {  // only if no other step has a question from an unused case: a fifth from the same step
      var more = rank((items || []).filter(function (it) { return it.cjmm === step && !used[it.caseId]; }))[0];
      if (more) out.push({ id: more.id, caseId: more.caseId, mixed: false });
    }
    return { step: step, mixed: interStep, items: out.slice(0, SET_SIZE) };
  }

  // Charge nurse's report from a finished check. rows: [{ cjmm, cn, points, max }]. Written the same way every time.
  // areaOrder: area codes in blueprint order, so the rows keep the same order on every report.
  function report(rows, areaName, areaOrder) {
    var steps = {}, areas = {}, right = 0, pts = 0, max = 0;
    (rows || []).forEach(function (r) {
      var full = r.points === r.max; if (full) right++; pts += r.points; max += r.max;
      if (STEPS.indexOf(r.cjmm) >= 0) { var s = steps[r.cjmm] || (steps[r.cjmm] = { name: r.cjmm, n: 0, right: 0 }); s.n++; if (full) s.right++; }
      if (r.cn) { var a = areas[r.cn] || (areas[r.cn] = { code: r.cn, name: (areaName && areaName(r.cn)) || r.cn, n: 0, right: 0 }); a.n++; if (full) a.right++; }
    });
    var byStep = STEPS.filter(function (n) { return steps[n]; }).map(function (n) { return steps[n]; });
    var share = function (x) { return x.right / x.n; };
    var weak = byStep.filter(function (x) { return x.right < x.n; }).sort(function (a, b) { return share(a) - share(b) || b.n - a.n || STEPS.indexOf(a.name) - STEPS.indexOf(b.name); })[0] || null;
    var strong = byStep.filter(function (x) { return x.n >= 2 && x.right === x.n; }).sort(function (a, b) { return b.n - a.n || STEPS.indexOf(a.name) - STEPS.indexOf(b.name); })[0] || null;
    var line;
    if (!rows || !rows.length) line = 'No calls in this check yet.';
    else if (!weak) line = 'Every call held up tonight, all ' + rows.length + '. Keep spacing them out so they reach Rare and Holo.';
    else if (strong) line = 'Your ' + strong.name.toLowerCase() + ' calls were sharp tonight. ' + weak.name + ' is where it slipped: ' + weak.right + ' of ' + weak.n + '.';
    else line = weak.name + ' is where it slipped most tonight: ' + weak.right + ' of ' + weak.n + '.';
    return { right: right, n: (rows || []).length, pts: pts, max: max, pct: max ? Math.round(100 * pts / max) : 0, byStep: byStep, byArea: Object.keys(areas).sort(function (a, b) { var o = areaOrder || [], x = o.indexOf(a), y = o.indexOf(b); return (x < 0 ? 99 : x) - (y < 0 ? 99 : y) || (a < b ? -1 : 1); }).map(function (k) { return areas[k]; }), weak: weak, line: line };
  }

  // Ward badge (from Gemini's R46.0-G art; pins and colours from R46.1-G): a scrub-pocket ID with an emblem and
  // 5 stage pins lit up to the rank.
  function badge(rank, label, opts) {
    var o = isRec(opts) ? opts : {}, pin = pick(PINS, o.pin, 'steth'), tint = pick(TINTS, o.tint, 'teal'), pins = '', em;
    for (var i = 0; i < 5; i++) pins += '<rect x="' + (23 + i * 7.2).toFixed(1) + '" y="56" width="5.2" height="5" rx="1.6" class="' + (i <= rank ? 'nr-pin-on' : 'nr-pin-off') + '"/>';
    if (pin === 'compass') em = '<circle cx="40" cy="36" r="13" fill="none" class="nr-badge-steth" stroke-width="2.4"/><polygon points="40,25 43.5,36 40,39.5 36.5,36" class="nr-badge-dot"/>' +
      '<polygon points="40,47 36.5,36 40,39.5 43.5,36" fill="none" class="nr-badge-steth" stroke-width="1.8"/><circle cx="40" cy="36" r="2.2" class="nr-badge-bell"/>';
    else if (pin === 'lamp') em = '<path d="M40 22 c3.5 4.2 4.2 7.5 0 10.5 c-4.2-3 -3.5-6.3 0-10.5 z" class="nr-badge-dot"/><path d="M27 38 h26 l-4 9 h-18 z" fill="none" class="nr-badge-steth" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M53 38 c4 0 5 4 2 6.5" fill="none" class="nr-badge-steth" stroke-width="2.2" stroke-linecap="round"/><line x1="33" y1="49" x2="47" y2="49" class="nr-badge-steth" stroke-width="2.4" stroke-linecap="round"/>';
    else if (pin === 'heart') em = '<path d="M40 48 c-9-5.8-14-10.6-14-16.2 a7.5 7.5 0 0 1 14-3.6 a7.5 7.5 0 0 1 14 3.6 c0 5.6-5 10.4-14 16.2 z" fill="none" class="nr-badge-steth" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M31 36 h5 l2.2-4.5 l3.2 8.5 l2.4-4 h5.2" fill="none" class="nr-badge-pulse" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
    else em = '<path d="M26 28 v9 a14 14 0 0 0 28 0 v-9" fill="none" class="nr-badge-steth" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="26" cy="27" r="2.6" class="nr-badge-dot"/><circle cx="54" cy="27" r="2.6" class="nr-badge-dot"/>' +
      '<path d="M40 44 v6" fill="none" class="nr-badge-steth" stroke-width="2.6" stroke-linecap="round"/><circle cx="40" cy="48" r="4.5" class="nr-badge-bell"/>';
    return '<svg class="nr-badge nr-tint-' + tint + '" viewBox="0 0 80 80" width="64" height="64" role="img" aria-label="' + String(label).replace(/[<>&"]/g, '') + '">' +
      '<rect x="10" y="14" width="60" height="56" rx="14" class="nr-badge-body"/><rect x="30" y="8" width="20" height="9" rx="4.5" class="nr-badge-clip"/>' +
      '<circle cx="40" cy="12.5" r="2" class="nr-badge-hole"/>' + em + pins + '</svg>';
  }
  // Clipboard (from Gemini's R46.0-G art), decorative.
  function clipboard() {
    return '<svg class="nr-clip" viewBox="0 0 40 44" width="30" height="33" aria-hidden="true"><rect x="5" y="7" width="30" height="33" rx="6" class="nr-clip-board"/>' +
      '<rect x="13" y="3" width="14" height="7" rx="3" class="nr-clip-top"/><path d="M12 18h16M12 24h16M12 30h10" class="nr-clip-lines" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle cx="28" cy="30" r="2.2" class="nr-clip-dot"/></svg>';
  }

  var api = { STEPS: STEPS, SHORT: SHORT, RANKS: RANKS, PER_LEVEL: PER_LEVEL, TOP: TOP, MIN_N: MIN_N, OLD_DAYS: OLD_DAYS,
    clean: clean, ensure: ensure, levelOf: levelOf, startOf: startOf, rankOf: rankOf, points: points, profile: profile, lift: lift,
    stats: stats, score: score, order: order, weakest: weakest, trainSet: trainSet, report: report, badge: badge, clipboard: clipboard,
    TINTS: TINTS, PINS: PINS, TITLE_MAX: TITLE_MAX, setPrefs: setPrefs };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.NURSE = api;
})(this);
