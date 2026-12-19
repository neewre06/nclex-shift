/* NCLEX Shift R46.1: Field Guide.
   The 210 cards in 13 kingdoms by body system, kingdom scenes that light up only from frames (Held and Holo),
   12 condition cards as 6 twin pairs, a "tell them apart" drill on each twin card, intent lines for three case
   questions, and the pick for Today's shift event. Pure logic and drawing, no page code.
   Saved in main progress as st.guide = { v: 1, twins: { pairId: { best, d } }, shift: { d, k } }.
   Clinical text is a DRAFT until E signs it off. Sources are open only (OpenRN CC BY 4.0, open-access papers).
   Nothing here is random and nothing here changes frames, levels or the ladder. */
(function (root) {
  'use strict';

  var SRC = {
    con: 'Hyperglycemic crises in adults, consensus report, Diabetes Care 2024 (open access)',
    ha75: 'OpenRN Health Alterations §7.5 Diabetes Mellitus (CC BY 4.0)',
    ha58: 'OpenRN Health Alterations §5.8 Heart Failure (CC BY 4.0)',
    ha99: 'OpenRN Health Alterations §9.9 Cerebrovascular Accident (CC BY 4.0)',
    aha: 'AHA/ASA guideline for early management of acute ischemic stroke, 2019 (free full text)',
    f154: 'OpenRN Nursing Fundamentals 2e §15.4 Electrolytes (CC BY 4.0)',
    siad: 'Syndrome of inappropriate antidiuresis, review, 2023 (open access, PMC10502587)',
    di22: 'Changing the name of diabetes insipidus, position statement, Endocrine Connections 2022 (open access, CC BY 4.0)',
    hp193: 'OpenRN Nursing Health Promotion §19.3 Hemorrhage (CC BY 4.0)',
    hp158: 'OpenRN Nursing Health Promotion §15.8 Croup (CC BY 4.0)',
    hp159: 'OpenRN Nursing Health Promotion §15.9 Epiglottitis (CC BY 4.0)',
    cps07: 'Croup in the paediatric emergency department, Paediatrics & Child Health 2007 (open access, PMC2528757)',
    epi: 'Epiglottitis review (free full text, PMC7120939)'
  };

  // 13 kingdoms, in the order of the Field Guide. Each card belongs to exactly one.
  var KINGDOMS = [
    { id: 'heart', name: 'Heart & Circulation', col: '#B84A39', sky: ['#2A1620', '#5A2733'], hill: ['#43202A', '#2E151D'], glow: '#F4C27A',
      structures: ['Pacemaker Bell Tower', 'Left Ventricle Forge', 'Coronary Bridge', 'Aortic Gate'] },
    { id: 'brain', name: 'Brain & Nerves', col: '#644A8E', sky: ['#15162E', '#2C2D5C'], hill: ['#212249', '#14152E'], glow: '#E9DB9A',
      structures: ['Cortex Library', 'Brainstem Tower', 'Spinal Road', 'Optic Lighthouse'] },
    { id: 'lungs', name: 'Lungs & Airway', col: '#2F5D8A', sky: ['#11263A', '#24506B'], hill: ['#183B52', '#0F293A'], glow: '#BFE7EE',
      structures: ['Trachea Spire', 'Bronchial Arches', 'Alveoli Terraces', 'Pleura Wall'] },
    { id: 'glands', name: 'Glands & Hormones', col: '#B86E14', sky: ['#2B1D10', '#5A3C1A'], hill: ['#432D14', '#2C1D0D'], glow: '#F7DE8A',
      structures: ['Islet Lighthouse', 'Thyroid Terrace', 'Adrenal Watchtower', 'Pituitary Bell'] },
    { id: 'gut', name: 'Gut & Liver', col: '#6B7A2E', sky: ['#1C2412', '#3B4A22'], hill: ['#2C3819', '#1D2610'], glow: '#E4E39A',
      structures: ['Esophagus Stair', 'Stomach Mill', 'Liver Hall', 'Colon Canal'] },
    { id: 'kidneys', name: 'Kidneys, Fluids & IV', col: '#2D6A5E', sky: ['#10291F', '#1F4E3F'], hill: ['#173D31', '#0E2920'], glow: '#B5EBD3',
      structures: ['Glomerulus Weir', 'Potassium Lock', 'Bladder Pond', 'IV Aqueduct'] },
    { id: 'blood', name: 'Blood & Immunity', col: '#8A3B12', sky: ['#2A1410', '#55271A'], hill: ['#401D14', '#2A120C'], glow: '#F3C9A0',
      structures: ['Marrow Well', 'Platelet Bridge', 'Lymph Gate', 'Spleen Storehouse'] },
    { id: 'surgery', name: 'Surgery, Skin & Bones', col: '#5A6560', sky: ['#1A2020', '#37423F'], hill: ['#2A3230', '#1B2220'], glow: '#DCE6E0',
      structures: ['Recovery Pier', 'Cast House', 'Skin Hall', 'Wound Garden'] },
    { id: 'mothers', name: 'Mothers & Newborns', col: '#A2456F', sky: ['#2A1422', '#552645'], hill: ['#401C33', '#2A1222'], glow: '#F6CDE0',
      structures: ['Cradle Cove', 'Placenta Bridge', 'Labor Hall', 'Newborn Nest'] },
    { id: 'children', name: 'Children', col: '#2F7A8A', sky: ['#10262B', '#215360'], hill: ['#183C45', '#0F282E'], glow: '#C7EEF2',
      structures: ['Growth Chart Tower', 'Airway Arch', 'Vaccine Hall', 'Playroom'] },
    { id: 'mind', name: 'Mind', col: '#4F3A63', sky: ['#18142A', '#332A55'], hill: ['#261F40', '#18142B'], glow: '#E6DDF5',
      structures: ['Calm Harbor', 'Quiet Garden', 'Talk House', 'Lantern Path'] },
    { id: 'medicines', name: 'Medicines', col: '#1F5147', sky: ['#0F221E', '#1F463D'], hill: ['#17352E', '#0E221D'], glow: '#C9EBDD',
      structures: ['Apothecary Quay', 'Dosing Scales', 'Antidote Shelf', 'Label Desk'] },
    { id: 'safety', name: 'Safety & Leadership', col: '#7D490C', sky: ['#24190C', '#4D3616'], hill: ['#3A2812', '#26190B'], glow: '#F2D7A0',
      structures: ['Charge Desk', 'Isolation Gate', 'Fire Station', 'Consent Hall'] }
  ];
  var BY_PREFIX = { CV: 'heart', NE: 'brain', RE: 'lungs', AN: 'lungs', EN: 'glands', GI: 'gut', RN: 'kidneys', EL: 'kidneys', IV: 'kidneys',
    HM: 'blood', IM: 'blood', SG: 'surgery', MS: 'surgery', OB: 'mothers', PD: 'children', PS: 'mind', PH: 'medicines', MC: 'safety', IC: 'safety' };
  var BY_ID = { 'HY-CC-01': 'heart', 'HY-CC-04': 'heart', 'HY-CC-05': 'heart', 'HY-CC-03': 'brain', 'HY-CC-02': 'surgery' };
  function kingdomOf(cardId) {
    var id = String(cardId || '');
    if (BY_ID[id]) return BY_ID[id];
    var m = /^HY-([A-Z]{2})-\d{2}$/.exec(id);
    return m && BY_PREFIX[m[1]] ? BY_PREFIX[m[1]] : null;
  }
  function kingdom(id) { for (var i = 0; i < KINGDOMS.length; i++) if (KINGDOMS[i].id === id) return KINGDOMS[i]; return null; }

  // Structures light up only from frames. Structure i needs N(i) Held cards (Rare or Holo) for its first star,
  // half of N(i) at Holo for the second, and N(i) at Holo for the third. N grows with the kingdom's size.
  var SHARE = [0.1, 0.3, 0.6, 1];
  function needs(n) { return SHARE.map(function (f) { return Math.max(1, Math.ceil(n * f)); }); }
  function stars(need, held, holo) {
    if (held < need) return 0;
    if (holo >= need) return 3;
    return holo >= Math.ceil(need / 2) ? 2 : 1;
  }
  // cards: the HY cards; stepOf(cardId) -> 0..4 (4 Holo, 3 Rare). Returns one row per kingdom.
  function summary(cards, stepOf) {
    return KINGDOMS.map(function (k) {
      var list = (cards || []).filter(function (c) { return kingdomOf(c.id) === k.id; });
      var held = 0, holo = 0, seen = 0;
      list.forEach(function (c) { var s = stepOf(c.id) | 0; if (s >= 1) seen++; if (s >= 3) held++; if (s >= 4) holo++; });
      var N = needs(list.length);
      var st = k.structures.map(function (name, i) { return { name: name, need: N[i], stars: stars(N[i], held, holo) }; });
      return { k: k, cards: list, n: list.length, seen: seen, held: held, holo: holo, structures: st,
        lit: st.filter(function (x) { return x.stars > 0; }).length, starsNow: st.reduce(function (a, x) { return a + x.stars; }, 0),
        pairs: PAIRS.filter(function (p) { return p.kingdom === k.id; }) };
    });
  }

  // Kingdom scene (adapted from Gemini's R46.2-G diorama art). Structures light only from frames. No creatures,
  // no fog and no timers. Names are listed under the picture, so nothing in the drawing can overlap.
  function scene(row) {
    var k = row.k, gid = 'gd-sky-' + k.id, xs = [56, 140, 224, 304], ys = [112, 96, 116, 100], out = '';
    for (var s = 0; s < 12; s++) out += '<circle cx="' + (18 + (s * 53) % 324) + '" cy="' + (14 + (s * 29) % 54) + '" r="' + (s % 3 ? 1.1 : 1.7) + '" fill="' + k.glow + '" opacity="0.7"/>';
    var roads = '';
    for (var i = 0; i < 3; i++) {
      var lit = row.structures[i].stars > 0 && row.structures[i + 1].stars > 0;
      roads += '<line x1="' + xs[i] + '" y1="' + (ys[i] + 18) + '" x2="' + xs[i + 1] + '" y2="' + (ys[i + 1] + 18) + '" stroke="' + (lit ? k.glow : '#FFFFFF') + '" stroke-opacity="' + (lit ? 0.85 : 0.3) + '" stroke-width="' + (lit ? 2.5 : 1.6) + '"' + (lit ? '' : ' stroke-dasharray="4 4"') + '/>';
    }
    var towers = row.structures.map(function (x, i) {
      var lv = x.stars, h = 24 + (i % 2) * 10 + lv * 5, top = ys[i] + 18 - h;
      var fill = lv >= 3 ? k.glow : lv >= 2 ? '#F2E6CF' : lv >= 1 ? '#CBD5E1' : '#FFFFFF', fo = lv ? 1 : 0.2;
      var aura = lv >= 2 ? '<circle cx="' + xs[i] + '" cy="' + (top + 6) + '" r="' + (lv >= 3 ? 22 : 14) + '" fill="' + k.glow + '" opacity="' + (lv >= 3 ? 0.32 : 0.18) + '" class="gd-glow"/>' : '';
      var dots = '';
      for (var d = 0; d < 3; d++) dots += '<circle cx="' + (xs[i] - 8 + d * 8) + '" cy="' + (ys[i] + 28) + '" r="2.6" fill="' + (d < lv ? k.glow : '#FFFFFF') + '" fill-opacity="' + (d < lv ? 1 : 0.25) + '"/>';
      return aura + '<rect x="' + (xs[i] - 13) + '" y="' + top + '" width="26" height="' + h + '" rx="4" fill="' + fill + '" fill-opacity="' + fo + '" stroke="#0F172A" stroke-opacity="0.55" stroke-width="1.4"/>' +
        '<polygon points="' + (xs[i] - 16) + ',' + top + ' ' + xs[i] + ',' + (top - 10) + ' ' + (xs[i] + 16) + ',' + top + '" fill="' + (lv ? k.col : '#FFFFFF') + '" fill-opacity="' + (lv ? 1 : 0.25) + '"/>' +
        '<rect x="' + (xs[i] - 4) + '" y="' + (top + 7) + '" width="8" height="9" rx="3" fill="' + (lv ? '#FFFBEB' : '#FFFFFF') + '" fill-opacity="' + (lv ? 1 : 0.15) + '"/>' + dots;
    }).join('');
    var label = k.name + ': ' + row.lit + ' of 4 places lit, ' + row.starsNow + ' of 12 stars, from ' + row.held + ' Held cards';
    return '<svg class="gd-scene" viewBox="0 0 360 160" role="img" aria-label="' + label.replace(/[<>&"]/g, '') + '">' +
      '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + k.sky[0] + '"/><stop offset="100%" stop-color="' + k.sky[1] + '"/></linearGradient></defs>' +
      '<rect width="360" height="160" rx="14" fill="url(#' + gid + ')"/>' + out +
      '<path d="M0,124 Q90,92 180,118 T360,110 L360,160 L0,160 Z" fill="' + k.hill[0] + '"/>' +
      '<path d="M0,140 Q110,116 220,136 T360,128 L360,160 L0,160 Z" fill="' + k.hill[1] + '"/>' + roads + towers + '</svg>';
  }
  // Small kingdom emblem for the index: a hexagon filled to the share of Held cards.
  function emblem(row) {
    var pct = row.n ? Math.round(100 * row.held / row.n) : 0, c = row.k.col;
    return '<svg class="gd-emb" width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><path d="M18 3 L32 11 V25 L18 33 L4 25 V11 Z" fill="' + c + '" fill-opacity="0.16" stroke="' + c + '" stroke-width="2"/>' +
      (pct ? '<clipPath id="gd-cp-' + row.k.id + '"><rect x="0" y="' + (36 - 0.36 * pct).toFixed(1) + '" width="36" height="36"/></clipPath><path d="M18 3 L32 11 V25 L18 33 L4 25 V11 Z" fill="' + c + '" clip-path="url(#gd-cp-' + row.k.id + ')"/>' : '') + '</svg>';
  }

  /* ---------- Conditions: 12 condition cards as 6 twin pairs (DRAFT clinical text) ---------- */
  // Section keys: what, cues, first, apart, trap, breaks (optional). Each: [text, [source keys]].
  var CONDITIONS = {
    dka: { name: 'Diabetic ketoacidosis (DKA)', short: 'DKA', pair: 'dka-hhs', card: 'HY-EN-04',
      what: ['A crisis of missing insulin: the body burns fat for fuel, ketones build up and the blood turns acidic.', ['ha75']],
      cues: ['Polyuria and thirst; nausea, vomiting or abdominal pain; deep, rapid Kussmaul breathing; fruity breath; dehydration. To call it DKA (2024): glucose ≥ 200 mg/dL or known diabetes, β-hydroxybutyrate ≥ 3.0 mmol/L (or urine ketones 2+ or more), and pH < 7.3 and/or bicarbonate < 18 mmol/L.', ['con', 'ha75']],
      first: ['Start the ordered IV isotonic fluids first. Check K⁺ before the insulin infusion: below 3.5 mEq/L, hold insulin, tell the provider and replace potassium first; 3.5–5.0, add the ordered potassium to the IV fluids as insulin runs; above 5.0, insulin starts with no added potassium. Recheck K⁺ 2 hours after insulin starts, then every 4 hours. Add dextrose once glucose falls below 250 mg/dL so insulin can continue until the acidosis clears.', ['con', 'ha75']],
      apart: ['DKA has ketones and acid. HHS has neither to a significant degree, but much higher glucose and more severe dehydration.', ['con']],
      trap: ['Starting insulin while K⁺ is low. Insulin moves potassium into the cells and can drop it to a dangerous level.', ['con', 'ha75']],
      breaks: ['DKA can occur with glucose under 200 mg/dL (euglycemic DKA), for example with SGLT2 inhibitors. Ketones and acid decide, not the glucose number.', ['con']] },
    hhs: { name: 'Hyperosmolar hyperglycemic state (HHS)', short: 'HHS', pair: 'dka-hhs', card: 'HY-EN-04',
      what: ['Severe hyperglycemia and dehydration, with enough insulin left to hold back ketones. The blood becomes very concentrated (hyperosmolar).', ['con', 'ha75']],
      cues: ['Days of rising thirst and urination; severe dehydration; confusion, drowsiness or seizures as osmolality climbs; no Kussmaul breathing. 2024 criteria: glucose ≥ 600 mg/dL, effective osmolality > 300 mOsm/kg (or total > 320), no significant ketonemia, pH ≥ 7.3 and bicarbonate ≥ 15 mmol/L.', ['con']],
      first: ['Start the ordered IV isotonic fluids first; fluids alone already bring the glucose down. Check K⁺ before insulin, with the same potassium rule as DKA (below 3.5 mEq/L, hold insulin and replace first; 3.5–5.0, add potassium to the fluids), and do frequent neuro checks.', ['con', 'ha75']],
      apart: ['Much higher glucose and osmolality than DKA and more confusion, but no significant ketones or acidosis.', ['con']],
      trap: ['Bringing the glucose down too fast. The 2024 report limits the fall to 90–120 mg/dL an hour in HHS, because quick shifts in osmolality can cause brain swelling.', ['con']],
      breaks: ['DKA and HHS can happen together, and either diabetes type can have either crisis.', ['con', 'ha75']] },
    lhf: { name: 'Left-sided heart failure', short: 'Left HF', pair: 'lhf-rhf', card: 'HY-CV-03',
      what: ['The left ventricle can’t pump forward well, so blood backs up into the lungs.', ['ha58']],
      cues: ['Shortness of breath, orthopnea, waking breathless at night (PND), crackles, low SpO₂; pink, frothy sputum in pulmonary edema.', ['ha58']],
      first: ['Sit the client upright (high Fowler’s, legs down), give the ordered oxygen and IV loop diuretic, and watch SpO₂, urine output and K⁺.', ['ha58']],
      apart: ['Left backs up into the Lungs. Right backs up into the Rest of the body.', ['ha58']],
      trap: ['Laying the client flat for care or a test. Lying flat brings more blood back to the lungs and worsens pulmonary edema.', ['ha58']],
      breaks: ['Heart failure happens with a reduced or a preserved ejection fraction. A normal EF doesn’t rule it out.', ['ha58']] },
    rhf: { name: 'Right-sided heart failure', short: 'Right HF', pair: 'lhf-rhf', card: 'HY-CV-03',
      what: ['The right ventricle can’t move blood on into the lungs, so it backs up into the veins of the body.', ['ha58']],
      cues: ['Jugular vein distention, swelling in the ankles or sacrum, weight gain, an enlarged liver, ascites, poor appetite or nausea.', ['ha58']],
      first: ['Weigh daily at the same time on the same scale and report a gain of 2–3 lb (about 1 kg) in a day or 5 lb (about 2 kg) in a week. Give the ordered diuretic, watch K⁺ and keep to the ordered sodium limit.', ['ha58']],
      apart: ['Edema, neck veins and liver congestion, rather than crackles and orthopnea.', ['ha58']],
      trap: ['Judging fluid by ankle swelling alone. The weight climbs first, so the daily weight is the earlier warning.', ['ha58']],
      breaks: ['The most common cause of right-sided failure is left-sided failure, so many clients show both pictures.', ['ha58']] },
    siadh: { name: 'SIADH', short: 'SIADH', pair: 'siadh-di', card: 'HY-EN-05',
      what: ['Too much antidiuretic hormone (ADH): the kidneys hold on to water, so the blood sodium is diluted.', ['siad', 'f154']],
      cues: ['Low urine output and concentrated urine (high urine osmolality and specific gravity); falling sodium with no edema; headache, nausea, confusion, and seizures as sodium drops.', ['siad', 'f154']],
      first: ['Restrict fluids as ordered, start seizure precautions, keep strict intake and output with daily weights, and check sodium often. Hypertonic 3% saline only as ordered for severe symptoms.', ['siad', 'f154']],
      apart: ['SIADH holds water: low sodium and little, concentrated urine. DI loses water: high sodium and large amounts of dilute urine.', ['siad', 'di22']],
      trap: ['Raising the sodium too fast in long-standing hyponatremia. Limits are about 10 mmol/L in the first 24 hours (US experts allow 10–12) and 8 a day after that, or 6–8 a day for a client at high risk; going faster risks osmotic demyelination.', ['siad']],
      breaks: ['Newer sources call it SIAD (syndrome of inappropriate antidiuresis), because not every case comes from too much ADH.', ['siad']] },
    di: { name: 'Diabetes insipidus (DI)', short: 'DI', pair: 'siadh-di', card: 'HY-EN-05',
      what: ['Too little ADH (central) or kidneys that don’t respond to it (nephrogenic), so large amounts of dilute urine are lost.', ['di22', 'f154']],
      cues: ['Large volumes of pale, dilute urine (often several liters a day); low urine specific gravity; strong thirst; dehydration; sodium rising if the client can’t drink enough.', ['di22', 'f154']],
      first: ['Replace fluid as ordered and let an alert client drink to thirst. Keep strict intake and output with daily weights, check sodium, and give the ordered desmopressin for central DI.', ['di22', 'f154']],
      apart: ['DI loses water and the sodium rises. SIADH holds water and the sodium falls.', ['di22', 'siad']],
      trap: ['Keeping up the same large fluid intake after desmopressin starts. The urine slows, so extra water can drop the sodium too low.', ['di22']],
      breaks: ['Since 2022, expert groups rename central DI as arginine vasopressin deficiency (AVP-D) and nephrogenic DI as AVP resistance (AVP-R). Desmopressin helps only the deficiency.', ['di22']] },
    isch: { name: 'Ischemic stroke', short: 'Ischemic', pair: 'stroke', card: 'HY-NE-04',
      what: ['A clot or embolus blocks a cerebral or carotid artery, cutting off blood flow to part of the brain.', ['ha99']],
      cues: ['Sudden one-sided facial droop, arm or leg weakness, slurred speech or trouble finding words, or vision loss.', ['ha99']],
      first: ['Note the last-known-well time, check the glucose, keep the client NPO until a swallow screen, and get a stat non-contrast head CT before any thrombolytic or antiplatelet.', ['ha99', 'aha']],
      apart: ['Ischemic is a blockage; hemorrhagic is a bleed. They can look alike at the bedside, so the CT tells them apart.', ['ha99']],
      trap: ['Giving water or pills before the swallow screen. Swallowing problems are common after a stroke, and aspiration follows.', ['ha99', 'aha']],
      breaks: ['Before an IV thrombolytic the BP must be below 185/110 mmHg, and some clients beyond 4.5 hours still qualify after special imaging.', ['aha']] },
    hem: { name: 'Hemorrhagic stroke', short: 'Hemorrhagic', pair: 'stroke', card: 'HY-NE-04',
      what: ['A weakened vessel in the brain ruptures, and blood collecting in the brain or around it raises intracranial pressure.', ['ha99']],
      cues: ['A sudden, severe headache, vomiting and a falling level of consciousness, often with one-sided weakness; risk rises with high blood pressure and anticoagulants.', ['ha99']],
      first: ['Get the stat non-contrast CT; give no thrombolytic or antiplatelet. Do frequent neuro checks for rising ICP, control the BP and reverse anticoagulants as ordered, with the head of the bed at 30° and the head midline.', ['ha99']],
      apart: ['A bleed, not a blockage: a clot-dissolving drug would make it worse, which is why the CT comes first.', ['ha99']],
      trap: ['Treating it as ischemic before the CT. A thrombolytic given into a bleed can enlarge it.', ['ha99', 'aha']],
      breaks: ['In a subarachnoid hemorrhage the main symptom is a sudden, severe headache, often “the worst headache of my life”, with a stiff neck, vomiting or light sensitivity. That headache needs the CT as urgently as weakness does.', ['ha99']] },
    previa: { name: 'Placenta previa', short: 'Previa', pair: 'ob-bleed', card: 'HY-OB-03',
      what: ['The placenta lies low in the uterus and extends over the internal cervical os.', ['hp193']],
      cues: ['Bright red vaginal bleeding in the second half of pregnancy, usually without pain, and a soft uterus.', ['hp193']],
      first: ['No digital vaginal or cervical exam until ultrasound shows where the placenta is. Weigh pads, watch the maternal vital signs and the fetal heart rate, and place a large-bore IV.', ['hp193']],
      apart: ['Previa usually bleeds bright red without pain into a soft uterus. Abruption hurts, with a firm, tender uterus and bleeding that may be dark or hidden.', ['hp193']],
      trap: ['A cervical check to see how far she is dilated. A finger through the os can set off heavy bleeding.', ['hp193']],
      breaks: ['Previa can come with cramping or contractions, so pain alone doesn’t rule it out. Ultrasound decides.', ['hp193']] },
    abruption: { name: 'Placental abruption', short: 'Abruption', pair: 'ob-bleed', card: 'HY-OB-03',
      what: ['The placenta separates from the uterine wall before the baby is born.', ['hp193']],
      cues: ['Abdominal or back pain; a firm, tender, board-like uterus that doesn’t relax; dark red bleeding, or none if it is hidden; fetal heart rate changes. Risks include hypertension, smoking, cocaine use and abdominal trauma.', ['hp193']],
      first: ['Continuous fetal monitoring, a large-bore IV and type and crossmatch, side-lying, and close watch for shock. Prepare for an urgent birth as the mother’s and baby’s condition requires.', ['hp193']],
      apart: ['Pain and a rigid uterus, where previa is usually painless with a soft uterus.', ['hp193']],
      trap: ['Judging blood loss by the pads. Bleeding hidden behind the placenta can cause shock with little visible blood.', ['hp193']],
      breaks: ['Watch for DIC: oozing from IV or needle sites means a clotting problem. Report it right away.', ['hp193']] },
    croup: { name: 'Croup', short: 'Croup', pair: 'airway-kids', card: 'HY-PD-02',
      what: ['A viral infection that swells the larynx, trachea and bronchi (laryngotracheobronchitis), mostly in young children.', ['hp158']],
      cues: ['A barking, seal-like cough, hoarse voice and inspiratory stridor, often with a low fever; it usually starts like a cold and is worse at night.', ['hp158', 'cps07']],
      first: ['Keep the child calm with the caregiver and give the ordered dexamethasone. For moderate or severe croup, give nebulized epinephrine as ordered and watch for stridor coming back as it wears off.', ['hp158']],
      apart: ['Croup barks and builds over a day or two. Epiglottitis drools, usually without a bark, and builds over hours.', ['hp158', 'hp159', 'cps07']],
      trap: ['Counting on cool mist. Humidified air is for comfort only, not treatment for a narrowed airway.', ['hp158']],
      breaks: ['Quieter isn’t always better. Less effort and fewer breath sounds with lethargy, pallor or cyanosis are signs of respiratory failure, not recovery.', ['cps07']] },
    epiglottitis: { name: 'Epiglottitis', short: 'Epiglottitis', pair: 'airway-kids', card: 'HY-PD-02',
      what: ['Life-threatening swelling of the epiglottis that can suddenly block the airway.', ['hp159']],
      cues: ['A sudden high fever and the 3 Ds: drooling, dysphagia and distress; a muffled voice; sitting forward in a tripod position; an anxious, toxic look; usually no barking cough.', ['hp159', 'cps07']],
      first: ['Protect the airway: keep the child calm and upright with the caregiver, put nothing in the mouth, and have emergency airway equipment ready. Antibiotics follow once the airway is safe.', ['hp159']],
      apart: ['Drooling and a sudden toxic look with no bark, where croup has a barking cough.', ['hp159', 'cps07']],
      trap: ['Looking in the throat with a tongue depressor. It can set off complete airway obstruction.', ['hp159']],
      breaks: ['Since the Hib vaccine, epiglottitis is rare in children and now seen more often in adults, so ask about vaccines.', ['epi']] }
  };
  var SECTIONS = [['what', 'What it is'], ['cues', 'Cues'], ['first', 'First priority'], ['apart', 'Apart from its twin'], ['trap', 'Common trap']];

  // 6 twin pairs. Drill cues: ans 'a' (first), 'b' (second) or 'both'. Orders differ from pair to pair and no cue
  // names its answer.
  var PAIRS = [
    { id: 'dka-hhs', kingdom: 'glands', a: 'dka', b: 'hhs', card: 'HY-EN-04',
      tell: 'DKA has ketones and acid. HHS has neither to a significant degree, but much higher glucose and osmolality.',
      rows: [['Glucose', '≥ 200 mg/dL, or known diabetes', '≥ 600 mg/dL'], ['Ketones (BHB)', 'β-hydroxybutyrate ≥ 3.0 mmol/L, or urine 2+', 'No significant ketonemia'],
        ['pH and bicarbonate', 'pH < 7.3 and/or HCO₃⁻ < 18', 'pH ≥ 7.3 and HCO₃⁻ ≥ 15'], ['Osmolality', 'Raised', 'Effective > 300 mOsm/kg, or total > 320'],
        ['Breathing', 'Kussmaul, fruity breath', 'No Kussmaul breathing'], ['Usual client', 'More often type 1', 'More often type 2']],
      rowSrc: ['con', 'ha75'], same: ['IV isotonic fluids first, then insulin guided by K⁺: below 3.5 mEq/L hold insulin and replace potassium; 3.5–5.0 add potassium to the fluids; above 5.0 no added potassium, recheck after 2 hours.', ['con', 'ha75']],
      cues: [
        { q: 'β-hydroxybutyrate 4.2 mmol/L and bicarbonate 12 mmol/L', ans: 'a', why: 'Ketones and acid mark DKA.' },
        { q: 'Hold the insulin infusion while potassium is 3.1 mEq/L', ans: 'both', why: 'Insulin moves potassium into cells in either crisis, so K⁺ below 3.5 comes first in both.' },
        { q: 'Glucose 840 mg/dL, effective osmolality 340 mOsm/kg, pH 7.36', ans: 'b', why: 'Very high glucose and osmolality with a normal pH is HHS.' },
        { q: 'Deep, rapid breathing with a fruity smell', ans: 'a', why: 'Kussmaul breathing and acetone breath come from ketoacidosis.' },
        { q: 'Glucose fall limited to 90–120 mg/dL an hour', ans: 'b', why: 'The 2024 report sets this limit in HHS, to protect the brain from fast osmolality shifts.' }] },
    { id: 'lhf-rhf', kingdom: 'heart', a: 'lhf', b: 'rhf', card: 'HY-CV-03',
      tell: 'Left backs up into the Lungs. Right backs up into the Rest of the body.',
      rows: [['Backs up into', 'The lungs', 'The veins of the body'], ['Breathing', 'Dyspnea, orthopnea, PND, crackles', 'Lungs often clear unless the left also fails'],
        ['Neck and liver', 'Not the main signs', 'Jugular vein distention, enlarged liver, ascites'], ['Swelling', 'Less prominent', 'Dependent edema, ankles or sacrum'],
        ['Worst sign', 'Pink, frothy sputum (pulmonary edema)', 'Rapid weight gain with edema']],
      rowSrc: ['ha58'], same: ['Daily weights, ordered diuretics with potassium checks, and the ordered sodium limit.', ['ha58']],
      cues: [
        { q: 'Jugular vein distention with an enlarged, tender liver', ans: 'b', why: 'Blood backing up into the body’s veins swells the neck veins and the liver.' },
        { q: 'Crackles at both bases and sleeping on three pillows', ans: 'a', why: 'Fluid backing into the lungs causes crackles and orthopnea.' },
        { q: 'Report a weight gain of 2–3 lb in a day', ans: 'both', why: 'Daily weight is the earliest sign of fluid building up in either kind.' },
        { q: 'Ascites and pitting edema to mid-shin', ans: 'b', why: 'Swelling in the legs and abdomen comes from systemic venous congestion.' },
        { q: 'Pink, frothy sputum at 0300', ans: 'a', why: 'Pulmonary edema is the emergency of left-sided failure.' }] },
    { id: 'siadh-di', kingdom: 'glands', a: 'siadh', b: 'di', card: 'HY-EN-05',
      tell: 'SIADH holds water and dilutes the sodium. DI loses water and concentrates it.',
      rows: [['ADH', 'Too much', 'Too little, or kidneys don’t respond'], ['Urine', 'Little, concentrated', 'Large volumes, dilute'],
        ['Urine specific gravity', 'High', 'Low'], ['Serum sodium', 'Low', 'High, unless drinking keeps up'],
        ['Main fluid order', 'Restrict', 'Replace'], ['Main danger', 'Seizures from low sodium', 'Dehydration from water loss']],
      rowSrc: ['siad', 'di22', 'f154'], same: ['Strict intake and output, daily weights, frequent sodium checks and neuro checks.', ['siad', 'di22']],
      cues: [
        { q: 'Six liters of pale urine overnight, specific gravity 1.002', ans: 'b', why: 'Large volumes of dilute urine mean water is being lost.' },
        { q: 'Sodium 121 mEq/L with new confusion', ans: 'a', why: 'Water held by excess ADH dilutes the sodium and the brain swells.' },
        { q: 'Strict intake and output with daily weights', ans: 'both', why: 'Both are water-balance disorders, so fluid in and out is tracked closely.' },
        { q: 'Fluid restriction as ordered', ans: 'a', why: 'Less water in lets the sodium rise slowly.' },
        { q: 'Desmopressin as ordered', ans: 'b', why: 'Desmopressin replaces the missing hormone in central DI.' }] },
    { id: 'stroke', kingdom: 'brain', a: 'isch', b: 'hem', card: 'HY-NE-04',
      tell: 'A blockage or a bleed. They can look alike at the bedside, so the non-contrast CT comes first.',
      rows: [['Cause', 'A clot or embolus blocks an artery', 'A vessel ruptures and bleeds'], ['Headache', 'Often mild or none', 'Sudden and severe'],
        ['Level of consciousness', 'Often preserved early', 'Often falls quickly'], ['IV thrombolytic', 'Possible within the time window, BP below 185/110', 'Never'],
        ['Main nursing worry', 'Aspiration, BP before thrombolysis', 'Rising intracranial pressure']],
      rowSrc: ['ha99', 'aha'], same: ['Last-known-well time, glucose check, NPO until a swallow screen, and a stat non-contrast head CT.', ['ha99', 'aha']],
      cues: [
        { q: 'A sudden, severe headache with vomiting', ans: 'b', why: 'Blood in or around the brain raises the pressure fast.' },
        { q: 'Stat non-contrast head CT before any thrombolytic', ans: 'both', why: 'Only imaging tells a blockage from a bleed.' },
        { q: 'A clot blocks the middle cerebral artery', ans: 'a', why: 'A blocked artery is an ischemic stroke.' },
        { q: 'IV thrombolytic considered if BP is below 185/110 mmHg', ans: 'a', why: 'Clot-dissolving drugs are only for blockages, with BP under control.' },
        { q: 'Anticoagulant reversal as ordered', ans: 'b', why: 'Reversing an anticoagulant helps stop the bleeding.' }] },
    { id: 'ob-bleed', kingdom: 'mothers', a: 'previa', b: 'abruption', card: 'HY-OB-03',
      tell: 'Previa is usually painless with a soft uterus. Abruption hurts, with a firm, tender uterus.',
      rows: [['Where', 'Low, over the cervical os', 'Separating from the uterine wall'], ['Pain', 'Often painless (may have cramping)', 'Yes, often severe'],
        ['Uterus', 'Soft', 'Firm, tender, board-like'], ['Bleeding', 'Bright red', 'Dark red, or hidden'],
        ['Watch for', 'Heavy bleeding', 'Shock and DIC']],
      rowSrc: ['hp193'], same: ['Fetal monitoring, a large-bore IV, type and crossmatch, and no vaginal exam until ultrasound has located the placenta.', ['hp193']],
      cues: [
        { q: 'Painless bright red bleeding at 32 weeks with a soft uterus', ans: 'a', why: 'A low-lying placenta bleeds without pain as the lower uterus stretches.' },
        { q: 'A board-like uterus and dark red bleeding after a car crash', ans: 'b', why: 'Trauma can shear the placenta off the wall, and the uterus tightens and hurts.' },
        { q: 'Oozing from the IV site, with falling platelets and fibrinogen', ans: 'b', why: 'DIC is a known complication of a placenta tearing away.' },
        { q: 'Continuous fetal monitoring and a large-bore IV', ans: 'both', why: 'Either can bleed heavily and threaten the baby.' },
        { q: 'Placenta over the internal os on ultrasound', ans: 'a', why: 'That position is what defines previa.' }] },
    { id: 'airway-kids', kingdom: 'children', a: 'croup', b: 'epiglottitis', card: 'HY-PD-02',
      tell: 'Croup barks. Epiglottitis drools, usually without a bark, and comes on in hours.',
      rows: [['Cause', 'A virus', 'Bacteria, classically Hib'], ['Onset', 'Over a day or two, often after a cold', 'Over hours'],
        ['Cough', 'Barking', 'Usually none'], ['Drooling', 'No', 'Yes, can’t swallow'], ['Posture', 'Any', 'Sitting forward, tripod'],
        ['Throat exam', 'Not needed', 'Never; airway first']],
      rowSrc: ['hp158', 'hp159', 'cps07'], same: ['Keep the child calm with the caregiver and watch the airway closely.', ['hp158', 'hp159']],
      cues: [
        { q: 'Drooling, a muffled voice and leaning forward on her hands', ans: 'b', why: 'The swollen epiglottis makes swallowing hard, so saliva pools.' },
        { q: 'A seal-like barking cough at 0200 after two days of a cold', ans: 'a', why: 'Swelling below the vocal cords gives the bark.' },
        { q: 'Nebulized epinephrine for stridor at rest, then watching for it to come back', ans: 'a', why: 'The effect wears off, so stridor can return.' },
        { q: 'Keep the child calm on the caregiver’s lap', ans: 'both', why: 'Crying and fear narrow an already swollen airway.' },
        { q: 'No tongue depressor; emergency airway kit at the bedside', ans: 'b', why: 'Touching the throat can set off complete obstruction.' }] }
  ];
  function pair(id) { for (var i = 0; i < PAIRS.length; i++) if (PAIRS[i].id === id) return PAIRS[i]; return null; }

  // Intent lines: part of the case, like the stem. They say what happens if nothing changes and never name an option.
  var INTENT = {
    'pb1-q2': 'By tonight she is drowsier and harder to rouse, and the next labs are worse than these.',
    'mx5-q2': 'The scale keeps climbing each morning, and by the weekend he may be too short of breath to lie down.',
    'bc1-q2': 'Lunch is served as the tray arrived, and each mouthful meets the same swallow that failed her at breakfast.'
  };
  function intent(itemId) { return Object.prototype.hasOwnProperty.call(INTENT, itemId) ? INTENT[itemId] : ''; }

  /* ---------- Saved record ---------- */
  var DAY = /^\d{4}-\d{2}-\d{2}$/, ITEM = /^[A-Za-z0-9_-]{1,40}$/;
  function isRec(x) { return x !== null && typeof x === 'object' && !Array.isArray(x); }
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function clean(g) {
    var out = { v: 1, twins: {}, shift: null };
    if (!isRec(g)) return out;
    if (isRec(g.twins)) PAIRS.forEach(function (p) {
      var r = g.twins[p.id];
      if (isRec(r) && Number.isInteger(r.best) && r.best >= 0 && r.best <= p.cues.length && typeof r.d === 'string' && DAY.test(r.d)) out.twins[p.id] = { best: r.best, d: r.d };
    });
    if (isRec(g.shift) && typeof g.shift.d === 'string' && DAY.test(g.shift.d) && typeof g.shift.k === 'string' && ITEM.test(g.shift.k)) out.shift = { d: g.shift.d, k: g.shift.k };
    return out;
  }
  function ensure(st) { var s = clone(st || {}); s.guide = clean(s.guide); return s; }
  // A drill result. Keeps the best score and the day of the last run. Nothing else changes.
  function recordDrill(st, pairId, score, today) {
    var p = pair(pairId), s = ensure(st);
    if (!p || !DAY.test(String(today))) return s;
    var v = Math.max(0, Math.min(p.cues.length, score | 0)), prev = s.guide.twins[p.id];
    s.guide.twins[p.id] = { best: prev ? Math.max(prev.best, v) : v, d: today };
    return s;
  }
  function startShift(st, itemId, today) {
    var s = ensure(st);
    if (ITEM.test(String(itemId)) && DAY.test(String(today))) s.guide.shift = { d: today, k: itemId };
    return s;
  }
  // Today's shift event: the stored one if it was started today, otherwise the first candidate.
  // cands: item ids in priority order (due reviews, then spaced checks, then not yet answered).
  // isGone(id) (rc2, Gemini F3): true if that question was withdrawn or removed since; then today's event is replaced.
  // The started event is not required to be in cands, so an event already answered today is still found (and hidden).
  function shiftPick(st, cands, today, isGone) {
    var g = clean(st && st.guide), list = (cands || []).filter(function (k) { return !(isGone && isGone(k)); });
    if (g.shift && g.shift.d === today && !(isGone && isGone(g.shift.k))) return { k: g.shift.k, started: true };
    return list.length ? { k: list[0], started: false } : null;
  }

  var api = { SRC: SRC, KINGDOMS: KINGDOMS, CONDITIONS: CONDITIONS, SECTIONS: SECTIONS, PAIRS: PAIRS, INTENT: INTENT,
    kingdomOf: kingdomOf, kingdom: kingdom, needs: needs, stars: stars, summary: summary, scene: scene, emblem: emblem,
    pair: pair, intent: intent, clean: clean, ensure: ensure, recordDrill: recordDrill, startShift: startShift, shiftPick: shiftPick };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.GUIDE = api;
})(this);
