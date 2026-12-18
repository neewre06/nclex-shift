/* Care bundles (v0.54-R45.3). Draft grouping data and pure logic, no DOM. Saved inside main progress as st.ward.
   Each bed (client-need area) holds its cards in small bundles of linked topics.
   - A bundle is complete when every card in it is Held (Rare or Holo) at the same time.
   - Completing it restores one fixture in that bed's bay. A restored fixture stays: if a card later slips back after
     a miss, the bundle shows the slip, and the card's question is already in the Recall Queue. Nothing is taken away.
   - When every bundle in a bed has been restored, the bed is full and its blind goes up.
   - Nothing here moves a card: bundles only read the ladder.
   The grouping (bed, name, fixture, why) is draft metadata from E's reviewed sheet of 18 Dec 2026, for E to correct. */
(function (root) {
  'use strict';
  var HELD = 3;
  var DAY = /^\d{4}-\d\d-\d\d$/;
  // [id, bed, bundle, fixture it restores, why the cards are linked, card ids]
  var ROWS = [
    ["delegation-and-teamwork", "CN-MOC", "Delegation and teamwork", "Assignment board", "Who does what, and how concerns travel up: scope, handoff, chain of command, conflict.", ["HY-MC-01", "HY-MC-14", "HY-MC-10", "HY-MC-12"]],
    ["consent-law-and-ethics", "CN-MOC", "Consent, law and ethics", "Chart rack", "Consent, advance directives, privacy and end-of-life decisions.", ["HY-MC-02", "HY-MC-06", "HY-MC-08", "HY-MC-11"]],
    ["safe-care-and-quality", "CN-MOC", "Safe care and quality", "Call light", "Restraints and falls, quality checks, time-out and discharge safety.", ["HY-MC-09", "HY-SG-05", "HY-MC-13"]],
    ["lines-and-tubes", "CN-PPT", "Lines and tubes", "IV pole", "IV, central line and feeding tube complications share the same checks: site, placement, air and infection.", ["HY-IV-01", "HY-IV-03", "HY-SG-04", "HY-IV-02"]],
    ["cardiac-meds", "CN-PPT", "Cardiac meds", "Med cart", "Cardiovascular drugs whose checks are tested together: apical pulse and blood pressure before giving, potassium, bleeding, muscle pain.", ["HY-CV-01", "HY-CV-02", "HY-PH-07", "HY-PH-01", "HY-PH-19"]],
    ["drug-levels", "CN-PPT", "Drug levels", "Lab tray", "Drugs watched through levels and organ toxicity: kidneys, ears and liver.", ["HY-PH-11", "HY-PH-02", "HY-PH-06", "HY-PH-14"]],
    ["pain-and-antidotes", "CN-PPT", "Pain and antidotes", "Antidote box", "Opioid safety, overdose and the reversal agents.", ["HY-PH-03", "HY-PH-12", "HY-PH-05", "HY-PH-18"]],
    ["psychotropic-drug-safety", "CN-PPT", "Psychotropic drug safety", "Locked drawer", "Psychiatric drugs with dangerous reactions, interactions or levels: tyramine, serotonin syndrome, NMS, lithium, EPS.", ["HY-PH-04", "HY-PH-16", "HY-PS-01", "HY-PS-02", "HY-PS-13"]],
    ["antiepileptic-and-rems-drug-safety", "CN-PPT", "Antiepileptic and REMS drug safety", "Barcode scanner", "Drugs that need levels or a monitoring program: antiepileptics, clozapine and isotretinoin.", ["HY-PH-09", "HY-PH-13"]],
    ["high-alert-specialty-meds", "CN-PPT", "High-alert specialty meds", "Supply shelf", "High-alert drugs with special handling: insulin, chemo, transplant and bone drugs, and the malignant hyperthermia antidote.", ["HY-PH-08", "HY-PH-15", "HY-PH-17", "HY-IM-03", "HY-PH-10", "HY-SG-03"]],
    ["heart-attack-and-rhythm", "CN-PA", "Heart attack and rhythm", "Crash cart", "Pump and rhythm problems: MI, lethal rhythms, devices, valves and heart failure.", ["HY-CV-05", "HY-CV-06", "HY-CV-11", "HY-CV-16", "HY-CV-03"]],
    ["vessels-and-clots", "CN-PA", "Vessels and clots", "Compression pump", "Arteries and veins: clots, dissection, aneurysm, and arterial vs venous disease.", ["HY-CV-04", "HY-CV-07", "HY-CV-12", "HY-CV-09"]],
    ["shock-and-sepsis", "CN-PA", "Shock and sepsis", "Arterial line", "Shock states and their first-hour priorities: septic, hypovolemic, neurogenic, obstructive, burn and inhalation injury.", ["HY-CC-01", "HY-CC-05", "HY-CC-04", "HY-CV-10", "HY-CC-02", "HY-SG-01"]],
    ["acid-base-and-minerals", "CN-PA", "Acid-base and minerals", "Blood gas kit", "Reading ABGs and compensation, with the calcium, magnesium and phosphate disorders often tested beside them.", ["HY-CV-08", "HY-EL-04", "HY-EL-06"]],
    ["kidneys-and-bladder", "CN-PA", "Kidneys and bladder", "Dialysis machine", "Kidney injury, dialysis and urinary tract surgery and trauma.", ["HY-RN-01", "HY-RN-03", "HY-RN-02", "HY-RN-04", "HY-RN-06", "HY-RN-07"]],
    ["breathing-and-oxygen", "CN-PA", "Breathing and oxygen", "Oxygen flowmeter", "Oxygenation problems: COPD, asthma, pneumonia and TB, sleep apnea, smoke and anaphylaxis.", ["HY-RE-01", "HY-RE-04", "HY-RE-02", "HY-RE-10", "HY-RE-11", "HY-AN-01"]],
    ["airways-and-ventilators", "CN-PA", "Airways and ventilators", "Ventilator", "Artificial airways and ventilation: trach, vent alarms, ARDS, laryngectomy.", ["HY-RE-05", "HY-RE-06", "HY-RE-07", "HY-RE-08"]],
    ["chest-tubes-and-chest-trauma", "CN-PA", "Chest tubes and chest trauma", "Chest drain", "Air and blood in the chest, and how the drain is managed.", ["HY-RE-03", "HY-RE-09"]],
    ["diabetes", "CN-PA", "Diabetes", "Glucose meter", "Hyperglycemic crises, sick days and long-term complications.", ["HY-EN-04", "HY-EN-07", "HY-EN-11"]],
    ["thyroid-and-adrenal", "CN-PA", "Thyroid and adrenal", "Cooling blanket", "Hormone excess and shortage, and their crises.", ["HY-EN-09", "HY-EN-03", "HY-EN-02", "HY-EN-06", "HY-EN-08"]],
    ["pituitary-and-water-balance", "CN-PA", "Pituitary and water balance", "Intake and output chart", "ADH problems and pituitary surgery: watch the urine and the sodium.", ["HY-EN-05", "HY-EN-10"]],
    ["liver-pancreas-and-gallbladder", "CN-PA", "Liver, pancreas and gallbladder", "Girth tape", "Pancreatitis, cirrhosis, hepatitis, biliary and bariatric care.", ["HY-GI-01", "HY-GI-02", "HY-GI-11", "HY-GI-15", "HY-GI-12"]],
    ["stomach-and-bowel", "CN-PA", "Stomach and bowel", "Bedside commode", "Bleeding, acute abdomen, IBD, malabsorption and reflux.", ["HY-GI-05", "HY-GI-06", "HY-GI-07", "HY-GI-09", "HY-GI-10"]],
    ["blood-disorders", "CN-PA", "Blood disorders", "Transfusion hook", "Red cell, clotting and marrow disorders.", ["HY-HM-03", "HY-HM-06", "HY-HM-08", "HY-HM-09", "HY-HM-07"]],
    ["cancer-emergencies", "CN-PA", "Cancer emergencies", "Mask box", "Neutropenic fever, tumor lysis and extravasation.", ["HY-HM-04", "HY-IM-02"]],
    ["brain-emergencies", "CN-PA", "Brain emergencies", "Penlight", "Seizure, stroke, raised ICP, bleeding and infection in the brain.", ["HY-NE-01", "HY-NE-04", "HY-NE-06", "HY-CC-03", "HY-NE-14", "HY-NE-03"]],
    ["spine-and-nerves", "CN-PA", "Spine and nerves", "Turning sheet", "Spinal cord injury, dysreflexia, nerve and movement disorders, post-craniotomy positioning.", ["HY-NE-05", "HY-NE-15", "HY-NE-07", "HY-NE-12", "HY-NE-09", "HY-NE-13"]],
    ["senses-and-memory", "CN-PA", "Senses and memory", "Night light", "Eyes, ears, cranial nerves and dementia safety.", ["HY-NE-08", "HY-NE-10", "HY-NE-17", "HY-NE-11", "HY-NE-16"]],
    ["bones-and-joints", "CN-PA", "Bones and joints", "Splint", "Compartment syndrome, fat embolism, bone infection, gout and autoimmune joint disease.", ["HY-MS-01", "HY-SG-02", "HY-MS-04", "HY-MS-05"]],
    ["pregnancy-emergencies", "CN-PA", "Pregnancy emergencies", "Left-side pillow", "Magnesium, preeclampsia, bleeding in late pregnancy and preterm labor.", ["HY-OB-01", "HY-OB-12", "HY-OB-03", "HY-OB-08"]],
    ["labor-emergencies", "CN-PA", "Labor emergencies", "Delivery kit", "Cord prolapse, shoulder dystocia, amniotic fluid embolism and uterine rupture.", ["HY-OB-06", "HY-OB-09", "HY-OB-16", "HY-OB-15"]],
    ["newborn-first-hours", "CN-PA", "Newborn first hours", "Infant warmer", "Resuscitation, APGAR, blood sugar and warmth.", ["HY-OB-05", "HY-PD-10"]],
    ["children-s-airways-and-infections", "CN-PA", "Children's airways and infections", "Pediatric nebulizer", "Croup and epiglottitis, bronchiolitis, communicable diseases, Kawasaki and rheumatic fever.", ["HY-PD-02", "HY-PD-12", "HY-PD-07", "HY-PD-09"]],
    ["born-with-it", "CN-PA", "Born with it", "Crib", "Congenital heart, gut, face and spine conditions.", ["HY-PD-01", "HY-PD-03", "HY-PD-13", "HY-PD-18", "HY-PD-08"]],
    ["pediatric-orthopedics", "CN-PA", "Pediatric orthopedics", "Pavlik harness", "Harness and cast care in infants and children: skin, circulation and position checks.", ["HY-PD-11", "HY-PD-19"]],
    ["pediatric-renal-and-hematologic-crises", "CN-PA", "Pediatric renal and hematologic crises", "Pediatric BP cuff", "Children's kidney, kidney-tumor and sickle cell crises: fluids, blood pressure and abdominal precautions.", ["HY-PD-14", "HY-PD-16", "HY-PD-17"]],
    ["early-pregnancy-and-membrane-complications", "CN-PA", "Early pregnancy and membrane complications", "Ultrasound probe", "Bleeding and membrane problems in pregnancy: ectopic, molar, previa and abruption, PROM and cerclage.", ["HY-OB-11", "HY-OB-17", "HY-OB-18"]],
    ["postpartum-hemorrhage-and-infection", "CN-PA", "Postpartum hemorrhage and infection", "Blood loss scale", "After birth: uterine atony and hemorrhage, chorioamnionitis, mastitis and postpartum psychosis.", ["HY-OB-02", "HY-OB-10", "HY-OB-14"]],
    ["mass-casualty-triage", "CN-SIPC", "Mass casualty triage", "Triage tag board", "Sorting many casualties at once with START: who is treated first and who can wait.", ["HY-MC-03", "HY-MC-07"]],
    ["restraints-falls-and-fire-safety", "CN-SIPC", "Restraints, falls and fire safety", "Bed alarm", "Keeping clients from injury: restraint rules, fall prevention, fire response and incident reports.", ["HY-MC-05", "HY-MC-04"]],
    ["isolation", "CN-SIPC", "Isolation", "Isolation cart", "Which precautions, which PPE, in which order.", ["HY-IC-02", "HY-IC-01", "HY-SG-07"]],
    ["asepsis-and-exposure", "CN-SIPC", "Asepsis and exposure", "Sharps bin", "Sterile technique, needlestick exposure and protecting a client with HIV.", ["HY-IC-03", "HY-IC-04", "HY-IM-01"]],
    ["electrolytes-and-glucose", "CN-RRP", "Electrolytes and glucose", "Lab rack", "Potassium, sodium and glucose values that change what the nurse does next.", ["HY-EL-01", "HY-EL-05", "HY-EL-03", "HY-EN-01"]],
    ["airway-watch", "CN-RRP", "Airway watch", "Bedside suction", "Conditions where the airway can fail: low calcium after thyroid surgery, myasthenic crisis.", ["HY-EL-02", "HY-NE-02"]],
    ["heart-procedures", "CN-RRP", "Heart procedures", "Cardiac monitor", "Catheterization, cardioversion and mechanical support.", ["HY-CV-13", "HY-CV-14", "HY-CV-15"]],
    ["bedside-procedures", "CN-RRP", "Bedside procedures", "Procedure tray", "Before and after a procedure: scopes, taps, biopsy and dialysis access.", ["HY-GI-13", "HY-GI-14", "HY-RE-12", "HY-HM-10", "HY-RN-05"]],
    ["blood-and-bleeding", "CN-RRP", "Blood and bleeding", "Transfusion pump", "Transfusion reactions and bleeding precautions.", ["HY-HM-02", "HY-HM-05"]],
    ["tubes-stomas-and-traction", "CN-RRP", "Tubes, stomas and traction", "Traction frame", "NG decompression, ostomy care, traction, casts and hip precautions.", ["HY-GI-03", "HY-GI-04", "HY-MS-02"]],
    ["mother-and-child-checks", "CN-RRP", "Mother and child checks", "Fetal monitor", "Fetal heart decelerations, Rh and jaundice, Reye risk, dehydration and fever in children.", ["HY-OB-04", "HY-OB-07", "HY-PD-04", "HY-PD-05"]],
    ["child-health-screening", "CN-HPM", "Child health screening", "Growth chart", "Newborn screening and lead exposure.", ["HY-PD-15", "HY-PD-20"]],
    ["crisis-and-safety", "CN-PSY", "Crisis and safety", "Observation window", "Withdrawal, suicide risk, mania, crisis and abuse screening.", ["HY-PS-03", "HY-PS-08", "HY-PS-04", "HY-PS-15", "HY-PS-05"]],
    ["talking-with-clients", "CN-PSY", "Talking with clients", "Two chairs", "Therapeutic communication, personality disorders, anxiety, trauma and ECT.", ["HY-PS-06", "HY-PS-14", "HY-PS-12", "HY-PS-10"]],
    ["across-the-lifespan", "CN-PSY", "Across the lifespan", "Quiet corner", "Autism and ADHD, delirium vs dementia, eating disorders.", ["HY-PS-11", "HY-PS-09", "HY-PS-07"]],
    ["moving-and-skin", "CN-BCC", "Moving and skin", "Walker", "Mobility aids, pressure injuries and amputation care.", ["HY-MS-03", "HY-SG-06", "HY-MS-06"]],
    ["nutrition-and-elimination", "CN-BCC", "Nutrition and elimination", "Feeding pump", "Tube feeding, iron, enzymes, pregnancy nutrition and bladder emptying.", ["HY-GI-08", "HY-HM-01", "HY-PD-06", "HY-OB-13", "HY-RN-08"]]
  ];
  var LIST = ROWS.map(function (r) { return { id: r[0], bed: r[1], name: r[2], fixture: r[3], why: r[4], cards: r[5].slice() }; });
  var BY_ID = {}, BEDS = {}, OF_CARD = {};
  LIST.forEach(function (b) { BY_ID[b.id] = b; (BEDS[b.bed] = BEDS[b.bed] || []).push(b); b.cards.forEach(function (c) { OF_CARD[c] = b.id; }); });

  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function isRec(x) { return x !== null && typeof x === 'object' && !Array.isArray(x); }
  function num(d) { var p = d.split('-').map(Number); return Math.round(Date.UTC(p[0], p[1] - 1, p[2]) / 86400000); }
  function realDay(d) { return typeof d === 'string' && DAY.test(d) && new Date(num(d) * 86400000).toISOString().slice(0, 10) === d; }

  // Saved data is repaired, never rejected. Unknown bundles or beds (after a regrouping) are dropped.
  function clean(r) {
    var out = { v: 1, done: {}, full: {} };
    if (!isRec(r)) return out;
    if (isRec(r.done)) Object.keys(r.done).forEach(function (id) { if (BY_ID[id] && realDay(r.done[id])) out.done[id] = r.done[id]; });
    if (isRec(r.full)) Object.keys(r.full).forEach(function (b) { if (BEDS[b] && realDay(r.full[b])) out.full[b] = r.full[b]; });
    return out;
  }
  function ensure(st) { var s = clone(st || {}); s.ward = clean(s.ward); return s; }
  function W(st) { var w = st && st.ward; return isRec(w) && isRec(w.done) && isRec(w.full) ? w : clean(w); }

  // stepOf(cardId) → 0..4 on the ladder (0 New, 3 Rare, 4 Holo).
  function status(st, b, stepOf) {
    var steps = b.cards.map(function (c) { return stepOf(c); }), held = steps.filter(function (s) { return s >= HELD; }).length, done = W(st).done[b.id] || '';
    return { b: b, steps: steps, held: held, total: b.cards.length, complete: held === b.cards.length, restored: done, slipped: done && held < b.cards.length ? b.cards.length - held : 0 };
  }
  function bed(st, code, stepOf) {
    var list = (BEDS[code] || []).map(function (b) { return status(st, b, stepOf); });
    return { code: code, list: list, n: list.length, restored: list.filter(function (x) { return x.restored; }).length,
      heldCards: list.reduce(function (a, x) { return a + x.held; }, 0), cards: list.reduce(function (a, x) { return a + x.total; }, 0), full: W(st).full[code] || '' };
  }
  // The bundle nearest to complete that is not complete now: most of it Held, then fewest cards to go, then list order.
  function closest(st, code, stepOf) {
    var open = bed(st, code, stepOf).list.filter(function (x) { return !x.complete; });
    open.sort(function (a, b) { return (b.held / b.total) - (a.held / a.total) || ((a.total - a.held) - (b.total - b.held)); });
    return open[0] || null;
  }
  // After answers: record bundles complete now and not yet restored, and beds whose every bundle is restored.
  // Returns { st, newly: [bundle ids], beds: [bed codes] }; st is unchanged when nothing new happened.
  function sweep(st, today, stepOf) {
    if (!realDay(today)) return { st: st, newly: [], beds: [] };
    var w = W(st), newly = [], beds = [];
    LIST.forEach(function (b) { if (!w.done[b.id] && status(st, b, stepOf).complete) newly.push(b.id); });
    var after = {}; Object.keys(w.done).forEach(function (id) { after[id] = 1; }); newly.forEach(function (id) { after[id] = 1; });
    Object.keys(BEDS).forEach(function (code) { if (!w.full[code] && BEDS[code].every(function (b) { return after[b.id]; })) beds.push(code); });
    if (!newly.length && !beds.length) return { st: st, newly: [], beds: [] };
    var s = ensure(st);
    newly.forEach(function (id) { s.ward.done[id] = today; });
    beds.forEach(function (code) { s.ward.full[code] = today; });
    return { st: s, newly: newly, beds: beds };
  }

  var api = { HELD: HELD, LIST: LIST, BY_ID: BY_ID, BEDS: BEDS, OF_CARD: OF_CARD, clean: clean, ensure: ensure, status: status, bed: bed, closest: closest, sweep: sweep };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.BUNDLES = api;
})(this);
