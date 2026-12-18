/* Release manifest (v0.24): what learners may see. DRAFT content stays draft; this file only withdraws.
   Withdrawn content disappears from every learner route (Rounds, Case Files, ranks, realms, dungeon, binder, export)
   but stays visible, marked, in the reviewer screen. Source: "NCLEX Shift v0.23 — Builder response to the review return",
   clinical correction queue A (9 Dec 2026). Restoring anything needs a revised, re-approved version. */
(function (root) {
  var VERSION = 'v0.54-R45.2.1';
  // v0.44: staged corrections. Only approved ones (exact wording hash matches) change anything.
  var CORR = root.CORRECTIONS || (typeof require !== 'undefined' ? (function () { try { return require('./corrections.js'); } catch (e) { return null; } })() : null);
  var W = {
    items: {
      // c2-q2, c4-q2, c4-q4 restored in v0.26: the case rules now show before answering on every route.
      // Grouped select-all and multi-tick grids restored in v0.26: partial credit now floors per group or column.
      'ph1-q5': 'Day 5 shown before the day 3 recheck',
      'ph1-q6': 'Day 3 recheck asked after day 5 was revealed',
      // v0.42: confirmed against current sources after the independent ChatGPT review of v0.41
      'pb1-q4': 'Dextrose keyed at 250–300 mg/dL; 2024 adult hyperglycemic-crises consensus adds dextrose once glucose is below 250 mg/dL',
      'pb1-q6': 'Teaches holding insulin below potassium 3.3; 2024 consensus delays insulin until potassium is above 3.5 mmol/L',
      'pb4-q5': 'Assumes the first 8 hours start when the infusion starts; they run from the time of the burn',
      'hp2-q3': 'Bases newborn first actions on the Apgar total; resuscitation follows breathing and heart rate',
      'ph3-q4': 'Rationale states a universal 20 mEq/hour maximum; labeled limits depend on serum potassium and monitoring',
      // v0.43: found by the automatic shortcut checks (2025 AHA guidance, verified)
      'ph4-q4': 'Opioid rescue keyed as oxygen + naloxone with no ventilation or call for help (2025 AHA Part 10)',
      'hp2-q4': 'Treats mouth-then-nose suctioning as routine first-hour care (2025 AHA/AAP: routine suctioning not recommended)',
      // v0.45: new draft case MOC-7 (moc-c7), hidden from learners until E signs it off
      'm7-q1': 'New draft case moc-c7, awaiting sign-off',
      'm7-q2': 'New draft case moc-c7, awaiting sign-off',
      'm7-q3': 'New draft case moc-c7, awaiting sign-off',
      'm7-q4': 'New draft case moc-c7, awaiting sign-off',
      'm7-q5': 'New draft case moc-c7, awaiting sign-off',
      'm7-q6': 'New draft case moc-c7, awaiting sign-off',
      'm6-q1': 'New draft case moc-c6, awaiting sign-off',
      'm6-q2': 'New draft case moc-c6, awaiting sign-off',
      'm6-q3': 'New draft case moc-c6, awaiting sign-off',
      'm6-q4': 'New draft case moc-c6, awaiting sign-off',
      'm6-q5': 'New draft case moc-c6, awaiting sign-off',
      'm6-q6': 'New draft case moc-c6, awaiting sign-off',
      'm10-q1': 'New draft case moc-c10, awaiting sign-off',
      'm10-q2': 'New draft case moc-c10, awaiting sign-off',
      'm10-q3': 'New draft case moc-c10, awaiting sign-off',
      'm10-q4': 'New draft case moc-c10, awaiting sign-off',
      'm10-q5': 'New draft case moc-c10, awaiting sign-off',
      'm10-q6': 'New draft case moc-c10, awaiting sign-off',
      'm9-q1': 'New draft case moc-c9, awaiting sign-off',
      'm9-q2': 'New draft case moc-c9, awaiting sign-off',
      'm9-q3': 'New draft case moc-c9, awaiting sign-off',
      'm9-q4': 'New draft case moc-c9, awaiting sign-off',
      'm9-q5': 'New draft case moc-c9, awaiting sign-off',
      'm9-q6': 'New draft case moc-c9, awaiting sign-off',
      'm8-q1': 'New draft case moc-c8, awaiting sign-off',
      'm8-q2': 'New draft case moc-c8, awaiting sign-off',
      'm8-q3': 'New draft case moc-c8, awaiting sign-off',
      'm8-q4': 'New draft case moc-c8, awaiting sign-off',
      'm8-q5': 'New draft case moc-c8, awaiting sign-off',
      'm8-q6': 'New draft case moc-c8, awaiting sign-off',
      'p7-q1': 'New draft case ph-c7, awaiting sign-off',
      'p7-q2': 'New draft case ph-c7, awaiting sign-off',
      'p7-q3': 'New draft case ph-c7, awaiting sign-off',
      'p7-q4': 'New draft case ph-c7, awaiting sign-off',
      'p7-q5': 'New draft case ph-c7, awaiting sign-off',
      'p7-q6': 'New draft case ph-c7, awaiting sign-off',
      's6-q1': 'New draft case sipc-c6, awaiting sign-off',
      's6-q2': 'New draft case sipc-c6, awaiting sign-off',
      's6-q3': 'New draft case sipc-c6, awaiting sign-off',
      's6-q4': 'New draft case sipc-c6, awaiting sign-off',
      's6-q5': 'New draft case sipc-c6, awaiting sign-off',
      's6-q6': 'New draft case sipc-c6, awaiting sign-off',
      // v0.45: new draft case PH-6 (ph-c6)
      'p6-q1': 'New draft case ph-c6, awaiting sign-off',
      'p6-q2': 'New draft case ph-c6, awaiting sign-off',
      'p6-q3': 'New draft case ph-c6, awaiting sign-off',
      'p6-q4': 'New draft case ph-c6, awaiting sign-off',
      'p6-q5': 'New draft case ph-c6, awaiting sign-off',
      'p6-q6': 'New draft case ph-c6, awaiting sign-off',
    },
    cards: {
      'hp-rh': 'Generalizes beyond its 28-week case; early-loss guidance changed in 2024',
      // v0.42
      'pb-dka-tx': 'Dextrose at 250–300 mg/dL; 2024 consensus says below 250 mg/dL, and insulin waits for potassium above 3.5',
      'pc-ivk': 'Universal “never more than 20 mEq per hour”; the label allows up to 10 mEq/hour routinely and more only in severe cases with continuous cardiac monitoring',
      'pc-opioid': 'Respiratory rate below 12 as the only withhold cue; sedation and ventilation need to be part of the rule',
      'hp-apgar': 'Links Apgar 4–7 to stimulation and oxygen; resuscitation decisions follow breathing and heart rate, not the Apgar total',
      'pa-anaph-act': 'Lists epinephrine near the end; IM epinephrine is first-line in anaphylaxis'
    },
    // v0.42: gear cards hidden from the forge, sets and the weekly boss (any set using one is hidden too)
    gear: {
      ivk: 'Refine question keys a universal 20 mEq/hour maximum',
      opioid: 'Refine question keys a fixed respiratory rate of 12 as the opioid rule',
      dka: 'Dextrose at 250–300 mg/dL and no potassium rule; 2024 consensus differs',
      anaph: 'Epinephrine sits under Watch; it is first-line and belongs first'
    },
    rooms: {
      mi: 'Rebuilt as v0.3 (ECG first, aspirin per protocol, oxygen only below SpO2 90%, opioid only for persistent pain, turn 2 follows your choices). Awaiting nurse-educator review',
      lhf: 'Rebuilt as v0.4 (SpO2 87% shown, so oxygen is indicated; no routine morphine; turn 2 follows whether the diuretic was given). Awaiting nurse-educator review',
      dig: 'Rebuilt as v0.4 (progressive bradycardia with low BP and a timed level shown; Fab only once ordered; potassium checks after Fab; no levels after Fab). Awaiting nurse-educator and pharmacist review'
    },
    meds: { 'med-morphine': 'Withdrawn with the MI chamber', 'med-nitro': 'Withdrawn with the MI chamber', 'med-aspirin': 'Withdrawn with the MI chamber until review', 'med-fab': 'Withdrawn with the digoxin chamber' }
  };
  // v0.44: an approved correction replaces the withdrawn version, so its id leaves the withdrawal list.
  var LIFTED = {};
  if (CORR) CORR.approvedKeys().forEach(function (k) {
    var kind = { item: 'items', card: 'cards', gear: 'gear', med: 'meds' }[k.split(':')[0]], id = CORR.idOf(k);
    if (kind && W[kind] && W[kind][id]) { LIFTED[k] = W[kind][id]; delete W[kind][id]; }
  });
  // Items whose reviewed content changed after v0.15, so an old approval can't simply be re-confirmed.
  var CHANGED = {
    'sc3-q2': 'v0.26: Strategy Lens now explains per-column scoring', 'ph3-q2': 'v0.26: Strategy Lens now explains per-column scoring',
    'pb1-q2': 'v0.26: Strategy Lens now explains per-column scoring', 'pb4-q2': 'v0.26: Strategy Lens now explains per-column scoring'
  };
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  // Learner copy of the cases: withdrawn items and cards removed, item card links pruned.
  function releaseCases(cases) {
    return (cases || []).map(function (cs) {
      var c = clone(cs);
      if (CORR) CORR.applyCases([c]);
      c.items = c.items.map(function (it, idx) { it.originalStation = idx + 1; return it; }).filter(function (it) { return !W.items[it.id]; });
      c.items.forEach(function (it) { if (it.cards) it.cards = it.cards.filter(function (id) { return !W.cards[id]; }); });
      c.cards = (c.cards || []).filter(function (cd) { return !W.cards[cd.id]; });
      return c;
    }).filter(function (c) { return c.items.length; });
  }
  // The dungeon module keeps its rooms in a closure array: remove withdrawn rooms and meds in place.
  function releaseDungeon(D) {
    if (!D) return D;
    if (CORR) CORR.applyMeds(D.MEDS);
    D.ALL = D.ROOMS.slice(); D.ALL_MEDS = Object.assign({}, D.MEDS); // reviewer preview keeps a copy of everything
    for (var i = D.ROOMS.length - 1; i >= 0; i--) if (W.rooms[D.ROOMS[i].id]) D.ROOMS.splice(i, 1);
    D.ROOMS.forEach(function (r) {
      if (r.twin && W.rooms[r.twin]) delete r.twin;
      r.rewards = (r.rewards || []).filter(function (m) { return !W.meds[m]; });
    });
    Object.keys(W.meds).forEach(function (m) { delete D.MEDS[m]; });
    return D;
  }
  function withdrawn(kind, id) { return (W[kind] && W[kind][id]) || null; }
  // v0.42: remove withdrawn gear cards (and any set that needs one) in place; reviewers keep a full copy
  function releaseGear(G) {
    if (!G || !W.gear) return G;
    if (CORR) CORR.applyGear(G.CARDS);
    G.ALL_CARDS = G.CARDS.slice(); G.ALL_SETS = G.SETS.slice();
    for (var i = G.CARDS.length - 1; i >= 0; i--) if (W.gear[G.CARDS[i].id]) G.CARDS.splice(i, 1);
    for (var j = G.SETS.length - 1; j >= 0; j--) if (G.SETS[j].cards.some(function (c) { return W.gear[c]; })) G.SETS.splice(j, 1);
    return G;
  }
  // v0.44: commissions (the 'who' reasons) take approved corrections too
  function releaseComm(M) { if (M && CORR) CORR.applyComm(M.POOL); return M; }
  // A signed correction carries the draft label until a nurse educator signs it (release levels, 9 Dec 2026)
  function draft(kind, id) { var k = kind + ':' + id; return !!(CORR && CORR.status(k) === 'approved'); }
  function clinicalDraft(kind, id) { return true; }
  // v0.54-R1: Commercial source metadata is physically stripped at build time prior to learner distribution.
  // Their page numbers stay in the data as reviewer locators; learner text drops them, keeping any other source named
  // alongside (a guideline, a label). Reviewer mode shows everything.
  var T4 = /(?:commercial_review_restricted)/i;
  function dropT4Segs(inner) { var keep = inner.split(/\s*;\s*/).filter(function (x) { return x && !T4.test(x); }); return keep.join('; '); }
  function learnerText(x) {
    if (typeof x !== 'string' || !T4.test(x)) return x;
    var s = x.replace(/\s*\(([^()]*)\)/g, function (m, inner) { if (!T4.test(inner)) return m; var k = dropT4Segs(inner); return k ? ' (' + k + ')' : ''; });
    if (T4.test(s)) s = s.split(/\s*[;·]\s*/).filter(function (seg) { return !T4.test(seg); }).join('; ');
    return s.replace(/\s+([.,;:])/g, '$1').replace(/\s{2,}/g, ' ').trim();
  }
  var api = { VERSION: VERSION, W: W, LIFTED: LIFTED, learnerText: learnerText, T4: T4, CORR: CORR, releaseComm: releaseComm, draft: draft, clinicalDraft: clinicalDraft, releaseGear: releaseGear, CHANGED: CHANGED, releaseCases: releaseCases, releaseDungeon: releaseDungeon, withdrawn: withdrawn };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    root.RELEASE = api;
    var rawCases = root.CASES || [];
    root.CASES = releaseCases(rawCases);
    if (root.CASES_ALL) delete root.CASES_ALL;
    releaseDungeon(root.DUNGEON);
  }
})(this);
