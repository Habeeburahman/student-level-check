# Student level check

A website that finds the step each child has reached in Malayalam, English, Hindi and Maths, and tells the teacher what to teach first.

## Open it

- Quick look on this computer: double-click `index.html`.
- For phones and tablets: upload the whole `website` folder to any web host that gives an `https://` address. There is nothing to build or install. After one visit with internet, it also works offline.

## Different classes, different checks

- **Steps 1 to 8.** Steps 1-5 check reading and number basics (letters, words, sentences, short stories, the four operations). Steps 6-8 are for older classes: grammar and word meanings, a long passage with "why" and "main idea" questions, then idioms, proverbs, passive voice and reported speech. In maths: fractions and decimals, then percent, ratio, area and negative numbers, then equations, powers, interest and geometry. The new questions are in `js/upper.js`.
- **Where a child starts.** Class 1-3 children always start at step 1. Older children start three steps below what their class expects (the `expected` table in `js/config.js`), so a class 9 student does not spend time on letters. If the first step is too hard, the check steps down one step at a time until it finds where the child really is, so weak older students still get an accurate picture.
- **Look and pictures by class group** (`bands` in `js/config.js`): class 1-3 see the bright river look with young cartoon children; class 4-7 a calmer version with school-age children; class 8-10 a clean exam-like page with teenage characters. The thinking puzzles are also harder from class 4.

## Before real students use it

1. Open `js/config.js` and fill in `agencyName` and `agencyPhone`. If you leave the name empty, the site shows no name. `startLanguage` sets whether a new phone opens in Malayalam or English.
2. In the same file, ask your teachers to check the `expected` table (steps 0 to 8). It says which step each class should have reached, and it decides who is marked ready, support or remedial. The numbers there are starting values, not an official standard.
3. Ask a Malayalam teacher and a Hindi teacher to read the questions in `js/bank.js` and `js/upper.js` and listen to the recordings.
4. To see results from every phone in one place, follow `google-sheet/SETUP.md`. Until then, each result stays only on the device where the child took the check.

After changing any file, run `node tools/build-sw.js` so that phones pick up the new version, then upload again.
If you change words that are spoken, also run `node tools/list-audio.js` and `python tools/build_audio.py`.

## Use it

- **After orientation:** press Start, enter the name and class, and hand over the phone.
- **After the course:** do the same and choose "After the course". Use the same admission number, or the same name and class, and the report shows the progress. The questions are different the second time.
- **With a teacher:** choose "Yes, with reading aloud" to mark the letters and words the child cannot read.
- **Staff page:** all students, teaching groups, class picture, Excel download and backup. Download a backup regularly if you have not connected a Google Sheet.

## Staff PIN

The PIN is a simple lock that keeps children out of the results. It is not strong security, so lock the phone or tablet too.
Forgot it? Open the site address with `#/new-pin` at the end and choose a new one. Results are kept.

## Check that it still works

`node tests/engine.test.js` should end with "14 checks passed".
