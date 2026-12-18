// NCLEX Shift v0.33 — Commissions: send your team out on client tasks, brief them with "tell me if" triggers,
// radio once if you forgot something, read their timeline, and answer with RN verbs. Trust grows; scope never does.
// Delegation principles: ANA/NCSBN National Guidelines for Nursing Delegation (2019). Draft until signed off.
(function (root) {
  'use strict';
  var STAFF = [
    { id: 'joel', name: 'Joel', role: 'AP', icon: '🧑🏽‍⚕️', likes: 'mobility', slow: 'care', line: 'Ex-lifeguard. Never rushes a walk.', quirk: 'Chats with every client: care tasks take him longer.', story: ['Joel works at a gym on his days off.', 'He keeps a spare gait belt in his locker “just in case.”', 'He’s saving for nursing school, and asks you about it.'] },
    { id: 'rosa', name: 'Rosa', role: 'AP', icon: '👩🏻‍⚕️', likes: 'care', slow: 'mobility', line: 'Knows every client’s favourite tea.', quirk: 'Careful on walks: they take her longer.', story: ['Rosa has worked this unit for eleven years.', 'She trained half the new aides on mouth care.', 'She says you’re the first nurse who tells her why.'] },
    { id: 'maya', name: 'Maya', role: 'LPN', icon: '👩🏾‍⚕️', likes: 'meds', slow: 'all', extra: true, line: 'Double-checks everything twice.', quirk: 'Thorough: everything takes her longer, but she always brings back an extra find.', story: ['Maya was a pharmacy tech before nursing school.', 'She colour-codes her med pass sheet.', 'She’s thinking about bridging to RN.'] },
    { id: 'ken', name: 'Ken', role: 'LPN', icon: '👨🏻‍⚕️', likes: 'teaching', slow: 'teaching', line: 'Explains things with drawings.', quirk: 'Loves to teach: reinforcement sessions run long.', story: ['Ken used to teach art to kids.', 'His teach-back sketches are taped in three rooms.', 'He asks you to check his new discharge sketch.'] }
  ];
  var CAN = {
    AP: 'Vital signs, walking, repositioning, hygiene, feeding and intake/output for stable clients. No medications, assessment or teaching.',
    LPN: 'Scheduled medications and data collection for stable clients, reinforcing teaching the RN started. No first teaching, no unstable clients.',
    RN: 'Assessment, first teaching, admissions, and anyone unstable or changing. You have 2 RN focus each day.'
  };
  var VERBS = [
    { id: 'assess', icon: '🩺', name: 'Assess', did: 'You go and see the client yourself.' },
    { id: 'notify', icon: '📞', name: 'Notify', did: 'You call the provider with what you found.' },
    { id: 'hold', icon: '✋', name: 'Hold', did: 'You stop or hold the task or medication.' },
    { id: 'teach', icon: '🗣️', name: 'Teach', did: 'You re-teach and check understanding yourself.' },
    { id: 'reassign', icon: '🔁', name: 'Reassign', did: 'You hand the task to someone else.' },
    { id: 'recheck', icon: '⏱', name: 'Recheck later', did: 'You let it ride and plan to look again later.' }
  ];
  var RN_FOCUS = 2, RANKS = [0, 4, 10], TIRED_AFTER = 2, SCALE = 1; // one task unit = 1 real minute (tasks run 2 to 4 minutes for fast scenario turnover)
  var RANK_NAMES = ['Rank 1 · Who can do it?', 'Rank 2 · What must they report?', 'Rank 3 · Is the client stable enough to delegate?'];
  // scope: who may do it. kind: matches a staff "likes". near: a close-but-wrong trigger added from rank 2.
  // event.need: RN verbs that must be in your response; event.bad: verbs that make it unsafe.
  var POOL = [
    { id: 'vs', tags: ['vs'], who: 'Vital signs on stable clients are AP work. The AP collects the numbers; the RN decides what they mean.', room: '3', title: 'Morning vital signs, Rm 1–3', icon: '🩺', client: 'Three stable post-op clients', kind: 'care', mins: 3, scope: ['AP', 'LPN', 'RN'],
      chips: [{ id: 'sbp', text: 'systolic BP is under 90 or over 160' }, { id: 'spo2', text: 'SpO₂ is under 92%' }, { id: 'tv', text: 'anyone asks for the TV remote' }], near: { id: 'lowish', text: 'a BP is a bit lower than yesterday' },
      log: ['Started vital signs in Rm 1.', 'Rm 2: BP 86/50, says she feels dizzy.'],
      event: { ask: 'sbp', said: 'Rm 2’s BP is 86/50 and she feels dizzy. I came to tell you straight away.', missed: 'Finished all three. Rm 2 was 86/50, it’s on the sheet. You didn’t say to tell you.',
        need: ['assess', 'notify'], bad: ['recheck', 'reassign'], why: 'A new low BP with dizziness is a change in condition. The RN assesses, then calls the provider with the findings. Rechecking later delays care.' },
      items: [{ id: 'cuff', icon: '🩸', name: 'Spare BP cuff', fact: 'Delegate vital signs on stable clients, and give the numbers that must be reported right away.' }, { id: 'oxi', icon: '☝️', name: 'Pulse oximeter', fact: 'A trigger needs a number: “SpO₂ under 92%” gets reported; “if it looks low” may not.', rare: true }] },
    { id: 'walk', tags: ['mobility'], who: 'Walking a stable client is AP work. Interpreting dizziness is not, so it comes back to you.', room: '1', title: 'Walk Mr. Lee, post-op day 1', icon: '🚶', client: 'Stable vital signs this morning, first walk since surgery', kind: 'mobility', mins: 2, scope: ['AP', 'LPN', 'RN'],
      chips: [{ id: 'dizzy', text: 'he feels dizzy or lightheaded' }, { id: 'shoes', text: 'he wants his own slippers' }, { id: 'news', text: 'he asks about the news' }], near: { id: 'tired', text: 'he says he’s a bit tired' },
      log: ['Gait belt on, started down the hall.', 'Halfway down the hall he said he felt dizzy.'],
      event: { ask: 'dizzy', said: 'He felt dizzy halfway down the hall, so I sat him down and came to get you.', missed: 'He went a bit wobbly, but I caught him and got him back to bed.',
        need: ['assess'], bad: ['recheck', 'reassign'], why: 'Dizziness on a first walk can mean orthostatic hypotension. The RN assesses (including lying and standing BP) before anyone walks him again.' },
      items: [{ id: 'belt', icon: '🎗️', name: 'Gait belt', fact: 'Walking a stable client is delegable. Tell the AP what to stop for and report.' }, { id: 'map', icon: '🗺️', name: 'Hallway rest-stop map', fact: 'A good handoff says when to stop: “if he’s dizzy, sit him down and call me.”', rare: true }] },
    { id: 'feed', tags: ['airway'], who: 'Feeding a client with no swallowing problems is AP work. A client who coughs or chokes needs RN assessment.', room: '4', title: 'Help Mr. Diaz with lunch', icon: '🍲', client: 'Stable, no known swallowing problems', kind: 'care', mins: 3, scope: ['AP', 'LPN', 'RN'],
      chips: [{ id: 'cough', text: 'he coughs or chokes while eating' }, { id: 'salt', text: 'he wants more salt' }, { id: 'eat', text: 'he eats less than half' }], near: { id: 'slow', text: 'he eats slowly' },
      log: ['Sat him upright and set up his tray.', 'He coughed on his tea, twice.'],
      event: { ask: 'cough', said: 'He coughed on his tea twice, so I stopped and kept him sitting up.', missed: 'He coughed a lot on his tea, but he finished it.',
        need: ['hold', 'assess'], bad: ['recheck', 'reassign'], why: 'Coughing while eating can mean aspiration. Hold food and drink and assess; changing the diet needs the provider or a swallow assessment, not the AP.' },
      items: [{ id: 'cup', icon: '🥤', name: 'Two-handled cup', fact: 'Feeding help is delegable for clients without swallowing problems.' }, { id: 'pillow', icon: '🛏️', name: 'Upright-wedge pillow', fact: 'Upright positioning for meals; report coughing or choking right away.', rare: true }] },
    { id: 'io', tags: ['fluids', 'renal'], who: 'Measuring intake and output is AP work. Deciding whether low output matters is the RN’s job.', room: '5', title: 'Intake and output, Rm 5', icon: '🧪', client: 'Stable, has a urinary catheter', kind: 'care', mins: 2, scope: ['AP', 'LPN', 'RN'],
      chips: [{ id: 'uo', text: 'urine output is under 30 mL an hour' }, { id: 'color', text: 'the bag needs a new label' }, { id: 'drink', text: 'she asks for juice' }], near: { id: 'dark', text: 'the urine looks a bit dark' },
      log: ['Emptied and measured the bag.', 'Only 20 mL an hour for the last two hours.'],
      event: { ask: 'uo', said: 'Her output was 20 mL an hour for the last two hours. Thought you should know now.', missed: 'Total output today was a bit low. It’s on the sheet.',
        need: ['assess', 'notify'], bad: ['recheck'], why: 'Under 30 mL an hour is a reportable finding: assess the client and notify the provider. Waiting to the end of shift delays it.' },
      items: [{ id: 'cyl', icon: '📏', name: 'Graduated cylinder', fact: 'Measuring intake and output is delegable; you decide what number gets reported.' }, { id: 'clip', icon: '📋', name: 'Hourly I&O clipboard', fact: 'Give a number to report: “under 30 mL an hour.”', rare: true }] },
    { id: 'meds', tags: ['meds', 'pulse'], who: 'Scheduled oral meds for a stable client go to the LPN. APs never give medications.', room: '8', title: '09:00 oral meds, Rm 8', icon: '💊', client: 'Stable, scheduled metoprolol', kind: 'meds', mins: 4, scope: ['LPN', 'RN'],
      chips: [{ id: 'hr', text: 'his heart rate is under 60 before the metoprolol' }, { id: 'cup', text: 'he wants a different cup' }, { id: 'nap', text: 'he’s napping' }], near: { id: 'hr100', text: 'his heart rate is over 100' },
      log: ['Checked his ID and the MAR.', 'Apical pulse 54 before the metoprolol.'],
      event: { ask: 'hr', said: 'His apical pulse was 54, so I held the metoprolol. What do you want me to do?', missed: 'Gave all his 09:00 meds. Pulse was 54, I think.',
        need: ['assess', 'notify'], bad: ['recheck', 'reassign'], why: 'A beta blocker with HR under 60 is usually held, then the RN assesses and calls the provider. Give the LPN the hold parameter before the med pass.' },
      items: [{ id: 'cup2', icon: '🥛', name: 'Med cup stack', fact: 'Scheduled oral meds for a stable client can go to the LPN, never to the AP.' }, { id: 'steth', icon: '🎧', name: 'Maya’s stethoscope', fact: 'Give hold parameters with the med: “HR under 60, hold and tell me.”', rare: true }] },
    { id: 'teach', tags: ['teaching'], who: 'Reinforcing teaching the RN started is LPN work. First teaching and evaluating learning stay with the RN.', room: '6', title: 'Reinforce insulin pen teaching, Rm 6', icon: '📖', client: 'You taught him yesterday; going home tomorrow', kind: 'teaching', mins: 4, scope: ['LPN', 'RN'],
      chips: [{ id: 'tb', text: 'he can’t teach back the steps' }, { id: 'pen', text: 'he likes the blue pen' }, { id: 'fam', text: 'his daughter visits' }], near: { id: 'q', text: 'he has questions' },
      log: ['Went over the pen steps with his sketch.', 'He couldn’t show me how to prime the pen.'],
      event: { ask: 'tb', said: 'He couldn’t teach back how to prime the pen. I stopped there so you could see him.', missed: 'We went through it. He seemed unsure, but he’s going home tomorrow anyway.',
        need: ['teach'], bad: ['recheck', 'reassign'], why: 'The LPN reinforces teaching; when teach-back fails, the RN evaluates the learning and changes the plan.' },
      items: [{ id: 'sketch', icon: '✏️', name: 'Ken’s pen sketch', fact: 'LPNs reinforce teaching the RN started. First teaching stays with the RN.' }, { id: 'demo', icon: '💉', name: 'Practice pen', fact: 'Ask for a teach-back trigger: “if he can’t show me the steps, stop and tell me.”', rare: true }] },
    // two-person task
    { id: 'turn', tags: [], who: 'Repositioning a stable client is AP work, and two people make it safer for the client and the staff.', room: '10', title: 'Reposition Mrs. Bell (two people)', icon: '🔄', client: 'Stable, bed-bound, at risk for pressure injury', kind: 'care', mins: 3, scope: ['AP', 'LPN', 'RN'], pair: true,
      chips: [{ id: 'red', text: 'you see redness that doesn’t fade when pressed' }, { id: 'blinds', text: 'she wants the blinds open' }, { id: 'pillowc', text: 'her pillowcase needs changing' }], near: { id: 'warm', text: 'her room feels warm' },
      log: ['Two of us turned her onto her left side.', 'Red patch on her sacrum that didn’t fade when pressed.'],
      event: { ask: 'red', said: 'There’s a red patch on her sacrum that didn’t fade when we pressed it. We left her off it.', missed: 'Turned her. Her bottom looked a bit red.',
        need: ['assess'], bad: ['recheck', 'reassign'], why: 'Non-blanching redness can be an early pressure injury. The RN assesses the skin and updates the plan.' },
      items: [{ id: 'sheet', icon: '🧺', name: 'Slide sheet', fact: 'Repositioning a stable client is delegable; ask staff to report skin that stays red.' }, { id: 'wedge', icon: '📐', name: '30° wedge', fact: 'Off-load pressure points; non-blanching redness goes to the RN.', rare: true }] },
    // rank 3: stability judgment — same kind of task, but the vital signs decide
    { id: 'walkTan', tags: ['mobility'], who: 'A falling BP and a fast heart rate mean he isn’t stable. This one needed you (RN) before any walk.', room: '11', title: 'Walk Mr. Tan, post-op day 1', icon: '🚶', client: 'BP 92/58 (was 128/80) · HR 112 · “I feel weak”', kind: 'mobility', mins: 2, scope: ['RN'], judge: true, unstable: true,
      unsafe: 'Walked him to the door and he nearly fainted. I got him back to bed. BP 84/50 now.', rnText: 'You check him first: his BP and heart rate have changed, so no walk yet. You assess and call the provider.',
      why: 'Delegation needs a stable, predictable client. A falling BP and a fast heart rate after surgery mean the RN assesses first.',
      items: [{ id: 'trend', icon: '📉', name: 'Vital-sign trend card', fact: 'Same task, different client: compare today’s vital signs with the baseline before you delegate.' }] },
    { id: 'walkOm', tags: ['mobility'], who: 'A stable trend and a predictable client: an AP can walk her.', room: '12', title: 'Walk Mrs. Omar, post-op day 2', icon: '🚶', client: 'BP 124/78 (baseline 126/80) · HR 76 · walked twice yesterday', kind: 'mobility', mins: 2, scope: ['AP', 'LPN', 'RN'], judge: true,
      chips: [{ id: 'dizzy', text: 'she feels dizzy or lightheaded' }, { id: 'music', text: 'she wants her music' }, { id: 'call', text: 'her son calls' }], near: { id: 'tired', text: 'she says she’s a bit tired' },
      log: ['Gait belt on, two laps of the hall.', 'No dizziness, steady the whole way.'],
      items: [{ id: 'steps', icon: '👟', name: 'Step counter', fact: 'Stable trend, predictable client: a walk is a good task to delegate.' }] },
    { id: 'cp', tags: ['chest'], who: 'New chest pain is an unstable change. This one needed you (RN): assessment is never delegated.', room: '7', title: 'New chest pain, Rm 7', icon: '❤️', client: '“It feels heavy.” Started 5 minutes ago', kind: 'rn', mins: 2, scope: ['RN'],
      rnText: 'You go yourself: ECG within 10 minutes, vital signs, and you notify the provider.',
      items: [{ id: 'ecg', icon: '📈', name: 'ECG electrode pack', fact: 'New chest pain is an unstable change: the RN assesses, never delegated.' }] },
    { id: 'adm', tags: [], who: 'The admission assessment needed you (RN). An AP can help with the room and vital signs after you’ve seen her.', room: '2', title: 'Admit a new client, Rm 2', icon: '🛏️', client: 'Arriving from the ER', kind: 'rn', mins: 2, scope: ['RN'],
      rnText: 'You do the admission assessment. Your AP can get the room ready and take the first vital signs once you’ve seen her.',
      items: [{ id: 'band', icon: '🏷️', name: 'ID band printer', fact: 'Admission assessment is RN work.' }] },
    { id: 'first', tags: ['teaching'], who: 'First teaching needed you (RN). An LPN can reinforce it later.', room: '9', title: 'First teaching: new anticoagulant, Rm 9', icon: '🗣️', client: 'Starting today', kind: 'rn', mins: 2, scope: ['RN'],
      rnText: 'You teach it yourself the first time. Later, an LPN can reinforce it.',
      items: [{ id: 'leaf', icon: '📄', name: 'Bleeding-signs leaflet', fact: 'First teaching stays with the RN; reinforcement can be delegated to an LPN.' }] }
  ];
  var RECIPES = [
    { id: 'fall', icon: '🛡️', name: 'Fall-prevention kit', needs: ['belt', 'cuff'], fact: 'Before a delegated walk: a recent BP, a gait belt, and a clear “stop and call me if…”.' },
    { id: 'skin', icon: '🩹', name: 'Skin-check kit', needs: ['sheet', 'cyl'], fact: 'Turning and I&O are delegable; non-blanching redness and low output come back to you.' },
    { id: 'medpass', icon: '🧰', name: 'Med-pass kit', needs: ['cup2', 'sketch'], fact: 'LPN med pass and reinforcement go with hold parameters and a teach-back trigger.' },
    { id: 'rnbag', icon: '🎒', name: 'RN go-bag', needs: ['ecg', 'band'], fact: 'Chest pain and admissions are yours: assessment is never delegated.' }
  ];
  var SOURCES = 'ANA/NCSBN National Guidelines for Nursing Delegation (2019)';
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function ensure(st) { var s = clone(st); var c = s.comm = s.comm || {}; c.bond = c.bond || { joel: 0, rosa: 0, maya: 0, ken: 0 }; c.out = c.out || {}; c.done = c.done || {}; c.items = c.items || {}; c.kits = c.kits || {}; c.log = c.log || []; c.focus = c.focus || {}; c.sent = c.sent || {}; c.rankXp = c.rankXp || 0; return s; }
  function level(xp) { var l = 1; for (var i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i]) l = i + 1; return l; }
  var LEVELS = [0, 4, 10, 18, 30];
  function nextAt(xp) { var l = level(xp); return l >= LEVELS.length ? null : LEVELS[l]; }
  function rank(c) { var r = 1; for (var i = 0; i < RANKS.length; i++) if ((c.rankXp || 0) >= RANKS[i]) r = i + 1; return r; }
  function find(id) { return POOL.filter(function (p) { return p.id === id; })[0]; }
  function staff(id) { return STAFF.filter(function (p) { return p.id === id; })[0]; }
  function chipsFor(p, rk) { var a = (p.chips || []).slice(); if (rk >= 2 && p.near) a.splice(hash(p.id) % (a.length + 1), 0, p.near); return a; }
  // today's board, by rank: single-person delegable tasks, one two-person task, RN-only work; rank 3 adds a stability pair
  function board(day, rk) {
    rk = rk || 1;
    var sort = function (list, salt) { return list.slice().sort(function (a, b) { return hash(day + salt + a.id) - hash(day + salt + b.id); }); };
    var del = sort(POOL.filter(function (p) { return p.kind !== 'rn' && !p.pair && !p.judge; }), 'd'), rn = sort(POOL.filter(function (p) { return p.kind === 'rn'; }), 'r');
    var pairs = POOL.filter(function (p) { return p.pair; }), judges = POOL.filter(function (p) { return p.judge; });
    var list = rk >= 3 ? del.slice(0, 3).concat(pairs, judges, rn.slice(0, 1)) : del.slice(0, 3).concat(pairs, rn.slice(0, 2));
    return list.map(function (p) { return { id: p.id, ev: p.event ? (hash(day + '|ev|' + p.id) % 10) < 7 : false }; });
  }
  function busy(c, sid) { return Object.keys(c.out).some(function (k) { return c.out[k].who.indexOf(sid) >= 0; }); }
  function focusLeft(c, day) { return RN_FOCUS - (c.focus[day] || 0); }
  function tired(c, day, sid) { return ((c.sent[day] || {})[sid] || 0) >= TIRED_AFTER; }
  function minsFor(p, who, c, day) {
    var m = p.mins; who.forEach(function (w) { if (w === 'rn') return; var x = staff(w); if (x.likes === p.kind) m *= 0.75; if (x.slow === p.kind || x.slow === 'all') m *= 1.25; if (tired(c, day, w)) m *= 1.5; });
    return m;
  }
  // send: who is an array of staff ids, or ['rn']. brief: trigger chip ids (max 2)
  function send(st, day, cid, who, brief, now, gear) {
    var s = ensure(st), c = s.comm, p = find(cid), b = api.board(day, rank(c)).filter(function (x) { return x.id === cid; })[0];
    if (typeof who === 'string') who = [who];
    if (!p || !b) return { error: 'That commission isn’t on today’s board.' };
    if (c.out[cid] || (c.done[day] || {})[cid]) return { error: 'Someone already took that one.' };
    if (!who || !who.length) return { error: 'Choose who goes.' };
    if (who.indexOf('rn') >= 0) { if (who.length > 1) return { error: 'You go alone, or send your team.' }; if (focusLeft(c, day) <= 0) return { error: 'You’ve used your RN focus for today.' }; }
    else {
      for (var i = 0; i < who.length; i++) { if (!staff(who[i])) return { error: 'No such person.' }; if (busy(c, who[i])) return { error: staff(who[i]).name + ' is still out.' }; }
      if (p.pair && who.length < 2) return { error: 'This one needs two people.' };
      if (!p.pair && who.length > 1) return { error: 'One person is enough for this.' };
    }
    var roles = who.map(function (w) { return w === 'rn' ? 'RN' : staff(w).role; });
    var inScope = roles.every(function (r) { return p.scope.indexOf(r) >= 0; });
    var unsafeSend = p.unstable && who[0] !== 'rn';
    var m = inScope || unsafeSend ? minsFor(p, who, c, day) * SCALE : 1, at = now, back = now + m * 60000;
    var wasTired = who.filter(function (w) { return w !== 'rn' && tired(c, day, w); });
    if (who[0] === 'rn') c.focus[day] = (c.focus[day] || 0) + 1;
    else { c.sent[day] = c.sent[day] || {}; who.forEach(function (w) { c.sent[day][w] = (c.sent[day][w] || 0) + 1; }); }
    c.out[cid] = { who: who, brief: (brief || []).slice(0, 2), at: at, back: back, evAt: at + (back - at) * 0.5, day: day, ev: b.ev, inScope: inScope || unsafeSend, unsafe: unsafeSend, tired: wasTired, radio: null, gear: gear && (gear.cards.length || gear.sets.length) ? { cards: gear.cards, sets: gear.sets } : null };
    return { s: s };
  }
  // one radio call per commission while they're out: add a trigger. It only helps if it reaches them before the moment it matters.
  function radio(st, cid, chip, now) {
    var s = ensure(st), o = s.comm.out[cid]; if (!o) return { error: 'Nobody is out on that.' };
    if (o.who[0] === 'rn') return { error: 'You’re doing this one yourself.' };
    if (o.radio) return { error: 'You’ve already radioed about this one.' };
    if (now >= o.back) return { error: 'They’re already back.' };
    o.radio = { chip: chip, at: now, inTime: now < o.evAt }; return { s: s, inTime: o.radio.inTime };
  }
  function hurry(st, cid, now) { var s = ensure(st), o = s.comm.out[cid]; if (o) { o.back = Math.min(o.back, now == null ? o.at : now); } return s; }
  function briefed(o, p) { if (!p.event) return false; return o.brief.indexOf(p.event.ask) >= 0 || !!(o.radio && o.radio.inTime && o.radio.chip === p.event.ask); }
  function names(o) { return o.who[0] === 'rn' ? 'You' : o.who.map(function (w) { return staff(w).name; }).join(' and '); }
  // what comes back: a short timeline and what (if anything) needs you
  function report(c, cid) {
    var o = c.out[cid], p = find(cid); if (!o) return null;
    var name = names(o), roles = o.who.map(function (w) { return w === 'rn' ? 'RN' : staff(w).role; });
    var T = function (f) { return o.at + (o.back - o.at) * f; };
    if (!o.inScope) { var bad = roles.filter(function (r) { return p.scope.indexOf(r) < 0; })[0]; return { kind: 'bounce', name: name, lines: [{ at: T(0), text: '“' + p.title + ' isn’t mine to do under the unit rules. It’s back with you.”' }], why: bad + ': ' + CAN[bad] }; }
    if (o.unsafe) return { kind: 'unsafe', name: name, lines: [{ at: T(0), text: 'Started the walk.' }, { at: T(1), text: '“' + p.unsafe + '”' }], why: p.why };
    if (o.who[0] === 'rn') return { kind: p.kind === 'rn' || p.unstable ? 'rn' : 'rnTeam', name: 'You', lines: [{ at: T(1), text: p.kind === 'rn' || p.unstable ? p.rnText : 'You did it yourself. It went fine, but that was RN time your team could have saved you.' }] };
    var radioLine = o.radio ? [{ at: o.radio.at, text: '📻 You radioed: “tell me if ' + ((chipsFor(p, 3).filter(function (x) { return x.id === o.radio.chip; })[0] || {}).text || '…') + '.” ' + (o.radio.inTime ? 'Got it.' : 'It had already happened.') }] : [];
    var lines = [{ at: T(0), text: p.log[0] }].concat(radioLine);
    if (!o.ev) return { kind: 'routine', name: name, lines: lines.concat([{ at: T(1), text: p.judge ? p.log[1] : '“All done, nothing to report.”' }]).sort(by) };
    var evT = Math.max(Math.min(o.evAt, o.back), o.radio && o.radio.inTime ? o.radio.at + 1000 : 0);
    if (briefed(o, p)) return { kind: 'trigger', name: name, lines: lines.concat([{ at: evT, text: p.log[1] }, { at: evT + 60000, text: '⚡ “' + p.event.said + '”' }]).sort(by), need: p.event.need, why: p.event.why };
    return { kind: 'missed', name: name, lines: lines.concat([{ at: T(1), text: '“' + p.event.missed + '”' }]).sort(by), why: 'Nobody asked them to report it, so it waited until they were done. ' + p.event.why };
  }
  function by(a, b) { return a.at - b.at; }
  var ORDER = ['AP', 'LPN', 'RN'];
  // was the right person sent? best = the lowest level whose scope covers it (and the RN for anything unstable)
  function dispatch(p, who) {
    var roles = who.map(function (w) { return w === 'rn' ? 'RN' : staff(w).role; }), lowest = ORDER.filter(function (r) { return p.scope.indexOf(r) >= 0; })[0];
    var top = roles.reduce(function (m, r) { return ORDER.indexOf(r) > ORDER.indexOf(m) ? r : m; }, roles[0]);
    var v = roles.some(function (r) { return p.scope.indexOf(r) < 0; }) || (p.unstable && who[0] !== 'rn') ? 'wrong' : who[0] === 'rn' && lowest !== 'RN' ? 'rnTeam' : top === lowest ? 'best' : 'ok';
    return { verdict: v, best: lowest, text: p.who };
  }
  // grade a sequence of RN verbs against the event
  function grade(p, verbs) {
    var e = p.event, need = e.need.filter(function (v) { return verbs.indexOf(v) >= 0; }), bad = e.bad.filter(function (v) { return verbs.indexOf(v) >= 0; });
    var tip = verbs.indexOf('notify') >= 0 && verbs.indexOf('assess') >= 0 && verbs.indexOf('notify') < verbs.indexOf('assess') ? 'Assess before you call, so you have findings to report.' : null;
    var g = bad.length ? 'poor' : need.length === e.need.length ? 'good' : need.length ? 'partial' : 'poor';
    return { grade: g, missing: e.need.filter(function (v) { return verbs.indexOf(v) < 0; }), bad: bad, tip: tip };
  }
  // claim the return. verbs = your RN response when the report needs one.
  function claim(st, cid, now, verbs, day) {
    var s = ensure(st), c = s.comm, o = c.out[cid], p = find(cid);
    if (!o) return { error: 'Nobody is out on that.' }; if (now < o.back) return { error: 'Not back yet.' };
    var r = report(c, cid); verbs = (verbs || []).slice(0, 3);
    if (r.kind === 'trigger' && !verbs.length) return { error: 'Choose what you do first.' };
    var xp = 0, loot = [], g = null, rankUp = 0, caught = false;
    var staffIds = o.who[0] === 'rn' ? [] : o.who;
    var likes = staffIds.some(function (w) { return staff(w).likes === p.kind; });
    var lv = staffIds.reduce(function (m, w) { return Math.max(m, level(c.bond[w])); }, 0);
    var pairBonus = p.pair && staffIds.length === 2 && staffIds.some(function (w) { return staff(w).likes === p.kind; }) && staffIds.some(function (w) { return staff(w).likes !== p.kind; });
    var common = p.items.filter(function (i) { return !i.rare; }), rare = p.items.filter(function (i) { return i.rare; });
    var rareOK = function () { return rare.length && (likes || lv >= 3) && !o.tired.length; };
    if (r.kind === 'rn') { loot = common.slice(0, 1); rankUp = 1; }
    else if (r.kind === 'routine') { var bf = p.event ? briefed(o, p) : (o.brief.indexOf('dizzy') >= 0); xp = bf ? 2 : 1; if (likes) xp += 1; loot = common.slice(0, 1); if (bf) { rankUp = 1; if (rareOK()) loot = loot.concat(rare.slice(0, 1)); } }
    else if (r.kind === 'trigger') {
      g = grade(p, verbs); caught = !!(o.radio && o.radio.inTime && o.radio.chip === p.event.ask && o.brief.indexOf(p.event.ask) < 0);
      xp = g.grade === 'good' ? 3 : g.grade === 'partial' ? 2 : 1; if (likes) xp += 1; if (caught) xp += 1;
      loot = common.slice(0, 1); if (g.grade === 'good') { rankUp = 1; if (rareOK()) loot = loot.concat(rare.slice(0, 1)); }
    }
    var dsp0 = dispatch(p, o.who), good = dsp0.verdict === 'best' && (r.kind === 'rn' || (r.kind === 'routine' && bf) || (r.kind === 'trigger' && g && g.grade === 'good'));
    var gearRes = o.gear ? { cards: o.gear.cards, sets: o.gear.sets, good: good } : null;
    if (gearRes && good) {
      if (o.gear.cards.length) loot = loot.concat(common.slice(0, 1));
      // v0.41: refine rank no longer unlocks anything; the same call earns the same finds at every rank
      if (o.gear.sets.length && staffIds.length) xp += 1;
    }
    if (loot.length && staffIds.some(function (w) { return staff(w).extra; })) loot = loot.concat(common.slice(0, 1));
    if (pairBonus && loot.length) loot = loot.concat(common.slice(0, 1));
    var before = {}, levelUps = [];
    staffIds.forEach(function (w) { before[w] = c.bond[w]; c.bond[w] += xp; if (level(c.bond[w]) > level(before[w])) levelUps.push({ who: w, level: level(c.bond[w]) }); });
    var dsp = dispatch(p, o.who); if (dsp.verdict !== 'best') rankUp = 0;
    var rkBefore = rank(c); c.rankXp += rankUp; var rankedUp = rank(c) > rkBefore;
    var fresh = []; loot.forEach(function (i) { if (!c.items[i.id] && fresh.indexOf(i.id) < 0) fresh.push(i.id); c.items[i.id] = (c.items[i.id] || 0) + 1; });
    var d = o.day || day; c.done[d] = c.done[d] || {}; c.done[d][cid] = { who: o.who, kind: r.kind, grade: g ? g.grade : null };
    var res = { cid: cid, who: o.who, kind: r.kind, dispatch: dsp, gear: gearRes, tags: p.tags, asked: p.event ? briefed(o, p) : null, ask: p.event ? (chipsFor(p, 1).filter(function (x) { return x.id === p.event.ask; })[0] || {}).text : null, why: p.event ? p.event.why : (p.why || null), xp: xp, likes: likes, pairBonus: !!(pairBonus && loot.length), loot: loot.map(function (i) { return i.id; }), fresh: fresh, verbs: verbs, grade: g, caught: caught, levelUps: levelUps, rankedUp: rankedUp, rank: rank(c), tired: o.tired };
    c.log.push({ cid: cid, kind: r.kind, grade: res.grade && res.grade.grade, day: d }); delete c.out[cid];
    return { s: s, res: res, report: r };
  }
  function canCraft(c, k) { var R = RECIPES.filter(function (x) { return x.id === k; })[0]; return !!R && R.needs.every(function (n) { return (c.items[n] || 0) > 0; }); }
  function craft(st, k) { var s = ensure(st), c = s.comm, R = RECIPES.filter(function (x) { return x.id === k; })[0]; if (!R || !canCraft(c, k)) return { error: 'You don’t have the parts yet.' }; R.needs.forEach(function (n) { c.items[n] -= 1; }); c.kits[k] = (c.kits[k] || 0) + 1; return { s: s }; }
  var KIT_SHIELD = 15;
  function useKit(st, k) { var s = ensure(st), c = s.comm; if (!(c.kits[k] > 0)) return { error: 'You don’t have that kit.' }; c.kits[k] -= 1; return { s: s, shield: KIT_SHIELD }; }
  function item(id) { var f = null; POOL.forEach(function (p) { p.items.forEach(function (i) { if (i.id === id) f = i; }); }); return f; }
  function allItems() { var a = []; POOL.forEach(function (p) { p.items.forEach(function (i) { a.push(i); }); }); return a; }
  var api = { STAFF: STAFF, CAN: CAN, VERBS: VERBS, POOL: POOL, RECIPES: RECIPES, LEVELS: LEVELS, RANKS: RANKS, RANK_NAMES: RANK_NAMES, RN_FOCUS: RN_FOCUS, SCALE: SCALE, SOURCES: SOURCES, ensure: ensure, dispatch: dispatch, level: level, nextAt: nextAt, rank: rank, find: find, staff: staff, chipsFor: chipsFor, board: board, busy: busy, tired: tired, focusLeft: focusLeft, minsFor: minsFor, send: send, radio: radio, hurry: hurry, report: report, grade: grade, claim: claim, canCraft: canCraft, craft: craft, useKit: useKit, KIT_SHIELD: KIT_SHIELD, item: item, allItems: allItems };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.COMM = api; if (root.RELEASE && root.RELEASE.releaseComm) root.RELEASE.releaseComm(api); }
})(this);
