/* NCLEX Shift v0.54-R1 — Sanitized Learner Case Bank (cases_ranka.js)
 * Clinical Draft — Human RN Verification Pending.
 * Author-only commercial metadata physically excluded at build time.
 */
(function (root) {
  var ARR = [
  {
    "id": "bc-c1",
    "version": "0.2",
    "status": "draft",
    "title": "Lunch tray, room 6",
    "client_need": "Basic Care and Comfort",
    "gate": "Basic Care and Comfort",
    "topic": "Neurological",
    "activity": "BCC: nutrition and oral hydration; assistive devices",
    "patient": {
      "alias": "Mrs. Abara, 71",
      "setting": "Stroke unit, day 3",
      "one_liner": "Left-sided weakness after a right-brain stroke. Today is her first full day on the swallow-study diet."
    },
    "cast": {
      "handoff": "Ola, the morning nurse"
    },
    "timeline": [
      {
        "t": "Day 2",
        "kind": "note",
        "data": "Swallow study: mildly thickened liquids and soft, moist foods. Feeds herself with her right hand. Left facial droop."
      },
      {
        "t": "0800",
        "kind": "note",
        "data": "Breakfast: coughed while drinking coffee. Food pocketed in her left cheek afterward."
      },
      {
        "t": "1200",
        "kind": "note",
        "data": "Lunch tray: soup thickened to the prescribed consistency, minced chicken, mashed potato, water with a straw. Lying at 30 degrees."
      }
    ],
    "handoff": {
      "speaker": "Ola, the morning nurse",
      "script": [
        "Her swallow study came back yesterday.",
        "She feeds herself with her right hand.",
        "She coughed a bit with her coffee this morning, so I gave her a straw to make it easier.",
        "Her daughter visits at lunch."
      ],
      "flaw": 2,
      "why": "Coughing with drinks is a sign of aspiration and is reported, not worked around. Her study prescribed mildly thickened liquids, so thin coffee shouldn’t have been given, and a straw sends liquid in faster and less controlled; straws are used only if the swallow study allows them."
    },
    "cards": [
      {
        "id": "bc-dys",
        "topic": "Basic Care and Comfort",
        "front": "Feeding after a stroke with dysphagia?",
        "back": "Complete the prescribed swallowing screen or assessment before oral intake. Follow the individualized swallowing plan for positioning, food texture, liquid consistency and supervision. The gag reflex alone does not establish safe swallowing. Stop feeding and reassess if aspiration is suspected."
      },
      {
        "id": "bc-asp",
        "topic": "Basic Care and Comfort",
        "front": "Signs that food or fluid is going into the airway?",
        "back": "Coughing or choking while eating or drinking, a wet or gurgly voice, food left in the mouth, drooling, shortness of breath, a rising temperature or new crackles afterward."
      }
    ],
    "items": [
      {
        "id": "bc1-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "bc-asp"
        ],
        "stem": "Before lunch. Highlight the findings that raise her risk with this meal.",
        "tokens": [
          "Lying at 30 degrees.",
          "Thin water with a straw on the tray.",
          "Food pocketed in her left cheek after breakfast.",
          "Coughed while drinking coffee.",
          "Feeds herself with her right hand.",
          "Minced chicken and mashed potato."
        ],
        "key": [
          0,
          1,
          2,
          3
        ],
        "lens": {
          "decoder": "Risks for this meal.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Hold what she was given and how she sits against the swallow study."
        },
        "why": "Semi-reclined position, thin liquid through a straw, pocketing on the weak side and coughing with drinks all raise aspiration risk. Feeding herself with her strong hand and soft foods fit her plan."
      },
      {
        "id": "bc1-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "cloze",
        "cards": [
          "bc-dys"
        ],
        "stem": "Complete your read.",
        "parts": [
          "Coughing with coffee suggests",
          0,
          ", and food in her left cheek shows",
          1,
          "on her weak side."
        ],
        "blanks": [
          [
            "aspiration of thin liquid",
            "irritation from hot coffee",
            "a dry mouth from her medications"
          ],
          [
            "reduced sensation and muscle control",
            "a dental problem",
            "a lack of appetite"
          ]
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Two cues, two meanings.",
          "tactic": "Drop-down sentences score 0/1 per blank.",
          "frame": "Link each cue to what the stroke did to her mouth and throat."
        },
        "why": "Thin liquids move too fast for a weak swallow, so coughing points to aspiration. Pocketing happens because the affected cheek can’t feel or clear food."
      },
      {
        "id": "bc1-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "dyad",
        "cards": [
          "bc-asp"
        ],
        "stem": "You objected. Now finish the objection.",
        "before": "The straw raises her risk of",
        "middle": "because",
        "after": ".",
        "left": [
          "aspiration pneumonia",
          "dehydration",
          "choking on her minced chicken"
        ],
        "right": [
          "thin liquid through a straw reaches the throat faster than her swallow can protect the airway",
          "she drinks less with a straw",
          "a straw makes her swallow more air"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "A risk and how it happens.",
          "tactic": "Cause-and-effect scores as a pair.",
          "frame": "Name the harm, then the mechanism behind it."
        },
        "why": "A straw sends a fast, uncontrolled stream of thin liquid past a weak swallow into the airway. Dehydration is a real concern with dysphagia, but the straw doesn’t cause it."
      },
      {
        "id": "bc1-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "bc-dys"
        ],
        "stem": "Your hand of care cards. Play or trap?",
        "rows": [
          "Sit her fully upright, head slightly forward",
          "Swap the water for liquid thickened as the study prescribed",
          "Place food on her right side, toward the back of the mouth",
          "Check her left cheek between bites",
          "Give the soup quickly while it is warm",
          "Lay her flat for a rest straight after eating"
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
          "frame": "Does the card slow food down and keep the airway protected?"
        },
        "why": "Upright positioning, the prescribed consistency, the unaffected side and pocket checks protect her airway. Rushing increases aspiration risk, and she stays upright for a while after meals."
      },
      {
        "id": "bc1-q5",
        "cjmm": "Take action",
        "station": "delegate",
        "type": "matrix",
        "cards": [
          "bc-dys",
          "bc-asp"
        ],
        "stem": "The assistive personnel will help with dinner. Which instructions do you give, and which stay with you?",
        "rows": [
          "Sit her upright in the chair for the meal",
          "Offer only the thickened liquids on her tray",
          "Tell me right away if she coughs or her voice sounds wet",
          "Decide whether she can move to thin liquids"
        ],
        "cols": [
          "Give to assistive personnel",
          "Keep for the RN"
        ],
        "key": [
          0,
          0,
          0,
          1
        ],
        "lens": {
          "decoder": "Task or judgment?",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Is each instruction a routine step with clear limits?"
        },
        "why": "Positioning, offering the prescribed items and reporting signs are clear tasks with stated limits. Changing diet consistency needs assessment and a provider or speech therapist decision."
      },
      {
        "id": "bc1-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "bc-asp"
        ],
        "stem": "After dinner. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Ate 75%, no coughing with thickened liquids"
          },
          {
            "label": "Clear voice after each swallow"
          },
          {
            "label": "Temperature 38.1 °C and new crackles at the right base at 2000"
          },
          {
            "label": "Mouth checked and clear after the meal"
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
          "frame": "Judge each finding against her airway and lungs."
        },
        "why": "She is eating safely now. A new fever with crackles can mean aspiration pneumonia from the coughing at breakfast, so it is reported."
      }
    ],
    "sources": [
      {
        "ref": "ASHA Adult Dysphagia Clinical Practice Portal & OpenRN Nursing Fundamentals (CC-BY 4.0)",
        "license": "Open clinical guideline / CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Basic Care and Comfort",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      11,
      59
    ]
  },
  {
    "id": "bc-c2",
    "version": "0.2",
    "status": "draft",
    "title": "Bed 4, 0600",
    "client_need": "Basic Care and Comfort",
    "gate": "Basic Care and Comfort",
    "topic": "Integumentary",
    "activity": "BCC: mobility and immobility; personal hygiene; nutrition",
    "patient": {
      "alias": "Mr. Lindqvist-Ross, 84",
      "setting": "Adult med-surg unit, 0600, start of your shift",
      "one_liner": "Pneumonia, very weak. Incontinent of urine. Barely moves in bed."
    },
    "cast": {
      "handoff": "Ana, the night nurse"
    },
    "timeline": [
      {
        "t": "Admission",
        "kind": "note",
        "data": "Pneumonia on IV antibiotics. Eats about a quarter of his meals. Albumin 2.8 g/dL. Incontinent of urine."
      },
      {
        "t": "0600",
        "kind": "note",
        "data": "On his back since 0100. Sacrum red; redness doesn’t fade when pressed. Heels resting on the mattress. Pad damp. Alert and answers questions."
      }
    ],
    "handoff": {
      "speaker": "Ana, the night nurse",
      "script": [
        "He’s eating very little; dietitian is coming today.",
        "He was so comfortable on his back that I didn’t want to wake him to turn him.",
        "His IV antibiotic is due again at 0800.",
        "His oxygen is at 2 L."
      ],
      "flaw": 1,
      "why": "An immobile client is turned at least every 2 hours. Five hours on his back has already damaged the skin over his sacrum."
    },
    "cards": [
      {
        "id": "bc-pi-risk",
        "topic": "Basic Care and Comfort",
        "front": "Pressure injury: risks and early signs?",
        "back": "Risks: immobility, shear and friction, malnutrition (low albumin), incontinence and moisture, reduced sensation, older age, medical devices. Stage 1: intact skin with redness that doesn’t blanch. Stage 2: partial-thickness loss with exposed dermis or a serum-filled blister."
      },
      {
        "id": "bc-pi-care",
        "topic": "Basic Care and Comfort",
        "front": "Preventing pressure injury?",
        "back": "Turn and reposition at least every 2 hours; float heels; pressure-relief surfaces; keep skin dry and sheets smooth, change soiled pads at once, barrier cream; never massage reddened areas; support nutrition with protein and calories; assess skin often; use a risk tool such as the Braden scale."
      }
    ],
    "items": [
      {
        "id": "bc2-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "bc-pi-risk"
        ],
        "stem": "It is 0600. Highlight the findings that raise his risk of skin breakdown.",
        "tokens": [
          "On his back since 0100.",
          "Sacral redness that doesn’t fade when pressed.",
          "Heels resting on the mattress.",
          "Damp incontinence pad.",
          "Albumin 2.8 g/dL.",
          "Alert and answers questions.",
          "Pneumonia on antibiotics."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4
        ],
        "lens": {
          "decoder": "Pressure, moisture, nutrition.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Sort what you see into the risk factors for breakdown."
        },
        "why": "Five hours of pressure, non-blanching sacral redness, heels on the mattress, moisture and low albumin all raise his risk. Being alert doesn’t lower his pressure risk, and his antibiotics don’t affect his skin directly."
      },
      {
        "id": "bc2-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "single",
        "cards": [
          "bc-pi-risk"
        ],
        "stem": "The skin over his sacrum is intact, red and doesn’t blanch. What is it?",
        "options": [
          "A stage 1 pressure injury",
          "A stage 2 pressure injury",
          "Normal reactive redness that will fade",
          "Moisture-associated dermatitis only"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "Name the stage from the skin itself.",
          "tactic": "Single answer, 0/1.",
          "frame": "Is the skin intact, and does the color change when pressed?"
        },
        "why": "Intact skin with non-blanching redness is stage 1. Stage 2 means partial-thickness loss, and reactive redness blanches and fades quickly."
      },
      {
        "id": "bc2-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "sata",
        "cards": [
          "bc-pi-care"
        ],
        "stem": "You objected. What did the missed turns put at risk? Select all that apply.",
        "options": [
          "The sacral injury deepening to stage 2 or beyond",
          "New injury at his heels",
          "Pneumonia worsening from lying still",
          "A urinary tract infection from the damp pad",
          "Dehydration from lying flat"
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "Which harms follow from staying still?",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Think about every body system that immobility affects."
        },
        "why": "Unrelieved pressure deepens the sacral injury and damages his heels, and lying still pools secretions in lungs already infected. A damp pad threatens skin more than the urinary tract, and lying flat doesn’t cause dehydration; his poor intake does."
      },
      {
        "id": "bc2-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "sata",
        "cards": [
          "bc-pi-care"
        ],
        "stem": "Which belong in his plan? Select all that apply.",
        "options": [
          "Turn him at least every 2 hours with a turning schedule",
          "Float his heels on a pillow under the calves",
          "Massage the red area to bring back circulation",
          "Change the pad as soon as it is wet and apply barrier cream",
          "Ask the dietitian about protein supplements",
          "Raise the head of the bed to 60 degrees all night",
          "Use a lift sheet to move him up the bed"
        ],
        "key": [
          0,
          1,
          3,
          4,
          6
        ],
        "lens": {
          "decoder": "Which parts relieve pressure without new damage?",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Check each option for pressure, moisture, shear and nutrition."
        },
        "why": "Turning, floating heels, managing moisture, protein and a lift sheet all protect skin. Massage damages capillaries in reddened skin, and a steep head-of-bed angle drives shear at the sacrum."
      },
      {
        "id": "bc2-q5",
        "cjmm": "Take action",
        "station": "math",
        "type": "calc",
        "cards": [
          "bc-pi-risk"
        ],
        "stem": "Score his Braden scale. Sensory perception 3, moisture 2, activity 1, mobility 2, nutrition 1, friction and shear 2. What is the total?",
        "unit": "points",
        "key": [
          11
        ],
        "tol": 0,
        "round": "Whole number.",
        "lens": {
          "decoder": "Six subscales, add them.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "A lower total means a higher risk."
        },
        "why": "3 + 2 + 1 + 2 + 1 + 2 = 11, which is high risk on the Braden scale; scores of 18 or less signal risk."
      },
      {
        "id": "bc2-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "bc-pi-care"
        ],
        "stem": "Two days later. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Turning chart signed every 2 hours"
          },
          {
            "label": "Sacral redness now blanches"
          },
          {
            "label": "Heels floated, skin intact"
          },
          {
            "label": "A blister has formed on the sacrum"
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
          "frame": "Compare each finding with the stage 1 picture two days ago."
        },
        "why": "Regular turning, blanching redness and intact heels show the plan working. A blister means the injury has reached stage 2 and needs a new assessment and plan."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Fundamentals (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Basic Care and Comfort",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      16
    ]
  },
  {
    "id": "bc-c3",
    "version": "0.2",
    "status": "draft",
    "title": "Room 9, night feed",
    "client_need": "Basic Care and Comfort",
    "gate": "Basic Care and Comfort",
    "topic": "Fundamentals",
    "activity": "BCC: nutrition and oral hydration; elimination",
    "patient": {
      "alias": "Mr. Takeda, 66",
      "setting": "Adult med-surg unit, night shift",
      "one_liner": "Nasogastric tube feeding at 60 mL/h after a head and neck cancer operation."
    },
    "cast": {
      "handoff": "Ola, the evening nurse"
    },
    "timeline": [
      {
        "t": "Day 4",
        "kind": "note",
        "data": "Continuous feeding by pump at 60 mL/h. Tube marked at 60 cm at the nostril on placement X-ray."
      },
      {
        "t": "2100",
        "kind": "note",
        "data": "Bowel sounds present. Small loose stool at 2000."
      },
      {
        "t": "0200",
        "kind": "note",
        "data": "Head of bed at 10 degrees. Tube now reads 54 cm at the nostril (6 cm pulled out). Coughing. Bag filled with about 700 mL at 2200; about 460 mL still in it."
      }
    ],
    "handoff": {
      "speaker": "Ola, the evening nurse",
      "script": [
        "He’s on continuous feeds at 60 mL/h.",
        "I filled the bag to the top at 2200 so it would last the night.",
        "His bowel sounds were present at 2100.",
        "He had a small loose stool at 2000."
      ],
      "flaw": 1,
      "why": "No more formula is hung than will run in about 4 hours, because formula at room temperature grows bacteria. A bag meant to last the night breaks that rule."
    },
    "cards": [
      {
        "id": "bc-tf",
        "topic": "Basic Care and Comfort",
        "front": "Before and during a tube feeding?",
        "back": "Check placement before anything goes in: X-ray at first placement, then the external mark and gastric pH of 3.5 or less, per agency policy. Head of bed at least 30 degrees (high-Fowler’s for bolus feeds). Check residual per policy . Check bowel sounds. Hang no more than about 4 hours of formula; change the bag and tubing every 24 hours. Flush with 30–50 mL water after feeds and medications."
      },
      {
        "id": "bc-tf-comp",
        "topic": "Basic Care and Comfort",
        "front": "Tube feeding complications?",
        "back": "Aspiration (tube out of place, residuals large, head of bed flat): stop the feeding, suction, assess lungs, report. Diarrhea: feeding too fast or cold, lactose intolerance; consider fiber. Vomiting: slow the feeding, raise the bed. Clogged tube: liquid medications, flush well."
      }
    ],
    "items": [
      {
        "id": "bc3-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "bc-tf"
        ],
        "stem": "It is 0200. Highlight the findings that need action.",
        "tokens": [
          "Head of bed at 10 degrees.",
          "Tube mark at 54 cm (was 60 cm).",
          "Coughing.",
          "About 700 mL of formula hung at 2200.",
          "Bowel sounds present at 2100.",
          "Small loose stool at 2000."
        ],
        "key": [
          0,
          1,
          2,
          3
        ],
        "lens": {
          "decoder": "What needs action now?",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Check each finding against the feeding safety rules."
        },
        "why": "A flat bed, a tube pulled out 6 cm, coughing during a feed and formula that has reached the 4-hour limit with about 460 mL still to run all need action. Bowel sounds are reassuring, and one small loose stool alone needs watching, not action yet."
      },
      {
        "id": "bc3-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "drag",
        "cards": [
          "bc-tf-comp"
        ],
        "stem": "Build your read. Not every word is used.",
        "parts": [
          "The changed mark means the tube may have",
          0,
          ", and with the bed flat and new coughing he may be",
          1,
          "formula."
        ],
        "bank": [
          "moved",
          "clogged",
          "aspirating",
          "absorbing",
          "kinked",
          "refusing"
        ],
        "key": [
          0,
          2
        ],
        "lens": {
          "decoder": "Where is the tube, and where is the formula going?",
          "tactic": "Drag-and-drop scores 0/1 per space.",
          "frame": "Read the mark and the cough together."
        },
        "why": "An external mark that has changed means the tube may no longer be where the X-ray showed. With his head flat and new coughing, formula may be entering his airway."
      },
      {
        "id": "bc3-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "cloze",
        "cards": [
          "bc-tf"
        ],
        "stem": "You objected. Complete the reason.",
        "parts": [
          "Formula hung for longer than about",
          0,
          "can",
          1,
          ", so only that much is hung at a time."
        ],
        "blanks": [
          [
            "4 hours",
            "12 hours",
            "24 hours"
          ],
          [
            "grow bacteria",
            "separate and clog the tube",
            "lose its calories"
          ]
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Time limit, then the reason.",
          "tactic": "Drop-down sentences score 0/1 per blank.",
          "frame": "What is the rule for open formula, and why does it exist?"
        },
        "why": "Formula is a rich growth medium, so open formula is hung for no more than about 4 hours. Clogging and calorie loss aren’t the reason for the limit."
      },
      {
        "id": "bc3-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "bc-tf",
          "bc-tf-comp"
        ],
        "stem": "Your hand of care cards. Play or trap?",
        "rows": [
          "Stop the feeding now",
          "Raise the head of the bed to at least 30 degrees",
          "Assess his breathing and lung sounds",
          "Push the tube back to the 60 cm mark",
          "Restart the same bag once he stops coughing",
          "Report the tube movement and ask how placement is to be confirmed"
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
          "frame": "Would the card confirm safety, or assume it?"
        },
        "why": "Stopping, raising the bed, assessing his lungs and getting placement confirmed are safe. Pushing a tube back in blindly can place it in the airway, and the old bag has hung too long to use."
      },
      {
        "id": "bc3-q5",
        "cjmm": "Take action",
        "station": "math",
        "type": "calc",
        "cards": [
          "bc-tf"
        ],
        "stem": "Placement is confirmed and feeds restart at 60 mL/h. How many mL do you pour into the new bag for one 4-hour hang?",
        "unit": "mL",
        "key": [
          240
        ],
        "tol": 0,
        "round": "Whole number.",
        "lens": {
          "decoder": "Rate times hang time.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Multiply the hourly rate by the hours allowed."
        },
        "why": "60 mL/h × 4 h = 240 mL. Label the bag with the time it was hung."
      },
      {
        "id": "bc3-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "bc-tf",
          "bc-tf-comp"
        ],
        "stem": "0600 recheck. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Head of bed at 35 degrees"
          },
          {
            "label": "Tube at the 60 cm mark after X-ray confirmation"
          },
          {
            "label": "No cough; lungs clear"
          },
          {
            "label": "Temperature 38.2 °C and SpO₂ 91%, down from 97%"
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
          "frame": "Compare each finding with the 0200 picture."
        },
        "why": "Position, placement and breathing are now safe. A new fever and falling saturation can mean aspiration pneumonia and are reported."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Fundamentals (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Basic Care and Comfort",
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
    "id": "bc-c4",
    "version": "0.2",
    "status": "draft",
    "title": "Going home on crutches",
    "client_need": "Basic Care and Comfort",
    "gate": "Basic Care and Comfort",
    "topic": "Musculoskeletal & Skin",
    "activity": "BCC: assistive devices; mobility; nonpharmacological comfort",
    "patient": {
      "alias": "Dani Okoye, 19",
      "setting": "Orthopedic short-stay unit",
      "one_liner": "Closed fracture of the right tibia. New plaster cast. Going home on crutches tomorrow, non-weight-bearing."
    },
    "cast": {
      "handoff": "Kit, the day nurse"
    },
    "timeline": [
      {
        "t": "1400",
        "kind": "note",
        "data": "Long-leg plaster cast applied. Leg elevated on two pillows. Pain 4/10 after oxycodone."
      },
      {
        "t": "2200",
        "kind": "note",
        "data": "Oxycodone given at 1900. Pain 9/10, worse when the nurse gently moves the toes. Toes swollen and pale. Says the foot “feels like pins and needles.” Pedal pulse not reachable under the cast; toe capillary refill 4 seconds. Left foot warm and pink."
      }
    ],
    "handoff": {
      "speaker": "Kit, the day nurse",
      "script": [
        "Physio measured the crutches this afternoon.",
        "The cast is still damp in places; I’ve been handling it with my palms.",
        "Pain was 4/10 at 1400 after oxycodone.",
        "If the pain climbs tonight, just give the next oxycodone and raise the leg higher."
      ],
      "flaw": 3,
      "why": "Rising pain that medication doesn’t relieve, especially with passive movement, can be compartment syndrome. It is checked against the distal circulation and reported at once, not just medicated."
    },
    "cards": [
      {
        "id": "bc-cs",
        "topic": "Basic Care and Comfort",
        "front": "Acute compartment syndrome: signs and action?",
        "back": "Increasing pain not relieved by medication, pain with passive stretch, pale or dusky swollen distal tissue, paresthesia; pulselessness is late. Notify the provider immediately; loosen dressings or bivalve the cast as prescribed; fasciotomy may be needed. Damage may be permanent after 4–6 hours."
      },
      {
        "id": "bc-crutch",
        "topic": "Basic Care and Comfort",
        "front": "Crutch walking basics?",
        "back": "2–3 finger widths between axilla and crutch pad; elbows bent 20–30 degrees; weight on the hands, never the axillae; crutches 6–10 inches diagonally ahead. Stairs: up with the good leg first, down with the crutches and the affected leg first. Stop if hands or arms go numb or tingle."
      }
    ],
    "items": [
      {
        "id": "bc4-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "bc-cs"
        ],
        "stem": "It is 2200. Highlight the findings that need action.",
        "tokens": [
          "Pain 9/10 despite oxycodone.",
          "Pain worse when the toes are moved.",
          "Toes swollen and pale.",
          "“Pins and needles” in the foot.",
          "Toe capillary refill 4 seconds.",
          "Left foot warm and pink.",
          "Cast still damp in places."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4
        ],
        "lens": {
          "decoder": "Circulation and nerve signs below the cast.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Compare each finding with what you expect hours after casting."
        },
        "why": "Escalating pain despite opioids, pain with passive movement, pallor, swelling, paresthesia and slow refill point to compromised circulation. The other foot is normal, and a plaster cast can stay damp for a day or more."
      },
      {
        "id": "bc4-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "single",
        "cards": [
          "bc-cs"
        ],
        "stem": "What do these findings suggest?",
        "options": [
          "Acute compartment syndrome",
          "Expected pain after a tibial fracture",
          "Deep vein thrombosis in the calf",
          "An infection under the cast"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "One explanation for all the cues.",
          "tactic": "Single answer, 0/1.",
          "frame": "Which problem causes pain on passive movement with nerve and circulation changes?"
        },
        "why": "Pain out of proportion, pain on passive movement and neurovascular changes fit compartment syndrome. Expected pain responds to opioids, a DVT doesn’t cause paresthesia and pallor of the toes, and infection takes days to develop."
      },
      {
        "id": "bc4-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "dyad",
        "cards": [
          "bc-cs"
        ],
        "stem": "You objected. Now finish the objection.",
        "before": "Only medicating and elevating risks",
        "middle": "because",
        "after": ".",
        "left": [
          "permanent muscle and nerve damage",
          "opioid dependence",
          "a stiff knee"
        ],
        "right": [
          "the pressure keeps cutting off blood flow, and damage can be permanent within hours",
          "he has had oxycodone twice today",
          "he will be non-weight-bearing for weeks"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "A risk and how it happens.",
          "tactic": "Cause-and-effect scores as a pair.",
          "frame": "What happens to muscle with no blood flow over hours?"
        },
        "why": "Compartment pressure keeps blocking blood flow; without relief, muscle and nerve damage can be permanent within 4 to 6 hours. Two doses of oxycodone don’t make dependence the issue tonight."
      },
      {
        "id": "bc4-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "group",
        "cards": [
          "bc-cs"
        ],
        "stem": "Build your next minutes. In each group, select every move that belongs.",
        "groups": [
          {
            "label": "Now",
            "options": [
              "Notify the provider immediately",
              "Recheck color, warmth, sensation and movement of the toes",
              "Raise the leg higher on more pillows",
              "Give another dose of oxycodone and recheck in an hour"
            ]
          },
          {
            "label": "When the provider arrives",
            "options": [
              "Be ready to help bivalve or loosen the cast",
              "Prepare him for possible surgery",
              "Apply a heating pad over the cast"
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
          "decoder": "Two groups, each with traps.",
          "tactic": "Grouped select-all is +/− scoring.",
          "frame": "Which moves relieve pressure, and which only hide pain?"
        },
        "why": "Escalate now and keep assessing, then prepare to relieve the pressure. Raising the leg above heart level can reduce arterial flow further, and medicating then waiting an hour delays the escalation that saves the limb; analgesia as prescribed never replaces notifying the provider. Heat on a plaster cast can burn the skin."
      },
      {
        "id": "bc4-q5",
        "cjmm": "Take action",
        "station": "board",
        "type": "ordered",
        "cards": [
          "bc-crutch"
        ],
        "stem": "Two days later, after a fasciotomy, his leg is in a splint and he is still non-weight-bearing. You teach stairs going up. Put the steps in order.",
        "options": [
          "Bring the crutches and the injured leg up to the same step",
          "Stand close to the bottom step, weight on the hands",
          "Step up with the uninjured leg",
          "Check balance before the next step"
        ],
        "key": [
          1,
          2,
          0,
          3
        ],
        "lens": {
          "decoder": "Four steps, one sequence.",
          "tactic": "Put-in-order is all or nothing.",
          "frame": "Picture where his weight is at each step."
        },
        "why": "Set up close to the step with weight on the hands, lead with the uninjured leg, bring the crutches and injured leg up together, then steady himself before the next step."
      },
      {
        "id": "bc4-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "bc-crutch",
          "bc-cs"
        ],
        "stem": "Discharge practice. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Elbows slightly bent, weight on the hand grips"
          },
          {
            "label": "Rests his armpits on the crutch pads when tired"
          },
          {
            "label": "“I’ll call if my toes go numb or the pain gets worse.”"
          },
          {
            "label": "Crutches placed a short step diagonally ahead"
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
          0
        ],
        "lens": {
          "decoder": "One status per finding.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Check each habit against crutch safety rules."
        },
        "why": "Hand grips, elbow angle, crutch placement and his warning signs are correct. Leaning on the axillary pads can damage the brachial plexus; he rests by sitting instead."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Fundamentals (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Basic Care and Comfort",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      61
    ]
  },
  {
    "id": "bc-c5",
    "version": "0.2",
    "status": "draft",
    "title": "Evening, day of surgery",
    "client_need": "Basic Care and Comfort",
    "gate": "Basic Care and Comfort",
    "topic": "Renal & Urinary",
    "activity": "BCC: elimination; nonpharmacological comfort interventions",
    "patient": {
      "alias": "Mr. Ansah, 58",
      "setting": "Surgical unit, evening",
      "one_liner": "Inguinal hernia repair under spinal anesthesia this morning. On oxycodone for pain. Hasn’t voided."
    },
    "cast": {
      "handoff": "Ola, the day nurse"
    },
    "timeline": [
      {
        "t": "0900",
        "kind": "note",
        "data": "Hernia repair under spinal anesthesia. IV fluids 1,500 mL since."
      },
      {
        "t": "1700",
        "kind": "note",
        "data": "Hasn’t voided. Restless, sweating, lower abdominal pain. Firm mound above the pubic bone. BP 152/88 (was 128/76). Incision dry. SpO₂ 97%."
      }
    ],
    "handoff": {
      "speaker": "Ola, the day nurse",
      "script": [
        "He had spinal anesthesia this morning.",
        "He’s had 1,500 mL of IV fluid.",
        "He hasn’t voided yet, so I put in a catheter order request; it’s the quickest way.",
        "His oxycodone is due at 1800."
      ],
      "flaw": 2,
      "why": "Catheterization is the last step, after the bladder is assessed and noninvasive measures have been tried, because every catheter carries an infection risk."
    },
    "cards": [
      {
        "id": "bc-ur",
        "topic": "Basic Care and Comfort",
        "front": "Postoperative urinary retention: signs?",
        "back": "Usually 6–8 hours after surgery, from anesthesia or opioids. Inability to void, restlessness, sweating, lower abdominal pain, a distended bladder that sounds drum-like, raised BP. Assess with palpation and a bladder scanner."
      },
      {
        "id": "bc-ur-act",
        "topic": "Basic Care and Comfort",
        "front": "Helping a client void after surgery?",
        "back": "Privacy; stand or position as normally as possible; walk if allowed; fluids unless restricted; run water or pour warm water over the perineum. Contact the surgeon and catheterize as prescribed only after noninvasive measures. A bladder scan after voiding checks how much is left."
      }
    ],
    "items": [
      {
        "id": "bc5-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "bc-ur"
        ],
        "stem": "It is 1700. Highlight the findings that suggest urinary retention.",
        "tokens": [
          "No void in 8 hours after surgery.",
          "Restless and sweating.",
          "Lower abdominal pain.",
          "Firm mound above the pubic bone.",
          "BP 152/88 (was 128/76).",
          "Incision dry.",
          "Oxygen saturation 97%."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4
        ],
        "lens": {
          "decoder": "Signs of a full bladder.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Which findings fit urine that can’t get out?"
        },
        "why": "No void in 8 hours, restlessness, sweating, lower abdominal pain, a palpable bladder and a rising BP fit retention. A dry incision and normal saturation don’t relate."
      },
      {
        "id": "bc5-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "cloze",
        "cards": [
          "bc-ur"
        ],
        "stem": "Complete your read.",
        "parts": [
          "His retention is most likely from",
          0,
          ", and the next step is to",
          1,
          "."
        ],
        "blanks": [
          [
            "spinal anesthesia and opioids",
            "an infection from surgery",
            "dehydration"
          ],
          [
            "measure the bladder volume with a scanner",
            "insert a catheter",
            "restrict his fluids"
          ]
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Cause, then the next assessment.",
          "tactic": "Drop-down sentences score 0/1 per blank.",
          "frame": "Assess before you treat."
        },
        "why": "Spinal anesthesia and opioids reduce bladder tone and sensation. With 1,500 mL in, dehydration isn’t the cause. A scan confirms how full the bladder is before deciding on a catheter."
      },
      {
        "id": "bc5-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "single",
        "cards": [
          "bc-ur-act"
        ],
        "stem": "You objected to going straight to a catheter. What is the main risk it adds?",
        "options": [
          "A catheter-associated urinary tract infection",
          "Bleeding from the hernia repair",
          "Slower return of leg movement after the spinal anesthetic",
          "Bladder spasms that delay discharge"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "One main risk.",
          "tactic": "Single answer, 0/1.",
          "frame": "Weigh how likely and how serious each risk is."
        },
        "why": "Every catheterization can carry bacteria into the bladder, so it is used only when needed. It doesn’t affect the repair site or recovery from the spinal anesthetic, and spasms aren’t the main concern."
      },
      {
        "id": "bc5-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "sata",
        "cards": [
          "bc-ur-act"
        ],
        "stem": "The scan shows 650 mL. Which do you try first? Select all that apply.",
        "options": [
          "Help him stand at the bedside to void",
          "Give privacy and run the tap",
          "Pour warm water over the perineum",
          "Walk him to the bathroom if he is steady",
          "Give his oxycodone early to relax him",
          "Tell him to drink 1 liter quickly"
        ],
        "key": [
          0,
          1,
          2,
          3
        ],
        "lens": {
          "decoder": "Which measures help the bladder empty?",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Does each option make it easier or harder for the bladder to empty?"
        },
        "why": "Normal position, privacy, running water, warm water and walking all help voiding. More opioid can worsen retention, and forcing fluid into a full bladder adds discomfort. If he still can’t void after a short trial, contact the surgeon; many protocols use a straight catheter once the scan shows more than about 600 mL."
      },
      {
        "id": "bc5-q5",
        "cjmm": "Take action",
        "station": "math",
        "type": "calc",
        "cards": [
          "bc-ur"
        ],
        "stem": "He voids 450 mL standing. A scan straight after shows 200 mL left. What was his bladder volume before voiding?",
        "unit": "mL",
        "key": [
          650
        ],
        "tol": 0,
        "round": "Whole number.",
        "lens": {
          "decoder": "Voided plus left behind.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Add what came out to what stayed in."
        },
        "why": "450 mL + 200 mL = 650 mL, matching the scan. A post-void residual of 200 mL is still high, so report it and recheck per protocol."
      },
      {
        "id": "bc5-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "bc-ur",
          "bc-ur-act"
        ],
        "stem": "2100 recheck. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Voided 300 mL at 2030"
          },
          {
            "label": "Post-void residual 60 mL"
          },
          {
            "label": "BP 130/78, no longer restless"
          },
          {
            "label": "Asks for a urinal at the bedside overnight"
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
          0
        ],
        "lens": {
          "decoder": "One status per finding.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Compare each finding with his 1700 picture."
        },
        "why": "He is emptying his bladder with a small residual, his vital signs have settled, and a urinal within reach supports regular voiding overnight."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Fundamentals (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Basic Care and Comfort",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      17
    ]
  },
  {
    "id": "mx-c1",
    "version": "0.2",
    "status": "draft",
    "title": "Room 12, 0400",
    "client_need": "Physiological Adaptation",
    "gate": "Mixed multi-system gate",
    "topic": "Pediatrics",
    "activity": "Mixed: PA (respiratory emergency) with pharmacology and pediatric care",
    "patient": {
      "alias": "Kofi, 7",
      "setting": "Pediatric unit, night shift",
      "one_liner": "Admitted with an asthma attack. Getting albuterol every 2 hours and IV corticosteroids."
    },
    "cast": {
      "handoff": "Ola, who covered your break"
    },
    "timeline": [
      {
        "t": "0200",
        "kind": "vitals",
        "data": "RR 34. HR 132. SpO₂ 92% on 2 L. Loud wheezes both sides. Talking in short sentences."
      },
      {
        "t": "0400",
        "kind": "vitals",
        "data": "RR 44. HR 150. SpO₂ 88% on 2 L. Breath sounds barely heard; no wheezes. Sitting forward, hands on knees. Answers in single words. Lips dusky."
      }
    ],
    "handoff": {
      "speaker": "Ola, who covered your break",
      "script": [
        "His 0200 albuterol is done; next is due at 0400.",
        "His IV steroid was given at midnight.",
        "His wheezing has gone, so he’s turning the corner; I let him sleep.",
        "His mother is at the bedside."
      ],
      "flaw": 2,
      "why": "Wheezing that disappears while breathing gets harder means too little air is moving to make a sound. A quiet chest in a struggling child is an emergency, not improvement."
    },
    "cards": [
      {
        "id": "mx-asthma",
        "topic": "Physiological Adaptation",
        "front": "A worsening asthma attack in a child: what do you see?",
        "back": "Rising respiratory and heart rates, retractions, prolonged expiration, speaking in shorter phrases, tripod or hunched sitting, restlessness and sweating, dusky lips. With severe obstruction, wheezes and breath sounds fade (silent chest) and cough becomes ineffective: an emergency. Status asthmaticus doesn’t respond to repeated beta-agonists."
      },
      {
        "id": "mx-asthma-act",
        "topic": "Physiological Adaptation",
        "front": "Severe asthma in a child: actions?",
        "back": "Stay, call for help, sit upright, humidified oxygen, quick-relief bronchodilator and corticosteroids as prescribed, IV access, prepare for blood gases and possibly intubation. Watch for exhaustion and a falling rate that isn’t improvement."
      }
    ],
    "items": [
      {
        "id": "mx1-q1",
        "cjmm": "Recognize cues",
        "station": "overnight",
        "type": "highlightTable",
        "cards": [
          "mx-asthma"
        ],
        "stem": "Highlight the 0400 findings that need action.",
        "head": [
          "Check",
          "0200",
          "0400"
        ],
        "rows": [
          {
            "label": "Respiratory rate",
            "cells": [
              "34",
              "44"
            ]
          },
          {
            "label": "SpO₂",
            "cells": [
              "92%",
              "88%"
            ]
          },
          {
            "label": "Breath sounds",
            "cells": [
              "Loud wheezes",
              "Barely heard, no wheezes"
            ]
          },
          {
            "label": "Speech",
            "cells": [
              "Short sentences",
              "Single words"
            ]
          },
          {
            "label": "Temperature",
            "cells": [
              "37.2 °C",
              "37.3 °C"
            ]
          }
        ],
        "key": [
          1,
          3,
          5,
          7
        ],
        "lens": {
          "decoder": "Only what needs action.",
          "tactic": "Highlight in a table uses +/− scoring.",
          "frame": "Read each row from left to right before judging."
        },
        "why": "A faster respiratory rate, lower saturation, fading breath sounds and fewer words per breath all show worsening obstruction. His temperature is unchanged."
      },
      {
        "id": "mx1-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "single",
        "cards": [
          "mx-asthma"
        ],
        "stem": "What does the loss of wheezing mean here?",
        "options": [
          "So little air is moving that it can’t make a sound",
          "The bronchodilator has opened his airways",
          "Secretions are clearing from his airways",
          "He is breathing more slowly while asleep"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "Read the quiet chest with the other findings.",
          "tactic": "Single answer, 0/1.",
          "frame": "Do the rate, saturation and speech match improvement?"
        },
        "why": "With a rising rate, falling saturation and one-word answers, the quiet chest means severe obstruction. Real improvement brings easier breathing, better saturation and longer sentences."
      },
      {
        "id": "mx1-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "dyad",
        "cards": [
          "mx-asthma"
        ],
        "stem": "You objected. Now finish the objection.",
        "before": "Letting him sleep risks",
        "middle": "because",
        "after": ".",
        "left": [
          "respiratory failure",
          "a febrile seizure",
          "a fall from the bed"
        ],
        "right": [
          "a silent chest with rising effort means air movement is failing",
          "his temperature is rising",
          "he was woken at 0200 for treatment"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "A risk and the evidence for it.",
          "tactic": "Cause-and-effect scores as a pair.",
          "frame": "Which danger is closest, and what evidence shows it?"
        },
        "why": "Failing air movement with exhaustion leads to respiratory failure. His temperature is flat at 37.3 °C, and nothing points to a fall."
      },
      {
        "id": "mx1-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "sata",
        "cards": [
          "mx-asthma-act"
        ],
        "stem": "Which belong in his care now? Select all that apply.",
        "options": [
          "Call the rapid response team and stay with him",
          "Sit him upright, leaning forward if he prefers",
          "Increase the oxygen as prescribed",
          "Give the prescribed quick-relief bronchodilator now",
          "Lay him flat so he can rest",
          "Give a cough suppressant so he can sleep",
          "Prepare for blood gases and possible intubation",
          "Give the prescribed sedative to ease his anxiety"
        ],
        "key": [
          0,
          1,
          2,
          3,
          6
        ],
        "lens": {
          "decoder": "Which parts support a failing airway?",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Would the option help air move, or hide the problem?"
        },
        "why": "Help, upright positioning, oxygen, the rescue bronchodilator and airway preparation support him. Lying flat worsens his breathing, suppressing his cough hinders clearing secretions, and a sedative can suppress his breathing when he is tiring."
      },
      {
        "id": "mx1-q5",
        "cjmm": "Take action",
        "station": "delegate",
        "type": "matrix",
        "cards": [
          "mx-asthma-act"
        ],
        "stem": "Help arrives. Who does what?",
        "rows": [
          "Assess his work of breathing and lung sounds",
          "Stay with his mother and keep her informed",
          "Bring the emergency airway cart to the room",
          "Give the IV medication the provider orders"
        ],
        "cols": [
          "RN",
          "Assistive personnel"
        ],
        "key": [
          0,
          0,
          1,
          0
        ],
        "lens": {
          "decoder": "Task or judgment?",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Which rows need nursing assessment or a license?"
        },
        "why": "Assessment, family communication during a crisis and IV medications stay with the RN. Fetching equipment is a task for assistive personnel."
      },
      {
        "id": "mx1-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "mx-asthma"
        ],
        "stem": "0500 recheck. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Wheezes heard again on both sides"
          },
          {
            "label": "Respiratory rate 30, speaking in sentences"
          },
          {
            "label": "SpO₂ 95% on oxygen"
          },
          {
            "label": "Potassium 3.0 mEq/L after repeated albuterol"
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
          "frame": "Compare each finding with the 0400 picture."
        },
        "why": "Wheezes returning with easier breathing and better saturation mean air is moving again. Repeated albuterol shifts potassium into cells; a level of 3.0 is reported."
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
      36
    ]
  },
  {
    "id": "mx-c2",
    "version": "0.2",
    "status": "draft",
    "title": "Three days of the flu",
    "client_need": "Pharmacological and Parenteral Therapies",
    "gate": "Mixed multi-system gate",
    "topic": "Pharmacology",
    "activity": "Mixed: Pharmacological (toxicity) with Psychosocial and fluid balance",
    "patient": {
      "alias": "Ms. Ferraz, 42",
      "setting": "Emergency department",
      "one_liner": "Bipolar disorder, stable on lithium for years. Three days of vomiting and diarrhea. Started ibuprofen for aches."
    },
    "cast": {
      "handoff": "Sam, the triage nurse"
    },
    "timeline": [
      {
        "t": "Home",
        "kind": "note",
        "data": "Lithium carbonate twice daily. Vomiting and diarrhea for 3 days. Took ibuprofen 400 mg three times a day for 2 days. Still taking lithium."
      },
      {
        "t": "1500",
        "kind": "note",
        "data": "Coarse tremor of both hands. Unsteady walking. Slurred speech. Says her ears are ringing. Dry mouth. BP 104/64, HR 102."
      },
      {
        "t": "1530",
        "kind": "lab",
        "data": "Lithium level 2.3 mEq/L.",
        "from_item": 2
      }
    ],
    "handoff": {
      "speaker": "Sam, the triage nurse",
      "script": [
        "She has bipolar disorder and takes lithium.",
        "She’s had vomiting and diarrhea for 3 days.",
        "She’s shaky and slurring, so I gave her the morning lithium dose she missed at home; she’s due anyway.",
        "Her husband is parking the car."
      ],
      "flaw": 2,
      "why": "Tremor, unsteadiness and slurred speech in a client on lithium who has been vomiting suggest toxicity. Lithium is withheld and the provider notified; another dose adds to the problem."
    },
    "cards": [
      {
        "id": "mx-li",
        "topic": "Pharmacological and Parenteral Therapies",
        "front": "Lithium: what raises the level, and when is it toxic?",
        "back": "Therapeutic 0.6–1.2 mEq/L; narrow margin. Levels rise with low sodium intake, sweating, vomiting, diarrhea, dehydration, diuretics, NSAIDs and fluoxetine. Toxicity from 1.5: tremor, lethargy, mild ataxia; 1.5–2.0: vomiting, diarrhea, slurred speech, tinnitus, blurred vision; above 2.0: nystagmus, hyperreflexia, hallucinations, oliguria, seizures, coma."
      },
      {
        "id": "mx-li-act",
        "topic": "Pharmacological and Parenteral Therapies",
        "front": "Lithium toxicity: actions and teaching?",
        "back": "Withhold lithium and notify the provider; monitor vital signs, consciousness and cardiac status; draw lithium, electrolytes, BUN, creatinine; watch mood and suicide risk. Teach: 6–8 glasses of water a day, normal salt intake, avoid OTC drugs such as NSAIDs, call the provider for vomiting, diarrhea or fever; levels drawn 12 hours after the last dose."
      }
    ],
    "items": [
      {
        "id": "mx2-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "mx-li"
        ],
        "stem": "Highlight the findings that point to a lithium problem or explain one.",
        "tokens": [
          "Coarse tremor of both hands.",
          "Unsteady walking.",
          "Slurred speech.",
          "Ringing in her ears.",
          "Three days of vomiting and diarrhea.",
          "Taking ibuprofen.",
          "Stable on lithium for years.",
          "Takes lithium twice daily."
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
          "decoder": "Signs plus causes.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Mark what shows the problem and what pushed the level up."
        },
        "why": "Tremor, ataxia, slurred speech and tinnitus are toxicity signs; fluid loss and an NSAID both raise lithium levels. Years of stability don’t protect her when her fluids change."
      },
      {
        "id": "mx2-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "cloze",
        "cards": [
          "mx-li"
        ],
        "stem": "Her level is back: 2.3 mEq/L. Complete your read.",
        "parts": [
          "A level of 2.3 with her symptoms needs",
          0,
          ", because fluid loss and ibuprofen",
          1,
          "."
        ],
        "blanks": [
          [
            "lithium held and the provider told now",
            "a smaller dose tonight",
            "a repeat level in the morning"
          ],
          [
            "reduce how much lithium her kidneys excrete",
            "speed up how fast she absorbs lithium",
            "block lithium from reaching the brain"
          ]
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Grade, then mechanism.",
          "tactic": "Drop-down sentences score 0/1 per blank.",
          "frame": "Grade by the level, then ask what changed in how she clears it."
        },
        "why": "Above 2.0 mEq/L is severe toxicity, so lithium is held and the provider notified at once. Dehydration and NSAIDs make the kidneys hold on to lithium, so the level climbs. A level drawn soon after a dose reads higher than a 12-hour level, so record when the triage dose was given."
      },
      {
        "id": "mx2-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "single",
        "cards": [
          "mx-li-act"
        ],
        "stem": "You objected to the dose. What is the main danger it adds?",
        "options": [
          "Raising an already toxic level toward seizures and coma",
          "A relapse of mania from an irregular dose",
          "Vomiting the tablet back up",
          "An interaction with her ibuprofen"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "One main danger.",
          "tactic": "Single answer, 0/1.",
          "frame": "Think about what one more dose does right now."
        },
        "why": "Another dose pushes a toxic level higher, toward seizures, coma and death. Mania relapse matters later, and vomiting the tablet isn’t the danger."
      },
      {
        "id": "mx2-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "mx-li-act"
        ],
        "stem": "Your hand of care cards. Play or trap?",
        "rows": [
          "Hold all further lithium and notify the provider",
          "IV fluids as prescribed",
          "Cardiac monitoring",
          "Check electrolytes, BUN and creatinine",
          "Give ibuprofen for her muscle aches",
          "Restrict salt while she is in hospital"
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
          "frame": "Does the card help her kidneys clear lithium?"
        },
        "why": "Holding lithium, fluids, monitoring and kidney checks are the plan. NSAIDs and low sodium both make the kidneys retain lithium."
      },
      {
        "id": "mx2-q5",
        "cjmm": "Take action",
        "station": "board",
        "type": "single",
        "cards": [
          "mx-li-act"
        ],
        "stem": "She says, “If I stop lithium, I’ll get sick again. I can’t go through that.” Your best response?",
        "options": [
          "“You’re worried about your mood. The provider will plan how and when to restart it safely. What helps you most when you feel unwell?”",
          "“Don’t worry, the provider will find you a different medicine that works.”",
          "“You should have called your doctor as soon as the vomiting started.”",
          "“This happens to everyone on lithium at some point, so try not to worry.”"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "Therapeutic, not reassuring.",
          "tactic": "Single answer, 0/1.",
          "frame": "Respond to the fear, then give accurate information."
        },
        "why": "It acknowledges her fear, explains honestly that restarting is planned, and invites her to talk. False reassurance, blame and generalizing all shut her down."
      },
      {
        "id": "mx2-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "mx-li",
          "mx-li-act"
        ],
        "stem": "Before discharge, two days later. Is each statement on track?",
        "head": [
          "She says",
          "Status"
        ],
        "rows": [
          {
            "label": "“I’ll drink 6 to 8 glasses of water a day.”"
          },
          {
            "label": "“If I get vomiting or diarrhea again, I’ll call my provider.”"
          },
          {
            "label": "“I’ll take ibuprofen only for bad aches.”"
          },
          {
            "label": "“My blood test is in the morning, 12 hours after my evening dose.”"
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
          "decoder": "One status per statement.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Does each statement match what keeps her level safe?"
        },
        "why": "Fluids, calling for vomiting or diarrhea and correctly timed levels show learning. NSAIDs raise lithium levels and are avoided; she checks with her provider or pharmacist for a safer pain reliever."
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
      69
    ]
  },
  {
    "id": "mx-c3",
    "version": "0.2",
    "status": "draft",
    "title": "After the football match",
    "client_need": "Physiological Adaptation",
    "gate": "Mixed multi-system gate",
    "topic": "Pediatrics",
    "activity": "Mixed: PA (vaso-occlusive crisis) with comfort, pharmacology and teaching",
    "patient": {
      "alias": "Tayo, 14",
      "setting": "Pediatric unit, evening",
      "one_liner": "Sickle cell disease. Played football all afternoon in the heat. Now severe pain in his legs and back."
    },
    "cast": {
      "handoff": "Ola, the day nurse"
    },
    "timeline": [
      {
        "t": "Afternoon",
        "kind": "note",
        "data": "Football for 3 hours in hot weather; drank little. Pain began in his thighs and lower back."
      },
      {
        "t": "1800",
        "kind": "note",
        "data": "Pain 9/10 in both thighs and lower back. T 38.2 °C. HR 118. SpO₂ 94% on room air. Urine dark and scant. Lying with knees drawn up. IV fluids running at the prescribed rate. Mother staying overnight."
      }
    ],
    "handoff": {
      "speaker": "Ola, the day nurse",
      "script": [
        "IV fluids are running at the prescribed rate.",
        "His hydromorphone is prescribed every 3 hours around the clock.",
        "He keeps asking whether his next dose is due, so I’m spacing the doses further apart so he doesn’t get hooked.",
        "His mother is staying overnight."
      ],
      "flaw": 2,
      "why": "Vaso-occlusive pain is severe and is treated with regular analgesia, often around the clock. Withholding it out of fear of addiction leaves pain uncontrolled; a request for prescribed relief isn’t drug-seeking."
    },
    "cards": [
      {
        "id": "mx-scd",
        "topic": "Physiological Adaptation",
        "front": "Sickle cell crisis: triggers and signs?",
        "back": "Triggers: fever, dehydration, emotional or physical stress, anything that lowers oxygen or raises demand. Vaso-occlusive crisis: fever, painful swelling of hands, feet or joints, abdominal pain. Splenic sequestration: profound anemia, hypovolemia, shock. Aplastic crisis: profound anemia and pallor."
      },
      {
        "id": "mx-scd-act",
        "topic": "Physiological Adaptation",
        "front": "Sickle cell crisis care?",
        "back": "Hydration (oral and IV) — pain won’t be controlled without it; oxygen and transfusions as prescribed; analgesics around the clock (avoid meperidine: seizure risk); comfortable position with extremities extended, head of bed no more than 30 degrees, no knee gatch; high-calorie, high-protein diet with folic acid; antibiotics as prescribed; watch for anemia and shock; teach prevention. Fever: report promptly (cultures, antibiotics). Incentive spirometry to prevent acute chest syndrome."
      }
    ],
    "items": [
      {
        "id": "mx3-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "mx-scd"
        ],
        "stem": "It is 1800. Highlight the findings that need action.",
        "tokens": [
          "Pain 9/10 in both thighs and lower back.",
          "Temperature 38.2 °C.",
          "Heart rate 118.",
          "Dark, scant urine.",
          "Lying with knees drawn up.",
          "IV fluids running at the prescribed rate.",
          "Mother staying overnight."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4
        ],
        "lens": {
          "decoder": "What needs action now?",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Mark signs of the crisis and anything that could make sickling worse."
        },
        "why": "Severe pain, fever, tachycardia, dark scant urine and a flexed position that slows venous return all need action. Fluids running as prescribed and family support are already in place."
      },
      {
        "id": "mx3-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "drag",
        "cards": [
          "mx-scd"
        ],
        "stem": "Build your read. Not every word is used.",
        "parts": [
          "Heat and",
          0,
          "during football set off a",
          1,
          "crisis, and his",
          2,
          "shows he is still dry."
        ],
        "bank": [
          "dehydration",
          "vaso-occlusive",
          "dark, concentrated urine",
          "splenic sequestration",
          "aplastic",
          "pale, dilute urine"
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "Trigger, crisis type, current state.",
          "tactic": "Drag-and-drop scores 0/1 per space.",
          "frame": "Which crisis causes pain in bones and joints?"
        },
        "why": "Exertion in heat with little to drink caused dehydration, which triggers sickling and vaso-occlusive pain. Concentrated urine shows he is still dry."
      },
      {
        "id": "mx3-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "sata",
        "cards": [
          "mx-scd-act"
        ],
        "stem": "You objected. What does spacing out his pain doses risk? Select all that apply.",
        "options": [
          "Uncontrolled pain that adds stress and worsens sickling",
          "Shallow breathing from pain, lowering his oxygen",
          "Distrust that makes him less likely to report pain",
          "Opioid addiction after one admission",
          "Faster recovery from the crisis"
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "Which risks come from undertreated pain?",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Trace the knock-on effects of each option over the next day."
        },
        "why": "Uncontrolled pain adds stress and splinted, shallow breathing, both of which feed sickling, and it erodes his trust. Short-term opioids for crisis pain rarely cause addiction, and undertreating pain doesn’t speed recovery."
      },
      {
        "id": "mx3-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "mx-scd-act"
        ],
        "stem": "Your hand of care cards. Play or trap?",
        "rows": [
          "Give hydromorphone on a regular schedule as prescribed",
          "Encourage oral fluids alongside the IV",
          "Oxygen as prescribed",
          "Help him lie with his legs extended, head of bed 30 degrees or less",
          "Raise the knee gatch to ease his back",
          "Apply an ice pack to his thighs",
          "Report the fever and ask about blood cultures and antibiotics",
          "Incentive spirometry every 2 hours while awake"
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
          1,
          0,
          0
        ],
        "lens": {
          "decoder": "One decision per card.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Does the card improve blood flow, or slow it?"
        },
        "why": "Regular analgesia, hydration, oxygen and extended legs help. A raised knee gatch slows venous return, and cold causes vasoconstriction that can increase sickling. Fever in sickle cell disease is reported promptly because infection can be overwhelming, and deep breathing helps prevent acute chest syndrome."
      },
      {
        "id": "mx3-q5",
        "cjmm": "Take action",
        "station": "board",
        "type": "single",
        "cards": [
          "mx-scd-act"
        ],
        "stem": "The covering provider suggests meperidine because hydromorphone “isn’t working.” Your best action?",
        "options": [
          "Question the order: meperidine is avoided in sickle cell disease because its metabolite can cause seizures",
          "Give the meperidine, since the covering provider has prescribed it",
          "Give meperidine together with the hydromorphone for stronger relief",
          "Hold all opioids tonight until the day team can review him"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "Safe questioning of an order.",
          "tactic": "Single answer, 0/1.",
          "frame": "Think about this drug in this client before acting."
        },
        "why": "Meperidine is avoided in sickle cell disease because normeperidine can cause seizures; the nurse questions the order and asks for a safer option. Giving it, doubling up or refusing all pain relief are unsafe."
      },
      {
        "id": "mx3-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "mx-scd",
          "mx-scd-act"
        ],
        "stem": "Next morning. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Pain 4/10 on regular dosing"
          },
          {
            "label": "Urine pale yellow"
          },
          {
            "label": "New chest pain and cough, SpO₂ 89% on room air, new infiltrate on chest X-ray"
          },
          {
            "label": "“I’ll take water bottles to football and stop for breaks.”"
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
          "frame": "Judge each finding against what recovery from this crisis looks like."
        },
        "why": "Pain control, hydration and his prevention plan are on track. New chest pain, low saturation and a new infiltrate suggest acute chest syndrome, an emergency that is reported at once."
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
      31
    ]
  },
  {
    "id": "mx-c4",
    "version": "0.2",
    "status": "draft",
    "title": "Not herself today",
    "client_need": "Physiological Adaptation",
    "gate": "Mixed multi-system gate",
    "topic": "Fundamentals",
    "activity": "Mixed: PA (sepsis) with aging, infection control and Management of Care",
    "patient": {
      "alias": "Mrs. Halloran, 86",
      "setting": "Emergency department",
      "one_liner": "Brought from her care home because she is “not herself.” Urinary catheter for 3 weeks."
    },
    "cast": {
      "handoff": "Ana, the triage nurse"
    },
    "timeline": [
      {
        "t": "Care home",
        "kind": "note",
        "data": "Usually chatty and walks with a frame. Today drowsy and muddled. Indwelling catheter 3 weeks. Weight 60 kg."
      },
      {
        "t": "1100",
        "kind": "vitals",
        "data": "T 35.8 °C. HR 112. RR 24. BP 92/54 (usually 138/80). SpO₂ 94%. Urine cloudy, 15 mL in the last hour."
      }
    ],
    "handoff": {
      "speaker": "Ana, the triage nurse",
      "script": [
        "She came from her care home this morning.",
        "Her temperature is only 35.8, so it isn’t an infection; I think she’s just tired.",
        "Her catheter has been in for 3 weeks.",
        "Her daughter is on the way."
      ],
      "flaw": 1,
      "why": "Older adults with sepsis often have a low temperature or none at all. A low temperature with confusion, tachycardia, fast breathing and low BP meets sepsis criteria."
    },
    "cards": [
      {
        "id": "mx-sepsis",
        "topic": "Physiological Adaptation",
        "front": "Sepsis signs?",
        "back": "Suspect sepsis when infection is accompanied by new organ dysfunction, such as altered mentation, hypotension, oliguria or impaired oxygenation. Abnormal temperature, heart rate and respiratory rate are warning cues, not diagnostic proof. Older adults may have no fever. Escalate promptly."
      },
      {
        "id": "mx-sepsis-act",
        "topic": "Physiological Adaptation",
        "front": "Sepsis: first actions?",
        "back": "Activate the sepsis response, assess perfusion, obtain lactate and cultures without materially delaying antimicrobials. Give prompt antibiotics according to infection likelihood and shock status. For sepsis-induced hypoperfusion or shock, administer prescribed crystalloids with frequent reassessment. Persistent hypotension may require vasopressors."
      }
    ],
    "items": [
      {
        "id": "mx4-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "mx-sepsis"
        ],
        "stem": "Highlight the findings that meet sepsis criteria or point to its source.",
        "tokens": [
          "Drowsy and muddled (usually chatty).",
          "Temperature 35.8 °C.",
          "Heart rate 112.",
          "Respiratory rate 24.",
          "BP 92/54 (usually 138/80).",
          "Cloudy urine, 15 mL in the last hour.",
          "Walks with a frame.",
          "Weight 60 kg."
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
          "decoder": "Criteria and source.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Compare each finding with her usual self and with the criteria."
        },
        "why": "New confusion, a low temperature, tachycardia, fast breathing, a large BP drop and low, cloudy urine output meet sepsis criteria and point to her catheter. Using a frame is her baseline, and her weight isn’t a criterion."
      },
      {
        "id": "mx4-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "cloze",
        "cards": [
          "mx-sepsis"
        ],
        "stem": "Complete your read.",
        "parts": [
          "Her signs fit",
          0,
          "from a likely",
          1,
          "source, and her lack of fever",
          2,
          "in an older adult."
        ],
        "blanks": [
          [
            "sepsis",
            "dehydration alone",
            "a stroke"
          ],
          [
            "urinary",
            "respiratory",
            "skin"
          ],
          [
            "does not rule it out",
            "makes infection unlikely",
            "points to dehydration instead"
          ]
        ],
        "key": [
          0,
          0,
          0
        ],
        "lens": {
          "decoder": "Problem, source, then the age effect.",
          "tactic": "Drop-down sentences score 0/1 per blank.",
          "frame": "What does aging do to the fever response?"
        },
        "why": "Several sepsis criteria with cloudy urine and a long-term catheter point to urosepsis. Older adults often can’t mount a fever, so its absence doesn’t rule sepsis out."
      },
      {
        "id": "mx4-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "dyad",
        "cards": [
          "mx-sepsis"
        ],
        "stem": "You objected. Now finish the objection.",
        "before": "Calling it tiredness risks",
        "middle": "because",
        "after": ".",
        "left": [
          "progression to septic shock",
          "a fall at the care home",
          "a missed meal"
        ],
        "right": [
          "she already has low BP, low urine output and new confusion",
          "she walks with a frame",
          "she has been drowsy all morning"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "A risk and the evidence for it.",
          "tactic": "Cause-and-effect scores as a pair.",
          "frame": "Which danger is closest, and what evidence shows it?"
        },
        "why": "With hypotension, low output and confusion, delay lets sepsis progress to shock and organ failure. Falls and meals matter, but they aren’t the danger the label creates."
      },
      {
        "id": "mx4-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "group",
        "cards": [
          "mx-sepsis-act"
        ],
        "stem": "Build the first hour. In each group, select every move that belongs.",
        "groups": [
          {
            "label": "Right away",
            "options": [
              "Draw blood cultures",
              "Start IV crystalloid as prescribed",
              "Wait for the lactate result before starting fluids"
            ]
          },
          {
            "label": "Within the hour",
            "options": [
              "Give the first IV antibiotic dose",
              "Ask about replacing her catheter",
              "Send the urine culture from the old catheter bag"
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
          "frame": "What is time-critical in the first hour?"
        },
        "why": "Cultures come first, then fluids and antibiotics within the hour, and the infected catheter is addressed. Waiting for a lactate result delays time-critical fluids, and urine for culture is taken from the newly placed catheter, not the old one or its bag."
      },
      {
        "id": "mx4-q5",
        "cjmm": "Take action",
        "station": "math",
        "type": "calc",
        "cards": [
          "mx-sepsis-act"
        ],
        "stem": "The provider orders 30 mL/kg of crystalloid. She weighs 60 kg. How many mL in total?",
        "unit": "mL",
        "key": [
          1800
        ],
        "tol": 0,
        "round": "Whole number.",
        "lens": {
          "decoder": "Dose per kg times weight.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Multiply, then sanity-check against her size."
        },
        "why": "30 mL × 60 kg = 1,800 mL. In an 86-year-old, listen to her lungs and watch for fluid overload as it runs."
      },
      {
        "id": "mx4-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "mx-sepsis",
          "mx-sepsis-act"
        ],
        "stem": "Two hours later. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Urine 40 mL in the last hour"
          },
          {
            "label": "Talking with her daughter, knows where she is"
          },
          {
            "label": "BP 88/50 (MAP 63) after the full fluid bolus"
          },
          {
            "label": "New crackles at both lung bases"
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
          "frame": "Compare each finding with her 1100 picture and the fluid she has had."
        },
        "why": "Improved urine output and mental status suggest improving perfusion. Persistent MAP below 65 is concerning for ongoing shock and requires urgent reassessment and escalation. New crackles suggest possible fluid overload. Confirm lactate and hemodynamic findings rather than diagnosing septic shock from MAP alone."
      }
    ],
    "sources": [
      {
        "ref": "Surviving Sepsis Campaign 2026 International Guidelines for Management of Sepsis and Septic Shock (SCCM/ESICM)",
        "note": "Sepsis-3 organ dysfunction framing, frequent hemodynamic reassessment, and conditional vasopressor initiation"
      },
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
      70
    ]
  },
  {
    "id": "mx-c5",
    "version": "0.2",
    "status": "draft",
    "title": "The bathroom scale",
    "client_need": "Reduction of Risk Potential",
    "gate": "Mixed multi-system gate",
    "topic": "Cardiovascular",
    "activity": "Mixed: Reduction of Risk with heart failure self-care, pharmacology and health promotion",
    "patient": {
      "alias": "Mr. Dlamini, 74",
      "setting": "Home health visit",
      "one_liner": "Heart failure and type 2 diabetes. Discharged a week ago on furosemide. Weighs himself every morning."
    },
    "cast": {
      "handoff": "Kit, the home health nurse on Monday"
    },
    "timeline": [
      {
        "t": "Mon",
        "kind": "note",
        "data": "Weight 78.2 kg. Ankles trace edema. Lungs clear."
      },
      {
        "t": "Wed",
        "kind": "note",
        "data": "Weight 80.6 kg. Ankles swollen to mid-shin. Sleeps on 3 pillows now. Fine crackles at both bases. Started ibuprofen for knee pain. Ate canned soup for lunch both days."
      }
    ],
    "handoff": {
      "speaker": "Kit, the home health nurse on Monday",
      "script": [
        "He weighs himself every morning before breakfast.",
        "His furosemide is 40 mg each morning.",
        "I told him a little weight up and down is normal and to call only if he gains 5 kg.",
        "His daughter does his shopping."
      ],
      "flaw": 2,
      "why": "Heart failure teaching sets a much lower threshold: a gain of about 1 kg in a day or 2 kg in a week is reported, because fluid builds up before symptoms are severe."
    },
    "cards": [
      {
        "id": "mx-hf",
        "topic": "Reduction of Risk Potential",
        "front": "Heart failure: signs of fluid build-up?",
        "back": "Left-sided: dyspnea, crackles, orthopnea, paroxysmal nocturnal dyspnea, cough. Right-sided: dependent edema, jugular venous distention, weight gain, abdominal distention. Daily weight is the earliest sign of fluid retention."
      },
      {
        "id": "mx-hf-teach",
        "topic": "Reduction of Risk Potential",
        "front": "Heart failure self-care teaching?",
        "back": "Weigh daily at the same time and report gains (commonly 1 kg in a day or 2 kg in a week); low-sodium diet; fluid restriction if prescribed; take diuretics as prescribed and eat potassium-rich foods unless told otherwise; avoid NSAIDs, which cause sodium and water retention; report edema, dyspnea or needing more pillows."
      }
    ],
    "items": [
      {
        "id": "mx5-q1",
        "cjmm": "Recognize cues",
        "station": "overnight",
        "type": "highlightTable",
        "cards": [
          "mx-hf"
        ],
        "stem": "Highlight the Wednesday findings that need action.",
        "head": [
          "Check",
          "Monday",
          "Wednesday"
        ],
        "rows": [
          {
            "label": "Weight",
            "cells": [
              "78.2 kg",
              "80.6 kg"
            ]
          },
          {
            "label": "Ankles",
            "cells": [
              "Trace edema",
              "Swollen to mid-shin"
            ]
          },
          {
            "label": "Pillows at night",
            "cells": [
              "1",
              "3"
            ]
          },
          {
            "label": "Lungs",
            "cells": [
              "Clear",
              "Fine crackles at both bases"
            ]
          },
          {
            "label": "Fasting glucose",
            "cells": [
              "128 mg/dL",
              "124 mg/dL"
            ]
          }
        ],
        "key": [
          1,
          3,
          5,
          7
        ],
        "lens": {
          "decoder": "Only what needs action.",
          "tactic": "Highlight in a table uses +/− scoring.",
          "frame": "Read each row left to right before judging."
        },
        "why": "Weight gain, spreading edema, needing more pillows and new crackles all show fluid building up. His glucose is steady."
      },
      {
        "id": "mx5-q2",
        "cjmm": "Analyze cues",
        "station": "math",
        "type": "calc",
        "cards": [
          "mx-hf-teach"
        ],
        "stem": "How much weight has he gained since Monday?",
        "unit": "kg",
        "key": [
          2.4
        ],
        "tol": 0,
        "round": "Use a decimal.",
        "lens": {
          "decoder": "Difference between two weights.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Subtract the earlier weight from the later one."
        },
        "why": "80.6 − 78.2 = 2.4 kg in 2 days: more than 1 kg a day and over 2 kg in a week, about 2.4 L of retained fluid."
      },
      {
        "id": "mx5-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "single",
        "cards": [
          "mx-hf-teach"
        ],
        "stem": "You objected to the 5 kg threshold. Why does it matter here?",
        "options": [
          "By the time 5 kg builds up, fluid is likely to reach his lungs",
          "A 5 kg threshold is fine once his diuretic dose is adjusted",
          "Daily weights matter less than his ankle swelling",
          "A 5 kg gain is the standard heart failure threshold"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "One reason.",
          "tactic": "Single answer, 0/1.",
          "frame": "Compare today’s findings with the 5 kg rule."
        },
        "why": "He already has crackles and orthopnea at 2.4 kg; waiting for 5 kg lets fluid build toward pulmonary edema. Ankle swelling appears later and is harder to measure than weight."
      },
      {
        "id": "mx5-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "sata",
        "cards": [
          "mx-hf",
          "mx-hf-teach"
        ],
        "stem": "Which belong in today’s visit? Select all that apply.",
        "options": [
          "Call his provider today with the weight gain, edema, orthopnea and crackles",
          "Ask the provider about stopping the ibuprofen and a safer pain option",
          "Look at sodium labels with him, starting with the canned soup",
          "Tell him to take an extra furosemide on his own",
          "Teach him to call for a gain of about 1 kg in a day or 2 kg in a week",
          "Advise drinking extra water to flush out the salt"
        ],
        "key": [
          0,
          1,
          2,
          4
        ],
        "lens": {
          "decoder": "Which parts fix the cause and set the right threshold?",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Check each choice for nursing scope and for what caused the change."
        },
        "why": "Reporting, stopping the NSAID, sodium teaching and a correct weight threshold address what caused the gain. Changing a diuretic dose needs a prescription, and extra water adds to the overload."
      },
      {
        "id": "mx5-q5",
        "cjmm": "Take action",
        "station": "board",
        "type": "single",
        "cards": [
          "mx-hf-teach"
        ],
        "stem": "He says, “The soup says ‘healthy’ on the can, so it must be fine.” Your best response?",
        "options": [
          "“Let’s check the label together. ‘Healthy’ can still mean a lot of salt, and the sodium number is what matters for your heart.”",
          "“Soup isn’t safe with heart failure, so you need to stop eating it altogether.”",
          "“Your daughter does your shopping, so she should be reading the labels.”",
          "“If the can says healthy, it should be fine for your heart.”"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "Accurate and respectful.",
          "tactic": "Single answer, 0/1.",
          "frame": "Which reply builds a skill he can use alone?"
        },
        "why": "Reading the label together teaches him to judge sodium himself. Banning a food without a reason, blaming his daughter and false reassurance don’t build the skill."
      },
      {
        "id": "mx5-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "mx-hf",
          "mx-hf-teach"
        ],
        "stem": "Friday visit, after a furosemide increase. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Weight 78.6 kg"
          },
          {
            "label": "Sleeping on 1 pillow again"
          },
          {
            "label": "Lungs clear"
          },
          {
            "label": "Leg cramps and potassium 3.1 mEq/L"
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
          "frame": "Compare each finding with Wednesday, including side effects."
        },
        "why": "Weight, breathing and lungs show the fluid coming off. Leg cramps with a potassium of 3.1 show the diuretic is also depleting potassium, which needs reporting."
      }
    ],
    "sources": [
      {
        "ref": "ADA / EASD 2024 Hyperglycemic Crises Consensus & OpenRN Health Alterations (CC-BY 4.0)",
        "license": "Open clinical guideline / CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Reduction of Risk Potential",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      53,
      54
    ]
  }
];
  if (typeof module !== 'undefined' && module.exports) module.exports = ARR;
  else root.CASES = (root.CASES || []).concat(ARR);
})(this);
