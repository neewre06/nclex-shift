/* Exam Sprints, Blind-Spot Confidence Queue, 2026 Blueprint Coverage & Pilot Open Logger (v0.53-clean).
   Plain script module; works on file:// and HTTP. */
(function (root) {
  function clone(x) { return JSON.parse(JSON.stringify(x)); }

  // Official 2026 NCLEX-RN Test Plan ranges (effective April 1, 2026 – March 31, 2029)
  var BLUEPRINT_2026 = [
    { code: 'CN-MOC',  name: 'Management of Care',                           min: 15, max: 21 },
    { code: 'CN-SIPC', name: 'Safety and Infection Prevention and Control',  min: 10, max: 16 },
    { code: 'CN-HPM',  name: 'Health Promotion and Maintenance',             min: 6,  max: 12 },
    { code: 'CN-PSY',  name: 'Psychosocial Integrity',                       min: 6,  max: 12 },
    { code: 'CN-BCC',  name: 'Basic Care and Comfort',                       min: 6,  max: 12 },
    { code: 'CN-PPT',  name: 'Pharmacological and Parenteral Therapies',     min: 13, max: 19 },
    { code: 'CN-RRP',  name: 'Reduction of Risk Potential',                  min: 9,  max: 15 },
    { code: 'CN-PA',   name: 'Physiological Adaptation',                     min: 11, max: 17 }
  ];

  // Eligible item types for standalone cue-first reveal (matrices/grids define the task in their options)
  var CUE_FIRST_TYPES = { single: 1, sata: 1, selectN: 1, dyad: 1, ordered: 1, calc: 1 };

  function supportsCueFirst(item) {
    return !!(item && CUE_FIRST_TYPES[item.type]);
  }

  function cnOf(item, caseObj, tagsMod) {
    if (tagsMod && typeof tagsMod.tagsOf === 'function') {
      var t = tagsMod.tagsOf(item, caseObj);
      if (t && t.cn) return t.cn;
    }
    var map = {
      'Management of Care': 'CN-MOC',
      'Safety and Infection Prevention and Control': 'CN-SIPC',
      'Safety and Infection Control': 'CN-SIPC',
      'Health Promotion and Maintenance': 'CN-HPM',
      'Psychosocial Integrity': 'CN-PSY',
      'Basic Care and Comfort': 'CN-BCC',
      'Pharmacological and Parenteral Therapies': 'CN-PPT',
      'Reduction of Risk Potential': 'CN-RRP',
      'Physiological Adaptation': 'CN-PA'
    };
    return (caseObj && map[caseObj.client_need]) || 'CN-PA';
  }

  // Exact live-item bank coverage against 2026 NCSBN ranges (explicitly bank coverage, never pass prediction)
  function blueprintSummary(liveCases, tagsMod) {
    var counts = {};
    BLUEPRINT_2026.forEach(function (b) { counts[b.code] = 0; });
    var total = 0;
    (liveCases || []).forEach(function (cs) {
      if (cs.track) return; // exclude orientation meta-tracks
      (cs.items || []).forEach(function (it) {
        var code = cnOf(it, cs, tagsMod);
        if (counts[code] != null) counts[code]++;
        total++;
      });
    });
    var rows = BLUEPRINT_2026.map(function (b) {
      var n = counts[b.code] || 0;
      var pct = total ? Math.round((n / total) * 1000) / 10 : 0;
      var status = pct < b.min ? 'under' : pct > b.max ? 'over' : 'ok';
      return { code: b.code, name: b.name, count: n, pct: pct, min: b.min, max: b.max, status: status };
    });
    return { total: total, rows: rows };
  }

  // Deterministic-ish shuffle with optional seed for testability
  function shuffle(arr, seed) {
    var a = arr.slice(), s = seed == null ? Date.now() : seed;
    function next() { s = (Math.imul(1664525, s) + 1013904223) >>> 0; return s / 4294967296; }
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(next() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  // Build an interleaved 5-, 10- or 15-item Exam-Condition Focus Sprint from live cases only.
  // Round-robins across Client Needs categories so every sprint is genuinely mixed.
  function buildSprint(liveCases, tagsMod, count, seed) {
    var target = count === 5 || count === 15 ? count : 10;
    var buckets = {};
    BLUEPRINT_2026.forEach(function (b) { buckets[b.code] = []; });
    (liveCases || []).forEach(function (cs) {
      if (cs.track) return;
      (cs.items || []).forEach(function (it) {
        var code = cnOf(it, cs, tagsMod);
        if (buckets[code]) buckets[code].push({ itemId: it.id, caseId: cs.id, cn: code });
      });
    });
    // Priority order puts under-represented high-weight categories first in round-robin
    var order = ['CN-MOC', 'CN-PPT', 'CN-SIPC', 'CN-PA', 'CN-RRP', 'CN-PSY', 'CN-HPM', 'CN-BCC'];
    order.forEach(function (code, idx) {
      buckets[code] = shuffle(buckets[code], seed == null ? null : seed + idx * 31);
    });
    // Five questions can't reach all eight categories: keep the two heaviest and draw the other three by chance,
    // so no category is always left out.
    if (target === 5) order = order.slice(0, 2).concat(shuffle(order.slice(2), seed == null ? null : seed + 977));
    var picked = [], round = 0;
    while (picked.length < target && round < 20) {
      var addedThisRound = 0;
      for (var i = 0; i < order.length && picked.length < target; i++) {
        var b = buckets[order[i]];
        if (b && b.length) {
          picked.push(b.shift());
          addedThisRound++;
        }
      }
      if (!addedThisRound) break;
      round++;
    }
    return {
      id: 'sp-' + (seed == null ? Date.now() : seed),
      count: picked.length,
      items: picked,
      idx: 0,
      answers: {}, // { itemId: { picks, score, conf, ambiguous } }
      done: false,
      startedAt: new Date().toISOString()
    };
  }

  // Blind-spot confidence tracking: surfaces Sure+Wrong, Unsure+Right, and Ambiguous items.
  function ensureBlindSpots(st) {
    var s = clone(st || {});
    s.blindSpots = s.blindSpots || {};
    return s;
  }

  function recordConfidence(st, itemId, caseId, ok, conf, ambiguous, today, lensUsed) {
    var s = ensureBlindSpots(st);
    var rec = s.blindSpots[itemId] || { itemId: itemId, caseId: caseId || null, sureWrong: 0, unsureRight: 0, ambiguous: 0, assistedRight: 0, lastDay: today, resolved: false };
    rec.lastDay = today;
    if (caseId) rec.caseId = caseId;
    if (ambiguous) rec.ambiguous++;
    if (lensUsed) rec.lensUsed = true;
    if (!ok && conf === 'Sure') {
      rec.sureWrong++;
      rec.resolved = false;
      rec.flag = 'sure-wrong';
    } else if (ok && lensUsed) {
      rec.assistedRight = (rec.assistedRight || 0) + 1;
      rec.resolved = false;
      rec.flag = rec.sureWrong > 0 ? 'sure-wrong' : 'assisted-right';
    } else if (ok && (conf === 'Guessing' || conf === 'Unsure')) {
      rec.unsureRight++;
      rec.resolved = false;
      rec.flag = rec.sureWrong > 0 ? 'sure-wrong' : 'unsure-right';
    } else if (ok && conf === 'Sure') {
      rec.resolved = true;
      rec.flag = 'resolved';
    }
    s.blindSpots[itemId] = rec;
    return s;
  }

  function blindSpotQueue(st, liveItemSet, maxItems) {
    var bs = (st && st.blindSpots) || {};
    var list = Object.keys(bs).map(function (k) { return bs[k]; }).filter(function (r) {
      if (r.resolved) return false;
      if (liveItemSet && !liveItemSet[r.itemId]) return false;
      return r.sureWrong > 0 || r.unsureRight > 0 || r.ambiguous > 0;
    });
    // Sort: Sure+Wrong first (most dangerous), then Ambiguous, then Unsure+Right
    list.sort(function (a, b) {
      if ((b.sureWrong || 0) !== (a.sureWrong || 0)) return (b.sureWrong || 0) - (a.sureWrong || 0);
      if ((b.ambiguous || 0) !== (a.ambiguous || 0)) return (b.ambiguous || 0) - (a.ambiguous || 0);
      return (b.unsureRight || 0) - (a.unsureRight || 0);
    });
    return maxItems ? list.slice(0, maxItems) : list;
  }

  // Voluntary vs. Builder/Reviewer open logger (ChatGPT blind-spot fix)
  function logOpen(st, kind, note, today, nowIso) {
    var s = clone(st || {});
    s.pilotLog = Array.isArray(s.pilotLog) ? s.pilotLog : [];
    var k = kind === 'review' ? 'review' : 'voluntary';
    s.pilotLog.push({
      day: today,
      at: nowIso || new Date().toISOString(),
      kind: k,
      note: String(note || '').trim().slice(0, 140)
    });
    if (s.pilotLog.length > 500) s.pilotLog = s.pilotLog.slice(-500);
    return s;
  }

  function logModeSwitch(st, fromMode, toMode, today) {
    var s = clone(st || {});
    s.modeSwitches = Array.isArray(s.modeSwitches) ? s.modeSwitches : [];
    s.modeSwitches.push({ day: today, from: fromMode, to: toMode, at: new Date().toISOString() });
    if (s.modeSwitches.length > 200) s.modeSwitches = s.modeSwitches.slice(-200);
    return s;
  }

  function pilotSummary(st) {
    var log = (st && Array.isArray(st.pilotLog)) ? st.pilotLog : [];
    var volDays = {}, revDays = {}, volCount = 0, revCount = 0;
    log.forEach(function (e) {
      if (e.kind === 'voluntary') { volCount++; volDays[e.day] = 1; }
      else { revCount++; revDays[e.day] = 1; }
    });
    return {
      voluntaryOpens: volCount,
      voluntaryDays: Object.keys(volDays).length,
      reviewOpens: revCount,
      reviewDays: Object.keys(revDays).length,
      modeSwitches: (st && Array.isArray(st.modeSwitches)) ? st.modeSwitches.length : 0
    };
  }

  var api = {
    BLUEPRINT_2026: BLUEPRINT_2026,
    supportsCueFirst: supportsCueFirst,
    blueprintSummary: blueprintSummary,
    buildSprint: buildSprint,
    recordConfidence: recordConfidence,
    blindSpotQueue: blindSpotQueue,
    logOpen: logOpen,
    logModeSwitch: logModeSwitch,
    pilotSummary: pilotSummary
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SPRINTS = api;
})(this);
