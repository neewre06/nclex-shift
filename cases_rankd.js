/* NCLEX Shift v0.54-R1 — Sanitized Learner Case Bank (cases_rankd.js)
 * Clinical Draft — Human RN Verification Pending.
 * Author-only commercial metadata physically excluded at build time.
 */
(function (root) {
  var ARR = [
  {
    "id": "ph-c1",
    "version": "0.2",
    "status": "draft",
    "title": "Yellow halos",
    "client_need": "Pharmacological and Parenteral Therapies",
    "topic": "Cardiovascular",
    "activity": "Pharm: adverse effects, expected actions, medication administration",
    "patient": {
      "alias": "Mrs. Okafor, 78",
      "setting": "Adult med-surg unit, day shift",
      "one_liner": "Heart failure, on digoxin and furosemide. Not eating, and the lights look strange."
    },
    "cast": {
      "handoff": "Rosa, the night nurse"
    },
    "timeline": [
      {
        "t": "0700",
        "kind": "note",
        "data": "Heart failure. Takes digoxin 0.125 mg daily and furosemide 40 mg daily. Nausea and poor appetite for 2 days."
      },
      {
        "t": "0700",
        "kind": "vitals",
        "data": "Apical pulse 52, irregular (counted for 1 full minute). BP 128/76. RR 18."
      },
      {
        "t": "0730",
        "kind": "lab",
        "data": "Potassium 3.1 mEq/L."
      },
      {
        "t": "0900",
        "kind": "lab",
        "data": "Digoxin level 2.6 ng/mL.",
        "from_item": 3
      }
    ],
    "handoff": {
      "speaker": "Rosa, the night nurse",
      "script": [
        "Mrs. Okafor slept most of the night.",
        "Her apical was 52 at 0600, so I gave the digoxin early and charted it; she’s just slow.",
        "She says the lights have a yellow tinge.",
        "Potassium is pending."
      ],
      "flaw": 1,
      "why": "Digoxin is held when the apical pulse is below 60 and the provider is notified. Giving it anyway, with signs of toxicity, adds to the problem."
    },
    "cards": [
      {
        "id": "pc-digoxin",
        "topic": "Pharmacological and Parenteral Therapies",
        "front": "Digoxin: when do you hold it, and what are the signs of toxicity?",
        "back": "Count the apical pulse for a full minute; hold the dose and notify the provider if it is below 60. Toxicity: anorexia, nausea, vomiting, blurred or yellow vision and dysrhythmias. Levels above 2 ng/mL are usually toxic."
      },
      {
        "id": "pc-digoxin-k",
        "topic": "Pharmacological and Parenteral Therapies",
        "front": "Why does low potassium matter for a client on digoxin?",
        "back": "Hypokalemia increases the risk of digoxin toxicity. Loop diuretics such as furosemide cause potassium loss, so potassium is monitored closely."
      }
    ],
    "items": [
      {
        "id": "ph1-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "pc-digoxin"
        ],
        "stem": "Open her morning note. Highlight the findings that suggest a medication problem or raise its risk.",
        "tokens": [
          "Nausea and poor appetite for 2 days.",
          "Says the lights look yellow.",
          "Apical pulse 52 and irregular.",
          "Potassium 3.1 mEq/L.",
          "Takes furosemide 40 mg daily.",
          "Lungs: fine crackles at the bases, unchanged from admission.",
          "Weight unchanged from yesterday.",
          "BP 128/76."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4
        ],
        "lens": {
          "decoder": "Signs, numbers and a cause.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Look for a medication pattern, not five separate problems."
        },
        "why": "Anorexia, nausea, yellow vision and a slow irregular pulse are digoxin toxicity signs. Low potassium raises that risk, and furosemide is the likely cause of the potassium loss. Her crackles and weight are unchanged and her BP is normal, so her heart failure isn’t the new problem."
      },
      {
        "id": "ph1-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "drag",
        "cards": [
          "pc-digoxin-k"
        ],
        "stem": "Build your read. Not every word is used.",
        "parts": [
          "Her symptoms fit digoxin",
          0,
          ", made more likely by low",
          1,
          "from her",
          2,
          "."
        ],
        "bank": [
          "toxicity",
          "potassium",
          "furosemide",
          "allergy",
          "sodium",
          "crosswords"
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "Problem, risk factor, cause.",
          "tactic": "Drag-and-drop scores 0/1 per space.",
          "frame": "Name the problem, then ask what makes it more likely."
        },
        "why": "The pattern fits digoxin toxicity. Hypokalemia increases that risk, and the loop diuretic furosemide is a common cause of potassium loss."
      },
      {
        "id": "ph1-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "dyad",
        "cards": [
          "pc-digoxin"
        ],
        "stem": "You objected. Now finish the objection.",
        "before": "She is most at risk of",
        "middle": "as shown by",
        "after": ".",
        "left": [
          "a worsening dysrhythmia from digoxin toxicity",
          "dehydration from poor intake",
          "a fall from weakness"
        ],
        "right": [
          "a slow irregular pulse with a level of 2.6 ng/mL",
          "nausea with two days of poor intake",
          "her diuretic and low potassium"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "A risk and the evidence for it.",
          "tactic": "Cause-and-effect scores as a pair.",
          "frame": "Which risk is most dangerous if it continues?"
        },
        "why": "A level above 2 ng/mL with low potassium and an irregular pulse of 52 points to toxicity that can cause life-threatening dysrhythmias. The other risks are real but slower."
      },
      {
        "id": "ph1-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "pc-digoxin",
          "pc-digoxin-k"
        ],
        "stem": "Your hand of care cards. Play or trap?",
        "rows": [
          "Hold the next digoxin dose",
          "Report the pulse, potassium and digoxin level to the provider",
          "Give the dose with food to ease her nausea",
          "Ask the provider about potassium replacement",
          "Count the apical pulse for a full minute before any future dose"
        ],
        "cols": [
          "Play",
          "Trap"
        ],
        "key": [
          0,
          0,
          1,
          0,
          0
        ],
        "lens": {
          "decoder": "One decision per card.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "When a drug may be causing harm, what comes before the next dose?"
        },
        "why": "With toxicity signs, the dose is held and the provider is told. Correcting the low potassium reduces toxicity risk, and the apical pulse is always counted for a full minute. Food doesn’t make a toxic dose safe."
      },
      {
        "id": "ph1-q5",
        "cjmm": "Take action",
        "station": "math",
        "type": "calc",
        "cards": [
          "pc-digoxin"
        ],
        "stem": "On day 5, with her level now 0.8 ng/mL and her vision clear, the provider restarts digoxin 0.125 mg daily. Pharmacy sends 0.25 mg tablets. How many tablets do you give?",
        "unit": "tablet",
        "key": [
          0.5
        ],
        "tol": 0,
        "round": "Use a decimal.",
        "lens": {
          "decoder": "Desired over have.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Desired over have, then sanity-check against a whole tablet."
        },
        "why": "0.125 mg ÷ 0.25 mg per tablet = 0.5 tablet. A dose that needs splitting is worth a second check before giving."
      },
      {
        "id": "ph1-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "pc-digoxin-k"
        ],
        "stem": "Day 3 recheck. Is each finding improving?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Apical pulse 68, regular"
          },
          {
            "label": "Potassium 3.8 mEq/L"
          },
          {
            "label": "Still sees yellow halos around lights"
          },
          {
            "label": "Eating half of each meal"
          }
        ],
        "blanks": [
          [
            "Improving",
            "Needs action"
          ],
          [
            "Improving",
            "Needs action"
          ],
          [
            "Improving",
            "Needs action"
          ],
          [
            "Improving",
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
          "frame": "One persisting toxicity sign is enough to report."
        },
        "why": "Her pulse, potassium and appetite are recovering. Persisting visual changes are still a toxicity sign and need reporting before the next dose."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Pharmacology (CC-BY 4.0) & FDA DailyMed Prescribing Information",
        "license": "CC-BY 4.0 / Public domain"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Pharmacological and Parenteral Therapies",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      54
    ]
  },
  {
    "id": "ph-c2",
    "version": "0.2",
    "status": "draft",
    "title": "Quiet at 0400",
    "client_need": "Pharmacological and Parenteral Therapies",
    "topic": "Endocrine",
    "activity": "Pharm: adverse effects; medication administration (insulin)",
    "patient": {
      "alias": "Mr. Haddad, 64",
      "setting": "Adult med-surg unit, night shift",
      "one_liner": "Type 2 diabetes on insulin and metoprolol. His heart rate never rose. His glucose fell anyway."
    },
    "cast": {
      "handoff": "Rosa, who covered your break"
    },
    "timeline": [
      {
        "t": "2100",
        "kind": "note",
        "data": "Type 2 diabetes on evening insulin. Takes metoprolol for hypertension. Ate half his dinner."
      },
      {
        "t": "0400",
        "kind": "note",
        "data": "Damp sheets. Shaky and anxious. Alert, oriented and able to swallow."
      }
    ],
    "handoff": {
      "speaker": "Rosa, who covered your break",
      "script": [
        "Mr. Haddad got his evening insulin at 2100.",
        "He ate about half his dinner.",
        "His sugar was 52 at 0400, so I ordered his breakfast tray early; it comes at 0700.",
        "Heart rate has been steady in the 70s all night."
      ],
      "flaw": 2,
      "why": "A glucose of 52 is treated now with 15 g of simple carbohydrate and rechecked in 15 minutes. Waiting three hours for a tray lets it fall further."
    },
    "cards": [
      {
        "id": "pc-rule15",
        "topic": "Pharmacological and Parenteral Therapies",
        "front": "Glucose below 70 mg/dL in an alert client who can swallow: what do you do?",
        "back": "Give 15 g of simple carbohydrate (½ cup juice or glucose gel), recheck in 15 minutes, repeat if still below 70, then give a snack with protein and complex carbohydrate. High-fat foods slow absorption. With altered consciousness, skip oral: IV 50% dextrose or glucagon per protocol."
      },
      {
        "id": "pc-unaware",
        "topic": "Pharmacological and Parenteral Therapies",
        "front": "Who may not show the warning signs of hypoglycemia?",
        "back": "Clients taking beta blockers, older clients and those with frequent episodes: hypoglycemia unawareness. Signs can be missing until the glucose is dangerously low."
      }
    ],
    "items": [
      {
        "id": "ph2-q1",
        "cjmm": "Recognize cues",
        "station": "overnight",
        "type": "highlightTable",
        "cards": [
          "pc-unaware"
        ],
        "stem": "Back from your rounds. Highlight the 0400 readings that need action.",
        "head": [
          "Check",
          "2200",
          "0200",
          "0400"
        ],
        "rows": [
          {
            "label": "Glucose (mg/dL)",
            "cells": [
              "148",
              "96",
              "52"
            ]
          },
          {
            "label": "Behavior",
            "cells": [
              "Calm",
              "Restless",
              "Shaky, anxious"
            ]
          },
          {
            "label": "Heart rate",
            "cells": [
              "72",
              "74",
              "76"
            ]
          },
          {
            "label": "Skin",
            "cells": [
              "Dry",
              "Dry",
              "Damp sheets"
            ]
          }
        ],
        "key": [
          2,
          5,
          11
        ],
        "lens": {
          "decoder": "Only the 0400 column, only what needs action.",
          "tactic": "Highlight in a table uses +/− scoring.",
          "frame": "Read each row left to right."
        },
        "why": "A glucose of 52 with shakiness, anxiety and sweating needs action now. His heart rate stayed normal; ask yourself why before the next question."
      },
      {
        "id": "ph2-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "cloze",
        "cards": [
          "pc-unaware"
        ],
        "stem": "Complete your read.",
        "parts": [
          "His heart rate did not rise because he takes",
          0,
          ", which can hide warning signs. This is called",
          1,
          "."
        ],
        "blanks": [
          [
            "metoprolol",
            "his evening insulin",
            "eating half his dinner"
          ],
          [
            "hypoglycemia unawareness",
            "the dawn phenomenon",
            "insulin lipodystrophy"
          ]
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Cause, then name.",
          "tactic": "Drop-down sentences score 0/1 per blank.",
          "frame": "Ask why an expected warning sign might be missing."
        },
        "why": "Beta blockers blunt the adrenergic warning signs of hypoglycemia, so the glucose can fall far before anything looks wrong. That is hypoglycemia unawareness."
      },
      {
        "id": "ph2-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "dyad",
        "cards": [
          "pc-rule15"
        ],
        "stem": "You objected. Now finish the objection.",
        "before": "The most urgent problem is",
        "middle": "because",
        "after": ".",
        "left": [
          "hypoglycemia that can worsen within minutes",
          "high glucose after breakfast",
          "a fall at night"
        ],
        "right": [
          "his glucose is 52 and he is shaky and sweating now",
          "he ate half his dinner",
          "his heart rate is steady in the 70s"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "A risk and the evidence for it.",
          "tactic": "Cause-and-effect scores as a pair.",
          "frame": "What gets worse if it waits until 0700?"
        },
        "why": "A glucose of 52 with adrenergic signs can fall further within minutes, and his beta blocker may hide how low it gets. Half a dinner raises later risk; it isn’t the problem right now."
      },
      {
        "id": "ph2-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "group",
        "cards": [
          "pc-rule15"
        ],
        "stem": "Build your plan. In each group, select every card that fits.",
        "groups": [
          {
            "label": "Right now",
            "options": [
              "Give 15 g of simple carbohydrate, such as ½ cup of juice",
              "Recheck his glucose in 15 minutes",
              "Give a cheese sandwich first, it lasts longer"
            ]
          },
          {
            "label": "If he is still below 70",
            "options": [
              "Give another 15 g of simple carbohydrate",
              "Wait for breakfast",
              "Recheck again in 15 minutes"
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
            2
          ]
        ],
        "lens": {
          "decoder": "Two groups, each with a trap.",
          "tactic": "Grouped select-all is +/− scoring.",
          "frame": "Can he swallow safely? Then follow the 15-15 rule."
        },
        "why": "Simple carbohydrate works fastest; high-fat foods slow absorption. Recheck at 15 minutes and repeat the 15 g if the glucose is still below 70."
      },
      {
        "id": "ph2-q5",
        "cjmm": "Take action",
        "station": "board",
        "type": "ordered",
        "cards": [
          "pc-rule15"
        ],
        "stem": "His glucose is back above 70. Put the after-recovery steps in order.",
        "options": [
          "Document the episode and your actions",
          "Give a snack with protein and complex carbohydrate",
          "Report to the provider and review the cause",
          "Confirm the recheck is 70 mg/dL or above"
        ],
        "key": [
          3,
          1,
          0,
          2
        ],
        "lens": {
          "decoder": "Four steps, one sequence.",
          "tactic": "Put-in-order is all or nothing.",
          "frame": "What keeps it from dropping again?"
        },
        "why": "Confirm recovery, then give a snack with protein and complex carbohydrate so it doesn’t drop again while his insulin is still active, document, and report so the cause (evening insulin with half a dinner) is reviewed."
      },
      {
        "id": "ph2-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "pc-rule15"
        ],
        "stem": "Your rechecks. What does each reading call for?",
        "head": [
          "Reading",
          "Next step"
        ],
        "rows": [
          {
            "label": "0415: glucose 64 mg/dL"
          },
          {
            "label": "0430: glucose 98 mg/dL, talking clearly"
          }
        ],
        "blanks": [
          [
            "Treat again",
            "Goal met"
          ],
          [
            "Treat again",
            "Goal met"
          ]
        ],
        "key": [
          0,
          1
        ],
        "lens": {
          "decoder": "One step per reading.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "The threshold is 70."
        },
        "why": "At 64 he is still below 70, so he gets another 15 g. At 98 and talking clearly, the goal is met: give a snack with protein and complex carbohydrate, document, report, and keep rechecking overnight."
      }
    ],
    "sources": [
      {
        "ref": "ADA / EASD 2024 Hyperglycemic Crises Consensus & OpenRN Health Alterations (CC-BY 4.0)",
        "license": "Open clinical guideline / CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Pharmacological and Parenteral Therapies",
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
    "id": "ph-c3",
    "version": "0.2",
    "status": "draft",
    "title": "Never push",
    "client_need": "Pharmacological and Parenteral Therapies",
    "topic": "Fluids and electrolytes",
    "activity": "Pharm: parenteral/IV therapies; medication administration",
    "patient": {
      "alias": "Ms. Brennan, 55",
      "setting": "Adult med-surg unit, evening shift",
      "one_liner": "Three days of vomiting on a diuretic. Her potassium is low, and the IV bag is on its way."
    },
    "cast": {
      "handoff": "Rosa, the day nurse"
    },
    "timeline": [
      {
        "t": "1500",
        "kind": "note",
        "data": "Vomiting for 3 days. Takes furosemide daily. Legs weak and crampy."
      },
      {
        "t": "1500",
        "kind": "lab",
        "data": "Potassium 2.9 mEq/L. ECG: prominent U waves."
      },
      {
        "t": "1600",
        "kind": "order",
        "data": "Potassium chloride 40 mEq in 1,000 mL normal saline IV at 10 mEq per hour. Repeat potassium in the morning.",
        "from_item": 4
      }
    ],
    "handoff": {
      "speaker": "Rosa, the day nurse",
      "script": [
        "Ms. Brennan’s potassium is 2.9.",
        "Pharmacy was out of premixed bags, so I drew up the 40 mEq vial to push slowly.",
        "Her urine output has been about 40 mL an hour.",
        "The IV in her left forearm flushes well."
      ],
      "flaw": 1,
      "why": "Potassium is never given by IV push. It is diluted, infused with a pump at a limited rate, and an IV push can stop the heart."
    },
    "cards": [
      {
        "id": "pc-ivk",
        "topic": "Pharmacological and Parenteral Therapies",
        "front": "IV potassium: what are the hard rules?",
        "back": "Never IV push, IM or subcutaneous. Always diluted and on an infusion device. Usually 5–10 mEq per hour, never more than 20; above 10 mEq per hour needs a cardiac monitor. Check kidney function and urine output first; stop if the site shows phlebitis or infiltration."
      },
      {
        "id": "pc-hypok",
        "topic": "Physiological Adaptation",
        "front": "Hypokalemia: causes and signs?",
        "back": "Causes include diuretics, vomiting and diarrhea. Signs: muscle weakness and cramps, a weak irregular pulse, and ECG changes such as ST depression, flat or inverted T waves and prominent U waves. Normal potassium is 3.5–5.0 mEq/L."
      }
    ],
    "items": [
      {
        "id": "ph3-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "pc-hypok"
        ],
        "stem": "Open her chart. Highlight what explains or shows her low potassium.",
        "tokens": [
          "Vomiting for 3 days.",
          "Potassium 2.9 mEq/L.",
          "Takes furosemide daily.",
          "Legs weak and crampy.",
          "ECG shows prominent U waves.",
          "Sodium 139 mEq/L.",
          "Urine output 40 mL per hour."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4
        ],
        "lens": {
          "decoder": "Causes and effects of one problem.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Some cues cause it, some show it."
        },
        "why": "These findings explain or show her hypokalemia. Her sodium is normal, and adequate urine output matters later for safe replacement but isn’t part of the problem."
      },
      {
        "id": "ph3-q2",
        "cjmm": "Analyze cues",
        "station": "overnight",
        "type": "matrixMulti",
        "cards": [
          "pc-hypok"
        ],
        "stem": "Sort the findings. Tick every column that applies.",
        "rows": [
          "Vomiting for 3 days",
          "Daily furosemide",
          "Leg cramps and weakness",
          "Prominent U waves",
          "Nausea"
        ],
        "cols": [
          "Cause of potassium loss",
          "Effect of low potassium"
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
            0,
            1
          ]
        ],
        "lens": {
          "decoder": "Cause or effect.",
          "tactic": "This grid is +/− per column: each column is scored on its own and can’t go below 0.",
          "frame": "Which findings lose potassium, which show it is gone?"
        },
        "why": "Vomiting and diuretics remove potassium. Muscle weakness, cramps and U waves are effects of the low level. Nausea fits both: it drives the vomiting, and hypokalemia slows the gut."
      },
      {
        "id": "ph3-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "sata",
        "cards": [
          "pc-ivk"
        ],
        "stem": "You objected. Which of these could cause her the most harm? Select all that apply.",
        "options": [
          "Pushing the potassium over 5 minutes",
          "Running it without an infusion pump",
          "Hanging it before checking kidney function and urine output",
          "Using a cardiac monitor above 10 mEq per hour",
          "Diluting it in a premixed bag"
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "Which practices are dangerous.",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Ask what delivers too much potassium too fast."
        },
        "why": "An IV push or an unpumped infusion can deliver a fatal dose, and failing kidneys can’t clear it. A cardiac monitor above 10 mEq per hour and a premixed, diluted bag are safeguards, not risks."
      },
      {
        "id": "ph3-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "pc-ivk"
        ],
        "stem": "The premixed bag arrives. Play or trap?",
        "rows": [
          "Rotate and invert the bag before hanging it",
          "Run it on an infusion pump",
          "Run it at 30 mEq per hour to correct her faster",
          "Check the IV site often for phlebitis",
          "Keep it running if the site turns red and painful"
        ],
        "cols": [
          "Play",
          "Trap"
        ],
        "key": [
          0,
          0,
          1,
          0,
          1
        ],
        "lens": {
          "decoder": "One decision per card.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Compare each action with the safety rules for IV potassium."
        },
        "why": "Mixing the bag, pumping it and watching the site are standard. The rate never exceeds 20 mEq per hour, and the infusion stops if phlebitis or infiltration appears."
      },
      {
        "id": "ph3-q5",
        "cjmm": "Take action",
        "station": "math",
        "type": "calc",
        "cards": [
          "pc-ivk"
        ],
        "stem": "Potassium chloride 40 mEq in 1,000 mL, ordered at 10 mEq per hour. What rate do you set on the pump?",
        "unit": "mL/h",
        "key": [
          250
        ],
        "tol": 0,
        "round": "Whole number.",
        "lens": {
          "decoder": "mEq per hour into mL per hour.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Find the concentration first, then divide."
        },
        "why": "The bag holds 0.04 mEq per mL, so 10 mEq per hour runs at 250 mL/h, and the bag finishes in 4 hours. A litre over 4 hours on a diuretic patient: watch lung sounds and intake and output."
      },
      {
        "id": "ph3-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "pc-ivk"
        ],
        "stem": "During and after the infusion. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "IV site red, swollen and painful at 1900"
          },
          {
            "label": "Infusion restarted in a new site at 1930"
          },
          {
            "label": "Morning potassium 3.6 mEq/L"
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
          ]
        ],
        "key": [
          1,
          0,
          0
        ],
        "lens": {
          "decoder": "One status per finding.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Judge the site and the lab separately."
        },
        "why": "A red, painful site means phlebitis: stop the infusion. Restarting in a new site and a morning potassium back in the normal range are on track."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Pharmacology (CC-BY 4.0) & FDA DailyMed Prescribing Information",
        "license": "CC-BY 4.0 / Public domain"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Pharmacological and Parenteral Therapies",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      8
    ]
  },
  {
    "id": "ph-c4",
    "version": "0.2",
    "status": "draft",
    "title": "The quiet PCA",
    "client_need": "Pharmacological and Parenteral Therapies",
    "topic": "Neurological",
    "activity": "Pharm: adverse effects; pharmacological pain management",
    "patient": {
      "alias": "Mr. Osei, 70",
      "setting": "Surgical unit, night shift",
      "one_liner": "Day 1 after bowel surgery on a hydromorphone PCA. His pain is finally controlled. So is his breathing."
    },
    "cast": {
      "handoff": "Rosa, who covered your break"
    },
    "timeline": [
      {
        "t": "2000",
        "kind": "note",
        "data": "Day 1 after colectomy. Hydromorphone PCA with demand dosing. Pain 6/10 at 2000."
      },
      {
        "t": "0315",
        "kind": "order",
        "data": "Naloxone per protocol given 0305. Provider aware. PCA paused.",
        "from_item": 5
      }
    ],
    "handoff": {
      "speaker": "Rosa, who covered your break",
      "script": [
        "Mr. Osei’s pain is down to 2 out of 10.",
        "His breathing was 10 a minute at 0300, but he’s comfortable, so I left the PCA running.",
        "Pulse oximeter is on.",
        "Naloxone is in the unit’s medication room."
      ],
      "flaw": 1,
      "why": "A respiratory rate below 12 means the opioid is withheld and the client is assessed now. Comfort is not a reason to keep it running."
    },
    "cards": [
      {
        "id": "pc-opioid",
        "topic": "Pharmacological and Parenteral Therapies",
        "front": "Opioids: when do you withhold, and what do you do for respiratory depression?",
        "back": "Withhold if the adult respiratory rate is below 12. Stay with the client, monitor SpO₂ and vital signs often, give oxygen, give naloxone per protocol, contact the provider and document."
      },
      {
        "id": "pc-naloxone",
        "topic": "Pharmacological and Parenteral Therapies",
        "front": "After naloxone, why keep watching?",
        "back": "Its effect can wear off before the opioid’s does, so the client can become sedated again. Monitor closely for several hours; it can also cause withdrawal in opioid-dependent clients."
      }
    ],
    "items": [
      {
        "id": "ph4-q1",
        "cjmm": "Recognize cues",
        "station": "overnight",
        "type": "highlightTable",
        "cards": [
          "pc-opioid"
        ],
        "stem": "Highlight the 0300 readings that need action.",
        "head": [
          "Check",
          "2200",
          "0100",
          "0300"
        ],
        "rows": [
          {
            "label": "Respiratory rate",
            "cells": [
              "16",
              "13",
              "10"
            ]
          },
          {
            "label": "Sedation",
            "cells": [
              "Awake",
              "Drowsy",
              "Hard to rouse"
            ]
          },
          {
            "label": "SpO₂",
            "cells": [
              "96%",
              "93%",
              "88%"
            ]
          },
          {
            "label": "Pupils",
            "cells": [
              "Normal",
              "Normal",
              "Pinpoint"
            ]
          },
          {
            "label": "Pain (0–10)",
            "cells": [
              "6",
              "3",
              "2"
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
          "decoder": "Only the 0300 column, only what needs action.",
          "tactic": "Highlight in a table uses +/− scoring.",
          "frame": "Judge an opioid by breathing and sedation before comfort."
        },
        "why": "Breathing at 10, difficulty rousing, SpO₂ 88% and pinpoint pupils at 0300 point to opioid-induced respiratory depression. Pain of 2 is the goal, not the problem."
      },
      {
        "id": "ph4-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "cloze",
        "cards": [
          "pc-opioid"
        ],
        "stem": "Complete your read.",
        "parts": [
          "These findings fit opioid-induced",
          0,
          ", and the most dangerous next step would be",
          1,
          "."
        ],
        "blanks": [
          [
            "respiratory depression",
            "opioid withdrawal",
            "opioid tolerance"
          ],
          [
            "respiratory arrest",
            "paralytic ileus",
            "withdrawal seizures"
          ]
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Problem, then where it leads.",
          "tactic": "Drop-down sentences score 0/1 per blank.",
          "frame": "Name the most dangerous opioid effect, then where it leads."
        },
        "why": "Opioids suppress the respiratory center, and his rate, sedation and oxygen are all heading down. Untreated, his breathing can stop."
      },
      {
        "id": "ph4-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "sata",
        "cards": [
          "pc-opioid"
        ],
        "stem": "You objected. Which parts of the plan put him at risk? Select all that apply.",
        "options": [
          "Leaving the PCA running with a respiratory rate of 10",
          "Judging the PCA by his comfort instead of his breathing and sedation",
          "Keeping the pulse oximeter on",
          "Keeping naloxone in the medication room rather than at the bedside"
        ],
        "key": [
          0,
          1
        ],
        "lens": {
          "decoder": "Which parts to challenge.",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Which parts would let an overdose get worse unnoticed?"
        },
        "why": "With a rate of 10 the opioid is withheld, and safety is judged by breathing and sedation, not comfort. Pulse oximetry is correct, and naloxone on the unit counts as available."
      },
      {
        "id": "ph4-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "group",
        "cards": [
          "pc-opioid"
        ],
        "stem": "Build your response. In each group, select every card that fits.",
        "groups": [
          {
            "label": "Right now",
            "options": [
              "Pause the PCA",
              "Stay with him and try to rouse him",
              "Leave to call pharmacy about the dose"
            ]
          },
          {
            "label": "Get ready to give",
            "options": [
              "Oxygen",
              "Naloxone per protocol",
              "An extra PCA dose for pain"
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
          "frame": "Stop the drug, stay, support breathing."
        },
        "why": "Stop the opioid, stay with him, give oxygen and naloxone per protocol. Leaving him alone or adding more opioid would make this worse."
      },
      {
        "id": "ph4-q5",
        "cjmm": "Take action",
        "station": "delegate",
        "type": "matrix",
        "cards": [
          "pc-naloxone"
        ],
        "stem": "Naloxone is given and he wakes up. Do it or don’t?",
        "rows": [
          "Check his breathing and vital signs every 5 minutes at first",
          "Leave once he is awake and talking",
          "Watch for him becoming sedated again over the next hours",
          "Restart the PCA at the same settings on your own"
        ],
        "cols": [
          "Do",
          "Don’t"
        ],
        "key": [
          0,
          1,
          0,
          1
        ],
        "lens": {
          "decoder": "One decision per action.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Compare how long the reversal lasts with how long the opioid lasts."
        },
        "why": "Vital signs are checked every 5 minutes at first, and he is not left alone, because naloxone can wear off before the opioid. The PCA is not restarted without the provider."
      },
      {
        "id": "ph4-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "pc-naloxone"
        ],
        "stem": "Is each finding improving?",
        "trend": {
          "head": [
            "Reading",
            "0300",
            "0330",
            "0430"
          ],
          "rows": [
            [
              "Respiratory rate",
              "10",
              "14",
              "9"
            ],
            [
              "Sedation",
              "Hard to rouse",
              "Awake",
              "Drowsy"
            ],
            [
              "SpO₂",
              "88%",
              "95%",
              "90%"
            ]
          ]
        },
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "0330: breathing 14, awake, SpO₂ 95%"
          },
          {
            "label": "0430: breathing 9, drowsy again"
          }
        ],
        "blanks": [
          [
            "Improving",
            "Needs action"
          ],
          [
            "Improving",
            "Needs action"
          ]
        ],
        "key": [
          0,
          1
        ],
        "lens": {
          "decoder": "Read the trend, then judge each time.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Judge each time on its own; the risk can come back."
        },
        "why": "At 0330 naloxone had worked. By 0430 it had worn off and he is sedated again, so he needs reassessment, the provider called and possibly another dose per protocol."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Pharmacology (CC-BY 4.0) & FDA DailyMed Prescribing Information",
        "license": "CC-BY 4.0 / Public domain"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Pharmacological and Parenteral Therapies",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      60
    ]
  },
  {
    "id": "ph-c5",
    "version": "0.2",
    "status": "draft",
    "title": "Ten minutes in",
    "client_need": "Pharmacological and Parenteral Therapies",
    "topic": "Complex care",
    "activity": "Parenteral: blood and blood products",
    "patient": {
      "alias": "Ms. Ruiz, 59",
      "setting": "Adult med-surg unit, day shift",
      "one_liner": "First unit of packed red cells for anemia. Ten minutes in, she starts to shiver."
    },
    "cast": {
      "handoff": "Rosa, the nurse who started the unit"
    },
    "timeline": [
      {
        "t": "0850",
        "kind": "vitals",
        "data": "Before the unit: T 37.0 °C, HR 82, BP 124/76, lungs clear."
      },
      {
        "t": "0905",
        "kind": "note",
        "data": "Unit of packed red cells started after a two-nurse check at the bedside."
      },
      {
        "t": "0915",
        "kind": "note",
        "data": "Chills, low back pain, itchy rash on neck and chest. T 38.4 °C, HR 112."
      }
    ],
    "handoff": {
      "speaker": "Rosa, the nurse who started the unit",
      "script": [
        "The unit was checked by two nurses and hung at 0905.",
        "I hung a dextrose bag on the side line so it would run smoothly.",
        "Her vital signs before were normal.",
        "She’s had transfusions before without problems."
      ],
      "flaw": 1,
      "why": "Only normal saline is used with blood components; no other solution or medication goes into the line."
    },
    "cards": [
      {
        "id": "pc-transfuse",
        "topic": "Pharmacological and Parenteral Therapies",
        "front": "Running blood safely: the key rules?",
        "back": "Two licensed nurses verify the client and the unit. Only normal saline in the line; no medications. Stay with the client for the first 15 minutes, the most critical. Red cells finish within the prescribed 2 to 4 hours."
      },
      {
        "id": "pc-reaction",
        "topic": "Pharmacological and Parenteral Therapies",
        "front": "Suspected transfusion reaction: what do you do?",
        "back": "Stop the transfusion, change the tubing down to the IV site and keep the line open with normal saline, check vital signs, notify the provider and blood bank, stay with the client, collect specimens as prescribed, return the bag and tubing, and document."
      }
    ],
    "items": [
      {
        "id": "ph5-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "pc-reaction"
        ],
        "stem": "0915. Highlight what needs action.",
        "tokens": [
          "Chills.",
          "Low back pain.",
          "Itchy rash on neck and chest.",
          "Temperature 38.4 °C (was 37.0).",
          "Heart rate 112 (was 82).",
          "Lungs clear before the transfusion.",
          "Has had transfusions before."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4
        ],
        "lens": {
          "decoder": "New findings since the unit started.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Compare with her baseline."
        },
        "why": "Chills, back pain, a rash, a new fever and a rising heart rate 10 minutes in are signs of an acute transfusion reaction. Her clear lungs before and her history of transfusions need no action now."
      },
      {
        "id": "ph5-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "drag",
        "cards": [
          "pc-transfuse"
        ],
        "stem": "Build your read. Not every word is used.",
        "parts": [
          "Fever, chills and back pain point to an acute",
          0,
          "reaction. With",
          1,
          "it usually shows within the first",
          2,
          "."
        ],
        "bank": [
          "hemolytic",
          "ABO incompatibility",
          "50 mL",
          "febrile",
          "circulatory overload",
          "250 mL"
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "Time, problem, why the timing matters.",
          "tactic": "Drag-and-drop scores 0/1 per space.",
          "frame": "Timing tells you which reaction it is."
        },
        "why": "Back pain with fever and chills early in a unit fits an acute hemolytic reaction; with ABO incompatibility it usually shows within the first 50 mL, which is why the nurse stays for the first 15 minutes. Circulatory overload shows as dyspnea and high BP, usually later."
      },
      {
        "id": "ph5-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "sata",
        "cards": [
          "pc-transfuse"
        ],
        "stem": "You objected. Which of these could harm a client during a transfusion? Select all that apply.",
        "options": [
          "Hanging dextrose on the blood line",
          "Piggybacking an antibiotic into the blood",
          "Leaving her alone during the first 15 minutes",
          "Flushing the line with lactated Ringer’s",
          "Running the unit through a blood filter set",
          "Checking vital signs at 15 minutes"
        ],
        "key": [
          0,
          1,
          2,
          3
        ],
        "lens": {
          "decoder": "Which practices are hazards.",
          "tactic": "Select all uses +/− scoring.",
          "frame": "One fluid only shares a line with blood."
        },
        "why": "Only normal saline may run with blood, so dextrose, lactated Ringer’s and medications in the line are all hazards, and the first 15 minutes need the nurse at the bedside. A filtered blood set and a 15-minute vital-sign check are required safeguards."
      },
      {
        "id": "ph5-q4",
        "cjmm": "Generate solutions",
        "station": "board",
        "type": "ordered",
        "cards": [
          "pc-reaction"
        ],
        "stem": "Put your first moves in order.",
        "options": [
          "Check her vital signs",
          "Stop the transfusion",
          "Notify the provider and the blood bank",
          "Change the tubing down to the IV site and run normal saline"
        ],
        "key": [
          1,
          3,
          0,
          2
        ],
        "lens": {
          "decoder": "Four moves, one sequence.",
          "tactic": "Put-in-order is all or nothing.",
          "frame": "What stops more harm from entering first?"
        },
        "why": "Stop the blood, change the tubing and keep the vein open with normal saline, check her vital signs, then notify the provider and blood bank."
      },
      {
        "id": "ph5-q5",
        "cjmm": "Take action",
        "station": "delegate",
        "type": "matrix",
        "cards": [
          "pc-reaction"
        ],
        "stem": "After the first moves. Do it or don’t?",
        "rows": [
          "Send the blood bag and tubing back to the blood bank",
          "Throw the bag away so no one reuses it",
          "Collect a urine specimen as prescribed",
          "Leave her alone while you call the blood bank",
          "Document the reaction, your actions and her response"
        ],
        "cols": [
          "Do",
          "Don’t"
        ],
        "key": [
          0,
          1,
          0,
          1,
          0
        ],
        "lens": {
          "decoder": "One decision per action.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Ask what must be kept, and who must stay."
        },
        "why": "The bag and tubing go back to the blood bank for testing, a urine sample checks for hemolysis, and everything is documented. She is never left alone during a reaction."
      },
      {
        "id": "ph5-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "pc-reaction"
        ],
        "stem": "One hour later. Is each finding improving?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Temperature 37.4 °C, rash fading"
          },
          {
            "label": "Urine dark red-brown"
          },
          {
            "label": "Breathing easy, SpO₂ 97%"
          }
        ],
        "blanks": [
          [
            "Improving",
            "Needs action"
          ],
          [
            "Improving",
            "Needs action"
          ],
          [
            "Improving",
            "Needs action"
          ]
        ],
        "key": [
          0,
          1,
          0
        ],
        "lens": {
          "decoder": "One status per finding.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Which findings would show the reaction is continuing?"
        },
        "why": "Her fever, rash and breathing are settling. Dark red-brown urine suggests hemoglobin in the urine from hemolysis, which needs reporting now."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Pharmacology (CC-BY 4.0) & FDA DailyMed Prescribing Information",
        "license": "CC-BY 4.0 / Public domain"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Pharmacological and Parenteral Therapies",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      70
    ]
  },
  {
    "id": "rr-c1",
    "version": "0.2",
    "status": "draft",
    "title": "Four results at 0600",
    "client_need": "Reduction of Risk Potential",
    "topic": "Laboratory values",
    "activity": "RRP: laboratory values",
    "patient": {
      "alias": "Four clients",
      "setting": "Adult med-surg unit, night shift",
      "one_liner": "Four lab results land at 0600. Two need action, one is fine, one may not be real."
    },
    "cast": {
      "handoff": "Dex, the charge nurse"
    },
    "timeline": [
      {
        "t": "0600",
        "kind": "lab",
        "data": "Mr. Adeyemi (furosemide): K 2.9 mEq/L. Ms. Brandt (warfarin): INR 4.1. Mr. Choi (IV heparin): aPTT 52 s, control 30 s. Mrs. Dube: K 6.4 mEq/L, lab notes the sample is hemolyzed."
      }
    ],
    "handoff": {
      "speaker": "Dex, the charge nurse",
      "script": [
        "Mr. Choi’s aPTT is 52, right where we want it.",
        "Mrs. Dube’s potassium came back 6.4, so I already gave the potassium binder from her standing order.",
        "Ms. Brandt has a new bruise on her arm.",
        "Mr. Adeyemi says his legs feel weak."
      ],
      "flaw": 1,
      "why": "A result is confirmed before it is treated, especially when the sample itself is flagged."
    },
    "cards": [
      {
        "id": "rc-labs",
        "topic": "Reduction of Risk Potential",
        "front": "Potassium, INR and aPTT: the numbers to know?",
        "back": "Potassium 3.5–5.0 mEq/L. INR 2 to 3 for standard warfarin therapy; above 3, start bleeding precautions. aPTT on heparin: 1.5 to 2.5 times normal; above 100 seconds, bleeding precautions."
      },
      {
        "id": "rc-pseudo",
        "topic": "Reduction of Risk Potential",
        "front": "A high potassium with no symptoms and a hemolyzed sample: what next?",
        "back": "Suspect pseudohyperkalemia: cell breakdown in the sample can raise the value. Redraw the specimen before acting on it."
      }
    ],
    "items": [
      {
        "id": "rr1-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlightTable",
        "cards": [
          "rc-labs"
        ],
        "stem": "Highlight every result or finding that needs action.",
        "head": [
          "Client",
          "Result",
          "Finding"
        ],
        "rows": [
          {
            "label": "Mr. Adeyemi, on furosemide",
            "cells": [
              "K 2.9 mEq/L",
              "Legs weak"
            ]
          },
          {
            "label": "Ms. Brandt, on warfarin",
            "cells": [
              "INR 4.1",
              "New bruise on arm"
            ]
          },
          {
            "label": "Mr. Choi, on IV heparin",
            "cells": [
              "aPTT 52 s (control 30 s)",
              "No bleeding"
            ]
          },
          {
            "label": "Mrs. Dube, no symptoms",
            "cells": [
              "K 6.4 mEq/L, hemolyzed sample",
              "No ECG changes"
            ]
          }
        ],
        "key": [
          0,
          1,
          2,
          3,
          6
        ],
        "lens": {
          "decoder": "Results and findings, client by client.",
          "tactic": "Highlight in a table uses +/− scoring.",
          "frame": "Compare each result with its own target."
        },
        "why": "Low potassium with weakness, a high INR with bruising, and a high potassium that needs a second look all need action. An aPTT of 52 is about 1.7 times control, inside the heparin target, with no bleeding."
      },
      {
        "id": "rr1-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "matrix",
        "cards": [
          "rc-labs",
          "rc-pseudo"
        ],
        "stem": "Classify each result.",
        "rows": [
          "K 2.9 on furosemide",
          "INR 4.1 on warfarin",
          "aPTT 52 s on heparin (control 30 s)",
          "K 6.4, hemolyzed, no symptoms"
        ],
        "cols": [
          "In the target range",
          "Outside the safe range",
          "May be a false result"
        ],
        "key": [
          1,
          1,
          0,
          2
        ],
        "lens": {
          "decoder": "One class per result.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Therapy changes what “normal” means."
        },
        "why": "Potassium below 3.5 and an INR above 3 are outside safe limits. An aPTT 1.5 to 2.5 times normal is the heparin target. A hemolyzed sample without symptoms may be a false high."
      },
      {
        "id": "rr1-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "dyad",
        "cards": [
          "rc-pseudo"
        ],
        "stem": "You objected. Now finish the objection.",
        "before": "The next step for Mrs. Dube is to",
        "middle": "because",
        "after": ".",
        "left": [
          "redraw the sample",
          "repeat the potassium binder",
          "prepare IV calcium"
        ],
        "right": [
          "the sample is hemolyzed and she has no symptoms or ECG changes",
          "her potassium is above 6",
          "binders take hours to work"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "An action and its reason.",
          "tactic": "Cause-and-effect scores as a pair.",
          "frame": "Is the number real?"
        },
        "why": "Pseudohyperkalemia comes from cell breakdown in the sample. With no symptoms or ECG changes, the result is confirmed with a redraw before treatment."
      },
      {
        "id": "rr1-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "group",
        "cards": [
          "rc-labs"
        ],
        "stem": "Build a plan for each client. Select every card that fits.",
        "groups": [
          {
            "label": "Mr. Adeyemi (K 2.9)",
            "options": [
              "Report the result with his muscle weakness",
              "Ask about potassium replacement",
              "Give his scheduled furosemide, then recheck potassium in the morning"
            ]
          },
          {
            "label": "Ms. Brandt (INR 4.1)",
            "options": [
              "Start bleeding precautions",
              "Report the INR and the bruise",
              "Encourage extra green leafy vegetables tonight"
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
          "decoder": "Two clients, each with a trap.",
          "tactic": "Grouped select-all is +/− scoring.",
          "frame": "Report, correct, protect."
        },
        "why": "Low potassium is reported and replaced as prescribed. An INR above 3 needs bleeding precautions and reporting. A sudden jump in vitamin K foods changes the INR unpredictably; dietary changes go through the provider."
      },
      {
        "id": "rr1-q5",
        "cjmm": "Take action",
        "station": "delegate",
        "type": "matrix",
        "cards": [
          "rc-labs"
        ],
        "stem": "Assign the team. Who does each task?",
        "rows": [
          "Teach Ms. Brandt about bleeding precautions",
          "Assess Mr. Adeyemi’s heart rhythm",
          "Walk Mr. Adeyemi to the bathroom",
          "Report any new bruising or bleeding they notice"
        ],
        "cols": [
          "RN",
          "Assistive personnel"
        ],
        "key": [
          0,
          0,
          1,
          1
        ],
        "lens": {
          "decoder": "One owner per task.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Teaching and assessment stay with the RN."
        },
        "why": "Teaching and assessment are RN responsibilities. Helping a client walk and reporting what they see are within assistive personnel’s role."
      },
      {
        "id": "rr1-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "rc-labs",
          "rc-pseudo"
        ],
        "stem": "Later results. Is each a goal met?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Mrs. Dube’s redrawn potassium 4.6 mEq/L"
          },
          {
            "label": "Mr. Adeyemi’s potassium 3.4 after replacement"
          },
          {
            "label": "Ms. Brandt has a new nosebleed"
          }
        ],
        "blanks": [
          [
            "Goal met",
            "Needs action"
          ],
          [
            "Goal met",
            "Needs action"
          ],
          [
            "Goal met",
            "Needs action"
          ]
        ],
        "key": [
          0,
          1,
          1
        ],
        "lens": {
          "decoder": "One status per finding.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Close to normal is not normal."
        },
        "why": "The redraw confirms Mrs. Dube’s potassium is normal. Mr. Adeyemi is still below 3.5, and a nosebleed on a high INR is a bleeding sign to report."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Health Alterations & Nursing Skills (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Reduction of Risk Potential",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      8,
      10,
      54
    ]
  },
  {
    "id": "rr-c2",
    "version": "0.2",
    "status": "draft",
    "title": "Peaked",
    "client_need": "Reduction of Risk Potential",
    "topic": "Renal",
    "activity": "RRP: laboratory values; potential for alterations in body systems",
    "patient": {
      "alias": "Mr. Petrov, 66",
      "setting": "Adult med-surg unit, day shift",
      "one_liner": "Chronic kidney disease, two missed dialysis sessions, and a heart monitor that just changed shape."
    },
    "cast": {
      "handoff": "Rosa, the night nurse"
    },
    "timeline": [
      {
        "t": "This week",
        "kind": "note",
        "data": "Chronic kidney disease on hemodialysis Monday, Wednesday, Friday. Missed Wednesday and Friday. Admitted Saturday morning."
      },
      {
        "t": "0700",
        "kind": "order",
        "data": "Continuous cardiac monitoring. Calcium gluconate IV, regular insulin with 50% dextrose IV, sodium polystyrene sulfonate. Dialysis today.",
        "from_item": 4
      }
    ],
    "handoff": {
      "speaker": "Rosa, the night nurse",
      "script": [
        "Mr. Petrov’s potassium came back 6.8.",
        "He asked for salt substitute for his eggs, so I sent some up with breakfast.",
        "He’s on the monitor now.",
        "Dialysis can take him at 1000."
      ],
      "flaw": 1,
      "why": "Salt substitutes contain potassium. With a potassium of 6.8, every potassium source is stopped."
    },
    "cards": [
      {
        "id": "rc-hyperk",
        "topic": "Reduction of Risk Potential",
        "front": "Hyperkalemia: ECG signs and treatments?",
        "back": "Potassium above 5.0 mEq/L. ECG: tall peaked T waves, flat P waves, wide QRS, prolonged PR. Treatments as prescribed: IV calcium to protect the heart, IV regular insulin with dextrose to shift potassium into cells, potassium binders (slow onset, so not for emergencies), loop diuretics if kidneys work, dialysis."
      },
      {
        "id": "rc-ckdk",
        "topic": "Reduction of Risk Potential",
        "front": "A client with kidney disease and high potassium: what do you stop?",
        "back": "Potassium-rich foods, salt substitutes and potassium-sparing medications such as spironolactone. Keep the client on continuous cardiac monitoring."
      }
    ],
    "items": [
      {
        "id": "rr2-q1",
        "cjmm": "Recognize cues",
        "station": "overnight",
        "type": "highlightTable",
        "cards": [
          "rc-hyperk"
        ],
        "stem": "Highlight today’s findings that need action.",
        "head": [
          "Finding",
          "Monday",
          "Wednesday",
          "Today (Saturday)"
        ],
        "rows": [
          {
            "label": "Potassium (mEq/L)",
            "cells": [
              "5.0",
              "5.9",
              "6.8"
            ]
          },
          {
            "label": "ECG",
            "cells": [
              "Normal",
              "Normal",
              "Tall peaked T waves"
            ]
          },
          {
            "label": "Legs",
            "cells": [
              "Normal strength",
              "Tired",
              "Weak"
            ]
          },
          {
            "label": "Dialysis sessions missed this week",
            "cells": [
              "0",
              "1",
              "2"
            ]
          },
          {
            "label": "Blood glucose (mg/dL)",
            "cells": [
              "110",
              "104",
              "112"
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
          "decoder": "Only today’s column, only what needs action.",
          "tactic": "Highlight in a table uses +/− scoring.",
          "frame": "Follow the trend, then judge today."
        },
        "why": "A potassium of 6.8 with peaked T waves and weakness, after missed dialysis, needs action now. His glucose is normal."
      },
      {
        "id": "rr2-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "cloze",
        "cards": [
          "rc-hyperk"
        ],
        "stem": "Complete your read.",
        "parts": [
          "His potassium is rising because",
          0,
          ", and the ECG change shows it is already affecting his",
          1,
          "."
        ],
        "blanks": [
          [
            "he missed dialysis and his kidneys cannot excrete it",
            "he has eaten too little",
            "the lab made an error"
          ],
          [
            "cardiac conduction",
            "respiratory muscles",
            "acid–base balance"
          ]
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Cause, then effect.",
          "tactic": "Drop-down sentences score 0/1 per blank.",
          "frame": "Where does a potassium excess do its most dangerous damage?"
        },
        "why": "Failing kidneys can’t excrete potassium, and missed dialysis removed his other route. Peaked T waves show the excess is affecting his heart rhythm."
      },
      {
        "id": "rr2-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "sata",
        "cards": [
          "rc-ckdk"
        ],
        "stem": "You objected. Which items on his breakfast tray and morning plan should be stopped? Select all that apply.",
        "options": [
          "Salt substitute",
          "Raisins with his cereal",
          "His 0900 spironolactone",
          "His phosphate binder with the meal",
          "IV calcium gluconate as prescribed"
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "Which potassium sources to stop.",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Check each option for hidden potassium."
        },
        "why": "Salt substitutes and raisins add potassium, and spironolactone is potassium-sparing. Phosphate binders with meals and IV calcium as prescribed are part of his care."
      },
      {
        "id": "rr2-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "rc-hyperk"
        ],
        "stem": "Your hand of care cards. Play or trap?",
        "rows": [
          "Continuous cardiac monitoring",
          "IV calcium gluconate as prescribed to protect the heart",
          "IV regular insulin with 50% dextrose as prescribed",
          "Give oral potassium chloride as scheduled",
          "Prepare him for dialysis"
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
          0
        ],
        "lens": {
          "decoder": "One decision per card.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Protect, shift, remove."
        },
        "why": "Monitoring, IV calcium, insulin with dextrose and dialysis protect the heart, shift potassium into cells and remove it. A scheduled potassium supplement would raise it further."
      },
      {
        "id": "rr2-q5",
        "cjmm": "Take action",
        "station": "math",
        "type": "calc",
        "cards": [
          "rc-hyperk"
        ],
        "stem": "50% dextrose 25 g IV is prescribed with his insulin. 50% dextrose contains 0.5 g per mL. How many mL do you give?",
        "unit": "mL",
        "key": [
          50
        ],
        "tol": 0,
        "round": "Whole number.",
        "lens": {
          "decoder": "Grams into mL.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Desired over concentration."
        },
        "why": "25 g ÷ 0.5 g per mL = 50 mL. The insulin itself is measured in units with an insulin syringe, never converted to mL, and double-checked per policy."
      },
      {
        "id": "rr2-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "rc-hyperk"
        ],
        "stem": "One hour after treatment. Is each finding improving?",
        "trend": {
          "head": [
            "Reading",
            "0700",
            "0800"
          ],
          "rows": [
            [
              "Potassium (mEq/L)",
              "6.8",
              "5.6"
            ],
            [
              "ECG",
              "Tall peaked T waves",
              "Less peaked"
            ],
            [
              "Blood glucose (mg/dL)",
              "112",
              "58"
            ]
          ]
        },
        "head": [
          "0800 finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Potassium 5.6"
          },
          {
            "label": "T waves less peaked"
          },
          {
            "label": "Blood glucose 58"
          }
        ],
        "blanks": [
          [
            "Improving",
            "Needs action"
          ],
          [
            "Improving",
            "Needs action"
          ],
          [
            "Improving",
            "Needs action"
          ]
        ],
        "key": [
          0,
          0,
          1
        ],
        "lens": {
          "decoder": "Judge each finding.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Judge each finding against its own target."
        },
        "why": "His potassium and ECG are improving. A glucose of 58 after IV insulin is hypoglycemia and needs treatment now."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Health Alterations & Nursing Skills (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Reduction of Risk Potential",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      8,
      11,
      55
    ]
  },
  {
    "id": "rr-c3",
    "version": "0.2",
    "status": "draft",
    "title": "After the cath",
    "client_need": "Reduction of Risk Potential",
    "topic": "Cardiovascular",
    "activity": "RRP: diagnostic tests; potential for complications of diagnostic tests and procedures",
    "patient": {
      "alias": "Mr. Nakamura, 60",
      "setting": "Cardiac step-down unit, day shift",
      "one_liner": "Right femoral cardiac catheterization, no closure device. An hour later, his foot is cooler than it should be."
    },
    "cast": {
      "handoff": "Rosa, the step-down nurse"
    },
    "timeline": [
      {
        "t": "1000",
        "kind": "note",
        "data": "Right femoral cardiac catheterization. No vascular closure device. Before the procedure: right pedal pulse strong, foot warm."
      },
      {
        "t": "1100",
        "kind": "note",
        "data": "Your 1-hour check, shown in the question."
      }
    ],
    "handoff": {
      "speaker": "Rosa, the step-down nurse",
      "script": [
        "Right femoral site, no closure device; dressing was dry when he left the lab.",
        "He wanted to sit up for lunch, so I raised the head of the bed to 45 degrees.",
        "Pulses were checked at 1030.",
        "He’s been drinking water well."
      ],
      "flaw": 1,
      "why": "Without a closure device the leg stays straight and the head of the bed stays at 15 degrees or less for the prescribed bed-rest time, to protect the arterial site."
    },
    "cards": [
      {
        "id": "rc-cath",
        "topic": "Reduction of Risk Potential",
        "front": "After a femoral cardiac catheterization: what do you check, and what is an emergency?",
        "back": "Vital signs, rhythm, distal pulses, color, warmth and sensation about every 30 minutes for 2 hours. A cool, pale, numb limb or a lost pulse suggests a clot: an emergency to report at once. Bleeding: manual pressure and notify. Keep the leg straight; head of bed 15 degrees or less."
      },
      {
        "id": "rc-precath",
        "topic": "Reduction of Risk Potential",
        "front": "Before a test with iodine dye: what do you check?",
        "back": "Consent, any previous reaction to contrast dye (seafood allergy does not predict one), NPO as prescribed, height and weight, baseline pulses. Metformin is held at or before the dye per protocol and restarted only when prescribed, after kidney function is checked at about 48 hours."
      }
    ],
    "items": [
      {
        "id": "rr3-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "rc-cath"
        ],
        "stem": "Your 1-hour check. Highlight what needs action.",
        "tokens": [
          "Right foot cool and pale.",
          "Right pedal pulse faint (strong before).",
          "Says his right toes feel numb.",
          "Dressing dry and intact.",
          "Asks when lunch is coming.",
          "BP 128/80."
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "Compare the leg with its baseline.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Color, warmth, pulse, sensation."
        },
        "why": "A cool, pale foot with a weaker pulse and numbness, compared with a strong pulse before, suggests reduced blood flow. A dry dressing, stable BP and hunger need no action."
      },
      {
        "id": "rr3-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "dyad",
        "cards": [
          "rc-cath"
        ],
        "stem": "Build your read.",
        "before": "He is at risk of",
        "middle": "as shown by",
        "after": ".",
        "left": [
          "losing blood flow to the right leg",
          "bleeding into the groin",
          "a reaction to the dye"
        ],
        "right": [
          "a cool, pale foot with a faint pulse",
          "a dry dressing with BP 128/80",
          "a groin site that is soft and flat"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "A risk and the evidence for it.",
          "tactic": "Cause-and-effect scores as a pair.",
          "frame": "The distal limb tells you about the artery."
        },
        "why": "Changes in the limb below the puncture site point to clot formation, an emergency. A dry dressing, stable BP and a soft, flat groin argue against bleeding, and nothing suggests a dye reaction."
      },
      {
        "id": "rr3-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "single",
        "cards": [
          "rc-cath"
        ],
        "stem": "You objected. Which problem do you address first?",
        "options": [
          "A possible clot in the right leg",
          "Bleeding risk with the head of the bed at 45 degrees",
          "Contrast-related kidney injury",
          "Groin pain rated 3 out of 10"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "One first priority.",
          "tactic": "Single answer, 0/1.",
          "frame": "Which threat is happening now and can’t wait?"
        },
        "why": "Loss of circulation to the leg is an emergency to report at once. The raised bed is a real bleeding risk and gets fixed in the same minute, but a threatened limb comes first; kidney injury and mild pain are monitored."
      },
      {
        "id": "rr3-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "group",
        "cards": [
          "rc-cath"
        ],
        "stem": "Build your plan. In each group, select every card that fits.",
        "groups": [
          {
            "label": "Now",
            "options": [
              "Notify the provider at once",
              "Lower the head of the bed to 15 degrees or less",
              "Massage the foot to warm it"
            ]
          },
          {
            "label": "While you wait",
            "options": [
              "Recheck pulse, color, warmth and sensation",
              "Keep the leg straight",
              "Walk him to the bathroom"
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
          "frame": "Report, protect the site, keep checking."
        },
        "why": "Report the emergency, keep the leg straight and the bed low, and keep checking the limb. He stays on bed rest; massage doesn’t treat a clot."
      },
      {
        "id": "rr3-q5",
        "cjmm": "Take action",
        "station": "delegate",
        "type": "matrix",
        "cards": [
          "rc-precath"
        ],
        "stem": "The next client is booked for a cath this afternoon. Do it or don’t?",
        "rows": [
          "Ask about any previous reaction to contrast dye",
          "Give his usual morning metformin",
          "Record his height and weight",
          "Document baseline pedal pulses",
          "Let him eat a full breakfast 2 hours before"
        ],
        "cols": [
          "Do",
          "Don’t"
        ],
        "key": [
          0,
          1,
          0,
          0,
          1
        ],
        "lens": {
          "decoder": "One decision per action.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "What could the dye or the procedure do to this client?"
        },
        "why": "A previous contrast reaction is the key allergy history (seafood allergy does not predict one). Height and weight for the dye dose and baseline pulses are done before. Metformin is held per protocol, and solid food is withheld 6 to 8 hours as prescribed."
      },
      {
        "id": "rr3-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "rc-cath"
        ],
        "stem": "Later checks on Mr. Nakamura. Is each finding a goal met?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Pedal pulse strong again, foot warm and pink"
          },
          {
            "label": "Drinking fluids, urine output 40 mL per hour"
          },
          {
            "label": "A firm lump growing at the groin site"
          }
        ],
        "blanks": [
          [
            "Goal met",
            "Needs action"
          ],
          [
            "Goal met",
            "Needs action"
          ],
          [
            "Goal met",
            "Needs action"
          ]
        ],
        "key": [
          0,
          0,
          1
        ],
        "lens": {
          "decoder": "One status per finding.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Judge the puncture site and the limb separately."
        },
        "why": "Restored circulation and good fluid intake (which helps clear the dye) are goals met. A growing lump at the site is a hematoma to report."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Health Alterations & Nursing Skills (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Reduction of Risk Potential",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      53
    ]
  },
  {
    "id": "rr-c4",
    "version": "0.2",
    "status": "draft",
    "title": "Bubbles",
    "client_need": "Reduction of Risk Potential",
    "topic": "Complex care",
    "activity": "RRP: potential for complications from treatments and procedures",
    "patient": {
      "alias": "Ms. Ferreira, 34",
      "setting": "Surgical unit, evening shift",
      "one_liner": "Chest tube to wet suction for a pneumothorax. One chamber is bubbling more than it should."
    },
    "cast": {
      "handoff": "Rosa, the day nurse"
    },
    "timeline": [
      {
        "t": "Day 1",
        "kind": "note",
        "data": "Right pneumothorax. Chest tube to a wet suction drainage system."
      },
      {
        "t": "1600",
        "kind": "note",
        "data": "Your first check, shown in the question."
      }
    ],
    "handoff": {
      "speaker": "Rosa, the day nurse",
      "script": [
        "Drainage looked sluggish, so I milked the tube a few times.",
        "I kept the tubing straight along the bed with no loops.",
        "The drainage unit is hanging below her chest.",
        "I marked the drainage level at 1200."
      ],
      "flaw": 0,
      "why": "Chest tubes are not milked or stripped unless the provider directs it and policy allows."
    },
    "cards": [
      {
        "id": "rc-chesttube",
        "topic": "Reduction of Risk Potential",
        "front": "Chest tube: which bubbling is expected and which is not?",
        "back": "Gentle bubbling in the suction control chamber (wet system) is expected. Fluid rising and falling in the water seal with breathing is expected. Continuous bubbling in the water seal means an air leak: check connections and notify the provider."
      },
      {
        "id": "rc-chesttube2",
        "topic": "Reduction of Risk Potential",
        "front": "Chest tube: when do you call about drainage, and what do you never do?",
        "back": "Call if drainage exceeds 70–100 mL per hour, turns bright red or rises suddenly. Keep the unit below the chest without dependent loops. Don’t strip or milk unless directed. Mark drainage every 1 to 4 hours."
      }
    ],
    "items": [
      {
        "id": "rr4-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "rc-chesttube"
        ],
        "stem": "Your first check. Highlight what needs action.",
        "tokens": [
          "Continuous bubbling in the water seal chamber.",
          "Gentle bubbling in the suction control chamber.",
          "Water-seal fluid rises and falls as she breathes.",
          "Drainage 40 mL in the last hour.",
          "Crackling under the skin around the dressing.",
          "Drainage unit hanging below her chest."
        ],
        "key": [
          0,
          4
        ],
        "lens": {
          "decoder": "Expected findings versus warning signs.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Know which chamber should bubble."
        },
        "why": "Continuous bubbling in the water seal suggests an air leak, and crackling under the skin (crepitus) needs reporting. Gentle suction bubbling, tidaling, modest drainage and the unit below the chest are all expected."
      },
      {
        "id": "rr4-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "matrix",
        "cards": [
          "rc-chesttube",
          "rc-chesttube2"
        ],
        "stem": "Classify each finding, including one that could happen later.",
        "rows": [
          "Continuous bubbling in the water seal",
          "Gentle bubbling in the suction control chamber",
          "Fluid in the water seal rising and falling with breaths",
          "Drainage suddenly 120 mL of bright red in one hour"
        ],
        "cols": [
          "Expected",
          "Report"
        ],
        "key": [
          1,
          0,
          0,
          1
        ],
        "lens": {
          "decoder": "One class per finding.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Location of the bubbling changes its meaning."
        },
        "why": "Water-seal bubbling that doesn’t stop is an air leak, and bright red drainage over 70–100 mL per hour is reported. Gentle suction-chamber bubbling and tidaling are expected."
      },
      {
        "id": "rr4-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "sata",
        "cards": [
          "rc-chesttube2"
        ],
        "stem": "You objected. Which parts of Rosa’s care need correcting? Select all that apply.",
        "options": [
          "Milking the tube without a prescription",
          "Stripping the tubing to clear a clot",
          "The drainage unit below chest level",
          "Tubing straight along the bed with no loops",
          "Marking the drainage level at 1200"
        ],
        "key": [
          0,
          1
        ],
        "lens": {
          "decoder": "Which parts to correct.",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Gravity and an open path."
        },
        "why": "Milking and stripping aren’t done unless the provider directs it. A unit below the chest, straight tubing without dependent loops and regular marking are all correct."
      },
      {
        "id": "rr4-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "group",
        "cards": [
          "rc-chesttube"
        ],
        "stem": "Build your plan. In each group, select every card that fits.",
        "groups": [
          {
            "label": "Air leak",
            "options": [
              "Check that all connections are secure",
              "Notify the provider about the continuous bubbling",
              "Clamp the tube for the rest of the shift"
            ]
          },
          {
            "label": "Her breathing",
            "options": [
              "Encourage coughing and deep breathing",
              "Reposition her often",
              "Lay the drainage unit on the bed beside her"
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
          "frame": "Does each action keep the system sealed and draining?"
        },
        "why": "Secure connections and report a persistent leak. Coughing, deep breathing and position changes help drainage and ventilation. Routine clamping and a unit level with the chest are unsafe."
      },
      {
        "id": "rr4-q5",
        "cjmm": "Take action",
        "station": "delegate",
        "type": "matrix",
        "cards": [
          "rc-chesttube"
        ],
        "stem": "Assign the team. Who does each task?",
        "rows": [
          "Assess lung sounds and the insertion site",
          "Tell the nurse at once if the drainage unit tips over",
          "Help her turn and sit up",
          "Decide whether the bubbling is expected"
        ],
        "cols": [
          "RN",
          "Assistive personnel"
        ],
        "key": [
          0,
          1,
          1,
          0
        ],
        "lens": {
          "decoder": "One owner per task.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Judgment and assessment stay with the RN."
        },
        "why": "Assessment and interpreting the system are RN tasks. Repositioning and reporting a tipped unit fit assistive personnel."
      },
      {
        "id": "rr4-q6",
        "cjmm": "Evaluate outcomes",
        "station": "math",
        "type": "calc",
        "cards": [
          "rc-chesttube2"
        ],
        "stem": "Drainage marks: 220 mL at 1200 and 300 mL at 1600. What was the average drainage per hour?",
        "unit": "mL/h",
        "key": [
          20
        ],
        "tol": 0,
        "round": "Whole number.",
        "lens": {
          "decoder": "Change over time.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Difference between marks, divided by the hours between them."
        },
        "why": "80 mL over 4 hours is 20 mL per hour, well under the 70–100 mL per hour reporting threshold."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Health Alterations & Nursing Skills (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Reduction of Risk Potential",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      70
    ]
  },
  {
    "id": "rr-c5",
    "version": "0.2",
    "status": "draft",
    "title": "The pop",
    "client_need": "Reduction of Risk Potential",
    "topic": "Perioperative",
    "activity": "RRP: potential for complications from surgical procedures",
    "patient": {
      "alias": "Mr. Abara, 52",
      "setting": "Surgical unit, day shift",
      "one_liner": "Day 7 after a small-bowel resection. He vomited, felt the incision give, and called you."
    },
    "cast": {
      "handoff": "Kai, the assistive personnel"
    },
    "timeline": [
      {
        "t": "Day 7",
        "kind": "note",
        "data": "Seven days after a small-bowel resection; midline incision. Body mass index 38. Dressing dry this morning. T 37.4 °C. Pain 5/10 when moving."
      },
      {
        "t": "1015",
        "kind": "note",
        "data": "Called the nurse after vomiting; dressing now soaked."
      }
    ],
    "handoff": {
      "speaker": "Kai, the assistive personnel",
      "script": [
        "He vomited and said the incision gave way.",
        "I saw bowel in the wound, so I pushed it gently back in and taped dry gauze over it.",
        "I raised the bed so he could breathe.",
        "I called you straight away."
      ],
      "flaw": 1,
      "why": "Protruding organs are never pushed back. The wound is covered with sterile gauze moistened with normal saline, and the surgeon is notified."
    },
    "cards": [
      {
        "id": "rc-evisc",
        "topic": "Reduction of Risk Potential",
        "front": "Evisceration: what do you do?",
        "back": "An emergency. Call for help and have the surgeon notified, stay with the client, place in low-Fowler’s with knees bent, cover the wound with sterile normal saline dressings kept moist, monitor vital signs for shock, prepare for surgery and document."
      },
      {
        "id": "rc-dehisc",
        "topic": "Reduction of Risk Potential",
        "front": "Dehiscence and evisceration: when, who and what signs?",
        "back": "Usually 5 to 10 days after surgery, most often in obese clients, after abdominal surgery or with poor healing. Signs: a popping or giving feeling after coughing, vomiting or turning, serosanguineous fluid from a previously dry wound, and visible abdominal contents."
      }
    ],
    "items": [
      {
        "id": "rr5-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "rc-dehisc"
        ],
        "stem": "1015. Highlight what matters.",
        "tokens": [
          "Felt the incision give when he vomited.",
          "Pink, watery fluid soaking a dressing that was dry.",
          "Bowel visible in the wound.",
          "Day 7 after abdominal surgery.",
          "Body mass index 38.",
          "Temperature 37.4 °C.",
          "Pain 5/10 when moving.",
          "Bowel sounds present."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4
        ],
        "lens": {
          "decoder": "Signs plus risk factors.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Separate signs of the problem from risk factors for it."
        },
        "why": "A giving feeling with straining, new serosanguineous drainage and visible bowel are evisceration signs. Day 7 after abdominal surgery and obesity are risk factors. A normal temperature, expected pain with movement and bowel sounds don’t change the picture."
      },
      {
        "id": "rr5-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "drag",
        "cards": [
          "rc-dehisc"
        ],
        "stem": "Build your read. Not every word is used.",
        "parts": [
          "This is wound",
          0,
          ", an",
          1,
          ", most common",
          2,
          "days after surgery."
        ],
        "bank": [
          "evisceration",
          "emergency",
          "5 to 10",
          "dehiscence",
          "expected finding",
          "1 to 2"
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "Name, urgency, timing.",
          "tactic": "Drag-and-drop scores 0/1 per space.",
          "frame": "Organs through the wound is more than separated edges."
        },
        "why": "Visible abdominal contents make this evisceration, not only dehiscence. It is an emergency, and it usually happens 5 to 10 days after surgery."
      },
      {
        "id": "rr5-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "dyad",
        "cards": [
          "rc-evisc"
        ],
        "stem": "You objected. Now finish the objection.",
        "before": "The most urgent problem is",
        "middle": "because",
        "after": ".",
        "left": [
          "evisceration with exposed bowel",
          "pain from coughing",
          "a wound infection starting"
        ],
        "right": [
          "bowel is visible through the open wound",
          "he rates his pain 5 out of 10",
          "his temperature is 37.4 °C"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "A risk and the evidence for it.",
          "tactic": "Cause-and-effect scores as a pair.",
          "frame": "Which risk is happening now?"
        },
        "why": "Exposed bowel can dry out and lose its blood supply, and the client can go into shock. Pain and a normal temperature don’t compare."
      },
      {
        "id": "rr5-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "group",
        "cards": [
          "rc-evisc"
        ],
        "stem": "Build your plan. In each group, select every card that fits.",
        "groups": [
          {
            "label": "Position",
            "options": [
              "Low-Fowler’s with knees bent",
              "Flat on his stomach",
              "Sitting straight up to cough"
            ]
          },
          {
            "label": "Wound",
            "options": [
              "Cover with sterile gauze moistened with normal saline",
              "Keep the dressing moist",
              "Cover with dry gauze and tape it tightly"
            ]
          }
        ],
        "key": [
          [
            0
          ],
          [
            0,
            1
          ]
        ],
        "lens": {
          "decoder": "Two groups with traps.",
          "tactic": "Grouped select-all is +/− scoring.",
          "frame": "Protect exposed tissue and reduce strain on the wound."
        },
        "why": "Low-Fowler’s with knees bent reduces tension on the abdomen. A sterile, saline-moistened dressing kept moist protects the bowel. Dry gauze sticks and damages tissue."
      },
      {
        "id": "rr5-q5",
        "cjmm": "Take action",
        "station": "board",
        "type": "ordered",
        "cards": [
          "rc-evisc"
        ],
        "stem": "Put your first moves in order.",
        "options": [
          "Keep him NPO and prepare him for surgery",
          "Call for help, stay with him and have the surgeon notified",
          "Take vital signs and watch for shock",
          "Place him in low-Fowler’s and cover the wound with a moist sterile saline dressing"
        ],
        "key": [
          1,
          3,
          2,
          0
        ],
        "lens": {
          "decoder": "Four moves, one sequence.",
          "tactic": "Put-in-order is all or nothing.",
          "frame": "Who needs to know first, and what can’t wait for them?"
        },
        "why": "Call for help so the surgeon is notified and supplies come while you stay; position him and cover the wound; watch for shock; then prepare for surgery."
      },
      {
        "id": "rr5-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "rc-evisc"
        ],
        "stem": "Ten minutes later. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "HR 124, BP 92/60"
          },
          {
            "label": "Dressing still moist"
          },
          {
            "label": "Kept nothing by mouth; surgical consent being prepared"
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
          ]
        ],
        "key": [
          1,
          0,
          0
        ],
        "lens": {
          "decoder": "One status per finding.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Watch for shock."
        },
        "why": "A fast heart rate with a falling BP suggests shock and needs escalation. A moist dressing and preparation for surgery are on track."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Pharmacology (CC-BY 4.0) & FDA DailyMed Prescribing Information",
        "license": "CC-BY 4.0 / Public domain"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Reduction of Risk Potential",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      15
    ]
  },
  {
    "id": "ph-c6",
    "stage": "new-draft",
    "version": "0.1",
    "status": "draft",
    "title": "Heparin by the numbers",
    "client_need": "Pharmacological and Parenteral Therapies",
    "topic": "Anticoagulants",
    "cast": {
      "handoff": "Rosa, the day nurse"
    },
    "handoff": {
      "speaker": "Rosa, the day nurse",
      "script": [
        "Mr. Torres has a pulmonary embolism and the heparin order is in.",
        "Pharmacy’s bag is late, so I pulled heparin lock-flush vials to get it started.",
        "His baseline platelets are 245,000.",
        "He weighs 80 kg on the bed scale."
      ],
      "flaw": 1,
      "why": "Heparin products are not interchangeable. The label says to confirm the correct product before giving it and warns that confusing heparin products has caused fatal bleeding. The infusion starts with the ordered bag at the protocol rate."
    },
    "activity": "Pharm: parenteral/IV therapies; dosage calculation; adverse effects",
    "patient": {
      "alias": "Mr. Torres",
      "setting": "Adult med-surg unit",
      "one_liner": "Fifty-eight with a pulmonary embolism, starting a weight-based heparin infusion."
    },
    "policy_exhibit": "Unit heparin protocol for this case (protocols vary by facility): after the ordered bolus, start at 18 units/kg/hour using the premixed bag of 25,000 units in 250 mL. Check aPTT about every 4 hours early in treatment, aiming for 1.5 to 2 times control. Change the rate only by the protocol table. Check platelets at baseline and daily. If platelets fall below 100,000/mm³, stop the infusion and notify the provider at once.",
    "timeline": [
      {
        "t": "Day 1",
        "kind": "note",
        "data": "Pulmonary embolism confirmed on CT. Weight 80 kg. No allergies.",
        "cue": "relevant"
      },
      {
        "t": "Day 1",
        "kind": "labs",
        "data": "Platelets 245,000/mm³; hematocrit 42%; stool occult blood negative; baseline aPTT drawn.",
        "cue": "relevant"
      },
      {
        "t": "Day 1",
        "kind": "order",
        "data": "Heparin IV per unit protocol. Bag from pharmacy: heparin 25,000 units in 250 mL.",
        "cue": "relevant"
      },
      {
        "t": "Day 5",
        "kind": "labs",
        "data": "aPTT 1.8 times control; platelets 95,000/mm³; hematocrit 41%; stool occult blood negative. Small nosebleed this morning.",
        "cue": "relevant"
      }
    ],
    "cards": [
      {
        "id": "ph-heparin-mon",
        "topic": "Pharmacological and Parenteral Therapies",
        "front": "IV heparin: what do you monitor, and which signs of bleeding do you report?",
        "back": "aPTT about every 4 hours early in a continuous infusion, adjusted by protocol (the label’s adequate range is 1.5 to 2 times normal); platelets at baseline and periodically; hematocrit and stool for occult blood. Report nosebleeds, blood in the urine, tarry stools, or an unexplained fall in hematocrit or blood pressure. Never give heparin intramuscularly."
      },
      {
        "id": "ph-heparin-hit",
        "topic": "Pharmacological and Parenteral Therapies",
        "front": "Platelets fall during heparin. What does the label say?",
        "back": "If platelets fall below 100,000/mm³, heparin is promptly stopped and the client evaluated for heparin-induced thrombocytopenia; an alternative anticoagulant is considered if anticoagulation is still needed. It can appear even weeks after heparin is stopped. The antidote for heparin overdose is protamine sulfate."
      }
    ],
    "items": [
      {
        "id": "p6-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "ph-heparin-mon"
        ],
        "stem": "Day 1. Highlight what you need to set up and monitor the infusion safely.",
        "tokens": [
          "Weight 80 kg.",
          "Pulmonary embolism confirmed on CT.",
          "Platelets 245,000/mm³ (baseline).",
          "Likes crossword puzzles.",
          "Order: heparin IV per unit protocol.",
          "Bag: heparin 25,000 units in 250 mL."
        ],
        "key": [
          0,
          2,
          4,
          5
        ],
        "lens": {
          "decoder": "Data the dose, the rate and the monitoring depend on.",
          "tactic": "Highlight uses +/− scoring. Leave background facts unmarked.",
          "frame": "Weight-based drug, concentration, baseline labs."
        },
        "why": "The dose is weight-based, the rate depends on the bag’s concentration and the order’s protocol, and the baseline platelet count is what later counts are compared with. The diagnosis explains the order but isn’t needed to set the rate."
      },
      {
        "id": "p6-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "matrix",
        "cards": [
          "ph-heparin-mon"
        ],
        "stem": "Which checks does continuous IV heparin need?",
        "rows": [
          "Platelet count",
          "Hematocrit",
          "Stool for occult blood",
          "aPTT",
          "Serum lithium level"
        ],
        "cols": [
          "Needed",
          "Not needed"
        ],
        "key": [
          0,
          0,
          0,
          0,
          1
        ],
        "lens": {
          "decoder": "One decision per check.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "What shows the dose is right, and what shows harm?"
        },
        "why": "The label recommends periodic platelet counts, hematocrits and stool tests for occult blood, and coagulation tests to adjust the dose. A lithium level has nothing to do with heparin."
      },
      {
        "id": "p6-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "single",
        "cards": [
          "ph-heparin-mon"
        ],
        "stem": "You objected to the handoff. Before the infusion starts, what matters most?",
        "options": [
          "Confirm the drug and concentration on the bag match the order and protocol",
          "Use heparin lock-flush vials if the bag is late",
          "Run it by gravity to save time",
          "Wait for the day 5 platelet count"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "The one check that prevents a dosing error.",
          "tactic": "Single answer, scored 0/1.",
          "frame": "Right drug, right strength, right rate."
        },
        "why": "The label warns that confusing heparin products has caused fatal bleeding and says to confirm the correct product before giving it. Heparin injection is not a lock-flush product, and a continuous infusion runs on a pump at the protocol rate."
      },
      {
        "id": "p6-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "sata",
        "cards": [
          "ph-heparin-mon"
        ],
        "stem": "While he is on heparin, which actions fit? Select all that apply.",
        "options": [
          "Report new nosebleeds, blood in the urine or tarry stools",
          "Never give heparin by intramuscular injection",
          "Report an unexplained fall in hematocrit or blood pressure",
          "Give heparin intramuscularly if the IV line fails",
          "Treat tarry stools as an expected heparin effect"
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "Safety actions for an anticoagulated client.",
          "tactic": "Select all that apply uses +/− scoring.",
          "frame": "Watch for bleeding and avoid routes that cause hematomas."
        },
        "why": "The label lists nosebleeds, blood in the urine and tarry stools as early signs of bleeding, and an unexplained fall in hematocrit or blood pressure as a warning. Heparin is not given intramuscularly because hematomas are common."
      },
      {
        "id": "p6-q5",
        "cjmm": "Take action",
        "station": "math",
        "type": "calc",
        "cards": [
          "ph-heparin-mon"
        ],
        "stem": "Protocol: 18 units/kg/hour. He weighs 80 kg. The bag is 25,000 units in 250 mL. What rate do you set on the pump?",
        "unit": "mL/h",
        "key": [
          14.4
        ],
        "tol": 0,
        "round": "One decimal place.",
        "lens": {
          "decoder": "Units per hour, then the concentration, then mL per hour.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Work out units per hour before converting to mL."
        },
        "why": "18 × 80 = 1,440 units/hour. The bag holds 25,000 ÷ 250 = 100 units/mL. 1,440 ÷ 100 = 14.4 mL/hour."
      },
      {
        "id": "p6-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "matrix",
        "cards": [
          "ph-heparin-hit"
        ],
        "stem": "Day 5. Classify each finding.",
        "rows": [
          "aPTT 1.8 times control",
          "Platelets 95,000/mm³ (245,000 on day 1)",
          "Hematocrit 41% (42% on day 1)",
          "Stool occult blood negative",
          "Small nosebleed this morning"
        ],
        "cols": [
          "On track",
          "Act now"
        ],
        "key": [
          0,
          1,
          0,
          0,
          1
        ],
        "lens": {
          "decoder": "One decision per finding, using the protocol.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "The aPTT says the dose is working; other results can still say stop."
        },
        "why": "An aPTT of 1.8 times control is inside the target, and the hematocrit and stool test are stable. Platelets below 100,000/mm³ mean stopping the infusion and notifying the provider under this protocol and the label, and a new nosebleed can be the first sign of bleeding."
      }
    ],
    "error_traps": [
      {
        "trap": "Treating an in-range aPTT as proof the infusion is safe",
        "error_type": "content"
      },
      {
        "trap": "Dividing by the bag volume before working out units per hour",
        "error_type": "content"
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Pharmacology (CC-BY 4.0) & FDA DailyMed Prescribing Information",
        "license": "CC-BY 4.0 / Public domain"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Pharmacological and Parenteral Therapies",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      54
    ]
  },
  {
    "id": "ph-c7",
    "stage": "new-draft",
    "version": "0.1",
    "status": "draft",
    "title": "The bag on the PICC",
    "client_need": "Pharmacological and Parenteral Therapies",
    "activity": "PPT: parenteral nutrition; PPT-02 Central venous access devices; PPT-04 Dosage calculation; SIPC: infection prevention",
    "topic": "Parenteral nutrition through a PICC line",
    "cast": [
      "Ms. Adeyemi (client)",
      "You (RN)",
      "Pharmacy technician (phone)"
    ],
    "handoff": {
      "speaker": "Jo, the night nurse",
      "script": [
        "She’s on parenteral nutrition through her PICC, bag ends at ten.",
        "Pharmacy says the new bag is two hours late, so if it runs out just pause it and flush; she’ll be fine for a couple of hours.",
        "Temp was 38.4 at six, I gave her acetaminophen."
      ],
      "flaw": 1,
      "why": "A sudden stop of parenteral nutrition can drop the blood glucose. This unit’s protocol is to hang 10% dextrose at the same rate until the new bag arrives."
    },
    "patient": {
      "alias": "Ms. Adeyemi",
      "setting": "Surgical unit, day 6 after bowel surgery",
      "one_liner": "Forty-five, on parenteral nutrition through a PICC line; the next bag is late and she has a fever."
    },
    "policy_exhibit": "Unit protocol for this case (protocols vary): if the next parenteral nutrition bag is not available when the current bag ends, hang 10% dextrose in water at the same rate and check capillary glucose; get the new bag as soon as possible. Nothing is added to a parenteral nutrition bag on the unit. Glucose target for this client, per order: 100–180 mg/dL.",
    "timeline": [
      {
        "t": "0600",
        "kind": "vitals",
        "data": "T 38.4 °C (37.0 °C yesterday), HR 104, BP 122/74, RR 18.",
        "cue": "relevant"
      },
      {
        "t": "0600",
        "kind": "labs",
        "data": "Capillary glucose 182 mg/dL (140s yesterday).",
        "cue": "relevant"
      },
      {
        "t": "0800",
        "kind": "note",
        "data": "PICC site in the right arm: 1 cm of redness around the insertion site, tender to touch. Dressing dry and intact.",
        "cue": "relevant"
      },
      {
        "t": "0815",
        "kind": "note",
        "data": "Pharmacy: the next parenteral nutrition bag will be 2 hours late. The current bag ends at 1000.",
        "cue": "relevant"
      },
      {
        "t": "0815",
        "kind": "note",
        "data": "Watching a cooking show. Asks when she can eat again."
      }
    ],
    "cards": [
      {
        "id": "ph-pn-line",
        "topic": "Pharmacological and Parenteral Therapies",
        "front": "Parenteral nutrition: line safety basics?",
        "back": "Match the bag label against the order and set the pump with an independent double check. Don’t run IV medications through the parenteral nutrition line, and ask the pharmacist about compatibility if access is limited. Scrub the access port with antiseptic before every access, and clean the skin with chlorhexidine in alcohol at dressing changes. Central lines are not replaced on a routine schedule to prevent infection."
      },
      {
        "id": "ph-pn-late",
        "topic": "Pharmacological and Parenteral Therapies",
        "front": "The next parenteral nutrition bag is late. Why not just pause it?",
        "back": "Stopping it suddenly can drop the blood glucose. Follow the protocol or order, which commonly means hanging 10% dextrose at the same rate and checking glucose until the new bag arrives."
      }
    ],
    "items": [
      {
        "id": "p7-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "ph-pn-line"
        ],
        "stem": "Highlight the findings that need your attention this morning.",
        "tokens": [
          "T 38.4 °C (37.0 °C yesterday).",
          "Redness and tenderness at the PICC site.",
          "Glucose 182 mg/dL (140s yesterday).",
          "Next bag 2 hours late; current bag ends at 1000.",
          "BP 122/74.",
          "Watching a cooking show."
        ],
        "key": [
          0,
          1,
          2,
          3
        ],
        "lens": {
          "decoder": "New changes and the timing problem.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Two threads: the line and the bag."
        },
        "why": "A new fever with a red, tender site points to the line, rising glucose is a change on parenteral nutrition, and the bag timing needs a plan before 1000. Her blood pressure is normal and her interest in food is not a concern."
      },
      {
        "id": "p7-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "dyad",
        "cards": [
          "ph-pn-line"
        ],
        "stem": "Complete the sentence.",
        "before": "Ms. Adeyemi may have",
        "middle": ", because",
        "after": ".",
        "left": [
          "an infection related to her central line",
          "dehydration",
          "an allergy to the parenteral nutrition"
        ],
        "right": [
          "she has a new fever and redness and tenderness at the PICC site",
          "her blood pressure is 122/74",
          "she wants to eat"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "The concern, then the cues behind it.",
          "tactic": "Scored as a pair: both parts right or no point.",
          "frame": "Fever plus site findings on a central line."
        },
        "why": "Fever with redness and tenderness at the insertion site fits an infection related to the line, which the provider needs to hear about now."
      },
      {
        "id": "p7-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "single",
        "cards": [
          "ph-pn-late"
        ],
        "stem": "It is 1000 and the bag is empty. Using the unit protocol, what does the nurse do?",
        "options": [
          "Hang 10% dextrose at the same rate and check her glucose",
          "Pause the infusion and flush the line until the bag arrives",
          "Hang normal saline at the same rate",
          "Run the last bag faster earlier so it lasts until noon"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "One action, from the protocol in the case.",
          "tactic": "Single answer, scored 0/1.",
          "frame": "Don’t let her glucose fall when the nutrition stops."
        },
        "why": "The protocol keeps dextrose running so her glucose doesn’t drop when parenteral nutrition stops suddenly. Saline has no dextrose, pausing is what the night nurse suggested, and changing the rate isn’t the nurse’s decision."
      },
      {
        "id": "p7-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "sata",
        "cards": [
          "ph-pn-line"
        ],
        "stem": "Which actions fit her line care today? Select all that apply.",
        "options": [
          "Clean your hands before touching the line or site",
          "Scrub the access port with antiseptic before each access",
          "Notify the provider about the fever and the site findings",
          "Use chlorhexidine in alcohol on the skin at the dressing change",
          "Inject her new IV antibiotic into the parenteral nutrition bag",
          "Ask for the PICC to be replaced, as lines are changed every 3 days"
        ],
        "key": [
          0,
          1,
          2,
          3
        ],
        "lens": {
          "decoder": "Infection prevention and reporting.",
          "tactic": "Select all that apply uses +/− scoring.",
          "frame": "Follow the CDC basics; add nothing to the bag."
        },
        "why": "Hand hygiene, scrubbing the port, chlorhexidine-alcohol skin prep and reporting her findings all follow the guidance. Nothing is added to the bag on the unit, and central lines are not replaced on a routine schedule to prevent infection."
      },
      {
        "id": "p7-q5",
        "cjmm": "Take action",
        "station": "math",
        "type": "calc",
        "cards": [
          "ph-pn-line"
        ],
        "stem": "The new bag arrives. The order is 1,920 mL over 24 hours. What rate do you set on the pump?",
        "unit": "mL/h",
        "key": [
          80
        ],
        "tol": 0,
        "round": "Whole number.",
        "lens": {
          "decoder": "Total volume divided by hours.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Then double-check the pump setting with another nurse."
        },
        "why": "1,920 mL ÷ 24 hours = 80 mL per hour. The checklist calls for an independent double check of the pump settings."
      },
      {
        "id": "p7-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "matrix",
        "cards": [
          "ph-pn-late"
        ],
        "stem": "Day 8. Classify each result, using the reference ranges and her glucose target.",
        "rows": [
          "Capillary glucose 132 mg/dL (target 100–180)",
          "Potassium 3.1 mEq/L (reference 3.5–5.0)",
          "Phosphorus 1.8 mg/dL (reference 2.5–4.5)",
          "Temperature 37.0 °C",
          "PICC site: no redness or tenderness"
        ],
        "cols": [
          "On track",
          "Report"
        ],
        "key": [
          0,
          1,
          1,
          0,
          0
        ],
        "lens": {
          "decoder": "One decision per result.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Compare each value with its stated range."
        },
        "why": "Her glucose is inside her target, and her temperature and site have settled. Potassium and phosphorus are below their reference ranges, and low electrolytes after feeding restarts are reported."
      }
    ],
    "error_traps": [
      {
        "trap": "Pausing parenteral nutrition until the new bag arrives",
        "error_type": "content"
      },
      {
        "trap": "Adding a medication to the parenteral nutrition bag",
        "error_type": "content"
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Pharmacology (CC-BY 4.0) & FDA DailyMed Prescribing Information",
        "license": "CC-BY 4.0 / Public domain"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Pharmacological and Parenteral Therapies",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      70
    ]
  }
];
  if (typeof module !== 'undefined' && module.exports) module.exports = ARR;
  else root.CASES = (root.CASES || []).concat(ARR);
})(this);
