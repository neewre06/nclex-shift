/* Staged clinical corrections (v0.44). The wording below is copied exactly from the sign-off doc
   "NCLEX Shift v0.44 final correction checklist" (sections 1–7). Nothing here reaches learners until its key
   is listed in APPROVED with the hash of this exact wording; change a word and the approval stops matching,
   so the old (or withdrawn) version stays in place until it is signed again.
   Release level once approved: personal and pilot use, shown with the draft label. Educator sign-off is
   required before any public use. */
(function (root) {
  var L = function (decoder, tactic, frame) { return { decoder: decoder, tactic: tactic, frame: frame }; };
  var C = {
    // ---- 1. Adult DKA (2024 ADA/EASD/JBDS/AACE/DTS consensus) ----
    'item:pb1-q4': { section: '1', set: {
      rows: ['Continuous cardiac monitoring', 'Hourly glucose checks', 'When glucose falls below 250 mg/dL, add 5–10% dextrose to the IV fluid and adjust insulin per protocol; continue insulin until the DKA resolves, provided potassium stays safe for insulin', 'Stop the insulin infusion once glucose reaches 250', 'Bring her glucose down as fast as possible'],
      why: 'Dextrose lets insulin keep clearing ketones without causing hypoglycemia. Normal glucose alone doesn’t mean the DKA has resolved.' } },
    'item:pb1-q6': { section: '1', set: {
      rows: [{ label: 'Glucose 240 mg/dL; dextrose added to her fluids' }, { label: 'Potassium 3.2 mmol/L' }, { label: 'pH 7.31; breathing slower' }, { label: 'New headache and confusion' }],
      why: 'Glucose and acidosis are improving as planned. Potassium 3.2 mmol/L needs prompt action. Hold insulin per the DKA protocol, notify the provider, give the prescribed potassium and monitor. Insulin resumes only after a repeat level is above 3.5 mmol/L. New headache with confusion needs urgent assessment for neurological decline.' } },
    'card:pb-dka-tx': { section: '1', set: {
      front: 'Adult DKA treatment: what to watch?',
      back: 'Start prescribed isotonic IV fluids. Check potassium before insulin: below 3.5 mmol/L, replace it and delay insulin until a repeat level is above 3.5. When glucose falls below 250 mg/dL, add 5–10% dextrose and adjust insulin per protocol until the ketoacidosis resolves. Monitor glucose, electrolytes, kidney function, fluid balance and neuro status. Watch for hypoglycemia, low potassium, fluid overload and neurological decline.' } },
    'gear:dka': { section: '1', set: {
      check: 'K below 3.5 mmol/L? Replace it and delay insulin until a repeat K is above 3.5.',
      watch: 'Glucose below 250 mg/dL? Add dextrose; keep insulin going until the DKA resolves, if K is safe.',
      src: '2024 ADA/EASD/JBDS/AACE/DTS consensus',
      q: [
        { p: 'In adult DKA, dextrose is added once glucose falls below…', o: ['250 mg/dL', '70 mg/dL', '400 mg/dL', 'It’s never added'], a: 0 },
        { p: 'Adult DKA, initial potassium 3.1 mmol/L. Insulin starts when a repeat level is…', o: ['Above 3.5 mmol/L', 'Above 2.5', 'Above 3.0', 'At any level once replacement starts'], a: 0 },
        { p: 'Adult DKA on an IV insulin infusion: glucose is now 180 mg/dL, ketoacidosis persists and potassium is 4.2 mmol/L. The insulin infusion…', o: ['Continues, with dextrose added', 'Stops now', 'Switches to subcutaneous now', 'Doubles'], a: 0 }] } },

    // ---- 2. Adult burns (ABA 2023) ----
    'item:pb4-q5': { section: '2', set: {
      stem: 'An adult weighing 80 kg has partial- and full-thickness burns over 30% TBSA. The burn happened at 0800. No resuscitation fluid has been given. The provider orders the traditional Parkland formula, 4 mL × kg × %TBSA, with half due within 8 hours of the burn. The infusion starts at 1000. What is the starting hourly rate for the remaining 6 hours, before it is titrated?',
      key: [800],
      lens: L('Formula, then half, then the hours left.', 'Calculation is all or nothing, exact answer.', 'When did the 8 hours start?'),
      why: 'The 8 hours count from the burn, not from when fluids start. 4 × 80 × 30 = 9,600 mL; half is 4,800 mL over the 6 hours left, so 800 mL/h. That’s only the starting rate: urine output and perfusion guide every change after it.' } },
    'card:pb-burn-fluids': { section: '2', set: {
      front: 'Adult burn fluid resuscitation: how is it judged?',
      back: 'For adults with burns of 20% TBSA or more, the American Burn Association recommends starting at 2 mL/kg/%TBSA over 24 hours. The traditional Parkland formula uses 4 mL/kg/%TBSA. When an order uses Parkland, count the first 8 hours from the time of the burn and subtract fluid already given. Titrate to the prescribed urine output target (commonly 0.5 mL/kg/hour in adults) and other signs of perfusion.' } },

    // ---- 3. Newborn (2025 AHA/AAP; AAP/ACOG CO 644) ----
    'item:hp2-q3': { section: '3', set: {
      stem: 'Immediately after birth, a term newborn has weak, irregular breathing and a heart rate of 110/min. Initial steps haven’t been done yet. The baby isn’t gasping, and there’s no sign of airway obstruction. What first?',
      options: ['Warm and dry the baby, position the airway, gently stimulate, then reassess breathing and heart rate', 'Give free-flow oxygen and rescore in 5 minutes', 'Give the vitamin K injection', 'Weigh and measure the baby'],
      key: [0],
      lens: L('One first priority.', 'Single answer, 0/1.', 'What decides resuscitation: the score, or breathing and heart rate?'),
      why: 'Resuscitation follows breathing and heart rate, not the Apgar score. Suction only when airway obstruction is suspected. After initial steps, give assisted ventilation within 60 seconds of birth for apnea, gasping or a heart rate that stays below 100/min.' } },
    'item:hp2-q4': { section: '3', set: {
      rows: ['Dry the baby and rub the back', 'Suction the mouth and nose of every newborn right after birth', 'Put a cap on and keep the baby skin-to-skin or under the warmer', 'Wear gloves to handle the baby', 'Delay skin-to-skin until after the bath', 'Apply matching ID bands before the baby leaves the room'],
      key: [0, 1, 0, 0, 1, 0],
      why: 'Drying and stimulating, warmth, gloves and identification are correct. Suctioning isn’t routine: consider it only when the airway seems obstructed, including when ventilation isn’t working. For a stable newborn, skin-to-skin doesn’t wait for a bath.' } },
    'card:hp-apgar': { section: '3', set: {
      back: 'Heart rate, respiratory effort, muscle tone, reflex irritability and color, 0–2 each, at 1 and 5 minutes. If the 5-minute score is below 7, repeat it every 5 minutes up to 20 minutes. The Apgar records how the baby is doing; it never decides or delays resuscitation, which follows breathing and heart rate. Pink body with blue hands and feet scores 1 for color and can be normal in the first hours; central cyanosis or breathing difficulty needs assessment.' } },
    'card:hp-nb-care': { section: '3', set: {
      back: 'Gloves until the first bath. Don’t suction routinely. If the airway seems obstructed, suction the mouth before the nose. Dry and stimulate, keep warm (warm blankets, cap, skin-to-skin), identify with matching bands. Vitamin K (phytonadione) 0.5–1 mg IM into the vastus lateralis; eye prophylaxis within 1 hour of birth.' } },

    // ---- 4. IV potassium (KCl injection label) ----
    'item:ph3-q4': { section: '4', set: {
      stem: 'The premixed potassium chloride bag arrives. Its label reads: ‘If serum potassium is above 2.5 mEq/L, infuse no faster than 10 mEq/hour.’ Her potassium is 2.9 mEq/L. Play or trap?',
      rows: ['Check the bag’s label and concentration against the order', 'Run it on an infusion pump', 'Run it at 30 mEq per hour to correct her faster', 'Check the IV site often for phlebitis', 'Keep it running if the site turns red and painful'],
      key: [0, 0, 1, 0, 1],
      why: 'Checking the label against the order, using a pump and watching the site are standard. Her potassium is 2.9, so this product’s limit is 10 mEq/hour; a faster rate must be held and clarified, never given. Stop and assess for phlebitis or infiltration.' } },
    'card:pc-ivk': { section: '4', set: {
      back: 'Never IV push, IM or subcutaneous. Give only diluted or premixed, on an infusion pump. Check potassium, kidney function, urine output, concentration, IV access and the prescribed rate. Many labels set 10 mEq/hour as the usual limit when potassium is above 2.5 mEq/L. Faster replacement belongs only to a specific critical-care protocol with appropriate vascular access, continuous ECG monitoring and frequent levels. A rate above the label or policy: hold and clarify. Stop for phlebitis or infiltration.' } },
    'gear:ivk': { section: '4', set: {
      check: 'Never IV push. Diluted or premixed, on a pump; check K and kidney function.',
      watch: 'Match access, concentration and rate to the label, order and policy; hold and clarify any gap.',
      src: 'Potassium chloride injection label (DailyMed)',
      q: [
        { p: 'Potassium is never given by…', o: ['IV push', 'A diluted IV infusion on a pump', 'Mouth, as prescribed', 'An infusion device'], a: 0 },
        { p: 'Label: if K is above 2.5 mEq/L, max 10 mEq/hour. K is 2.9. The order says 30 mEq/hour. You…', o: ['Hold and clarify the order', 'Give it on a pump', 'Give 20 mEq/hour instead', 'Give it through a central line'], a: 0 },
        { p: 'Before hanging IV potassium, you check…', o: ['Kidney function and urine output', 'The client’s height', 'Blood glucose only', 'Nothing; it’s routine'], a: 0 }] } },

    // ---- 5. Opioids (2025 AHA Part 10; ASPMN 2019) ----
    'item:ph4-q4': { section: '5', set: {
      stem: 'He’s hard to rouse, his breathing is shallow at 10/min and he has a pulse. Build your response. In each group, select every card that fits.',
      groups: [
        { label: 'Right now', options: ['Pause the PCA', 'Stay with him and try to rouse him', 'Leave to call pharmacy about the dose'] },
        { label: 'Act now, without leaving', options: ['Call for help (rapid response)', 'Give bag-mask breaths while his breathing is inadequate', 'Give naloxone per protocol', 'Give an extra PCA dose for pain'] }],
      key: [[0, 1], [0, 1, 2]],
      lens: L('Two groups, each with a trap.', 'Grouped select-all is +/− scoring.', 'Stop the drug, stay, call for help, support breathing.'),
      why: 'Stop the opioid, stay with him and call for help. Support his breathing with bag-mask breaths while naloxone is given; don’t wait for naloxone to work, and oxygen alone doesn’t fix shallow breathing. Keep monitoring afterwards: naloxone can wear off before the opioid.' } },
    'card:pc-opioid': { section: '5', set: {
      front: 'Opioids: what do you monitor, and what do you do for respiratory depression?',
      back: 'Assess sedation, respiratory rate, depth, pattern and oxygenation before giving an opioid and at risk-based intervals after it (more often for PCA, infusions and high-risk clients); use capnography when indicated. Increasing sedation can be an early warning: withhold further doses and assess promptly. Follow the order’s and agency’s hold parameters. Breathing inadequate: stop the opioid, stay, call for help, support the airway with bag-mask breaths, give naloxone per protocol. No pulse: start CPR. Keep monitoring; naloxone can wear off first.' } },
    'gear:opioid': { section: '5', set: {
      check: 'Sedation and breathing before and after doses; hold and assess concerning changes per protocol.',
      watch: 'Breathing inadequate: stop the opioid, call for help, ventilate, give naloxone; keep monitoring.',
      src: '2025 AHA Guidelines Part 10; ASPMN 2019',
      q: [
        { p: 'Which finding can be an early warning of opioid respiratory depression?', o: ['Increasing sedation', 'Itching', 'Rising blood pressure', 'Pupil size alone'], a: 0 },
        { p: 'SpO₂ 98% on 4 L oxygen, but the client is hard to rouse with shallow breaths. This means…', o: ['Hypoventilation is still possible: act', 'Breathing is adequate', 'Give the next dose', 'Turn the oxygen down'], a: 0 },
        { p: 'After an opioid, a client with a pulse has inadequate breathing. Which is essential?', o: ['Call for help and ventilate while naloxone is given', 'Give oxygen and wait for naloxone', 'Recheck in 30 minutes', 'Sit the client up and document'], a: 0 }] } },

    // ---- 6. Anaphylaxis (RCUK 2021; AAAAI/ACAAI 2023) ----
    'card:pa-anaph-act': { section: '6', set: {
      back: 'Emergency. Stop the suspected infusion, call for help and give IM epinephrine into the outer thigh straight away, per protocol. Position by status: flat with legs raised if blood pressure is low; supported semi-sitting for breathing difficulty if circulation allows; left side in pregnancy. Never let the client stand or walk. Support airway, breathing and circulation; give oxygen and IV fluids as indicated, through new tubing. Repeat IM epinephrine per protocol (commonly after 5 minutes) if problems persist; escalate urgently if two doses fail. Antihistamines don’t treat airway or circulation problems, and steroids aren’t routine. Keep monitoring, and observe after recovery according to risk.' } },
    'gear:anaph': { section: '6', set: {
      check: 'Stop the trigger, call for help, IM epinephrine in the thigh now.',
      watch: 'Never stand or walk; repeat epinephrine per protocol if still compromised.',
      src: 'Resuscitation Council UK 2021; AAAAI/ACAAI 2023',
      q: [
        { p: 'Anaphylaxis during an IV antibiotic. Which first?', o: ['Stop the infusion and give IM epinephrine', 'Slow it and give an antihistamine', 'Finish the dose, then call', 'Give a sedative'], a: 0 },
        { p: 'Anaphylaxis: BP 78/40 and he wants to walk to the bathroom. You…', o: ['Keep him lying flat with legs raised', 'Help him walk', 'Sit him upright', 'Let him stand briefly'], a: 0 }] } },

    // ---- 7. Medication accuracy (live, flagged) ----
    'gear:meto': { section: '7', set: {
      watch: 'Bradycardia, hypotension, bronchospasm; can mask hypoglycemia. Asthma: check the prescriber’s rationale and precautions.',
      src: 'Lopressor label 5.3',
      q: [
        { p: 'Pulse below the prescribed parameter before metoprolol. You…', o: ['Withhold it and notify the provider', 'Give it, because it’s scheduled', 'Give half the dose', 'Give it with juice'], a: 0 },
        { p: 'Why use beta blockers with caution in diabetes?', o: ['They can mask signs of hypoglycemia', 'They raise potassium', 'They cause hearing loss', 'They speed up the heart'], a: 0 },
        { p: 'Which history most raises concern for bronchospasm before a first metoprolol dose?', o: ['Asthma', 'Hypertension', 'Angina', 'Migraine headaches'], a: 0 }] } },
    'card:pc-digoxin': { section: '7', set: {
      back: 'Count the apical pulse for a full minute and check the rhythm. Hold the dose and notify the provider if the pulse is below the prescribed parameter (commonly 60/min in adults) or toxicity is suspected. Toxicity: anorexia, nausea, vomiting, blurred or yellow vision and dysrhythmias. The target level depends on why it’s given (the label allows 0.5–1 ng/mL for some adults); toxicity becomes more likely above 2 ng/mL but can occur lower, especially with low potassium or magnesium or reduced kidney function. Read the level with the symptoms, rhythm, electrolytes and time of the last dose.' } },
    'gear:digo': { section: '7', set: {
      check: 'Apical pulse and rhythm for 1 full minute; hold and notify per the order’s parameter (commonly below 60).',
      watch: 'Toxicity: anorexia, nausea, vomiting, then visual changes and dysrhythmias; low K or Mg raises the risk.',
      src: 'Digoxin label (DailyMed)',
      q: [
        { p: 'Before digoxin, you count the pulse how?', o: ['Apical, for 1 full minute', 'Radial, for 15 seconds', 'Apical, for 30 seconds', 'Not needed if the BP is normal'], a: 0 },
        { p: 'Order: hold digoxin if the apical pulse is below 60. Apical pulse 56. You…', o: ['Hold it and notify the provider', 'Give half the dose', 'Give it and recheck in an hour', 'Give it with food'], a: 0 },
        { p: 'An early sign of digoxin toxicity is…', o: ['Anorexia, nausea or vomiting', 'High blood pressure', 'Increased appetite', 'A faster pulse every morning'], a: 0 }] } },
    'med:med-digoxin': { section: '7', set: {
      back: 'Check the apical pulse for 1 full minute; below the prescribed parameter (commonly 60), hold it and notify the provider. Teach the client to report a pulse below 60 or above 100. Hypokalemia raises the risk of toxicity. Early toxicity is gastrointestinal (anorexia, nausea, vomiting); then visual disturbances (blurred or yellow vision) and dysrhythmias. Antidote for life-threatening toxicity: digoxin immune Fab. (Open clinical guideline' } },
    'gear:furo': { section: '7', set: {
      watch: 'Low K, Na, Ca and Mg; orthostatic hypotension. Give IV slowly at the label’s rate; rapid injection risks hearing loss.',
      src: 'Furosemide injection label (DailyMed)',
      q: [
        { p: 'Furosemide can cause which electrolyte problem that you monitor closely?', o: ['Hypokalemia', 'Hyperkalemia', 'Hypernatremia', 'Hypercalcemia'], a: 0 },
        { p: 'Per the label, an IV push dose of furosemide is given…', o: ['Slowly, over 1 to 2 minutes', 'As a rapid push over 10 seconds', 'Mixed with digoxin in one syringe', 'Only intramuscularly'], a: 0, why: 'Giving it slowly prevents hearing loss (ototoxicity).' }] } },
    'comm:meds': { section: '7', set: {
      who: 'Under this unit’s policy, APs don’t give medications. Scheduled oral meds for a stable client go to a competent LPN, as law and policy allow.' } }
  };

  // Approvals: key → hash of the exact staged wording, added only after E ticks it in the sign-off doc.
  // Empty until signed. Use `node approve.js <key>...` to add them.
  var APPROVED = {};

  function hash(obj) { // stable djb2 over the JSON of the staged wording
    var s = JSON.stringify(obj), h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return ('00000000' + h.toString(16)).slice(-8);
  }
  function status(k) {
    if (!C[k]) return 'unknown';
    if (!APPROVED[k]) return 'staged';
    return APPROVED[k] === hash(C[k].set) ? 'approved' : 'stale';
  }
  function approvedKeys(prefix) {
    return Object.keys(C).filter(function (k) { return (!prefix || k.indexOf(prefix + ':') === 0) && status(k) === 'approved'; });
  }
  function idOf(k) { return k.slice(k.indexOf(':') + 1); }
  function patch(obj, k) { var s = C[k].set; for (var f in s) obj[f] = JSON.parse(JSON.stringify(s[f])); return obj; }
  // Apply approved (or, for a reviewer preview, all staged) corrections in place.
  function pick(opts) { return opts && opts.preview ? Object.keys(C) : approvedKeys(); }
  function applyCases(cases, opts) {
    var keys = pick(opts);
    (cases || []).forEach(function (c) {
      c.items.forEach(function (it) { if (keys.indexOf('item:' + it.id) >= 0) patch(it, 'item:' + it.id); });
      (c.cards || []).forEach(function (cd) { if (keys.indexOf('card:' + cd.id) >= 0) patch(cd, 'card:' + cd.id); });
    });
    return cases;
  }
  function applyGear(cards, opts) { var keys = pick(opts); (cards || []).forEach(function (g) { if (keys.indexOf('gear:' + g.id) >= 0) patch(g, 'gear:' + g.id); }); return cards; }
  function applyMeds(meds, opts) { var keys = pick(opts); Object.keys(meds || {}).forEach(function (m) { if (keys.indexOf('med:' + m) >= 0) patch(meds[m], 'med:' + m); }); return meds; }
  function applyComm(pool, opts) { var keys = pick(opts); (pool || []).forEach(function (p) { if (keys.indexOf('comm:' + p.id) >= 0) patch(p, 'comm:' + p.id); }); return pool; }

  var api = { C: C, APPROVED: APPROVED, hash: hash, status: status, approvedKeys: approvedKeys, idOf: idOf,
    applyCases: applyCases, applyGear: applyGear, applyMeds: applyMeds, applyComm: applyComm };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CORRECTIONS = api;
})(this);
