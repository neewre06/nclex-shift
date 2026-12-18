/* NCLEX Shift v0.54-R1 — Sanitized Learner Case Bank (cases_rankc.js)
 * Clinical Draft — Human RN Verification Pending.
 * Author-only commercial metadata physically excluded at build time.
 */
(function (root) {
  var ARR = [
  {
    "id": "pa-c1",
    "version": "0.2",
    "status": "draft",
    "title": "Itch at 1410",
    "client_need": "Physiological Adaptation",
    "gate": "Physiological Adaptation: Emergencies",
    "topic": "Immune",
    "activity": "PA: medical emergencies; unexpected response to therapies",
    "patient": {
      "alias": "Ms. Varga, 46",
      "setting": "Adult med-surg unit, day shift",
      "one_liner": "Cellulitis of the left shin. Her first dose of IV ceftriaxone started at 1400."
    },
    "cast": {
      "handoff": "Dex, the charge nurse"
    },
    "timeline": [
      {
        "t": "1400",
        "kind": "note",
        "data": "Cellulitis, left shin, borders marked. No known drug allergies on file. First dose of IV ceftriaxone started."
      },
      {
        "t": "1400",
        "kind": "vitals",
        "data": "BP 128/80. HR 84. RR 16. SpO₂ 98% on room air. T 37.6 °C."
      },
      {
        "t": "1410",
        "kind": "note",
        "data": "Itching, hives on neck and chest. Says her throat feels tight. Wheezes on both sides."
      },
      {
        "t": "1410",
        "kind": "vitals",
        "data": "BP 92/58. HR 118. RR 28. SpO₂ 91% on room air."
      }
    ],
    "handoff": {
      "speaker": "Dex, the charge nurse",
      "script": [
        "Ms. Varga started her first dose of ceftriaxone at 1400; no drug allergies on file.",
        "At 1408 she said her throat itched, so I gave her a lozenge and turned the antibiotic down to half rate.",
        "Her husband is with her and the call light is in reach.",
        "Her vitals at 1400 were all normal."
      ],
      "flaw": 1,
      "why": "When an allergic reaction to an infusion is suspected, the infusion is stopped, not slowed. Every drop still running keeps feeding the reaction."
    },
    "cards": [
      {
        "id": "pa-anaph-signs",
        "topic": "Physiological Adaptation",
        "front": "What does systemic anaphylaxis look like?",
        "back": "Skin: itching, hives, swelling. Airway and breathing: throat tightness, hoarseness, wheezing, stridor, dyspnea. Circulation: hypotension, tachycardia, dysrhythmias. Also nausea, cramping and a feeling of impending doom."
      },
      {
        "id": "pa-anaph-act",
        "topic": "Physiological Adaptation",
        "front": "Anaphylaxis during an IV medication: your moves?",
        "back": "Stop the suspected trigger, summon emergency assistance, support airway and circulation, and administer IM epinephrine promptly under the emergency protocol. Oxygen, IV fluids and additional therapies are provided as indicated. Antihistamines are adjuncts, not substitutes for epinephrine."
      }
    ],
    "items": [
      {
        "id": "pa1-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "pa-anaph-signs"
        ],
        "stem": "It is 1410. Highlight the findings that need action now.",
        "tokens": [
          "Itching over her chest.",
          "Hives on her neck and chest.",
          "Says her throat feels tight.",
          "Wheezes on both sides.",
          "BP 92/58 (was 128/80).",
          "SpO₂ 91% on room air (was 98%).",
          "Cellulitis borders unchanged since 1200.",
          "Temperature 37.6 °C.",
          "Ate most of her lunch at 1230."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4,
          5
        ],
        "lens": {
          "decoder": "New findings after a new drug.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "What changed in the 10 minutes since the infusion began?"
        },
        "why": "Itching, hives, throat tightness, wheezing, a falling blood pressure and falling saturation all appeared within minutes of a new IV drug. The cellulitis, a low-grade temperature and lunch are not new."
      },
      {
        "id": "pa1-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "matrix",
        "cards": [
          "pa-anaph-signs"
        ],
        "stem": "Which body system does each finding point to?",
        "rows": [
          "Wheezes on both sides",
          "BP 92/58",
          "Hives on neck and chest",
          "Throat feels tight",
          "Heart rate 118"
        ],
        "cols": [
          "Airway and breathing",
          "Circulation",
          "Skin"
        ],
        "key": [
          0,
          1,
          2,
          0,
          1
        ],
        "lens": {
          "decoder": "One system per finding.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "How many systems are involved, and what does that tell you?"
        },
        "why": "Three systems are involved at once: airway and breathing, circulation and skin. A reaction that spreads across systems is systemic anaphylaxis, not a local or skin-only reaction."
      },
      {
        "id": "pa1-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "dyad",
        "cards": [
          "pa-anaph-act"
        ],
        "stem": "You objected. Now finish the objection.",
        "before": "She is most at risk of",
        "middle": "because of",
        "after": ".",
        "left": [
          "airway obstruction from anaphylaxis",
          "sepsis spreading from her cellulitis",
          "phlebitis at the IV site"
        ],
        "right": [
          "throat tightness and wheezing minutes into a new antibiotic",
          "a temperature of 37.6 °C with a red shin",
          "redness along the vein above the IV"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "A risk and the evidence for it.",
          "tactic": "Cause-and-effect scores as a pair.",
          "frame": "Which threat could kill her first?"
        },
        "why": "Airway swelling can close her airway within minutes. Sepsis and phlebitis are real problems, but the evidence for them is weaker and they don’t threaten the airway now."
      },
      {
        "id": "pa1-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "sata",
        "cards": [
          "pa-anaph-act"
        ],
        "stem": "Which belong in her plan right now? Select all that apply.",
        "options": [
          "Stop the ceftriaxone, replace the tubing and keep the IV line open with normal saline",
          "Call the rapid response team and stay with her",
          "Epinephrine IM as prescribed in the anaphylaxis protocol",
          "Oxygen",
          "Restart the antibiotic at a slower rate once she settles",
          "Hold all medications until the provider arrives",
          "Have intubation equipment at the bedside"
        ],
        "key": [
          0,
          1,
          2,
          3,
          6
        ],
        "lens": {
          "decoder": "Which parts treat a reaction in progress?",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Remove the cause, support the ABCs, bring help."
        },
        "why": "Stop the trigger, keep IV access, call for help and stay, give oxygen and epinephrine per protocol, and prepare for a failing airway. The same drug is not restarted, and waiting to give protocol medications costs time she doesn’t have."
      },
      {
        "id": "pa1-q5",
        "cjmm": "Take action",
        "station": "math",
        "type": "calc",
        "cards": [
          "pa-anaph-act"
        ],
        "stem": "The protocol calls for epinephrine 0.5 mg IM into the outer thigh. The vial holds 1 mg per mL. How many mL do you draw up?",
        "unit": "mL",
        "key": [
          0.5
        ],
        "tol": 0,
        "round": "Use a decimal.",
        "lens": {
          "decoder": "Desired over have.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Check the concentration on the vial before you divide."
        },
        "why": "0.5 mg ÷ 1 mg per mL = 0.5 mL. The 1 mg per mL strength is for IM use; a weaker strength is used for IV epinephrine, so the label is checked every time."
      },
      {
        "id": "pa1-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "pa-anaph-signs",
          "pa-anaph-act"
        ],
        "stem": "1445 recheck. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "No wheezes; SpO₂ 96% on oxygen"
          },
          {
            "label": "BP 108/68"
          },
          {
            "label": "New hoarse voice"
          },
          {
            "label": "Ceftriaxone not yet added to her allergy list"
          }
        ],
        "blanks": [
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ]
        ],
        "key": [
          0,
          0,
          1,
          1
        ],
        "lens": {
          "decoder": "One status per finding.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Is she safe now, and safe from a repeat?"
        },
        "why": "Her breathing and blood pressure are recovering. New hoarseness can mean airway swelling and is reported at once. The allergy must be recorded so the drug is never given again."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Pharmacology (CC-BY 4.0) & FDA DailyMed Prescribing Information",
        "license": "CC-BY 4.0 / Public domain"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Physiological Adaptation",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      63,
      70
    ]
  },
  {
    "id": "pa-c2",
    "version": "0.2",
    "status": "draft",
    "title": "Day 3, 0230",
    "client_need": "Physiological Adaptation",
    "gate": "Physiological Adaptation: Emergencies",
    "topic": "Respiratory",
    "activity": "PA: medical emergencies; alterations in body systems",
    "patient": {
      "alias": "Ms. Delgado, 58",
      "setting": "Orthopedic unit, night shift",
      "one_liner": "Day 3 after a total knee replacement. Takes estrogen therapy. Chest pain began on breathing in."
    },
    "cast": {
      "handoff": "Mina, who covered your break"
    },
    "timeline": [
      {
        "t": "Day 3",
        "kind": "note",
        "data": "Total knee replacement, right. Takes estrogen therapy at home. Subcutaneous heparin twice daily."
      },
      {
        "t": "0030",
        "kind": "note",
        "data": "Refused her calf compression sleeves."
      },
      {
        "t": "0230",
        "kind": "note",
        "data": "Anxious; says “something is wrong.” Sharp chest pain on breathing in."
      }
    ],
    "handoff": {
      "speaker": "Mina, who covered your break",
      "script": [
        "She refused her compression sleeves at 0030; I explained why and charted it.",
        "At 0200 her chest hurt when she breathed in, so I gave her PRN oxycodone and told her it was probably a strained muscle.",
        "Her knee dressing is dry.",
        "Her next heparin injection is due at 0600."
      ],
      "flaw": 1,
      "why": "New chest pain with breathing after joint surgery is treated as a possible pulmonary embolism. It is assessed and escalated, not labeled and medicated."
    },
    "cards": [
      {
        "id": "pa-pe-signs",
        "topic": "Physiological Adaptation",
        "front": "Who gets a pulmonary embolism, and how does it show?",
        "back": "Risk: anyone at risk for DVT — surgery, immobility, obesity, pregnancy, heart failure, older age, past clots, estrogen therapy. Signs: sudden dyspnea, chest pain worse on inspiration, tachypnea, tachycardia, apprehension or impending doom, cough, hemoptysis, crackles, hypotension."
      },
      {
        "id": "pa-pe-act",
        "topic": "Physiological Adaptation",
        "front": "Suspected PE: your first moves?",
        "back": "Stay, reassure and raise the head of the bed. Call the rapid response team and provider, give oxygen, prepare for blood gases, labs and scans, prepare for heparin or other therapy, monitor vital signs and lung sounds, and document."
      }
    ],
    "items": [
      {
        "id": "pa2-q1",
        "cjmm": "Recognize cues",
        "station": "overnight",
        "type": "highlightTable",
        "cards": [
          "pa-pe-signs"
        ],
        "stem": "Highlight the 0230 readings that need action.",
        "head": [
          "Check",
          "2200",
          "0200",
          "0230"
        ],
        "rows": [
          {
            "label": "Respiratory rate",
            "cells": [
              "18",
              "22",
              "28"
            ]
          },
          {
            "label": "Heart rate",
            "cells": [
              "84",
              "104",
              "124"
            ]
          },
          {
            "label": "SpO₂",
            "cells": [
              "96%",
              "93%",
              "90%"
            ]
          },
          {
            "label": "Knee pain",
            "cells": [
              "3/10",
              "2/10",
              "2/10"
            ]
          },
          {
            "label": "Chest pain",
            "cells": [
              "None",
              "4/10 on breathing in",
              "7/10 on breathing in"
            ]
          }
        ],
        "key": [
          2,
          5,
          8,
          14
        ],
        "lens": {
          "decoder": "Only the 0230 column, only what needs action.",
          "tactic": "Highlight in a table uses +/− scoring.",
          "frame": "Read each row left to right before you judge the last cell."
        },
        "why": "Rising respiratory and heart rates, falling oxygen saturation and worsening pleuritic chest pain all need action. Her knee pain is controlled."
      },
      {
        "id": "pa2-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "cloze",
        "cards": [
          "pa-pe-signs"
        ],
        "stem": "Complete your read.",
        "parts": [
          "Her signs fit a",
          0,
          ", and her",
          1,
          "raise the risk."
        ],
        "blanks": [
          [
            "pulmonary embolism",
            "postoperative pneumonia",
            "reaction to oxycodone"
          ],
          [
            "recent surgery and estrogen therapy",
            "shallow breathing after an opioid dose",
            "anxiety and a fast heart rate"
          ]
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Problem, then risk factors.",
          "tactic": "Drop-down sentences score 0/1 per blank.",
          "frame": "Which risk factors are on the textbook list for clots?"
        },
        "why": "Sudden pleuritic chest pain, tachypnea, tachycardia and hypoxemia fit a pulmonary embolism. Surgery and estrogen therapy are DVT risk factors; refusing compression sleeves adds to them."
      },
      {
        "id": "pa2-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "single",
        "cards": [
          "pa-pe-act"
        ],
        "stem": "You objected. What is the most urgent problem?",
        "options": [
          "Impaired gas exchange from a blocked pulmonary artery",
          "Atelectasis from shallow breathing after surgery",
          "Respiratory depression from the oxycodone",
          "A strained chest-wall muscle"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "One first priority.",
          "tactic": "Single answer, 0/1.",
          "frame": "Which problem is getting worse by the minute?"
        },
        "why": "An SpO₂ of 90% and falling with a respiratory rate of 28 means gas exchange is failing. Atelectasis develops gradually, opioid depression slows breathing rather than speeding it, and a muscle strain doesn’t drop the saturation."
      },
      {
        "id": "pa2-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "pa-pe-act"
        ],
        "stem": "Your hand of care cards. Play or trap?",
        "rows": [
          "Raise the head of the bed",
          "Call the rapid response team and her provider",
          "Oxygen as per protocol",
          "Massage her calf to feel for a clot",
          "Prepare for blood gases and a CT scan",
          "Walk her to the chair to open her lungs"
        ],
        "cols": [
          "Play",
          "Trap"
        ],
        "key": [
          0,
          0,
          0,
          1,
          0,
          1
        ],
        "lens": {
          "decoder": "One decision per card.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Would this card move a clot, or move her toward help?"
        },
        "why": "Positioning, help, oxygen and diagnostics are the plan. Massaging a leg can dislodge more clot, and walking increases her oxygen demand while she is hypoxemic."
      },
      {
        "id": "pa2-q5",
        "cjmm": "Take action",
        "station": "board",
        "type": "group",
        "cards": [
          "pa-pe-act"
        ],
        "stem": "Build your next minutes. In each group, select every move that belongs.",
        "groups": [
          {
            "label": "Now",
            "options": [
              "Raise the head of the bed and stay with her",
              "Apply oxygen",
              "Give another PRN oxycodone first"
            ]
          },
          {
            "label": "Once help arrives",
            "options": [
              "Prepare for heparin therapy as prescribed",
              "Recheck vital signs and lung sounds",
              "Reapply her compression sleeves to both legs"
            ]
          }
        ],
        "key": [
          [
            0,
            1
          ],
          [
            0,
            1
          ]
        ],
        "lens": {
          "decoder": "Two groups, each with a trap.",
          "tactic": "Grouped select-all is +/− scoring.",
          "frame": "Support first, then treat the cause."
        },
        "why": "She is positioned, oxygenated and not left alone, then anticoagulation and monitoring follow. More opioid can mask her symptoms and slow her breathing. Compression on a leg that may hold a clot waits until a DVT is ruled out."
      },
      {
        "id": "pa2-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "pa-pe-signs"
        ],
        "stem": "0600 recheck, on a heparin infusion. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "SpO₂ 94% on 4 L oxygen"
          },
          {
            "label": "Respiratory rate 22, chest pain 3/10"
          },
          {
            "label": "New blood-streaked sputum"
          },
          {
            "label": "aPTT 1.8 times control"
          }
        ],
        "blanks": [
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ]
        ],
        "key": [
          0,
          0,
          1,
          0
        ],
        "lens": {
          "decoder": "One status per finding.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Improving numbers don’t cancel a new sign."
        },
        "why": "Her oxygenation, breathing and pain are improving, and her aPTT is in the therapeutic range of 1.5 to 2.5 times control. New hemoptysis can mean lung infarction or bleeding on heparin, so it is reported."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Health Alterations & Nursing Skills (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Physiological Adaptation",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      51
    ]
  },
  {
    "id": "pa-c3",
    "version": "0.2",
    "status": "draft",
    "title": "Coffee grounds",
    "client_need": "Physiological Adaptation",
    "gate": "Physiological Adaptation: Emergencies",
    "topic": "Gastrointestinal",
    "activity": "PA: hemodynamics; medical emergencies; fluid imbalance",
    "patient": {
      "alias": "Mr. Brennan, 71",
      "setting": "Adult med-surg unit, day shift",
      "one_liner": "Takes ibuprofen daily for arthritis. Admitted with gnawing epigastric pain. Then he vomited."
    },
    "cast": {
      "handoff": "Theo, who covered your break"
    },
    "timeline": [
      {
        "t": "0800",
        "kind": "note",
        "data": "Gnawing epigastric pain for a week. Takes ibuprofen daily for arthritis. Type and screen drawn."
      },
      {
        "t": "0800",
        "kind": "vitals",
        "data": "BP 136/82. HR 84. RR 18."
      },
      {
        "t": "1030",
        "kind": "note",
        "data": "Vomited about 300 mL of material like coffee grounds."
      },
      {
        "t": "1100",
        "kind": "note",
        "data": "Vomited bright red blood. Restless; skin cool and clammy."
      },
      {
        "t": "1100",
        "kind": "vitals",
        "data": "BP 94/60. HR 122. RR 24. Urine 20 mL in the last hour."
      }
    ],
    "handoff": {
      "speaker": "Theo, who covered your break",
      "script": [
        "His ibuprofen is on hold as of this morning.",
        "He vomited coffee-ground material at 1030; I measured it and sent a sample.",
        "He said he was thirsty, so I gave him a cup of ice chips and some crackers.",
        "His type and screen was drawn at 0800."
      ],
      "flaw": 2,
      "why": "Active upper GI bleeding means nothing by mouth. He may need an emergency endoscopy or surgery, and food and fluid raise the risk of vomiting and aspiration."
    },
    "cards": [
      {
        "id": "pa-gib",
        "topic": "Physiological Adaptation",
        "front": "Active upper GI bleeding: priorities?",
        "back": "Stabilize: oxygen and ventilatory support as needed, two large-bore IV lines for fluids and blood, NPO, close vital signs and intake and output, hemoglobin and hematocrit, coagulation studies, type and crossmatch, transfusion as prescribed."
      },
      {
        "id": "pa-shock",
        "topic": "Physiological Adaptation",
        "front": "How does hypovolemic shock progress?",
        "back": "Early: restlessness, rising heart rate, cool pale skin. Compensatory: systolic below 100, falling urine output, confusion. Progressive: very low BP, dysrhythmias, weak thready pulses. Intervene early, before the late stages."
      }
    ],
    "items": [
      {
        "id": "pa3-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "pa-shock"
        ],
        "stem": "It is 1100. Highlight the findings that show his problem or explain its cause.",
        "tokens": [
          "Vomited bright red blood after coffee-ground material.",
          "Restless; skin cool and clammy.",
          "Heart rate 122 (was 84).",
          "BP 94/60 (was 136/82).",
          "Urine 20 mL in the last hour.",
          "Takes ibuprofen daily for arthritis.",
          "Bowel sounds present.",
          "Temperature 36.9 °C."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4,
          5
        ],
        "lens": {
          "decoder": "Signs plus a cause.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Separate what shows the problem from what explains it, and mark both."
        },
        "why": "Fresh bleeding, restlessness, cool clammy skin, tachycardia, falling BP and low urine output show blood loss and poor perfusion. Daily ibuprofen is a likely cause of his ulcer. Normal bowel sounds and temperature need no action."
      },
      {
        "id": "pa3-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "drag",
        "cards": [
          "pa-shock"
        ],
        "stem": "Build your read. Not every word is used.",
        "parts": [
          "His findings fit an upper GI",
          0,
          "leading to",
          1,
          "shock, now in the",
          2,
          "stage."
        ],
        "bank": [
          "bleed",
          "hypovolemic",
          "compensatory",
          "obstruction",
          "cardiogenic",
          "initial",
          "progressive"
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "Source, type of shock, stage.",
          "tactic": "Drag-and-drop scores 0/1 per space.",
          "frame": "Match the stage to the BP and urine output."
        },
        "why": "Blood loss from an ulcer reduces circulating volume: hypovolemic shock. A systolic below 100 with falling urine output and restlessness is the compensatory stage."
      },
      {
        "id": "pa3-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "dyad",
        "cards": [
          "pa-gib"
        ],
        "stem": "You objected. Now finish the objection.",
        "before": "He is most at risk of",
        "middle": "because of",
        "after": ".",
        "left": [
          "hypovolemic shock from ongoing bleeding",
          "perforation of the ulcer",
          "hypokalemia from vomiting"
        ],
        "right": [
          "a rising heart rate, falling BP and low urine output",
          "gnawing pain 1 to 2 hours after meals",
          "two episodes of vomiting since 1030"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "A risk and the evidence for it.",
          "tactic": "Cause-and-effect scores as a pair.",
          "frame": "Which trend is moving fastest?"
        },
        "why": "His vital signs and urine output show shock that is progressing. Perforation brings sudden severe pain and a rigid abdomen, and two episodes of vomiting don’t explain a falling BP."
      },
      {
        "id": "pa3-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "sata",
        "cards": [
          "pa-gib"
        ],
        "stem": "Which belong in his plan? Select all that apply.",
        "options": [
          "Two large-bore IV lines",
          "Oxygen",
          "Keep him NPO",
          "Type and crossmatch for possible transfusion",
          "Oral sucralfate now to coat the ulcer",
          "Encourage oral fluids to replace volume",
          "Monitor hemoglobin and hematocrit"
        ],
        "key": [
          0,
          1,
          2,
          3,
          6
        ],
        "lens": {
          "decoder": "Which parts restore volume safely?",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Replace what he is losing by the route that works in shock."
        },
        "why": "Large-bore access, oxygen, NPO, blood ready and serial counts stabilize him. Nothing goes by mouth while he is actively bleeding, and oral fluids won’t restore volume in shock."
      },
      {
        "id": "pa3-q5",
        "cjmm": "Take action",
        "station": "math",
        "type": "calc",
        "cards": [
          "pa-gib"
        ],
        "stem": "The provider prescribes 500 mL of normal saline over 30 minutes. What rate do you set on the pump?",
        "unit": "mL/h",
        "key": [
          1000
        ],
        "tol": 0,
        "round": "Whole number.",
        "lens": {
          "decoder": "Volume over time, per hour.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Convert the minutes into hours before you divide."
        },
        "why": "500 mL ÷ 0.5 hour = 1,000 mL/h. Watch lung sounds as large volumes run, especially in an older adult."
      },
      {
        "id": "pa3-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "pa-shock"
        ],
        "stem": "1400 recheck, after fluids and 1 unit of blood. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "HR 98, BP 112/70"
          },
          {
            "label": "Urine 45 mL in the last hour"
          },
          {
            "label": "Hemoglobin 7.9 g/dL, down from 8.6 before the transfusion"
          },
          {
            "label": "Alert and oriented, skin warm"
          }
        ],
        "blanks": [
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ]
        ],
        "key": [
          0,
          0,
          1,
          0
        ],
        "lens": {
          "decoder": "One status per finding.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "A transfusion should move a number in one direction."
        },
        "why": "Vital signs, urine output and mental status show better perfusion. A hemoglobin that falls despite a transfusion suggests he is still bleeding."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Health Alterations & Nursing Skills (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Physiological Adaptation",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      49,
      70
    ]
  },
  {
    "id": "pa-c4",
    "version": "0.2",
    "status": "draft",
    "title": "Pressure at 0545",
    "client_need": "Physiological Adaptation",
    "gate": "Physiological Adaptation: Emergencies",
    "topic": "Cardiovascular",
    "activity": "PA: medical emergencies; alterations in body systems",
    "patient": {
      "alias": "Mr. Sato, 62",
      "setting": "Adult med-surg unit, night shift",
      "one_liner": "Admitted for pneumonia, improving. At 0540 the pressure in his chest began."
    },
    "cast": {
      "handoff": "Mina, the night nurse"
    },
    "timeline": [
      {
        "t": "Day 2",
        "kind": "note",
        "data": "Pneumonia, on IV antibiotics. Home medications include sildenafil as needed; last dose yesterday evening."
      },
      {
        "t": "0545",
        "kind": "note",
        "data": "Crushing pressure behind the breastbone spreading to his jaw. Sweating and nauseated."
      },
      {
        "t": "0545",
        "kind": "vitals",
        "data": "BP 128/80. HR 104. RR 22. SpO₂ 89% on room air. T 37.9 °C."
      }
    ],
    "handoff": {
      "speaker": "Mina, the night nurse",
      "script": [
        "Mr. Sato’s antibiotics are on schedule.",
        "He told me he takes sildenafil at home and last took it yesterday evening.",
        "His chest pain started at 0540; his BP is fine, so I told him to rest and I’d recheck in an hour.",
        "His morning labs went at 0500."
      ],
      "flaw": 2,
      "why": "Chest pressure with sweating and nausea is treated as a possible heart attack now: stay, get an ECG and call for help. Waiting an hour can cost heart muscle."
    },
    "cards": [
      {
        "id": "pa-mi",
        "topic": "Physiological Adaptation",
        "front": "What does a myocardial infarction look like, and what comes first?",
        "back": "Crushing substernal pain radiating to jaw, back or arm, lasting 30 minutes or more and not relieved by rest or nitroglycerin; nausea, sweating, dyspnea, dysrhythmias, fear. Women and older adults may present atypically. Act: oxygen, pain relief, monitoring, IV access, 12-lead ECG, semi-Fowler’s, stay with the client."
      },
      {
        "id": "pa-nitro",
        "topic": "Physiological Adaptation",
        "front": "Sublingual nitroglycerin: rules?",
        "back": "In hospital: 1 tablet every 5 minutes, up to 3, checking BP before each; call the provider if pain persists. Contraindicated with significant hypotension, increased intracranial pressure, severe anemia, and medications for erectile dysfunction."
      }
    ],
    "items": [
      {
        "id": "pa4-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "pa-mi",
          "pa-nitro"
        ],
        "stem": "It is 0545. Highlight the findings that shape your next move.",
        "tokens": [
          "Crushing pressure behind the breastbone.",
          "Pain spreads to his jaw.",
          "Sweating and nauseated.",
          "Took sildenafil yesterday evening.",
          "SpO₂ 89% on room air.",
          "Cough with green sputum since admission.",
          "Temperature 37.9 °C, down from 38.6."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4
        ],
        "lens": {
          "decoder": "Signs, and a fact that limits treatment.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Mark what is new, and any history that changes the plan."
        },
        "why": "Crushing pressure radiating to the jaw, sweating, nausea and low oxygen saturation need action now. His recent sildenafil changes which drugs are safe. His cough and falling fever fit his improving pneumonia."
      },
      {
        "id": "pa4-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "cloze",
        "cards": [
          "pa-mi",
          "pa-nitro"
        ],
        "stem": "Complete your read.",
        "parts": [
          "His pain pattern fits",
          0,
          ", and his recent sildenafil means",
          1,
          "could drop his blood pressure dangerously."
        ],
        "blanks": [
          [
            "myocardial ischemia",
            "pleuritic pain from pneumonia",
            "acid reflux"
          ],
          [
            "nitroglycerin",
            "morphine",
            "aspirin"
          ]
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Problem, then a contraindication.",
          "tactic": "Drop-down sentences score 0/1 per blank.",
          "frame": "Think about interactions between home medications and acute cardiac drugs."
        },
        "why": "Crushing, radiating pain with sweating and nausea fits ischemia, not pleuritic pain. Nitrates are contraindicated with erectile dysfunction medication because together they can cause severe hypotension."
      },
      {
        "id": "pa4-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "single",
        "cards": [
          "pa-mi"
        ],
        "stem": "You objected. What needs ruling out first?",
        "options": [
          "A heart attack in progress",
          "Worsening pneumonia with pleuritic pain",
          "A reaction to his antibiotic",
          "Anxiety about his hospital stay"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "One first priority.",
          "tactic": "Single answer, 0/1.",
          "frame": "Rule out the cause that kills fastest."
        },
        "why": "His pain pattern and sweating point to myocardial infarction, which is time-critical. His pneumonia is improving, and nothing suggests a drug reaction or anxiety alone."
      },
      {
        "id": "pa4-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "sata",
        "cards": [
          "pa-mi",
          "pa-nitro"
        ],
        "stem": "Which belong in his plan? Select all that apply.",
        "options": [
          "Continuous cardiac monitoring",
          "Semi-Fowler’s position and bed rest",
          "IV access",
          "IV morphine as prescribed for unrelieved pain",
          "Sublingual nitroglycerin every 5 minutes",
          "Walk him to the bathroom to ease his nausea",
          "12-lead ECG"
        ],
        "key": [
          0,
          1,
          2,
          3,
          6
        ],
        "lens": {
          "decoder": "Which parts protect the heart muscle?",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Is each option safe for this client, right now?"
        },
        "why": "Monitoring, rest, IV access, an ECG and morphine for pain all reduce myocardial oxygen demand or guide treatment. Nitroglycerin is unsafe after recent sildenafil, and walking raises oxygen demand."
      },
      {
        "id": "pa4-q5",
        "cjmm": "Take action",
        "station": "board",
        "type": "matrix",
        "cards": [
          "pa-mi"
        ],
        "stem": "He received morphine and oxygen. For each next action, do it or don’t?",
        "rows": [
          "Stay with him through the ECG",
          "If systolic BP drops below 100, lower the head of the bed and notify the provider",
          "Give nitroglycerin now that his pain is 6/10",
          "Help him up to the bathroom once his pain is below 4/10",
          "Document onset time, pain description and actions"
        ],
        "cols": [
          "Do",
          "Don’t"
        ],
        "key": [
          0,
          0,
          1,
          1,
          0
        ],
        "lens": {
          "decoder": "One decision per action.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Does the action rest the heart or strain it?"
        },
        "why": "Staying, watching the BP after medications and documenting are correct. Nitroglycerin stays contraindicated, and getting up raises oxygen demand while an MI is still being ruled out."
      },
      {
        "id": "pa4-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "pa-mi"
        ],
        "stem": "0630 recheck. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Pain 2/10"
          },
          {
            "label": "BP 92/60 (was 128/80)"
          },
          {
            "label": "New crackles at both lung bases"
          },
          {
            "label": "Sinus rhythm, no extra beats"
          }
        ],
        "blanks": [
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ]
        ],
        "key": [
          0,
          1,
          1,
          0
        ],
        "lens": {
          "decoder": "One status per finding.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Which findings are on the list of MI complications?"
        },
        "why": "Pain relief and a steady rhythm are on track. A systolic pressure below 100 is reported, and new crackles can mean heart failure, a complication of MI."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Health Alterations & Nursing Skills (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Physiological Adaptation",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      53,
      54
    ]
  },
  {
    "id": "pa-c5",
    "version": "0.2",
    "status": "draft",
    "title": "The headache",
    "client_need": "Physiological Adaptation",
    "gate": "Physiological Adaptation: Emergencies",
    "topic": "Neurological",
    "activity": "PA: medical emergencies; alterations in body systems",
    "patient": {
      "alias": "Mr. Quinn, 29",
      "setting": "Rehabilitation unit, day shift",
      "one_liner": "C6 spinal cord injury 4 months ago. Indwelling catheter. A sudden pounding headache."
    },
    "cast": {
      "handoff": "Theo, the rehab nurse"
    },
    "timeline": [
      {
        "t": "Baseline",
        "kind": "note",
        "data": "C6 spinal cord injury 4 months ago. Usual BP around 100/62. Indwelling urinary catheter."
      },
      {
        "t": "1450",
        "kind": "note",
        "data": "Pounding headache and blurred vision. Red, blotchy skin and sweating above the nipple line; skin below is cool and pale. Stuffy nose."
      }
    ],
    "handoff": {
      "speaker": "Theo, the rehab nurse",
      "script": [
        "Mr. Quinn did well in therapy this morning.",
        "He drank about 600 mL with lunch.",
        "At 1450 he had a bad headache, so I laid him flat and gave him acetaminophen.",
        "His bowel program is scheduled for this evening."
      ],
      "flaw": 2,
      "why": "A sudden severe headache in someone with an injury typically at or above T6 is autonomic dysreflexia until proven otherwise. He is sat upright to lower his pressure; lying flat lets it climb."
    },
    "cards": [
      {
        "id": "pa-ad",
        "topic": "Physiological Adaptation",
        "front": "Autonomic dysreflexia: who, why and how does it show?",
        "back": "Injuries typically at or above T6 or cervical, after spinal shock resolves. Triggered by a noxious stimulus below the injury, most often a distended bladder or impacted rectum. Signs: sudden throbbing headache, severe hypertension, bradycardia, flushing and sweating above the injury, pale skin below, stuffy nose, goose bumps, blurred vision. A hypertensive stroke can follow."
      },
      {
        "id": "pa-ad-act",
        "topic": "Physiological Adaptation",
        "front": "Autonomic dysreflexia: your moves, in order?",
        "back": "Raise the head of the bed and have the provider notified, loosen tight clothing, check for bladder distention or another trigger and remove it, give an antihypertensive as prescribed, then document the event, treatment and response."
      }
    ],
    "items": [
      {
        "id": "pa5-q1",
        "cjmm": "Recognize cues",
        "station": "overnight",
        "type": "highlightTable",
        "cards": [
          "pa-ad"
        ],
        "stem": "Highlight the 1500 readings that need action.",
        "head": [
          "Check",
          "0900",
          "1300",
          "1500"
        ],
        "rows": [
          {
            "label": "Blood pressure",
            "cells": [
              "102/64",
              "100/62",
              "174/102"
            ]
          },
          {
            "label": "Heart rate",
            "cells": [
              "72",
              "70",
              "56"
            ]
          },
          {
            "label": "Urine since last check",
            "cells": [
              "350 mL",
              "20 mL",
              "0 mL"
            ]
          },
          {
            "label": "Headache",
            "cells": [
              "None",
              "None",
              "Pounding, 9/10"
            ]
          },
          {
            "label": "Temperature",
            "cells": [
              "36.8 °C",
              "36.9 °C",
              "37.0 °C"
            ]
          }
        ],
        "key": [
          2,
          5,
          8,
          11
        ],
        "lens": {
          "decoder": "Only the 1500 column, only what needs action.",
          "tactic": "Highlight in a table uses +/− scoring.",
          "frame": "Compare each value with his own baseline, not a textbook normal."
        },
        "why": "A pressure more than 70 mm Hg above his baseline, a slowing pulse, no urine since 1300 and a pounding headache all need action. His temperature is unchanged."
      },
      {
        "id": "pa5-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "drag",
        "cards": [
          "pa-ad"
        ],
        "stem": "Build your read. Not every word is used.",
        "parts": [
          "His signs fit autonomic",
          0,
          ", most likely triggered by a",
          1,
          "that sets off unchecked",
          2,
          "below his injury."
        ],
        "bank": [
          "dysreflexia",
          "neuropathy",
          "blocked catheter",
          "missed medication",
          "vasoconstriction",
          "vasodilation"
        ],
        "key": [
          0,
          2,
          4
        ],
        "lens": {
          "decoder": "Problem, trigger, mechanism.",
          "tactic": "Drag-and-drop scores 0/1 per space.",
          "frame": "Which finding in the trend points to the trigger?"
        },
        "why": "Severe hypertension with bradycardia, headache and flushing above the injury fits autonomic dysreflexia. No urine since 1300 points to a blocked catheter; the stimulus causes vasoconstriction below the injury that the brain cannot switch off."
      },
      {
        "id": "pa5-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "single",
        "cards": [
          "pa-ad"
        ],
        "stem": "You objected. What is the greatest danger right now?",
        "options": [
          "A hypertensive stroke",
          "Spinal shock",
          "A urinary tract infection",
          "Dehydration from low intake"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "One first priority.",
          "tactic": "Single answer, 0/1.",
          "frame": "Which danger could disable him within minutes?"
        },
        "why": "Autonomic dysreflexia is a neurological emergency because the pressure can cause a stroke. Spinal shock causes low pressure, and the other problems are slower."
      },
      {
        "id": "pa5-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "pa-ad-act"
        ],
        "stem": "Your hand of care cards. Play or trap?",
        "rows": [
          "Sit him upright",
          "Loosen his clothing and leg-bag straps",
          "Check the catheter tubing for kinks",
          "Recheck his BP every few minutes",
          "Lay him flat and raise his legs",
          "Wait for his BP to settle before checking the catheter"
        ],
        "cols": [
          "Play",
          "Trap"
        ],
        "key": [
          0,
          0,
          0,
          0,
          1,
          1
        ],
        "lens": {
          "decoder": "One decision per card.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Does the card lower the pressure, or remove what is driving it?"
        },
        "why": "Sitting up, loosening clothing, finding the trigger and watching the BP are the plan. Lying flat raises the pressure in his head, and the pressure won’t settle until the trigger is removed."
      },
      {
        "id": "pa5-q5",
        "cjmm": "Take action",
        "station": "board",
        "type": "ordered",
        "cards": [
          "pa-ad-act"
        ],
        "stem": "Put your moves in order.",
        "options": [
          "Give the prescribed antihypertensive if his systolic stays at 150 or higher",
          "Raise the head of the bed and have the provider notified",
          "Loosen his clothing and leg-bag straps",
          "Find the kinked tubing and straighten it"
        ],
        "key": [
          1,
          2,
          3,
          0
        ],
        "lens": {
          "decoder": "Four moves, one sequence.",
          "tactic": "Put-in-order is all or nothing.",
          "frame": "Lower the pressure without a drug first."
        },
        "why": "Sit him up and get the provider involved, remove anything constricting, then remove the trigger; medicate only if the pressure stays high."
      },
      {
        "id": "pa5-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "pa-ad",
          "pa-ad-act"
        ],
        "stem": "1530 recheck. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "550 mL of urine drained after the tubing was straightened"
          },
          {
            "label": "BP 124/78, headache 2/10"
          },
          {
            "label": "Hard stool felt on rectal check"
          },
          {
            "label": "The episode and its trigger are not yet in his care plan"
          }
        ],
        "blanks": [
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ]
        ],
        "key": [
          0,
          0,
          1,
          1
        ],
        "lens": {
          "decoder": "One status per finding.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Safe now, and safe from a repeat?"
        },
        "why": "The bladder emptied and his pressure and headache settled. An impacted rectum is another trigger, and the episode must reach the care plan so the next team can prevent it."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Health Alterations & Nursing Skills (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Physiological Adaptation",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      59,
      70
    ]
  },
  {
    "id": "pb-c1",
    "version": "0.2",
    "status": "draft",
    "title": "Fruity",
    "client_need": "Physiological Adaptation",
    "gate": "Physiological Adaptation: Body Systems",
    "topic": "Endocrine",
    "activity": "PA: fluid and electrolyte imbalance; alterations in body systems; illness management",
    "patient": {
      "alias": "Lena Brooks, 19",
      "setting": "Emergency department, then step-down unit",
      "one_liner": "Type 1 diabetes. Three days of flu. She stopped her insulin because she wasn’t eating."
    },
    "cast": {
      "handoff": "Dex, the ED nurse"
    },
    "timeline": [
      {
        "t": "1600",
        "kind": "note",
        "data": "Type 1 diabetes. Flu for 3 days; stopped insulin 2 days ago. Passing a lot of urine."
      },
      {
        "t": "1600",
        "kind": "lab",
        "data": "Glucose 512 mg/dL. pH 7.18. Bicarbonate 11 mEq/L. Potassium 5.6 mEq/L. Ketones positive. BUN 32 mg/dL."
      },
      {
        "t": "1615",
        "kind": "note",
        "data": "Regular insulin infusion started on a pump. First liter of normal saline in."
      }
    ],
    "handoff": {
      "speaker": "Dex, the ED nurse",
      "script": [
        "Lena stopped her insulin two days ago because she couldn’t eat.",
        "Her first liter of normal saline is in.",
        "Her potassium is 5.6, so I asked pharmacy to cancel any potassium for her stay.",
        "The insulin infusion is on a pump."
      ],
      "flaw": 2,
      "why": "Her potassium is high now because of acidosis and dehydration, but it falls quickly once fluids and insulin work. It is monitored closely and replaced as prescribed."
    },
    "cards": [
      {
        "id": "pb-dka",
        "topic": "Physiological Adaptation",
        "front": "DKA: what shows ketosis, and what shows dehydration?",
        "back": "Adult DKA requires three components: diabetes history or glucose ≥200 mg/dL; significant ketosis (blood β-hydroxybutyrate ≥3.0 mmol/L or urine ketones ≥2+); and metabolic acidosis (pH below 7.3 and/or bicarbonate below 18 mmol/L). Recognize dehydration, polyuria, fruity breath and Kussmaul respirations. DKA can occur without marked hyperglycemia."
      },
      {
        "id": "pb-dka-tx",
        "topic": "Physiological Adaptation",
        "front": "DKA treatment: what to watch?",
        "back": "Restore circulating volume with appropriate isotonic crystalloid. Monitor potassium, glucose, ketones and acid-base status. Delay insulin when potassium is below 3.5 mmol/L until corrected above that level. Add dextrose when glucose falls below 250 mg/dL so insulin can continue until ketoacidosis resolves."
      }
    ],
    "items": [
      {
        "id": "pb1-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "pb-dka"
        ],
        "stem": "Open her ED note. Highlight the findings that show her problem or explain its cause.",
        "tokens": [
          "Deep, rapid breathing.",
          "Fruity smell on her breath.",
          "Glucose 512 mg/dL.",
          "pH 7.18.",
          "Dry lips, sunken eyes.",
          "Stopped insulin 2 days ago.",
          "Sodium 136 mEq/L.",
          "Oriented, answers questions clearly."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4,
          5
        ],
        "lens": {
          "decoder": "Signs, numbers and a cause.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Look for one disease that explains the signs and the labs together."
        },
        "why": "Kussmaul breathing, fruity breath, high glucose, acidosis and dehydration signs, with stopped insulin as the cause. Her sodium is normal and she is oriented."
      },
      {
        "id": "pb1-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "matrixMulti",
        "cards": [
          "pb-dka"
        ],
        "stem": "Tick the problem each finding supports. Tick every column that applies.",
        "rows": [
          "Kussmaul respirations",
          "Fruity breath",
          "Sunken eyes, dry skin",
          "Bicarbonate 11 mEq/L",
          "Passing a lot of urine",
          "BUN 32 mg/dL",
          "Potassium 5.6 mEq/L"
        ],
        "cols": [
          "Ketosis or acidosis",
          "Dehydration"
        ],
        "key": [
          [
            0
          ],
          [
            0
          ],
          [
            1
          ],
          [
            0
          ],
          [
            1
          ],
          [
            1
          ],
          [
            0,
            1
          ]
        ],
        "lens": {
          "decoder": "Two problems, one disease.",
          "tactic": "This grid is +/− per column: each column is scored on its own and can’t go below 0.",
          "frame": "Ask whether each finding comes from ketones or from lost water."
        },
        "why": "Kussmaul breathing, fruity breath and low bicarbonate come from ketosis and acidosis. Sunken eyes, dry skin, polyuria and a raised BUN come from dehydration. Her high potassium reflects both: acidosis shifts it out of cells and water loss concentrates it."
      },
      {
        "id": "pb1-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "sata",
        "cards": [
          "pb-dka-tx"
        ],
        "stem": "You objected. Which risks does her treatment itself create? Select all that apply.",
        "options": [
          "Potassium falling too low once insulin works",
          "Cerebral edema if her glucose drops too fast",
          "Fluid overload from rapid infusions",
          "Low blood glucose if dextrose isn’t added as glucose falls",
          "Potassium climbing higher over the next 6 hours",
          "Ketones rising as the fluids run"
        ],
        "key": [
          0,
          1,
          2,
          3
        ],
        "lens": {
          "decoder": "Which risks come from the treatment?",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Follow each treatment forward an hour and ask what it changes."
        },
        "why": "Insulin and fluids drive potassium into cells, can drop glucose too far or too fast, and can overload her. Treatment lowers potassium and clears ketones, so the last two run the wrong way."
      },
      {
        "id": "pb1-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "pb-dka-tx"
        ],
        "stem": "Your hand of care cards. Play or trap?",
        "rows": [
          "Continuous cardiac monitoring",
          "Hourly glucose checks",
          "Add dextrose to the IV fluid when glucose reaches 250 to 300 mg/dL",
          "Stop the insulin infusion once glucose reaches 250",
          "Bring her glucose down as fast as possible"
        ],
        "cols": [
          "Play",
          "Trap"
        ],
        "key": [
          0,
          0,
          0,
          1,
          1
        ],
        "lens": {
          "decoder": "One decision per card.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Which cards keep treating the cause safely?"
        },
        "why": "Monitoring, frequent glucose checks and adding dextrose let insulin keep clearing ketones safely. Stopping insulin early lets the acidosis return, and lowering glucose too fast risks cerebral edema."
      },
      {
        "id": "pb1-q5",
        "cjmm": "Take action",
        "station": "math",
        "type": "calc",
        "cards": [
          "pb-dka-tx"
        ],
        "stem": "The bag holds 100 units of regular insulin in 100 mL of normal saline. The prescription is 7 units per hour. What rate do you set on the pump?",
        "unit": "mL/h",
        "key": [
          7
        ],
        "tol": 0,
        "round": "Whole number.",
        "lens": {
          "decoder": "Units per hour into mL per hour.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Find the units in each mL first."
        },
        "why": "100 units ÷ 100 mL = 1 unit per mL, so 7 units per hour runs at 7 mL/h. Insulin infusions are high-alert: independent double-check per policy."
      },
      {
        "id": "pb1-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "pb-dka-tx"
        ],
        "stem": "Hour 6 recheck. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Glucose 240 mg/dL; dextrose added to her fluids"
          },
          {
            "label": "Potassium 3.2 mEq/L"
          },
          {
            "label": "pH 7.31; breathing slower"
          },
          {
            "label": "New headache and confusion"
          }
        ],
        "blanks": [
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ]
        ],
        "key": [
          0,
          1,
          0,
          1
        ],
        "lens": {
          "decoder": "One status per finding.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Watch for the problems the treatment can cause."
        },
        "why": "Glucose and acidosis are improving as planned. A potassium of 3.2 needs replacement now; below 3.3, insulin is usually held until potassium is replaced. New headache with confusion can mean cerebral edema."
      }
    ],
    "sources": [
      {
        "ref": "ADA / EASD 2024 Hyperglycemic Crises Consensus & OpenRN Health Alterations (CC-BY 4.0)",
        "license": "Open clinical guideline / CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Physiological Adaptation",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      47
    ]
  },
  {
    "id": "pb-c2",
    "version": "0.2",
    "status": "draft",
    "title": "Two wet diapers",
    "client_need": "Physiological Adaptation",
    "gate": "Physiological Adaptation: Body Systems",
    "topic": "Pediatrics",
    "activity": "PA: fluid and electrolyte imbalance; illness management",
    "patient": {
      "alias": "Amir, 9 months",
      "setting": "Pediatric unit, day shift",
      "one_liner": "Two days of vomiting and diarrhea. Weighed 9.8 kg at his checkup last week."
    },
    "cast": {
      "handoff": "Mina, the night nurse"
    },
    "timeline": [
      {
        "t": "Last week",
        "kind": "note",
        "data": "Well-child visit: weight 9.8 kg. Vaccines up to date."
      },
      {
        "t": "0700",
        "kind": "note",
        "data": "Weight 9.0 kg. Irritable and thirsty. Two wet diapers in 24 hours. Saline lock in left hand."
      }
    ],
    "handoff": {
      "speaker": "Mina, the night nurse",
      "script": [
        "His mother has been giving the oral rehydration solution, 5 mL every few minutes.",
        "He kept most of it down after 0300.",
        "He was fussy at 0500, so I gave him some apple juice to settle him.",
        "His saline lock flushes well and the site looks clean."
      ],
      "flaw": 2,
      "why": "Drinks high in sugar, such as apple juice, are avoided in dehydration because they can worsen diarrhea. An oral rehydration solution is used instead."
    },
    "cards": [
      {
        "id": "pb-dehyd",
        "topic": "Physiological Adaptation",
        "front": "Infant dehydration: how do you grade it?",
        "back": "Weight loss in infants: mild 3–5%, moderate 6–9%, severe 10% or more. Moderate: slightly fast pulse, irritable and thirsty, dry mucous membranes, fewer tears, fontanel normal to sunken, capillary refill 2–4 seconds, oliguria. Severe: very fast pulse, lethargy, parched mouth, no tears, sunken fontanel, refill over 4 seconds, shock."
      },
      {
        "id": "pb-ors",
        "topic": "Physiological Adaptation",
        "front": "Mild to moderate dehydration in a child: plan?",
        "back": "Oral rehydration solution in small frequent amounts; no carbonated or high-sugar drinks such as apple juice; IV fluids if oral fails; NPO with IV replacement for severe dehydration. Daily weights, I&O (1 g of diaper weight = 1 mL urine), urine specific gravity. IV potassium only after the child has voided."
      }
    ],
    "items": [
      {
        "id": "pb2-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "pb-dehyd"
        ],
        "stem": "Open his admission note. Highlight the signs of fluid loss.",
        "tokens": [
          "Weight 9.0 kg (was 9.8 kg last week).",
          "Dry mouth; few tears when crying.",
          "Anterior fontanel slightly sunken.",
          "Capillary refill 3 seconds.",
          "Two wet diapers in 24 hours.",
          "Babbles “mama” and “dada.”",
          "Vaccines up to date."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4
        ],
        "lens": {
          "decoder": "Signs of lost fluid.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Mark what a well-hydrated 9-month-old wouldn’t show."
        },
        "why": "Weight loss, dry mucous membranes, fewer tears, a sunken fontanel, slow capillary refill and low urine output are dehydration signs. His speech and vaccines are normal for age."
      },
      {
        "id": "pb2-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "cloze",
        "cards": [
          "pb-dehyd"
        ],
        "stem": "Complete your read.",
        "parts": [
          "His weight loss is about",
          0,
          ", which with his signs points to",
          1,
          "dehydration."
        ],
        "blanks": [
          [
            "4%",
            "8%",
            "12%"
          ],
          [
            "moderate",
            "mild",
            "severe"
          ]
        ],
        "key": [
          1,
          0
        ],
        "lens": {
          "decoder": "Number, then grade.",
          "tactic": "Drop-down sentences score 0/1 per blank.",
          "frame": "Weight lost ÷ usual weight, then compare with the infant ranges."
        },
        "why": "0.8 kg ÷ 9.8 kg is about 8%. With dry membranes, fewer tears and refill of 3 seconds, that is moderate dehydration (6–9% in infants)."
      },
      {
        "id": "pb2-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "dyad",
        "cards": [
          "pb-ors"
        ],
        "stem": "You objected. Now finish the objection.",
        "before": "He is most at risk of",
        "middle": "because of",
        "after": ".",
        "left": [
          "worsening fluid volume deficit",
          "low blood glucose from poor intake",
          "aspiration from vomiting"
        ],
        "right": [
          "ongoing diarrhea with only 2 wet diapers in 24 hours",
          "he refused his 0400 bottle",
          "he vomited twice before 0300"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "A risk and the evidence for it.",
          "tactic": "Cause-and-effect scores as a pair.",
          "frame": "Which loss is still running?"
        },
        "why": "His losses continue while his urine output is already low, so his deficit can deepen quickly. One refused bottle is weak evidence for low glucose, and he has kept fluids down since 0300."
      },
      {
        "id": "pb2-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "sata",
        "cards": [
          "pb-ors"
        ],
        "stem": "Which belong in his plan? Select all that apply.",
        "options": [
          "Oral rehydration solution in small, frequent amounts",
          "Weigh him daily on the same scale",
          "Weigh his diapers to measure output",
          "Dilute his formula to half strength until the diarrhea stops",
          "Stop all fluids for 24 hours to rest his bowel",
          "Teach his parents the signs of worsening dehydration"
        ],
        "key": [
          0,
          1,
          2,
          5
        ],
        "lens": {
          "decoder": "Which parts fit moderate dehydration?",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Match the plan to the grade you found."
        },
        "why": "Oral rehydration, daily weights, weighed diapers and parent teaching fit moderate dehydration. Formula isn’t diluted; his usual feeding restarts once he is rehydrated. NPO is for severe dehydration with IV replacement."
      },
      {
        "id": "pb2-q5",
        "cjmm": "Take action",
        "station": "math",
        "type": "calc",
        "cards": [
          "pb-ors"
        ],
        "stem": "His wet diaper weighs 62 g. The same diaper weighed 24 g dry. How much urine did he pass?",
        "unit": "mL",
        "key": [
          38
        ],
        "tol": 0,
        "round": "Whole number.",
        "lens": {
          "decoder": "Grams into mL.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Wet minus dry, then convert."
        },
        "why": "62 g − 24 g = 38 g, and 1 g of diaper weight equals 1 mL of urine, so 38 mL."
      },
      {
        "id": "pb2-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "pb-ors"
        ],
        "stem": "1500 recheck. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Four wet diapers since 0700"
          },
          {
            "label": "Tears when crying; moist mouth"
          },
          {
            "label": "Weight 9.3 kg"
          },
          {
            "label": "His mother gave 120 mL of the solution at once from a bottle, and he vomited"
          }
        ],
        "blanks": [
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ]
        ],
        "key": [
          0,
          0,
          0,
          1
        ],
        "lens": {
          "decoder": "One status per finding.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Is the plan being carried out the way it was taught?"
        },
        "why": "Output, tears and weight show rehydration working. A large amount at once can trigger vomiting; reteach small, frequent amounts."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Health Alterations & Nursing Skills (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Physiological Adaptation",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      33
    ]
  },
  {
    "id": "pb-c3",
    "version": "0.2",
    "status": "draft",
    "title": "After the fourth baby",
    "client_need": "Physiological Adaptation",
    "gate": "Physiological Adaptation: Body Systems",
    "topic": "Maternity",
    "activity": "PA: alterations in body systems; hemodynamics; illness management",
    "patient": {
      "alias": "Ms. Nakamura, 34",
      "setting": "Postpartum unit, early morning",
      "one_liner": "Fourth birth, vaginal, after a 22-hour labor. Baby weighed 4.4 kg. Chronic hypertension."
    },
    "cast": {
      "handoff": "Theo, the labor nurse"
    },
    "timeline": [
      {
        "t": "0610",
        "kind": "note",
        "data": "Vaginal birth after a 22-hour labor. Fourth baby, 4.4 kg. Chronic hypertension."
      },
      {
        "t": "0700",
        "kind": "note",
        "data": "Fundus firm, midline, at the umbilicus. Lochia rubra, moderate. BP 148/96. HR 84."
      },
      {
        "t": "0745",
        "kind": "note",
        "data": "Pad soaked in 15 minutes. HR 108. BP 118/74. Says she feels lightheaded and cold."
      }
    ],
    "handoff": {
      "speaker": "Theo, the labor nurse",
      "script": [
        "She had a long labor and a big baby: 4.4 kg.",
        "Her fundus was firm at the midline at 0700.",
        "She has chronic hypertension; her BP was 148/96 after the birth.",
        "Her fundus was drifting up and to the right at 0730 and she hasn’t voided since the birth, but she’s resting, so I’ll get her up later."
      ],
      "flaw": 3,
      "why": "A full bladder pushes the uterus up and to the side and keeps it from contracting. She needs to empty her bladder now, by voiding or catheter."
    },
    "cards": [
      {
        "id": "pb-pph",
        "topic": "Physiological Adaptation",
        "front": "Postpartum hemorrhage: definition, causes and first moves?",
        "back": "Within 24 hours of birth, cumulative blood loss >= 1,000 mL or bleeding with signs or symptoms of hypovolemia constitutes postpartum hemorrhage under the ACOG definition. Respond to concerning bleeding earlier."
      },
      {
        "id": "pb-methergine",
        "topic": "Physiological Adaptation",
        "front": "Methylergonovine: what do you check first?",
        "back": "Blood pressure. It causes vasoconstriction and can cause severe hypertension, so it is contraindicated with hypertension. Given only after the placenta is delivered; hold and notify for a rising BP."
      }
    ],
    "items": [
      {
        "id": "pb3-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "pb-pph"
        ],
        "stem": "It is 0745. Highlight the findings that need action.",
        "tokens": [
          "Fundus soft and boggy.",
          "Fundus 2 cm above the umbilicus, to the right.",
          "Pad soaked in 15 minutes.",
          "Heart rate 108.",
          "Has not voided since the birth.",
          "Fed her baby well at 0700.",
          "Lochia rubra, moderate, at 0700.",
          "BP 118/74 (was 148/96)."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4,
          7
        ],
        "lens": {
          "decoder": "Signs of bleeding and a cause.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Compare with her 0700 findings."
        },
        "why": "A boggy, displaced fundus, a pad soaked in 15 minutes, a rising pulse, a BP 30 mm Hg below her usual and an unemptied bladder need action. Feeding well and moderate rubra lochia earlier are expected."
      },
      {
        "id": "pb3-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "cloze",
        "cards": [
          "pb-pph"
        ],
        "stem": "Complete your read.",
        "parts": [
          "The soft fundus points to uterine",
          0,
          ", made worse by",
          1,
          "."
        ],
        "blanks": [
          [
            "atony",
            "rupture",
            "inversion"
          ],
          [
            "a full bladder",
            "a vaginal laceration",
            "a perineal hematoma"
          ]
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Cause, then what is making it worse.",
          "tactic": "Drop-down sentences score 0/1 per blank.",
          "frame": "Which finding explains why the fundus moved up and to one side?"
        },
        "why": "A soft uterus is atony. A fundus pushed up and to the right in a client who hasn’t voided points to a full bladder. A laceration bleeds with a firm fundus, and a hematoma causes severe pain and pressure."
      },
      {
        "id": "pb3-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "single",
        "cards": [
          "pb-pph"
        ],
        "stem": "You objected. What is the most urgent problem?",
        "options": [
          "Hemorrhage from uterine atony",
          "Bleeding from an unrepaired vaginal laceration",
          "A perineal hematoma",
          "Preeclampsia superimposed on her chronic hypertension"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "One first priority.",
          "tactic": "Single answer, 0/1.",
          "frame": "Which problem is costing her blood right now?"
        },
        "why": "A boggy fundus with heavy bleeding and a rising pulse is atony with early hemorrhage. A laceration bleeds with a firm fundus, a hematoma causes severe pain and pressure, and her BP is falling, not rising."
      },
      {
        "id": "pb3-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "pb-pph",
          "pb-methergine"
        ],
        "stem": "Your hand of care cards. Play or trap?",
        "rows": [
          "Massage the fundus until firm",
          "Help her empty her bladder, by catheter if needed",
          "Weigh her pads",
          "Methylergonovine IM as the first drug, since bleeding is heavy",
          "Notify the provider now and report the estimated blood loss",
          "Wait an hour to see if the bleeding slows"
        ],
        "cols": [
          "Play",
          "Trap"
        ],
        "key": [
          0,
          0,
          0,
          1,
          0,
          1
        ],
        "lens": {
          "decoder": "One decision per card.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Is each card safe for this client, right now?"
        },
        "why": "Massage, emptying the bladder, measuring loss and escalating are the plan. Methylergonovine is contraindicated with her hypertension, and waiting lets the loss grow."
      },
      {
        "id": "pb3-q5",
        "cjmm": "Take action",
        "station": "math",
        "type": "calc",
        "cards": [
          "pb-pph"
        ],
        "stem": "Her soaked pad weighs 168 g. A dry pad of the same kind weighs 18 g. How much blood is on the pad?",
        "unit": "mL",
        "key": [
          150
        ],
        "tol": 0,
        "round": "Whole number.",
        "lens": {
          "decoder": "Grams into mL.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Wet minus dry, then convert."
        },
        "why": "168 g − 18 g = 150 g, and 1 g equals 1 mL, so about 150 mL on one pad in 15 minutes."
      },
      {
        "id": "pb3-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "pb-pph"
        ],
        "stem": "After she voided 600 mL and the fundus was massaged. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "0800: fundus firm, midline, at the umbilicus"
          },
          {
            "label": "0830: pad weighs 30 g"
          },
          {
            "label": "0830: HR 88, BP 136/86"
          },
          {
            "label": "0900: fundus soft again"
          }
        ],
        "blanks": [
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ]
        ],
        "key": [
          0,
          0,
          0,
          1
        ],
        "lens": {
          "decoder": "One status per finding.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Read the times in order; the last word wins."
        },
        "why": "A firm midline fundus, a light pad and settling vital signs show the plan working. A fundus that softens again means atony is recurring: massage and notify the provider."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Health Alterations & Nursing Skills (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Physiological Adaptation",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      27,
      29
    ]
  },
  {
    "id": "pb-c4",
    "version": "0.2",
    "status": "draft",
    "title": "Thirty percent",
    "client_need": "Physiological Adaptation",
    "gate": "Physiological Adaptation: Body Systems",
    "topic": "Integumentary",
    "activity": "PA: fluid and electrolyte imbalance; medical emergencies; hemodynamics",
    "patient": {
      "alias": "Mr. Ferreira, 40",
      "setting": "Emergency department, then burn unit",
      "one_liner": "House fire at 0830. Partial- and full-thickness burns over 30% of his body. Weight 80 kg."
    },
    "cast": {
      "handoff": "Dex, the ED nurse"
    },
    "timeline": [
      {
        "t": "0830",
        "kind": "note",
        "data": "Rescued from a house fire after several minutes in a smoke-filled room."
      },
      {
        "t": "0900",
        "kind": "note",
        "data": "Burns to chest and both arms, 30% total body surface area. A full-thickness burn circles the left forearm. 100% oxygen by nonrebreather. Urinary catheter in."
      },
      {
        "t": "0900",
        "kind": "vitals",
        "data": "HR 118. BP 122/74. RR 26. SpO₂ 98% on 100% oxygen."
      }
    ],
    "handoff": {
      "speaker": "Dex, the ED nurse",
      "script": [
        "His IV is in his right upper arm, above the burns, on unburned skin.",
        "His voice was hoarse when he came in, but his SpO₂ is 98%, so his airway is fine.",
        "He is on 100% oxygen by nonrebreather.",
        "A urinary catheter is in."
      ],
      "flaw": 1,
      "why": "Hoarseness after smoke exposure points to an inhalation injury, and swelling can close the airway over the next hours. A normal pulse oximetry reading doesn’t rule out carbon monoxide or airway injury."
    },
    "cards": [
      {
        "id": "pb-burn-airway",
        "topic": "Physiological Adaptation",
        "front": "Smoke inhalation: what do you look for, and why worry?",
        "back": "Singed nasal hairs, hoarse voice, stridor or wheezing, sooty sputum, swollen oropharynx, tachycardia, agitation. Airway is the priority: mucosal edema can obstruct the airway, especially in the first 24 to 48 hours. 100% oxygen by nonrebreather until carboxyhemoglobin is below 15%; intubate early if needed."
      },
      {
        "id": "pb-burn-fluids",
        "topic": "Physiological Adaptation",
        "front": "Burn fluid resuscitation: how is it judged?",
        "back": "Formulas such as Parkland give lactated Ringer’s by weight and % TBSA, half in the first 8 hours. Titrate to urine output of 30–50 mL/h; slow the rate if output exceeds 50 mL/h. Also: IV access on unburned skin, NPO, IV pain medication, remove jewelry, watch circumferential burns for compartment syndrome."
      }
    ],
    "items": [
      {
        "id": "pb4-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "pb-burn-airway"
        ],
        "stem": "Open his ED note. Highlight the findings that need action or close watching.",
        "tokens": [
          "Hoarse voice.",
          "Singed nasal hairs.",
          "Black, sooty sputum.",
          "Full-thickness burn circling the left forearm.",
          "Heart rate 118.",
          "Tetanus booster 3 years ago.",
          "Alert and answering questions."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4
        ],
        "lens": {
          "decoder": "Airway, circulation, limb.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Which findings could get worse over the next few hours?"
        },
        "why": "Each keyed finding can get worse over the next few hours and needs action or close watching. A recent tetanus booster and clear mentation need no action."
      },
      {
        "id": "pb4-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "matrixMulti",
        "cards": [
          "pb-burn-airway",
          "pb-burn-fluids"
        ],
        "stem": "Tick the risk each finding supports. Tick every column that applies.",
        "rows": [
          "Hoarse voice",
          "Sooty sputum",
          "Burn circling the left forearm",
          "30% of his body surface burned",
          "Urine 25 mL in the first hour"
        ],
        "cols": [
          "Airway risk",
          "Circulation risk"
        ],
        "key": [
          [
            0
          ],
          [
            0
          ],
          [
            1
          ],
          [
            1
          ],
          [
            1
          ]
        ],
        "lens": {
          "decoder": "Two kinds of risk.",
          "tactic": "This grid is +/− per column: each column is scored on its own and can’t go below 0.",
          "frame": "Ask whether each finding threatens the airway or blood flow."
        },
        "why": "Hoarseness and sooty sputum point to an airway at risk. A large burn shifts fluid out of the vessels, a circumferential burn compresses a limb, and low urine output reflects lost volume."
      },
      {
        "id": "pb4-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "dyad",
        "cards": [
          "pb-burn-airway"
        ],
        "stem": "You objected. Now finish the objection.",
        "before": "His most urgent risk is",
        "middle": "because of",
        "after": ".",
        "left": [
          "airway obstruction from swelling",
          "hypovolemic shock from fluid shift",
          "infection of the burn wounds"
        ],
        "right": [
          "hoarseness, singed nasal hairs and sooty sputum",
          "a heart rate of 118 with a 30% burn",
          "open, blistered skin over 30% of his body"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "A risk and the evidence for it.",
          "tactic": "Cause-and-effect scores as a pair.",
          "frame": "Which threat could kill him first?"
        },
        "why": "Swelling can close his airway within hours, and that kills fastest. Shock is a real risk that fluid resuscitation addresses, and infection comes later."
      },
      {
        "id": "pb4-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "sata",
        "cards": [
          "pb-burn-airway",
          "pb-burn-fluids"
        ],
        "stem": "Which belong in his plan? Select all that apply.",
        "options": [
          "Prepare for early intubation",
          "Lactated Ringer’s by the prescribed formula",
          "Head of the bed at 30 degrees or more",
          "Check pulses and sensation in the left hand",
          "Pain medication by IM injection",
          "Remove his rings and watch",
          "Oral fluids to replace his losses"
        ],
        "key": [
          0,
          1,
          2,
          3,
          5
        ],
        "lens": {
          "decoder": "Which parts protect airway, volume and limbs?",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Think about what swells over the next few hours."
        },
        "why": "Early airway planning, formula fluids, head elevation, limb checks and removing jewelry before swelling are the plan. IM absorption is unreliable after a major burn, so pain medication is given IV, and he stays NPO."
      },
      {
        "id": "pb4-q5",
        "cjmm": "Take action",
        "station": "math",
        "type": "calc",
        "cards": [
          "pb-burn-fluids"
        ],
        "stem": "Prescribed: lactated Ringer’s, 4 mL × kg × % TBSA over 24 hours, half in the first 8 hours. He weighs 80 kg with a 30% burn. Assume the first 8-hour period starts when this infusion starts. What hourly rate runs for the first 8 hours?",
        "unit": "mL/h",
        "key": [
          600
        ],
        "tol": 0,
        "round": "Whole number.",
        "lens": {
          "decoder": "Formula, then half, then per hour.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Work out the 24-hour total before you split it."
        },
        "why": "4 × 80 × 30 = 9,600 mL in 24 hours. Half is 4,800 mL over 8 hours, so 600 mL/h. Urine output then guides the rate."
      },
      {
        "id": "pb4-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "pb-burn-fluids",
          "pb-burn-airway"
        ],
        "stem": "1200 recheck. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Urine 18 mL in the last hour"
          },
          {
            "label": "Left hand cool and numb, weak radial pulse"
          },
          {
            "label": "Voice unchanged, no stridor"
          },
          {
            "label": "BP 118/72, alert and oriented"
          }
        ],
        "blanks": [
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ]
        ],
        "key": [
          1,
          1,
          0,
          0
        ],
        "lens": {
          "decoder": "One status per finding.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "What is the urine output target in burn resuscitation?"
        },
        "why": "Urine below 30 mL/h means resuscitation is behind. A cool, numb hand with a weak pulse means the circumferential burn is compressing it, and he may need an escharotomy. His airway and mentation are holding."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Health Alterations & Nursing Skills (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Physiological Adaptation",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      43,
      70
    ]
  },
  {
    "id": "pb-c5",
    "version": "0.2",
    "status": "draft",
    "title": "Sleepy since 2200",
    "client_need": "Physiological Adaptation",
    "gate": "Physiological Adaptation: Body Systems",
    "topic": "Neurological",
    "activity": "PA: alterations in body systems; pathophysiology; hemodynamics",
    "patient": {
      "alias": "Mrs. Kowalczyk, 74",
      "setting": "Neuro step-down unit, evening shift",
      "one_liner": "Fell at home on warfarin. Small subdural bleed on CT. Admitted for neuro checks."
    },
    "cast": {
      "handoff": "Mina, the evening nurse"
    },
    "timeline": [
      {
        "t": "1800",
        "kind": "note",
        "data": "Fell at home. Takes warfarin for atrial fibrillation; reversed per protocol on admission. CT: small subdural hematoma."
      },
      {
        "t": "2230",
        "kind": "note",
        "data": "Vomited once; ondansetron given."
      }
    ],
    "handoff": {
      "speaker": "Mina, the evening nurse",
      "script": [
        "Her warfarin was reversed on admission per protocol; the repeat INR at 1600 was 1.3.",
        "She’s been sleepier since 2200, but it’s late and she’s 74, so I let her rest.",
        "Head of the bed is at 30 degrees.",
        "Her daughter went home at 2100 and wants a call with any change."
      ],
      "flaw": 1,
      "why": "A falling level of consciousness is the earliest and most sensitive sign of rising intracranial pressure. It is reported, not explained away by the hour or her age."
    },
    "cards": [
      {
        "id": "pb-icp-signs",
        "topic": "Physiological Adaptation",
        "front": "Rising intracranial pressure: which signs, early and late?",
        "back": "Earliest and most sensitive: a change in level of consciousness. Also headache, abnormal respirations, vomiting, pupil changes, fever. Late: rising systolic pressure with widening pulse pressure and a slowing heart rate, posturing, seizures."
      },
      {
        "id": "pb-icp-care",
        "topic": "Physiological Adaptation",
        "front": "Rising ICP: what helps and what harms?",
        "back": "Head of bed 30–40 degrees, head midline, no neck or hip flexion, no Trendelenburg. Prevent hypoxia; reduce stimulation; prevent shivering; avoid coughing, straining and Valsalva. Cerebral perfusion pressure = MAP − ICP; normal 70–100 mm Hg, below 50 means ischemia."
      }
    ],
    "items": [
      {
        "id": "pb5-q1",
        "cjmm": "Recognize cues",
        "station": "overnight",
        "type": "highlightTable",
        "cards": [
          "pb-icp-signs"
        ],
        "stem": "Highlight the 2300 readings that need action.",
        "head": [
          "Check",
          "1900",
          "2100",
          "2300"
        ],
        "rows": [
          {
            "label": "Glasgow Coma Scale",
            "cells": [
              "15",
              "14",
              "12"
            ]
          },
          {
            "label": "Blood pressure",
            "cells": [
              "146/84",
              "152/82",
              "184/74"
            ]
          },
          {
            "label": "Heart rate",
            "cells": [
              "80",
              "72",
              "56"
            ]
          },
          {
            "label": "Pupils",
            "cells": [
              "Equal, brisk",
              "Equal, brisk",
              "Right 5 mm, sluggish; left 3 mm, brisk"
            ]
          },
          {
            "label": "Left hand grip",
            "cells": [
              "Strong",
              "Strong",
              "Weak"
            ]
          },
          {
            "label": "Temperature",
            "cells": [
              "36.8 °C",
              "36.9 °C",
              "37.0 °C"
            ]
          }
        ],
        "key": [
          2,
          5,
          8,
          11,
          14
        ],
        "lens": {
          "decoder": "Only the 2300 column, only what needs action.",
          "tactic": "Highlight in a table uses +/− scoring.",
          "frame": "Read each row left to right; look at the gap between the two BP numbers."
        },
        "why": "Her GCS, blood pressure, pulse, pupils and grip have all changed since 1900 and need action. Her temperature has not."
      },
      {
        "id": "pb5-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "cloze",
        "cards": [
          "pb-icp-signs"
        ],
        "stem": "Complete your read.",
        "parts": [
          "A falling GCS with a rising systolic pressure, a",
          0,
          "pulse pressure and a",
          1,
          "heart rate points to rising intracranial pressure."
        ],
        "blanks": [
          [
            "widening",
            "narrowing",
            "steady"
          ],
          [
            "slowing",
            "racing",
            "irregular"
          ]
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Two blanks, one pattern.",
          "tactic": "Drop-down sentences score 0/1 per blank.",
          "frame": "Work out her pulse pressure at 1900 and at 2300."
        },
        "why": "Her pulse pressure went from 62 to 110 and her heart rate from 80 to 56: the late pattern of rising intracranial pressure."
      },
      {
        "id": "pb5-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "single",
        "cards": [
          "pb-icp-signs"
        ],
        "stem": "You objected. Which explanation fits best?",
        "options": [
          "An enlarging subdural bleed raising intracranial pressure",
          "Normal evening drowsiness in an older adult",
          "Dehydration from vomiting",
          "A side effect of ondansetron"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "One explanation for all the changes.",
          "tactic": "Single answer, 0/1.",
          "frame": "Which explanation also accounts for the pupil and the pulse?"
        },
        "why": "She has a known subdural bleed after a fall on warfarin, and every change points to rising pressure. Sleepiness, dehydration or a drug effect wouldn’t produce an unequal pupil with this BP and pulse pattern."
      },
      {
        "id": "pb5-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "pb-icp-care"
        ],
        "stem": "Your hand of care cards. Play or trap?",
        "rows": [
          "Notify the provider now",
          "Keep the head of the bed at 30 degrees, head midline",
          "Avoid flexing her neck and hips",
          "Lay her flat to improve blood flow to the brain",
          "Have her cough forcefully every hour to clear her lungs",
          "Reduce noise and stimulation"
        ],
        "cols": [
          "Play",
          "Trap"
        ],
        "key": [
          0,
          0,
          0,
          1,
          1,
          0
        ],
        "lens": {
          "decoder": "One decision per card.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Does the card help blood drain from the head, or raise the pressure inside it?"
        },
        "why": "Escalation, head elevation in line, no flexion and a quiet room all lower intracranial pressure. Lying flat and forceful coughing raise it."
      },
      {
        "id": "pb5-q5",
        "cjmm": "Take action",
        "station": "math",
        "type": "calc",
        "cards": [
          "pb-icp-care"
        ],
        "stem": "In the neuro ICU, her ICP monitor reads 28 mm Hg and her mean arterial pressure is 82 mm Hg. What is her cerebral perfusion pressure?",
        "unit": "mm Hg",
        "key": [
          54
        ],
        "tol": 0,
        "round": "Whole number.",
        "lens": {
          "decoder": "Perfusion pressure from two readings.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Pressure pushing blood in, minus pressure pushing back."
        },
        "why": "CPP = MAP − ICP = 82 − 28 = 54 mm Hg, below the normal 70–100. Her brain is underperfused, close to the ischemic range below 50."
      },
      {
        "id": "pb5-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "pb-icp-care"
        ],
        "stem": "The day after her hematoma was evacuated. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "GCS 14, follows commands"
          },
          {
            "label": "CPP 74 mm Hg"
          },
          {
            "label": "Shivering under the cooling blanket"
          },
          {
            "label": "Straining to have a bowel movement"
          }
        ],
        "blanks": [
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ],
          [
            "On track",
            "Needs action"
          ]
        ],
        "key": [
          0,
          0,
          1,
          1
        ],
        "lens": {
          "decoder": "One status per finding.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Which activities raise the pressure inside the skull?"
        },
        "why": "Her mentation and perfusion pressure are recovering. Shivering and straining both raise intracranial pressure, so they are prevented and reported."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Pharmacology (CC-BY 4.0) & FDA DailyMed Prescribing Information",
        "license": "CC-BY 4.0 / Public domain"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Physiological Adaptation",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      59,
      70
    ]
  }
];
  if (typeof module !== 'undefined' && module.exports) module.exports = ARR;
  else root.CASES = (root.CASES || []).concat(ARR);
})(this);
