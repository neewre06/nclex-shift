/* Test-plan tags and source registry (v0.44), adopted from "NCLEX-RN App — Content Verification Kit" (9 Dec 2026).
   The app keeps its own data structure: cases already carry client_need, activity codes and a CJMM step per item.
   This module adds only what the kit requires and the app lacked:
     - kit codes per item: CN- (client need), IT- (item type), CJ1–CJ6 (NCJMM step), IP- (integrated processes)
     - a status in the kit's workflow, derived from the release manifest and the sign-off state
     - the 2026 test-plan coverage targets, so the app can report where it is thin
     - the kit's source registry (tiers and licenses), so learner text can be checked for Tier 4 citations
   IP codes are derived from the item's wording and are DRAFT tags for the reviewer, like everything else here. */
(function (root) {
  var CN = {
    'Management of Care': 'CN-MOC', 'Safety and Infection Prevention and Control': 'CN-SIPC', 'Health Promotion and Maintenance': 'CN-HPM',
    'Psychosocial Integrity': 'CN-PSY', 'Basic Care and Comfort': 'CN-BCC', 'Pharmacological and Parenteral Therapies': 'CN-PPT',
    'Reduction of Risk Potential': 'CN-RRP', 'Physiological Adaptation': 'CN-PA'
  };
  // 2026 NCLEX-RN Test Plan (effective 2026-04-01), share of the exam in %
  var TARGET = { 'CN-MOC': [15, 21], 'CN-SIPC': [10, 16], 'CN-HPM': [6, 12], 'CN-PSY': [6, 12], 'CN-BCC': [6, 12], 'CN-PPT': [13, 19], 'CN-RRP': [9, 15], 'CN-PA': [11, 17] };
  var CJ = { 'Recognize cues': 'CJ1', 'Analyze cues': 'CJ2', 'Prioritize hypotheses': 'CJ3', 'Generate solutions': 'CJ4', 'Take action': 'CJ5', 'Evaluate outcomes': 'CJ6' };
  // App item type -> kit item-type code
  var IT = { single: 'IT-MC', sata: 'IT-SATA', selectN: 'IT-SATA', group: 'IT-SATA', matrix: 'IT-MXC', matrixMulti: 'IT-MXR',
    cloze: 'IT-DDC', dyad: 'IT-DDC', drag: 'IT-DND', highlight: 'IT-HL', highlightTable: 'IT-HL', ordered: 'IT-ORD', calc: 'IT-CALC' };
  // Exam facts for mock-exam mode (NCSBN 2026 figures only)
  var EXAM = { minItems: 85, maxItems: 150, hours: 5, caseStudies: 3, caseItems: 18, pretest: 15, minContentItems: 52 };

  function textOf(it) { return [it.stem, it.why, it.before, it.middle, it.after].concat(it.options || [], it.rows || []).map(function (x) { return typeof x === 'string' ? x : (x && x.label) || ''; }).join(' '); }
  function ipCodes(it) {
    var t = textOf(it), ip = ['IP-CJ', 'IP-NP']; // every case item walks a clinical-judgment step of the nursing process
    if (/\bteach|education|instruct|discharge teaching|teach-back/i.test(t)) ip.push('IP-TL');
    if (/document|chart\b|handoff|hand-off|SBAR|report to|notify|call the (provider|prescriber)|communicat/i.test(t)) ip.push('IP-CD');
    if (/therapeutic|reassur|empath|comfort|support (the|his|her)|listen|respect|trust/i.test(t)) ip.push('IP-CAR');
    if (/cultur|spiritual|religio|interpreter|preference|advance directive|consent|faith|values/i.test(t)) ip.push('IP-CS');
    return ip;
  }
  // Kit status workflow, from what the app knows: withdrawn = flagged; signed correction = live (pilot, draft label);
  // otherwise draft until a nurse reviewer signs (reviewer approvals in Reviewer mode stay in_review until educator sign-off).
  function status(it, ctx) {
    var R = ctx && ctx.release, E = ctx && ctx.engine, st = ctx && ctx.state;
    if (R && R.W && R.W.items[it.id]) return 'flagged';
    if (R && R.draft && R.draft('item', it.id)) return 'live';
    if (E && st && E.verdictOf) { try { var v = E.verdictOf(st, it.id); if (v && v.verdict === 'approve') return 'in_review'; } catch (e) {} }
    return 'draft';
  }
  function tagCase(cs, ctx) {
    var cn = CN[cs.client_need] || null;
    return cs.items.map(function (it, i) {
      return { item_id: it.id, case_id: cs.id, position: i + 1, client_need: cn, item_type: IT[it.type] || null, trend: !!it.trend,
        cj_step: CJ[it.cjmm] || null, integrated_processes: ipCodes(it), status: status(it, ctx) };
    });
  }
  function tagAll(cases, ctx) { return [].concat.apply([], (cases || []).map(function (c) { return tagCase(c, ctx); })); }
  // Coverage of learner items against the test-plan ranges
  function coverage(tags) {
    var n = tags.length, count = {}; Object.keys(TARGET).forEach(function (k) { count[k] = 0; });
    tags.forEach(function (t) { if (t.client_need) count[t.client_need]++; });
    return Object.keys(TARGET).map(function (k) {
      var pct = n ? Math.round(1000 * count[k] / n) / 10 : 0, lo = TARGET[k][0], hi = TARGET[k][1];
      return { code: k, items: count[k], pct: pct, target: lo + '–' + hi, gap: pct < lo ? 'under' : pct > hi ? 'over' : 'ok' };
    });
  }

  // Source registry (kit, licenses checked 2026-12-09). Tier 4 = human cross-check only, never cited in the app.
  var SOURCES = [
    { id: 'ncsbn-tp-2026', tier: 1, name: 'NCSBN 2026 NCLEX-RN Test Plan', license: 'Copyright NCSBN', app: 'Tags, coverage targets, cite by name' },
    { id: 'ncsbn-ncjmm', tier: 1, name: 'NCSBN Clinical Judgment Measurement Model', license: 'Copyright NCSBN', app: 'Tag items to CJ1–CJ6; explain in own words' },
    { id: 'ncsbn-ngnd-2019', tier: 1, name: '2019 ANA–NCSBN National Guidelines for Nursing Delegation', license: 'Copyright NCSBN/ANA', app: 'Cite by name; check delegation' },
    { id: 'openrn', tier: 2, name: 'Open RN textbooks (Chippewa Valley Technical College)', license: 'CC BY 4.0', app: 'Copy and adapt with attribution' },
    { id: 'nextgenrn', tier: 2, name: 'Next Gen RN case studies', license: 'CC BY 4.0', app: 'Adapt with attribution after full review' },
    { id: 'openstax-nursing', tier: 2, name: 'OpenStax Nursing series', license: 'CC BY-NC-SA 4.0', app: 'Fact-check only in a paid app' },
    { id: 'guideline', tier: 2, name: 'Current U.S. clinical guidelines (ADA, AHA/AAP, ABA, ASPMN, AAAAI/ACAAI)', license: 'Each publisher', app: 'Cite by name; never copy text' },
    { id: 'dailymed', tier: 3, name: 'DailyMed FDA drug labels', license: 'FDA labeling', app: 'Doses, warnings, interactions; link to the label' },
    { id: 'rxnorm', tier: 3, name: 'RxNorm (NLM)', license: 'Terms of service', app: 'Standard drug names' },
    { id: 'ismp', tier: 3, name: 'ISMP High-Alert and Do Not Crush lists', license: 'Copyright ISMP', app: 'Fact-check; teach concepts' },
    { id: 'commercial-banks', tier: 4, name: 'Commercial question banks', license: 'Copyright', app: 'Style reference only' },
    { id: 'clinicalkey-ai', tier: 5, name: 'ClinicalKey AI / ClinicalKey Nursing AI', license: 'Institutional', app: 'Leads only; never a source' }
  ];
  var TIER4 = /(?:commercial_review_restricted)/i;

  var api = { CN: CN, TARGET: TARGET, CJ: CJ, IT: IT, EXAM: EXAM, SOURCES: SOURCES, TIER4: TIER4, ipCodes: ipCodes, status: status, tagCase: tagCase, tagAll: tagAll, coverage: coverage };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TAGS = api;
})(this);
