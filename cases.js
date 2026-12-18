/* NCLEX Shift v0.54-R1 — Sanitized Learner Case Bank (cases.js)
 * Clinical Draft — Human RN Verification Pending.
 * Author-only commercial metadata physically excluded at build time.
 */
(function (root) {
  var ARR = [
  {
    "id": "moc-c1",
    "version": "0.3",
    "status": "draft",
    "title": "Four clients at 0700",
    "client_need": "Management of Care",
    "activity": "MOC-05 Prioritize care by acuity; MOC-22 Organize workload",
    "patient": {
      "alias": "Mr. Ali and three others",
      "setting": "Adult med-surg unit, day shift",
      "one_liner": "Start-of-shift assignment of four clients; one is quietly deteriorating."
    },
    "timeline": [
      {
        "t": "0645",
        "kind": "note",
        "data": "Night nurse handoff for four clients."
      },
      {
        "t": "0645",
        "kind": "vitals",
        "data": "Mr. Reyes, 68, day 1 after hip replacement: BP 132/78, HR 84, RR 16, SpO2 96% room air, T 37.2 °C (99 °F), pain 5/10 on scheduled oral analgesic; his stated pain goal is 5/10.",
        "cue": "distractor"
      },
      {
        "t": "0645",
        "kind": "vitals",
        "data": "Ms. Tan, 72, COPD: SpO2 89% on 1 L nasal cannula; documented target range 88–92%; RR 20; speaking full sentences.",
        "cue": "distractor"
      },
      {
        "t": "0645",
        "kind": "vitals",
        "data": "Mr. Ali, 55, day 2 after bowel resection: new confusion overnight, T 38.6 °C (101.5 °F), HR 118, RR 26, BP 94/58 (baseline 128/80), urine 20 mL/h for 2 hours.",
        "cue": "relevant",
        "supports": [
          "h-sepsis"
        ]
      },
      {
        "t": "0645",
        "kind": "lab",
        "data": "Ms. Cruz, 45, type 2 diabetes: fasting glucose 182 mg/dL, scheduled insulin with breakfast at 0730, no symptoms.",
        "cue": "distractor"
      },
      {
        "t": "1100",
        "from_item": 6,
        "kind": "vitals",
        "data": "Mr. Ali after fluids and antibiotics per orders: BP 112/70, HR 104, urine 45 mL/h, still asking where he is."
      }
    ],
    "hypotheses": [
      {
        "id": "h-sepsis",
        "label": "Possible sepsis (infection source after abdominal surgery)",
        "urgency": "high"
      },
      {
        "id": "h-dehyd",
        "label": "Dehydration only",
        "urgency": "medium"
      }
    ],
    "board_tag": {
      "priority_rank": {
        "Mr. Ali": 1
      },
      "note": "Only rank 1 is scored; the order of the other three is defensible several ways."
    },
    "cards": [
      {
        "id": "mc-baseline",
        "topic": "Management of Care",
        "front": "A finding looks abnormal. How do you decide if it is a new problem?",
        "back": "Compare it with this client’s own baseline and documented targets. A value inside the client’s expected range is not the priority; a change from baseline is."
      },
      {
        "id": "mc-sepsis-cues",
        "topic": "Physiological Adaptation",
        "front": "After surgery: new confusion, fever, fast heart rate and falling blood pressure. What should you suspect and do?",
        "back": "Possible sepsis. Assess fully now and escalate with the trend (SBAR or rapid response per policy). Don’t wait for the next routine check."
      }
    ],
    "items": [
      {
        "id": "c1-q1",
        "cjmm": "Recognize cues",
        "type": "highlight",
        "cards": [
          "mc-sepsis-cues"
        ],
        "stem": "Night nurse report on Mr. Ali, day 2 after bowel resection. Highlight the findings that need follow-up.",
        "tokens": [
          "Slept poorly.",
          "Now asking where he is.",
          "Temperature 38.6 °C (101.5 °F).",
          "Heart rate 118.",
          "Respiratory rate 26.",
          "BP 94/58; baseline 128/80.",
          "Urine 20 mL/h for the last 2 hours.",
          "Abdominal dressing dry and intact.",
          "Wife visited at 2000."
        ],
        "key": [
          1,
          2,
          3,
          4,
          5,
          6
        ],
        "lens": {
          "decoder": "Findings that are new or abnormal for this client.",
          "tactic": "Highlight uses +/− scoring. Mark each finding that changes your plan; leave expected or neutral ones.",
          "frame": "Compare with baseline, then look for a cluster."
        },
        "why": "New confusion, fever, tachycardia, tachypnea, a BP well below baseline and low urine output form a pattern of possible sepsis. Poor sleep, a dry dressing and a visit don’t change the plan."
      },
      {
        "id": "c1-q2",
        "cjmm": "Analyze cues",
        "type": "matrix",
        "cards": [
          "mc-baseline"
        ],
        "stem": "Classify each finding at 0700.",
        "rows": [
          "Mr. Reyes: pain 5/10 on day 1 after hip replacement, on scheduled analgesic; his stated pain goal is 5/10",
          "Ms. Tan: SpO2 89% with a documented target of 88–92%",
          "Mr. Ali: BP 94/58, baseline 128/80",
          "Mr. Ali: urine 20 mL/h for 2 hours"
        ],
        "cols": [
          "Expected for this client",
          "New change needing follow-up"
        ],
        "key": [
          0,
          0,
          1,
          1
        ],
        "lens": {
          "decoder": "Expected for this client, not expected in general.",
          "tactic": "Grid, one answer per row, scored 0/1 per row. Judge each row against that client’s own baseline.",
          "frame": "Expected versus unexpected."
        },
        "why": "Moderate pain on day 1 with a pain plan and an SpO2 inside a documented COPD target are expected. A 34-point drop in systolic BP and low urine output for 2 hours are new and unexpected."
      },
      {
        "id": "c1-q3",
        "cjmm": "Prioritize hypotheses",
        "type": "dyad",
        "cards": [
          "mc-sepsis-cues"
        ],
        "stem": "Complete the sentence about Mr. Ali.",
        "before": "The nurse should suspect",
        "middle": "as shown by",
        "after": ".",
        "left": [
          "possible sepsis",
          "expected inflammation after surgery",
          "dehydration alone"
        ],
        "right": [
          "fever with low BP, fast heart rate and new confusion",
          "a heart rate above 100 with a dry mouth",
          "poor sleep overnight"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Name the problem, then the evidence that proves it.",
          "tactic": "Scored as a pair: both parts right or no point. Pick the cause first.",
          "frame": "The evidence must explain the cause you chose."
        },
        "why": "Fever plus hypotension, tachycardia and altered mentation after abdominal surgery points to possible sepsis. Expected inflammation after surgery doesn’t usually cause this cluster, and dehydration alone doesn’t explain the fever and new confusion."
      },
      {
        "id": "c1-q4",
        "cjmm": "Generate solutions",
        "type": "sata",
        "cards": [
          "mc-sepsis-cues"
        ],
        "stem": "Which actions are appropriate for Mr. Ali now? Select all that apply.",
        "options": [
          "Complete a focused assessment, including the abdomen and mental status",
          "Notify the provider or rapid response team with the vital-sign trend, using SBAR",
          "Anticipate orders for blood cultures, lactate, IV fluids and antibiotics",
          "Give the scheduled oral analgesic and reassess in an hour",
          "Ask the assistive staff to recheck his vital signs at the next 4-hour round"
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "What fits a deteriorating client right now.",
          "tactic": "Select all that apply uses +/− scoring. Judge each option on its own; check whether each option fits an unstable client.",
          "frame": "Unstable client: assess and escalate, don’t wait."
        },
        "why": "He needs an assessment and prompt escalation with the trend, and sepsis care is typically started quickly once ordered. Pain medication and routine 4-hour checks delay care for an unstable client."
      },
      {
        "id": "c1-q5",
        "cjmm": "Take action",
        "type": "single",
        "cards": [
          "mc-sepsis-cues"
        ],
        "stem": "The rapid response nurse is on the way to Mr. Ali. What should the nurse do now?",
        "options": [
          "Stay with Mr. Ali, recheck his vital signs and prepare for IV access and blood samples",
          "Give Ms. Cruz her 0730 insulin, then come back to Mr. Ali",
          "Ask the assistive staff to sit with him while you finish report on the others",
          "Chart the night’s findings first so the record is complete"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "\"Now\" means the action that protects the unstable client while help arrives.",
          "tactic": "Single answer, scored 0/1. Every option is something a nurse does; pick the one that fits this moment.",
          "frame": "Which action protects the unstable client in the next few minutes?"
        },
        "why": "A deteriorating client needs the nurse at the bedside, reassessing and preparing for the orders that are likely. Insulin for a stable client can be given by someone else or shortly after, assistive staff can’t assess, and charting can wait."
      },
      {
        "id": "c1-q6",
        "cjmm": "Evaluate outcomes",
        "type": "matrix",
        "cards": [
          "mc-sepsis-cues"
        ],
        "stem": "At 1100, after IV fluids and antibiotics per orders, classify each finding for Mr. Ali.",
        "rows": [
          "BP 112/70",
          "Heart rate 104",
          "Urine 45 mL/h",
          "Still asking where he is"
        ],
        "cols": [
          "Improving",
          "Not improving"
        ],
        "key": [
          0,
          0,
          0,
          1
        ],
        "lens": {
          "decoder": "Compare each finding with 0700.",
          "tactic": "Grid, scored 0/1 per row. Judge the trend, not whether the value is perfect.",
          "frame": "Evaluate against the earlier finding."
        },
        "why": "BP, heart rate and urine output are moving the right way. His confusion has not cleared yet, so it still needs reassessment and reporting."
      }
    ],
    "swipe_cards": [
      {
        "finding": "COPD client, SpO2 89% with a documented target of 88–92%",
        "answer": "expected",
        "rationale": "Inside the client’s own target range."
      },
      {
        "finding": "Day 2 after surgery, new confusion and BP 94/58 from 128/80",
        "answer": "emergency",
        "rationale": "A cluster suggesting poor perfusion; escalate now."
      }
    ],
    "audio_prompts": [
      {
        "question": "Post-op client: new confusion, fever, fast heart rate, falling BP. What do you suspect?",
        "answer": "Possible sepsis. Assess and escalate now."
      }
    ],
    "error_traps": [
      {
        "trap": "Choosing the client with the most abnormal-looking number (SpO2 89%) without checking the baseline",
        "error_type": "misread"
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Management and Professional Concepts (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Management of Care",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      7,
      15,
      51,
      70
    ]
  },
  {
    "id": "moc-c2",
    "version": "0.3",
    "status": "draft",
    "title": "Who does what today",
    "client_need": "Management of Care",
    "activity": "MOC-03 Delegate and supervise; MOC-24 Practice within legal scope",
    "patient": {
      "alias": "Six clients, one RN, one LPN, one assistive staff member",
      "setting": "Adult med-surg unit, short-staffed day shift",
      "one_liner": "Assign tasks within stated scope and keep what only the RN can do."
    },
    "policy_exhibit": "Rules for this case (state rules and facility policy vary; these are the rules here): LPNs may give scheduled oral and subcutaneous medications to stable clients, collect data and reinforce teaching. Assistive staff may take vital signs on stable clients, help with hygiene, ambulate stable clients and measure intake and output. Only RNs do admission assessments, initial teaching, care planning and evaluation of unstable or changing clients. All staff here are documented as competent in their listed tasks.",
    "timeline": [
      {
        "t": "0700",
        "kind": "note",
        "data": "Client 1: stable, walking with a walker after knee replacement."
      },
      {
        "t": "0700",
        "kind": "note",
        "data": "Client 2: new admission from the emergency department; chest pain resolved 1 hour ago.",
        "cue": "relevant"
      },
      {
        "t": "0700",
        "kind": "note",
        "data": "Client 3: stable; needs bath and linen change; intake and output ordered."
      },
      {
        "t": "0700",
        "kind": "note",
        "data": "Client 4: IV morphine given 15 minutes ago; now drowsy and drifts off mid-sentence, RR 12 (was 18 before the dose).",
        "cue": "relevant"
      },
      {
        "t": "0700",
        "kind": "note",
        "data": "Client 5: stable type 2 diabetes; scheduled 0900 subcutaneous insulin."
      },
      {
        "t": "0700",
        "kind": "note",
        "data": "Client 6: going home today on a new anticoagulant; needs discharge teaching."
      }
    ],
    "actions": [
      {
        "id": "a1",
        "text": "Admission assessment, Client 2",
        "scope": "RN"
      },
      {
        "id": "a2",
        "text": "Bath, linen change and I&O, Client 3",
        "scope": "AP"
      },
      {
        "id": "a3",
        "text": "Scheduled subcutaneous insulin, Client 5",
        "scope": "LPN"
      },
      {
        "id": "a4",
        "text": "Initial teaching on new anticoagulant, Client 6",
        "scope": "RN"
      },
      {
        "id": "a5",
        "text": "Ambulate Client 1",
        "scope": "AP"
      },
      {
        "id": "a6",
        "text": "Evaluate sedation and breathing, Client 4",
        "scope": "RN"
      }
    ],
    "cards": [
      {
        "id": "mc-rn-keeps",
        "topic": "Management of Care",
        "front": "Which parts of care does the RN keep instead of delegating?",
        "back": "Assessment, planning, evaluation and nursing judgment, including initial teaching and care of unstable or unpredictable clients. Tasks can be delegated; judgment can’t."
      },
      {
        "id": "mc-five-rights",
        "topic": "Management of Care",
        "front": "What are the five rights of delegation?",
        "back": "Right task, right circumstance, right person, right directions and communication, and right supervision and evaluation. The RN stays accountable for the decision to delegate."
      }
    ],
    "items": [
      {
        "id": "c2-q1",
        "cjmm": "Recognize cues",
        "type": "highlight",
        "cards": [
          "mc-rn-keeps"
        ],
        "stem": "Highlight the clients whose condition is unstable or unpredictable right now.",
        "tokens": [
          "Client 1: stable, walking with a walker after knee replacement.",
          "Client 2: new admission from the emergency department; chest pain resolved 1 hour ago.",
          "Client 3: stable; needs bath and linen change.",
          "Client 4: IV morphine 15 minutes ago; drifts off mid-sentence, RR 12 (was 18).",
          "Client 5: stable; scheduled 0900 subcutaneous insulin.",
          "Client 6: going home today on a new anticoagulant."
        ],
        "key": [
          1,
          3
        ],
        "lens": {
          "decoder": "Unstable or unpredictable, not just busy or complex.",
          "tactic": "Highlight uses +/− scoring. Mark only clients whose status could change quickly.",
          "frame": "Stable and predictable can be delegated; unstable stays with the RN."
        },
        "why": "A new admission after chest pain has an outcome that isn’t yet predictable, and a client who is drowsy soon after IV morphine needs RN evaluation. Client 6 needs RN teaching but is not unstable."
      },
      {
        "id": "c2-q2",
        "cjmm": "Analyze cues",
        "type": "matrix",
        "cards": [
          "mc-rn-keeps",
          "mc-five-rights"
        ],
        "stem": "Using the rules for this case, who is the most appropriate person for each task?",
        "rows": [
          "Admission assessment, Client 2",
          "Bath and linen change, Client 3",
          "Scheduled subcutaneous insulin, Client 5",
          "Initial teaching on the new anticoagulant, Client 6",
          "Ambulate Client 1"
        ],
        "cols": [
          "RN",
          "LPN",
          "Assistive staff"
        ],
        "key": [
          0,
          2,
          1,
          0,
          2
        ],
        "lens": {
          "decoder": "Match each task to the role the stated rules allow, using staff well.",
          "tactic": "Grid, one answer per row, scored 0/1 per row. Use the case’s rules, not a rule from memory.",
          "frame": "Assign within scope; the RN keeps assessment, teaching and evaluation."
        },
        "why": "Admission assessment and initial teaching need RN judgment. Under these rules the LPN can give scheduled insulin to a stable client, and assistive staff can bathe and ambulate stable clients."
      },
      {
        "id": "c2-q3",
        "cjmm": "Prioritize hypotheses",
        "type": "single",
        "cards": [
          "mc-rn-keeps"
        ],
        "stem": "Client 4 drifts off mid-sentence, RR 12 (was 18), 15 minutes after IV morphine. Which concern is most important?",
        "options": [
          "Opioid-related respiratory depression",
          "Fall risk when he next gets up",
          "Constipation from the opioid",
          "Pain returning later in the shift"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "The most dangerous problem, now.",
          "tactic": "Single answer, scored 0/1. All four may be real; choose the one that threatens breathing.",
          "frame": "Airway and breathing first."
        },
        "why": "Increasing sedation with a respiratory rate that dropped from 18 to 12 soon after IV morphine suggests developing respiratory depression, which can be life-threatening. The nurse first tries to arouse the client and rechecks breathing; if the rate falls below 12, further opioid is held and the provider notified. The others matter but are not immediate."
      },
      {
        "id": "c2-q4",
        "cjmm": "Generate solutions",
        "type": "selectN",
        "n": 2,
        "cards": [
          "mc-rn-keeps"
        ],
        "stem": "Select 2 tasks the RN should keep rather than delegate.",
        "options": [
          "Evaluate Client 4’s sedation level and breathing",
          "Measure and record Client 3’s intake and output",
          "Take Client 1’s routine vital signs",
          "Complete Client 2’s admission assessment",
          "Help Client 6 pack belongings"
        ],
        "key": [
          0,
          3
        ],
        "lens": {
          "decoder": "Exactly two, and both need RN judgment.",
          "tactic": "Select N is scored 0/1 per target. Pick exactly two; a wrong pick costs nothing extra.",
          "frame": "Assessment and evaluation stay with the RN."
        },
        "why": "Evaluating a client after an opioid and completing an admission assessment both require RN judgment. Measuring intake and output, routine vital signs on a stable client and helping with belongings can be delegated under these rules."
      },
      {
        "id": "c2-q5",
        "cjmm": "Take action",
        "type": "dyad",
        "cards": [
          "mc-five-rights"
        ],
        "stem": "Complete the delegation to the assistive staff member.",
        "before": "When asking for Client 1’s vital signs, the RN gives",
        "middle": "because",
        "after": ".",
        "left": [
          "specific values to report right away",
          "a reminder to use the electronic thermometer",
          "permission to adjust the walker height"
        ],
        "right": [
          "clear directions and reporting limits are part of safe delegation",
          "accountability passes to the assistive staff member",
          "assistive staff interpret the results"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "What to say when you delegate, and why.",
          "tactic": "Scored as a pair: both parts right or no point.",
          "frame": "Right directions and communication; the RN stays accountable."
        },
        "why": "The delegatee needs clear instructions, including which values to report at once. Accountability for the decision to delegate stays with the RN, and interpretation stays with licensed staff."
      },
      {
        "id": "c2-q6",
        "cjmm": "Evaluate outcomes",
        "type": "sata",
        "cards": [
          "mc-five-rights"
        ],
        "stem": "At 1100, which observations show the plan for who does what is working? Select all that apply.",
        "options": [
          "Assistive staff report Client 1’s BP of 168/94 right away, as instructed",
          "The LPN documents Client 5’s insulin and the glucose check as ordered",
          "Assistive staff say Client 4 \"seemed fine\" without taking vital signs",
          "Client 6 can name bleeding signs to report after the RN’s teaching",
          "The LPN completed Client 2’s admission assessment because the RN was busy"
        ],
        "key": [
          0,
          1,
          3
        ],
        "lens": {
          "decoder": "Signs the right person did the right task and reported back.",
          "tactic": "Select all that apply uses +/− scoring. Judge each option on its own.",
          "frame": "Supervise and evaluate: follow-through and reporting."
        },
        "why": "Prompt reporting, completed and documented tasks within scope, and a client who can teach back show the plan working. An unmeasured \"seemed fine\" and an out-of-scope admission assessment show it failing."
      }
    ],
    "error_traps": [
      {
        "trap": "Using LPN scope from memory instead of the case’s stated rules",
        "error_type": "format"
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Management and Professional Concepts (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Management of Care",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      7
    ]
  },
  {
    "id": "moc-c3",
    "version": "0.3",
    "status": "draft",
    "title": "A signed form is not enough",
    "client_need": "Management of Care",
    "activity": "MOC-11 Verify education and consent; MOC-10 Equitable access",
    "patient": {
      "alias": "Mrs. Santos",
      "age": 64,
      "setting": "Pre-procedure area",
      "one_liner": "Scheduled laparoscopic gallbladder removal; signed form, but she can’t explain a key risk."
    },
    "timeline": [
      {
        "t": "0745",
        "kind": "note",
        "data": "Surgeon explained the procedure in English.",
        "cue": "relevant"
      },
      {
        "t": "0745",
        "kind": "note",
        "data": "Preferred language: Tagalog; speaks limited English. A family member usually interprets.",
        "cue": "relevant"
      },
      {
        "t": "0815",
        "kind": "med",
        "data": "Morphine 2 mg IV for pain 7/10.",
        "cue": "relevant"
      },
      {
        "t": "0840",
        "kind": "note",
        "data": "Consent form signed.",
        "cue": "relevant"
      },
      {
        "t": "0900",
        "kind": "note",
        "data": "Client: \"I signed, but I don’t know why they might need to cut my belly open.\"",
        "cue": "relevant"
      }
    ],
    "cards": [
      {
        "id": "mc-consent-roles",
        "topic": "Management of Care",
        "front": "Informed consent: who explains, and what does the nurse do?",
        "back": "The provider doing the procedure explains it, its risks and alternatives. The nurse witnesses the signature, checks the client understands, and stops the process and tells the provider if the client doesn’t."
      },
      {
        "id": "mc-interpreter",
        "topic": "Management of Care",
        "front": "A client with limited English is about to consent. Who interprets?",
        "back": "A professional interpreter, in person or remotely. Family and friends should not interpret, because of confidentiality, conflicts of interest and the risk of inaccurate information."
      }
    ],
    "items": [
      {
        "id": "c3-q1",
        "cjmm": "Recognize cues",
        "type": "highlight",
        "cards": [
          "mc-consent-roles",
          "mc-interpreter"
        ],
        "stem": "Highlight the entries that raise a concern about Mrs. Santos’s consent.",
        "tokens": [
          "0745 Surgeon explained the procedure in English.",
          "Preferred language: Tagalog; speaks limited English. A family member usually interprets.",
          "0815 Morphine 2 mg IV for pain; consent form signed at 0840.",
          "0900 Client: \"I signed, but I don’t know why they might need to cut my belly open.\"",
          "Nothing by mouth since midnight, as ordered.",
          "IV site clean and patent.",
          "No known allergies."
        ],
        "key": [
          0,
          1,
          2,
          3
        ],
        "lens": {
          "decoder": "Anything that makes the consent less than informed or voluntary.",
          "tactic": "Highlight uses +/− scoring. Leave routine pre-procedure facts unmarked.",
          "frame": "Informed: understood, competent, voluntary."
        },
        "why": "An English-only explanation for a Tagalog-preferring client, signing after an IV opioid, and her own statement all question whether consent is informed. NPO status, the IV site and allergies are routine."
      },
      {
        "id": "c3-q2",
        "cjmm": "Analyze cues",
        "type": "matrix",
        "cards": [
          "mc-consent-roles"
        ],
        "stem": "Classify each finding.",
        "rows": [
          "The surgeon personally explained the procedure",
          "The explanation was in English with no qualified interpreter",
          "The form was signed after an IV opioid",
          "She can’t explain why the surgery might become open",
          "She is an adult with no known cognitive impairment"
        ],
        "cols": [
          "Supports valid consent",
          "Raises a concern"
        ],
        "key": [
          0,
          1,
          1,
          1,
          0
        ],
        "lens": {
          "decoder": "Sort supporting facts from problems.",
          "tactic": "Grid, scored 0/1 per row. Each row stands alone.",
          "frame": "A signature is evidence, not proof of understanding."
        },
        "why": "The right person explained and she is a competent adult, which supports consent. Language access, recent sedation and her inability to explain a key risk are all concerns."
      },
      {
        "id": "c3-q3",
        "cjmm": "Prioritize hypotheses",
        "type": "dyad",
        "cards": [
          "mc-consent-roles"
        ],
        "stem": "Complete the sentence.",
        "before": "The main problem is that her consent may not be",
        "middle": "because",
        "after": ".",
        "left": [
          "informed",
          "documented",
          "required"
        ],
        "right": [
          "she can’t explain a key risk and may have been impaired when signing",
          "the form has no witness signature",
          "she has been NPO since midnight"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "What kind of consent problem, and the evidence.",
          "tactic": "Scored as a pair: both parts right or no point. Decide the problem first.",
          "frame": "Informed consent needs understanding, capacity and voluntariness."
        },
        "why": "The form exists and the procedure needs consent, so the problem is that it may not be informed: she cannot explain a key risk, and she signed soon after an opioid."
      },
      {
        "id": "c3-q4",
        "cjmm": "Generate solutions",
        "type": "sata",
        "cards": [
          "mc-consent-roles",
          "mc-interpreter"
        ],
        "stem": "What should the nurse do? Select all that apply.",
        "options": [
          "Tell the surgeon that she has questions and may not have understood",
          "Request a qualified medical interpreter for the discussion",
          "Explain the risk of changing to open surgery yourself and have her re-sign",
          "Hold the transfer to the procedure until the surgeon addresses her questions",
          "Ask the family member to translate the form",
          "Document her statement and who was notified"
        ],
        "key": [
          0,
          1,
          3,
          5
        ],
        "lens": {
          "decoder": "Actions within the nurse’s role that protect informed consent.",
          "tactic": "Select all that apply uses +/− scoring. Check each option against the nurse’s role.",
          "frame": "Advocate: stop, notify, get the right resources."
        },
        "why": "The nurse advocates by notifying the surgeon, arranging a qualified interpreter, pausing the procedure and documenting. Explaining surgical risks belongs to the surgeon, and a family member is not a qualified interpreter for consent."
      },
      {
        "id": "c3-q5",
        "cjmm": "Take action",
        "type": "single",
        "cards": [
          "mc-consent-roles"
        ],
        "stem": "The surgeon says, \"She signed. Just send her in.\" What is the nurse’s best response?",
        "options": [
          "\"The form is signed and witnessed, so I’ll send her and note her question in the chart.\"",
          "\"She can’t explain the open-surgery risk and heard it in English. Please explain it again with an interpreter first.\"",
          "\"I’ll explain the open-surgery risk to her myself and have her sign a new form.\"",
          "\"Her daughter usually interprets, so I’ll ask her to explain it on the way.\""
        ],
        "key": [
          1
        ],
        "lens": {
          "decoder": "Advocacy, stated clearly to the provider.",
          "tactic": "Single answer, scored 0/1. Choose the response that protects the client and names the facts.",
          "frame": "Advocate with specifics; escalate if it’s still unresolved."
        },
        "why": "The nurse states the specific concern and asks the surgeon to explain again with an interpreter. Sending her with a charted question, the nurse explaining surgical risks, or relying on family on the way all leave consent uninformed. If the surgeon still refuses, the nurse follows the chain of command."
      },
      {
        "id": "c3-q6",
        "cjmm": "Evaluate outcomes",
        "type": "sata",
        "cards": [
          "mc-interpreter"
        ],
        "stem": "Which findings show the consent concern is resolved? Select all that apply.",
        "options": [
          "With a qualified interpreter, she explains in her own words why the surgery might become open",
          "Through the interpreter, she asks questions and the surgeon answers them",
          "She re-signs the consent form while she is still drowsy from the morphine",
          "The nurse documents the discussion, the interpreter used and her understanding",
          "Her daughter tells the nurse that her mother agrees to the surgery"
        ],
        "key": [
          0,
          1,
          3
        ],
        "lens": {
          "decoder": "Evidence of the client’s own understanding.",
          "tactic": "Select all that apply uses +/− scoring.",
          "frame": "Teach-back from the client, not agreement from others."
        },
        "why": "Her own explanation through a qualified interpreter, answered questions and clear documentation show informed consent. A drowsy signature or family agreement does not."
      }
    ],
    "error_traps": [
      {
        "trap": "Treating a signed form as valid consent",
        "error_type": "content"
      },
      {
        "trap": "Choosing to explain surgical risks yourself",
        "error_type": "content"
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Management and Professional Concepts (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Management of Care",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      5,
      6,
      15
    ]
  },
  {
    "id": "moc-c4",
    "version": "0.3",
    "status": "draft",
    "title": "Who gets to know",
    "client_need": "Management of Care",
    "activity": "MOC-15 Privacy and confidentiality; MOC-19 Use technology and policy",
    "patient": {
      "alias": "Mr. Bautista",
      "age": 50,
      "setting": "Adult medical unit",
      "one_liner": "New cancer diagnosis he hasn’t shared with his wider family; several requests for his information."
    },
    "policy_exhibit": "Rules for this case: US HIPAA applies. Unit policy: information by phone only to people the client has named, after they give the client’s chosen password. Staff may access a record only when their job requires it.",
    "timeline": [
      {
        "t": "0900",
        "kind": "note",
        "data": "Caller says he is the client’s brother and asks for the biopsy results. He doesn’t know the password.",
        "cue": "relevant"
      },
      {
        "t": "0930",
        "kind": "note",
        "data": "Client, with his wife present, says: \"You can tell her everything.\""
      },
      {
        "t": "1000",
        "kind": "note",
        "data": "A nurse from another unit asks to read his chart because she is his neighbor.",
        "cue": "relevant"
      },
      {
        "t": "1030",
        "kind": "note",
        "data": "The staff group chat shows a photo of the assignment board with client names.",
        "cue": "relevant"
      },
      {
        "t": "1100",
        "kind": "note",
        "data": "The dietitian reviews his chart to plan meals."
      },
      {
        "t": "1130",
        "kind": "note",
        "data": "Client asks for a copy of his own results."
      }
    ],
    "cards": [
      {
        "id": "mc-need-to-know",
        "topic": "Management of Care",
        "front": "When may a staff member open a client’s record?",
        "back": "Only when their job for that client requires it, within the access their role allows. Curiosity, friendship or being a neighbor is never a reason."
      },
      {
        "id": "mc-family-info",
        "topic": "Management of Care",
        "front": "Under HIPAA, when can you discuss a client’s care with family at the bedside?",
        "back": "When the client agrees, or is given the chance to object and doesn’t. Follow the client’s wishes and your facility’s verification policy."
      }
    ],
    "items": [
      {
        "id": "c4-q1",
        "cjmm": "Recognize cues",
        "type": "highlight",
        "cards": [
          "mc-need-to-know"
        ],
        "stem": "Highlight the events that are privacy risks.",
        "tokens": [
          "A caller says he is the client’s brother and asks for the biopsy results; he doesn’t know the password.",
          "With his wife present, the client says: \"You can tell her everything.\"",
          "A nurse from another unit asks to read the chart because she is his neighbor.",
          "The staff group chat shows a photo of the assignment board with client names.",
          "The dietitian reviews the chart to plan meals.",
          "The client asks for a copy of his own results."
        ],
        "key": [
          0,
          2,
          3
        ],
        "lens": {
          "decoder": "Requests or actions that could expose his information without permission or need.",
          "tactic": "Highlight uses +/− scoring. Leave lawful, needed uses unmarked.",
          "frame": "Need to know, and the client’s permission."
        },
        "why": "An unverified caller, a nurse with no job reason, and a photo of names in a chat all risk disclosure. The client’s own permission, the dietitian’s care role and his request for his own records are permitted."
      },
      {
        "id": "c4-q2",
        "cjmm": "Analyze cues",
        "type": "matrix",
        "cards": [
          "mc-need-to-know",
          "mc-family-info"
        ],
        "stem": "Under the rules for this case, classify each action.",
        "rows": [
          "Discussing results with his wife at the bedside after he agrees",
          "Giving results to the phone caller",
          "The neighbor nurse reading the chart",
          "The dietitian reviewing the chart for meal planning",
          "Posting the assignment board photo"
        ],
        "cols": [
          "Permitted",
          "Not permitted"
        ],
        "key": [
          0,
          1,
          1,
          0,
          1
        ],
        "lens": {
          "decoder": "Permitted under the stated rules, not \"nice to do\".",
          "tactic": "Grid, scored 0/1 per row.",
          "frame": "Treatment need or client permission makes it permitted."
        },
        "why": "The client agreed to share with his wife, and the dietitian needs the record for care. The caller isn’t verified, the neighbor has no job reason, and the photo exposes many clients."
      },
      {
        "id": "c4-q3",
        "cjmm": "Prioritize hypotheses",
        "type": "dyad",
        "cards": [
          "mc-need-to-know"
        ],
        "stem": "Complete the sentence about the neighbor nurse.",
        "before": "Reading the chart would be a breach because",
        "middle": ", and the risk is that",
        "after": ".",
        "left": [
          "her job does not require access",
          "she works on another unit",
          "he has not signed a release"
        ],
        "right": [
          "his diagnosis could reach people he hasn’t told",
          "his bill will increase",
          "his treatment plan will change"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Why it’s a breach, and what harm follows.",
          "tactic": "Scored as a pair: both parts right or no point.",
          "frame": "Need to know decides access, not unit or friendship."
        },
        "why": "Access depends on a job need, not on which unit she works on. The harm is disclosure of a diagnosis he chose not to share yet."
      },
      {
        "id": "c4-q4",
        "cjmm": "Generate solutions",
        "type": "sata",
        "cards": [
          "mc-family-info"
        ],
        "stem": "How should the nurse handle the phone call? Select all that apply.",
        "options": [
          "Explain that you can’t share information, and offer to pass a message to the client",
          "Follow the unit’s password process before sharing anything",
          "Give the results, because a brother counts as next of kin and can be told",
          "Ask the client whom he wants information shared with, and document it",
          "Read the results to him quietly so that no one nearby can overhear"
        ],
        "key": [
          0,
          1,
          3
        ],
        "lens": {
          "decoder": "Respect privacy while staying helpful.",
          "tactic": "Select all that apply uses +/− scoring.",
          "frame": "Be helpful, but only inside privacy rules."
        },
        "why": "Without the password the caller gets no information, but a message can be passed on. Asking the client and documenting his wishes prevents the next problem. Being family does not override his privacy."
      },
      {
        "id": "c4-q5",
        "cjmm": "Take action",
        "type": "single",
        "cards": [
          "mc-need-to-know"
        ],
        "stem": "The nurse sees the assignment-board photo in the staff group chat. What is the nurse’s best action?",
        "options": [
          "Ask for the photo to be deleted and report it per the facility’s privacy policy",
          "Leave it, since the chat only includes staff who work on the unit",
          "Forward the photo to the manager in a new chat so she can deal with it",
          "Reply in the chat asking who posted it and why it was shared"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "Stop the exposure and use the proper channel.",
          "tactic": "Single answer, scored 0/1.",
          "frame": "First stop more exposure, then use the official route."
        },
        "why": "Removing the image limits further exposure, and reporting lets the privacy officer act. A staff-only chat is still not an approved channel, and forwarding the photo spreads it further."
      },
      {
        "id": "c4-q6",
        "cjmm": "Evaluate outcomes",
        "type": "matrix",
        "cards": [
          "mc-need-to-know"
        ],
        "stem": "After a privacy refresher, classify each statement by a new nurse.",
        "rows": [
          "\"I log out every time I leave the workstation.\"",
          "\"I can look at my cousin’s chart if I don’t tell anyone.\"",
          "\"I discuss clients only in private areas, with people involved in their care.\"",
          "\"Personal group chats are fine for client details if only staff are in them.\""
        ],
        "cols": [
          "Shows understanding",
          "Needs more teaching"
        ],
        "key": [
          0,
          1,
          0,
          1
        ],
        "lens": {
          "decoder": "Which statements are safe practice.",
          "tactic": "Grid, scored 0/1 per row.",
          "frame": "Need to know and approved channels."
        },
        "why": "Logging out and discussing care only in private with the care team are correct. Looking without a job reason, or sharing in unapproved chats, needs more teaching."
      }
    ],
    "error_traps": [
      {
        "trap": "Assuming family members are automatically entitled to information",
        "error_type": "content"
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Management and Professional Concepts (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Management of Care",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      6
    ]
  },
  {
    "id": "moc-c5",
    "version": "0.3",
    "status": "draft",
    "title": "Her wishes, her chart",
    "client_need": "Management of Care",
    "activity": "MOC-09 Advance directives; MOC-04 Advocate for client rights; MOC-20 Ethical dilemmas",
    "patient": {
      "alias": "Ms. Garcia",
      "age": 82,
      "setting": "Adult medical unit",
      "one_liner": "Heart failure admission; says she never wants a breathing tube, but her chart says full code."
    },
    "timeline": [
      {
        "t": "1400",
        "kind": "note",
        "data": "Alert and oriented to person, place, time and situation; provider documents she has decision-making capacity."
      },
      {
        "t": "1400",
        "kind": "note",
        "data": "States: \"I don’t want a breathing tube, ever.\"",
        "cue": "relevant"
      },
      {
        "t": "1400",
        "kind": "note",
        "data": "Advance directive: no copy in the chart; client says her daughter has it.",
        "cue": "relevant"
      },
      {
        "t": "1400",
        "kind": "order",
        "data": "Code status order: full code.",
        "cue": "relevant"
      },
      {
        "t": "1400",
        "kind": "note",
        "data": "Daughter named as health care proxy."
      },
      {
        "t": "1400",
        "kind": "vitals",
        "data": "SpO2 93% on 2 L nasal cannula; RR 20."
      },
      {
        "t": "1600",
        "from_item": 5,
        "kind": "note",
        "data": "Daughter: \"As her proxy, I’m telling you to do everything.\"",
        "cue": "relevant"
      }
    ],
    "cards": [
      {
        "id": "mc-capacity-first",
        "topic": "Management of Care",
        "front": "A client has capacity and disagrees with her health care proxy. Whose decision guides care?",
        "back": "The client’s. A proxy decides only when the client can’t, and then according to the client’s known wishes."
      },
      {
        "id": "mc-ad-not-order",
        "topic": "Management of Care",
        "front": "A client’s living will declines intubation, but the chart says full code. What fixes it?",
        "back": "A provider’s code-status order after discussing it with the client. The nurse reports the mismatch, gets the directive into the chart and documents the client’s words; the nurse doesn’t change the order."
      }
    ],
    "items": [
      {
        "id": "c5-q1",
        "cjmm": "Recognize cues",
        "type": "highlight",
        "cards": [
          "mc-ad-not-order"
        ],
        "stem": "Highlight the admission findings that need follow-up.",
        "tokens": [
          "Alert and oriented to person, place, time and situation; provider documents she has decision-making capacity.",
          "States: \"I don’t want a breathing tube, ever.\"",
          "Advance directive: no copy in the chart; her daughter has it.",
          "Code status order: full code.",
          "Daughter named as health care proxy.",
          "Likes tea with breakfast.",
          "SpO2 93% on 2 L nasal cannula."
        ],
        "key": [
          1,
          2,
          3
        ],
        "lens": {
          "decoder": "Findings that don’t line up with each other.",
          "tactic": "Highlight uses +/− scoring. Mark the mismatch, not every fact.",
          "frame": "Do her stated wishes, her documents and her orders agree?"
        },
        "why": "Her stated wish, the missing directive and a full-code order don’t agree, so they need follow-up. Her orientation and the proxy are important context, and her oxygen level is stable on 2 L."
      },
      {
        "id": "c5-q2",
        "cjmm": "Analyze cues",
        "type": "matrix",
        "cards": [
          "mc-capacity-first"
        ],
        "stem": "In each situation, who makes the decision?",
        "rows": [
          "She is alert, has capacity and declines intubation",
          "She later becomes unresponsive and intubation is being considered",
          "While she has capacity, she changes her mind and wants full treatment",
          "Her daughter disagrees while she still has capacity"
        ],
        "cols": [
          "Ms. Garcia",
          "Health care proxy, using her known wishes"
        ],
        "key": [
          0,
          1,
          0,
          0
        ],
        "lens": {
          "decoder": "Does the client have capacity right now?",
          "tactic": "Grid, scored 0/1 per row.",
          "frame": "Capacity first; the proxy steps in only when the client can’t decide."
        },
        "why": "While she has capacity her own current choices guide care, even if they change or her daughter disagrees. The proxy decides only if she can’t, guided by her known wishes."
      },
      {
        "id": "c5-q3",
        "cjmm": "Prioritize hypotheses",
        "type": "single",
        "cards": [
          "mc-ad-not-order"
        ],
        "stem": "What is the priority problem?",
        "options": [
          "The code-status order doesn’t match her stated wishes",
          "Her daughter is upset",
          "Her SpO2 is 93% on 2 L",
          "She may not understand her heart failure diagnosis"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "The problem that could cause harm if it isn’t fixed.",
          "tactic": "Single answer, scored 0/1.",
          "frame": "Which problem could lead to care she didn’t choose?"
        },
        "why": "If she arrests, a full-code order could lead to intubation she has refused. The daughter’s distress matters but comes second, her oxygenation is stable, and there is no sign she misunderstands her diagnosis."
      },
      {
        "id": "c5-q4",
        "cjmm": "Generate solutions",
        "type": "sata",
        "cards": [
          "mc-ad-not-order"
        ],
        "stem": "What should the nurse do? Select all that apply.",
        "options": [
          "Ask her daughter to bring a copy of the advance directive for the chart",
          "Tell the provider about her stated wishes and the full-code order so code status can be discussed and ordered",
          "Change the code status in the chart to \"do not intubate\"",
          "Document her statements in her own words",
          "Tell her daughter that, as proxy, she has no say at all in her mother’s care",
          "Suggest a family meeting, and an ethics consult or (with the provider) a palliative care consult if conflict continues"
        ],
        "key": [
          0,
          1,
          3,
          5
        ],
        "lens": {
          "decoder": "Actions within nursing’s role that line up wishes, documents and orders.",
          "tactic": "Select all that apply uses +/− scoring. Check each option against the nurse’s role.",
          "frame": "Stay inside the nurse’s role: advocate and communicate."
        },
        "why": "Getting the directive into the chart, notifying the provider, documenting her words and offering support resources all advocate for her. Code status needs a provider order, and dismissing the daughter is neither accurate nor therapeutic."
      },
      {
        "id": "c5-q5",
        "cjmm": "Take action",
        "type": "single",
        "cards": [
          "mc-capacity-first"
        ],
        "stem": "Her daughter says, \"As her proxy, I’m telling you to do everything.\" What is the nurse’s best response?",
        "options": [
          "\"Her provider has found she can decide for herself, so her choices guide care now. Can I set up a talk with all of you?\"",
          "\"You’re her health care proxy, so I’ll let the provider know right away that you want everything done.\"",
          "\"Family can’t override a living will, so her written directive stands no matter what you decide.\"",
          "\"This is a private matter between you and your mother, so I’ll give you both some time alone to talk.\""
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "Accurate and therapeutic at the same time.",
          "tactic": "Single answer, scored 0/1. Rule out responses that are wrong, blunt or avoidant.",
          "frame": "Capacity first, then open a path for discussion."
        },
        "why": "This explains the proxy’s role accurately, rests on the provider’s capacity finding and offers a next step. Passing on the daughter’s wishes as a decision would override a capable client, the blunt reply shuts down communication, and leaving them alone leaves the conflict unresolved."
      },
      {
        "id": "c5-q6",
        "cjmm": "Evaluate outcomes",
        "type": "sata",
        "cards": [
          "mc-ad-not-order",
          "mc-capacity-first"
        ],
        "stem": "Which findings show the issue is resolved? Select all that apply.",
        "options": [
          "The provider writes a code-status order after talking with her",
          "A copy of her advance directive is in the chart",
          "She can say that declining intubation doesn’t mean declining other treatment, such as oxygen and medicines",
          "Her daughter says, \"I’ll go along so I don’t upset the staff.\"",
          "The chart still shows full code and no one has discussed it with her"
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "Evidence that her wishes are documented, ordered and understood.",
          "tactic": "Select all that apply uses +/− scoring.",
          "frame": "Wishes, documents and orders now match."
        },
        "why": "A matching order, the directive in the chart and her own understanding show resolution. Reluctant compliance from her daughter and an unchanged full-code order do not."
      }
    ],
    "error_traps": [
      {
        "trap": "Following the proxy while the client still has capacity",
        "error_type": "content"
      },
      {
        "trap": "Changing code status without a provider order",
        "error_type": "content"
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Management and Professional Concepts (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Management of Care",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      6
    ]
  },
  {
    "id": "moc-c7",
    "stage": "new-draft",
    "version": "0.1",
    "status": "draft",
    "title": "That dose looks wrong",
    "client_need": "Management of Care",
    "activity": "MOC: verify and clarify orders; MOC-24 Practice within legal scope; MOC-04 Advocate for client rights",
    "patient": {
      "alias": "Mr. Haddad",
      "setting": "Adult med-surg unit, day 1 after hip surgery",
      "one_liner": "Eighty-two, takes no opioids at home, and a new order lets IV morphine repeat every hour."
    },
    "policy_exhibit": "Rules for this case : if a prescriber doesn’t respond within 30 minutes about an order you won’t give as written, page once more; if there is still no answer, tell the charge nurse; the charge nurse contacts the attending physician; if it is still unresolved, notify the nursing supervisor.",
    "timeline": [
      {
        "t": "1300",
        "kind": "note",
        "data": "Day 1 after hip surgery. Pain 7/10 at rest. Takes no opioids at home.",
        "cue": "relevant"
      },
      {
        "t": "1300",
        "kind": "vitals",
        "data": "BP 138/76, HR 84, RR 16, SpO2 96% on room air. Alert and oriented."
      },
      {
        "t": "1300",
        "kind": "note",
        "data": "History: obstructive sleep apnea, uses CPAP at night. Weight 60 kg.",
        "cue": "relevant"
      },
      {
        "t": "1300",
        "kind": "labs",
        "data": "Creatinine 1.9 mg/dL; eGFR 34 mL/min/1.73 m² (low).",
        "cue": "relevant"
      },
      {
        "t": "1310",
        "kind": "order",
        "data": "New order: morphine 10 mg IV every 1 hour as needed for pain.",
        "cue": "relevant"
      }
    ],
    "cards": [
      {
        "id": "mc-clarify",
        "topic": "Management of Care",
        "front": "An order looks unsafe for your client. What do you do?",
        "back": "Don’t give it, in full or in part, and don’t change it yourself. Contact the prescriber with the client data behind your concern; the pharmacist can help review it. If it isn’t resolved, use the chain of command and pursue it to resolution. Document the provider notified, the time and the response, objectively."
      },
      {
        "id": "ph-morphine-older",
        "topic": "Pharmacological and Parenteral Therapies",
        "front": "IV morphine for an older client: what does the label stress?",
        "back": "Respiratory depression is the chief risk in older adults. Start at the low end of the dose range and titrate slowly, start lower than normal in kidney impairment, and watch most closely when starting or after a dose increase."
      }
    ],
    "items": [
      {
        "id": "m7-q1",
        "cjmm": "Recognize cues",
        "type": "highlight",
        "cards": [
          "ph-morphine-older"
        ],
        "stem": "Highlight the findings that make this order a concern for Mr. Haddad.",
        "tokens": [
          "Age 82.",
          "Takes no opioids at home.",
          "BP 138/76, HR 84.",
          "Obstructive sleep apnea; uses CPAP at night.",
          "eGFR 34 (low).",
          "Alert and oriented.",
          "Order: morphine 10 mg IV every 1 hour as needed."
        ],
        "key": [
          0,
          1,
          3,
          4,
          6
        ],
        "lens": {
          "decoder": "Findings that raise the risk of this drug at this dose and frequency.",
          "tactic": "Highlight uses +/− scoring. Leave normal findings unmarked.",
          "frame": "Who is this client, and what does the order allow?"
        },
        "why": "Older age, no recent opioid use, sleep apnea and reduced kidney function all raise the risk of respiratory depression, and the order lets doses repeat every hour. His vital signs and alertness are normal right now."
      },
      {
        "id": "m7-q2",
        "cjmm": "Analyze cues",
        "type": "dyad",
        "cards": [
          "ph-morphine-older"
        ],
        "stem": "Complete the sentence.",
        "before": "As written, the order puts Mr. Haddad at risk for",
        "middle": "because",
        "after": ".",
        "left": [
          "respiratory depression and oversedation",
          "opioid withdrawal",
          "uncontrolled high blood pressure"
        ],
        "right": [
          "IV doses could repeat every hour in an older client with low kidney function and sleep apnea",
          "he takes opioids at home",
          "his blood pressure is 138/76"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Name the risk, then the cues that prove it.",
          "tactic": "Scored as a pair: both parts right or no point.",
          "frame": "The label’s chief risk in older adults."
        },
        "why": "The morphine label names respiratory depression as the chief risk in older adults and advises starting lower in kidney impairment. Hourly repeat doses add up quickly."
      },
      {
        "id": "m7-q3",
        "cjmm": "Prioritize hypotheses",
        "type": "single",
        "cards": [
          "mc-clarify"
        ],
        "stem": "His pain is 7/10 and the order is active. What does the nurse do first?",
        "options": [
          "Hold the dose and contact the prescriber to clarify the order",
          "Give 5 mg instead and recheck in an hour",
          "Give 10 mg as ordered and monitor closely",
          "Leave a note for the next shift to clarify it"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "One first action, within the nurse’s role.",
          "tactic": "Single answer, scored 0/1.",
          "frame": "You can’t change an order yourself, and you don’t give one you believe is unsafe."
        },
        "why": "The nurse clarifies an order of concern with the prescriber before giving it. Giving a reduced dose is changing the order without authority, giving it as written ignores the safety concern, and passing it to the next shift delays his pain relief and safety."
      },
      {
        "id": "m7-q4",
        "cjmm": "Generate solutions",
        "type": "sata",
        "cards": [
          "mc-clarify"
        ],
        "stem": "While you wait for a safe order, which actions fit? Select all that apply.",
        "options": [
          "Give the prescriber his age, weight, kidney function, sleep apnea and pain score",
          "Ask the pharmacist to review the order",
          "Offer non-drug comfort measures, such as repositioning, and reassess his pain",
          "Change the order to every 4 hours yourself",
          "Ask another nurse to give the dose"
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "Actions that get a safe order and keep him comfortable meanwhile.",
          "tactic": "Select all that apply uses +/− scoring.",
          "frame": "Clarify, collaborate, comfort; never rewrite the order."
        },
        "why": "Clear client data helps the prescriber decide, the pharmacist is a useful second check, and comfort measures help while you wait. Nurses can’t change an order, and handing it to another nurse doesn’t make it safe."
      },
      {
        "id": "m7-q5",
        "cjmm": "Take action",
        "type": "ordered",
        "cards": [
          "mc-clarify"
        ],
        "stem": "Thirty minutes pass with no call back. Using this unit’s escalation policy, put the next steps in order.",
        "options": [
          "Tell the charge nurse",
          "Page the prescriber once more",
          "Notify the nursing supervisor if it is still unresolved",
          "The charge nurse contacts the attending physician"
        ],
        "key": [
          1,
          0,
          3,
          2
        ],
        "lens": {
          "decoder": "Every step, in the order the policy sets.",
          "tactic": "Put-in-order is all or nothing. Use the case’s policy, not one from memory.",
          "frame": "Pursue a safety concern to resolution through the chain of command."
        },
        "why": "The policy for this case: page once more, then the charge nurse, who contacts the attending; the nursing supervisor is next if it is still unresolved. Facilities set their own chain of command, so always follow the one you are given."
      },
      {
        "id": "m7-q6",
        "cjmm": "Evaluate outcomes",
        "type": "cloze",
        "cards": [
          "mc-clarify"
        ],
        "stem": "Review the chart entries. Is each one appropriate?",
        "head": [
          "Entry",
          "Appropriate?"
        ],
        "rows": [
          {
            "label": "1345: Morphine 10 mg IV every 1 hour held. Dr. Lee paged about age 82, eGFR 34 and sleep apnea; no response."
          },
          {
            "label": "1400: Dr. Lee was careless with this order."
          },
          {
            "label": "1415: Charge nurse R. Diaz informed per unit policy."
          },
          {
            "label": "1430: Dr. Patel (attending) changed the order to morphine 2 mg IV every 4 hours as needed; order read back and confirmed."
          }
        ],
        "blanks": [
          [
            "Appropriate",
            "Not appropriate"
          ],
          [
            "Appropriate",
            "Not appropriate"
          ],
          [
            "Appropriate",
            "Not appropriate"
          ],
          [
            "Appropriate",
            "Not appropriate"
          ]
        ],
        "key": [
          0,
          1,
          0,
          0
        ],
        "lens": {
          "decoder": "One judgment per entry.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Objective, timely and complete; no blame."
        },
        "why": "Good entries state the facts: what was held, who was contacted, when, and the response. Blaming a colleague in the chart is not objective documentation."
      }
    ],
    "error_traps": [
      {
        "trap": "Giving a reduced dose on your own judgment",
        "error_type": "content"
      },
      {
        "trap": "Ranking the escalation steps from memory instead of the stated policy",
        "error_type": "format"
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Pharmacology (CC-BY 4.0) & FDA DailyMed Prescribing Information",
        "license": "CC-BY 4.0 / Public domain"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Management of Care",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      20
    ]
  },
  {
    "id": "moc-c6",
    "stage": "new-draft",
    "version": "0.1",
    "status": "draft",
    "title": "Moving to step-down",
    "client_need": "Management of Care",
    "activity": "MOC: handoff and transfer of care; MOC-03 Collaborate with the interprofessional team; MOC-16 Continuity of care",
    "patient": {
      "alias": "Ms. Okafor",
      "setting": "Adult med-surg unit, day 2 after bowel resection",
      "one_liner": "Sixty-seven, a new fast irregular heart rate this morning, and you are giving report before she moves to step-down."
    },
    "policy_exhibit": "Rules for this case (transfer policies vary by facility; this is the policy here): give a verbal report to the receiving nurse before the client moves; the receiving nurse reads back the key points and asks questions; a client on cardiac monitoring travels on a portable monitor with an RN; document the transfer time, who received report and the client’s condition.",
    "timeline": [
      {
        "t": "0700",
        "kind": "vitals",
        "data": "BP 128/76, HR 88 regular, RR 16, SpO2 96% on room air, T 37.2 °C."
      },
      {
        "t": "0600",
        "kind": "labs",
        "data": "Potassium 3.4 mEq/L (reference 3.5–5.0).",
        "cue": "relevant"
      },
      {
        "t": "0700",
        "kind": "note",
        "data": "NG tube to low suction, 150 mL this shift. NPO, IV fluids running. Incision clean and dry. Walked in the hall at 0800. Daughter visited and brought flowers."
      },
      {
        "t": "1030",
        "kind": "vitals",
        "data": "HR 132 irregular, BP 104/66, RR 20, SpO2 95% on room air. Says her heart is racing.",
        "cue": "relevant"
      },
      {
        "t": "1040",
        "kind": "order",
        "data": "12-lead ECG read by the provider as atrial fibrillation with a rapid rate. Transfer to step-down for continuous cardiac monitoring.",
        "cue": "relevant"
      },
      {
        "t": "1040",
        "kind": "note",
        "data": "Allergy: penicillin (rash). Code status: full code. Last medications given at 0900 per the MAR."
      }
    ],
    "cards": [
      {
        "id": "mc-handoff",
        "topic": "Management of Care",
        "front": "Handing off a client: what must the receiver hear, and how do you know they got it?",
        "back": "Lead with how sick the client is and what changed. Include allergies, code status, medications with times, dated labs and vital signs, a to-do list and what to do if things change. Give report face to face where you can, leave time for questions, and have the receiver read back the key points."
      },
      {
        "id": "mc-sbar",
        "topic": "Management of Care",
        "front": "SBAR: what goes in each part?",
        "back": "Situation: who the client is and why you are calling or handing off, with current vital signs. Background: relevant history such as diagnosis, code status, key labs and allergies. Assessment: your findings and what you think is happening. Recommendation: what you need the other person to do. New orders are repeated back."
      }
    ],
    "items": [
      {
        "id": "m6-q1",
        "cjmm": "Recognize cues",
        "type": "highlight",
        "cards": [
          "mc-handoff"
        ],
        "stem": "Highlight the findings the step-down nurse must hear in your report.",
        "tokens": [
          "HR 132 irregular since 1030.",
          "BP 104/66 (128/76 at 0700).",
          "Potassium 3.4 at 0600.",
          "NG tube to low suction, 150 mL this shift.",
          "Daughter brought flowers.",
          "Penicillin allergy (rash).",
          "Full code.",
          "Walked in the hall at 0800."
        ],
        "key": [
          0,
          1,
          2,
          3,
          5,
          6
        ],
        "lens": {
          "decoder": "What the next nurse needs to care for her safely.",
          "tactic": "Highlight uses +/− scoring. Leave social details unmarked.",
          "frame": "Severity, what changed, and the essentials: labs, allergies, code status."
        },
        "why": "The new rhythm and lower blood pressure are why she is moving. A dated low potassium, the NG losses, her allergy and code status are standard handoff content. Flowers and an earlier walk don’t change her care on the new unit."
      },
      {
        "id": "m6-q2",
        "cjmm": "Analyze cues",
        "type": "dyad",
        "cards": [
          "mc-handoff"
        ],
        "stem": "Complete the sentence.",
        "before": "The first thing to tell the step-down nurse is",
        "middle": "because",
        "after": ".",
        "left": [
          "her new fast irregular heart rate with a lower blood pressure",
          "the amount of NG drainage",
          "that she walked in the hall this morning"
        ],
        "right": [
          "it is the new, unstable finding and the reason for the transfer",
          "it is the largest number in her notes",
          "she will want to walk again later"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Name what leads the report, then why.",
          "tactic": "Scored as a pair: both parts right or no point.",
          "frame": "Illness severity first."
        },
        "why": "A handoff opens with how sick the client is and what has changed. Her new rhythm and blood-pressure drop are why she needs continuous monitoring, so the receiver hears them first."
      },
      {
        "id": "m6-q3",
        "cjmm": "Prioritize hypotheses",
        "type": "matrix",
        "cards": [
          "mc-handoff"
        ],
        "stem": "Sort each item for your report.",
        "rows": [
          "HR 132 irregular, BP 104/66",
          "Potassium 3.4 at 0600",
          "Medication times from the MAR",
          "Penicillin allergy",
          "Full code",
          "Daughter brought flowers"
        ],
        "cols": [
          "Must hand off",
          "Can be left out"
        ],
        "key": [
          0,
          0,
          0,
          0,
          0,
          1
        ],
        "lens": {
          "decoder": "One decision per item.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "The standard handoff content list."
        },
        "why": "Current vital signs, dated labs, medications, allergies and code status are all on the minimum handoff list. A visitor’s flowers are not."
      },
      {
        "id": "m6-q4",
        "cjmm": "Generate solutions",
        "type": "drag",
        "cards": [
          "mc-sbar"
        ],
        "stem": "Build your report in SBAR order. Not every phrase is used.",
        "parts": [
          "S:",
          0,
          "B:",
          1,
          "A:",
          2,
          "R:",
          3
        ],
        "bank": [
          "Ms. Okafor, 67, transferring now for new atrial fibrillation with a rapid rate; HR 132, BP 104/66.",
          "Day 2 after bowel resection; NG to low suction; potassium 3.4 at 0600; penicillin allergy; full code.",
          "Rate 128–136 since 1030 and she feels her heart racing; incision clean.",
          "Please recheck her vital signs on arrival and follow up the potassium with the provider.",
          "Her daughter visited this morning.",
          "I think she will be fine."
        ],
        "key": [
          0,
          1,
          2,
          3
        ],
        "lens": {
          "decoder": "Situation, background, assessment, recommendation.",
          "tactic": "Drag-and-drop scores 0/1 per space; a phrase fits once.",
          "frame": "Structure keeps the key points from getting lost."
        },
        "why": "Situation states who and why with current vital signs, background gives the history, labs, allergy and code status, assessment gives your findings, and the recommendation says what you need next. “I think she will be fine” is not an assessment, and the visit doesn’t belong in report."
      },
      {
        "id": "m6-q5",
        "cjmm": "Take action",
        "type": "ordered",
        "cards": [
          "mc-handoff"
        ],
        "stem": "Using this unit’s transfer policy, put the steps in order.",
        "options": [
          "Move her on a portable cardiac monitor with an RN",
          "Give a verbal SBAR report to the step-down nurse",
          "Document the transfer time, who took report and her condition",
          "The step-down nurse reads back the key points and asks questions"
        ],
        "key": [
          1,
          3,
          0,
          2
        ],
        "lens": {
          "decoder": "Every step, in the order the policy sets.",
          "tactic": "Put-in-order is all or nothing. Use the case’s policy.",
          "frame": "Report and read-back before the move."
        },
        "why": "The policy for this case: report first, then the receiver reads back and asks questions, then she moves on a monitor with an RN, then you document. Facilities set their own transfer steps, so follow the one you are given."
      },
      {
        "id": "m6-q6",
        "cjmm": "Evaluate outcomes",
        "type": "cloze",
        "cards": [
          "mc-handoff"
        ],
        "stem": "The step-down nurse reads back your report. Is each point correct?",
        "head": [
          "Read-back",
          "Correct?"
        ],
        "rows": [
          {
            "label": "New atrial fibrillation with a fast rate; last HR 132, BP 104/66."
          },
          {
            "label": "Potassium 4.3 this morning."
          },
          {
            "label": "No known allergies."
          },
          {
            "label": "Full code."
          }
        ],
        "blanks": [
          [
            "Correct",
            "Needs correcting"
          ],
          [
            "Correct",
            "Needs correcting"
          ],
          [
            "Correct",
            "Needs correcting"
          ],
          [
            "Correct",
            "Needs correcting"
          ]
        ],
        "key": [
          0,
          1,
          1,
          0
        ],
        "lens": {
          "decoder": "One judgment per line.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "The read-back is where errors get caught."
        },
        "why": "Her potassium was 3.4, not 4.3, and she has a penicillin allergy. Correcting the read-back before she moves is the point of asking for it."
      }
    ],
    "error_traps": [
      {
        "trap": "Opening report with routine details before the unstable finding",
        "error_type": "content"
      },
      {
        "trap": "Skipping or not listening to the read-back",
        "error_type": "content"
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Pharmacology (CC-BY 4.0) & FDA DailyMed Prescribing Information",
        "license": "CC-BY 4.0 / Public domain"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Management of Care",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      7
    ]
  },
  {
    "id": "moc-c10",
    "stage": "new-draft",
    "version": "0.1",
    "status": "draft",
    "title": "What the aide reported",
    "client_need": "Management of Care",
    "activity": "MOC: supervise delegated care; MOC-06 Assignment, delegation and supervision; MOC-03 Collaborate with the interprofessional team",
    "patient": {
      "alias": "Mr. Bauer",
      "setting": "Adult med-surg unit, day 2 of treatment for pneumonia",
      "one_liner": "Seventy-four and stable at your 0800 assessment; the assistive personnel’s 1000 report says otherwise."
    },
    "policy_exhibit": "Your directions to the assistive personnel (AP) at 0900: take 1000 vital signs on Rooms 4, 5 and 6. Tell me right away if SpO2 is below 92%, systolic BP is below 100 or above 160, HR is above 110, RR is above 24, or temperature is 38.0 °C or higher. Tell me about any change in how a client looks or acts.",
    "timeline": [
      {
        "t": "0800",
        "kind": "note",
        "data": "Your assessment: Mr. Bauer alert and oriented, SpO2 95% on room air, RR 18, lungs with crackles in the right base. Rooms 5 and 6 also stable."
      },
      {
        "t": "0900",
        "kind": "note",
        "data": "You delegate the 1000 vital signs to the AP, who is checked off on vital signs, and plan to check in with the AP at 1015."
      },
      {
        "t": "1000",
        "kind": "note",
        "data": "A family meeting for another client runs until 1040. You miss the 1015 check-in.",
        "cue": "relevant"
      },
      {
        "t": "1045",
        "kind": "note",
        "data": "The AP hands you all three sets of 1000 vital signs together, with comments.",
        "cue": "relevant"
      }
    ],
    "cards": [
      {
        "id": "mc-supervise",
        "topic": "Management of Care",
        "front": "You delegated a task. What stays with you?",
        "back": "Accountability for the client. You monitor the delegated task, follow up with the delegatee and the client afterwards, and give feedback. The delegatee reports any change in the client to you. If the client’s condition changes, you reassess the client and whether the delegation still fits; clinical judgment and assessment stay with the nurse."
      },
      {
        "id": "mc-five-rights",
        "topic": "Management of Care",
        "front": "Five rights of delegation?",
        "back": "Right task, right circumstance (the client is stable), right person (the delegatee has the skills), right directions and communication (including what to report and when), right supervision and evaluation (monitoring, follow-up and feedback)."
      }
    ],
    "items": [
      {
        "id": "m10-q1",
        "cjmm": "Recognize cues",
        "type": "highlightTable",
        "cards": [
          "mc-supervise"
        ],
        "stem": "Highlight what in the AP’s report needs you now, using the directions you gave.",
        "head": [
          "Check",
          "Room 4 Mr. Bauer",
          "Room 5 Ms. Cho",
          "Room 6 Mr. Diaz"
        ],
        "rows": [
          {
            "label": "BP",
            "cells": [
              "128/78",
              "136/84",
              "152/90"
            ]
          },
          {
            "label": "HR",
            "cells": [
              "102",
              "78",
              "88"
            ]
          },
          {
            "label": "RR",
            "cells": [
              "22",
              "16",
              "18"
            ]
          },
          {
            "label": "SpO₂",
            "cells": [
              "90% on room air",
              "97%",
              "95%"
            ]
          },
          {
            "label": "Temperature",
            "cells": [
              "37.9 °C",
              "36.8 °C",
              "37.1 °C"
            ]
          },
          {
            "label": "AP’s comment",
            "cells": [
              "“Asked me twice what day it is.”",
              "“Wants to walk later.”",
              "None"
            ]
          }
        ],
        "key": [
          9,
          15
        ],
        "lens": {
          "decoder": "Measure each value against the limits you set, and read the comments.",
          "tactic": "Highlight in a table uses +/− scoring.",
          "frame": "Your own directions are the checklist."
        },
        "why": "His SpO2 of 90% is below the 92% you set, and asking the date twice is a change in how he acts, which you also asked to hear about. His other numbers are inside your limits, though you will look at them when you assess him. Rooms 5 and 6 are within the limits."
      },
      {
        "id": "m10-q2",
        "cjmm": "Analyze cues",
        "type": "dyad",
        "cards": [
          "mc-supervise"
        ],
        "stem": "Complete the sentence.",
        "before": "Mr. Bauer may have",
        "middle": ", because",
        "after": ".",
        "left": [
          "worsening oxygenation that needs a nurse’s assessment",
          "normal day-2 tiredness",
          "anxiety about going home"
        ],
        "right": [
          "his SpO2 is below your limit and he is newly confused",
          "his blood pressure is within range",
          "he slept poorly"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Name the concern, then the cues behind it.",
          "tactic": "Scored as a pair: both parts right or no point.",
          "frame": "Two changes from your 0800 baseline."
        },
        "why": "At 0800 he was oriented with an SpO2 of 95%. Low oxygen saturation with new confusion is a change that needs your own assessment now."
      },
      {
        "id": "m10-q3",
        "cjmm": "Prioritize hypotheses",
        "type": "single",
        "cards": [
          "mc-supervise"
        ],
        "stem": "What does the nurse do first?",
        "options": [
          "Go and assess Mr. Bauer yourself",
          "Ask the AP to recheck his SpO2 in 15 minutes",
          "Call the provider with the AP’s numbers",
          "Chart the AP’s values and finish your medication pass"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "One first action, by the nurse.",
          "tactic": "Single answer, scored 0/1.",
          "frame": "A change in condition comes back to the nurse."
        },
        "why": "When a delegated client’s condition changes, the nurse reassesses the client. Asking the AP to recheck hands judgment to someone who can’t use it, calling first gives the provider secondhand data, and charting delays care."
      },
      {
        "id": "m10-q4",
        "cjmm": "Generate solutions",
        "type": "matrix",
        "cards": [
          "mc-five-rights"
        ],
        "stem": "For the rest of the shift, who does each task?",
        "rows": [
          "Reassess Mr. Bauer’s breathing and mental status",
          "Decide how often Mr. Bauer’s vital signs are checked",
          "1400 vital signs for Ms. Cho and Mr. Diaz",
          "Help Ms. Cho walk in the hall",
          "Bed bath for Mr. Diaz"
        ],
        "cols": [
          "RN keeps",
          "AP continues"
        ],
        "key": [
          0,
          0,
          1,
          1,
          1
        ],
        "lens": {
          "decoder": "One decision per task.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Judgment stays with the RN; routine care for stable clients can go to the AP."
        },
        "why": "Assessing Mr. Bauer and deciding how closely to monitor him need nursing judgment. Ms. Cho and Mr. Diaz are still stable, so their routine vital signs, walking and hygiene stay with the AP."
      },
      {
        "id": "m10-q5",
        "cjmm": "Take action",
        "type": "sata",
        "cards": [
          "mc-supervise"
        ],
        "stem": "After you have assessed Mr. Bauer, which follow-up actions fit? Select all that apply.",
        "options": [
          "Tell the AP that a value outside your limits must be reported right away, not with the rest",
          "Thank the AP for reporting his confusion",
          "Document your assessment of Mr. Bauer, the time and any provider notification",
          "Ask the AP to chart a mental-status assessment of Mr. Bauer",
          "Report the AP to the nurse manager for a written warning"
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "Feedback, follow-up and documentation.",
          "tactic": "Select all that apply uses +/− scoring.",
          "frame": "Supervision includes feedback on what went well and what didn’t."
        },
        "why": "Clear feedback covers both the late report and the useful observation, and your own assessment goes in your documentation. Assessing mental status isn’t the AP’s role, and one late report calls for feedback, not discipline."
      },
      {
        "id": "m10-q6",
        "cjmm": "Evaluate outcomes",
        "type": "matrix",
        "cards": [
          "mc-five-rights"
        ],
        "stem": "Looking back at this morning, was each right of delegation met?",
        "rows": [
          "Right task: vital signs for clients stable at 0800",
          "Right person: the AP is checked off on vital signs",
          "Right directions and communication: you gave limits and when to report",
          "Right supervision and evaluation: your 1015 check-in"
        ],
        "cols": [
          "Met",
          "Not met"
        ],
        "key": [
          0,
          0,
          0,
          1
        ],
        "lens": {
          "decoder": "One judgment per right.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "The rights are the nurse’s checklist too."
        },
        "why": "The task, the person and your directions were right. Supervision slipped: the planned check-in was missed, so a value below your limit reached you 45 minutes late. The AP should also have reported it right away, which is why your feedback matters."
      }
    ],
    "error_traps": [
      {
        "trap": "Asking the AP to recheck instead of assessing the client yourself",
        "error_type": "content"
      },
      {
        "trap": "Giving no feedback, or only negative feedback, to the AP",
        "error_type": "content"
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Pharmacology (CC-BY 4.0) & FDA DailyMed Prescribing Information",
        "license": "CC-BY 4.0 / Public domain"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Management of Care",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      7
    ]
  },
  {
    "id": "moc-c9",
    "stage": "new-draft",
    "version": "0.1",
    "status": "draft",
    "title": "The wrong patient",
    "client_need": "Management of Care",
    "activity": "MOC: report errors and contribute to quality improvement; MOC-20 Performance improvement; MOC-24 Practice within legal scope; SIPC: error prevention",
    "patient": {
      "alias": "Mr. Hall",
      "setting": "Adult med-surg unit, Beds 1 and 2",
      "one_liner": "At 0830 you realise the metformin you gave Mr. Hall in Bed 2 was ordered for Mr. Hale in Bed 1."
    },
    "policy_exhibit": "Rules for this case (policies vary by facility; this is the policy here): after a medication error, assess the client first, then notify the provider of the error and the client’s condition. Radiology protocol: tell the radiologist before the scan about any metformin given in the past 48 hours; the radiologist decides whether the scan goes ahead. The provider and nurse tell the client about the error. Complete an incident report: it is confidential, so don’t copy it into the chart or mention it there. Chart the facts of what happened to the client.",
    "timeline": [
      {
        "t": "0800",
        "kind": "note",
        "data": "Medication pass interrupted three times. The barcode scanner on your cart is out of service, so wristbands are checked by eye.",
        "cue": "relevant"
      },
      {
        "t": "0800",
        "kind": "note",
        "data": "Metformin 500 mg by mouth given to Mr. Hall, Bed 2. It is ordered for Mr. Hale, Bed 1.",
        "cue": "relevant"
      },
      {
        "t": "0800",
        "kind": "note",
        "data": "Mr. Hall, 66, Bed 2: cellulitis of the left leg; no history of diabetes. eGFR 42 mL/min/1.73 m² (low). CT of the abdomen with IV contrast booked for 1300 today.",
        "cue": "relevant"
      },
      {
        "t": "0800",
        "kind": "note",
        "data": "Mr. Hale, 71, Bed 1: type 2 diabetes; his 0800 metformin was not given. Ate all of his breakfast."
      },
      {
        "t": "0830",
        "kind": "vitals",
        "data": "Mr. Hall: BP 124/76, HR 80, RR 16, alert, says he feels fine."
      }
    ],
    "cards": [
      {
        "id": "mc-med-error",
        "topic": "Management of Care",
        "front": "You find you gave a medication in error. What happens next?",
        "back": "Assess the client first and keep watching them. Notify the provider of the error and the client’s condition, follow agency policy on reporting, and complete an incident report. Chart the facts of what was given and the client’s condition, with who you notified, when and their response. Never alter or delete what is already charted."
      },
      {
        "id": "mc-just-culture",
        "topic": "Management of Care",
        "front": "Just culture: what does a review look for after an error?",
        "back": "The processes and systems that made the error possible, not just the person. Simple human error is answered by fixing the system; an at-risk choice by coaching; reckless disregard of risk by remedial or disciplinary action. Reporting errors and near misses lets the cause be found and fixed."
      }
    ],
    "items": [
      {
        "id": "m9-q1",
        "cjmm": "Recognize cues",
        "type": "highlight",
        "cards": [
          "mc-med-error"
        ],
        "stem": "Highlight the findings that matter for the two clients now.",
        "tokens": [
          "Metformin 500 mg given to Mr. Hall at 0800.",
          "Mr. Hall has no history of diabetes.",
          "Mr. Hall’s eGFR is 42 (low).",
          "Mr. Hall has a CT with IV contrast at 1300.",
          "Mr. Hall likes the blinds open.",
          "Mr. Hale’s 0800 metformin was not given.",
          "Mr. Hale ate all of his breakfast."
        ],
        "key": [
          0,
          1,
          2,
          3,
          5
        ],
        "lens": {
          "decoder": "What changes the plan for either client today.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Two clients are affected: one got the drug, one missed it."
        },
        "why": "Mr. Hall received a drug that isn’t his, has reduced kidney function and is due for IV contrast today, which the radiology protocol says the radiologist must know about. Mr. Hale missed his dose. The blinds and breakfast don’t change either plan."
      },
      {
        "id": "m9-q2",
        "cjmm": "Analyze cues",
        "type": "dyad",
        "cards": [
          "mc-med-error"
        ],
        "stem": "Complete the sentence.",
        "before": "For Mr. Hall, the error matters today because",
        "middle": ", so",
        "after": ".",
        "left": [
          "he got metformin, has low kidney function and is due for IV contrast",
          "one dose of any drug is always harmless",
          "he has diabetes"
        ],
        "right": [
          "the radiologist needs to know before the scan, per protocol",
          "nothing needs to change",
          "he should get a second dose"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "The concern, then what follows from it.",
          "tactic": "Scored as a pair: both parts right or no point.",
          "frame": "Use the case’s radiology protocol."
        },
        "why": "The protocol asks for the radiologist to be told about metformin in the past 48 hours, and his kidney function is already reduced. He doesn’t have diabetes, and the error isn’t corrected by giving more."
      },
      {
        "id": "m9-q3",
        "cjmm": "Prioritize hypotheses",
        "type": "single",
        "cards": [
          "mc-med-error"
        ],
        "stem": "What does the nurse do first?",
        "options": [
          "Assess Mr. Hall",
          "Complete the incident report",
          "Call radiology to cancel the CT",
          "Give Mr. Hale his metformin"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "One first action.",
          "tactic": "Single answer, scored 0/1.",
          "frame": "The client who received the wrong drug comes first."
        },
        "why": "After an error the first concern is the client who received the drug, so you assess him, then notify the provider with that information. The report comes after the client is safe, the radiologist decides about the scan, and Mr. Hale’s missed dose goes to his provider rather than being given late on your own."
      },
      {
        "id": "m9-q4",
        "cjmm": "Generate solutions",
        "type": "sata",
        "cards": [
          "mc-med-error"
        ],
        "stem": "Which actions fit next? Select all that apply.",
        "options": [
          "Notify Mr. Hall’s provider of the error and his assessment",
          "Tell the radiologist about the metformin before the scan",
          "Notify Mr. Hale’s provider that his 0800 dose was missed",
          "Tell Mr. Hall about the error, with his provider, per policy",
          "Wait to see whether Mr. Hall has symptoms before telling anyone",
          "Give Mr. Hale a double dose at noon to catch up"
        ],
        "key": [
          0,
          1,
          2,
          3
        ],
        "lens": {
          "decoder": "Notification and disclosure, for both clients.",
          "tactic": "Select all that apply uses +/− scoring.",
          "frame": "Follow the case’s policy."
        },
        "why": "Both providers and the radiologist need to know, and the policy says the client is told. Waiting for symptoms delays care and hides the error, and a doubled dose is a new error."
      },
      {
        "id": "m9-q5",
        "cjmm": "Take action",
        "type": "matrix",
        "cards": [
          "mc-med-error"
        ],
        "stem": "Should each entry go in Mr. Hall’s chart?",
        "rows": [
          "0800: metformin 500 mg by mouth given; not ordered for this client",
          "0830: BP 124/76, HR 80, alert, says he feels fine",
          "0840: Dr. Shah notified of the error and his condition; plan to recheck at 1000",
          "Incident report completed",
          "Error happened because the nurse was rushed"
        ],
        "cols": [
          "Write in the chart",
          "Don’t write in the chart"
        ],
        "key": [
          0,
          0,
          0,
          1,
          1
        ],
        "lens": {
          "decoder": "One decision per entry.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Facts about the client go in the chart; the report and blame don’t."
        },
        "why": "The chart records what he received, his condition and who was notified, when and their response. Under this case’s policy the incident report is confidential and isn’t mentioned in the chart, and guesses about cause don’t belong there either."
      },
      {
        "id": "m9-q6",
        "cjmm": "Evaluate outcomes",
        "type": "sata",
        "cards": [
          "mc-just-culture"
        ],
        "stem": "A just-culture review looks at what made this error possible. Which factors would it examine? Select all that apply.",
        "options": [
          "Clients with similar names in neighbouring beds",
          "A barcode scanner that was out of service",
          "Three interruptions during the medication pass",
          "Mr. Hall didn’t question the pill",
          "The nurse is careless"
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "System and process factors.",
          "tactic": "Select all that apply uses +/− scoring.",
          "frame": "Fix the system that let a simple human error through."
        },
        "why": "Similar names, a broken scanner and interruptions are system conditions that a review can change. Blaming the client or labelling the nurse doesn’t prevent the next error."
      }
    ],
    "error_traps": [
      {
        "trap": "Writing “incident report filed” in the chart",
        "error_type": "content"
      },
      {
        "trap": "Not reporting because no harm is seen yet",
        "error_type": "content"
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Management and Professional Concepts (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Management of Care",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      6
    ]
  },
  {
    "id": "moc-c8",
    "stage": "new-draft",
    "version": "0.1",
    "status": "draft",
    "title": "Home on Friday",
    "client_need": "Management of Care",
    "activity": "MOC: discharge planning and referrals; MOC-07 Case management; MOC-03 Collaborate with the interprofessional team; MOC-22 Referrals",
    "patient": {
      "alias": "Mrs. Lindqvist",
      "setting": "Orthopaedic unit, day 3 after hip fracture repair",
      "one_liner": "Seventy-nine, lives alone, goes home Friday with a walker and a new anticoagulant."
    },
    "policy_exhibit": "Discharge medication list (signed by the provider): CONTINUE amlodipine 5 mg by mouth daily; CONTINUE calcium with vitamin D daily; START the new anticoagulant as ordered; STOP ibuprofen (taken at home for back pain).",
    "timeline": [
      {
        "t": "Day 3",
        "kind": "note",
        "data": "Lives alone in a second-floor flat: 14 stairs, no lift. Daughter lives 2 hours away and visits at weekends. Throw rugs in the hallway. Reads labels with a magnifier. Enjoys crossword puzzles.",
        "cue": "relevant"
      },
      {
        "t": "Day 3",
        "kind": "note",
        "data": "Physical therapy note: walks 60 m with a walker and one person helping; has not yet practised stairs.",
        "cue": "relevant"
      },
      {
        "t": "Day 3",
        "kind": "vitals",
        "data": "BP 132/78, HR 76, pain 3/10 on oral analgesic."
      },
      {
        "t": "Day 3",
        "kind": "note",
        "data": "New anticoagulant started for clot prevention after surgery; to continue at home.",
        "cue": "relevant"
      }
    ],
    "cards": [
      {
        "id": "mc-discharge-team",
        "topic": "Management of Care",
        "front": "Discharge planning: who owns what?",
        "back": "The case manager or discharge planner arranges services and equipment, the social worker links the client to community support, the physical therapist plans mobility care, the occupational therapist plans for daily activities and independence, and the nurse judges readiness, teaches and makes sure resources are in place before discharge."
      },
      {
        "id": "mc-teach-back",
        "topic": "Management of Care",
        "front": "How do you check that teaching worked?",
        "back": "Teach-back: ask the client to explain in their own words, or to show you. “Do you understand?” is not teach-back. If the explanation is wrong, teach it again a different way and ask again."
      },
      {
        "id": "ph-anticoag-home",
        "topic": "Pharmacological and Parenteral Therapies",
        "front": "Going home on an anticoagulant: what does the client report?",
        "back": "Unusual bleeding or bruising, nosebleeds, bleeding gums, red or dark brown urine, red or black stools, and any fall. Avoid aspirin and other NSAIDs unless the provider says otherwise."
      }
    ],
    "items": [
      {
        "id": "m8-q1",
        "cjmm": "Recognize cues",
        "type": "highlight",
        "cards": [
          "mc-discharge-team"
        ],
        "stem": "Highlight the barriers to a safe discharge.",
        "tokens": [
          "Lives alone.",
          "Second-floor flat, 14 stairs, no lift.",
          "Daughter lives 2 hours away.",
          "Reads labels with a magnifier.",
          "Throw rugs in the hallway.",
          "Enjoys crossword puzzles.",
          "Hasn’t practised stairs with the walker.",
          "Pain 3/10 on oral analgesic."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4,
          6
        ],
        "lens": {
          "decoder": "What makes going home harder or less safe.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Picture her first evening home alone."
        },
        "why": "Living alone, stairs she hasn’t practised, distant family, poor vision for labels and loose rugs all stand between her and a safe discharge. Her pain is controlled, and crosswords are a strength, not a barrier."
      },
      {
        "id": "m8-q2",
        "cjmm": "Analyze cues",
        "type": "dyad",
        "cards": [
          "ph-anticoag-home"
        ],
        "stem": "Complete the sentence.",
        "before": "Her greatest risk at home is",
        "middle": ", made more serious because",
        "after": ".",
        "left": [
          "a fall",
          "high blood pressure",
          "boredom"
        ],
        "right": [
          "she takes a new anticoagulant",
          "she enjoys puzzles",
          "her pain is 3/10"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "The risk, then what raises the stakes.",
          "tactic": "Scored as a pair: both parts right or no point.",
          "frame": "Stairs, rugs and a walker, alone."
        },
        "why": "Stairs, rugs and a new walker with no one at home add up to a fall risk, and an anticoagulant raises the danger of bleeding if she falls, which is why falls are reported."
      },
      {
        "id": "m8-q3",
        "cjmm": "Prioritize hypotheses",
        "type": "matrix",
        "cards": [
          "mc-discharge-team"
        ],
        "stem": "Who leads each part of her discharge plan?",
        "rows": [
          "Arrange home physical therapy and equipment",
          "Teach safe walker use on the stairs",
          "Plan how she will bathe and dress safely",
          "Teach the new anticoagulant and what to report"
        ],
        "cols": [
          "Case manager",
          "Physical therapist",
          "Occupational therapist",
          "RN"
        ],
        "key": [
          0,
          1,
          2,
          3
        ],
        "lens": {
          "decoder": "One owner per need.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "The RN coordinates; each discipline leads its own part."
        },
        "why": "The case manager arranges services, the physical therapist leads mobility, the occupational therapist leads daily activities, and medication teaching is the nurse’s. Coordinating doesn’t mean the RN does every part."
      },
      {
        "id": "m8-q4",
        "cjmm": "Generate solutions",
        "type": "sata",
        "cards": [
          "mc-discharge-team"
        ],
        "stem": "Which should be in place before she leaves? Select all that apply.",
        "options": [
          "Home physical therapy",
          "A shower chair and a raised toilet seat",
          "Large-print labels or a pill organiser",
          "A plan for regular check-ins by her daughter or a community service",
          "Keeping the throw rugs for warmth",
          "Leaving all teaching until her daughter visits"
        ],
        "key": [
          0,
          1,
          2,
          3
        ],
        "lens": {
          "decoder": "Services, equipment and support that match her barriers.",
          "tactic": "Select all that apply uses +/− scoring.",
          "frame": "Each barrier gets an answer."
        },
        "why": "Each choice answers a barrier: therapy for mobility, equipment for bathing, readable labels for her vision and check-ins for living alone. Rugs add to the fall risk, and teaching can’t wait for the weekend."
      },
      {
        "id": "m8-q5",
        "cjmm": "Take action",
        "type": "matrix",
        "cards": [
          "ph-anticoag-home"
        ],
        "stem": "Reconcile her medications against the signed discharge list.",
        "rows": [
          "Amlodipine 5 mg daily (home)",
          "Calcium with vitamin D (home)",
          "New anticoagulant",
          "Ibuprofen for back pain (home)"
        ],
        "cols": [
          "Continue",
          "Start",
          "Stop"
        ],
        "key": [
          0,
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "One decision per medication, from the list.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Reconciliation follows the signed list; ask about any difference."
        },
        "why": "The list continues her two home medicines, starts the anticoagulant and stops ibuprofen. Clients on anticoagulants are taught to avoid NSAIDs unless their provider says otherwise, so she needs to hear this clearly."
      },
      {
        "id": "m8-q6",
        "cjmm": "Evaluate outcomes",
        "type": "single",
        "cards": [
          "mc-teach-back",
          "ph-anticoag-home"
        ],
        "stem": "You ask her to tell you, in her own words, about her new medicine. Which answer shows the teaching worked?",
        "options": [
          "“I take it as it says on my list, and I call if I see blood in my urine or black stools, or if I fall.”",
          "“Yes, I understand everything you said.”",
          "“My daughter will read the instructions at the weekend.”",
          "“I’ll take my ibuprofen if my hip hurts.”"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "Her own words, with the right content.",
          "tactic": "Single answer, scored 0/1.",
          "frame": "Teach-back, not “do you understand?”"
        },
        "why": "Only the first answer puts the key points in her own words. Saying she understands isn’t teach-back, relying on a weekend visit leaves her alone with it for days, and ibuprofen is stopped on her list, so that teaching needs repeating a different way."
      }
    ],
    "error_traps": [
      {
        "trap": "Accepting “I understand” instead of teach-back",
        "error_type": "content"
      },
      {
        "trap": "The RN taking over what the case manager or therapists own",
        "error_type": "content"
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Pharmacology (CC-BY 4.0) & FDA DailyMed Prescribing Information",
        "license": "CC-BY 4.0 / Public domain"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Management of Care",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      7
    ]
  }
];
  if (typeof module !== 'undefined' && module.exports) module.exports = ARR;
  else root.CASES = ARR;
})(this);
