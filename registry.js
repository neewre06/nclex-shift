/* Minimal curriculum registry and crosswalk (v0.49, step 2 of the agreed plan).
   Maps EXISTING content only: no new clinical text. Branch, concept-hub and topic tags are a proposed mapping
   by the builder, for E to correct; they are metadata, not clinical claims.
   Item tags (client need, clinical-judgment step, item type, status) come from tags.js. */
(function (root) {
  var TAGS = root.TAGS || (typeof require !== 'undefined' ? require('./tags.js') : null);
  var BRANCHES = ['Fundamentals', 'Safety & Infection Prevention', 'Leadership & Management', 'Pharmacology',
    'Cardiovascular', 'Respiratory', 'Renal & Urological', 'Endocrine', 'Neurological', 'Gastrointestinal & Hepatic',
    'Hematology & Oncology', 'Musculoskeletal', 'Integumentary & Burns', 'Emergency & Critical Care', 'Perioperative',
    'Maternal & Newborn', 'Pediatric', 'Geriatric', 'Psychiatric', 'Community & Population Health'];
  var HUBS = ['Oxygenation', 'Perfusion', 'Fluid balance', 'Electrolytes', 'Acid–base', 'Glucose regulation', 'Infection & immunity',
    'Growth & development', 'Mobility', 'Coagulation', 'Tissue integrity', 'Cognition', 'Pain & comfort', 'Safety & judgment',
    'Elimination', 'Nutrition', 'Reproduction', 'Thermoregulation', 'Communication', 'Stress & coping', 'Health promotion',
    'Medication safety', 'Ethics & law', 'Care coordination'];
  // Topics the curriculum must cover (from the agreed master-plan checklist)
  var TOPICS = ['immunizations', 'developmental milestones', 'Erikson', 'Piaget', 'age-specific safety', 'crutches', 'canes', 'walkers',
    'restraints', 'seclusion', 'infection precautions', 'delegation', 'prioritization', 'laboratory values', 'ECGs', 'ABGs',
    'fluids & electrolytes', 'dosage calculations', 'IV therapy', 'blood transfusion', 'nutrition', 'procedures', 'patient education',
    'legal & ethical', 'informed consent', 'advance directives', 'confidentiality', 'handoff', 'incident reporting', 'rehabilitation',
    'palliative care', 'therapeutic communication', 'fall prevention', 'emergency preparedness', 'oxygen therapy', 'wound care',
    'pressure injury', 'perioperative care', 'pain management', 'substance use', 'suicide safety', 'abuse & neglect', 'sepsis', 'shock'];
  // b = branches (first is primary), h = concept hubs, t = topics
  var MAP = {
    'moc-c1': { b: ['Leadership & Management'], h: ['Safety & judgment', 'Care coordination'], t: ['prioritization', 'sepsis'] },
    'moc-c2': { b: ['Leadership & Management'], h: ['Care coordination'], t: ['delegation'] },
    'moc-c3': { b: ['Leadership & Management'], h: ['Ethics & law', 'Communication'], t: ['informed consent', 'legal & ethical'] },
    'moc-c4': { b: ['Leadership & Management'], h: ['Ethics & law'], t: ['confidentiality', 'legal & ethical'] },
    'moc-c5': { b: ['Leadership & Management'], h: ['Ethics & law'], t: ['advance directives', 'legal & ethical'] },
    'moc-c6': { b: ['Leadership & Management', 'Cardiovascular'], h: ['Communication', 'Care coordination'], t: ['handoff'] },
    'moc-c7': { b: ['Leadership & Management', 'Pharmacology'], h: ['Medication safety', 'Pain & comfort'], t: ['legal & ethical', 'pain management'] },
    'moc-c8': { b: ['Leadership & Management', 'Musculoskeletal', 'Geriatric'], h: ['Mobility', 'Care coordination', 'Health promotion'], t: ['patient education', 'walkers', 'rehabilitation'] },
    'moc-c9': { b: ['Leadership & Management', 'Pharmacology'], h: ['Medication safety', 'Ethics & law'], t: ['incident reporting'] },
    'moc-c10': { b: ['Leadership & Management', 'Respiratory'], h: ['Care coordination', 'Oxygenation'], t: ['delegation'] },
    'sipc-c1': { b: ['Safety & Infection Prevention', 'Respiratory'], h: ['Infection & immunity'], t: ['infection precautions'] },
    'sipc-c2': { b: ['Safety & Infection Prevention', 'Geriatric'], h: ['Safety & judgment', 'Cognition'], t: ['restraints', 'fall prevention'] },
    'sipc-c3': { b: ['Safety & Infection Prevention', 'Gastrointestinal & Hepatic'], h: ['Infection & immunity'], t: ['infection precautions'] },
    'sipc-c4': { b: ['Safety & Infection Prevention', 'Emergency & Critical Care'], h: ['Safety & judgment'], t: ['emergency preparedness'] },
    'sipc-c5': { b: ['Safety & Infection Prevention', 'Pharmacology'], h: ['Medication safety', 'Coagulation'], t: ['incident reporting', 'IV therapy'] },
    'sipc-c6': { b: ['Safety & Infection Prevention'], h: ['Infection & immunity', 'Safety & judgment'], t: ['infection precautions', 'incident reporting'] },
    'ph-c1': { b: ['Pharmacology', 'Cardiovascular'], h: ['Perfusion', 'Electrolytes', 'Medication safety'], t: ['laboratory values'] },
    'ph-c2': { b: ['Pharmacology', 'Endocrine'], h: ['Glucose regulation', 'Medication safety'], t: [] },
    'ph-c3': { b: ['Pharmacology', 'Renal & Urological'], h: ['Electrolytes', 'Fluid balance', 'Medication safety'], t: ['IV therapy', 'fluids & electrolytes'] },
    'ph-c4': { b: ['Pharmacology', 'Neurological'], h: ['Pain & comfort', 'Oxygenation', 'Medication safety'], t: ['pain management'] },
    'ph-c5': { b: ['Pharmacology', 'Hematology & Oncology'], h: ['Perfusion', 'Medication safety'], t: ['blood transfusion', 'IV therapy'] },
    'ph-c6': { b: ['Pharmacology', 'Hematology & Oncology', 'Respiratory'], h: ['Coagulation', 'Medication safety'], t: ['dosage calculations', 'IV therapy', 'laboratory values'] },
    'ph-c7': { b: ['Pharmacology', 'Gastrointestinal & Hepatic'], h: ['Nutrition', 'Infection & immunity', 'Glucose regulation'], t: ['nutrition', 'IV therapy', 'dosage calculations'] },
    'rr-c1': { b: ['Hematology & Oncology', 'Renal & Urological'], h: ['Electrolytes', 'Coagulation'], t: ['laboratory values'] },
    'rr-c2': { b: ['Renal & Urological'], h: ['Electrolytes'], t: ['laboratory values', 'ECGs'] },
    'rr-c3': { b: ['Cardiovascular', 'Perioperative'], h: ['Perfusion'], t: ['procedures'] },
    'rr-c4': { b: ['Respiratory'], h: ['Oxygenation'], t: ['procedures'] },
    'rr-c5': { b: ['Perioperative'], h: ['Tissue integrity'], t: ['perioperative care', 'wound care'] },
    'pa-c1': { b: ['Emergency & Critical Care'], h: ['Infection & immunity', 'Oxygenation', 'Perfusion'], t: [] },
    'pa-c2': { b: ['Respiratory', 'Emergency & Critical Care'], h: ['Oxygenation', 'Coagulation'], t: ['oxygen therapy'] },
    'pa-c3': { b: ['Gastrointestinal & Hepatic', 'Emergency & Critical Care'], h: ['Perfusion', 'Fluid balance'], t: ['shock'] },
    'pa-c4': { b: ['Cardiovascular', 'Emergency & Critical Care'], h: ['Perfusion'], t: ['ECGs'] },
    'pa-c5': { b: ['Neurological'], h: ['Safety & judgment', 'Perfusion'], t: [] },
    'pb-c1': { b: ['Endocrine'], h: ['Glucose regulation', 'Acid–base', 'Fluid balance'], t: ['ABGs', 'fluids & electrolytes'] },
    'pb-c2': { b: ['Pediatric'], h: ['Fluid balance', 'Growth & development'], t: ['fluids & electrolytes'] },
    'pb-c3': { b: ['Maternal & Newborn'], h: ['Perfusion', 'Coagulation'], t: [] },
    'pb-c4': { b: ['Integumentary & Burns', 'Emergency & Critical Care'], h: ['Tissue integrity', 'Fluid balance', 'Oxygenation'], t: [] },
    'pb-c5': { b: ['Neurological'], h: ['Cognition', 'Perfusion'], t: [] },
    'hp-c1': { b: ['Maternal & Newborn'], h: ['Reproduction', 'Glucose regulation', 'Health promotion'], t: ['patient education'] },
    'hp-c2': { b: ['Maternal & Newborn'], h: ['Oxygenation', 'Growth & development'], t: [] },
    'hp-c3': { b: ['Pediatric', 'Community & Population Health'], h: ['Infection & immunity', 'Health promotion'], t: ['immunizations'] },
    'hp-c4': { b: ['Geriatric'], h: ['Mobility', 'Safety & judgment'], t: ['fall prevention', 'age-specific safety'] },
    'hp-c5': { b: ['Community & Population Health', 'Cardiovascular'], h: ['Perfusion', 'Health promotion'], t: ['patient education'] },
    'ps-c1': { b: ['Psychiatric'], h: ['Stress & coping', 'Safety & judgment'], t: ['suicide safety', 'therapeutic communication'] },
    'ps-c2': { b: ['Psychiatric'], h: ['Cognition', 'Safety & judgment'], t: ['substance use'] },
    'ps-c3': { b: ['Psychiatric'], h: ['Safety & judgment', 'Communication', 'Ethics & law'], t: ['abuse & neglect', 'legal & ethical'] },
    'ps-c4': { b: ['Psychiatric'], h: ['Cognition', 'Communication'], t: ['therapeutic communication'] },
    'ps-c5': { b: ['Psychiatric', 'Hematology & Oncology'], h: ['Stress & coping', 'Pain & comfort'], t: ['palliative care'] },
    'bc-c1': { b: ['Neurological', 'Fundamentals'], h: ['Nutrition', 'Oxygenation'], t: ['nutrition'] },
    'bc-c2': { b: ['Integumentary & Burns', 'Fundamentals'], h: ['Tissue integrity', 'Mobility'], t: ['pressure injury'] },
    'bc-c3': { b: ['Fundamentals', 'Gastrointestinal & Hepatic'], h: ['Nutrition'], t: ['nutrition', 'procedures'] },
    'bc-c4': { b: ['Musculoskeletal'], h: ['Mobility', 'Safety & judgment'], t: ['crutches', 'patient education'] },
    'bc-c5': { b: ['Renal & Urological', 'Perioperative'], h: ['Elimination'], t: ['perioperative care', 'procedures'] },
    'mx-c1': { b: ['Pediatric', 'Respiratory'], h: ['Oxygenation'], t: ['oxygen therapy'] },
    'mx-c2': { b: ['Pharmacology', 'Psychiatric'], h: ['Medication safety', 'Fluid balance', 'Electrolytes'], t: ['laboratory values'] },
    'mx-c3': { b: ['Pediatric', 'Hematology & Oncology'], h: ['Perfusion', 'Pain & comfort', 'Oxygenation'], t: ['pain management'] },
    'mx-c4': { b: ['Geriatric', 'Emergency & Critical Care'], h: ['Infection & immunity', 'Cognition'], t: ['sepsis'] },
    'mx-c5': { b: ['Cardiovascular', 'Endocrine'], h: ['Fluid balance', 'Health promotion'], t: ['patient education'] }
  };
  var REL = root.RELEASE || (typeof require !== 'undefined' ? require('./release.js') : null);
  // A source is citable to learners if something other than a Tier 4 (commercial) reference remains after filtering.
  function srcInfo(cs) {
    var refs = (cs.sources || []).map(function (s) { return s.ref || ''; });
    var ok = refs.filter(function (r) { var t = REL && REL.learnerText ? REL.learnerText(r) : r; return t && t.replace(/[\s.;,()-]/g, '').length > 3 && !TAGS.TIER4.test(t); });
    return { refs: refs, learnerCitable: ok.length > 0 };
  }
  // The 4-part rationale contract: concept, why the key is right, one line per wrong option or scoring unit, source.
  function contract(it, cs) {
    return { why: !!(it.why && it.why.length > 20), perOption: !!(it.optWhy || it.rationales), concept: !!it.concept, source: srcInfo(cs).learnerCitable };
  }
  // Topics that follow from the item itself, not the case map
  function autoTopics(it, cs, base) {
    var t = base.slice();
    function add(x) { if (t.indexOf(x) < 0) t.push(x); }
    if (it.type === 'calc') add('dosage calculations');
    if (cs.handoff && it.station === 'objection') add('handoff');
    if (it.station === 'delegate') add('delegation');
    return t;
  }
  function build(cases, ctx) {
    var recs = [];
    (cases || []).forEach(function (cs) {
      var m = MAP[cs.id] || { b: [], h: [], t: [] }, tags = TAGS.tagCase(cs, ctx);
      cs.items.forEach(function (it, i) {
        var tg = tags[i];
        recs.push({ item_id: it.id, case_id: cs.id, case_title: cs.title, draft_case: cs.stage === 'new-draft', client_need: tg.client_need, cj_step: tg.cj_step,
          item_type: tg.item_type, status: tg.status, branch: m.b[0] || null, branches: m.b, hubs: m.h, topics: autoTopics(it, cs, m.t), rationale: contract(it, cs), mapped: !!MAP[cs.id] });
      });
    });
    return recs;
  }
  function report(recs) {
    var live = recs.filter(function (r) { return !r.draft_case && r.status !== 'flagged'; });
    function count(list, f) { var o = {}; list.forEach(function (r) { [].concat(f(r)).forEach(function (k) { if (k) o[k] = (o[k] || 0) + 1; }); }); return o; }
    var byBranch = count(live, function (r) { return r.branches; }), byBranchDraft = count(recs.filter(function (r) { return r.draft_case; }), function (r) { return r.branches; });
    var byHub = count(live, function (r) { return r.hubs; }), byTopic = count(live, function (r) { return r.topics; });
    var byCJ = count(live, function (r) { return r.cj_step; });
    return {
      totals: { items: recs.length, live: live.length, draft: recs.filter(function (r) { return r.draft_case; }).length, flagged: recs.filter(function (r) { return r.status === 'flagged'; }).length, unmapped: recs.filter(function (r) { return !r.mapped; }).length },
      branches: BRANCHES.map(function (b) { return { branch: b, liveItems: byBranch[b] || 0, draftItems: byBranchDraft[b] || 0, gap: !(byBranch[b]) }; }),
      hubs: HUBS.map(function (h) { return { hub: h, liveItems: byHub[h] || 0 }; }),
      topics: TOPICS.map(function (t) { return { topic: t, liveItems: byTopic[t] || 0, covered: !!byTopic[t] }; }),
      cj: byCJ,
      clientNeeds: TAGS.coverage(live.map(function (r) { return { client_need: r.client_need }; })),
      rationale: { withWhy: live.filter(function (r) { return r.rationale.why; }).length, perOption: live.filter(function (r) { return r.rationale.perOption; }).length,
        concept: live.filter(function (r) { return r.rationale.concept; }).length, learnerCitableSource: live.filter(function (r) { return r.rationale.source; }).length, of: live.length }
    };
  }
  var api = { BRANCHES: BRANCHES, HUBS: HUBS, TOPICS: TOPICS, MAP: MAP, build: build, report: report, contract: contract };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.REGISTRY = api;
})(this);
