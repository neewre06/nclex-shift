/* NCLEX Shift engine v0.1 — pure logic, no DOM. Browser: window.SHIFT. Node: require('./engine.js'). */
(function (root) {
  'use strict';
  var KEY = 'nclex-shift-v1';
  var LADDER = [1, 3, 7, 14, 30];          // review intervals in days (placeholder until ts-fsrs)
  var TIERS = ['Common', 'Uncommon', 'Rare', 'Holo'];
  var WEEK_TARGET = 5, ROUNDS = 5, HANDOFF_MAX = 5, LENS_FADE = 3;
  var clone = function (x) { return JSON.parse(JSON.stringify(x)); };

  var DEFAULT_SETTINGS = { examDate: '', sleepStart: '08:00', sleepEnd: '15:00', reviewCap: 30, newCap: 2 };
  // day types follow the roster, not the weekday. mult scales the review cap; light = known material only.
  var DAY_TYPES = { dayshift: { label: 'Day shift', mult: 0.6, light: false }, prenight: { label: 'Night shift tonight', mult: 0.5, light: false },
    postnight: { label: 'Coming off a night', mult: 0.2, light: true }, dayoff: { label: 'Day off', mult: 1, light: false } };
  var MODES = { '2': { handoff: 5, rounds: 0, debrief: false }, '5': { handoff: 3, rounds: 2, debrief: true }, '15': { handoff: 5, rounds: 5, debrief: true } };
  function initial() { return { v: 1, shift: null, cards: {}, items: {}, lens: {}, days: [], xp: 0, offset: 0, settings: clone(DEFAULT_SETTINGS), dayTypes: {}, log: [], wall: {}, errors: [], seq: 0, files: {}, play: null, skill: {}, ranks: {}, trial: null, onboard: { done: false, skipped: false, step: 0 }, tips: { off: false, seen: {} }, build: null }; }
  function migrate(s) { s.settings = Object.assign(clone(DEFAULT_SETTINGS), s.settings || {}); s.dayTypes = s.dayTypes || {}; s.log = s.log || []; s.wall = s.wall || {}; s.errors = s.errors || []; s.seq = s.seq || 0; s.files = s.files || {}; s.skill = s.skill || {}; if (s.play === undefined) s.play = null; s.ranks = s.ranks || {}; if (s.trial === undefined) s.trial = null; s.onboard = s.onboard || { done: false, skipped: false, step: 0 }; s.tips = s.tips || { off: false, seen: {} }; s.tips.seen = s.tips.seen || {}; if (s.build === undefined) s.build = null; return s; }
  // ---------- Memory Wall: learner-made, pinned and error notes; all question-first and spaced like cards ----------
  var ERROR_TAGS = { content: 'Didn\u2019t know it', misread: 'Misread the question', format: 'Format or scoring rule', changed: 'Changed my answer', tired: 'Rushed or tired' };
  var NOTE_MAX = 300;
  function cleanText(x) { return String(x == null ? '' : x).replace(/\s+/g, ' ').trim().slice(0, NOTE_MAX); }
  function addNote(st, note, now) {
    var front = cleanText(note.front), back = cleanText(note.back); if (!front || !back) return st;
    var s = migrate(clone(st)), d = today(s, now); s.seq++;
    var id = 'w' + s.seq;
    s.wall[id] = { front: front, back: back, topic: cleanText(note.topic) || 'General', kind: note.kind || 'own', ref: note.ref || null, tag: note.tag || null, created: d, due: addDays(d, 1), recalls: 0, lapses: 0, days: [] };
    return s;
  }
  function editNote(st, id, note) {
    if (!st.wall || !st.wall[id]) return st; var front = cleanText(note.front), back = cleanText(note.back); if (!front || !back) return st;
    var s = clone(st); s.wall[id].front = front; s.wall[id].back = back; if (note.topic) s.wall[id].topic = cleanText(note.topic); return s;
  }
  function deleteNote(st, id) {
    if (!st.wall || !st.wall[id]) return st; var s = clone(st); delete s.wall[id];
    if (s.shift) { var i = s.shift.handoff.indexOf(id); if (i >= s.shift.h) { s.shift.handoff.splice(i, 1); s.shift.flipped = false; if (s.shift.phase === 'handoff' && s.shift.handoff.length && s.shift.h >= s.shift.handoff.length) s.shift.phase = afterHandoff(s.shift); } }
    return s;
  }
  function noteFor(st, kind, ref) { var w = st.wall || {}; return Object.keys(w).find(function (k) { return w[k].kind === kind && w[k].ref === ref; }) || null; }
  function pinCard(st, content, cardId, now) {
    var c = content.cards.find(function (x) { return x.id === cardId; }); if (!c || !st.cards[cardId] || noteFor(migrate(clone(st)), 'card', cardId)) return st;
    return addNote(st, { front: c.front, back: c.back, topic: c.topic, kind: 'card', ref: cardId }, now);
  }
  function tagError(st, content, itemId, tag, now) {
    var sh = st.shift; if (!sh || sh.phase !== 'debrief' || !ERROR_TAGS[tag] || missed(st).indexOf(itemId) < 0) return st;
    var it = content.items.find(function (x) { return x.id === itemId; }); if (!it) return st;
    var s = migrate(clone(st)), d = today(s, now);
    s.shift.tags = s.shift.tags || {}; var was = s.shift.tags[itemId]; s.shift.tags[itemId] = tag;
    if (was) { var e = s.errors.find(function (x) { return x.item === itemId && x.day === d && x.tag === was; }); if (e) e.tag = tag; }
    else s.errors.push({ day: d, item: itemId, type: it.type, tag: tag, tired: !!sh.light });
    if (s.errors.length > 500) s.errors = s.errors.slice(-500);
    var existing = noteFor(s, 'error', itemId);
    if (existing) { s.wall[existing].tag = tag; s.wall[existing].due = d < s.wall[existing].due ? addDays(d, 1) : s.wall[existing].due; return s; }
    return addNote(s, { front: it.stem, back: it.why + ' Rule: ' + it.lens.frame, topic: 'From a miss', kind: 'error', ref: itemId, tag: tag }, now);
  }
  function dueNotes(st, now) {
    var d = today(st, now), w = st.wall || {};
    return Object.keys(w).filter(function (k) { return w[k].due <= d; }).sort(function (a, b) { return w[a].due < w[b].due ? -1 : w[a].due > w[b].due ? 1 : 0; });
  }
  function errorSummary(st) {
    var out = {}; Object.keys(ERROR_TAGS).forEach(function (k) { out[k] = 0; }); (st.errors || []).forEach(function (e) { if (out[e.tag] != null) out[e.tag]++; });
    var top = Object.keys(out).sort(function (a, b) { return out[b] - out[a]; })[0];
    return { counts: out, total: (st.errors || []).length, top: out[top] ? top : null };
  }
  // ---------- reviewer mode: clinical sign-off on draft cases, kept apart from study progress ----------
  var VERDICTS = { approve: 'Approve', revise: 'Revise', reject: 'Reject' };
  function reviewState(st) { var r = st.review || {}; return { on: !!r.on, useApproved: !!r.useApproved, items: r.items || {}, tries: r.tries || {} }; }
  function setReviewer(st, on) { var s = migrate(clone(st)), r = reviewState(s); r.on = !!on; s.review = r; return s; }
  function reviewTry(st, item, picks) {
    if (!validPicks(item, picks)) return st; var s = migrate(clone(st)), r = reviewState(s);
    r.tries[item.id] = { picks: picks, score: score(item, picks) }; s.review = r; return s;
  }
  function clearTry(st, itemId) { var s = migrate(clone(st)), r = reviewState(s); delete r.tries[itemId]; s.review = r; return s; }
  // A verdict is bound to the exact content reviewed: the item itself plus the case exhibits it depends on
  // (policy, timeline, handoff) and the text of its linked cards. Any change makes an approval stale.
  function contentHash(item, cs) {
    var cards = ((cs && cs.cards) || []).filter(function (cd) { return (item.cards || []).indexOf(cd.id) >= 0; });
    var src = JSON.stringify({ item: item, policy: (cs && cs.policy_exhibit) || '', timeline: (cs && cs.timeline) || [], handoff: (cs && cs.handoff) || null, cards: cards });
    var h = 0x811c9dc5; for (var i = 0; i < src.length; i++) { h ^= src.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return ('0000000' + h.toString(16)).slice(-8);
  }
  function setVerdict(st, itemId, verdict, note, now, hash) {
    if (!VERDICTS[verdict]) return st; var s = migrate(clone(st)), r = reviewState(s);
    r.items[itemId] = { v: verdict, note: cleanText(note).slice(0, 600), at: today(s, now), h: typeof hash === 'string' ? hash : null }; s.review = r; return s;
  }
  // stale: approved, but the content (or the exhibits it depends on) changed since, or approved before hashes existed
  function verdictOf(st, it, cs) {
    var v = reviewState(st).items[it.id]; if (!v) return 'open';
    if (v.v === 'approve' && v.h !== contentHash(it, cs)) return 'stale';
    return v.v;
  }
  function caseStatus(st, cs) {
    var c = { approve: 0, revise: 0, reject: 0, open: 0, stale: 0 };
    cs.items.forEach(function (it) { c[verdictOf(st, it, cs)]++; });
    var all = c.approve === cs.items.length;
    return { counts: c, approved: all, label: all ? 'Approved' : c.reject ? 'Has rejections' : c.revise ? 'Needs revision' : c.stale ? 'Changed since approval' : c.open === cs.items.length ? 'Not started' : 'In review' };
  }
  function setUseApproved(st, on) { var s = migrate(clone(st)), r = reviewState(s); r.useApproved = !!on; s.review = r; return s; }
  function liveContent(st, base, cases) {
    var r = reviewState(st); if (!r.useApproved || !cases) return base;
    var ok = cases.filter(function (cs) { return caseStatus(st, cs).approved; });
    if (!ok.length) return base;
    // approved clinical cases replace the non-clinical placeholder questions; the real strategy cards stay
    return { version: base.version + '+approved', cards: base.cards.concat.apply(base.cards, ok.map(function (c) { return c.cards; })), items: [].concat.apply([], ok.map(function (c) { return c.items; })) };
  }
  function reviewExport(st, cases) {
    var r = reviewState(st), out = [];
    cases.forEach(function (cs) {
      var stt = caseStatus(st, cs); out.push(cs.id + ' ' + cs.title + ' [' + stt.label + ']');
      cs.items.forEach(function (it, i) { var v = r.items[it.id], vs = verdictOf(st, it, cs); out.push('  ' + (i + 1) + '. ' + it.id + ' ' + (v ? VERDICTS[v.v] + (vs === 'stale' ? ' (STALE: content changed since approval)' : '') + (v.note ? ': ' + v.note : '') : 'not reviewed')); });
    });
    return out.join('\n');
  }
  function interleave(a, b) { var out = [], i = 0; while (i < a.length || i < b.length) { if (i < a.length) out.push(a[i]); if (i < b.length) out.push(b[i]); i++; } return out; }

  // ---------- dates: local calendar days, shifted by the test clock ----------
  function fmt(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function today(st, now) { var d = new Date(now == null ? Date.now() : now); d.setDate(d.getDate() + ((st && st.offset) || 0)); return fmt(d); }
  function addDays(ds, n) { var p = ds.split('-').map(Number); return fmt(new Date(p[0], p[1] - 1, p[2] + n)); }
  function weekOf(ds) { var p = ds.split('-').map(Number), d = new Date(p[0], p[1] - 1, p[2]), w = (d.getDay() + 6) % 7, out = []; for (var i = 0; i < 7; i++) out.push(fmt(new Date(p[0], p[1] - 1, p[2] - w + i))); return out; }


  // ---------- Case Files: the playable layer over the same NGN items ----------
  // A case is played station by station (one item per CJMM step). Scoring is the item's own NGN rule;
  // the station only changes what the learner does around it (e.g. catch the flawed handoff line first).
  var STEP_ORDER = ['Recognize cues', 'Analyze cues', 'Prioritize hypotheses', 'Generate solutions', 'Take action', 'Evaluate outcomes'];
  function findCase(cases, id) { return (cases || []).find(function (c) { return c.id === id; }); }
  function fileItem(st, cases) { var p = st.play; if (!p) return null; var cs = findCase(cases, p.caseId); return cs && cs.items[p.idx] || null; }
  function needsObjection(cs, item) { return !!(cs && cs.handoff && item && item.station === 'objection'); }
  function startFile(st, cases, id) {
    var cs = findCase(cases, id); if (!cs) return st;
    if (st.play && st.play.caseId === id && !st.play.done) return st;
    var s = migrate(clone(st)); s.play = { caseId: id, idx: 0, answers: {}, objected: {}, overruled: 0, done: false }; return s;
  }
  function objectLine(st, cases, line) {
    var p = st.play; if (!p || p.done) return st; var cs = findCase(cases, p.caseId), it = fileItem(st, cases);
    if (!needsObjection(cs, it) || p.objected[it.id]) return st;
    var s = clone(st); if (line === cs.handoff.flaw) { s.play.objected[it.id] = true; s.play.last = 'sustained'; } else { s.play.overruled++; s.play.last = 'overruled'; s.play.lastLine = line; }
    return s;
  }
  function fileAnswer(st, cases, picks) {
    var p = st.play; if (!p || p.done) return st; var cs = findCase(cases, p.caseId), it = fileItem(st, cases);
    if (!it || p.answers[it.id] || !validPicks(it, picks)) return st;
    if (needsObjection(cs, it) && !p.objected[it.id]) return st;
    var s = migrate(clone(st)), sc = score(it, picks); s.play.answers[it.id] = { picks: clone(picks), score: sc }; s.play.last = null;
    var k = it.cjmm + '|' + cs.client_need, g = s.skill[k] || { p: 0, m: 0, n: 0 }; g.p += sc.points; g.m += sc.max; g.n++; s.skill[k] = g;
    return s;
  }
  function fileNext(st, cases, now) {
    var p = st.play; if (!p || p.done) return st; var cs = findCase(cases, p.caseId), it = fileItem(st, cases);
    if (!it || !p.answers[it.id]) return st;
    var s = migrate(clone(st));
    if (p.idx + 1 < cs.items.length) { s.play.idx++; s.play.last = null; return s; }
    var pts = 0, mx = 0; cs.items.forEach(function (x) { var a = s.play.answers[x.id]; pts += a.score.points; mx += a.score.max; });
    // percent = average of each question's own share, so a 3-point select-all counts the same as a 1-point question
    var itemPct = cs.items.reduce(function (a, x) { var sc = s.play.answers[x.id].score; return a + (sc.max ? sc.points / sc.max : 0); }, 0) / cs.items.length;
    var d = today(s, now), f = s.files[cs.id] || { plays: 0, best: 0 }, pct = Math.round(100 * itemPct), fresh = [];
    f.plays++; f.best = Math.max(f.best, pct); f.last = d; f.closed = true; s.files[cs.id] = f;
    (cs.cards || []).forEach(function (c) { if (!s.cards[c.id]) { s.cards[c.id] = newCard(d); fresh.push(c.id); } });
    s.play.done = true; s.play.summary = { points: pts, max: mx, pct: pct, best: f.best, plays: f.plays, cards: fresh, overruled: p.overruled, trial: !!(s.trial && !s.trial.done && s.trial.queue[s.trial.idx] === cs.id) };
    return s;
  }
  function fileExit(st) { if (!st.play) return st; var s = clone(st); s.play = null; return s; }
  function fileBoard(st, cases) {
    return (cases || []).map(function (cs) {
      var f = (st.files || {})[cs.id], p = st.play && st.play.caseId === cs.id && !st.play.done ? st.play : null;
      return { id: cs.id, title: cs.title, need: cs.client_need, gate: gateOf(cs), patient: cs.patient, status: cs.status, stations: cs.items.map(function (x) { return x.station || null; }),
        inProgress: p ? p.idx : null, closed: !!(f && f.closed), best: f ? f.best : null, plays: f ? f.plays : 0 };
    });
  }
  function skillGrid(st, cases) {
    var needs = []; (cases || []).forEach(function (c) { if (needs.indexOf(c.client_need) < 0) needs.push(c.client_need); });
    return { steps: STEP_ORDER, needs: needs, cell: function (step, need) { var g = (st.skill || {})[step + '|' + need]; return g && g.m ? { pct: Math.round(100 * g.p / g.m), n: g.n } : null; } };
  }
  // ---------- Orientation and ranks ----------
  var CLEAR_PCT = 80; // placeholder mastery threshold, to calibrate with data
  function orientationStatus(st) {
    var f = st.files || {}, a = !!(f['or-a'] && f['or-a'].closed), b = !!(f['or-b'] && f['or-b'].closed), chk = f['or-check'] ? f['or-check'].best : null;
    return { a: a, b: b, check: chk, viaCheck: chk != null && chk >= CLEAR_PCT, cleared: (a && b) || (chk != null && chk >= CLEAR_PCT) };
  }
  // ---------- Rank trials: two full Case Files back to back, one per gate, no Strategy Lens ----------
  var RANK_GATES = { E: ['Management of Care', 'Safety and Infection Prevention and Control'], D: ['Pharmacological and Parenteral Therapies', 'Reduction of Risk Potential'], C: ['Physiological Adaptation: Emergencies', 'Physiological Adaptation: Body Systems'], B: ['Health Promotion and Maintenance', 'Psychosocial Integrity'], A: ['Basic Care and Comfort', 'Mixed multi-system gate'] };
  var RANK_PREV = { D: 'E', C: 'D', B: 'C', A: 'B', S: 'A' };
  // Rank S: repeatable readiness runs. Each run is 4 Case Files from 4 different test-plan categories, no Lens, scored by category.
  var MAIN_NEEDS = ['Management of Care', 'Safety and Infection Prevention and Control', 'Pharmacological and Parenteral Therapies', 'Reduction of Risk Potential', 'Physiological Adaptation', 'Health Promotion and Maintenance', 'Psychosocial Integrity', 'Basic Care and Comfort'];
  var S_BIG = [0, 2, 4, 1], S_SMALL = [3, 5, 6, 7], S_READY = 80, S_FLOOR = 70, S_RUNS_KEPT = 20; // two heavier and two lighter categories per run; two runs cover all eight
  function sCategories(n) { n = n || 0; return [S_BIG[(2 * n) % 4], S_BIG[(2 * n + 1) % 4], S_SMALL[(2 * n) % 4], S_SMALL[(2 * n + 1) % 4]].map(function (i) { return MAIN_NEEDS[i]; }); }
  function pickSFiles(st, files) {
    var r = rankState(st, 'S'), used = r.used || {}, f = st.files || {};
    return sCategories(r.attempts).map(function (need) {
      var list = (files || []).filter(function (c) { return c.client_need === need && !/^or-/.test(c.id) && c.items && c.items.length; });
      // least used in earlier runs first, then least played, then file order: a readiness run prefers cases you haven't drilled
      return list.slice().sort(function (a, b) { return ((used[a.id] || 0) - (used[b.id] || 0)) || (((f[a.id] || {}).plays || 0) - ((f[b.id] || {}).plays || 0)); })[0];
    }).filter(Boolean).map(function (c) { return c.id; });
  }
  function sVerdict(pct, parts) { var v = Object.keys(parts).map(function (k) { return parts[k]; }).filter(function (x) { return x != null; }), low = v.length ? Math.min.apply(null, v) : 0; return pct >= S_READY && low >= S_FLOOR ? 'Practice target met' : pct >= S_FLOOR ? 'Close' : 'Not yet'; }
  function gateOf(c) { return c.gate || c.client_need; } // a rank gate can be a whole test-plan category or part of one
  var PLUS_MINUS = ['sata', 'highlight', 'highlightTable', 'matrixMulti', 'group'];
  function rankState(st, r) { return (st.ranks || {})[r] || { passed: false, attempts: 0, best: null }; }
  function trialStatus(st, files, rank) {
    rank = rank || 'E'; var gates = RANK_GATES[rank] || [], f = st.files || {};
    var gateInfo = gates.map(function (g) { var list = (files || []).filter(function (c) { return gateOf(c) === g; }); return { need: g, files: list.length, closed: list.filter(function (c) { return f[c.id] && f[c.id].closed; }).length }; });
    var ori = orientationStatus(st).cleared, prev = RANK_PREV[rank], prereq = prev ? rankState(st, prev).passed : ori, ready = prereq && gateInfo.every(function (g) { return g.closed > 0; });
    return { rank: rank, orientation: ori, prereq: prereq, prev: prev || null, gates: gateInfo, ready: ready, active: !!(st.trial && st.trial.rank === rank && !st.trial.done), state: rankState(st, rank), last: st.trial && st.trial.rank === rank && st.trial.done ? st.trial.result : null };
  }
  function pickTrialFiles(st, files, rank) {
    var f = st.files || {};
    if (rank === 'S') return pickSFiles(st, files);
    return (RANK_GATES[rank] || []).map(function (g) {
      var list = (files || []).filter(function (c) { return gateOf(c) === g; });
      // weakest first: lowest best score, then fewest plays, then file order
      return list.slice().sort(function (a, b) { var A = f[a.id] || { best: -1, plays: 0 }, B = f[b.id] || { best: -1, plays: 0 }; return (A.best - B.best) || (A.plays - B.plays); })[0];
    }).filter(Boolean).map(function (c) { return c.id; });
  }
  function startTrial(st, files, rank, now) {
    rank = rank || 'E'; var ts = trialStatus(st, files, rank); if (!ts.ready || ts.active) return st;
    var q = pickTrialFiles(st, files, rank); if (!q.length) return st;
    var s = migrate(clone(st)); s.trial = { rank: rank, queue: q, idx: 0, answers: {}, done: false, started: today(s, now), t0: now == null ? Date.now() : +now }; s.play = null;
    return startFile(s, files, q[0]);
  }
  function trialAdvance(st, files, now) {
    var t = st.trial, p = st.play; if (!t || t.done || !p || !p.done || p.caseId !== t.queue[t.idx]) return st;
    var s = migrate(clone(st)); Object.keys(p.answers).forEach(function (k) { s.trial.answers[k] = clone(p.answers[k]); }); s.play = null;
    if (t.idx + 1 < t.queue.length) { s.trial.idx++; return startFile(s, files, t.queue[s.trial.idx]); }
    var res = trialResult(s.trial, files), r = s.ranks[t.rank] || { passed: false, attempts: 0, best: null };
    res.minutes = t.t0 ? Math.max(0, Math.round(((now == null ? Date.now() : +now) - t.t0) / 60000)) : null;
    if (t.rank === 'S') { r.used = r.used || {}; t.queue.forEach(function (id) { r.used[id] = (r.used[id] || 0) + 1; }); r.runs = (r.runs || []).concat([{ date: today(s, now), pct: res.pct, verdict: res.verdict, cats: res.tracks[0].parts, files: t.queue.slice() }]).slice(-S_RUNS_KEPT); }
    r.attempts++; r.best = Math.max(r.best == null ? 0 : r.best, res.pct);
    // Rank S is earned by two Ready runs in a row, which between them cover all 8 categories
    var earn = t.rank === 'S' ? res.passed && r.runs.length >= 2 && r.runs[r.runs.length - 2].verdict === 'Practice target met' : res.passed; res.earned = earn;
    if (earn) { r.passed = true; r.passedOn = today(s, now); } s.ranks[t.rank] = r;
    s.trial.done = true; s.trial.result = res; return s;
  }
  function trialResult(t, files) {
    var needOf = t.rank === 'S' ? function (c) { return c.client_need; } : gateOf;
    var items = []; t.queue.forEach(function (id) { var cs = findCase(files, id); cs.items.forEach(function (x) { var a = t.answers[x.id]; if (a) items.push({ it: x, need: needOf(cs), pct: a.score.max ? a.score.points / a.score.max : 0 }); }); });
    var avg = function (arr) { return arr.length ? Math.round(100 * arr.reduce(function (a, x) { return a + x.pct; }, 0) / arr.length) : null; };
    var by = function (key) { var out = {}; items.forEach(function (x) { var k = key(x); (out[k] = out[k] || []).push(x); }); Object.keys(out).forEach(function (k) { out[k] = avg(out[k]); }); return out; };
    var tracks = [
      { id: 'C', name: 'Nursing content', pct: avg(items), parts: by(function (x) { return x.need; }) },
      { id: 'D', name: 'Critical thinking', pct: avg(items), parts: by(function (x) { return x.it.cjmm; }) },
      { id: 'E', name: 'Test-taking strategy', pct: null, parts: by(function (x) { return PLUS_MINUS.indexOf(x.it.type) >= 0 ? 'Formats where a wrong pick costs points (+/−)' : 'Formats scored 0/1 or as a whole'; }) },
      { id: 'F', name: 'Prioritization', pct: avg(items.filter(function (x) { return x.it.cjmm === 'Prioritize hypotheses' || x.it.station === 'board'; })), parts: {} }
    ];
    var pm = items.filter(function (x) { return PLUS_MINUS.indexOf(x.it.type) >= 0; }); tracks[2].pct = avg(pm);
    var low = function (o) { var v = Object.keys(o).map(function (k) { return o[k]; }).filter(function (x) { return x != null; }); return v.length ? Math.min.apply(null, v) : null; };
    tracks[0].pct = low(tracks[0].parts); tracks[1].pct = low(tracks[1].parts); // weakest gate, weakest step
    var pct = avg(items), weak = tracks.filter(function (x) { return x.pct != null; }).sort(function (a, b) { return a.pct - b.pct; })[0];
    var stepsLow = Object.keys(tracks[1].parts).sort(function (a, b) { return tracks[1].parts[a] - tracks[1].parts[b]; })[0];
    var verdict = t.rank === 'S' ? sVerdict(pct, tracks[0].parts) : null;
    return { pct: pct, passed: t.rank === 'S' ? verdict === 'Practice target met' : pct >= CLEAR_PCT, verdict: verdict, items: items.length, tracks: tracks, weakest: weak ? weak.id : null, weakestStep: stepsLow || null };
  }
  // Readiness trend: the last runs plus each category's latest score, so the learner can see which categories still lag
  function sTrend(st) { var r = rankState(st, 'S'), runs = r.runs || [], last = {}; runs.forEach(function (x) { Object.keys(x.cats || {}).forEach(function (k) { last[k] = x.cats[k]; }); }); return { runs: runs, latest: MAIN_NEEDS.map(function (n) { return { need: n, pct: last[n] == null ? null : last[n] }; }), ready: runs.length ? runs[runs.length - 1].verdict === 'Practice target met' : false, streak: (function () { var c = 0; for (var i = runs.length - 1; i >= 0 && runs[i].verdict === 'Practice target met'; i--) c++; return c; })() }; }
  function trialExit(st) { if (!st.trial) return st; var s = clone(st); if (s.play && s.trial && !s.trial.done) s.play = null; s.trial = null; return s; }
  // ---------- onboarding: a skippable tour, plus one-time tips per station ----------
  function setOnboard(st, v) { var s = migrate(clone(st)); s.onboard = { done: true, skipped: !!v.skipped, step: v.step || 0 }; return s; }
  function replayOnboard(st) { var s = migrate(clone(st)); s.onboard = { done: false, skipped: false, step: 0 }; s.tips = { off: false, seen: {} }; return s; }
  function seeTip(st, key) { if (st.tips && st.tips.seen && st.tips.seen[key]) return st; var s = migrate(clone(st)); s.tips.seen[key] = true; return s; }
  function tipsOff(st, off) { var s = migrate(clone(st)); s.tips.off = !!off; return s; }
  // ---------- topic skill trees: a second axis over the same Case Files ----------
  // A case's topic chapters map its curriculum alignment; a chapter is a node; a tree is a set of chapters.
  var MASTER_PCT = 80;
  function casePages(cs) {
    var out = []; (cs.sources || []).forEach(function (src) {
      var t = String(src.ref || ''), rx = /\bpp?\.?\s*(\d{1,4})(?:\s*[–-]\s*(\d{1,4}))?/g, m;
      while ((m = rx.exec(t))) { var a = +m[1], b = m[2] ? +m[2] : a; if (b < a) b = a; for (var x = a; x <= b && x - a < 40; x++) out.push(x); }
    });
    return out;
  }
  function caseChapters(cs, skills) {
    if (cs && Array.isArray(cs.topic_chapters) && cs.topic_chapters.length) return cs.topic_chapters.slice();
    var co = (skills.chapterOverrides || {})[cs.id]; if (co) return co.slice();
    var ov = (skills.overrides || {})[cs.id], allowed = ov ? [].concat.apply([], (skills.trees || []).filter(function (t) { return ov.indexOf(t.id) >= 0; }).map(function (t) { return t.chapters; })) : null;
    var ch = []; casePages(cs).forEach(function (pg) { (skills.chapters || []).forEach(function (c) { if (pg >= c.s && pg <= c.e && ch.indexOf(c.n) < 0 && (!allowed || allowed.indexOf(c.n) >= 0)) ch.push(c.n); }); });
    return ch.sort(function (a, b) { return a - b; });
  }
  function caseTrees(cs, skills) { var ov = (skills.overrides || {})[cs.id]; if (ov) return ov.slice(); var ch = caseChapters(cs, skills); return (skills.trees || []).filter(function (t) { return t.chapters.some(function (n) { return ch.indexOf(n) >= 0; }); }).map(function (t) { return t.id; }); }
  function nodeStatus(st, cases, skills, n) {
    var f = st.files || {}, list = (cases || []).filter(function (cs) { return caseChapters(cs, skills).indexOf(n) >= 0; });
    var closed = list.filter(function (cs) { return f[cs.id] && f[cs.id].closed; }), best = closed.map(function (cs) { return f[cs.id].best; });
    var avg = best.length ? Math.round(best.reduce(function (a, b) { return a + b; }, 0) / best.length) : null;
    var state = !list.length ? 'empty' : !closed.length ? 'ready' : avg >= MASTER_PCT ? 'mastered' : 'progress';
    return { n: n, cases: list.map(function (c) { return c.id; }), closed: closed.length, pct: avg, state: state };
  }
  function treeProgress(st, cases, skills, id) {
    var t = (skills.trees || []).find(function (x) { return x.id === id; }); if (!t) return null;
    var nodes = t.chapters.map(function (n) { return nodeStatus(st, cases, skills, n); });
    var withCases = nodes.filter(function (x) { return x.state !== 'empty'; });
    var r = { id: t.id, name: t.name, blurb: t.blurb, nodes: nodes, total: nodes.length, playable: withCases.length, mastered: nodes.filter(function (x) { return x.state === 'mastered'; }).length,
      caseIds: (cases || []).filter(function (cs) { return caseTrees(cs, skills).indexOf(t.id) >= 0; }).map(function (cs) { return cs.id; }) };
    var f = st.files || {}, cl = r.caseIds.filter(function (id) { return f[id] && f[id].closed; });
    r.cases = r.caseIds.length; r.closed = cl.length; r.pct = cl.length ? Math.round(cl.reduce(function (a, id) { return a + f[id].best; }, 0) / cl.length) : null;
    return r;
  }
  function chooseTree(st, id, skills) { if (!(skills.trees || []).some(function (t) { return t.id === id; })) return st; var s = migrate(clone(st)); s.build = { tree: id, since: today(s) }; return s; }
  // ---------- Tree play: the player's chosen tree shapes practice, never locks anything ----------
  var STYLES = { path: 'Path first', balanced: 'Balanced', tree: 'Tree focus' };
  function setStyle(st, style) { if (!STYLES[style]) return st; var s = migrate(clone(st)); s.build = s.build || { tree: null, since: today(s) }; s.build.style = style; return s; }
  function styleOf(st) { var b = st.build || {}; return STYLES[b.style] ? b.style : (b.tree ? 'balanced' : 'path'); }
  function treeQueue(st, cases, skills, id) {
    var t = treeProgress(st, cases, skills, id); if (!t) return [];
    var f = st.files || {}, order = {}; t.nodes.forEach(function (nd, i) { nd.cases.forEach(function (c) { if (order[c] == null) order[c] = { i: i, pct: nd.pct == null ? -1 : nd.pct }; }); });
    return t.caseIds.map(function (cid, k) { var r = f[cid], o = order[cid] || { i: 99, pct: -1 };
      return { id: cid, best: r && r.closed ? r.best : null, why: !(r && r.closed) ? 'New' : r.best >= MASTER_PCT ? 'Best ' + r.best + '%, mastered' : 'Best ' + r.best + '%, below 80', k: k, o: o };
    }).sort(function (a, b) { var wa = a.best == null ? -1 : a.best, wb = b.best == null ? -1 : b.best; return (wa - wb) || (a.o.pct - b.o.pct) || (a.o.i - b.o.i) || (a.k - b.k); })
      .map(function (x) { return { id: x.id, best: x.best, why: x.why }; });
  }
  // Specialist: every Case File in the tree closed (at least 2) with an average best of 80% or more.
  function specialist(st, cases, skills, id) {
    var t = treeProgress(st, cases, skills, id); if (!t) return null;
    var earned = t.cases >= 2 && t.closed === t.cases && t.pct >= MASTER_PCT;
    return { id: id, name: t.name, earned: earned, cases: t.cases, closed: t.closed, pct: t.pct, title: t.name + ' specialist' };
  }
  function specialties(st, cases, skills) { return (skills.trees || []).map(function (t) { return specialist(st, cases, skills, t.id); }).filter(function (x) { return x && x.earned; }).map(function (x) { return x.id; }); }
  // Perk: the Strategy Lens is allowed inside a rank trial on a case from a tree you have specialised in.
  function trialLensOK(st, cases, skills, caseId) {
    var cs = (cases || []).find(function (c) { return c.id === caseId; }); if (!cs) return false;
    if (st.trial && st.trial.rank === 'S') return false; // readiness runs are always Lens-free
    var mine = specialties(st, cases, skills); return caseTrees(cs, skills).some(function (t) { return mine.indexOf(t) >= 0; });
  }
  function pathNext(st, files) {
    var f = st.files || {}, ranks = ['E', 'D', 'C', 'B', 'A'];
    if (!orientationStatus(st).cleared) { var o = (files || []).find(function (x) { return /^or-/.test(x.id) && !(f[x.id] && f[x.id].closed); }); return o ? { id: o.id, why: 'Start here: Orientation' } : null; }
    for (var i = 0; i < ranks.length; i++) { var ts = trialStatus(st, files, ranks[i]); if (!ts.prereq || ts.state.passed) continue;
      var gates = RANK_GATES[ranks[i]] || [];
      for (var g = 0; g < gates.length; g++) { var c = (files || []).find(function (x) { return gateOf(x) === gates[g] && !(f[x.id] && f[x.id].closed); }); if (c) return { id: c.id, why: 'Next on your Path (Rank ' + ranks[i] + ')' }; }
      return null; }
    return null;
  }
  function gapCase(st, files, skills, used) {
    var cv = coverage(st, skills), f = st.files || {}, rows = cv.rows.filter(function (r) { return r.under; }).sort(function (a, b) { return (a.share / a.lo) - (b.share / b.lo); });
    for (var i = 0; i < rows.length; i++) { var list = (files || []).filter(function (c) { return c.client_need === rows[i].need && used.indexOf(c.id) < 0; });
      list.sort(function (a, b) { var ba = f[a.id] && f[a.id].closed ? f[a.id].best : -1, bb = f[b.id] && f[b.id].closed ? f[b.id].best : -1; return ba - bb; });
      if (list.length) return { id: list[0].id, why: 'Exam gap: ' + rows[i].need + ' is under-practiced' }; }
    return null;
  }
  function weakReplay(st, files, used) {
    var f = st.files || {}, list = (files || []).filter(function (c) { return f[c.id] && f[c.id].closed && f[c.id].best < MASTER_PCT && used.indexOf(c.id) < 0; });
    list.sort(function (a, b) { return f[a.id].best - f[b.id].best; }); return list.length ? { id: list[0].id, why: 'Replay: best ' + f[list[0].id].best + '%' } : null;
  }
  // Tree advisor: suggests trees from the player's own answers plus their results; the player still chooses.
  var HIGH_YIELD = { lead: 'Management of Care is the largest test-plan category (15–21%)', pharm: 'Pharmacology is 13–19% of the exam', cardio: 'Cardiac content runs through Physiological Adaptation and Reduction of Risk', resp: 'Airway and breathing decide many priority questions', fund: 'Safety and fundamentals underpin every category' };
  var APPROACHES = { fix: 'Fix my weak spots', strength: 'Build on my strengths', exam: 'Follow the exam weights' };
  function setPrefs(st, prefs) { var s = migrate(clone(st)); s.build = s.build || { tree: null, since: today(s) }; s.build.prefs = { weak: (prefs.weak || []).slice(0, 15), approach: APPROACHES[prefs.approach] ? prefs.approach : 'fix' }; return s; }
  function recommendTrees(st, cases, skills, prefs) {
    prefs = prefs || (st.build && st.build.prefs) || { weak: [], approach: 'fix' }; var weak = prefs.weak || [], ap = prefs.approach || 'fix';
    var cs = (cases || []).filter(function (c) { return c.client_need; }), mine = st.build && st.build.tree;
    return (skills.trees || []).map(function (t) {
      var p = treeProgress(st, cs, skills, t.id), sp = specialist(st, cs, skills, t.id), score = 0, why = [];
      if (weak.indexOf(t.id) >= 0) { if (ap === 'strength') { score -= 2; } else { score += ap === 'fix' ? 3 : 1; why.push('You said it feels weak'); } }
      if (ap === 'exam' && HIGH_YIELD[t.id]) { score += 3; why.push(HIGH_YIELD[t.id]); }
      if (p.closed && p.pct != null) {
        if (ap === 'strength' && p.pct >= MASTER_PCT && !sp.earned) { score += 3; why.push('You average ' + p.pct + '% here: close to specialist'); }
        else if (p.pct < MASTER_PCT && ap !== 'strength') { score += 2; why.push('Your average here is ' + p.pct + '%'); }
      } else if (p.cases) { score += 1; why.push('Not started yet'); }
      if (ap === 'strength' && weak.indexOf(t.id) < 0 && !p.closed && p.cases) { score += 1; }
      if (sp.earned) { score -= 5; why.push('Already a specialist'); }
      if (!p.cases) { score -= 3; why.push('No Case Files yet'); }
      return { id: t.id, name: t.name, score: score, why: why, cases: p.cases, mine: t.id === mine };
    }).sort(function (a, b) { return (b.score - a.score) || (b.cases - a.cases); }).slice(0, 3);
  }
  function adviseTree(st, cases, skills) {
    var mine = st.build && st.build.tree; if (!mine) return null; var cs = (cases || []).filter(function (c) { return c.client_need; });
    var me = specialist(st, cs, skills, mine), top = recommendTrees(st, cs, skills).filter(function (r) { return !r.mine; })[0];
    if (me && me.earned && top) return { kind: 'mastered', id: top.id, name: top.name, msg: 'You’re a ' + me.title + '. A good next tree: ' + top.name + (top.why[0] ? ' (' + top.why[0].toLowerCase() + ')' : '') + '.' };
    var worst = (skills.trees || []).map(function (t) { return treeProgress(st, cs, skills, t.id); }).filter(function (p) { return p.id !== mine && p.closed >= 2 && p.pct < 70; }).sort(function (a, b) { return a.pct - b.pct; })[0];
    var minep = treeProgress(st, cs, skills, mine);
    if (worst && minep.pct != null && minep.pct >= MASTER_PCT) return { kind: 'lagging', id: worst.id, name: worst.name, msg: worst.name + ' is lagging at ' + worst.pct + '% while your tree averages ' + minep.pct + '%. Consider switching.' };
    return null;
  }
  // Today's Case Files: up to 3, shaped by the player's review style. Same answer all day (no randomness).
  function dailySet(st, files, skills, now) {
    var style = styleOf(st), tree = st.build && st.build.tree, out = [], used = [], d = today(st, now), f = st.files || {};
    var cases = (files || []).filter(function (c) { return c.client_need; });
    function push(x) { if (x && used.indexOf(x.id) < 0 && out.length < 3) { used.push(x.id); out.push(x); } }
    function fromTree(n) { if (!tree) return; var name = (treeProgress(st, cases, skills, tree) || {}).name; treeQueue(st, cases, skills, tree).filter(function (q) { return used.indexOf(q.id) < 0 && !(q.best != null && q.best >= MASTER_PCT); }).slice(0, n).forEach(function (q) { push({ id: q.id, why: 'Your tree: ' + name + ' (' + q.why.toLowerCase() + ')' }); }); }
    if (style === 'tree') { fromTree(2); push(gapCase(st, cases, skills, used)); push(pathNext(st, files)); }
    else if (style === 'balanced') { fromTree(1); push(gapCase(st, cases, skills, used)); push(pathNext(st, files)); fromTree(1); }
    else { push(pathNext(st, files)); push(gapCase(st, cases, skills, used)); }
    push(weakReplay(st, cases, used));
    return { style: style, day: d, items: out.map(function (x) { return { id: x.id, why: x.why, done: !!(f[x.id] && f[x.id].last === d) }; }) };
  }
  function coverage(st, skills) {
    var w = skills.weights || {}, sk = st.skill || {}, rows = Object.keys(w).map(function (need) {
      var n = 0, p = 0, m = 0; Object.keys(sk).forEach(function (k) { if (k.split('|')[1] === need) { n += sk[k].n; p += sk[k].p; m += sk[k].m; } });
      return { need: need, lo: w[need][0], hi: w[need][1], n: n, pct: m ? Math.round(100 * p / m) : null };
    });
    var total = rows.reduce(function (a, r) { return a + r.n; }, 0);
    rows.forEach(function (r) { r.share = total ? Math.round(100 * r.n / total) : 0; r.under = total >= 12 && r.share < r.lo; });
    return { total: total, rows: rows };
  }
  // ---------- the three NCLEX scoring rules ----------
  function flat(item, picks) { return item.type === 'bowtie' ? [].concat(picks.c, picks.a, picks.p) : picks; }
  function score(item, picks) {
    var t = item.type, k = item.key, r = 0, w = 0, i;
    if (t === 'single') return { points: picks[0] === k[0] ? 1 : 0, max: 1, rule: '0/1' };
    if (t === 'matrix') { for (i = 0; i < k.length; i++) picks[i] === k[i] ? r++ : w++; return { points: r, max: k.length, rule: '0/1 per row', right: r, wrong: w }; }
    if (t === 'dyad') { var ok = picks[0] === k[0] && picks[1] === k[1]; return { points: ok ? 1 : 0, max: 1, rule: 'rationale (both parts)', right: (picks[0] === k[0]) + (picks[1] === k[1]) }; }
    if (t === 'bowtie') {
      ['c', 'a', 'p'].forEach(function (g) { picks[g].forEach(function (p) { k[g].indexOf(p) >= 0 ? r++ : w++; }); });
      return { points: r, max: 5, rule: '0/1 per target', right: r, wrong: w };
    }
    // 0/1 per blank or target: drop-down cloze, drop-down in table, drag-and-drop cloze
    if (t === 'cloze' || t === 'drag') { for (i = 0; i < k.length; i++) picks[i] === k[i] ? r++ : w++; return { points: r, max: k.length, rule: t === 'drag' ? '0/1 per target' : '0/1 per blank', right: r, wrong: w }; }
    // +/- with a zero floor per scoring unit, then summed (NCSBN): multiple response grouping floors each group;
    // matrix multiple response floors each column (picks are stored per row, so the grid is read column by column).
    if (t === 'group') {
      var gmx = 0, gpts = 0, units = [];
      k.forEach(function (row, j) { var gr = 0, gw = 0; gmx += row.length; picks[j].forEach(function (p) { row.indexOf(p) >= 0 ? gr++ : gw++; }); r += gr; w += gw; units.push(Math.max(0, gr - gw)); gpts += Math.max(0, gr - gw); });
      return { points: gpts, max: gmx, rule: '+/− per group (floor 0 each)', right: r, wrong: w, units: units };
    }
    if (t === 'matrixMulti') {
      var nc = item.cols ? item.cols.length : 0, cmx = 0, cpts = 0, cu = [];
      k.forEach(function (row) { cmx += row.length; });
      for (var c = 0; c < nc; c++) {
        var cr = 0, cw = 0;
        k.forEach(function (row, j) { if ((picks[j] || []).indexOf(c) >= 0) { row.indexOf(c) >= 0 ? cr++ : cw++; } });
        r += cr; w += cw; cu.push(Math.max(0, cr - cw)); cpts += Math.max(0, cr - cw);
      }
      return { points: cpts, max: cmx, rule: '+/− per column (floor 0 each)', right: r, wrong: w, units: cu };
    }
    // older formats kept on the exam: all-or-nothing
    if (t === 'ordered') { var all = picks.length === k.length && picks.every(function (p, j) { return p === k[j]; }); for (i = 0; i < k.length; i++) picks[i] === k[i] ? r++ : w++; return { points: all ? 1 : 0, max: 1, rule: 'all or nothing', right: r, wrong: w }; }
    if (t === 'calc') { var hit = Math.abs(picks[0] - k[0]) <= (item.tol || 0) + 1e-9; return { points: hit ? 1 : 0, max: 1, rule: 'exact answer, all or nothing' }; }
    picks.forEach(function (p) { k.indexOf(p) >= 0 ? r++ : w++; });
    if (t === 'selectN') return { points: r, max: item.n, rule: '0/1 per target', right: r, wrong: w };
    return { points: Math.max(0, r - w), max: k.length, rule: '+/− (floor 0)', right: r, wrong: w }; // sata, highlight, highlightTable
  }
  function cellCount(item) { return item.rows.reduce(function (s, x) { return s + x.cells.length; }, 0); }
  function blankCount(item) { return item.rows ? item.rows.length : item.parts.filter(function (x) { return typeof x === 'number'; }).length; }
  function idxOk(arr, n) { return Array.isArray(arr) && arr.every(function (p, i) { return Number.isInteger(p) && p >= 0 && p < n && arr.indexOf(p) === i; }); }
  function validPicks(item, picks) {
    var t = item.type;
    if (t === 'bowtie') return !!picks && idxOk(picks.c, item.conditions.length) && idxOk(picks.a, item.actions.length) && idxOk(picks.p, item.params.length) && picks.c.length === 1 && picks.a.length === 2 && picks.p.length === 2;
    if (t === 'matrix') return Array.isArray(picks) && picks.length === item.rows.length && picks.every(function (p) { return Number.isInteger(p) && p >= 0 && p < item.cols.length; });
    if (t === 'dyad') return Array.isArray(picks) && picks.length === 2 && Number.isInteger(picks[0]) && Number.isInteger(picks[1]) && picks[0] >= 0 && picks[0] < item.left.length && picks[1] >= 0 && picks[1] < item.right.length;
    var isInt = function (p, lim) { return Number.isInteger(p) && p >= 0 && p < lim; };
    if (t === 'cloze') { var nb = blankCount(item); return Array.isArray(picks) && picks.length === nb && picks.every(function (p, j) { return isInt(p, item.blanks[j].length); }); }
    if (t === 'drag') { var nd = blankCount(item); return Array.isArray(picks) && picks.length === nd && idxOk(picks, item.bank.length); }
    if (t === 'matrixMulti') {
      if (!Array.isArray(picks) || picks.length !== item.rows.length || !picks.every(function (row) { return idxOk(row, item.cols.length); })) return false;
      return item.cols.every(function (_, c) { return picks.some(function (row) { return row.indexOf(c) >= 0; }); }); // each column needs at least one
    }
    if (t === 'group') return Array.isArray(picks) && picks.length === item.groups.length && picks.every(function (row, j) { return idxOk(row, item.groups[j].options.length) && row.length >= 1; });
    if (t === 'ordered') return idxOk(picks, item.options.length) && picks.length === item.options.length;
    if (t === 'calc') return Array.isArray(picks) && picks.length === 1 && typeof picks[0] === 'number' && isFinite(picks[0]);
    var n = t === 'highlight' ? item.tokens.length : t === 'highlightTable' ? cellCount(item) : item.options.length;
    if (!idxOk(picks, n)) return false;
    if (t === 'single') return picks.length === 1;
    if (t === 'selectN') return picks.length === item.n;
    return picks.length >= 1;
  }
  function pickError(item, picks) {
    var t = item.type;
    if (t === 'single') return 'Choose one answer.';
    if (t === 'selectN') return 'Select exactly ' + item.n + '. You have ' + (picks ? picks.length : 0) + '.';
    if (t === 'matrix') return 'Answer every row.';
    if (t === 'dyad') return 'Fill both blanks.';
    if (t === 'bowtie') return 'Place 1 condition, 2 actions and 2 things to monitor.';
    if (t === 'cloze') return 'Choose an option in every blank.';
    if (t === 'drag') return 'Fill every space. Each word can be used once.';
    if (t === 'matrixMulti') return 'Tick at least one box in every column.';
    if (t === 'group') return 'Select at least one in every group.';
    if (t === 'ordered') return 'Place every step in your order.';
    if (t === 'calc') return 'Enter a number.';
    return 'Select at least one.';
  }

  // ---------- building a shift ----------
  function dueCards(st, now) {
    var d = today(st, now);
    return Object.keys(st.cards).filter(function (k) { return st.cards[k].due <= d; })
      .sort(function (a, b) { return st.cards[a].due < st.cards[b].due ? -1 : st.cards[a].due > st.cards[b].due ? 1 : 0; });
  }
  function nextNewCard(st, content) { var c = content.cards.find(function (x) { return !st.cards[x.id]; }); return c ? c.id : null; }
  function pickRounds(st, content) { // interleave: least-recently-seen first, missed before mastered, never two of a type in a row if avoidable
    var items = content.items.slice().sort(function (a, b) {
      var A = st.items[a.id] || { seen: 0, last: '' }, B = st.items[b.id] || { seen: 0, last: '' };
      if ((A.missed || 0) !== (B.missed || 0) && A.last === B.last) return (B.missed || 0) - (A.missed || 0);
      return A.last < B.last ? -1 : A.last > B.last ? 1 : content.items.indexOf(a) - content.items.indexOf(b);
    }).slice(0, Math.min(ROUNDS, content.items.length));
    for (var i = 1; i < items.length; i++) if (items[i].type === items[i - 1].type) { var j = items.findIndex(function (x, q) { return q > i && x.type !== items[i - 1].type; }); if (j > 0) { var t = items[i]; items[i] = items[j]; items[j] = t; } }
    return items.map(function (x) { return x.id; });
  }
  // ---------- shift-proof planning ----------
  function newToday(st, d) { return Object.keys(st.cards).filter(function (k) { return st.cards[k].added === d; }).length; }
  function reviewsToday(st, d) { return st.log.filter(function (e) { return e.day === d; }).reduce(function (n, e) { return n + (e.recalls || 0); }, 0); }
  function suggestMode(dayType, energy) {
    var dt = DAY_TYPES[dayType] || DAY_TYPES.dayshift;
    if (energy === 'wrecked' || dt.light) return '2';
    if (energy === 'sharp') return '15';
    return dayType === 'dayoff' ? '15' : '5';
  }
  function plan(st, content, opts, now) {
    st = migrate(clone(st)); opts = opts || {};
    var d = today(st, now), dayType = DAY_TYPES[opts.dayType] ? opts.dayType : (st.dayTypes[d] || 'dayshift'), energy = opts.energy || 'ok';
    var dt = DAY_TYPES[dayType], light = dt.light || energy === 'wrecked';
    var mode = MODES[opts.mode] ? opts.mode : suggestMode(dayType, energy);
    if (light && mode === '15') mode = '5';
    var M = MODES[mode];
    var cap = Math.max(3, Math.round(st.settings.reviewCap * dt.mult)), left = Math.max(0, cap - reviewsToday(st, d));
    var due = interleave(dueCards(st, now), dueNotes(st, now)), handoff = due.slice(0, Math.min(M.handoff, left));
    var allowNew = !light && newToday(st, d) < st.settings.newCap;
    var pool = light ? content.items.filter(function (x) { return st.items[x.id]; }) : content.items;
    var rounds = M.rounds ? pickRounds(st, { items: pool }).slice(0, M.rounds) : [];
    var intro = !handoff.length && allowNew ? nextNewCard(st, content) : null;
    return { day: d, dayType: dayType, energy: energy, mode: mode, light: light, cap: cap, left: left, dueTotal: due.length, deferred: Math.max(0, due.length - handoff.length),
      handoff: handoff, intro: intro, rounds: rounds, allowNew: allowNew, empty: !handoff.length && !intro && !rounds.length };
  }
  function startShift(st, content, now, opts) {
    if (st.shift) return st;
    var p = plan(st, content, opts, now); if (p.empty) return st;
    var s = migrate(clone(st)), d = p.day;
    s.dayTypes[d] = p.dayType;
    s.shift = { day: d, phase: 'handoff', handoff: p.handoff, intro: p.intro, h: 0, flipped: false, recalls: {}, rounds: p.rounds, r: 0, answers: {}, opened: {}, levelUps: [], drop: null, xp: 0,
      mode: p.mode, energy: p.energy, dayType: p.dayType, light: p.light, allowNew: p.allowNew, debrief: MODES[p.mode].debrief };
    if (p.intro) { s.cards[p.intro] = newCard(d); s.shift.levelUps.push({ id: p.intro, from: null, to: 0 }); }
    if (!p.handoff.length && !p.intro) s.shift.phase = 'rounds';
    return s;
  }
  function afterHandoff(sh) { return sh.rounds.length ? 'rounds' : 'charting'; }
  function newCard(d) { return { level: 0, recalls: 0, lapses: 0, days: [], due: addDays(d, 1), applied: false, added: d }; }

  // ---------- handoff: recall before reveal ----------
  function recall(st, gotIt, now) {
    var sh = st.shift; if (!sh || sh.phase !== 'handoff' || !sh.handoff.length || !sh.flipped) return st;
    var s = clone(st), id = s.shift.handoff[s.shift.h], d = today(s, now);
    if (s.wall && s.wall[id]) {
      var n = s.wall[id];
      if (gotIt) { n.recalls++; if (n.days.indexOf(d) < 0) n.days.push(d); n.due = addDays(d, LADDER[Math.min(n.recalls - 1, LADDER.length - 1)]); }
      else { n.lapses++; n.recalls = Math.max(0, n.recalls - 1); n.due = addDays(d, 1); }
      s.shift.recalls[id] = !!gotIt; s.shift.h++; s.shift.flipped = false;
      if (s.shift.h >= s.shift.handoff.length) s.shift.phase = afterHandoff(s.shift);
      return s;
    }
    var c = s.cards[id], from = c.level;
    if (gotIt) {
      c.recalls++; if (c.days.indexOf(d) < 0) c.days.push(d);
      var step = Math.min(c.recalls - 1, LADDER.length - 1); c.due = addDays(d, LADDER[step]);
      c.level = tier(c);
    } else { c.lapses++; c.recalls = Math.max(0, c.recalls - 1); c.due = addDays(d, 1); c.level = Math.max(0, tier(c)); }
    s.shift.recalls[id] = !!gotIt;
    if (c.level !== from) s.shift.levelUps.push({ id: id, from: from, to: c.level });
    s.shift.h++; s.shift.flipped = false;
    if (s.shift.h >= s.shift.handoff.length) s.shift.phase = afterHandoff(s.shift);
    return s;
  }
  function tier(c) { // rarity = mastery, never luck
    if (c.recalls >= 2 && c.days.length >= 2 && c.applied) return 3;
    if (c.recalls >= 2 && c.days.length >= 2) return 2;
    if (c.recalls >= 1) return 1;
    return 0;
  }
  function flip(st) { if (!st.shift || st.shift.phase !== 'handoff') return st; var s = clone(st); s.shift.flipped = true; return s; }
  function ackIntro(st) { if (!st.shift || st.shift.phase !== 'handoff' || st.shift.handoff.length) return st; var s = clone(st); s.shift.phase = afterHandoff(s.shift); return s; }

  // ---------- rounds ----------
  function useLens(st) { var sh = st.shift; if (!sh || sh.phase !== 'rounds') return st; var s = clone(st), id = sh.rounds[sh.r]; s.shift.answers[id] = s.shift.answers[id] || {}; s.shift.answers[id].lens = true; return s; }
  function answer(st, content, picks, now) {
    var sh = st.shift; if (!sh || sh.phase !== 'rounds') return st;
    var id = sh.rounds[sh.r], item = content.items.find(function (x) { return x.id === id; });
    if (!item || (sh.answers[id] && sh.answers[id].score) || !validPicks(item, picks)) return st;
    var s = clone(st), sc = score(item, picks), a = s.shift.answers[id] || {}, d = today(s, now), full = sc.points === sc.max;
    a.picks = picks; a.score = sc; s.shift.answers[id] = a;
    var rec = s.items[id] || { seen: 0, missed: 0, last: '' }; rec.seen++; rec.last = d; if (!full) rec.missed++; else rec.missed = 0; s.items[id] = rec;
    var earned = a.lens ? Math.floor(sc.points / 2) : sc.points; s.shift.xp += earned;
    var L = s.lens[item.type] || { clean: 0 }; if (full && !a.lens) L.clean++; s.lens[item.type] = L;
    if (full && !a.lens) (item.cards || []).forEach(function (cid) { var c = s.cards[cid]; if (c && !c.applied) { var f = c.level; c.applied = true; c.level = tier(c); if (c.level !== f) s.shift.levelUps.push({ id: cid, from: f, to: c.level }); } });
    return s;
  }
  function nextRound(st) {
    var sh = st.shift; if (!sh || sh.phase !== 'rounds' || !(sh.answers[sh.rounds[sh.r]] || {}).score) return st;
    var s = clone(st); s.shift.r++;
    if (s.shift.r >= s.shift.rounds.length) s.shift.phase = s.shift.debrief === false ? 'charting' : 'debrief';
    return s;
  }
  function missed(st) { var sh = st.shift; return sh ? sh.rounds.filter(function (id) { var a = sh.answers[id]; return a && a.score && a.score.points < a.score.max; }) : []; }
  function openRationale(st, id) { var sh = st.shift; if (!sh || sh.phase !== 'debrief' || sh.opened[id] || missed(st).indexOf(id) < 0) return st; var s = clone(st); s.shift.opened[id] = true; s.shift.xp += 2; return s; }
  function toCharting(st, content, now) {
    if (!st.shift || st.shift.phase !== 'debrief') return st;
    var s = migrate(clone(st)), d = today(s, now), drop = s.shift.allowNew !== false && newToday(s, d) < s.settings.newCap ? nextNewCard(s, content) : null;
    if (drop) { s.cards[drop] = newCard(d); s.shift.drop = drop; }
    s.shift.phase = 'charting'; return s;
  }
  function endShift(st) {
    if (!st.shift || st.shift.phase !== 'charting') return st;
    var s = migrate(clone(st)), sh = s.shift, pts = 0, max = 0;
    sh.rounds.forEach(function (id) { var a = sh.answers[id]; if (a && a.score) { pts += a.score.points; max += a.score.max; } });
    s.log.push({ day: sh.day, mode: sh.mode || '15', energy: sh.energy || 'ok', dayType: sh.dayType || 'dayshift', tired: !!sh.light, recalls: Object.keys(sh.recalls).length, points: pts, max: max });
    if (s.log.length > 400) s.log = s.log.slice(-400);
    if (s.days.indexOf(sh.day) < 0) s.days.push(sh.day); s.xp += sh.xp; s.shift = null; return s;
  }
  function week(st, now) {
    var d = today(st, now), days = weekOf(d), dts = st.dayTypes || {};
    var nights = days.filter(function (k) { return dts[k] === 'postnight'; }).length;
    return { days: days.map(function (k) { return { day: k, done: st.days.indexOf(k) >= 0, today: k === d, excused: dts[k] === 'postnight' }; }),
      done: days.filter(function (k) { return st.days.indexOf(k) >= 0; }).length, target: Math.max(2, WEEK_TARGET - nights) };
  }
  function daysBetween(a, b) { var p = a.split('-').map(Number), q = b.split('-').map(Number); return Math.round((new Date(q[0], q[1] - 1, q[2]) - new Date(p[0], p[1] - 1, p[2])) / 864e5); }
  // ---------- exam countdown, missed-week return, rested vs tired ----------
  function outlook(st, content, now) {
    st = migrate(clone(st)); var d = today(st, now), last = st.days.length ? st.days.slice().sort().pop() : null;
    var gap = last ? daysBetween(last, d) : null, unseen = content.cards.filter(function (c) { return !st.cards[c.id]; }).length;
    var daysLeft = /^\d{4}-\d\d-\d\d$/.test(st.settings.examDate) ? daysBetween(d, st.settings.examDate) : null;
    var studyDays = daysLeft != null ? Math.max(0, Math.floor(daysLeft * 0.7)) : null;
    var needPerDay = studyDays ? Math.ceil(unseen / studyDays) : null;
    return { today: d, lastStudy: last, gap: gap, back: gap != null && gap >= 7, overdue: dueCards(st, now).length, unseen: unseen, daysLeft: daysLeft,
      needPerDay: needPerDay, feasible: needPerDay == null ? null : needPerDay <= st.settings.newCap, passed: daysLeft != null && daysLeft < 0 };
  }
  function restedVsTired(st) {
    var acc = function (arr) { var p = 0, m = 0; arr.forEach(function (e) { p += e.points; m += e.max; }); return m ? { pct: Math.round(100 * p / m), n: arr.length } : null; };
    var log = st.log || [];
    return { rested: acc(log.filter(function (e) { return !e.tired && e.max; })), tired: acc(log.filter(function (e) { return e.tired && e.max; })) };
  }
  function inSleepWindow(settings, date) {
    var m = date.getHours() * 60 + date.getMinutes(), t = function (x) { var p = String(x || '').split(':').map(Number); return p[0] * 60 + (p[1] || 0); };
    var a = t(settings.sleepStart), b = t(settings.sleepEnd);
    if (isNaN(a) || isNaN(b) || a === b) return false;
    return a < b ? m >= a && m < b : m >= a || m < b;
  }
  function lensFaded(st, type) { return ((st.lens[type] || {}).clean || 0) >= LENS_FADE; }

  // ---------- persistence ----------
  function isRecord(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); }
  function valid(s, availableCases) {
    try {
      if (!isRecord(s) || s.v !== 1 || !isRecord(s.cards) || !isRecord(s.items) || !Array.isArray(s.days) || typeof s.xp !== 'number' || !isFinite(s.xp)) return false;
      if (!Object.keys(s.cards).every(function (k) { var c = s.cards[k]; return isRecord(c) && typeof c.due === 'string' && /^\d{4}-\d\d-\d\d$/.test(c.due) && typeof c.level === 'number' && c.level >= 0 && c.level <= 3; })) return false;
      if (s.shift !== undefined && s.shift !== null) {
        if (!isRecord(s.shift) || ['handoff', 'rounds', 'debrief', 'charting'].indexOf(s.shift.phase) < 0) return false;
      }
      if (s.wall !== undefined && s.wall !== null) {
        if (!isRecord(s.wall) || !Object.keys(s.wall).every(function (k) { var n = s.wall[k]; return isRecord(n) && typeof n.front === 'string' && typeof n.due === 'string' && /^\d{4}-\d\d-\d\d$/.test(n.due); })) return false;
      }
      if (s.play !== undefined && s.play !== null) {
        if (!isRecord(s.play) || typeof s.play.caseId !== 'string' || !Number.isInteger(s.play.idx) || s.play.idx < 0 || !isRecord(s.play.answers)) return false;
        if (Array.isArray(availableCases) && availableCases.length) {
          var cs = availableCases.find(function (c) { return c && c.id === s.play.caseId; });
          if (!cs) return false;
          if (!s.play.done && s.play.idx >= (cs.items || []).length) return false;
          if (s.play.done && s.play.idx > (cs.items || []).length) return false;
        }
      }
      return true;
    } catch (e) { return false; }
  }
  // R44.0: unreadable saved data is copied aside before anything can overwrite it. Each record keeps its two newest
  // damaged copies. If the copy itself cannot be written, saving is held so the original stays where it is.
  var RECOVERY_SUFFIX = '-recovery', HY_KEY = 'nclex_shift_v054_ui', held = false;
  function keepRecovery(storage, key, raw) {
    var slot = key + RECOVERY_SUFFIX;
    try {
      var prev = storage.getItem(slot), old = null;
      if (prev) { try { old = JSON.parse(prev); } catch (e) { old = null; } }
      if (old && old.raw === raw) return true;
      if (prev) storage.setItem(slot + '-older', prev);
      storage.setItem(slot, JSON.stringify({ key: key, savedAt: new Date().toISOString(), raw: raw }));
      return true;
    } catch (e) { return false; }
  }
  function recoveryInfo(storage) {
    var out = [];
    [KEY, HY_KEY].forEach(function (k) {
      ['', '-older'].forEach(function (x) { try { var r = storage.getItem(k + RECOVERY_SUFFIX + x); if (r) out.push(JSON.parse(r)); } catch (e) {} });
    });
    return out;
  }
  function load(storage) {
    var raw, s = null; held = false;
    try { raw = storage.getItem(KEY); }
    catch (e) { return { state: initial(), note: 'This browser blocks saving. Progress lasts until you close the page.' }; }
    if (!raw) return { state: initial(), note: '' };
    try { s = JSON.parse(raw); if (valid(s)) return { state: migrate(s), note: '' }; } catch (e) {}
    if (keepRecovery(storage, KEY, raw)) return { state: initial(), note: 'Saved progress could not be read, so the app started fresh. A recovery copy was kept: see More, then Backup & Settings.' };
    held = true;
    return { state: initial(), note: 'Saved progress could not be read or copied. Saving is paused so nothing is overwritten. Free up browser storage, then reload.' };
  }
  function save(storage, s) { if (held) return false; try { storage.setItem(KEY, JSON.stringify(s)); return true; } catch (e) { return false; } }

  var api = { contentHash: contentHash, verdictOf: verdictOf, MAIN_NEEDS: MAIN_NEEDS, S_READY: S_READY, S_FLOOR: S_FLOOR, sCategories: sCategories, sTrend: sTrend, sVerdict: sVerdict, MASTER_PCT: MASTER_PCT, casePages: casePages, caseChapters: caseChapters, caseTrees: caseTrees, nodeStatus: nodeStatus, treeProgress: treeProgress, chooseTree: chooseTree, coverage: coverage, RANK_PREV: RANK_PREV, RANK_GATES: RANK_GATES, gateOf: gateOf, STYLES: STYLES, setStyle: setStyle, styleOf: styleOf, treeQueue: treeQueue, specialist: specialist, specialties: specialties, trialLensOK: trialLensOK, pathNext: pathNext, dailySet: dailySet, APPROACHES: APPROACHES, setPrefs: setPrefs, recommendTrees: recommendTrees, adviseTree: adviseTree, trialStatus: trialStatus, startTrial: startTrial, trialAdvance: trialAdvance, trialResult: trialResult, trialExit: trialExit, setOnboard: setOnboard, replayOnboard: replayOnboard, seeTip: seeTip, tipsOff: tipsOff, CLEAR_PCT: CLEAR_PCT, orientationStatus: orientationStatus, STEP_ORDER: STEP_ORDER, startFile: startFile, objectLine: objectLine, fileAnswer: fileAnswer, fileNext: fileNext, fileExit: fileExit, fileBoard: fileBoard, skillGrid: skillGrid, fileItem: fileItem, needsObjection: needsObjection, findCase: findCase, VERDICTS: VERDICTS, reviewState: reviewState, setReviewer: setReviewer, reviewTry: reviewTry, clearTry: clearTry, setVerdict: setVerdict, caseStatus: caseStatus, setUseApproved: setUseApproved, liveContent: liveContent, reviewExport: reviewExport, ERROR_TAGS: ERROR_TAGS, NOTE_MAX: NOTE_MAX, addNote: addNote, editNote: editNote, deleteNote: deleteNote, pinCard: pinCard, noteFor: noteFor, tagError: tagError, dueNotes: dueNotes, errorSummary: errorSummary, KEY: KEY, LADDER: LADDER, TIERS: TIERS, WEEK_TARGET: WEEK_TARGET, initial: initial, today: today, addDays: addDays, weekOf: weekOf, score: score, flat: flat, validPicks: validPicks, pickError: pickError,
    dueCards: dueCards, startShift: startShift, plan: plan, suggestMode: suggestMode, outlook: outlook, restedVsTired: restedVsTired, inSleepWindow: inSleepWindow, migrate: migrate, DAY_TYPES: DAY_TYPES, MODES: MODES, DEFAULT_SETTINGS: DEFAULT_SETTINGS, daysBetween: daysBetween, flip: flip, recall: recall, ackIntro: ackIntro, useLens: useLens, answer: answer, nextRound: nextRound, missed: missed, openRationale: openRationale,
    toCharting: toCharting, endShift: endShift, week: week, lensFaded: lensFaded, tier: tier, valid: valid, load: load, save: save, keepRecovery: keepRecovery, recoveryInfo: recoveryInfo };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SHIFT = api;
})(this);
