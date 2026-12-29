# Changelog

All notable changes to Acquira are documented here.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · Versioning: [SemVer 2.0](https://semver.org/) (see AGENTS.md §9).

## [Unreleased]

### Added

- A word shown again in the same review session says why: a new word is back to check you remember it, and a known word is back because you chose Again (L23c, #355).

### Changed

- Card pictures now come from one shared index by concept, so German, Italian and English lessons, and their reviews in Picture prompt mode, show them too, and some Spanish and French words gain one (C7a, #345). Each picture has one alt text for every language.
- "Why this works" and the README now claim only what is true or sourced (#356). The page drops Krashen's "i+1", which had no checked source, and the claim that audio with text is cognitive load theory; says the nine-in-ten figure is the scheduler's target and not measured on learners; lists what the site does not practise; and names its sources. The README no longer calls progress verifiable or the scheduler SM-2.
- After a review session, the main button opens the next unstudied lesson, the same one as Continue on Home; Practise more is the second button, and stays the main one when no lesson is left. Before any lesson, "start here" on the review page now opens the first lesson in teaching order (J1, #354).

### Fixed

- Italian A1 examples are now translated correctly: the translation was rewritten on 121 of the 157 A1 items, most because it translated a different sentence. In all, 137 it-IT items are corrected, including three misspellings of "parafrasare" and seven genders, and 51 doubtful ones are listed in `docs/it-cefr-review-queue.md`. The audit was done by AI and no Italian speaker has reviewed it (C3, C6, #317).
- Italian B1 and B2 words now show Italian example sentences: 328 items had the English sentence, and the B2 ones had Portuguese or French as its translation. `validate:content` fails when a non-English example is identical to the en-GB one (C3, L10, L24, #330). The sentences are an AI draft that no speaker has reviewed yet.
- Progress names one next lesson, the same one as Home and Lessons. The separate "Next up" card, which could point somewhere else, is gone (J1, #353).
- The Can-Do checklist and level bars on Progress are styled again: each statement's marks sit on their own line, smaller and muted (J3, #339).
- Three cards no longer pair words with different meanings (C9, C13, #342, #307). "Com licença" and "Con permiso" are prompted by "Excuse me (to pass by)", not "Excuse me (formal)". "Sei... / Não sei..." and "Sé... / No sé...", which held a phrase and its opposite, are each split into "I know how to..." and "I don't know how to...". Spanish "sabor hispánico" is prompted by "Hispanic flavour". Progress on the two retired cards stays in backups but is no longer used.

## [0.2.0] - 2026-12-24

### Added

- The concept-coverage gate now covers pt-PT, with its 63 missing concepts and 30 missing nodes as the accepted baseline, so a new pt-PT gap fails CI. `report:coverage` compares against the same en-GB set as the gate, so the two now agree (C5, #318).
- CI fails when a vocabulary item's gloss is not exactly the en-GB term for its concept, so concepts re-keyed by position can't pass again (C9, #309). The 21 known differences are listed in `src/content/gloss-exceptions.txt`, which may only shrink.
- Progress that can't be saved is no longer silent: the review page shows a "Progress not saved" notice with a link to the backup (S9, #288). Card state is re-read before every grade so two open tabs don't overwrite each other (S10, #289). State and backups carry a schema version, and older code never overwrites newer data (S11).
- Grade-log entries record the scheduler, the suggested grade, whether the learner overrode it, and the typed result; retention can be computed per scheduler (L33).
- `npm run check:item-ids` (in CI) fails when a released item ID is removed or changes its word (C12, #290). Sense-tagged concept slugs now have a ser/estar fixture (C13, #291).
- Online speech voices are opt-in: Acquira uses on-device voices unless the learner ticks a box saying the word is sent to their browser's speech service (Q10, #292).
- The home page applies the saved language pair while parsing, and without JavaScript shows the default pair and plain links to every pair (Q11, #293). The open level's lessons are cached for offline use (Q12, #294).
- Spec 1.6: scheduling transition table, a Risks and limits section (RK1–RK12), new requirements C12, C13, L33, S9–S11, Q10–Q12, and `docs/alternatives-considered.md`. Phase-1 protocol now has screening, consent, a day-7 follow-up and a decision rule.
- Italian (it-IT) content now reaches A1–C2 parity with the shared concept set: the 10 missing A2 nodes, all 20 C2 nodes, and 125 missing C1 concepts, plus a full C2 review-session e2e test. The coverage baseline for it-IT drops to 0 gaps (#160, #166, #256).

- de-DE and es-ES B1–B2 now cover every shared node: 19 missing nodes (17 at B1, 2 at B2) per language, six concept-keyed items each. The coverage baseline drops from 31 to 12 missing nodes for both languages. Native / PCIC review is still pending (#143, #185).

- es-ES C2: vocabulary so every C2 node covers its shared en-GB concept set (0 missing at C2). Awaiting PCIC review (#185).

- es-ES C1: 147 vocabulary items so every C1 node covers its shared en-GB concept set (0 missing at C1). Awaiting PCIC review (#185).

- es-ES B2: 108 vocabulary items so every B2 node covers its shared en-GB concept set (0 missing at B2). Existing items and ids kept. Awaiting PCIC review (#185).

- es-ES B1: 93 vocabulary items so every B1 node covers its shared en-GB concept set (`report:coverage -- es-ES` shows 0 missing at B1). Existing items and ids kept. Awaiting PCIC review (#185).

- Optional end-of-session prompt "When and where will you do your next 10 minutes?", shown again on the next visit, with a locally generated `.ics` calendar entry; the self-sent report records whether it was used (L21, #243).

- Empty Diff Guard and Coverage Gate CI jobs, plus `npm run check:coverage` with a committed baseline.
- fr-FR C1 review-session and lesson e2e coverage restored; it-IT A1 review/lesson tests restored and coverage documented honestly (A1 24/24, A2 20/30, B1 35/35).
- Italian (it-IT) C1 realisations for all 25 shared C1 nodes, aligned concept-by-concept to the en-GB inventory, with a full C1 review session and lesson covered by Playwright (#165, #183).

### Changed

- B2, C1 and C2 are now labelled as topics ("B2 topics") in Lessons, exercises and Progress, because about 800 words per language does not support a claim of reaching those levels (J4, #267).
- Reviews are scheduled with FSRS-6 instead of SM-2 (L22, #247): each word comes back when you would still remember it about nine times in ten. A forgotten word no longer restarts from one day with nothing kept, and a word remembered after a longer gap than planned is credited for it. First intervals are now 1, 1, 2 and 8 days for Again, Hard, Good and Easy; a word can reach "mastered" (21 days) on its third pass instead of its fourth.
- Existing progress is migrated on the device, with nothing lost: every SM-2 card keeps its due date, interval, ease and repetition count and gains the FSRS fields; the review history is untouched. Stored state and backups are now schema version 2; version-1 backups still restore and are migrated (S11).
- The session report gives delayed recall per scheduler (`retentionByScheduler`), so SM-2 and FSRS results are not pooled (L33). A delayed review counts under the scheduler that chose its gap.
- Restoring a backup no longer overwrites storage written by a newer version of the app, and never lowers the stored schema version (S11).
- Measured, not assumed: in a simulated year FSRS at a 90% target needs about as many reviews as the old SM-2 (7.35 against 7.08 per card), not fewer. See spec §2.1.
- CI unit-coverage gate raised to 90% lines, functions and statements and 80% branches (was 80/70/80/80), as the docs already claimed (#276). AGENTS.md trimmed from ~590 to ~220 lines; stale schema, hook and security sections removed (#275).
- Workflow: status lives on the Acquira project board; goal issues per milestone; owner decisions are `question` issues; new `DESIGN.md` (UI/UX design system) and `REVIEW.md` (code-review guidance); issue and PR templates; Copilot coding-agent setup steps (AGENTS.md §12).
- Supported-language docs now list it-IT and fr-FR A1–C2; `spec.md` C7 points at the real `concept-images/index.yaml` path.

### Fixed

- pt-PT A1–A2: ten corrections from an item-by-item audit of all 208 items (a Spanish word in a Portuguese example, missing or wrong genders, double glosses). 25 further items are marked for human review in `docs/pt-cefr-review-queue.md` (#315).
- Four English prompts that mistranslated their word are corrected in every language: "to set out the argument", "to draw up a report", "to be frowned upon" and "to fit perfectly". es-ES also drops nine duplicate cards and "comando del idioma" (now "dominio del idioma"). Progress on a replaced or retired card does not carry over (#307).
- es-ES B1–C2: spelling and agreement errors corrected in eleven items found by an item-by-item audit (for example "punkt de vista" → "punto de vista", "matisar" → "matizar", "rétor" → "retórica"). 83 further items are marked for human review in `docs/es-cefr-review-queue.md`; PCIC review is still pending (#185).
- "Mastered" now means a card scheduled at least 21 days out (spec L9, intent SIG4), not two passes in a row (about 6 days). Mastery percentages on Progress, Lessons and the session summary will read lower than before.
- The UI-grade to SM-2 mapping moved to `gradeToQuality` in `src/utils/srs.ts` with a test (Good keeps ease, Easy raises it).
- A "day" now follows the learner's local midnight, not UTC: the daily new-word cap, grade log, reflection, checkpoint dates and the return-visit metric no longer split one evening of study across two days.
- Cards are due from the start of the local day, so a word graded at 9pm is due at 8am the next morning, not 9pm.
- A new word no longer reaches "mastered" and a 6-day interval in its first session: a pass on a same-session repeat is not a second SM-2 review. A failed recall no longer lowers the ease factor (SM-2).
- Backups now include the next-session plan, and restoring one no longer rolls back newer card state or drops grade-log entries on the device.
- The review page ships about a third less data (unused vocabulary fields dropped), and the embedded JSON escapes `<`.
- After "Again", the translation shown is now the translation of the example sentence above it, not a different sentence about the same word. Cloze cards in the reverse direction now show their cue in the language being learned (L10, L24, #327).
- On phones, lesson progress is no longer cut off on the Lessons page, and the page no longer scrolls sideways at 320px (Q9, #332).
- Lesson cards on the Lessons page now show their progress bar, not just the count (#335).
- Progress bars have a thin outline, so an empty bar is visible on Lessons and Progress (#337).
- Removed dead code: unused SRS helpers, a duplicate studied-lessons store, and stray files.
- Progress is less likely to vanish on Safari: the app asks the browser for persistent storage after the first graded card, and Progress shows a one-time home-screen/backup hint if it is refused (S8, #241).
- Accessibility: every page now starts with a "Skip to main content" link (in the learner's source language) that moves focus past the header and nav to the main content (U7).
- es-ES B1–C2 content reverted to the last PCIC-reviewed state. The #155 positional concept re-key had paired concepts with unrelated terms (e.g. `to-justify-the-position` with `cuestión de actualidad`) while dual `old / new` glosses passed the pairing gate; re-alignment now requires per-item human review (#185).
- fr-FR C1: 23 `exampleTranslation` values replaced so lesson pages show a translation of the actual French example instead of an unrelated en-GB sentence.
- CI: removed the unused import that kept `main` red since #179, and formatted the it-IT A2 YAML that Prettier had never checked.

## [0.1.0] - 2026-10-04

First tagged release. Captures everything shipped since the repository was created on 2026-09-19 (see `git log` and the closed issues for the per-change detail).

### Added

- Review loop with active recall (prompt → attempt → reveal → self-grade) and SM-2 spaced repetition, scoped per language pair and direction.
- Five languages (en-GB, pt-PT, es-ES, de-DE, fr-FR), each usable as source or target; CEFR A1–C2 content for pt-PT, es-ES and de-DE, and A1–B2 content for fr-FR with C1/C2 still pending behind the retention gate.
- Learning-science features: interleaved review queue (#44), opt-in typed recall (#45), calibration feedback (#46), post-session reflection (#89), vocabulary images (#34, #35), and lesson exercises.
- Offline use: a service worker caches pages and assets after the first online visit (spec Q7).
- Progress backup: download and restore learner progress as a JSON file from the progress page (spec S5).
- An in-app 404 page with a link back into the app.
- `intent.md`, `spec.md` and `plan.md`: the intent → spec → plan flow that governs product work from now on, plus `docs/learning-science-references.md`.
- CI gate: `npm audit --omit=dev --audit-level=high`.

### Fixed

- Privacy: the Fraunces display font is self-hosted. Previously every page loaded it from Google Fonts, which sent each visitor's IP address to Google (spec S3).
- Progress page layout shift (CLS up to 0.27): the next-up card and backup section now appear in the same step as the level bars instead of being pushed down after first paint.
- Corrupt, blocked or full browser storage no longer breaks the review or progress pages; unreadable saved values fall back to a fresh state (spec S7).

### Security

- Updated `http-cache-semantics` (build-time dependency of Astro) to address GHSA-ch52-4w7c-c8xp.

[Unreleased]: https://github.com/paruff/learn-languages/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/paruff/learn-languages/releases/tag/v0.2.0
[0.1.0]: https://github.com/paruff/learn-languages/releases/tag/v0.1.0
