# NCLEX Shift · v0.54-R46.1 (Field Guide) · final

## R46.1 on top of R46.0
Built from the merged plan in Doc 08 (review folder): Claude's R46.1 mockup with the parts of Gemini's R46.1-G and R46.2-G worth keeping. Thanks to Gemini for the badge colours and pins, the twin drill idea, SIADH vs DI, and the kingdom scene art.

No card, case or artwork changed, and all 210 cards stay draft. The new clinical text (12 condition cards, 6 twin cards, 3 intent lines) is a **draft until E signs it off**, from open sources only (OpenRN CC BY 4.0, the 2024 hyperglycemic crises consensus report and open-access papers), with a source on every section. Backups from R43.6.2 onward still import; R46.0 can import an R46.1 backup (it drops only the badge style).

- **Field Guide (Map → Field Guide)**, between Charge nurse check and the 2026 Blueprint.
  - **13 kingdoms** by body system hold all 210 cards, each card in exactly one: Heart & Circulation, Brain & Nerves, Lungs & Airway, Glands & Hormones, Gut & Liver, Kidneys, Fluids & IV, Blood & Immunity, Surgery, Skin & Bones, Mothers & Newborns, Children, Mind, Medicines, Safety & Leadership (11 to 20 cards each). The ward's 8 beds are still the exam view.
  - **Kingdom scenes light up only from frames** (scene art adapted from Gemini's R46.2-G dioramas). Each kingdom has 4 places; a place's first star needs a share of the kingdom's cards Held (10%, 30%, 60%, all), the second half that many at Holo, the third that many at Holo. No currency, no idle income, no timers, no creatures, no fog.
  - **12 condition cards as 6 twin pairs:** DKA / HHS, left / right heart failure, SIADH / DI, ischemic / hemorrhagic stroke, placenta previa / abruption, croup / epiglottitis. Each card: What it is, Cues, First priority, Apart from its twin, Common trap, and Where the picture breaks where it matters, each with its source.
  - **Twin cards:** the tell-apart line, the pair side by side, the shared first steps, and **Tell them apart**: 5 cues, one at a time (one, the other, or both), with the reason after each. Answer orders differ by pair and no cue names its answer. Only the best score and the day are saved; the drill never changes frames, levels or the ladder.
- **Intent lines.** Three case questions (Fruity question 2, The bathroom scale question 2, Lunch tray question 2) show "If nothing changes" before the question. The line is part of the case, like the stem, never names an option (a test checks that no 3 words in a row match any option), so answers still count as given without help.
- **Shift event (Today).** One Safety & Leadership case question a day (Management of Care or Safety and Infection Control): questions due in review first, then spaced checks, then new ones. It opens as a one-question review with the same scoring, frames and Recall Queue as anywhere else; only the framing is new.
- **Badge style (Your nurse → Badge style).** From Gemini's R46.1-G: 5 colours, 4 emblem pins and an optional nameplate (24 characters, tags made plain). Looks only; ranks stay Benner's five stages.
- **New data:** `guide` inside main progress: `{ v: 1, twins: { pair: { best, d } }, shift: { d, k } }`, and `tint`, `pin`, `title` in `nurse`. Both travel in backups and are repaired at start.

### Final (from rc2)
- **Kingdom scenes stay in.** E chose to keep them in R46.1. Gemini is now improving their art, UI and effects (Doc 17); the rule that they light only from Held and Holo cards stays.
- **Shift event** takes the ward strip's place only when the board is quiet; the strip comes back once the event is done for the day.

### rc2 (from Gemini's audit, Docs 12–14, each fix checked by Claude)
- **Tell them apart:** keyboard focus now moves to the next thing to press at every step (the answers, Next cue, Again), instead of falling back to the page.
- **Nameplate:** Enter in the nameplate box saves it, like the Save button.
- **Shift event:** if today's question is withdrawn after you started it, a new one is picked; an event already done today stays hidden.
- **Clinical drafts:** the full 2024 potassium rule for DKA and HHS (below 3.5 hold insulin and replace; 3.5–5.0 add potassium to the fluids; above 5.0 none added; recheck 2 hours after insulin, then every 4); SIADH correction limits as the 2023 review gives them (about 10 mmol/L in the first 24 hours, US 10–12, then 8 a day, 6–8 for a high-risk client); previa's pain row softened to "Often painless (may have cramping)"; new "Where the picture breaks" for hemorrhagic stroke (subarachnoid headache) and croup (quieter can mean tiring), so all 12 cards have one; the croup source's title corrected ("Croup in the paediatric emergency department").

# Earlier: v0.54-R46.0 (Your nurse)

## R46.0 on top of R45.3
Final R46.0 merges Claude's build with the best of Gemini's independent R46.0-G (ward badge emblem, clipboard art, outlined stat cards, the lighter handoff note) and the fixes from both reviews (Docs 03, 05 and 06 in the review folder). Thanks to Gemini for the art and two careful reviews.

No clinical content, card, case or artwork changed. All 210 cards stay draft. Backups from R43.6.2 onward still import; older backups simply have no nurse record yet, and the level is rebuilt from the frames at start.

- **Your nurse** (Ward → Your nurse): level, rank, points, judgement stats, Train, the last charge nurse check and your hooks.
  - **Level and rank from frames only.** 1 point for each card or case question at Rare, 2 at Holo; Level = points ÷ 10, rounded down, + 1 (shown up to 100). Ranks use the names of Benner's five stages at Levels 1, 10, 25, 50 and 75, with a plain line that they are not a prediction of passing the NCLEX.
  - **A level, once reached, stays.** The highest level is saved (`nurse.peak`). If cards slip back after misses, the points go down and the page says how many slipped back; the level does not.
  - **Level up** sheet when a frame up reaches a new level (after the frame-up and bundle sheets, never during a check or training), with the ward badge. A case question is named by its case title. Holo wording follows the ladder: cards need a linked case question, case questions only the three-week gap.
- **Judgement stats.** The six clinical judgement steps, from case questions answered without help. Each shows Right now (the last answer was right) and Held (now Rare or Holo), with how many questions it rests on; under 3 answers shows a dash. A six-sided chart shows both, with every value also in text.
- **Weakest step.** Each step with 3 or more answers gets one score: the lower of Right now and Held among questions first answered a week or more ago (Right now alone until it has 3 such questions). New questions never make a step look weak, and a step whose old questions are held but whose new answers are going wrong still shows up.
- **Train · 5 questions.** 4 from the weakest step and 1 mixed in from the next weakest step (or, if no other step is ready, from the other steps in their usual order), at place 3, each from a different case. A saved training run shows a Resume card on Your nurse, and Train resumes it rather than starting over; a damaged saved run is cleared at start. Results are one list; open a question to see why. Order within a step: misses due in review, spaced checks due, seen but not yet Held, new, then Held; questions already answered today go last. The same progress always gives the same five: nothing is random. Training is saved like a check, so it survives closing the app, and it is never logged as a check. The results show how Right now moved and say Held only climbs after a week's gap.
- **Charge nurse check.** Exam Sprints are now the end-of-shift charge nurse check (same rules: live questions from all 8 areas, no hints, no Strategy Lens, results at the end), with "Exam Sprint" kept as a small subtitle. The report (areas always in blueprint order): calls right, points with partial credit, one line from the charge nurse written from the results the same way every time, results by judgement step and by exam area, and Train for the weakest step.
- **Fix:** a bed with one bundle now reads "0 of 1 bundle".
- **New data:** `nurse` inside main progress: `{ v: 1, peak }`. It travels in backups and is repaired at start.

# Earlier: v0.54-R45.3 (Care bundles)

## R45.3 on top of R45.2.1
No clinical content, card, case or artwork changed. All 210 cards stay draft. Backups from R43.6.2 onward still import.

- **Care bundles.** Each bed's cards sit in small bundles of 2 to 6 linked topics: 55 bundles in all (bundles.js). The grouping is E's reviewed draft of 18 Dec 2026: Claude's draft, Gemini's 27 changes, and the two mass-casualty triage cards moved to Safety and Infection Prevention and Control. It stays draft metadata for E to correct.
  - A bundle is complete when every card in it is Held (Rare or Holo) at the same time. Completing it restores one fixture in that bed's bay (an IV pole, a med cart), once, with a short "Bundle complete" sheet after the Frame up sheet.
  - A restored fixture stays. If a card slips back after a miss, the bundle shows it ("1 slipped back"), and the card's question is already in the Recall Queue. Nothing is taken away.
  - When every bundle in a bed has been restored, the bed is full and its blind goes up.
  - Bundles only read the ladder; they never move a card. Bundles already complete when you update are restored quietly, with no sheet.
- **Bed bay** (Readiness Board, tap a bed's bundles line): the bay picture, every fixture with its state, every bundle with one square per card coloured by frame, and "Review the closest bundle".
- **Bundle** page: the cards with their frames and next steps, the draft "why they're linked" line, and "Review what can move today": only questions due or able to move up today.
- **This week on the ward** (Readiness Board): answers per bed, Monday to today, and the closest bundle in each quiet bed, with "Review 5 from quiet beds" (taken from each quiet bed in turn). Nothing is lost in a quiet bed.
- **Beds:** 14 cards change bed to match the reviewed grouping (restraints, falls, fire, incident reports and mass-casualty triage to Safety and Infection; lithium, serotonin syndrome vs NMS and antipsychotic effects to Pharmacology; acute pregnancy and postpartum complications and major burns to Physiological Adaptation). Their frames are unchanged; the Readiness Board's bed totals move with them. Health Promotion now holds only 2 cards, a content gap to fill.
- **New data:** `ward` inside main progress (restored bundles and full beds, with dates), and answers per bed in each day of the ladder's log (`ar`). Both travel in backups and are repaired at start. Answers from before this update aren't split by bed, and the board says so.

# Earlier: v0.54-R45.2.1 (audit fixes)

## R45.2.1 on top of R45.2
Fixes from an independent audit (Gemini, 18 Dec 2026), each checked against the code and covered by a regression test. No clinical content, card, case or artwork changed; all 210 cards stay draft; backups import as before.

- **Pocket notes:** a "Not yet" note whose question is waiting in today's review still comes back that day, once the question is answered, but no longer takes one of the day's 5 places. A returned note for a card round that is no longer in the app is dropped instead of holding a place forever.
- **Saved data:** pocket and hook data of the wrong shape is read as repaired everywhere, not only at start.
- **Hooks:** deleting a hook also drops its open one-week check, so "Do hooks help you?" counts only questions that had a hook. The 120-character limit counts characters, so an emoji is never cut in half. "Did it help?" is never counted on the day a hook was written.
- **Saving:** every hook change (save, delete, check, did it help, opening it as a hint) now says so when the browser could not save it.
- **Phone:** "It helped", "Not this time", "Show my hook" and "Write your own hook" are at least 44 px tall. Show the note moves focus to the answer for VoiceOver. In OLED, My hooks' comparison boxes use the dark theme, and they stack on screens under 360 px.
- **Tests:** the sprint check that failed now and then counted answers the app had refused (items that need two boxes, or one in every column). It now fills those items properly and counts only accepted answers.

# Earlier: v0.54-R45.2 (Pocket notes and memory hooks)

## R45.2 on top of R45.1
No clinical content, card, case or artwork changed. All 210 cards stay draft. Backups from R43.6.2 onward still import; R45.1 backups simply have no hooks yet.

- **Pocket notes (Today, under the hero).** About 5 a day, picked once each morning from cards you have already met.
  - Recall first: the note shows only the question. Say a full answer in your head, then tap Show the note to see the answer, the card's own hook, your hook if you wrote one, and the source.
  - **Knew it / Not yet are your own ratings.** They never move a frame and never count as an answer. Frames still move only through real questions.
  - **Not yet** brings the note back tomorrow and puts the card's question in your next review ("You said Not yet on its pocket note"). It is not counted as a miss.
  - A note never gives away a question that is waiting in today's review, or the round on the Today card: that note waits until the question is answered.
  - Notes you knew rest 3 days before they can come back. Notes with your hook come first, then the ones you have not seen longest, lower frames first.
- **Hook slot: your own memory hooks.** One hook per fact (one card round), up to 120 characters.
  - After a miss in review, an optional "Write your own hook" box sits under the feedback, naming the one fact it belongs to. You can also write or edit one from a pocket note, the Today card or My hooks.
  - It shows **after** you answer that question next time, and on its pocket note, with "Did it help this time?" (once a day).
  - **Show my hook** before answering is a hint: that answer counts as Seen only (in review, a right answer repeats its gap; on the Today card it is not a first-try round).
  - It stays a **draft** until you check it side by side with the card (My hooks > Matches: mark checked). Editing a checked hook makes it a draft again. Hooks never earn points.
- **My hooks** (More > My hooks): every hook with its card's frame, drafts first, how often it helped, and **Do hooks help you?**: a week after writing a hook, how often those questions were right without help, against questions you missed without writing one, a week after the miss. This is the check the four-week test uses.
- **New data** saved as `pocket` inside main progress (so it travels in backups): today's notes and ratings, notes due back, hooks, the one-week checks and their totals, and today's hint list. Damaged entries are repaired at start, never fatal. The Recall Queue has one new reason, "self" (older builds read it as a miss).

---

# Earlier: v0.54-R45.1 (Return and review)

## R45.1 on top of R45.0
No clinical content, card, case or artwork changed. All 210 cards stay draft. Backups from R43.6.2 onward still import, and R45.0 backups bring their frames and history across.

- **Night chest (Today).** One lamp goes in for every answer you got right without help. The next day the chest sits above the hero ("9 lamps went in overnight").
  - Opening it shows today's round: spaced checks, missed questions, second looks, and which cards could frame up today. A one-line note from Mara, the night nurse, points to the best place to start.
  - It holds no new facts and nothing random. It only opens reviews that are already due, inside your daily limit.
  - It never expires: unopened days add up ("since you last opened it"), and a day with no answers adds nothing and costs nothing.
- **Weekly Shift Report** (Ward > Shift Report; on Today from Monday until you open it). Covers this week so far or last week:
  - Days on the ward, with no streak.
  - Moved up by frame, and what slipped back after a miss, with a button to review those.
  - The dimmest beds, with change.
  - Can you trust "Sure"? How often your Sure and Not sure answers were right, and where confident errors cluster.
  - Judgement steps, with change.
  - An optional focus for the week. With a focus set, the Readiness Board's bed button reviews from that bed; drop it any day.
- **How change is measured:** the first time you open the app each week, it keeps a picture of your beds and judgement steps. Changes compare against that. In the first week after updating, the report shows totals without changes.
- **New data** saved inside `ready` (so it travels in backups): answers and unaided rights per day, sure/not-sure results, what slipped, the chest's last opening, weekly pictures, and the focus.

---

# Earlier: v0.54-R45.0 (Readiness core)

## R45.0 on top of R44.4
No clinical content, card, case or artwork changed. All 210 cards stay draft. Backups from R43.6.2 onward still import.

- **Card frames.** Each of the 210 cards and each of the 291 case questions (501 items) has a frame for its step on a five-step ladder:
  New → **Common** (Seen) → **Uncommon** (Learned) → **Rare** (Held) → **Holo** (Locked in).
  - Uncommon: right once without a hint.
  - Rare: right without a hint again, 7 or more days after the first unaided right answer.
  - Holo: right without a hint 21 or more days after it. A card also needs one linked case question right without a hint.
  - Only answers without help count. The Strategy Lens, Tired Rescue's Reveal Answer, and a right answer after a miss on the same round count as Seen, never more. Same-day second looks in the review don't count.
  - A miss restarts the clock. Anything once Learned stays at least Uncommon. Nothing is random, nothing is sold.
- **Spaced checks.** When an item can move up today, it joins the daily review after your missed questions, inside the same daily limit. Open misses stay with the Recall Queue and are never doubled up. A card that only lacks its case question is checked with one linked case question.
- **Today bar.** The hero shows one tick per review in your daily limit ("Today 4 of 12"), the ladder bar in frame colours with this week's rise, and a link to the Readiness Board. The Today card's border shows its frame and says what moves it up next.
- **Frame up.** When an answer lifts an item to Rare or Holo, a sheet shows the dates that earned it, the four-step track, what the next frame needs and how its bed changed. During a Focus Sprint it waits until the sprint ends, so sprint feedback stays at the end.
- **Readiness Board** (Ward > Readiness Board, or tap the ladder bar): the ladder totals, how each frame is earned, 8 beds (one per 2026 client-need area, biggest exam share first) whose lamps brighten with the share at Rare or Holo, "Review 5 from the dimmest bed", and judgement steps by NCJMM step.
- **First open after the update:** earlier answers become Seen or Learned. Their dates aren't known, so the spacing clock starts that day; nothing starts above Uncommon.
- **Draft mapping for review:** which exam area each card belongs to (by its system line) and which case files count as its topic (by registry branch) live in `ready.js` (`CARD_AREA`, `CARD_BRANCH`). Case questions use their case's client need.
- Saved inside main progress as `ready`, so it travels in backups. New file: `ready.js`.

## Put it on your iPhone
See the R44.4 section below. To update the live site, upload this version's files over the old ones; the app shows **A new version is ready · Update** and your progress stays.

---

# Earlier: v0.54-R44.4 (iPhone and offline app)

## R44.4 on top of R44.3
No clinical content, card, case or artwork changed. All 210 cards stay draft. Saved data and backups are unchanged.

- **Opened from a web address,** the app saves all of itself on the device (every card picture included). After that first open it works with no connection, and it can go on the Home Screen as an app.
- **Opened from a file,** as on Android or a computer, nothing changes: it works offline as before.
- **On iPhone,** backups, problem reports and widget pictures go through the Share sheet. Choose Save to Files. Import still uses Import JSON backup.
- **More > Backup & Settings** has a new row, Offline & Home Screen. It says whether the offline copy is complete, how to add the app to the Home Screen, and when a new version is ready (Update).
- New files: `offline.js`, `sw.js` (the offline copy and its list of files), `manifest.webmanifest`, `icons/`.

## Put it on your iPhone
An iPhone can't run the app from a downloaded folder, so the folder has to be at a web address once. Any static host works. Two free ways:

**GitHub Pages** (keeps the same address for good)
1. Make a free GitHub account, then a new public repository, for example `nclex-shift`.
2. Upload every file and the `icons` folder from this ZIP (Add file > Upload files), then commit.
3. Settings > Pages > Deploy from a branch > `main` / root > Save. After a minute the address is `https://YOUR-NAME.github.io/nclex-shift/`.

**Netlify Drop** (from a computer): drag the unzipped folder onto app.netlify.com/drop and keep the site in a free account.

Then, on the iPhone:
1. Open the address in **Safari**, with a connection.
2. Wait for More > Backup & Settings to say **Works offline. All … files are saved**.
3. Tap **Share > Add to Home Screen**, then open NCLEX Shift from the new icon. Use the icon from now on.
4. To bring progress from another device: there, Export JSON backup. Here, Import JSON backup.

Android: open the same address in Chrome and tap Install (or keep using the folder).

**Keep in mind**
- Progress is kept per web address and per browser. A new address, or Safari versus the Home Screen icon, starts empty, so move progress with a backup.
- Anyone with the address can open the app. Your progress never leaves your device.
- To update: upload the new version's files to the same place. The app shows **A new version is ready · Update**. Your progress stays.
- Deleting the Home Screen app or clearing Safari website data erases progress. Export backups now and then.

---

# Earlier: v0.54-R44.3 (Shorter Today)

## R44.3 shorter Today (on top of R44.2)
No clinical content, card, case or artwork changed. All 210 cards stay draft. Saved data and backups are unchanged.

- **Today** is one main action, one card and one ward strip. A one-line backup reminder appears only when a backup is due.
- **More** is a new fifth tab with three pages. **Plan:** quick question round, today's Case Files, week, exam plan. **Study Space:** lamp, Tired Rescue, shortcuts, companions. **Backup & Settings:** backups, preferences, reset.
- **Already had a home,** so no longer repeated on Today: the station board (Ward) and Pearls (Play).
- **Card options** on the card holds All Topics, Save Widget PNG, Copy Notes and Reset.
- **Builder tools** are one switch in Settings, off by default: pilot check, test clock, pilot counts and problem reports. Reports can be read and exported again. If the test clock is ahead, Plan and Settings say so and offer to set it back.
- **Tutorial** has four stops, and each one points at something on the screen. Changing tabs starts at the top of the page.

---

# Earlier: v0.54-R44.2 (Recall Queue)

## R44.2 shared Recall Queue (on top of R44.1)
No clinical content, card, case or artwork changed. All 210 cards stay draft. One new file: `recall.js`.

- **What enters:** a missed card round, case question, sprint question or commission. Partly right counts as a miss. "Right, but not sure" enters at the 3-day gap.
- **When it returns:** after 1, 3, 8, 15 and 30 days. A miss starts again at 1. Five right answers on five different days repair it. Same-day repeats and early right answers never count.
- **Daily limit:** 5, 12 (default) or 20, or just 3 when tired. Skipped days never raise it. With an exam date set, gaps shrink to a third of the days left.
- **Inside a review:** a missed question gets one second look after three others. It still returns tomorrow.
- **Earlier misses carry over** on first open: card rounds, blind spots and commission errors already on record become due, paced by the limit.
- **Where it lives:** `recall` inside main progress. Backup schema stays 3, so older backups import here, and R44.1 can still open an R44.2 backup (it ignores the queue).
- **Replaces** the Blind Spots page. Questions flagged as unclear are still listed at the bottom.
- **Handoff questions** ("You objected. Now finish the objection.") now show the handoff line in sprints and reviews.
- **Right/wrong labels** on single-answer and select-all feedback are no longer cut off at the screen edge.
- **Not merged yet:** Pearls, Binder and Memory Wall keep their own dates. Quick Question Round keeps its own debrief.

---

# Earlier: v0.54-R44.1 (Phone fixes)

## R44.1 phone fixes (on top of R44.0)
No clinical content, card, case or artwork changed. All 210 cards stay draft.

1. **Bottom dock.** The four tabs sit at the bottom of the phone screen. The header scrolls away and no longer covers the theme buttons.
2. **Working themes.** All five are reachable, and each one tells the browser whether it is light or dark. Switching mid-question keeps your picks.
3. **Readable OLED.** Arcade, cards, commissions, pearls and cases were checked for text contrast.
4. **Closed cases count** in the lamp and in backup summaries. Orientation files are not counted.
5. **5-item sprint** starts 5 questions.
6. **Full reset** clears study and card progress. Theme, saved snapshot and recovery copies stay.
7. **Sprints are saved** after every answer, and reopen where you left off.

---

# Earlier: v0.54-R44.0 (Hotfix)

## R44.0 hotfix (on top of R43.6.2)
Five repairs only. No clinical content, card, case, artwork or styling changed. All 210 cards stay draft.

1. **Pearl answers save.** "I had it" and "Not yet" now record and schedule the pearl. A miss says it comes back tomorrow.
2. **Today no longer goes blank** once a pearl is kept (the Pearls page had the same crash).
3. **Restore snapshot sticks.** The next tap no longer brings the old state back.
4. **Older backups import** after a card has been edited. Finished rounds are kept; first-try credit on edited cards is reset. Damaged files are still refused.
5. **Unreadable saved data is copied aside** before the app starts fresh. Download it from Data safety & backups on Today.

Changed files: `app.js`, `engine.js`, `backup.js`, plus version labels in `release.js`, `hy_cards.js`, `index.html` and this README.

---

# Earlier notes: v0.54-R43 (Unified Consensus Build)

This build consolidates the agreed recommendations from **Gemini**, **Claude**, and **ChatGPT** on top of the untouched `v0.52` clinical bank (58 Case Files, 348 items: 291 live, 48 draft, 9 withdrawn).

## How to Run
- **Browser (`file://` or local server):** Open `index.html` directly in Safari/Chrome/Firefox, or run `python3 -m http.server 8000` in this folder and visit `http://localhost:8000`. Plain `<script>` tags are used (no ES module CORS issues on `file://`).
- **Automated Tests (Node 18+):**
  ```bash
  for f in test.js pearls_test.js registry_test.js comm_test.js shortcut_test.js corrections_test.js connection_test.js release_test.js tags_test.js tier4_test.js validate_cases.js backup_test.js sprints_test.js tier4_render_test.js; do node "$f" || exit 1; done
  ```

## What Changed from v0.52

### Hard-Deleted Dead Systems (code removed, not hidden behind flags)
- `realm.js` (Realms & blood-drop coins)
- `dungeon.js` (Cardiac Mire dungeon)
- `gear.js` (Gear & Refine Forge)
- `boss.js` (Weekly Boss)
- `habit.js` (Habit streak)
- `planner.js` (Shift Planner)
- `deleg.js` (Old Delegation board)
- `feed.js` (Break Room Feed; confidence-calibration logic moved into `sprints.js`)

### Modular Split (replacing the 367 KB `index.html` monolith)
- `index.html` (~1.7 KB) — semantic HTML5 shell with 3-tab mobile navigation (`Shift` / `Recall` / `Exam`, plus hidden `Review` in Reviewer mode)
- `styles.css` (~42.9 KB) — cleaned stylesheet + `@media print` for Cartolina Memory Wall
- `app.js` (~204 KB) — cleaned application shell with zero dead-module references
- `backup.js` (~7 KB) — Data Safety Hub logic
- `sprints.js` (~8.9 KB) — Focus Sprints, Cue-First helper, 2026 Blueprint Coverage, Blind-Spot Queue, Pilot Open Logger

### High-Value Additions (3-Way Consensus)
1. **Data Safety Hub (`backup.js`):** Versioned JSON export (`schemaVersion: 2`), verified import with dry-run preview & automatic pre-restore snapshot, malformed-JSON rejection leaving existing state intact, 1-tap pre-pilot snapshot, and dismissible 7-day backup reminder.
2. **3-Tab Mobile Shell (`Shift` / `Recall` / `Exam`):** 1-tap primary CTA above the fold on `Shift`.
3. **Optional Learner-Paced Cue-First Reveal:** Offered on suitable Case File stems (`single`, `sata`, `selectN`, `dyad`, `ordered`, `calc`); automatically skipped on matrices, highlights, and Exam Sprints.
4. **Exam-Condition Focus Sprints (`sprints.js`):** 10- or 15-item interleaved mixed-Client-Needs live practice sets, zero animations/hints, delayed end-of-set feedback.
5. **Honest 2026 Blueprint Coverage:** Live bank coverage vs. official 2026–2029 NCSBN RN Test Plan (`CN-PPT` 11% under 13–19%, `CN-PSY` 10.3% ok 6–12%, `CN-MOC` 10.3% under 15–21%); explicitly labeled bank coverage, never pass prediction.
6. **Blind-Spot Confidence Queue:** Surfaces `"Sure & Wrong"`, `"Flagged ambiguous"`, and `"Unsure & Right"` items with 1-tap case revisit.
7. **Upgraded Existing Memory Wall (`st.wall`):** Keeps `wall()`, adds 1-tap Pin from Pearls & Proof A, optional own-word `"Connects to..."` field, and dated Print Cartolina layout.
8. **Voluntary vs. Review/Testing Open Logger:** 1-tap session tag + mode-switch logger so builder/reviewer opens never inflate voluntary-return pilot counts.
9. **Proof A Guard & Rendered-Text Tier 4 Test (`tier4_render_test.js`):** Proof A is guarded by `LEARNER` in both `connPanel()` and `connView()`, Mr. Ortiz is labeled *"Delayed practice"*, and `tier4_render_test.js` verifies 0 Tier 4 citation leaks across 8,053 learner-rendered strings.

### Kept Frozen As-Is for the 14-Day Pilot
- All 58 Case Files (348 items, 13 NGN item types), `engine.js`, `release.js`, `corrections.js`, `shortcut_check.js`, `tags.js`, `registry.js`, `crosswalk.csv`, `orientation.js`, `skills.js`, `commissions.js`, `pearls.js`, `pearl_text.js`, `pearl_approve.js`, Body Atlas, and skippable oyster reveal.

### Verification Note
- All 14 Node unit/validation suites pass (`node --check` + 3,264+ automated assertions + 8,053 rendered learner strings checked for Tier 4 leaks).
- Browser end-to-end tests (Playwright / iPhone Safari) were **not** executed in this sandbox because Playwright is not installed here; run a quick manual smoke pass on iPhone Safari / desktop Chrome before starting the 14-day pilot.
