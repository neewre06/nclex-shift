/* Proof A: The Electrolyte Connection (v0.50, DRAFT, reviewer-only until E signs it off).
   One investigation round, a committed decision, an action choice, a relationship chain to rebuild, and an unseen
   transfer case at least 48 hours later. First attempts are recorded; recovery is recorded separately.
   Sources: digoxin tablets prescribing information (DailyMed, section 5.3: hypokalemia may predispose to digoxin
   toxicity; anorexia, nausea and vomiting are signs); furosemide tablets prescribing information (DailyMed,
   Precautions: hypokalemia may develop, especially with brisk diuresis or inadequate oral intake; check electrolytes
   more closely with heavy vomiting). Lab reference ranges are stated in the case, not taught as universal values. */
(function (root) {
  var DAY = 86400000;
  var PROOF = {
    id: 'ec-1', title: 'The Electrolyte Connection', status: 'draft',
    client: 'Mrs. Nair, 76, heart failure, day 3 on the unit.',
    brief: { who: 'maya', text: 'Mrs. Nair’s morning labs are back and her potassium is lower than yesterday. Can you look before I give her 0900 medications?' },
    evidence: [
      { id: 'mar', label: 'Medications (MAR)', text: 'Furosemide 40 mg IV twice daily since day 1. Digoxin 0.125 mg by mouth daily, next dose due 0900.', cue: true },
      { id: 'labs', label: 'Morning labs', text: 'Potassium 3.1 mmol/L today, 3.6 yesterday (lab reference range 3.5–5.0).', cue: true },
      { id: 'io', label: 'Intake and output, last 24 h', text: 'Urine output 3.2 L, oral intake 1.4 L. Eating about half of each meal.', cue: true },
      { id: 'note', label: 'Night nurse’s note', text: 'Says she feels nauseated and has no appetite this morning.', cue: true },
      { id: 'vs', label: 'Vital signs, 0700', text: 'BP 112/70, HR 64 and regular, RR 18, SpO2 95% on room air, T 36.8 °C.', cue: false },
      { id: 'diet', label: 'Diet order', text: 'Low-sodium diet.', cue: false }
    ],
    q1: { stem: 'What needs your attention before the 0900 medications?',
      options: ['Her potassium is falling while digoxin is due, and her nausea could be an early sign of digoxin toxicity', 'Her blood pressure is low, so all of her medications should be held', 'Nothing new: give the 0900 medications as scheduled', 'Her diet: she needs a regular diet instead of low-sodium'],
      key: 0,
      concept: 'Low potassium makes the heart more sensitive to digoxin, so a falling potassium in a client on digoxin is a medication-safety problem, not just a lab value.',
      why: 'Her potassium has dropped below the lab range on a day of brisk diuresis and poor intake, digoxin is due, and nausea with loss of appetite are listed signs of digoxin toxicity.',
      wrong: ['', 'A BP of 112/70 with a regular HR of 64 is not a reason to hold every medication, and it isn’t the new finding.', 'Giving everything as scheduled ignores a falling potassium and new nausea in a client on digoxin.', 'Her diet order isn’t the safety issue this morning; her low intake is one reason her potassium is falling.'],
      src: 'Digoxin and furosemide prescribing information (DailyMed)' },
    q2: { stem: 'What do you do before 0900? Select all that apply.',
      options: ['Report the potassium, her nausea and that digoxin is due to the provider before giving the digoxin', 'Give the digoxin first, then report the potassium', 'Give her a potassium supplement from ward stock', 'Document what you found and who you told, and when'],
      key: [0, 3],
      why: 'The provider needs the potassium, the possible toxicity sign and the timing of the next digoxin dose to decide what happens next; documenting closes the loop. Giving the dose first removes the chance to act, and potassium needs a prescription.',
      wrong: ['', 'Once given, the dose can’t be taken back; the decision belongs before 0900.', 'Potassium replacement needs a prescription with a dose and route.', ''],
      src: 'Digoxin prescribing information (DailyMed, 5.3: assess electrolytes; correct hypokalemia)' },
    chain: { nodes: ['Furosemide', 'Low potassium', 'High potassium', 'Digoxin toxicity', 'Low blood pressure'], links: ['can cause', 'raises the risk of', 'prevents', 'has no effect on'],
      key: { n1: 'Furosemide', l1: 'can cause', n2: 'Low potassium', l2: 'raises the risk of', n3: 'Digoxin toxicity' },
      why: 'Furosemide makes the kidneys lose potassium, especially with brisk diuresis and poor intake. Low potassium in turn makes digoxin toxicity more likely. That is why potassium is watched closely in clients taking both.' },
    transfer: { client: 'Mr. Ortiz, 81, atrial fibrillation, takes digoxin at home. Admitted after three days of vomiting and diarrhea. He takes no diuretics.',
      labs: 'Potassium 3.0 mmol/L (lab reference range 3.5–5.0).',
      stem: 'What is the main medication-safety concern for Mr. Ortiz?',
      options: ['His digoxin: his losses have lowered his potassium, which raises the risk of digoxin toxicity', 'None about digoxin, because he takes no diuretic', 'High potassium from dehydration', 'His fluid balance only; his medications are not affected'],
      key: 0,
      why: 'Potassium can be lost through the gut as well as the kidneys. Whatever the cause, low potassium raises the risk of digoxin toxicity.',
      src: 'Digoxin prescribing information (DailyMed, 5.3)' },
    reward: 'pc-digoxin-k',
    units: [
      'Furosemide can cause hypokalemia, especially with brisk diuresis or poor intake (furosemide label)',
      'Hypokalemia may predispose to digoxin toxicity (digoxin label 5.3)',
      'Anorexia and nausea can be early signs of digoxin toxicity (digoxin label 5.3)',
      'A BP of 112/70 with HR 64 is not by itself a reason to hold all medications (case judgment)',
      'Report potassium, toxicity signs and the due dose to the provider before giving digoxin (case judgment; label 5.3 advises correcting hypokalemia)',
      'Potassium replacement needs a prescription (scope of practice)',
      'Document findings, who was told and when (documentation standard)',
      'Potassium can also be lost through vomiting and diarrhea (furosemide label notes closer checks with heavy vomiting; textbook cross-check)',
      'Low potassium from any cause raises digoxin toxicity risk (digoxin label 5.3)'
    ]
  };

  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function dayNum(d) { return Math.round(Date.parse(d + 'T00:00:00Z') / DAY); }
  function addDays(d, n) { return new Date((dayNum(d) + n) * DAY).toISOString().slice(0, 10); }
  function ensure(st) { var s = clone(st || {}); s.conn = s.conn || {}; s.conn[PROOF.id] = s.conn[PROOF.id] || { stage: 'brief', seen: [], ev: [] }; return s; }
  function rec(st) { return (st.conn && st.conn[PROOF.id]) || { stage: 'brief', seen: [], ev: [] }; }
  function log(r, e, today) { r.ev.push(Object.assign({ day: today, n: r.ev.length + 1 }, e)); }

  function inspect(st, evId) { var s = ensure(st), r = s.conn[PROOF.id]; if (r.seen.indexOf(evId) < 0) r.seen.push(evId); if (r.stage === 'brief') r.stage = 'investigate'; return s; }
  // Commit q1. The first committed answer is what counts; a later right answer is recorded as recovery.
  function answer1(st, choice, today) {
    var s = ensure(st), r = s.conn[PROOF.id], ok = choice === PROOF.q1.key;
    if (!r.q1) r.q1 = { first: choice, firstOk: ok, cuesSeen: PROOF.evidence.filter(function (e) { return e.cue && r.seen.indexOf(e.id) >= 0; }).length };
    else if (ok) r.q1.recovered = true;
    log(r, { step: 'q1', choice: choice, ok: ok, first: r.ev.filter(function (e) { return e.step === 'q1'; }).length === 0 }, today);
    r.stage = 'q1-fb'; r.q1.last = choice; return { st: s, ok: ok };
  }
  function scoreSet(chosen, key) { var c = chosen.slice().sort().join(), k = key.slice().sort().join(); return c === k; }
  function answer2(st, chosen, today) {
    var s = ensure(st), r = s.conn[PROOF.id], ok = scoreSet(chosen, PROOF.q2.key);
    if (!r.q2) r.q2 = { first: chosen, firstOk: ok }; else if (ok) r.q2.recovered = true;
    log(r, { step: 'q2', choice: chosen, ok: ok }, today); r.stage = 'q2-fb'; r.q2.last = chosen; return { st: s, ok: ok };
  }
  // Chain: returns which links are broken so the learner can rebuild only those.
  function checkChain(c) { var k = PROOF.chain.key, bad = []; ['n1', 'l1', 'n2', 'l2', 'n3'].forEach(function (f) { if (c[f] !== k[f]) bad.push(f); }); return bad; }
  function submitChain(st, c, today) {
    var s = ensure(st), r = s.conn[PROOF.id], bad = checkChain(c), ok = !bad.length;
    if (!r.chain) r.chain = { firstOk: ok, attempts: 0 }; r.chain.attempts++; if (ok && !r.chain.firstOk) r.chain.recovered = true;
    log(r, { step: 'chain', choice: c, ok: ok, bad: bad }, today);
    if (ok) { r.stage = 'done'; r.done = today; r.transferDue = addDays(today, 2); }
    return { st: s, ok: ok, bad: bad };
  }
  function transferReady(st, today, force) { var r = rec(st); return !!(r.done && !r.transfer && (force || today >= r.transferDue)); }
  function answerTransfer(st, choice, today) {
    var s = ensure(st), r = s.conn[PROOF.id]; if (r.transfer) return { st: s, ok: r.transfer.ok };
    var ok = choice === PROOF.transfer.key, delay = dayNum(today) - dayNum(r.done);
    r.transfer = { choice: choice, ok: ok, day: today, delayDays: delay, early: delay < 2 };
    log(r, { step: 'transfer', choice: choice, ok: ok, delayDays: delay }, today); return { st: s, ok: ok };
  }
  function summary(st) {
    var r = rec(st);
    return { stage: r.stage, q1: r.q1 ? (r.q1.firstOk ? 'right first time' : r.q1.recovered ? 'recovered' : 'missed') : null,
      q2: r.q2 ? (r.q2.firstOk ? 'right first time' : r.q2.recovered ? 'recovered' : 'missed') : null,
      chain: r.chain ? (r.chain.firstOk ? 'right first time' : 'rebuilt after ' + r.chain.attempts + ' tries') : null,
      cuesSeen: r.q1 ? r.q1.cuesSeen : 0, transfer: r.transfer || null, transferDue: r.transferDue || null };
  }
  var api = { PROOF: PROOF, ensure: ensure, rec: rec, inspect: inspect, answer1: answer1, answer2: answer2, checkChain: checkChain, submitChain: submitChain, transferReady: transferReady, answerTransfer: answerTransfer, summary: summary, addDays: addDays };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CONNECTION = api;
})(this);
