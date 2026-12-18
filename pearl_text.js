/* Written pearls (v0.48): a short prompt, a one-sentence answer and the answer words that count as correct.
   STAGED until E signs each one off. Only approved pearls (exact wording hash in APPROVED) can give
   demonstrated-recall evidence; everything else stays "self-check only".
   Sources are the source lines of the case each card belongs to; nothing here is copied from a commercial book. */
(function (root) {
  var TEXT = [
    { id: 'mc-baseline', prompt: 'A finding looks abnormal. What do you compare it with first?',
      answer: 'The client’s own baseline and documented targets: a change from baseline matters more than a value outside a textbook range.',
      accept: ['baseline', 'their (usual|normal)', 'previous (value|result|reading)s?', 'own (normal|range)'], src: 'Case moc-c1 sources' },
    { id: 'mc-rn-keeps', prompt: 'Name one kind of nursing work the RN does not delegate.',
      answer: 'Assessment, planning, evaluation and nursing judgment stay with the RN; tasks can be delegated, judgment cannot.',
      accept: ['assess', 'evaluat', 'judg', 'planning', 'care plan', 'initial teach', 'unstable'], src: 'NCSBN/ANA National Guidelines for Nursing Delegation; case moc-c2' },
    { id: 'mc-interpreter', prompt: 'A client with limited English is about to sign a consent. Who interprets?',
      answer: 'A professional medical interpreter, in person or remote; not family or friends.',
      accept: ['professional', 'medical interpreter', 'certified', 'qualified interpreter', 'language line', 'interpreter service'], reject: ['family', 'friend', 'son', 'daughter', 'husband', 'wife', 'relative', 'child'],
      src: 'Case moc-c3 sources' },
    { id: 'mc-capacity-first', prompt: 'A client who has decision-making capacity disagrees with her health care proxy. Whose decision guides care?',
      answer: 'The client’s own decision; a proxy decides only when the client cannot.',
      accept: ['client', 'patient', '\\bher\\b', 'hers', 'herself', 'the woman'], reject: ['proxy', 'family', 'doctor', 'provider'], src: 'Case moc-c5 sources' },
    { id: 'sc-airborne', prompt: 'Airborne precautions: what do staff wear on their face?',
      answer: 'A fit-tested N95 (or higher) respirator.',
      accept: ['n ?95', 'respirator', 'papr'], reject: ['surgical mask'], src: 'CDC Isolation Precautions guideline; case sipc-c1' },
    { id: 'sc-cdiff', prompt: 'Leaving the room of a client with C. difficile: soap and water, or alcohol hand rub?',
      answer: 'Soap and water, because alcohol rub does not kill C. difficile spores.',
      accept: ['soap'], reject: ['alcohol', 'sanitiz', 'hand rub'], src: 'CDC C. diff guidance; case sipc-c3' },
    { id: 'sc-race', prompt: 'Fire response RACE: what does the first R stand for?',
      answer: 'Rescue clients in immediate danger.',
      accept: ['rescue', 'remove'], src: 'Case sipc-c4 sources' },
    { id: 'pc-digoxin-k', prompt: 'Which potassium imbalance raises the risk of digoxin toxicity?',
      answer: 'Hypokalemia (low potassium) increases the risk of digoxin toxicity.',
      accept: ['hypokal', 'low potassium', 'low k', 'potassium (is )?low', 'decreased potassium', 'k ?<'], reject: ['hyperkal', 'high potassium'], src: 'Digoxin prescribing information (DailyMed); case ph-c1' },
    { id: 'pc-naloxone', prompt: 'After naloxone reverses an opioid, why keep watching the client?',
      answer: 'Naloxone can wear off before the opioid does, so sedation and slow breathing can return.',
      accept: ['wear', 'short', 'come back', 'return', 're-?sedat', 'resedat', 'outlast', 'longer than', 'half.?life', 'last longer'], src: 'Naloxone prescribing information (DailyMed); case ph-c4' },
    { id: 'rc-pseudo', prompt: 'A very high potassium, no symptoms, and the lab says the sample was hemolyzed. What do you do first?',
      answer: 'Suspect a false high result and have the specimen redrawn before acting on it.',
      accept: ['redraw', 're-?draw', 'repeat', 'recheck', 're-?collect', 'new sample', 'another sample', 'draw again'], src: 'Case rr-c1 sources' }
  ];
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); }
  function key(t) { return hash([t.prompt, t.answer, (t.accept || []).join('|'), (t.reject || []).join('|')].join('\n')); }
  // Filled by pearl_approve.js when E signs a pearl off: { id: hash }
  var APPROVED = {};
  function get(id) { for (var i = 0; i < TEXT.length; i++) if (TEXT[i].id === id) return TEXT[i]; return null; }
  function status(id) { var t = get(id); if (!t) return 'none'; var a = APPROVED[id]; return !a ? 'staged' : a === key(t) ? 'approved' : 'stale'; }
  function approved(id) { return status(id) === 'approved' ? get(id) : null; }
  // Deterministic check of a typed answer. 'right' | 'wrong' | 'unverified' (wording not recognised: no credit, no error).
  function grade(id, typed) {
    var t = get(id), s = String(typed || '').toLowerCase().trim();
    if (!t) return 'unverified';
    if (!s || /^(i )?(don'?t|do not) know|^idk$|^no idea|^not sure$/.test(s)) return 'wrong';
    // "not family", "instead of alcohol rub": a negated wrong option is not a wrong answer.
    var neg = s.replace(/\b(not|no|never|avoid|instead of|rather than|isn'?t|without)\s+(an?\s+|the\s+|with\s+)?[\w-]+(\s+[\w-]+)?/g, ' ');
    var acc = (t.accept || []).some(function (r) { return new RegExp(r, 'i').test(s); });
    var rej = (t.reject || []).some(function (r) { return new RegExp(r, 'i').test(neg); });
    if (acc && !rej) return 'right';
    if (rej && !acc) return 'wrong';
    return 'unverified';
  }
  var api = { TEXT: TEXT, APPROVED: APPROVED, key: key, get: get, status: status, approved: approved, grade: grade };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PEARL_TEXT = api;
})(this);
