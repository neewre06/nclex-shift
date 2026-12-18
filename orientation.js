/* Orientation: tracks A (exam intel) and B (question anatomy), plus a test-out check.
   Exam facts come from NCSBN's April 2026 Candidate Bulletin and the 2026 RN test plan; nothing here is clinical advice.
   Played with the same station engine as Case Files. */
(function (root) {
  var L = function (d, t, f) { return { decoder: d, tactic: t, frame: f }; };
  var BANDS = ['15–21%', '13–19%', '11–17%', '10–16%', '9–15%', '6–12%'];
  var SRC = [{ ref: 'NCSBN NCLEX Examination Candidate Bulletin, April 2026 (85 to 150 items; 5 hours; three case studies of six items; 95% confidence, maximum-length and run-out-of-time rules)', url: 'https://www.nclex.com/files/NCLEX_Examination_Candidate_Bulletin_April_2026.pdf' }, { ref: 'NCSBN 2026 RN test plan category weights (unchanged from 2023), NCSBN Examination Committee update', url: 'https://www.ncsbn.org/public-files/presentations/2025am_exams-update.pdf' }];
  var ORIENT = [
  { id: 'or-a', version: '0.1', status: 'live-meta', title: 'Exam intel', client_need: 'Orientation', track: 'A',
    patient: { alias: 'Track A', setting: 'Orientation', one_liner: 'Learn the rules the exam plays by: what it tests, how long it runs, how it ends and how each format scores.' },
    timeline: [], sources: SRC, review_flags: [],
    cards: [
      { id: 'or-length', topic: 'Test-taking strategy', front: 'How long is the NCLEX-RN, and how does it end?', back: '85 to 150 questions in up to 5 hours. It ends when the computer is 95% sure you are above or below the passing standard, at the maximum number of questions, or when time runs out.' },
      { id: 'or-weights', topic: 'Test-taking strategy', front: 'Which test-plan categories carry the most weight?', back: 'Management of Care (15–21%), Pharmacological and Parenteral Therapies (13–19%), Physiological Adaptation (11–17%) and Safety and Infection Prevention and Control (10–16%).' }
    ],
    items: [
      { id: 'or-a1', cjmm: 'Exam intel', station: 'brief', type: 'cloze', cards: ['or-weights'],
        stem: 'Read the blueprint. Match each test-plan category to its share of the exam.',
        head: ['Category', 'Share of the exam'],
        rows: [{ label: 'Management of Care' }, { label: 'Safety and Infection Prevention and Control' }, { label: 'Health Promotion and Maintenance' }, { label: 'Psychosocial Integrity' }, { label: 'Basic Care and Comfort' }, { label: 'Pharmacological and Parenteral Therapies' }, { label: 'Reduction of Risk Potential' }, { label: 'Physiological Adaptation' }],
        blanks: [BANDS, BANDS, BANDS, BANDS, BANDS, BANDS, BANDS, BANDS], key: [0, 3, 5, 5, 5, 1, 4, 2],
        lens: L('One share per category.', 'A drop-down in a table scores 0/1 per row.', 'The biggest share goes to managing care; three categories tie at 6–12%.'),
        why: 'Management of Care leads at 15–21%, then Pharmacological and Parenteral Therapies (13–19%), Physiological Adaptation (11–17%), Safety (10–16%) and Reduction of Risk Potential (9–15%). Health Promotion, Psychosocial Integrity and Basic Care each sit at 6–12%.' },
      { id: 'or-a2', cjmm: 'Exam intel', station: 'brief', type: 'cloze', cards: ['or-length'],
        stem: 'Complete the briefing.',
        parts: ['The exam is ', 0, ' questions long, with a time limit of ', 1, '. Most exams stop when the computer is ', 2, ' sure you are above or below the passing standard.'],
        blanks: [['85 to 150', '75 to 145', '100 to 265'], ['5 hours', '6 hours', '3 hours'], ['95%', '80%', '99%']], key: [0, 0, 0],
        lens: L('Three facts, one sentence.', 'Drop-down sentences score 0/1 per blank.', 'Older review material still quotes the pre-2023 length.'),
        why: 'Since the Next Generation NCLEX, the exam runs 85 to 150 questions in up to 5 hours, and breaks count against that time. The most common ending is the 95% confidence rule. Older material quoting 75 to 145 is out of date.' },
      { id: 'or-a3', cjmm: 'Exam intel', station: 'brief', type: 'matrix', cards: ['or-length'],
        stem: 'How does each exam end? Pass or fail?',
        rows: ['Time runs out before the minimum number of questions is answered', 'Maximum length reached; final ability estimate at or above the standard', 'Maximum length reached; final ability estimate below the standard', 'Time runs out after the minimum; final ability estimate above the standard'], cols: ['Pass', 'Fail'], key: [1, 0, 1, 0],
        lens: L('One result per ending.', 'Grid scores 0/1 per row.', 'After the minimum, only the final ability estimate decides.'),
        why: 'Running out of time before the minimum number of questions is a fail. Otherwise the final ability estimate decides: at or above the passing standard passes, below it fails. That is why pacing matters as much as knowledge.' },
      { id: 'or-a4', cjmm: 'Exam intel', station: 'brief', type: 'drag', cards: ['or-length'],
        stem: 'Fill in the case-study rule. Not every word is used.',
        parts: ['Every exam includes ', 0, ' case studies. Each has ', 1, ' items, one for each ', 2, ' step.'],
        bank: ['three', 'six', 'clinical-judgment', 'five', 'ten', 'nursing-process'], key: [0, 1, 2],
        lens: L('Count, size, structure.', 'Drag-and-drop scores 0/1 per space.', 'Six items, six steps.'),
        why: 'Each exam carries three case studies (18 items), each walking one client through the six clinical-judgment steps: recognize cues, analyze cues, prioritize hypotheses, generate solutions, take action, evaluate outcomes.' },
      { id: 'or-a5', cjmm: 'Exam intel', station: 'brief', type: 'matrix', cards: ['or-length'],
        stem: 'Match each format to its scoring rule.',
        rows: ['Select all that apply', 'Grid, one answer per row', 'Bow-tie', 'Cause and effect (two linked blanks)', 'Highlight', 'Drop-down in a sentence'], cols: ['0/1 per part', '+/− (never below 0)', 'Scored as a pair'], key: [1, 0, 0, 2, 1, 0],
        lens: L('One rule per format.', 'Grid scores 0/1 per row.', 'Formats where a wrong pick can cost you are the +/− ones.'),
        why: 'Select all that apply and highlight use +/−: each wrong pick cancels a right one. Grids, bow-ties and drop-downs score each part 0 or 1. Cause and effect scores as a pair: both blanks right or no point.' }
    ] },
  { id: 'or-b', version: '0.1', status: 'live-meta', title: 'Question anatomy', client_need: 'Orientation', track: 'B',
    patient: { alias: 'Track B', setting: 'Orientation', one_liner: 'Take questions apart before you answer them: the case, the question, the keyword and the format.' },
    timeline: [], sources: SRC, review_flags: ['Track B uses short sample stems only to teach structure; their clinical content is deliberately basic.'],
    cards: [
      { id: 'or-lastline', topic: 'Test-taking strategy', front: 'What do you read first in a long question?', back: 'The last line: it says what you are being asked (first, best, priority, needs further teaching). Then read the case looking for what that line needs.' },
      { id: 'or-negative', topic: 'Test-taking strategy', front: '“Which statement shows a need for further teaching?” What are you looking for?', back: 'The wrong statement. Negative stems ask you to find the incorrect or unsafe option, not the correct one.' }
    ],
    items: [
      { id: 'or-b1', cjmm: 'Question anatomy', station: 'anatomy', type: 'cloze', cards: ['or-lastline'],
        stem: 'Dissect this question. Label each part.',
        head: ['Part of the question', 'What it is'],
        rows: [{ label: '“A client is 1 day after abdominal surgery. Pain is 8 out of 10.”' }, { label: '“Which action should the nurse take first?”' }, { label: '“first”' }, { label: '“Reposition the client and reassess pain.”' }],
        blanks: [['The case', 'The question', 'The keyword', 'An option'], ['The case', 'The question', 'The keyword', 'An option'], ['The case', 'The question', 'The keyword', 'An option'], ['The case', 'The question', 'The keyword', 'An option']], key: [0, 1, 2, 3],
        lens: L('Four parts, four labels.', 'A drop-down in a table scores 0/1 per row.', 'The last line is the question; its keyword sets what “right” means.'),
        why: 'The case gives the facts, the last line is the question, its keyword (“first”) sets the standard for the answer, and each option is a candidate action. Reading the last line first tells you what to look for in the case.' },
      { id: 'or-b2', cjmm: 'Question anatomy', station: 'anatomy', type: 'highlight', cards: ['or-lastline'],
        stem: 'Keyword hunt. Highlight the words that change what kind of answer is wanted.',
        tokens: ['first', 'the client', 'priority', 'needs further teaching', 'morning', 'initial', 'best'],
        key: [0, 2, 3, 5, 6],
        lens: L('Words that set the standard for “right”.', 'Highlight uses +/− scoring.', 'Ordering words and negative words matter; setting words don’t.'),
        why: '“First”, “priority” and “initial” ask for an order, “best” asks for the strongest of several right answers, and “needs further teaching” flips the question to find the wrong statement. “The client” and “morning” set the scene only.' },
      { id: 'or-b3', cjmm: 'Question anatomy', station: 'anatomy', type: 'single', cards: ['or-negative'],
        stem: '“Which statement by the client indicates a need for further teaching?” What are you looking for?',
        options: ['A correct statement', 'An incorrect statement', 'The longest, most complete statement', 'The statement the nurse would say'], key: [1],
        lens: L('A negative stem.', 'Single answer, 0/1.', 'Need for further teaching = the client got something wrong.'),
        why: 'A need for further teaching means the client misunderstood something, so the right option is the incorrect statement. Option length is never a reason to pick an answer.' },
      { id: 'or-b4', cjmm: 'Question anatomy', station: 'anatomy', type: 'matrix', cards: ['or-lastline'],
        stem: 'Name the format from what the question asks you to do.',
        rows: ['“Select all that apply.”', '“For each finding, mark whether it is expected or unexpected.”', '“Complete the sentence by choosing from the lists.”', '“Select the 3 findings that need follow-up.”'], cols: ['Select all', 'Grid', 'Drop-down', 'Select N'], key: [0, 1, 2, 3],
        lens: L('The instruction line names the format.', 'Grid scores 0/1 per row.', 'Name the format, then recall its scoring rule.'),
        why: 'The instruction line tells you the format, and the format tells you the scoring rule: select all is +/−, a grid scores each row, drop-downs score each blank, and select N scores each correct pick up to N.' }
    ] },
  { id: 'or-check', version: '0.1', status: 'live-meta', title: 'Orientation check', client_need: 'Orientation', track: 'check',
    patient: { alias: 'Test-out', setting: 'Orientation', one_liner: 'Already know the exam? Score 80% or more to clear the Orientation in one go.' },
    timeline: [], sources: SRC, review_flags: [], cards: [],
    items: [
      { id: 'or-c1', cjmm: 'Exam intel', station: 'brief', type: 'single', cards: ['or-length'], stem: 'How many questions can the NCLEX-RN give you?', options: ['75 to 145', '85 to 150', '60 to 130', '100 to 265'], key: [1],
        lens: L('A fact check.', 'Single answer, 0/1.', 'Next Generation NCLEX length.'), why: 'The current exam is 85 to 150 questions. 75 to 145 was the older length.' },
      { id: 'or-c2', cjmm: 'Exam intel', station: 'brief', type: 'sata', cards: ['or-length'], stem: 'Which of these end the exam? Select all that apply.', options: ['The computer is 95% sure of the result', 'You reach the maximum number of questions', 'Time runs out', 'You answer 10 questions in a row correctly'], key: [0, 1, 2],
        lens: L('Ways the exam stops.', 'Select all uses +/− scoring.', 'Three rules, no streak rule.'), why: 'The exam ends by the 95% confidence rule, the maximum-length rule or running out of time. A streak of correct answers is not a rule.' },
      { id: 'or-c3', cjmm: 'Exam intel', station: 'brief', type: 'single', cards: ['or-weights'], stem: 'Which category carries the largest share of the exam?', options: ['Physiological Adaptation', 'Management of Care', 'Basic Care and Comfort', 'Reduction of Risk Potential'], key: [1],
        lens: L('A blueprint check.', 'Single answer, 0/1.', 'The 15–21% category.'), why: 'Management of Care, at 15–21%, is the largest category.' },
      { id: 'or-c4', cjmm: 'Question anatomy', station: 'anatomy', type: 'single', cards: ['or-negative'], stem: '“Which action by the assistive personnel requires the nurse to intervene?” You are looking for:', options: ['The safest action', 'The unsafe action', 'The most common action', 'The fastest action'], key: [1],
        lens: L('A negative stem.', 'Single answer, 0/1.', 'Intervene = something is wrong.'), why: '“Requires the nurse to intervene” is a negative stem: the answer is the unsafe or incorrect action.' },
      { id: 'or-c5', cjmm: 'Exam intel', station: 'brief', type: 'single', cards: ['or-length'], stem: 'In a select-all-that-apply item with 3 correct options, you pick all 3 plus 1 wrong one. What do you score?', options: ['3 of 3', '2 of 3', '0 of 3', '1 of 3'], key: [1],
        lens: L('Apply the +/− rule.', 'Single answer, 0/1.', '+1 per right pick, −1 per wrong pick.'), why: 'Three right picks earn 3, the wrong pick costs 1, so the score is 2 of 3.' }
    ] }
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = ORIENT; else root.ORIENT = ORIENT;
})(this);
