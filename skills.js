/* Topic skill trees: curriculum unit and topic map aligned to NCSBN 2026 RN test plan weights. */
(function (root) {
  var SKILLS = {
 "chapters": [
  {
   "n": 5,
   "t": "Population Health Nursing",
   "s": 40,
   "e": 52,
   "cats": [
    "Health Promotion and Maintenance"
   ]
  },
  {
   "n": 6,
   "t": "Ethical and Legal Issues",
   "s": 53,
   "e": 67,
   "cats": [
    "Management of Care"
   ]
  },
  {
   "n": 7,
   "t": "Prioritizing Client Care: Leadership, Delegation, and Emergency Response Planning",
   "s": 68,
   "e": 84,
   "cats": [
    "Management of Care",
    "Safety and Infection Prevention and Control"
   ]
  },
  {
   "n": 8,
   "t": "Fluids and Electrolytes",
   "s": 88,
   "e": 105,
   "cats": [
    "Physiological Adaptation",
    "Reduction of Risk Potential"
   ]
  },
  {
   "n": 9,
   "t": "Acid-Base Balance",
   "s": 106,
   "e": 115,
   "cats": [
    "Physiological Adaptation",
    "Reduction of Risk Potential"
   ]
  },
  {
   "n": 10,
   "t": "Vital Signs and Laboratory Reference Intervals",
   "s": 116,
   "e": 131,
   "cats": [
    "Reduction of Risk Potential"
   ]
  },
  {
   "n": 11,
   "t": "Nutrition",
   "s": 132,
   "e": 142,
   "cats": [
    "Basic Care and Comfort"
   ]
  },
  {
   "n": 12,
   "t": "Health and Physical Assessment of the Adult Client",
   "s": 143,
   "e": 165,
   "cats": [
    "Health Promotion and Maintenance",
    "Reduction of Risk Potential"
   ]
  },
  {
   "n": 13,
   "t": "Safety and Infection Control",
   "s": 166,
   "e": 177,
   "cats": [
    "Safety and Infection Prevention and Control"
   ]
  },
  {
   "n": 14,
   "t": "Medication Administration and Intravenous Therapies",
   "s": 178,
   "e": 188,
   "cats": [
    "Pharmacological and Parenteral Therapies"
   ]
  },
  {
   "n": 15,
   "t": "Perioperative Nursing Care",
   "s": 189,
   "e": 203,
   "cats": [
    "Reduction of Risk Potential",
    "Safety and Infection Prevention and Control"
   ]
  },
  {
   "n": 16,
   "t": "Hygiene, Mobility, and Skin Integrity",
   "s": 204,
   "e": 217,
   "cats": [
    "Basic Care and Comfort"
   ]
  },
  {
   "n": 17,
   "t": "Urinary and Bowel Elimination",
   "s": 218,
   "e": 233,
   "cats": [
    "Basic Care and Comfort"
   ]
  },
  {
   "n": 18,
   "t": "Theories of Growth and Development",
   "s": 236,
   "e": 243,
   "cats": [
    "Health Promotion and Maintenance"
   ]
  },
  {
   "n": 19,
   "t": "Growth, Development, and Stages of Life",
   "s": 244,
   "e": 265,
   "cats": [
    "Health Promotion and Maintenance"
   ]
  },
  {
   "n": 20,
   "t": "Care of the Older Client",
   "s": 266,
   "e": 274,
   "cats": [
    "Health Promotion and Maintenance",
    "Basic Care and Comfort"
   ]
  },
  {
   "n": 21,
   "t": "Reproductive System",
   "s": 277,
   "e": 284,
   "cats": [
    "Health Promotion and Maintenance"
   ]
  },
  {
   "n": 22,
   "t": "Prenatal Period",
   "s": 285,
   "e": 299,
   "cats": [
    "Health Promotion and Maintenance"
   ]
  },
  {
   "n": 23,
   "t": "Risk Conditions Related to Pregnancy",
   "s": 300,
   "e": 322,
   "cats": [
    "Physiological Adaptation",
    "Reduction of Risk Potential"
   ]
  },
  {
   "n": 24,
   "t": "Labor and Birth",
   "s": 323,
   "e": 335,
   "cats": [
    "Health Promotion and Maintenance"
   ]
  },
  {
   "n": 25,
   "t": "Problems with Labor and Birth",
   "s": 336,
   "e": 342,
   "cats": [
    "Physiological Adaptation"
   ]
  },
  {
   "n": 26,
   "t": "Postpartum Period",
   "s": 343,
   "e": 349,
   "cats": [
    "Health Promotion and Maintenance"
   ]
  },
  {
   "n": 27,
   "t": "Postpartum Complications",
   "s": 350,
   "e": 357,
   "cats": [
    "Physiological Adaptation"
   ]
  },
  {
   "n": 28,
   "t": "Care of the Newborn",
   "s": 358,
   "e": 379,
   "cats": [
    "Health Promotion and Maintenance"
   ]
  },
  {
   "n": 29,
   "t": "Maternity and Newborn Medications",
   "s": 380,
   "e": 390,
   "cats": [
    "Pharmacological and Parenteral Therapies"
   ]
  },
  {
   "n": 30,
   "t": "Pediatric Integumentary Problems",
   "s": 392,
   "e": 398,
   "cats": [
    "Physiological Adaptation"
   ]
  },
  {
   "n": 31,
   "t": "Pediatric Hematological Problems",
   "s": 399,
   "e": 405,
   "cats": [
    "Physiological Adaptation"
   ]
  },
  {
   "n": 32,
   "t": "Pediatric Oncological Problems",
   "s": 406,
   "e": 415,
   "cats": [
    "Physiological Adaptation"
   ]
  },
  {
   "n": 33,
   "t": "Pediatric Metabolic and Endocrine Problems",
   "s": 416,
   "e": 424,
   "cats": [
    "Physiological Adaptation"
   ]
  },
  {
   "n": 34,
   "t": "Pediatric Gastrointestinal Problems",
   "s": 425,
   "e": 443,
   "cats": [
    "Physiological Adaptation"
   ]
  },
  {
   "n": 35,
   "t": "Pediatric Eye, Ear, and Throat Problems",
   "s": 444,
   "e": 450,
   "cats": [
    "Physiological Adaptation"
   ]
  },
  {
   "n": 36,
   "t": "Pediatric Respiratory Problems",
   "s": 451,
   "e": 466,
   "cats": [
    "Physiological Adaptation"
   ]
  },
  {
   "n": 37,
   "t": "Pediatric Cardiovascular Problems",
   "s": 467,
   "e": 478,
   "cats": [
    "Physiological Adaptation"
   ]
  },
  {
   "n": 38,
   "t": "Pediatric Renal and Genitourinary Problems",
   "s": 479,
   "e": 486,
   "cats": [
    "Physiological Adaptation"
   ]
  },
  {
   "n": 39,
   "t": "Pediatric Neurological and Cognitive Problems",
   "s": 487,
   "e": 497,
   "cats": [
    "Physiological Adaptation"
   ]
  },
  {
   "n": 40,
   "t": "Pediatric Musculoskeletal Problems",
   "s": 498,
   "e": 506,
   "cats": [
    "Physiological Adaptation"
   ]
  },
  {
   "n": 41,
   "t": "Pediatric Immune Problems and Infectious Diseases",
   "s": 507,
   "e": 519,
   "cats": [
    "Physiological Adaptation",
    "Safety and Infection Prevention and Control"
   ]
  },
  {
   "n": 42,
   "t": "Pediatric Medication Administration and Calculations",
   "s": 520,
   "e": 526,
   "cats": [
    "Pharmacological and Parenteral Therapies"
   ]
  },
  {
   "n": 43,
   "t": "Integumentary Problems",
   "s": 528,
   "e": 537,
   "cats": [
    "Physiological Adaptation",
    "Reduction of Risk Potential"
   ]
  },
  {
   "n": 44,
   "t": "Integumentary Medications",
   "s": 538,
   "e": 546,
   "cats": [
    "Pharmacological and Parenteral Therapies"
   ]
  },
  {
   "n": 45,
   "t": "Oncological and Hematological Problems",
   "s": 549,
   "e": 586,
   "cats": [
    "Physiological Adaptation",
    "Reduction of Risk Potential"
   ]
  },
  {
   "n": 46,
   "t": "Oncological and Hematological Medications",
   "s": 587,
   "e": 597,
   "cats": [
    "Pharmacological and Parenteral Therapies"
   ]
  },
  {
   "n": 47,
   "t": "Endocrine Problems",
   "s": 599,
   "e": 625,
   "cats": [
    "Physiological Adaptation",
    "Reduction of Risk Potential"
   ]
  },
  {
   "n": 48,
   "t": "Endocrine Medications",
   "s": 626,
   "e": 640,
   "cats": [
    "Pharmacological and Parenteral Therapies"
   ]
  },
  {
   "n": 49,
   "t": "Gastrointestinal Problems",
   "s": 643,
   "e": 670,
   "cats": [
    "Physiological Adaptation",
    "Reduction of Risk Potential"
   ]
  },
  {
   "n": 50,
   "t": "Gastrointestinal Medications",
   "s": 671,
   "e": 678,
   "cats": [
    "Pharmacological and Parenteral Therapies"
   ]
  },
  {
   "n": 51,
   "t": "Respiratory Problems",
   "s": 680,
   "e": 700,
   "cats": [
    "Physiological Adaptation",
    "Reduction of Risk Potential"
   ]
  },
  {
   "n": 52,
   "t": "Respiratory Medications",
   "s": 701,
   "e": 718,
   "cats": [
    "Pharmacological and Parenteral Therapies"
   ]
  },
  {
   "n": 53,
   "t": "Cardiovascular Problems",
   "s": 720,
   "e": 759,
   "cats": [
    "Physiological Adaptation",
    "Reduction of Risk Potential"
   ]
  },
  {
   "n": 54,
   "t": "Cardiovascular Medications",
   "s": 760,
   "e": 777,
   "cats": [
    "Pharmacological and Parenteral Therapies"
   ]
  },
  {
   "n": 55,
   "t": "Renal and Urinary Problems",
   "s": 779,
   "e": 810,
   "cats": [
    "Physiological Adaptation",
    "Reduction of Risk Potential"
   ]
  },
  {
   "n": 56,
   "t": "Renal and Urinary Medications",
   "s": 811,
   "e": 820,
   "cats": [
    "Pharmacological and Parenteral Therapies"
   ]
  },
  {
   "n": 57,
   "t": "Eye and Ear Problems",
   "s": 822,
   "e": 841,
   "cats": [
    "Physiological Adaptation",
    "Reduction of Risk Potential"
   ]
  },
  {
   "n": 58,
   "t": "Eye and Ear Medications",
   "s": 842,
   "e": 851,
   "cats": [
    "Pharmacological and Parenteral Therapies"
   ]
  },
  {
   "n": 59,
   "t": "Neurological Problems",
   "s": 853,
   "e": 876,
   "cats": [
    "Physiological Adaptation",
    "Reduction of Risk Potential"
   ]
  },
  {
   "n": 60,
   "t": "Neurological Medications",
   "s": 877,
   "e": 887,
   "cats": [
    "Pharmacological and Parenteral Therapies"
   ]
  },
  {
   "n": 61,
   "t": "Musculoskeletal Problems",
   "s": 889,
   "e": 909,
   "cats": [
    "Physiological Adaptation",
    "Reduction of Risk Potential"
   ]
  },
  {
   "n": 62,
   "t": "Musculoskeletal Medications",
   "s": 910,
   "e": 917,
   "cats": [
    "Pharmacological and Parenteral Therapies"
   ]
  },
  {
   "n": 63,
   "t": "Immune Problems",
   "s": 919,
   "e": 932,
   "cats": [
    "Physiological Adaptation",
    "Safety and Infection Prevention and Control"
   ]
  },
  {
   "n": 64,
   "t": "Immune Medications",
   "s": 933,
   "e": 939,
   "cats": [
    "Pharmacological and Parenteral Therapies"
   ]
  },
  {
   "n": 65,
   "t": "Foundations of Psychiatric Mental Health Nursing",
   "s": 941,
   "e": 953,
   "cats": [
    "Psychosocial Integrity"
   ]
  },
  {
   "n": 66,
   "t": "Mental Health Problems",
   "s": 954,
   "e": 974,
   "cats": [
    "Psychosocial Integrity"
   ]
  },
  {
   "n": 67,
   "t": "Addictions",
   "s": 975,
   "e": 986,
   "cats": [
    "Psychosocial Integrity"
   ]
  },
  {
   "n": 68,
   "t": "Crisis Theory and Intervention",
   "s": 987,
   "e": 1000,
   "cats": [
    "Psychosocial Integrity"
   ]
  },
  {
   "n": 69,
   "t": "Psychotherapeutic Medications",
   "s": 1001,
   "e": 1014,
   "cats": [
    "Pharmacological and Parenteral Therapies"
   ]
  },
  {
   "n": 70,
   "t": "Complex Care",
   "s": 1017,
   "e": 1087,
   "cats": [
    "Physiological Adaptation",
    "Reduction of Risk Potential"
   ]
  }
 ],
 "trees": [
  {
   "id": "lead",
   "name": "Leadership & Safety",
   "blurb": "Ethics, law, delegation, prioritizing, infection control and the surgical patient.",
   "chapters": [
    6,
    7,
    13,
    15
   ]
  },
  {
   "id": "fund",
   "name": "Fundamentals",
   "blurb": "Fluids, acid-base, labs, nutrition, assessment, IV therapy, mobility, elimination and complex care.",
   "chapters": [
    8,
    9,
    10,
    11,
    12,
    14,
    16,
    17,
    70
   ]
  },
  {
   "id": "pharm",
   "name": "Pharmacology",
   "blurb": "Every core medication topic across the curriculum, from IV therapy to psychotropics.",
   "chapters": [
    14,
    29,
    42,
    44,
    46,
    48,
    50,
    52,
    54,
    56,
    58,
    60,
    62,
    64,
    69
   ]
  },
  {
   "id": "cardio",
   "name": "Cardiovascular",
   "blurb": "Heart and vessel disorders and their medications.",
   "chapters": [
    53,
    54
   ]
  },
  {
   "id": "resp",
   "name": "Respiratory",
   "blurb": "Lung disorders, oxygenation and respiratory medications.",
   "chapters": [
    51,
    52
   ]
  },
  {
   "id": "endo",
   "name": "Endocrine",
   "blurb": "Diabetes, thyroid, adrenal and pituitary problems and their medications.",
   "chapters": [
    47,
    48
   ]
  },
  {
   "id": "renal",
   "name": "Renal & Urinary",
   "blurb": "Kidney and urinary disorders, dialysis and their medications.",
   "chapters": [
    55,
    56
   ]
  },
  {
   "id": "neuro",
   "name": "Neuro & Senses",
   "blurb": "Neurological, eye and ear problems and their medications.",
   "chapters": [
    57,
    58,
    59,
    60
   ]
  },
  {
   "id": "gi",
   "name": "Gastrointestinal",
   "blurb": "GI disorders, liver, pancreas and GI medications.",
   "chapters": [
    49,
    50
   ]
  },
  {
   "id": "onco",
   "name": "Oncology, Blood & Immune",
   "blurb": "Cancer, blood disorders, immune problems and their medications.",
   "chapters": [
    45,
    46,
    63,
    64
   ]
  },
  {
   "id": "skinmsk",
   "name": "Skin & Musculoskeletal",
   "blurb": "Skin, burns, bones, joints and their medications.",
   "chapters": [
    43,
    44,
    61,
    62
   ]
  },
  {
   "id": "mat",
   "name": "Maternity & Newborn",
   "blurb": "Pregnancy, labor, postpartum and the newborn.",
   "chapters": [
    21,
    22,
    23,
    24,
    25,
    26,
    27,
    28,
    29
   ]
  },
  {
   "id": "peds",
   "name": "Pediatrics",
   "blurb": "Growth and development and every pediatric system.",
   "chapters": [
    18,
    19,
    30,
    31,
    32,
    33,
    34,
    35,
    36,
    37,
    38,
    39,
    40,
    41,
    42
   ]
  },
  {
   "id": "mental",
   "name": "Mental Health",
   "blurb": "Therapeutic communication, disorders, addictions, crisis and psychotropics.",
   "chapters": [
    65,
    66,
    67,
    68,
    69
   ]
  },
  {
   "id": "promo",
   "name": "Health Promotion & Aging",
   "blurb": "Population health, development across the lifespan and the older adult.",
   "chapters": [
    5,
    18,
    19,
    20
   ]
  }
 ],
 "weights": {
  "Management of Care": [
   15,
   21
  ],
  "Safety and Infection Prevention and Control": [
   10,
   16
  ],
  "Health Promotion and Maintenance": [
   6,
   12
  ],
  "Psychosocial Integrity": [
   6,
   12
  ],
  "Basic Care and Comfort": [
   6,
   12
  ],
  "Pharmacological and Parenteral Therapies": [
   13,
   19
  ],
  "Reduction of Risk Potential": [
   9,
   15
  ],
  "Physiological Adaptation": [
   11,
   17
  ]
 }
};
  SKILLS.overrides = { 'moc-c2': ['lead'], 'ph-c1': ['pharm', 'cardio'], 'ph-c2': ['pharm', 'endo'], 'ph-c3': ['pharm', 'fund'], 'ph-c4': ['pharm', 'neuro'], 'ph-c5': ['pharm', 'fund'], 'rr-c1': ['fund', 'pharm'], 'rr-c2': ['renal', 'fund'], 'rr-c3': ['cardio'], 'rr-c4': ['fund', 'resp'], 'rr-c5': ['lead'], 'pa-c1': ['onco', 'fund'], 'pa-c2': ['resp'], 'pa-c3': ['gi', 'fund'], 'pa-c4': ['cardio'], 'pa-c5': ['neuro', 'fund'], 'pb-c1': ['endo'], 'pb-c2': ['peds'], 'pb-c3': ['mat'], 'pb-c4': ['skinmsk', 'fund'], 'pb-c5': ['neuro', 'fund'], 'hp-c1': ['mat'], 'hp-c2': ['mat'], 'hp-c3': ['peds'], 'hp-c4': ['promo'], 'hp-c5': ['promo', 'cardio'], 'ps-c1': ['mental'], 'ps-c2': ['mental', 'pharm'], 'ps-c3': ['mental'], 'ps-c4': ['mental'], 'ps-c5': ['mental', 'promo'], 'bc-c1': ['neuro', 'fund'], 'bc-c2': ['skinmsk', 'fund'], 'bc-c3': ['fund', 'gi'], 'bc-c4': ['skinmsk'], 'bc-c5': ['renal', 'fund'], 'mx-c1': ['peds', 'resp'], 'mx-c2': ['pharm', 'mental'], 'mx-c3': ['peds', 'onco'], 'mx-c4': ['fund'], 'mx-c5': ['cardio', 'pharm'] }; // where a passing citation would mislead the automatic mapping
  SKILLS.chapterOverrides = { 'ph-c4': [60], 'pa-c5': [59, 70], 'pb-c4': [43, 70], 'hp-c5': [5, 53] }; // cross-listed multi-system topic alignments for spinal cord injury, burns, and naloxone
  if (typeof module !== 'undefined' && module.exports) module.exports = SKILLS; else root.SKILLS = SKILLS;
})(this);
