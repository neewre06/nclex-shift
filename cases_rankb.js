/* NCLEX Shift v0.54-R1 — Sanitized Learner Case Bank (cases_rankb.js)
 * Clinical Draft — Human RN Verification Pending.
 * Author-only commercial metadata physically excluded at build time.
 */
(function (root) {
  var ARR = [
  {
    "id": "hp-c1",
    "version": "0.2",
    "status": "draft",
    "title": "Week 28",
    "client_need": "Health Promotion and Maintenance",
    "topic": "Maternity",
    "activity": "HPM: antepartum care; health screening; self-care teaching",
    "patient": {
      "alias": "Ms. Adebayo, 29",
      "setting": "Prenatal clinic",
      "one_liner": "Second pregnancy, 28 weeks. Routine visit with this week’s screening results."
    },
    "cast": {
      "handoff": "Joy, the clinic nurse on the early shift"
    },
    "timeline": [
      {
        "t": "First visit",
        "kind": "lab",
        "data": "Blood type O negative. Antibody screen negative. Rubella titer immune."
      },
      {
        "t": "This week",
        "kind": "lab",
        "data": "1-hour glucose challenge (50 g): 158 mg/dL. Repeat antibody screen negative."
      },
      {
        "t": "Today",
        "kind": "note",
        "data": "BP 112/70. Fundal height 28 cm. Fetal heart rate 144. Says she is “too busy to notice” the baby moving much."
      }
    ],
    "handoff": {
      "speaker": "Joy, the clinic nurse on the early shift",
      "script": [
        "Her blood pressure and fundal height are right on track.",
        "Her antibody screen is negative again, so she doesn’t need RhoGAM until after the baby comes.",
        "Her glucose challenge came back at 158; the provider has seen it.",
        "She has questions about feeling the baby move."
      ],
      "flaw": 1,
      "why": "An Rh-negative client with a negative antibody screen receives Rho(D) immune globulin at 28 weeks, and again within 72 hours after birth if the baby is Rh positive. The negative screen is the reason she gets it now."
    },
    "cards": [
      {
        "id": "hp-rh",
        "topic": "Health Promotion and Maintenance",
        "front": "Rh-negative in pregnancy: when is Rho(D) immune globulin given?",
        "back": "If the antibody screen is negative: at 28 weeks, again within 72 hours after birth if the newborn is Rh positive, and after events that may expose her to fetal blood ."
      },
      {
        "id": "hp-gct",
        "topic": "Health Promotion and Maintenance",
        "front": "Glucose challenge and kick counts: the numbers?",
        "back": "Glucose challenge at 24–28 weeks: 50 g oral load, level drawn at 1 hour; above 140 mg/dL is elevated and leads to a 3-hour test. Kick counts from 28 weeks: at least 10 movements in 2 hours, lying on her side, or call the provider."
      }
    ],
    "items": [
      {
        "id": "hp1-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "hp-rh",
          "hp-gct"
        ],
        "stem": "Open her chart. Highlight the findings that change today’s plan.",
        "tokens": [
          "Blood type O negative.",
          "Antibody screen negative.",
          "1-hour glucose challenge 158 mg/dL.",
          "Says she rarely notices the baby moving.",
          "BP 112/70.",
          "Fundal height 28 cm at 28 weeks.",
          "Rubella titer immune."
        ],
        "key": [
          0,
          1,
          2,
          3
        ],
        "lens": {
          "decoder": "What needs doing today?",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Mark results that call for an action, not results that confirm all is well."
        },
        "why": "Her Rh-negative status with a negative antibody screen, an elevated glucose challenge and uncertain fetal movement each need action today. Her BP, a fundal height matching her weeks and rubella immunity are reassuring."
      },
      {
        "id": "hp1-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "matrix",
        "cards": [
          "hp-rh",
          "hp-gct"
        ],
        "stem": "What does each result mean for her care?",
        "rows": [
          "Rh negative, antibody screen negative",
          "Glucose challenge 158 mg/dL",
          "Fundal height 28 cm at 28 weeks",
          "Rubella titer immune"
        ],
        "cols": [
          "Needs follow-up",
          "Expected, no change"
        ],
        "key": [
          0,
          0,
          1,
          1
        ],
        "lens": {
          "decoder": "One meaning per result.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Compare each value with its cut-off or its expected range."
        },
        "why": "She is unsensitized and needs protection, and a 1-hour value above 140 needs a 3-hour test. Fundal height in centimeters roughly matches weeks of pregnancy, and an immune titer needs no postpartum vaccine."
      },
      {
        "id": "hp1-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "dyad",
        "cards": [
          "hp-rh"
        ],
        "stem": "You objected. Now finish the objection.",
        "before": "The missed step risks",
        "middle": "because",
        "after": ".",
        "left": [
          "Rh sensitization that could harm this or a later baby",
          "restricted growth in this baby",
          "neonatal hypoglycemia from untreated diabetes"
        ],
        "right": [
          "she is Rh negative and hasn’t yet received Rho(D) immune globulin at 28 weeks",
          "her fundal height is 28 cm",
          "her glucose challenge is 158 mg/dL"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "A risk and the evidence for it.",
          "tactic": "Cause-and-effect scores as a pair.",
          "frame": "Which risk does today’s missed step create?"
        },
        "why": "Without immune globulin, fetal Rh-positive cells that reach her blood can make her form anti-D antibodies, which can cause hemolytic disease, mainly in a later Rh-positive baby. Her fundal height is normal, and diabetes is not yet diagnosed."
      },
      {
        "id": "hp1-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "sata",
        "cards": [
          "hp-rh",
          "hp-gct"
        ],
        "stem": "Which belong in today’s plan? Select all that apply.",
        "options": [
          "Give Rho(D) immune globulin as prescribed",
          "Schedule the 3-hour glucose tolerance test",
          "Teach kick counts",
          "Start a 1,200-calorie diet today",
          "Tell her she has gestational diabetes",
          "Explain why she will be offered immune globulin again after the birth"
        ],
        "key": [
          0,
          1,
          2,
          5
        ],
        "lens": {
          "decoder": "Which parts fit a screening result, not a diagnosis?",
          "tactic": "Select all uses +/− scoring.",
          "frame": "A screen points to the next test; it doesn’t confirm the disease."
        },
        "why": "She gets immune globulin now, the confirming test and fetal movement teaching, and learns about the postpartum dose. A screening value isn’t a diagnosis, so telling her she has diabetes or starting a restrictive diet is premature."
      },
      {
        "id": "hp1-q5",
        "cjmm": "Take action",
        "station": "board",
        "type": "cloze",
        "cards": [
          "hp-gct"
        ],
        "stem": "Complete your teaching about kick counts.",
        "parts": [
          "Starting now, at a quiet time lie on your",
          0,
          "and count movements. Call us if you feel fewer than",
          1,
          "movements in",
          2,
          "."
        ],
        "blanks": [
          [
            "side",
            "back",
            "stomach"
          ],
          [
            "10",
            "4",
            "20"
          ],
          [
            "1 hour",
            "2 hours",
            "12 hours"
          ]
        ],
        "key": [
          0,
          0,
          1
        ],
        "lens": {
          "decoder": "Position, number, time.",
          "tactic": "Drop-down sentences score 0/1 per blank.",
          "frame": "Use the position and counting rule you were taught for 28 weeks onward."
        },
        "why": "From 28 weeks she lies on her side and expects at least 10 movements within 2 hours, calling the provider if she feels fewer."
      },
      {
        "id": "hp1-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "hp-rh",
          "hp-gct"
        ],
        "stem": "Follow-up call a week later. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Immune globulin given and recorded at 28 weeks"
          },
          {
            "label": "3-hour test booked for next Tuesday"
          },
          {
            "label": "“I counted 6 kicks in 2 hours last night and decided to wait.”"
          },
          {
            "label": "“I’ll need another shot after the birth if the baby is Rh positive.”"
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
          "frame": "Did she act on what she was taught?"
        },
        "why": "The dose, the test and her understanding of the postpartum dose are on track. Fewer than 10 movements in 2 hours needed a call, not waiting."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Health Promotion (CC-BY 4.0) & CDC/ACOG Public Guidance",
        "license": "CC-BY 4.0 / Public domain"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Health Promotion and Maintenance",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      22,
      29
    ]
  },
  {
    "id": "hp-c2",
    "version": "0.2",
    "status": "draft",
    "title": "Minute one",
    "client_need": "Health Promotion and Maintenance",
    "topic": "Maternity",
    "activity": "HPM: newborn care; physical assessment techniques",
    "patient": {
      "alias": "Baby Kowal, newborn",
      "setting": "Birthing room",
      "one_liner": "Born at 39 weeks after a quick labor. You are the newborn nurse."
    },
    "cast": {
      "handoff": "Ana, the birthing-room nurse"
    },
    "timeline": [
      {
        "t": "1 minute",
        "kind": "note",
        "data": "Heart rate 110. Slow, irregular breathing with a weak cry. Some flexion of arms and legs. Grimaces with suctioning. Body pink, hands and feet blue."
      },
      {
        "t": "5 minutes",
        "kind": "note",
        "data": "Heart rate 140. Vigorous cry. Active motion. Cries with suctioning. Body pink, hands and feet blue.",
        "from_item": 5
      }
    ],
    "handoff": {
      "speaker": "Ana, the birthing-room nurse",
      "script": [
        "Baby was born at 0412 after a 3-hour labor.",
        "The parents want skin-to-skin as soon as possible.",
        "Baby’s a bit floppy and slow to breathe, so I’ll get the vitamin K and eye ointment in first and let the 5-minute score sort it out.",
        "Eye ointment and vitamin K are prescribed."
      ],
      "flaw": 2,
      "why": "A 1-minute score of 4 to 7 calls for drying, stimulation, oxygen as needed and a rescore now. Vitamin K and eye prophylaxis are due within the hour and can wait until breathing improves."
    },
    "cards": [
      {
        "id": "hp-apgar",
        "topic": "Health Promotion and Maintenance",
        "front": "Apgar: what is scored, and what do the totals mean?",
        "back": "Heart rate, respiratory effort, muscle tone, reflex irritability and color (0–2 each) at 1 and 5 minutes. Per AHA/AAP Neonatal Resuscitation guidance, Apgar scores do NOT delay resuscitation: immediately dry, warm, stimulate and initiate effective positive-pressure ventilation if apneic, gasping or HR < 100 bpm. Acrocyanosis alone is normal early."
      },
      {
        "id": "hp-nb-care",
        "topic": "Health Promotion and Maintenance",
        "front": "Newborn first-hour care?",
        "back": "Assess breathing, heart rate and temperature. Maintain warmth, dry and gently stimulate when indicated. Do not routinely suction; consider suction for suspected airway obstruction. If the newborn is apneic, gasping or has persistent HR below 100/min after initial steps, initiate positive-pressure ventilation within 60 seconds after birth under the neonatal resuscitation protocol. Once stable, support skin-to-skin care and prescribed newborn care."
      }
    ],
    "items": [
      {
        "id": "hp2-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "hp-apgar"
        ],
        "stem": "Read your 1-minute note. Highlight the findings that score less than full points.",
        "tokens": [
          "Heart rate 110.",
          "Slow, irregular breathing with a weak cry.",
          "Some flexion of arms and legs.",
          "Grimaces with suctioning.",
          "Body pink, hands and feet blue.",
          "Born at 39 weeks."
        ],
        "key": [
          1,
          2,
          3,
          4
        ],
        "lens": {
          "decoder": "Item by item against the scale.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Check each sign against what earns 2 points."
        },
        "why": "Breathing, tone, reflex response and color each fall short of full points. A heart rate of 100 or more earns full points, and gestational age isn’t part of the score."
      },
      {
        "id": "hp2-q2",
        "cjmm": "Analyze cues",
        "station": "math",
        "type": "calc",
        "cards": [
          "hp-apgar"
        ],
        "stem": "Add it up. What is the 1-minute Apgar score?",
        "unit": "points",
        "key": [
          6
        ],
        "tol": 0,
        "round": "Whole number.",
        "lens": {
          "decoder": "Five signs, 0 to 2 each.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Score each sign separately, then add."
        },
        "why": "Heart rate 2 + respiratory effort 1 + muscle tone 1 + reflex irritability 1 + color 1 = 6."
      },
      {
        "id": "hp2-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "single",
        "cards": [
          "hp-nb-care"
        ],
        "stem": "You objected. With a score of 6, what comes first?",
        "options": [
          "Support the baby’s breathing: stimulate, give oxygen and rescore",
          "Give the vitamin K injection",
          "Apply the eye ointment",
          "Weigh and measure the baby"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "One first priority.",
          "tactic": "Single answer, 0/1.",
          "frame": "Which problem does a middle-range score point to?"
        },
        "why": "A score of 4 to 7 calls for stimulation and oxygen with rescoring. The medications and measurements are due within the hour but can wait for breathing to improve. In practice, neonatal resuscitation steps follow breathing and heart rate; if breathing stays ineffective or the heart rate falls below 100, ventilation starts."
      },
      {
        "id": "hp2-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "hp-nb-care"
        ],
        "stem": "Your hand of care cards. Play or trap?",
        "rows": [
          "Dry the baby and rub the back",
          "Suction the nose first, then the mouth",
          "Put a cap on and keep the baby skin-to-skin or under the warmer",
          "Wear gloves to handle the baby",
          "Delay skin-to-skin until after the bath",
          "Apply matching ID bands before the baby leaves the room"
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
          1,
          0
        ],
        "lens": {
          "decoder": "One decision per card.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Check each card’s timing and sequence against the first-hour routine."
        },
        "why": "Drying and stimulating, warmth, gloves and identification are correct. The mouth is suctioned before the nose so the baby doesn’t gasp and inhale mouth secretions, and skin-to-skin doesn’t wait for a bath."
      },
      {
        "id": "hp2-q5",
        "cjmm": "Take action",
        "station": "gear",
        "type": "group",
        "cards": [
          "hp-nb-care"
        ],
        "stem": "The 5-minute score is 9. Prepare the medications. In each group, select every correct choice.",
        "groups": [
          {
            "label": "Vitamin K",
            "options": [
              "Phytonadione IM",
              "Into the vastus lateralis (outer thigh)",
              "Into the deltoid",
              "By mouth with the first feed"
            ]
          },
          {
            "label": "Eye prophylaxis",
            "options": [
              "Within 1 hour of birth",
              "Both eyes",
              "Only if the mother tested positive for an infection",
              "Wait until the first bath"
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
          "frame": "Route, site and timing for a newborn."
        },
        "why": "Vitamin K goes IM into the vastus lateralis, the preferred newborn site. Eye prophylaxis goes in both eyes within the first hour, not after the bath. Oral vitamin K protects less reliably and isn’t used in the US; eye prophylaxis is given to every newborn."
      },
      {
        "id": "hp2-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "hp-apgar",
          "hp-nb-care"
        ],
        "stem": "One hour after birth. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "5-minute Apgar 9"
          },
          {
            "label": "Hands and feet still blue, body pink"
          },
          {
            "label": "Axillary temperature 36.1 °C"
          },
          {
            "label": "Nursed for 10 minutes skin-to-skin"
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
          "frame": "Judge each finding against the baby’s age in hours."
        },
        "why": "An Apgar of 9, acrocyanosis in the first hours and an early feed are expected. A temperature of 36.1 °C is low; warm the baby and recheck, since cold stress uses up oxygen and glucose."
      }
    ],
    "sources": [
      {
        "ref": "AHA/AAP 2025 Neonatal Resuscitation Guidelines & OpenRN Nursing Health Promotion (CC-BY 4.0)",
        "license": "Open clinical guideline / CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Health Promotion and Maintenance",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      28
    ]
  },
  {
    "id": "hp-c3",
    "version": "0.2",
    "status": "draft",
    "title": "Twelve-month shots",
    "client_need": "Health Promotion and Maintenance",
    "topic": "Pediatrics",
    "activity": "HPM: health promotion and disease prevention ; developmental stages",
    "patient": {
      "alias": "Leo, 12 months",
      "setting": "Pediatric clinic",
      "one_liner": "Here for his 12-month vaccines. Two months ago he was in hospital and received IV immune globulin."
    },
    "cast": {
      "handoff": "Joy, the clinic nurse"
    },
    "timeline": [
      {
        "t": "2 months ago",
        "kind": "note",
        "data": "Hospitalized 5 days; treated with IV immune globulin."
      },
      {
        "t": "Today",
        "kind": "note",
        "data": "Weight 10 kg. Runny nose for 2 days, eating and playing well. Temperature 37.6 °C. Due today: MMR, varicella, hepatitis A, PCV and Hib."
      }
    ],
    "handoff": {
      "speaker": "Joy, the clinic nurse",
      "script": [
        "Leo is due for MMR, varicella, hepatitis A, PCV and Hib today.",
        "He has a runny nose, so we’ll skip all his vaccines and rebook in a month.",
        "His mother has the vaccine information sheets.",
        "He weighs 10 kg today."
      ],
      "flaw": 1,
      "why": "A mild illness such as a cold, with or without a low fever, is not a reason to withhold vaccines. Vaccines are given with caution only in moderate or severe illness."
    },
    "cards": [
      {
        "id": "hp-vax",
        "topic": "Health Promotion and Maintenance",
        "front": "Vaccine contraindications and precautions?",
        "back": "Contraindicated after anaphylaxis to a previous dose or component. Live vaccines (MMR, varicella) generally not given with severe immunodeficiency or pregnancy. Caution with moderate or severe acute illness; a mild illness is not a reason to defer. MMR and varicella are postponed after immune globulin: at least 3–6 months ; 8–11 months after IV immune globulin, depending on the dose (CDC). No aspirin after varicella vaccine (Reye’s syndrome)."
      },
      {
        "id": "hp-vax-give",
        "topic": "Health Promotion and Maintenance",
        "front": "Giving infant vaccines?",
        "back": "Verify the prescription, history and allergies; give the vaccine information statement and obtain consent; separate syringes and sites; IM in the vastus lateralis; MMR and varicella subcutaneous (some products may also be given IM); record date, manufacturer, lot number, site and route."
      }
    ],
    "items": [
      {
        "id": "hp3-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "hp-vax"
        ],
        "stem": "Open his chart. Highlight the findings that affect which vaccines he gets today.",
        "tokens": [
          "IV immune globulin 2 months ago.",
          "Runny nose for 2 days.",
          "Temperature 37.6 °C.",
          "Eating and playing well.",
          "Weight 10 kg.",
          "Due for MMR and varicella."
        ],
        "key": [
          0,
          5
        ],
        "lens": {
          "decoder": "History that changes the vaccine plan.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Separate findings that change the plan from findings that only need watching."
        },
        "why": "Recent immune globulin affects the live MMR and varicella vaccines due today. A mild cold, a low temperature and a well-looking child don’t change the plan, and weight doesn’t decide vaccines."
      },
      {
        "id": "hp3-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "cloze",
        "cards": [
          "hp-vax"
        ],
        "stem": "Complete your read.",
        "parts": [
          "His cold is a",
          0,
          "illness, and the immune globulin he received",
          1,
          "."
        ],
        "blanks": [
          [
            "mild",
            "moderate",
            "severe"
          ],
          [
            "can block his response to MMR for months",
            "makes all vaccines unsafe",
            "means he no longer needs MMR"
          ]
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Severity, then the effect of the history.",
          "tactic": "Drop-down sentences score 0/1 per blank.",
          "frame": "What does borrowed antibody do to a live vaccine?"
        },
        "why": "Eating, playing and a temperature of 37.6 °C make this a mild illness. Immune globulin can stop live vaccines from working; after IV immune globulin, CDC advises waiting 8 to 11 months depending on the dose."
      },
      {
        "id": "hp3-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "single",
        "cards": [
          "hp-vax"
        ],
        "stem": "You objected. What is the bigger risk of rebooking everything?",
        "options": [
          "He stays unprotected against preventable diseases for longer",
          "A vaccine reaction would be worse with a cold",
          "His cold would get worse after the vaccines",
          "A second visit would cost his mother another day off work"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "One bigger risk.",
          "tactic": "Single answer, 0/1.",
          "frame": "What does a missed visit cost the child?"
        },
        "why": "Deferring for a mild illness leaves him exposed and risks a missed visit. A cold doesn’t make reactions worse, and vaccines don’t worsen colds."
      },
      {
        "id": "hp3-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "hp-vax"
        ],
        "stem": "For each vaccine due today, give it or postpone it?",
        "rows": [
          "Hepatitis A",
          "PCV",
          "Hib",
          "MMR",
          "Varicella"
        ],
        "cols": [
          "Give today",
          "Postpone"
        ],
        "key": [
          0,
          0,
          0,
          1,
          1
        ],
        "lens": {
          "decoder": "One decision per vaccine.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Live vaccines depend on his own immune response."
        },
        "why": "Hepatitis A, PCV and Hib are inactivated and are given today. MMR and varicella are live vaccines that recent IV immune globulin can block, so both wait; the interval depends on the IVIG dose (CDC)."
      },
      {
        "id": "hp3-q5",
        "cjmm": "Take action",
        "station": "math",
        "type": "calc",
        "cards": [
          "hp-vax-give"
        ],
        "stem": "For discomfort afterward, the provider prescribes acetaminophen 150 mg. The suspension is 160 mg per 5 mL. How many mL? Round to the nearest tenth.",
        "unit": "mL",
        "key": [
          4.7
        ],
        "tol": 0,
        "round": "Nearest tenth.",
        "lens": {
          "decoder": "Desired over have, times volume.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Divide the dose by the strength, then multiply by the volume."
        },
        "why": "150 mg ÷ 160 mg × 5 mL = 4.69, rounded to 4.7 mL. Measure with an oral syringe, not a household spoon. Give it for discomfort or fever after the shots, not beforehand to prevent fever."
      },
      {
        "id": "hp3-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "hp-vax",
          "hp-vax-give"
        ],
        "stem": "Before they leave. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Three IM vaccines in separate syringes, vastus lateralis"
          },
          {
            "label": "Lot numbers, sites and routes recorded"
          },
          {
            "label": "Mother plans to give children’s aspirin for fever"
          },
          {
            "label": "MMR and varicella rebooked for after the immune globulin wears off"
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
          "frame": "Is each teaching point safe for a child?"
        },
        "why": "Technique, documentation and the rebooked MMR are on track. Aspirin is avoided in children, especially around varicella, because of Reye’s syndrome; teach acetaminophen as prescribed."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Pharmacology (CC-BY 4.0) & FDA DailyMed Prescribing Information",
        "license": "CC-BY 4.0 / Public domain"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Health Promotion and Maintenance",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      19
    ]
  },
  {
    "id": "hp-c4",
    "version": "0.2",
    "status": "draft",
    "title": "Two near-falls",
    "client_need": "Health Promotion and Maintenance",
    "topic": "Health Promotion & Aging",
    "activity": "HPM: aging process; health promotion; self-care; physical assessment techniques",
    "patient": {
      "alias": "Mr. Petersen, 81",
      "setting": "Primary care clinic",
      "one_liner": "Lives alone. Started a diuretic 3 weeks ago. Has nearly fallen twice getting up at night."
    },
    "cast": {
      "handoff": "Joy, the clinic nurse"
    },
    "timeline": [
      {
        "t": "3 weeks ago",
        "kind": "note",
        "data": "Started furosemide 20 mg daily, taken at 2000 “so it’s done by morning.”"
      },
      {
        "t": "Today",
        "kind": "note",
        "data": "Gets up 3 times a night to void. Dizzy when he stands quickly. Loose rugs in the hallway; bulb out in the bathroom. Walks well with a cane."
      }
    ],
    "handoff": {
      "speaker": "Joy, the clinic nurse",
      "script": [
        "Mr. Petersen has nearly fallen twice at night.",
        "He takes his furosemide in the evening.",
        "His sitting BP was 132/78, so I didn’t bother with standing readings.",
        "His daughter visits on weekends."
      ],
      "flaw": 2,
      "why": "Dizziness on standing in an older adult on a diuretic calls for lying, sitting and standing blood pressures. A sitting reading can’t show orthostatic hypotension."
    },
    "cards": [
      {
        "id": "hp-aging",
        "topic": "Health Promotion and Maintenance",
        "front": "Aging and falls: what raises the risk?",
        "back": "Older adults have a slower compensatory response and are prone to postural hypotension, especially with diuretics and some cardiac drugs. Reduced vision and slower light adjustment, nocturia and clutter add to it. Diuretic teaching: change position slowly; take it early in the day."
      },
      {
        "id": "hp-falls",
        "topic": "Health Promotion and Maintenance",
        "front": "Preventing falls: which measures?",
        "back": "Assess fall risk; adequate lighting; remove clutter and slippery surfaces; personal items and phone within reach; rise slowly, sitting at the edge of the bed first; safe footwear; ask for help or use assistive devices."
      }
    ],
    "items": [
      {
        "id": "hp4-q1",
        "cjmm": "Recognize cues",
        "station": "overnight",
        "type": "highlightTable",
        "cards": [
          "hp-aging"
        ],
        "stem": "You took his blood pressure lying, sitting and standing. Highlight the readings that need action.",
        "head": [
          "Reading",
          "Lying",
          "Sitting",
          "Standing (3 min)"
        ],
        "rows": [
          {
            "label": "Blood pressure",
            "cells": [
              "134/78",
              "132/78",
              "104/66"
            ]
          },
          {
            "label": "Heart rate",
            "cells": [
              "72",
              "76",
              "94"
            ]
          },
          {
            "label": "Dizziness",
            "cells": [
              "None",
              "None",
              "Light-headed"
            ]
          }
        ],
        "key": [
          2,
          5,
          8
        ],
        "lens": {
          "decoder": "Only what needs action.",
          "tactic": "Highlight in a table uses +/− scoring.",
          "frame": "Compare standing with lying, not with a textbook normal."
        },
        "why": "Standing, his systolic falls 30 mm Hg from lying, his pulse rises 22 and he feels light-headed: orthostatic hypotension. His lying and sitting readings need no action today."
      },
      {
        "id": "hp4-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "drag",
        "cards": [
          "hp-aging",
          "hp-falls"
        ],
        "stem": "Build your read. Not every word is used.",
        "parts": [
          "His near-falls fit",
          0,
          "made worse by an evening",
          1,
          "that keeps him up at night in a",
          2,
          "hallway."
        ],
        "bank": [
          "orthostatic hypotension",
          "diuretic",
          "dim, cluttered",
          "heart failure",
          "beta blocker",
          "carpeted"
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "Problem, drug, setting.",
          "tactic": "Drag-and-drop scores 0/1 per space.",
          "frame": "Which factors meet at 3 a.m. in his hallway?"
        },
        "why": "A diuretic lowers volume and causes nocturia; taken in the evening, it gets him up at night, and he stands quickly into a dark, rug-strewn hallway."
      },
      {
        "id": "hp4-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "sata",
        "cards": [
          "hp-aging"
        ],
        "stem": "You objected. Which risks follow from missing the standing reading? Select all that apply.",
        "options": [
          "A fall with a hip fracture",
          "The drug cause going unrecognized",
          "A urinary tract infection going undetected",
          "A falsely high blood pressure recorded",
          "Overtreating his blood pressure based on the sitting reading"
        ],
        "key": [
          0,
          1,
          4
        ],
        "lens": {
          "decoder": "Which risks follow from a missed reading?",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Follow each option forward: does a missing number cause it?"
        },
        "why": "Without standing readings, the fall risk and its drug cause go unrecognized, and a provider seeing only 132/78 might add more medication. Nocturia has an obvious cause here, a standing reading wouldn’t reveal an infection, and the sitting reading itself isn’t falsely high."
      },
      {
        "id": "hp4-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "sata",
        "cards": [
          "hp-falls",
          "hp-aging"
        ],
        "stem": "Which belong in his plan? Select all that apply.",
        "options": [
          "Ask the provider about taking furosemide in the morning",
          "Sit on the edge of the bed before standing",
          "Night-lights from bedroom to bathroom",
          "Remove the hallway rugs",
          "Stop drinking fluids after lunch",
          "Keep a phone within reach at night",
          "Hurry to the bathroom so he isn’t incontinent"
        ],
        "key": [
          0,
          1,
          2,
          3,
          5
        ],
        "lens": {
          "decoder": "Which parts reduce falls without new harm?",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Would the option create a new problem for an older adult?"
        },
        "why": "Morning dosing, rising slowly, light, a clear path and a phone reduce fall risk. Stopping fluids after lunch risks dehydration, and hurrying is how falls happen; limit fluids only in the 2 to 4 hours before bed."
      },
      {
        "id": "hp4-q5",
        "cjmm": "Take action",
        "station": "board",
        "type": "ordered",
        "cards": [
          "hp-falls"
        ],
        "stem": "Teach him how to get up at night. Put the steps in order.",
        "options": [
          "Stand up slowly, holding the cane",
          "Sit on the edge of the bed with his feet on the floor for a minute",
          "Sit up slowly in bed from lying down",
          "Walk once any dizziness has passed"
        ],
        "key": [
          2,
          1,
          0,
          3
        ],
        "lens": {
          "decoder": "Four steps, one sequence.",
          "tactic": "Put-in-order is all or nothing.",
          "frame": "Change position one stage at a time."
        },
        "why": "Change position in stages, lying to sitting to standing, so his blood pressure can catch up at each step, and walk only once any dizziness passes."
      },
      {
        "id": "hp4-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "hp-falls",
          "hp-aging"
        ],
        "stem": "Two-week phone follow-up. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Takes furosemide at 0800 now; up once a night"
          },
          {
            "label": "Night-lights in; bathroom bulb still not replaced"
          },
          {
            "label": "“I sit for a minute before I stand.”"
          },
          {
            "label": "“I stopped drinking anything after 4 p.m.”"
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
          "frame": "Is each change the one that was taught?"
        },
        "why": "Morning dosing, fewer night trips and rising slowly are on track. A dark bathroom is still a fall hazard at night, and no fluids for the rest of the day risks dehydration and more dizziness."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Pharmacology (CC-BY 4.0) & FDA DailyMed Prescribing Information",
        "license": "CC-BY 4.0 / Public domain"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Health Promotion and Maintenance",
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
    "id": "hp-c5",
    "version": "0.2",
    "status": "draft",
    "title": "Health fair numbers",
    "client_need": "Health Promotion and Maintenance",
    "topic": "Health Promotion & Aging",
    "activity": "HPM: health screening; lifestyle choices; high-risk behaviors; health promotion teaching",
    "patient": {
      "alias": "Mr. Reyes, 47",
      "setting": "Community health fair",
      "one_liner": "Came for a free BP check “because the line was short.” Smokes. No regular doctor."
    },
    "cast": {
      "handoff": "Sam, the volunteer nurse at the next table"
    },
    "timeline": [
      {
        "t": "1010",
        "kind": "vitals",
        "data": "BP 150/96 right arm, 148/94 left arm (seated, 5 minutes apart). HR 84."
      },
      {
        "t": "1015",
        "kind": "note",
        "data": "Weight 98 kg. Height 1.75 m. Smokes a pack a day. Eats fast food most days. Father had a stroke at 60. No symptoms."
      }
    ],
    "handoff": {
      "speaker": "Sam, the volunteer nurse at the next table",
      "script": [
        "I checked his BP twice, on both arms.",
        "He smokes a pack a day and eats out most days.",
        "He feels fine, so I told him it was probably the coffee and not to worry.",
        "He has no regular doctor."
      ],
      "flaw": 2,
      "why": "Hypertension is usually silent at first. Two readings at this level need follow-up with a provider, whatever the client feels; feeling well isn’t evidence of normal pressure."
    },
    "cards": [
      {
        "id": "hp-htn",
        "topic": "Health Promotion and Maintenance",
        "front": "Adult BP categories?",
        "back": "Normal below 120/80. Elevated 120–129 with diastolic below 80. Stage 1: 130–139 or 80–89. Stage 2: 140 or more or 90 or more. The higher category of the two numbers decides. Hypertension is usually asymptomatic at first."
      },
      {
        "id": "hp-life",
        "topic": "Health Promotion and Maintenance",
        "front": "Lifestyle changes for hypertension?",
        "back": "Lose weight if needed, sodium about 2 g a day as prescribed, moderate alcohol and caffeine, regular exercise, stop smoking, relaxation techniques. Risk factors: age, family history, obesity, smoking, stress, alcohol, high lipids, salt."
      }
    ],
    "items": [
      {
        "id": "hp5-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "hp-life"
        ],
        "stem": "Highlight the findings that raise his cardiovascular risk.",
        "tokens": [
          "BP 150/96 and 148/94.",
          "Smokes a pack a day.",
          "Fast food most days.",
          "Father had a stroke at 60.",
          "Weight 98 kg at 1.75 m.",
          "Heart rate 84.",
          "No symptoms."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4
        ],
        "lens": {
          "decoder": "Risk factors, not symptoms.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Mark each finding on the hypertension risk-factor list."
        },
        "why": "Two high readings, smoking, a high-sodium diet, family history and excess weight all raise his risk. His pulse is normal, and having no symptoms is typical, not protective."
      },
      {
        "id": "hp5-q2",
        "cjmm": "Analyze cues",
        "station": "math",
        "type": "calc",
        "cards": [
          "hp-life"
        ],
        "stem": "Calculate his body mass index: weight in kg ÷ (height in m)². Round to the nearest tenth.",
        "unit": "kg/m²",
        "key": [
          32
        ],
        "tol": 0.05,
        "round": "Nearest tenth.",
        "lens": {
          "decoder": "Weight over height squared.",
          "tactic": "Calculation is all or nothing, exact answer.",
          "frame": "Square the height before you divide."
        },
        "why": "1.75 × 1.75 = 3.0625; 98 ÷ 3.0625 = 32.0, in the obese range (30 or more)."
      },
      {
        "id": "hp5-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "cloze",
        "cards": [
          "hp-htn"
        ],
        "stem": "You objected. Complete the reason.",
        "parts": [
          "Two readings of 150/96 and 148/94 fall in",
          0,
          ", and because the disease",
          1,
          ", he needs follow-up with a provider."
        ],
        "blanks": [
          [
            "the stage 2 range",
            "the stage 1 range",
            "the elevated range"
          ],
          [
            "is often silent",
            "usually shows itself with headaches",
            "is usually caused by caffeine"
          ]
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Category, then why symptoms don’t matter.",
          "tactic": "Drop-down sentences score 0/1 per blank.",
          "frame": "Classify each number, then use the higher category."
        },
        "why": "A systolic of 140 or more or a diastolic of 90 or more is in the stage 2 range; a provider confirms the diagnosis with repeat readings. Hypertension is often silent, and caffeine raises BP only briefly."
      },
      {
        "id": "hp5-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "hp-life"
        ],
        "stem": "Your hand of teaching cards. Play or trap?",
        "rows": [
          "Book a provider visit for a recheck",
          "Offer smoking cessation resources",
          "Aim for about 2 g of sodium a day",
          "Start with regular walking most days",
          "Start his wife’s leftover BP tablets meanwhile",
          "Recheck only if headaches start"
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
          "frame": "Is the card safe, and does it fit a silent disease?"
        },
        "why": "Follow-up, smoking cessation, sodium reduction and exercise fit a first high reading. Someone else’s medication is unsafe, and waiting for symptoms misses a silent disease."
      },
      {
        "id": "hp5-q5",
        "cjmm": "Take action",
        "station": "board",
        "type": "single",
        "cards": [
          "hp-life"
        ],
        "stem": "He says, “I’ve smoked for 30 years. Quitting won’t make a difference now.” Your best response?",
        "options": [
          "“Quitting lowers your risk of heart attack and stroke at any age. Would you like to hear about the help available?”",
          "“You really have to quit, or you’ll end up like your father.”",
          "“That’s your choice; let’s talk about your diet instead.”",
          "“Why do you think it won’t make a difference?”"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "Accurate and therapeutic at once.",
          "tactic": "Single answer, 0/1.",
          "frame": "Correct the belief, then offer a next step he controls."
        },
        "why": "It corrects the misconception with a fact and invites him to take a step. Fear appeals shut people down, dropping the topic abandons a key risk, and “why” questions put clients on the defensive."
      },
      {
        "id": "hp5-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "hp-htn",
          "hp-life"
        ],
        "stem": "Before he leaves the fair. Is each statement on track?",
        "head": [
          "He says",
          "Status"
        ],
        "rows": [
          {
            "label": "“I’ll see the clinic doctor on Thursday.”"
          },
          {
            "label": "“If I feel fine, my pressure is fine.”"
          },
          {
            "label": "“I’ll check the sodium on labels, about 2 grams a day.”"
          },
          {
            "label": "“I’ll take the quit-line card and call this week.”"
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
          "decoder": "One status per statement.",
          "tactic": "A drop-down in a table scores 0/1 per row.",
          "frame": "Does each statement match what was taught?"
        },
        "why": "A booked visit, a sodium target and a plan to call the quit line show learning. Believing that feeling fine means normal pressure needs reteaching."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Health Promotion (CC-BY 4.0) & CDC/ACOG Public Guidance",
        "license": "CC-BY 4.0 / Public domain"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Health Promotion and Maintenance",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      5,
      53
    ]
  },
  {
    "id": "ps-c1",
    "version": "0.2",
    "status": "draft",
    "title": "Day four",
    "client_need": "Psychosocial Integrity",
    "topic": "Mental Health",
    "activity": "PSY: mental health concepts; crisis intervention; therapeutic communication; therapeutic environment",
    "patient": {
      "alias": "Mr. Lindahl, 58",
      "setting": "Inpatient mental health unit, day 4",
      "one_liner": "Admitted with major depression after losing his job. Today he seems much brighter."
    },
    "cast": {
      "handoff": "Ruth, the night nurse"
    },
    "timeline": [
      {
        "t": "Day 1",
        "kind": "note",
        "data": "Major depression. Lost his job of 25 years. Divorced. Says he feels “worthless.” Sleeping 3 hours a night."
      },
      {
        "t": "Day 4, 0700",
        "kind": "note",
        "data": "Smiling, calm. Slept 6 hours; ate all his breakfast. Asked his brother to take his fishing gear “for good.” Asked a peer how many of his tablets would be “too many.”"
      }
    ],
    "handoff": {
      "speaker": "Ruth, the night nurse",
      "script": [
        "He slept 6 hours last night, the best yet.",
        "He seems so much brighter today that I took him off close observation.",
        "His brother visits at noon.",
        "He ate all his breakfast."
      ],
      "flaw": 1,
      "why": "A sudden calm or improvement in a depressed client can mean a decision to act. Observation is not reduced on mood alone; his risk is reassessed first."
    },
    "cards": [
      {
        "id": "ps-sui-cues",
        "topic": "Psychosocial Integrity",
        "front": "Suicide cues and risk factors?",
        "back": "Cues: giving away prized possessions, putting affairs in order, hopelessness, loss of interest, statements of intent, questions about lethal means, sudden calmness or improvement in a depressed client. Risk factors include previous attempts, depression, substance use, recent losses, isolation, older age."
      },
      {
        "id": "ps-sui-care",
        "topic": "Psychosocial Integrity",
        "front": "Caring for a client at risk for suicide?",
        "back": "Ask directly about intent, plan, means and timing. Initiate precautions: one-to-one supervision, remove harmful objects, check visitors’ items, document statements, behavior and mood every 15 minutes, never leave the unit unaccompanied. Nonjudgmental, caring approach; identify supports."
      }
    ],
    "items": [
      {
        "id": "ps1-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "ps-sui-cues"
        ],
        "stem": "Read his chart. Highlight the findings that raise concern for suicide.",
        "tokens": [
          "Smiling and calm after 3 days of despair.",
          "Gave his fishing gear to his brother “for good.”",
          "Asked a peer how many tablets would be “too many.”",
          "Lost his job of 25 years.",
          "Says he feels “worthless.”",
          "Ate all his breakfast.",
          "Slept 6 hours."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4
        ],
        "lens": {
          "decoder": "Cues on the warning-sign list.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Which changes are on the list of suicide cues?"
        },
        "why": "Sudden calm, giving away prized possessions, asking about lethal amounts, hopelessness and a major loss are suicide cues. Eating and sleeping better are welcome but don’t lower the risk on their own."
      },
      {
        "id": "ps1-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "cloze",
        "cards": [
          "ps-sui-cues"
        ],
        "stem": "Complete your read.",
        "parts": [
          "His sudden calm may mean he has",
          0,
          ", and his question about tablets suggests",
          1,
          "."
        ],
        "blanks": [
          [
            "made a decision to end his life",
            "recovered from his depression",
            "started a new medication"
          ],
          [
            "a plan and possible means",
            "a medication allergy",
            "curiosity about his treatment"
          ]
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "What the calm means, then what the question means.",
          "tactic": "Drop-down sentences score 0/1 per blank.",
          "frame": "Read the calm together with the other cues, not alone."
        },
        "why": "Calm alongside giving things away and asking about overdose suggests a decision has been made and that he is thinking about a method."
      },
      {
        "id": "ps1-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "single",
        "cards": [
          "ps-sui-care"
        ],
        "stem": "You objected. What do you do first?",
        "options": [
          "Ask him directly whether he is thinking of killing himself and whether he has a plan",
          "Tell his brother not to visit today",
          "Ask the pharmacy to switch his tablets to liquid",
          "Document that his mood has improved"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "One first action.",
          "tactic": "Single answer, 0/1.",
          "frame": "Assess before you act on a guess."
        },
        "why": "Asking directly about intent, plan, means and timing guides every other step and doesn’t plant the idea. The other actions don’t assess his risk and could miss it."
      },
      {
        "id": "ps1-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "sata",
        "cards": [
          "ps-sui-care"
        ],
        "stem": "He says he has thought about saving up his tablets. Which belong in his plan? Select all that apply.",
        "options": [
          "One-to-one supervision at all times",
          "Check his mouth after each oral medication",
          "Search his room for saved tablets and harmful objects",
          "Check what visitors bring",
          "Have him sign a no-suicide contract in place of closer observation",
          "Give him a room at the end of the hall so he can rest quietly"
        ],
        "key": [
          0,
          1,
          2,
          3
        ],
        "lens": {
          "decoder": "Which parts remove access to means?",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Does the option reduce his access to a method?"
        },
        "why": "Constant supervision, mouth checks, a room search and checking visitors’ items remove access to means. A no-suicide contract keeps no one safe and never replaces observation, and a room near the nurses’ station is easier to supervise than one at the end of the hall."
      },
      {
        "id": "ps1-q5",
        "cjmm": "Take action",
        "station": "board",
        "type": "single",
        "cards": [
          "ps-sui-care"
        ],
        "stem": "Sitting with him, he says, “Nobody would even notice I was gone.” Your best response?",
        "options": [
          "“You sound very alone right now. Tell me more about that.”",
          "“Of course they would. Your brother visits every day.”",
          "“You shouldn’t think like that.”",
          "“Let’s talk about something more positive.”"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "Therapeutic, not reassuring.",
          "tactic": "Single answer, 0/1.",
          "frame": "Keep him talking about how he feels."
        },
        "why": "Reflecting his feeling and inviting him to say more keeps him talking. Reassurance, judgment and changing the subject close the conversation down."
      },
      {
        "id": "ps1-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "ps-sui-care"
        ],
        "stem": "End of your shift. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Eight saved tablets found and removed"
          },
          {
            "label": "Staff member within arm’s reach all shift"
          },
          {
            "label": "Statements, behavior and mood charted every 15 minutes"
          },
          {
            "label": "His brother brought a belt as a gift; staff sent it home with his brother"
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
          "frame": "Check each item against the precautions, not against the number that need action."
        },
        "why": "Every precaution is working: means removed, constant supervision, documentation and a potentially harmful gift intercepted."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing: Mental Health and Community Concepts (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Psychosocial Integrity",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      68
    ]
  },
  {
    "id": "ps-c2",
    "version": "0.2",
    "status": "draft",
    "title": "Day two tremor",
    "client_need": "Psychosocial Integrity",
    "topic": "Mental Health",
    "activity": "PSY: substance use and other disorders and dependencies; behavioral interventions",
    "patient": {
      "alias": "Mr. Doherty, 63",
      "setting": "Orthopedic unit, night shift",
      "one_liner": "Day 2 after hip fracture surgery. Drinks 6 to 8 beers a day; last drink about 40 hours ago."
    },
    "cast": {
      "handoff": "Ruth, the evening nurse"
    },
    "timeline": [
      {
        "t": "Admission",
        "kind": "note",
        "data": "Hip fracture after a fall. Drinks 6 to 8 beers a day. Last drink 40 hours ago."
      },
      {
        "t": "0200",
        "kind": "vitals",
        "data": "BP 168/96. HR 118. T 37.9 °C. Hands shaking; sweating. Picking at the sheets: “There are bugs on the bed.” Hip incision dry; pedal pulses present."
      }
    ],
    "handoff": {
      "speaker": "Ruth, the evening nurse",
      "script": [
        "He’s 2 days out from his hip repair.",
        "His wife says he drinks 6 to 8 beers a day.",
        "He’s been restless, so I turned the TV up and left the door open to the hall so he’d have company.",
        "His thiamine is due in the morning."
      ],
      "flaw": 2,
      "why": "Withdrawal brings sensitivity to sound and light, and extra stimulation can worsen agitation and hallucinations. A quiet room with soft, even lighting and frequent checks helps keep him calm."
    },
    "cards": [
      {
        "id": "ps-awd",
        "topic": "Psychosocial Integrity",
        "front": "Alcohol withdrawal: timeline and signs?",
        "back": "Early autonomic signs (tremor, diaphoresis, tachycardia, hypertension, anxiety) can start within 6–24 hours; alcohol withdrawal seizures commonly occur within 12–48 hours. Delirium tremens (disorientation, fever, hallucinations, autonomic instability) typically begins around 48–72+ hours and can persist for days; treat as a medical emergency. Escalate delirium immediately. Use an objective protocol such as MINDS when self-report is unreliable."
      },
      {
        "id": "ps-awd-care",
        "topic": "Psychosocial Integrity",
        "front": "Alcohol withdrawal: care?",
        "back": "Benzodiazepines as prescribed (most effective; reduce seizures and DTs); thiamine IM then oral; vital and neuro signs every 15 minutes with one-to-one supervision in severe withdrawal; electrolytes, glucose, magnesium; quiet, nonstimulating room; one family member at a time; nonjudgmental care; seizure precautions. With an opioid on board, check sedation and respirations before each benzodiazepine dose;"
      }
    ],
    "items": [
      {
        "id": "ps2-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "ps-awd"
        ],
        "stem": "It is 0200. Highlight the findings that fit alcohol withdrawal.",
        "tokens": [
          "BP 168/96.",
          "Heart rate 118.",
          "Hands shaking; sweating.",
          "“There are bugs on the bed.”",
          "Last drink about 40 hours ago.",
          "Hip incision dry.",
          "Pedal pulses present."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4
        ],
        "lens": {
          "decoder": "Signs plus timing.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Mark signs of nervous system overactivity and the clue to timing."
        },
        "why": "Hypertension, tachycardia, tremor, sweating and tactile hallucinations about 40 hours after the last drink fit alcohol withdrawal. A dry incision and good pulses are surgical checks that are fine."
      },
      {
        "id": "ps2-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "cloze",
        "cards": [
          "ps-awd"
        ],
        "stem": "Complete your read.",
        "parts": [
          "At about 40 hours he is near the",
          0,
          "of withdrawal, and delirium tremens is most likely over the next",
          1,
          "."
        ],
        "blanks": [
          [
            "peak",
            "end",
            "very start"
          ],
          [
            "day or so",
            "2 hours",
            "2 weeks"
          ]
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "Where he is now, what comes next.",
          "tactic": "Drop-down sentences score 0/1 per blank.",
          "frame": "Where on the withdrawal timeline is he now?"
        },
        "why": "Alcohol withdrawal seizures commonly emerge within 12 to 48 hours, while delirium tremens typically begins around 48 to 72+ hours after the last drink, making the next 24–72 hours the high-risk window."
      },
      {
        "id": "ps2-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "dyad",
        "cards": [
          "ps-awd"
        ],
        "stem": "You objected. Now finish the objection.",
        "before": "He is most at risk of",
        "middle": "because of",
        "after": ".",
        "left": [
          "progressing to delirium tremens or seizures",
          "a surgical-site infection",
          "a pulmonary embolism"
        ],
        "right": [
          "rising vital signs and hallucinations at 40 hours since his last drink",
          "a temperature of 37.9 °C",
          "two days of reduced mobility"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "A risk and the evidence for it.",
          "tactic": "Cause-and-effect scores as a pair.",
          "frame": "Which explanation accounts for the hallucinations?"
        },
        "why": "His signs are escalating on the withdrawal timeline toward the delirium window. Infection and embolism don’t explain tactile hallucinations and a tremor."
      },
      {
        "id": "ps2-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "ps-awd-care"
        ],
        "stem": "Your hand of care cards. Play or trap?",
        "rows": [
          "Benzodiazepine per the withdrawal protocol",
          "Seizure precautions",
          "Quiet room with soft, even lighting",
          "Check electrolytes, glucose and magnesium",
          "Wrist restraints to stop him picking at the bed",
          "Tell him the bugs are real to calm him"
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
          "frame": "Does the card treat the withdrawal or just the behavior?"
        },
        "why": "Benzodiazepines, seizure precautions, a calm room and lab checks treat withdrawal. Restraints increase agitation and aren’t a first step, and agreeing that hallucinations are real reinforces them."
      },
      {
        "id": "ps2-q5",
        "cjmm": "Take action",
        "station": "math",
        "type": "calc",
        "cards": [
          "ps-awd-care"
        ],
        "stem": "The protocol calls for lorazepam 2 mg IV. The vial holds 4 mg per mL. How many mL do you draw up?",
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
        "why": "2 mg ÷ 4 mg per mL = 0.5 mL. He also takes oxycodone: before the dose, check his sedation level, respiratory rate and the time of his last opioid, and make sure the provider knows he is on both. Dilute and push slowly as your drug reference directs."
      },
      {
        "id": "ps2-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "ps-awd",
          "ps-awd-care"
        ],
        "stem": "0400 recheck. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "HR 96, BP 146/88, tremor easing"
          },
          {
            "label": "Sleeping; rouses to voice"
          },
          {
            "label": "Respiratory rate 8 after lorazepam and his oxycodone"
          },
          {
            "label": "Magnesium 1.4 mEq/L"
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
          "frame": "What could stop his breathing?"
        },
        "why": "His vital signs and tremor are settling and he rouses easily. A respiratory rate of 8 means combined sedation and needs action now, and a low magnesium raises seizure risk."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing: Mental Health and Community Concepts (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Psychosocial Integrity",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      67,
      69
    ]
  },
  {
    "id": "ps-c3",
    "version": "0.2",
    "status": "draft",
    "title": "Left wrist, 1900",
    "client_need": "Psychosocial Integrity",
    "topic": "Mental Health",
    "activity": "PSY: abuse and neglect; therapeutic communication; support systems",
    "patient": {
      "alias": "Ms. Moreau, 34",
      "setting": "Emergency department, evening",
      "one_liner": "Wrist injury. Her partner answers every question for her."
    },
    "cast": {
      "handoff": "Sam, the triage nurse"
    },
    "timeline": [
      {
        "t": "1900",
        "kind": "note",
        "data": "Left wrist swollen. Says she “walked into a door.” Bruises on both upper arms in different colors. Partner at the bedside answers for her; she looks at him before speaking."
      },
      {
        "t": "1900",
        "kind": "note",
        "data": "Third ED visit this year for injuries. Two children at home."
      }
    ],
    "handoff": {
      "speaker": "Sam, the triage nurse",
      "script": [
        "Her wrist X-ray is ordered.",
        "Her partner is very attentive; he hasn’t left her side.",
        "I asked her in front of him whether anyone hurts her, and she said no, so I documented that she denies abuse.",
        "She has two children at home."
      ],
      "flaw": 2,
      "why": "Abuse screening is done in private. Asked in front of the partner, a “no” is not a reliable answer and can put her at greater risk."
    },
    "cards": [
      {
        "id": "ps-ipv",
        "topic": "Psychosocial Integrity",
        "front": "Signs that point to partner violence?",
        "back": "Injuries that don’t match the story, bruises in different stages of healing, repeated ED visits, a partner who answers for the client and won’t leave, a client who looks to the partner before answering. Violence often follows a cycle: tension, battering, then calm and making up."
      },
      {
        "id": "ps-ipv-care",
        "topic": "Psychosocial Integrity",
        "front": "Caring for a client you suspect is being abused?",
        "back": "Assess in private and in confidence; be nonjudgmental and tell her it isn’t her fault; ask direct questions (“Is anyone hurting you?”); document injuries; help her make a safety plan even if she isn’t ready to leave; give hotline and shelter information; assess suicide and homicide risk; follow reporting laws (mandatory for children and older adults; some states also require reporting adults’ injuries from assault or domestic violence)."
      }
    ],
    "items": [
      {
        "id": "ps3-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "ps-ipv"
        ],
        "stem": "Highlight the findings that suggest she may be being hurt.",
        "tokens": [
          "Says she “walked into a door.”",
          "Bruises on both arms in different colors.",
          "Partner answers every question for her.",
          "Looks at her partner before speaking.",
          "Third ED visit this year for injuries.",
          "Left wrist swollen.",
          "Two children at home."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4
        ],
        "lens": {
          "decoder": "Patterns, not single injuries.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Which findings form a pattern rather than a single event?"
        },
        "why": "A door can’t explain bruises on both arms, and bruises of different ages, a partner who controls the conversation, her glancing at him and repeated injury visits complete the pattern. A swollen wrist alone could be accidental, and the children matter for planning, not for recognizing abuse."
      },
      {
        "id": "ps3-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "matrix",
        "cards": [
          "ps-ipv"
        ],
        "stem": "What does each finding suggest?",
        "rows": [
          "Yellow-green and purple bruises side by side",
          "Partner answers when you ask her about pain",
          "Says a door hit her; bruises are on both upper arms",
          "Third ED visit this year"
        ],
        "cols": [
          "Injuries over time",
          "Control by the partner",
          "Inconsistent history"
        ],
        "key": [
          0,
          1,
          2,
          0
        ],
        "lens": {
          "decoder": "One meaning per finding.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Ask what each finding says about time, control or truthfulness."
        },
        "why": "Different-colored bruises and repeated visits show injuries over time, a partner who never leaves shows control, and one door can’t bruise both arms."
      },
      {
        "id": "ps3-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "sata",
        "cards": [
          "ps-ipv-care"
        ],
        "stem": "You objected. Which risks did the bedside question create? Select all that apply.",
        "options": [
          "A false “no” recorded as her answer",
          "Retaliation from the partner after discharge",
          "A missed chance to offer help",
          "A legal duty to report her abuse to police",
          "Her wrist going untreated"
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "Which risks come from asking in front of him?",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Follow the question forward to tonight and next week."
        },
        "why": "Asked in front of him, she can’t answer safely: her “no” isn’t reliable, the question may provoke him later, and the chance to help is lost. Reporting rules for adults differ from those for children and older adults, and her wrist will be treated either way."
      },
      {
        "id": "ps3-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "sata",
        "cards": [
          "ps-ipv-care"
        ],
        "stem": "Which belong in her plan? Select all that apply.",
        "options": [
          "Find a reason to see her alone, such as an X-ray or bathroom trip",
          "Ask directly, “Is anyone hurting you?”",
          "Tell her it isn’t her fault",
          "Document her injuries objectively, with her words in quotes",
          "Confront her partner about the bruises",
          "Tell her she must leave him tonight",
          "Help her make a safety plan"
        ],
        "key": [
          0,
          1,
          2,
          3,
          6
        ],
        "lens": {
          "decoder": "Which parts keep her safe and keep the door open?",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Would the option make her safer tonight, or less safe?"
        },
        "why": "Privacy, a direct question, reassurance, objective documentation and a safety plan support her. Confronting the partner can escalate violence, and ultimatums push victims away; she decides when to leave."
      },
      {
        "id": "ps3-q5",
        "cjmm": "Take action",
        "station": "board",
        "type": "single",
        "cards": [
          "ps-ipv-care"
        ],
        "stem": "Alone in X-ray, she whispers, “If I leave, he’ll take the kids.” Your best response?",
        "options": [
          "“You’re afraid of losing your children. Can we talk about what would keep you and them safe?”",
          "“He can’t do that; the courts won’t let him.”",
          "“You need to think about your children and leave now.”",
          "“Why haven’t you called the police?”"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "Therapeutic, not directive.",
          "tactic": "Single answer, 0/1.",
          "frame": "Respond to her feeling before any advice."
        },
        "why": "Reflecting her fear and moving to safety planning respects her decision and keeps her talking. False reassurance, pressure and “why” questions shut her down."
      },
      {
        "id": "ps3-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "ps-ipv-care"
        ],
        "stem": "At discharge. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Hotline number saved in her phone under a friend’s name"
          },
          {
            "label": "Has a bag with documents at her sister’s"
          },
          {
            "label": "Discharge papers listing the hotline handed to her partner"
          },
          {
            "label": "Says she has no thoughts of harming herself"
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
          "frame": "Could any finding expose her plan?"
        },
        "why": "A hidden hotline number, an escape bag and a negative suicide screen are on track. Paperwork naming the hotline given to her partner could expose her plan and put her at risk."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing: Mental Health and Community Concepts (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Psychosocial Integrity",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      68
    ]
  },
  {
    "id": "ps-c4",
    "version": "0.2",
    "status": "draft",
    "title": "Pacing at 1900",
    "client_need": "Psychosocial Integrity",
    "topic": "Mental Health",
    "activity": "PSY: mental health concepts; therapeutic communication; therapeutic environment; crisis intervention",
    "patient": {
      "alias": "Mr. Osei-Bonsu, 24",
      "setting": "Inpatient mental health unit, evening",
      "one_liner": "Schizophrenia. Stopped his medication a month ago. Tonight he is pacing and whispering to the wall."
    },
    "cast": {
      "handoff": "Ruth, the day nurse"
    },
    "timeline": [
      {
        "t": "Admission",
        "kind": "note",
        "data": "Schizophrenia. Stopped his antipsychotic a month ago. Admitted hearing voices."
      },
      {
        "t": "Yesterday",
        "kind": "note",
        "data": "Restarted his antipsychotic."
      },
      {
        "t": "1900",
        "kind": "note",
        "data": "Pacing the hallway, whispering to the wall, head tilted as if listening. Covers his ears when the TV room is loud. Ate dinner in his room."
      }
    ],
    "handoff": {
      "speaker": "Ruth, the day nurse",
      "script": [
        "He restarted his medication yesterday.",
        "He ate dinner in his room.",
        "He’s been talking to the voices all afternoon; I didn’t ask what they say because talking about them encourages them.",
        "The TV room gets loud after 1900."
      ],
      "flaw": 2,
      "why": "The nurse asks directly what the voices are saying. Voices that give commands, especially to harm self or others, change the safety plan."
    },
    "cards": [
      {
        "id": "ps-halluc",
        "topic": "Psychosocial Integrity",
        "front": "Caring for a client who is hallucinating?",
        "back": "Ask directly about the hallucination and what it says; don’t argue or act as if it is real, and don’t deny the experience; reduce stimuli or move to a quieter area; focus on reality-based topics and concrete activities; respond to anything real; avoid touching the client; watch for rising anxiety or agitation."
      },
      {
        "id": "ps-command",
        "topic": "Psychosocial Integrity",
        "front": "Why do command hallucinations matter?",
        "back": "Voices telling the client to do something, especially to harm self or others, raise the risk of acting on them. Ask about the content, assess suicide and violence risk, and increase observation as needed."
      }
    ],
    "items": [
      {
        "id": "ps4-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "ps-halluc"
        ],
        "stem": "It is 1900. Highlight the findings that suggest he is hallucinating now.",
        "tokens": [
          "Whispering to the wall.",
          "Head tilted as if listening.",
          "Covers his ears in the loud TV room.",
          "Pacing the hallway.",
          "Restarted his medication yesterday.",
          "Ate dinner in his room."
        ],
        "key": [
          0,
          1,
          2
        ],
        "lens": {
          "decoder": "Signs of hearing voices right now.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Which behaviors show him responding to something no one else hears?"
        },
        "why": "Talking to the wall, listening posture and covering his ears suggest active auditory hallucinations. Pacing shows agitation but not hallucinations by itself; restarting medication and eating alone don’t show them."
      },
      {
        "id": "ps4-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "single",
        "cards": [
          "ps-halluc"
        ],
        "stem": "He stops pacing when you approach but keeps glancing at the wall. What does the 1900 picture tell you?",
        "options": [
          "He is responding to auditory hallucinations, and what they say is still unknown",
          "He has akathisia from restarting his antipsychotic",
          "He is withdrawn because he ate alone",
          "He is reacting only to noise from the TV room"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "Name what you see, and what you don’t know yet.",
          "tactic": "Single answer, 0/1.",
          "frame": "Which explanation accounts for the whispering and the listening?"
        },
        "why": "Whispering to the wall, a listening posture and covering his ears point to voices. Akathisia causes restless pacing but not listening or whispering, and noise alone doesn’t explain talking to the wall. What the voices say is not yet known."
      },
      {
        "id": "ps4-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "dyad",
        "cards": [
          "ps-command"
        ],
        "stem": "You objected. Now finish the objection.",
        "before": "Not asking what the voices say could miss",
        "middle": "because",
        "after": ".",
        "left": [
          "voices ordering him to harm himself or others",
          "early side effects of his antipsychotic",
          "his need for more time with peers"
        ],
        "right": [
          "only their content shows whether they are giving orders",
          "he restarted his medication yesterday",
          "he ate dinner alone in his room"
        ],
        "key": [
          0,
          0
        ],
        "lens": {
          "decoder": "A risk and the evidence for it.",
          "tactic": "Cause-and-effect scores as a pair.",
          "frame": "What can only the content of the voices tell you?"
        },
        "why": "Command hallucinations raise the risk of acting on them, and the only way to know is to ask what the voices say. Side effects and social contact matter, but neither is what the unasked question puts at risk."
      },
      {
        "id": "ps4-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "matrix",
        "cards": [
          "ps-halluc",
          "ps-command"
        ],
        "stem": "You ask what the voices are saying. He says, “They say I have to punish myself for what I did.” Your hand of care cards. Play or trap?",
        "rows": [
          "Move him to a quieter area",
          "Increase his observation level and tell the provider",
          "Remove anything he could use to hurt himself",
          "Tell him the voices aren’t real and he should ignore them",
          "Put a hand on his shoulder to reassure him",
          "Engage him in a simple, concrete task"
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
          "frame": "Would the card lower stimulation and risk, or raise them?"
        },
        "why": "Voices ordering him to punish himself are command hallucinations, so his self-harm risk rises. Less stimulation, closer observation, removing means and a concrete task help. Arguing denies his experience and breaks trust, and touch can be misread as a threat while he is hallucinating."
      },
      {
        "id": "ps4-q5",
        "cjmm": "Take action",
        "station": "board",
        "type": "single",
        "cards": [
          "ps-halluc"
        ],
        "stem": "He asks, “Can you hear them too?” Your best response?",
        "options": [
          "“I don’t hear any voices, but I can see they’re upsetting you. I’ll stay with you.”",
          "“Yes, I can hear them. What are they saying now?”",
          "“There are no voices. You need to stop listening.”",
          "“Let’s not talk about the voices.”"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "Honest about reality, accepting of the feeling.",
          "tactic": "Single answer, 0/1.",
          "frame": "Which reply keeps trust without reinforcing the voices?"
        },
        "why": "It is honest without arguing, acknowledges his distress and offers presence. Agreeing reinforces the hallucination, arguing breaks trust, and refusing to talk shuts down assessment."
      },
      {
        "id": "ps4-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "ps-halluc",
          "ps-command"
        ],
        "stem": "2200 recheck. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Sitting in a quiet lounge with staff, folding laundry"
          },
          {
            "label": "Says the voices are “quieter”"
          },
          {
            "label": "Voices still telling him to punish himself"
          },
          {
            "label": "Took his evening antipsychotic"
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
          "frame": "Is the danger itself gone, or just quieter?"
        },
        "why": "He is calmer, engaged and taking his medication. Command voices to harm himself persist, so close observation continues and the provider is updated."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing Pharmacology (CC-BY 4.0) & FDA DailyMed Prescribing Information",
        "license": "CC-BY 4.0 / Public domain"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Psychosocial Integrity",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      66,
      68
    ]
  },
  {
    "id": "ps-c5",
    "version": "0.2",
    "status": "draft",
    "title": "The last hours",
    "client_need": "Psychosocial Integrity",
    "topic": "Mental Health",
    "activity": "PSY: end of life care; grief and loss; cultural awareness; religious and spiritual influences",
    "patient": {
      "alias": "Mr. Haidari, 79",
      "setting": "Adult med-surg unit, comfort care",
      "one_liner": "Metastatic lung cancer. Comfort care only. His family is gathering."
    },
    "cast": {
      "handoff": "Ruth, the day nurse"
    },
    "timeline": [
      {
        "t": "Today",
        "kind": "note",
        "data": "Comfort care only; do-not-resuscitate order. Morphine for pain and breathlessness as prescribed. Muslim; family asked for an imam."
      },
      {
        "t": "1600",
        "kind": "note",
        "data": "Breathing irregular with pauses, then deep and fast. Wet, rattling sound with each breath. Hands and feet cool and mottled. Not eating or drinking. Eyes half open, fixed stare."
      }
    ],
    "handoff": {
      "speaker": "Ruth, the day nurse",
      "script": [
        "His son is the family spokesperson.",
        "The imam is on his way.",
        "I held his 1400 morphine because his breathing pattern looked irregular.",
        "His daughter is angry with the doctors and keeps asking why we ‘stopped treating him.’"
      ],
      "flaw": 2,
      "why": "At the end of life, pain medication is not delayed or denied. The irregular breathing is part of dying, and morphine also eases breathlessness."
    },
    "cards": [
      {
        "id": "ps-eol",
        "topic": "Psychosocial Integrity",
        "front": "Signs that death is near?",
        "back": "Breathing changes , falling BP and slowing pulse, cool, pale, mottled extremities, less urine, loss of the gag reflex and ability to swallow, a fixed stare. Hearing is believed to be the last sense lost."
      },
      {
        "id": "ps-eol-care",
        "topic": "Psychosocial Integrity",
        "front": "Care of the dying client and family?",
        "back": "Don’t delay or deny pain medication; position for breathing, oxygen for comfort, suction as needed; mouth and lip care; don’t force food or fluids. Let family stay, encourage touch and talking to the client, privacy. Ask about cultural and religious practices (for example, a Muslim family may want an imam and the client facing Mecca). Grief can include anger."
      }
    ],
    "items": [
      {
        "id": "ps5-q1",
        "cjmm": "Recognize cues",
        "station": "chart",
        "type": "highlight",
        "cards": [
          "ps-eol"
        ],
        "stem": "It is 1600. Highlight the findings that show death is approaching.",
        "tokens": [
          "Breathing irregular with pauses, then deep and fast.",
          "Wet, rattling breaths.",
          "Hands and feet cool and mottled.",
          "Not eating or drinking.",
          "Eyes half open, fixed stare.",
          "Family asked for an imam.",
          "Skin on his back warm and intact.",
          "Morphine prescribed for breathlessness."
        ],
        "key": [
          0,
          1,
          2,
          3,
          4
        ],
        "lens": {
          "decoder": "Body changes near death.",
          "tactic": "Highlight uses +/− scoring.",
          "frame": "Mark physical changes, not family requests."
        },
        "why": "Cheyne-Stokes breathing, a death rattle, mottled cool extremities, stopping eating and drinking and a fixed stare are signs that death is near. The family’s request is a care need, and intact skin and a morphine order aren’t signs of dying."
      },
      {
        "id": "ps5-q2",
        "cjmm": "Analyze cues",
        "station": "deduce",
        "type": "matrix",
        "cards": [
          "ps-eol",
          "ps-eol-care"
        ],
        "stem": "For each finding, is it expected in dying, or a sign of distress to treat?",
        "rows": [
          "Cheyne-Stokes breathing",
          "Mottled, cool feet",
          "Grimacing and moaning when turned",
          "Breathing 32 a minute, labored, with a furrowed brow"
        ],
        "cols": [
          "Expected, explain to the family",
          "Distress, treat it"
        ],
        "key": [
          0,
          0,
          1,
          1
        ],
        "lens": {
          "decoder": "Expected or distressing.",
          "tactic": "Grid scores 0/1 per row.",
          "frame": "Is he suffering, or is this a normal part of dying?"
        },
        "why": "The breathing pattern and mottling are expected and need explaining. Grimacing on movement means pain, and labored breathing with a tense face means breathlessness; both are treated, here with the prescribed morphine."
      },
      {
        "id": "ps5-q3",
        "cjmm": "Prioritize hypotheses",
        "station": "objection",
        "type": "single",
        "cards": [
          "ps-eol-care"
        ],
        "stem": "You objected. What is his priority need now?",
        "options": [
          "Comfort: pain and breathlessness relieved",
          "Protecting his breathing from the effects of morphine",
          "Staying alert enough to talk with his family",
          "IV fluids to replace what he no longer drinks"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "One priority need.",
          "tactic": "Single answer, 0/1.",
          "frame": "What is the goal once cure is no longer the aim?"
        },
        "why": "Comfort is the goal now. Irregular breathing is part of dying, and morphine eases breathlessness; holding it to protect his breathing leaves him suffering. Alertness is a wish to discuss with the family, not a reason to withhold relief, and IV fluids can add to secretions."
      },
      {
        "id": "ps5-q4",
        "cjmm": "Generate solutions",
        "station": "hand",
        "type": "sata",
        "cards": [
          "ps-eol-care"
        ],
        "stem": "Which belong in his care now? Select all that apply.",
        "options": [
          "Give the morphine as prescribed",
          "Turn him onto his side and raise the head of the bed",
          "Moisten his mouth and lips",
          "Encourage his family to talk to him and hold his hand",
          "Ask his son how the family would like him positioned for prayer",
          "Give sips of water to prevent dehydration",
          "Ask the family to wait outside while you care for him"
        ],
        "key": [
          0,
          1,
          2,
          3,
          4
        ],
        "lens": {
          "decoder": "Which parts bring comfort and dignity?",
          "tactic": "Select all uses +/− scoring.",
          "frame": "Would the option add comfort or add a burden?"
        },
        "why": "Pain relief, positioning, mouth care, family presence and honoring religious practice belong in his care. He can no longer swallow safely, and the family stays unless they choose to step out."
      },
      {
        "id": "ps5-q5",
        "cjmm": "Take action",
        "station": "board",
        "type": "single",
        "cards": [
          "ps-eol-care"
        ],
        "stem": "His daughter says, “You’ve all given up on him.” Your best response?",
        "options": [
          "“It’s so hard to watch. We’re still caring for him, now for his comfort. What worries you most?”",
          "“The doctors know best; there’s nothing more to do.”",
          "“You shouldn’t be angry; we’re doing everything we can.”",
          "“Your brother agreed to comfort care.”"
        ],
        "key": [
          0
        ],
        "lens": {
          "decoder": "Feelings first.",
          "tactic": "Single answer, 0/1.",
          "frame": "Anger is part of grief: respond to the feeling first."
        },
        "why": "It acknowledges her feelings, explains the goal honestly and invites her concerns. Deferring to doctors, judging her anger and pointing to her brother all dismiss her grief."
      },
      {
        "id": "ps5-q6",
        "cjmm": "Evaluate outcomes",
        "station": "recheck",
        "type": "cloze",
        "cards": [
          "ps-eol",
          "ps-eol-care"
        ],
        "stem": "1800. Is each finding on track?",
        "head": [
          "Finding",
          "Status"
        ],
        "rows": [
          {
            "label": "Face relaxed, no grimacing when turned"
          },
          {
            "label": "Imam present; bed turned as the family asked"
          },
          {
            "label": "Daughter sitting with him, talking to him"
          },
          {
            "label": "Family whispering because they believe he can’t hear them"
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
          "frame": "Is anything keeping the family from saying goodbye?"
        },
        "why": "He is comfortable, his faith is honored and his daughter is with him. Hearing is believed to be the last sense lost, so the family can be encouraged to talk to him and say goodbye."
      }
    ],
    "sources": [
      {
        "ref": "OpenRN Nursing: Mental Health and Community Concepts (CC-BY 4.0)",
        "license": "CC-BY 4.0"
      },
      {
        "ref": "NCSBN 2026 NCLEX-RN Test Plan — Psychosocial Integrity",
        "url": "https://www.ncsbn.org/nclex",
        "license": "Public regulatory standard"
      }
    ],
    "clinical_verification": "draft",
    "topic_chapters": [
      19,
      68
    ]
  }
];
  if (typeof module !== 'undefined' && module.exports) module.exports = ARR;
  else root.CASES = (root.CASES || []).concat(ARR);
})(this);
