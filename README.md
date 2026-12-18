# NCLEX Shift · v0.54-R45.0 (Readiness core)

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
