/* NCLEX Shift v0.54-R1 — Sanitized Learner Case Bank (cases_sipc.js)
 * Clinical Draft — Human RN Verification Pending.
 * Author-only commercial metadata physically excluded at build time.
 */
(function (root) {
  var ARR = [
  {
    "id": "sipc-c1",
    "version": "0.2",
    "status": "draft",
    "title": "The cough in Bed 12A",
    "client_need": "Safety and Infection Prevention and Control",
    "activity": "SIPC: standard, transmission-based and other precautions",
    "patient": {
      "alias": "Mr. Amari, 46",
      "setting": "Adult med-surg unit, night shift",
      "one_liner": "Admitted with “pneumonia” to a shared room. His history says something else."
    },
    "cast": {
      "handoff": "Rosa, the evening nurse"
    },
    "timeline": [
      {
        "t": "Day 1 2200",
        "kind": "note",
        "data": "Admitted to Bed 12A (shared room). Admitting diagnosis: community-acquired pneumonia. Roommate in 12B is day 1 after knee surgery."
      },
      {
        "t": "Day 1 2200",
        "kind": "note",
        "data": "Cough for 4 weeks, sputum sometimes streaked with blood. Wakes soaked with sweat. Lost 6 kg in 2 months. Worked 6 months in a crowded shelter clinic."
      },
      {
        "t": "Day 1 2200",
        "kind": "vitals",
        "data": "T 37.9 °C (100.2 °F), HR 92, RR 20, BP 124/78, SpO₂ 95% room air."
      },
      {
        "t": "Day 2 0200",
        "kind": "lab",
        "data": "Chest x-ray (preliminary read): upper-lobe infiltrates. Sputum for acid-fast bacilli sent.",
        "from_item": 3
      },
      {
        "t": "Day 2 0300",
        "kind": "order",
        "data": "Airborne precautions. Move now to negative-pressure room 4.",
        "from_item": 5
      },
      {
        "t": "Day 2 0320",
        "kind": "note",
        "data": "Transferred to negative-pressure room 4. Door closed. Sign on door.",
        "from_item": 6
      }
    ],
    "handoff": {
      "speaker": "Rosa, the evening nurse",
      "script": [
        "Bed 12A is a pneumonia admission, coughing a lot.",
        "I gave him a surgical mask and left him in 12A with the knee replacement; that should cover it.",
        "Sputum sample is still to collect.",
        "His pain is fine and he ate some dinner."
      ],
      "flaw": 1,
      "why": "A surgical mask on the client does not make a shared room safe when TB is suspected. He needs airborne precautions in a negative-pressure room."
    },
    "cards": [
      {
        "id": "sc-airborne",
        "topic": "Safety and Infection Prevention and Control",
        "front": "Airborne precautions: what are the room and the mask?",
        "back": "Use an airborne infection isolation room (AIIR) with the door closed. Staff wear a fit-tested N95 or higher-level respirator. Use patient source control as indicated and limit transport to medically necessary purposes, with a surgical mask during transport if tolerated."
      },
      {
        "id": "sc-tb-cues",
        "topic": "Physiological Adaptation",
        "front": "Which history should make you think of tuberculosis?",
        "back": "A cough lasting weeks, sputum sometimes streaked with blood, night sweats, weight loss, fatigue and low-grade fever, especially after time in a crowded setting."
      }
    ],
    "items": [
      {
        "id": "sc1-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "sc-tb-cues"
        ],
        "stem": "Open the admission note. Highlight what doesn’t fit a routine pneumonia admission.",
        "tokens": [
          "Cough for 4 weeks.",
          "Sputum sometimes streaked with blood.",
          "Wakes soaked with sweat.",
          "Lost 6 kg in 2 months.",
          "Penicillin allergy (rash).",
          "Asked for an extra pillow.",
          "Worked 6 months in a crowded shelter clinic."
        ],
        "key": [
          0,
          1,
          2,
          3,
          6
        ],
        "lens": {
          "decoder": "Cues that point beyond the admitting diagnosis.",
          "tactic": "Highlight uses +/− scoring. Every extra highlight cancels a correct one.",
          "frame": "Which cues don’t fit the admitting diagnosis?"
        },
        "why": "A cough lasting weeks, blood-streaked sputum, night sweats and weight loss, after months in a crowded setting, are classic tuberculosis cues. The allergy and the pillow don’t change the infection-control picture."
      },
      {
        "id": "sc1-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "drag",
        "cards": [
          "sc-tb-cues",
          "sc-airborne"
        ],
        "stem": "Build your read on Mr. Amari. Not every word is used.",
        "parts": [
          "These findings fit",
          0,
          ", which spreads by the",
          1,
          "route, so his roommate is",
          2,
          "."
        ],
        "bank": [
          "pulmonary tuberculosis",
          "airborne",
          "exposed",
          "community-acquired pneumonia",
          "influenza",
          "droplet",
          "contact",
          "protected"
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "Disease, route, consequence.",
          "tactic": "Drag-and-drop scores 0/1 per space; a word fits once.",
          "frame": "The route decides who is at risk."
        },
        "why": "The pattern fits pulmonary TB, which spreads by the airborne route. Sharing room air with him exposes the roommate, whatever mask the client wears in bed."
      },
      {
        "id": "sc1-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "dyad",
        "cards": [
          "sc-airborne"
        ],
        "stem": "You objected. Now finish the objection.",
        "before": "The most urgent problem is",
        "middle": "because",
        "after": ".",
        "left": [
          "spreading TB to others on the unit",
          "respiratory failure from pneumonia",
          "a wound infection in the post-op roommate"
        ],
        "right": [
          "he is coughing in a shared room without airborne precautions",
          "his SpO₂ is 95% on room air",
          "his roommate has a fresh surgical incision"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "A risk and the evidence for it.",
          "tactic": "Cause-and-effect scores as a pair: both right or no point.",
          "frame": "Ask who is harmed if this waits until morning."
        },
        "why": "Every hour in shared air exposes the roommate and staff. His SpO₂ of 95% does not suggest respiratory failure, and the roommate’s incision is not the transmission risk here."
      },
      {
        "id": "sc1-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "sc-airborne"
        ],
        "stem": "Your hand of care cards. Play or trap?",
        "rows": [
          "Move him to a negative-pressure single room",
          "Keep his door open so staff can see him",
          "Staff wear a fit-tested N95 respirator to enter",
          "Surgical mask on him if he must leave for tests",
          "Staff wear surgical masks until the sputum result is back"
        ],
        "cols": [
          "Play",
          "Trap"
        ],
        "key": [
          0,
          1,
          0,
          0,
          1
        ],
        "lens": {
          "decoder": "One decision per card.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Match each measure to how this disease travels."
        },
        "why": "Negative pressure only works with the door closed, and staff wear a fit-tested N95 from the moment TB is suspected, not after results. The client wears a surgical mask only when outside the room."
      },
      {
        "id": "sc1-q5",
        "cjmm": "Take action",
        "station": "gear",
        "type": "ordered",
        "cards": [
          "sc-airborne"
        ],
        "stem": "You’re going in to collect the sputum sample and may get coughed on. Put on your gear in order.",
        "options": [
          "Gloves",
          "N95 respirator",
          "Gown",
          "Goggles or face shield"
        ],
        "key": [
          2,
          1,
          3,
          0
        ],
        "lens": {
          "decoder": "Every piece, in sequence.",
          "tactic": "Put-in-order is all or nothing.",
          "frame": "Think about what each piece must cover or overlap."
        },
        "why": "After hand hygiene: gown first, then the respirator, then eye protection, then gloves pulled over the gown cuffs."
      },
      {
        "id": "sc1-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "sc-airborne"
        ],
        "stem": "0600 recheck. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Door to room 4 closed at every check"
          },
          {
            "label": "He walks to the hallway to talk on the phone, no mask"
          },
          {
            "label": "Night staff entered wearing N95 respirators"
          },
          {
            "label": "Infection prevention not yet notified of the shared-room exposure"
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
          "frame": "Does this finding keep the air contained?"
        },
        "why": "A closed door and N95 use are what the plan needs. Leaving the room without a mask breaks the precautions. Infection prevention leads the contact follow-up for the roommate and staff; the bedside nurse doesn’t disclose another client’s diagnosis."
      }
    ],
    "sources": [
      {
        "ref": "CDC Guideline for Isolation Precautions & OpenRN Nursing Fundamentals (CC-BY 4.0)",
        "license": "Public domain / CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Safety and Infection Prevention and Control",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      13,
      51
    ]
  },
  {
    "id": "sipc-c2",
    "version": "0.2",
    "status": "draft",
    "title": "The 0300 climb",
    "client_need": "Safety and Infection Prevention and Control",
    "activity": "SIPC: accident and injury prevention; use of restraints and safety devices",
    "patient": {
      "alias": "Mrs. Lindqvist, 82",
      "setting": "Adult med-surg unit, night shift",
      "one_liner": "Admitted with a urinary tract infection. Oriented at bedtime, climbing at 0300."
    },
    "cast": {
      "handoff": "Rosa, the evening nurse"
    },
    "timeline": [
      {
        "t": "2100",
        "kind": "note",
        "data": "Admitted with a urinary tract infection; IV antibiotic started 1900. Oriented to person, place and time. Walks with a frame. Lives alone."
      },
      {
        "t": "2100",
        "kind": "vitals",
        "data": "T 37.2 °C, HR 84, BP 132/74, SpO₂ 96% room air. Last void 2030."
      },
      {
        "t": "0300",
        "kind": "note",
        "data": "Oriented to self only. Has tried to get out of bed 5 times. No void since 2030. T 38.3 °C."
      },
      {
        "t": "0310",
        "kind": "note",
        "data": "Pulling at the IV in her right forearm; line covered and a sitter requested; still pulling.",
        "from_item": 5
      },
      {
        "t": "0330",
        "kind": "order",
        "data": "Provider at bedside and assessed her: soft wrist restraint, right wrist. Order on file.",
        "from_item": 6
      }
    ],
    "handoff": {
      "speaker": "Rosa, the evening nurse",
      "script": [
        "Mrs. Lindqvist got confused after midnight and keeps climbing.",
        "Bed alarm is on and the bed is low.",
        "I put all four side rails up and asked for an as-needed sedative and as-needed wrist restraints.",
        "Her daughter said she could come and sit with her."
      ],
      "flaw": 2,
      "why": "Four raised rails can trap a climbing client, restraints can never be prescribed as needed, and a sedative is not the first answer. Alternatives come first."
    },
    "cards": [
      {
        "id": "sc-restraint-rules",
        "topic": "Safety and Infection Prevention and Control",
        "front": "A restraint is truly needed. What must the order and the tie look like?",
        "back": "A provider prescription naming the type, the behavior and a limited time frame. Never PRN. Tie it to the bed frame with a quick-release knot, never to a side rail. Leave slack, check skin and circulation often, release at least every 2 hours."
      },
      {
        "id": "sc-alternatives",
        "topic": "Safety and Infection Prevention and Control",
        "front": "A confused client keeps getting up. What comes before any restraint?",
        "back": "Alternatives: a room near the nurses’ station, bed low and locked, alarm on, toileting schedule, orientation and familiar items, a sitter or family, and a search for the cause of the confusion."
      }
    ],
    "items": [
      {
        "id": "sc2-q1",
        "cjmm": "Recognize cues",
        "station": "overnight",
        "type": "highlightTable",
        "cards": [
          "sc-alternatives"
        ],
        "stem": "You come back from break at 0300. Highlight the 0300 readings that need action.",
        "head": [
          "Check",
          "2100",
          "0100",
          "0300"
        ],
        "rows": [
          {
            "label": "Orientation",
            "cells": [
              "Person, place, time",
              "Person, place",
              "Self only"
            ]
          },
          {
            "label": "Attempts to get up",
            "cells": [
              "0",
              "2",
              "5"
            ]
          },
          {
            "label": "Hours since last void",
            "cells": [
              "0.5",
              "4.5",
              "6.5"
            ]
          },
          {
            "label": "Temperature",
            "cells": [
              "37.2 °C",
              "37.8 °C",
              "38.3 °C"
            ]
          },
          {
            "label": "SpO₂",
            "cells": [
              "96%",
              "95%",
              "96%"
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
          "decoder": "Only the 0300 column, and only what needs action.",
          "tactic": "Highlight in a table uses +/− scoring.",
          "frame": "Read each row left to right to see what changed."
        },
        "why": "By 0300 she is oriented to self only, is trying to get up repeatedly, hasn’t voided in over 6 hours and has a rising fever. Her oxygen saturation is stable."
      },
      {
        "id": "sc2-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "cloze",
        "cards": [
          "sc-alternatives"
        ],
        "stem": "Complete your read.",
        "parts": [
          "Her new confusion is most likely linked to",
          0,
          ", and her repeated attempts to get up may mean she",
          1,
          "."
        ],
        "blanks": [
          [
            "the worsening infection",
            "progression of dementia",
            "her usual night-time sleep pattern"
          ],
          [
            "needs to void",
            "is trying to find her walking frame",
            "is restless from pain"
          ]
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Cause, then meaning.",
          "tactic": "Drop-down sentences score 0/1 per blank.",
          "frame": "Confusion that starts suddenly has a cause; look for it."
        },
        "why": "She was oriented at 2100, so this is a sudden change, not dementia or her usual pattern; with a rising fever, the infection is the likeliest cause. No void for over 6 hours plus repeated attempts to get up suggests she needs the toilet; she rated no pain."
      },
      {
        "id": "sc2-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "sata",
        "cards": [
          "sc-restraint-rules"
        ],
        "stem": "You objected. Which parts of Rosa’s plan put Mrs. Lindqvist at risk? Select all that apply.",
        "options": [
          "All four side rails raised",
          "Restraints prescribed as needed",
          "A sedative as the first step",
          "Bed alarm on",
          "Bed in the low position",
          "Her daughter sitting with her overnight",
          "No new assessment of her confusion before asking for restraints"
        ],
        "key": [
          0,
          1,
          2,
          6
        ],
        "lens": {
          "decoder": "Which parts of the plan to challenge.",
          "tactic": "Select all that apply uses +/− scoring. Judge each part on its own.",
          "frame": "Least restrictive measures first."
        },
        "why": "A client climbing over four raised rails can fall further. Restraints are never ordered PRN, a sedative used to control behavior is a chemical restraint, and a new change in behavior needs assessment for its cause first. The low bed, the alarm and a family member at the bedside are all correct."
      },
      {
        "id": "sc2-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "group",
        "cards": [
          "sc-alternatives"
        ],
        "stem": "Build the night plan. In each group, select every card that helps.",
        "groups": [
          {
            "label": "Room",
            "options": [
              "Bed low and locked",
              "Night-light on",
              "Close her door so she can rest"
            ]
          },
          {
            "label": "Needs",
            "options": [
              "Offer the toilet every 2 hours",
              "Cut her fluids overnight so she won’t get up",
              "Call light within reach"
            ]
          },
          {
            "label": "People",
            "options": [
              "Move her near the nurses’ station",
              "Ask her daughter to sit with her",
              "Tell her firmly to stay in bed"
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
          ],
          [
            0,
            1
          ]
        ],
        "lens": {
          "decoder": "Three groups, each with traps.",
          "tactic": "Grouped select-all is +/− scoring, added across groups.",
          "frame": "Would this make her safer without restraining her?"
        },
        "why": "A low locked bed, light, a toileting schedule, the call light, closer observation and a familiar person all reduce falls. A closed door hides her, cutting fluids risks dehydration during an infection, and firm instructions don’t reach a confused client."
      },
      {
        "id": "sc2-q5",
        "cjmm": "Take action",
        "station": "delegate",
        "type": "matrix",
        "cards": [
          "sc-alternatives"
        ],
        "stem": "Assign the team. Who does each task?",
        "rows": [
          "Decide whether the new confusion is delirium",
          "Walk her to the toilet every 2 hours",
          "Check the bed alarm is on each hour",
          "Call the provider about the fever and confusion"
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
          "frame": "Assessment and escalation stay with the RN."
        },
        "why": "Assessing a change in condition and reporting it to the provider are RN responsibilities. Routine toileting and checking a device that is already set up can go to assistive personnel."
      },
      {
        "id": "sc2-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "sc-restraint-rules"
        ],
        "stem": "Alternatives failed and the provider ordered a soft wrist restraint at 0330. At your 0400 check, is each finding safe?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Two fingers slide under the wrist strap"
          },
          {
            "label": "Strap tied to the side rail"
          },
          {
            "label": "Fingers on the restrained hand cool and pale"
          },
          {
            "label": "Order states the behavior (pulling at the IV) and a time limit"
          }
        ],
        "blanks": [
          [
            "Safe",
            "Needs action"
          ],
          [
            "Safe",
            "Needs action"
          ],
          [
            "Safe",
            "Needs action"
          ],
          [
            "Safe",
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
          "frame": "Check the tie, the slack and the circulation."
        },
        "why": "Slack of about two fingers and a specific, time-limited order are correct. A tie on the side rail moves with the rail and can injure her, and a cool, pale hand means circulation is impaired."
      }
    ],
    "sources": [
      {
        "ref": "CDC Guideline for Isolation Precautions & OpenRN Nursing Fundamentals (CC-BY 4.0)",
        "license": "Public domain / CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Safety and Infection Prevention and Control",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      13
    ]
  },
  {
    "id": "sipc-c3",
    "version": "0.2",
    "status": "draft",
    "title": "Spores in Bay 3",
    "client_need": "Safety and Infection Prevention and Control",
    "activity": "SIPC: standard and transmission-based precautions; health care–associated infection",
    "patient": {
      "alias": "Mr. Tavita, 67",
      "setting": "Adult med-surg unit, day shift",
      "one_liner": "Day 6 of IV antibiotics for cellulitis. The diarrhea started overnight."
    },
    "cast": {
      "handoff": "Rosa, the night nurse"
    },
    "timeline": [
      {
        "t": "Day 6 0700",
        "kind": "note",
        "data": "Day 6 of IV antibiotics for leg cellulitis. Six watery stools since 1900 yesterday. Cramping abdominal pain. Bay 4 roommate across the shared bathroom has an MRSA wound."
      },
      {
        "t": "Day 6 0700",
        "kind": "vitals",
        "data": "Trend over the last 12 hours shown in the question."
      },
      {
        "t": "Day 6 1000",
        "kind": "lab",
        "data": "Stool: C. difficile toxin positive.",
        "from_item": 3
      },
      {
        "t": "Day 6 1015",
        "kind": "order",
        "data": "Contact precautions. Notify infection prevention.",
        "from_item": 4
      }
    ],
    "handoff": {
      "speaker": "Rosa, the night nurse",
      "script": [
        "Mr. Tavita had loose stools all night; I sent a sample.",
        "I washed my hands with soap and water (per CDC outbreak/facility policy) every time I came out.",
        "We’ve been sharing the unit thermometer with Bay 4 since it’s only diarrhea.",
        "His leg redness is fading."
      ],
      "flaw": 2,
      "why": "Shared equipment carries C. difficile spores straight to the next client. Suspected C. diff (new watery stools on antibiotics) needs contact precautions and dedicated equipment even before the toxin result."
    },
    "cards": [
      {
        "id": "sc-cdiff",
        "topic": "Safety and Infection Prevention and Control",
        "front": "Clostridioides difficile (C. diff): which hand hygiene, which cleaning, which equipment?",
        "back": "Gown and gloves in the room. Soap and water when leaving, because alcohol rub doesn’t kill the spores. Dedicated equipment and toilet or commode, and the room cleaned with a chlorine (bleach) product."
      },
      {
        "id": "sc-hai-risk",
        "topic": "Safety and Infection Prevention and Control",
        "front": "Who is most at risk for C. difficile, and how does it spread in hospital?",
        "back": "Clients on multiple or prolonged antibiotics. It spreads mainly hand to hand and through shared, contaminated equipment."
      }
    ],
    "items": [
      {
        "id": "sc3-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "sc-hai-risk"
        ],
        "stem": "Open the night note. Highlight the cues that matter for infection control.",
        "tokens": [
          "Day 6 of IV antibiotics.",
          "Six watery stools since 1900 yesterday.",
          "Cramping abdominal pain.",
          "Leg redness fading.",
          "Shares a bathroom with Bay 4.",
          "Watched TV until 2300."
        ],
        "key": [
          0,
          1,
          2,
          4
        ],
        "lens": {
          "decoder": "Cues for a spreading infection.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Ask what new problem the treatment itself could cause."
        },
        "why": "A long antibiotic course, sudden watery diarrhea and cramping fit C. difficile, and a shared bathroom is a route to the next client. The fading redness is good news about the cellulitis, and TV is irrelevant."
      },
      {
        "id": "sc3-q2",
        "cjmm": "Analyze cues",
        "station": "overnight",
        "type": "matrixMulti",
        "cards": [
          "sc-hai-risk"
        ],
        "stem": "Look at the trend, then tick every problem each finding supports. Each column needs at least one tick.",
        "trend": {
          "head": [
            "Reading",
            "Day 5 1900",
            "Day 6 0100",
            "0700"
          ],
          "rows": [
            [
              "Watery stools since 1900 (total)",
              "0",
              "3",
              "6"
            ],
            [
              "Heart rate",
              "82",
              "96",
              "108"
            ],
            [
              "Blood pressure",
              "128/78",
              "118/70",
              "104/64"
            ],
            [
              "Temperature",
              "37.1 °C",
              "37.6 °C",
              "38.0 °C"
            ]
          ]
        },
        "rows": [
          "Six watery stools",
          "Urine 380 mL in 12 hours",
          "BP 104/64",
          "Six days of antibiotics",
          "Temperature 38.0 °C"
        ],
        "cols": [
          "Possible C. difficile infection",
          "Fluid volume loss"
        ],
        "key": [
          [
            0,
            1
          ],
          [
            1
          ],
          [
            1
          ],
          [
            0
          ],
          [
            0
          ]
        ],
        "lens": {
          "decoder": "A finding can support more than one problem.",
          "tactic": "This grid is +/− per column: each column is scored on its own and can’t go below 0.",
          "frame": "Separate the cause from the consequence."
        },
        "why": "Watery stools are both a sign of the infection and the source of fluid loss. Low urine output and a falling BP show volume loss. The antibiotic course and the fever point to the infection."
      },
      {
        "id": "sc3-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "dyad",
        "cards": [
          "sc-cdiff"
        ],
        "stem": "You objected. Now finish the objection.",
        "before": "The biggest risk to the unit is",
        "middle": "because",
        "after": ".",
        "left": [
          "spreading C. difficile to other clients",
          "a fall on the way to the bathroom",
          "a wrong-dose error"
        ],
        "right": [
          "equipment is shared and spores survive on surfaces",
          "his leg redness is fading",
          "he is on IV antibiotics"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "A risk and the evidence for it.",
          "tactic": "Cause-and-effect scores as a pair.",
          "frame": "Who else is touched by this mistake?"
        },
        "why": "Spores survive on surfaces and ride on shared equipment to the next client. The other choices are real but don’t threaten other clients today."
      },
      {
        "id": "sc3-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "sc-cdiff"
        ],
        "stem": "Your hand of care cards. Play or trap?",
        "rows": [
          "A thermometer and BP cuff kept in his room only",
          "Wash hands with soap and water when leaving",
          "Clean the room with a chlorine (bleach) product",
          "Keep sharing the bathroom with Bay 4 if it is cleaned daily",
          "Move him in with the Bay 4 client who has MRSA"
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
          "frame": "Ask what kills this organism and what carries it."
        },
        "why": "Dedicated equipment, soap and water, and chlorine cleaning target spores. A shared bathroom keeps spreading them, and cohorting is only for clients with the same organism."
      },
      {
        "id": "sc3-q5",
        "cjmm": "Take action",
        "station": "gear",
        "type": "ordered",
        "cards": [
          "sc-cdiff"
        ],
        "stem": "You’ve finished care in his room. The only sink is just outside his door. Put your exit in order.",
        "options": [
          "Wash hands with soap and water",
          "Remove the gown, rolling it inward",
          "Remove gloves",
          "Step out of the room"
        ],
        "key": [
          2,
          1,
          3,
          0
        ],
        "lens": {
          "decoder": "Every step, in sequence.",
          "tactic": "Put-in-order is all or nothing.",
          "frame": "The dirtiest item comes off first; clean hands come last."
        },
        "why": "Gloves are the most contaminated, so they come off first, then the gown rolled inward, at the doorway. Hand hygiene follows immediately after all PPE is off: here, at the sink outside the door, with soap and water (CDC sequence)."
      },
      {
        "id": "sc3-q6",
        "cjmm": "Evaluate outcomes",
        "station": "math",
        "type": "calc",
        "cards": [
          "sc-hai-risk"
        ],
        "stem": "The plan was to keep him in fluid balance with IV and oral fluids. 12-hour intake and output: IV 900 mL, oral 500 mL; urine 380 mL, liquid stool 1,250 mL. What is his fluid balance?",
        "unit": "mL",
        "key": [
          -230
        ],
        "tol": 0,
        "round": "Whole number; use a minus sign for a deficit.",
        "lens": {
          "decoder": "Intake minus output.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Add every intake, add every output, then subtract."
        },
        "why": "Intake 1,400 mL minus output 1,630 mL gives −230 mL, so the goal is not met. With his BP falling and urine output low, the deficit needs reporting."
      }
    ],
    "sources": [
      {
        "ref": "CDC Guideline for Isolation Precautions & OpenRN Nursing Fundamentals (CC-BY 4.0)",
        "license": "Public domain / CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Safety and Infection Prevention and Control",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      13
    ]
  },
  {
    "id": "sipc-c4",
    "version": "0.2",
    "status": "draft",
    "title": "Smoke on 4 West",
    "client_need": "Safety and Infection Prevention and Control",
    "activity": "SIPC: emergency response plan; safe use of equipment",
    "patient": {
      "alias": "Rooms 405 to 409",
      "setting": "Adult unit with long-term ventilator beds, night shift",
      "one_liner": "Smoke from under a door at 0210. Five rooms, three ways to move people."
    },
    "cast": {
      "handoff": "Dex, the charge nurse"
    },
    "timeline": [
      {
        "t": "0200",
        "kind": "note",
        "data": "405: day 3 after appendectomy, walking independently. 406: long-term ventilator via tracheostomy. 407: Mr. Baptiste, on 2 L oxygen by nasal cannula; family brought him a desk fan yesterday. 409: bedbound after a stroke."
      },
      {
        "t": "0210",
        "kind": "note",
        "data": "Smoke coming from under the door of 407. His call light is on."
      },
      {
        "t": "0230",
        "kind": "note",
        "data": "Fire out with an extinguisher. Fan cord melted at the plug.",
        "from_item": 6
      }
    ],
    "handoff": {
      "speaker": "Dex, the charge nurse",
      "script": [
        "Fire department is two minutes out.",
        "Use the elevator to get 409 down fast; it’s quickest.",
        "Close every door on the corridor as you go.",
        "I’ll meet you at the fire exit."
      ],
      "flaw": 1,
      "why": "Elevators are never used in a fire. Bedbound clients are moved horizontally by bed, stretcher or wheelchair, away from the fire zone."
    },
    "cards": [
      {
        "id": "sc-race",
        "topic": "Safety and Infection Prevention and Control",
        "front": "Fire: what is the order of RACE, and how do you use an extinguisher?",
        "back": "Rescue clients in immediate danger, Activate the alarm, Confine the fire (close doors), Extinguish. Extinguisher: Pull the pin, Aim at the base, Squeeze, Sweep side to side."
      },
      {
        "id": "sc-evac",
        "topic": "Safety and Infection Prevention and Control",
        "front": "In a fire, how do you move walking, bedbound and ventilated clients?",
        "back": "Walking clients are directed out on their own and may help. Bedbound clients go by bed, stretcher or wheelchair. A ventilated client is bagged by hand with a resuscitation bag until back on support. Never use the elevator."
      }
    ],
    "items": [
      {
        "id": "sc4-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "sc-race"
        ],
        "stem": "0210. You step into the corridor. Highlight what changes your next move.",
        "tokens": [
          "Smoke coming from under 407’s door.",
          "407 is on oxygen by nasal cannula.",
          "407’s call light is on.",
          "A linen cart is parked in front of the fire exit.",
          "405’s TV is loud.",
          "The break-room coffee pot is on."
        ],
        "key": [
          0,
          1,
          2,
          3
        ],
        "lens": {
          "decoder": "What changes your next move right now.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "What gets worse if you wait one minute?"
        },
        "why": "Smoke means fire, oxygen feeds it, the call light means a person is in danger, and a cart in front of the exit blocks evacuation. A loud TV and a coffee pot don’t matter now."
      },
      {
        "id": "sc4-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "drag",
        "cards": [
          "sc-race"
        ],
        "stem": "Build your read. Not every word is used.",
        "parts": [
          "Oxygen in 407 will make the fire",
          0,
          ", the blocked",
          1,
          "slows evacuation, and the likely source is the",
          2,
          "."
        ],
        "bank": [
          "burn faster",
          "fire exit",
          "desk fan",
          "go out",
          "elevator",
          "oxygen tubing"
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "Fuel, route, source.",
          "tactic": "Drag-and-drop scores 0/1 per space.",
          "frame": "A fire needs fuel, oxygen and a source of heat."
        },
        "why": "Oxygen feeds combustion, the cart blocks the exit people need, and an uninspected appliance from home is the likely source."
      },
      {
        "id": "sc4-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "board",
        "type": "ordered",
        "cards": [
          "sc-race"
        ],
        "stem": "Smoke is coming from under 407’s door. Which threat do you deal with first, and then? Put your moves in order.",
        "options": [
          "Activate the fire alarm",
          "Extinguish the fire if it is small and safe to do so",
          "Rescue Mr. Baptiste from 407",
          "Confine the fire by closing doors"
        ],
        "key": [
          2,
          0,
          3,
          1
        ],
        "lens": {
          "decoder": "Four moves, one sequence.",
          "tactic": "Put-in-order is all or nothing.",
          "frame": "RACE."
        },
        "why": "Rescue the client in immediate danger, activate the alarm, confine the fire by closing doors, then extinguish if it’s safe, per the agency fire plan."
      },
      {
        "id": "sc4-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "cloze",
        "cards": [
          "sc-evac"
        ],
        "stem": "Plan the evacuation. Choose how to move each client.",
        "head": [
          "Client",
          "How to move them"
        ],
        "rows": [
          {
            "label": "405, walking independently"
          },
          {
            "label": "406, on a ventilator"
          },
          {
            "label": "409, bedbound after a stroke"
          }
        ],
        "blanks": [
          [
            "Direct them to walk to safety",
            "Bag by hand while moving",
            "Move by bed or stretcher",
            "Wheelchair",
            "Leave in the room with the door closed for firefighters"
          ],
          [
            "Direct them to walk to safety",
            "Bag by hand while moving",
            "Move by bed or stretcher",
            "Wheelchair",
            "Leave in the room with the door closed for firefighters"
          ],
          [
            "Direct them to walk to safety",
            "Bag by hand while moving",
            "Move by bed or stretcher",
            "Wheelchair",
            "Leave in the room with the door closed for firefighters"
          ]
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "One method per client.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Match the move to what the client can do."
        },
        "why": "Walking clients are directed out and may even help. A ventilated client is bagged by hand with a resuscitation bag until back on support. Bedbound clients go by bed, stretcher or wheelchair."
      },
      {
        "id": "sc4-q5",
        "cjmm": "Take action",
        "station": "objection",
        "type": "matrix",
        "cards": [
          "sc-evac"
        ],
        "stem": "For each next action, do it or don’t?",
        "rows": [
          "Move 409 by bed through the fire doors to the next smoke compartment",
          "Take 405 down in the elevator because he can walk",
          "Turn off oxygen and appliances near the fire, per the fire plan",
          "Push the linen cart away from the fire exit",
          "If the fire is small, use a class C or ABC extinguisher on the fan"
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
          0
        ],
        "lens": {
          "decoder": "One decision per action.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Does each action slow the fire or slow the escape?"
        },
        "why": "Bedbound clients move horizontally through fire doors; elevators are never used, whoever the client. Turning off oxygen and appliances nearby removes fuel, the exit must be clear, and a small electrical fire needs a class C (or multipurpose ABC) extinguisher."
      },
      {
        "id": "sc4-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "sc-race"
        ],
        "stem": "0230. The fire is out. Is each finding a goal met?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "406 back on the ventilator, SpO₂ 97%"
          },
          {
            "label": "Mr. Baptiste coughing, SpO₂ 89% after smoke exposure"
          },
          {
            "label": "Every corridor door closed"
          },
          {
            "label": "Fan still plugged into the wall"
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
          ],
          [
            "Goal met",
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
          "frame": "Safe now, and safe from a repeat?"
        },
        "why": "The ventilated client is stable and the doors are closed. Smoke exposure with a low SpO₂ needs assessment and escalation; pulse oximetry can even overestimate oxygenation after smoke, so expect blood gas testing. The faulty fan needs its power isolated, and it is removed, tagged and reported."
      }
    ],
    "sources": [
      {
        "ref": "CDC Guideline for Isolation Precautions & OpenRN Nursing Fundamentals (CC-BY 4.0)",
        "license": "Public domain / CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Safety and Infection Prevention and Control",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      13
    ]
  },
  {
    "id": "sipc-c5",
    "version": "0.2",
    "status": "draft",
    "title": "The pump said 100",
    "client_need": "Safety and Infection Prevention and Control",
    "activity": "SIPC: safe use of equipment; reporting of incident, event or irregular occurrence",
    "patient": {
      "alias": "Ms. Kowalczyk, 58",
      "setting": "Adult med-surg unit, evening shift",
      "one_liner": "Heparin for a DVT. The bag is nearly empty two hours in."
    },
    "cast": {
      "handoff": "Rosa, the day nurse"
    },
    "timeline": [
      {
        "t": "1800",
        "kind": "order",
        "data": "Heparin 25,000 units in 250 mL. Infuse at 1,000 units per hour. aPTT every 6 hours."
      },
      {
        "t": "1800",
        "kind": "vitals",
        "data": "BP 132/80, HR 78. No bleeding. Left calf pain 2/10. Baseline aPTT 32 seconds."
      },
      {
        "t": "1900",
        "kind": "vitals",
        "data": "HR 102, BP 112/68."
      },
      {
        "t": "2000",
        "kind": "note",
        "data": "Your first check, shown in the question."
      },
      {
        "t": "2015",
        "kind": "lab",
        "data": "STAT aPTT sent; platelets sent.",
        "from_item": 4
      },
      {
        "t": "2300",
        "kind": "note",
        "data": "Recheck shown in the last question.",
        "from_item": 6
      }
    ],
    "handoff": {
      "speaker": "Rosa, the day nurse",
      "script": [
        "Heparin is running at 100, all good.",
        "Her heart rate was up to 102 at my last check; I flagged it for you.",
        "Her gums bled when she brushed; I haven’t told the provider yet.",
        "aPTT is due at midnight."
      ],
      "flaw": 0,
      "why": "At 100 mL per hour this bag delivers 10,000 units per hour, ten times the order. The rising heart rate and the bleeding gums are signs of that overdose."
    },
    "cards": [
      {
        "id": "sc-occurrence",
        "topic": "Management of Care",
        "front": "After an error: where does the occurrence report go, and what goes in the chart?",
        "back": "The occurrence report is filled out factually and goes to risk management. It is never copied into or mentioned in the client’s record. The chart gets a factual entry: what you found, what you did, the client’s response, who you notified."
      },
      {
        "id": "sc-heparin",
        "topic": "Pharmacological and Parenteral Therapies",
        "front": "Heparin infusion: what do you monitor, and what is the antidote?",
        "back": "aPTT (about 1.5 to 2.5 times normal is therapeutic), platelets and bleeding signs such as gums, bruising, blood in urine or stool. Always on a pump. Antidote: protamine sulfate."
      }
    ],
    "items": [
      {
        "id": "sc5-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "sc-heparin"
        ],
        "stem": "2000 check. Highlight what needs action.",
        "tokens": [
          "Pump rate: 100 mL/h.",
          "Bag: 50 of 250 mL left.",
          "BP 104/60 (was 132/80).",
          "HR 102 (was 78).",
          "Gums oozing blood.",
          "IV site: no redness.",
          "Calf pain 2/10."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4
        ],
        "lens": {
          "decoder": "Anything that doesn’t match the order or the baseline.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Compare the pump with the order before anything else."
        },
        "why": "The rate and the bag volume show the infusion running far too fast, and falling BP, rising HR and oozing gums are bleeding signs. A clean IV site and stable calf pain need no action now."
      },
      {
        "id": "sc5-q2",
        "cjmm": "Analyze cues",
        "station": "math",
        "type": "calc",
        "cards": [
          "sc-heparin"
        ],
        "stem": "Heparin 25,000 units in 250 mL, ordered at 1,000 units per hour. What rate should the pump show?",
        "unit": "mL/h",
        "key": [
          10
        ],
        "tol": 0,
        "round": "Whole number.",
        "lens": {
          "decoder": "Units per hour into mL per hour.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Find the concentration first, then divide."
        },
        "why": "The bag holds 100 units per mL, so 1,000 units per hour runs at 10 mL/h. The pump at 100 mL/h is giving 10,000 units per hour, ten times the order."
      },
      {
        "id": "sc5-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "dyad",
        "cards": [
          "sc-heparin"
        ],
        "stem": "You objected. Now finish the objection.",
        "before": "She is most at risk of",
        "middle": "as shown by",
        "after": ".",
        "left": [
          "bleeding from a heparin overdose",
          "extension of the DVT",
          "heparin-induced thrombocytopenia"
        ],
        "right": [
          "oozing gums, falling BP and rising heart rate",
          "left calf pain 2/10",
          "the platelet count sent at 2015"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "A risk and the evidence for it.",
          "tactic": "Cause-and-effect scores as a pair.",
          "frame": "A “just anxious” label can hide a physical cause."
        },
        "why": "Ten times the dose plus bleeding gums, falling BP and a rising heart rate point to bleeding. Calf pain is unchanged, so the clot isn’t extending, and heparin-induced thrombocytopenia develops days into therapy, not at 2 hours; a pending platelet count is not evidence."
      },
      {
        "id": "sc5-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "group",
        "cards": [
          "sc-heparin"
        ],
        "stem": "Build your response. In each group, select every card that fits.",
        "groups": [
          {
            "label": "Right now",
            "options": [
              "Stop the heparin infusion",
              "Assess for bleeding and recheck vital signs",
              "Restart it at 10 mL/h and recheck in 1 hour"
            ]
          },
          {
            "label": "Call the provider about",
            "options": [
              "The rate error and her bleeding signs",
              "Protamine sulfate",
              "Vitamin K"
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
          "tactic": "Grouped select-all is +/− scoring, added across groups.",
          "frame": "Stop the harm, assess, escalate."
        },
        "why": "Stop the drug causing harm, assess her, and tell the provider about the error and her condition. Protamine sulfate reverses heparin; vitamin K reverses warfarin. Restarting before the provider knows about the overdose is unsafe."
      },
      {
        "id": "sc5-q5",
        "cjmm": "Take action",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "sc-occurrence"
        ],
        "stem": "She’s stable. Now the paperwork and the pump. Do it or don’t?",
        "rows": [
          "Take the pump out of use and tag it for a biomedical check",
          "Write “occurrence report filed” in her progress note",
          "Chart the facts: rate found, actions taken, her response, provider notified",
          "Put a copy of the occurrence report in her chart",
          "Fill in the occurrence report completely and factually"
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
          "frame": "The report is for risk management, the chart is for care."
        },
        "why": "A suspect pump comes out of service. The chart gets a full factual entry, and the occurrence report is completed factually, but it is never copied into or mentioned in the chart."
      },
      {
        "id": "sc5-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "sc-heparin"
        ],
        "stem": "2300 recheck after the infusion was stopped and protamine given. Is each finding improving?",
        "trend": {
          "head": [
            "Reading",
            "2000",
            "2100",
            "2300"
          ],
          "rows": [
            [
              "BP",
              "104/60",
              "112/66",
              "122/74"
            ],
            [
              "Heart rate",
              "102",
              "94",
              "84"
            ],
            [
              "Gums",
              "Oozing",
              "Slight ooze",
              "Dry"
            ]
          ]
        },
        "head": [
          "2300 finding",
          "Status"
        ],
        "rows": [
          {
            "label": "BP 122/74, heart rate 84"
          },
          {
            "label": "Gums dry"
          },
          {
            "label": "New black, tarry stool"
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
          "decoder": "One status per finding.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "A single new warning sign can outweigh an improving trend."
        },
        "why": "Vital signs and gums are recovering. A black, tarry stool is a new sign of GI bleeding and needs reporting even while the rest improves."
      }
    ],
    "sources": [
      {
        "ref": "CDC Guideline for Isolation Precautions & OpenRN Nursing Fundamentals (CC-BY 4.0)",
        "license": "Public domain / CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Safety and Infection Prevention and Control",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      6,
      13,
      54
    ]
  },
  {
    "id": "sipc-c6",
    "stage": "new-draft",
    "version": "0.1",
    "status": "draft",
    "title": "The needle in the sheets",
    "client_need": "Safety and Infection Prevention and Control",
    "activity": "SIPC: standard precautions and sharps safety; SIPC-14 Reporting of incident/event; SIPC-07 Handling hazardous and infectious materials",
    "patient": {
      "alias": "Mr. Ruiz",
      "setting": "Adult med-surg unit, Room 9",
      "one_liner": "Changing his sheets, a used insulin pen needle goes through your glove."
    },
    "cast": {
      "handoff": "Ali, the charge nurse"
    },
    "policy_exhibit": "Exposure policy for this case (policies vary): wash the wound; report to the charge nurse or supervisor right away; go to occupational health immediately (the emergency department after hours); complete the exposure report the same day. Information about the source client goes to occupational health, not around the unit.",
    "timeline": [
      {
        "t": "1145",
        "kind": "note",
        "data": "Changing Mr. Ruiz’s linen, a used insulin pen needle in the sheets punctures your gloved finger. A small bead of blood appears.",
        "cue": "relevant"
      },
      {
        "t": "1145",
        "kind": "note",
        "data": "Mr. Ruiz, 58, type 2 diabetes, gave his own insulin at 1130 and left the pen needle “on the bed for later”. Hepatitis C antibody positive on last year’s labs.",
        "cue": "relevant"
      },
      {
        "t": "1145",
        "kind": "note",
        "data": "There is no sharps container in Room 9; the nearest is at the nurses’ station.",
        "cue": "relevant"
      },
      {
        "t": "1145",
        "kind": "note",
        "data": "Your staff record: hepatitis B vaccine series completed. Lunch trays arrive at 1200."
      }
    ],
    "handoff": {
      "speaker": "Ali, the charge nurse",
      "script": [
        "Mr. Ruiz’s next insulin is due at 1700.",
        "Squeeze it, put a plaster on, finish your rooms and fill in the form at the end of the shift.",
        "Occupational health is on the second floor."
      ],
      "flaw": 1,
      "why": "After a needlestick the wound is washed with soap and water, the exposure is reported, and medical care is sought immediately to judge the risk. Waiting until the end of the shift delays that evaluation."
    },
    "cards": [
      {
        "id": "sc-needlestick",
        "topic": "Safety and Infection Prevention and Control",
        "front": "A needlestick or sharps injury: what do you do?",
        "back": "Wash the puncture or cut with soap and water, and flush splashes to the nose, mouth or skin with water. Report it to your supervisor and seek medical care immediately so the risk can be judged and follow-up offered. Complete the exposure report per policy."
      },
      {
        "id": "sc-sharps",
        "topic": "Safety and Infection Prevention and Control",
        "front": "Sharps safety basics?",
        "back": "Contaminated needles are not bent, recapped or removed. Sharps containers are easy to reach and as close as feasible to where sharps are used, and are not overfilled. Safer needle and needleless devices reduce injuries."
      }
    ],
    "items": [
      {
        "id": "s6-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "sc-needlestick"
        ],
        "stem": "Highlight the facts that matter for this exposure.",
        "tokens": [
          "A used pen needle punctured your gloved finger.",
          "The puncture bled slightly.",
          "Mr. Ruiz: hepatitis C antibody positive last year.",
          "He left the needle on the bed after injecting.",
          "No sharps container in the room.",
          "Lunch trays arrive at 1200.",
          "You completed the hepatitis B vaccine series."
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
          "decoder": "What occupational health will ask, and what caused it.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "The injury, the source, your protection, the cause."
        },
        "why": "The type of injury, the source client’s known history and your vaccination status shape the medical evaluation. The needle left on the bed and the missing container explain how it happened. Lunch trays don’t matter here."
      },
      {
        "id": "s6-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "dyad",
        "cards": [
          "sc-needlestick"
        ],
        "stem": "Complete the sentence.",
        "before": "This is",
        "middle": ", so it needs",
        "after": ".",
        "left": [
          "an exposure to a client’s blood through the skin",
          "a minor scratch with no infection risk",
          "a breach of contact precautions only"
        ],
        "right": [
          "washing, reporting and medical evaluation right away",
          "a plaster and nothing more",
          "a change of gloves"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Name the exposure, then what it requires.",
          "tactic": "Scored as a pair: both parts right or no point.",
          "frame": "A used needle through the skin is a blood exposure."
        },
        "why": "A used needle through the skin exposes you to the client’s blood. Washing, reporting and an immediate medical evaluation are the steps for any such exposure."
      },
      {
        "id": "s6-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "single",
        "cards": [
          "sc-needlestick"
        ],
        "stem": "What do you do first?",
        "options": [
          "Wash the puncture with soap and water",
          "Squeeze it, cover it and finish your rooms",
          "Fill in the exposure report at the end of the shift",
          "Draw Mr. Ruiz’s blood for testing yourself"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "One first action.",
          "tactic": "Single answer, scored 0/1.",
          "frame": "First aid first, then report and get seen."
        },
        "why": "First aid is washing with soap and water. Finishing your rooms and reporting later delays the evaluation, and any testing of the source client is arranged through occupational health, not by you."
      },
      {
        "id": "s6-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "sata",
        "cards": [
          "sc-needlestick",
          "sc-sharps"
        ],
        "stem": "After first aid, which actions fit? Select all that apply.",
        "options": [
          "Report the exposure to the charge nurse now",
          "Go to occupational health now for evaluation",
          "Give occupational health the details of the exposure and the source client",
          "Complete the exposure report today, per policy",
          "Finish the shift and go to occupational health tomorrow",
          "Recap used needles in future so they can’t stick anyone"
        ],
        "key": [
          0,
          1,
          2,
          3
        ],
        "lens": {
          "decoder": "Reporting, evaluation and documentation.",
          "tactic": "Select all that apply uses +/− scoring.",
          "frame": "The evaluation is immediate; recapping is not a fix."
        },
        "why": "Report now, get evaluated now, give the evaluator the facts and complete the report. Waiting a day delays any follow-up, and recapping contaminated needles is prohibited because it causes injuries."
      },
      {
        "id": "s6-q5",
        "cjmm": "Take action",
        "station": "board",
        "type": "ordered",
        "cards": [
          "sc-needlestick"
        ],
        "stem": "Using this case’s exposure policy, put the steps in order.",
        "options": [
          "Go to occupational health for evaluation",
          "Wash the puncture with soap and water",
          "Complete the exposure report",
          "Report to the charge nurse"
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
          "frame": "Wash, report, get seen, document."
        },
        "why": "The policy for this case: wash, report to the charge nurse, go to occupational health immediately, then complete the report the same day."
      },
      {
        "id": "s6-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "matrix",
        "cards": [
          "sc-sharps"
        ],
        "stem": "The unit reviews the event. Would each change help prevent a repeat?",
        "rows": [
          "A sharps container in every room, close to where sharps are used",
          "Teach Mr. Ruiz to drop pen needles straight into a container",
          "Safety pen needles with a shield",
          "Staff recap used needles before setting them down"
        ],
        "cols": [
          "Helps prevent a repeat",
          "Not appropriate"
        ],
        "key": [
          0,
          0,
          0,
          1
        ],
        "lens": {
          "decoder": "One judgment per change.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Engineering and work-practice controls, not recapping."
        },
        "why": "Containers close to the point of use, client teaching and safer devices all reduce sharps injuries. Recapping contaminated needles is prohibited because it causes injuries."
      }
    ],
    "sources": [
      {
        "ref": "ADA / EASD 2024 Hyperglycemic Crises Consensus & OpenRN Health Alterations (CC-BY 4.0)",
        "license": "Open clinical guideline / CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Safety and Infection Prevention and Control",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      13
    ]
  }
];
  if (typeof module !== 'undefined' && module.exports) module.exports = ARR;
  else root.CASES = (root.CASES || []).concat(ARR);
})(this);
