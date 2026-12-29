# Roadmap — Acquira (learn-languages)

> **The one place to see the order of work.** Every open piece of work is a row here, in a goal, with its GitHub issue, or a line under [Deferred](#deferred). Small bugs are listed under their goal without a row (rule 3).
> Goals G1–G5 are GitHub milestones, each with a goal issue (label `plan`). **Status lives only on the Acquira project board** (AGENTS.md §12): this file says what and in what order, the board says where each item is.
>
> Flow: [`intent.md`](../intent.md) (the vision: why) → [`spec.md`](../spec.md) (the PRD: what the product must do) → **this file** (the roadmap: what's next, in what order) → issues and PRs (how).
> Detail plans for a single piece of work sit next to this file as `plans/YYYY-MM-DD-<topic>.md`. Finished ones move to [`plans/archive/`](archive/).

**Last updated:** 2026-12-29

## Roadmap at a glance

Goals open on evidence, not on dates. The first learner round has moved to 2027 (owner, 2026-12-25). The suggested month is March 2027, with the verdict in April (2026-12-29), so G3 and G4 cannot open before then.

| When      | Goal                                                                               | Outcome                                                        | Opens when                                                       | Done when                       | Signals          |
| --------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------- | ---------------- |
| **Now**   | [G2 Correct content](https://github.com/paruff/learn-languages/milestone/2)        | Every pair shows the right word, gloss and image               | Open (owner exception)                                           | All G2 rows are closed          | Supports SIG1    |
| **Now**   | [G5 Delivery and quality](https://github.com/paruff/learn-languages/milestone/5)   | Every deploy is checked; small bugs get fixed                  | Always open, small changes only                                  | Never: a standing goal          | SIG5             |
| **2027**  | [G1 Prove learners succeed](https://github.com/paruff/learn-languages/milestone/1) | 3–5 real learners finish session 1, and we know who comes back | Open; learners suggested March 2027                              | The verdict is recorded on #266 | SIG1, SIG2, SIG7 |
| **Next**  | [G3 Strengthen the loop](https://github.com/paruff/learn-languages/milestone/3)    | Learners who come back get grammar, listening and fluency      | The verdict (row 1.4) is positive                                | All G3 rows are closed          | SIG3, SIG6, SIG8 |
| **Later** | [G4 Breadth](https://github.com/paruff/learn-languages/milestone/4)                | Fuller levels, first graded texts, cross-language notes        | The verdict is positive and 2 observed learners return in week 2 | All G4 rows are closed          | SIG3, SIG4       |

G1 is still the goal that matters most: it tests the biggest risk (spec RK1). Until learners are available, G2 and G5 use the time to make the first round safer.

## Decisions waiting on the owner

Each is a GitHub issue labelled `question`, assigned to the owner, in _Needs human_ on the board (AGENTS.md §12.5). List them with AGENTS.md §12.3 command 2.

## Where we are

- Engineering is ahead of evidence: the review loop, SRS, interleaving, typed recall, calibration, exercises, multi-language pairing and tester-readiness fixes are shipped and tested (spec §2 and §4, almost all ✅).
- Content runs A1–C2 across all six languages, but not evenly: of 154 nodes, en-GB, fr-FR and it-IT have all 154 realisations, pt-PT has 124 (missing: 1 at A1, 10 at A2, 17 at B1, 2 at B2), and es-ES and de-DE have 142 (missing: 2 at A1, 10 at A2). Row 3.10 tracks those gaps. That happened ahead of the learner gate; it's kept, but no more is added until G1 says the loop works (except owner exceptions below).
- **The gating risk is unchanged:** no persona-matched learner has been observed yet (intent SIG1, SIG2), and the first round is now in 2027 (March suggested). The owner's own attempt to learn Portuguese got lost quickly; the learner-journey audit (#194) is closed and its plan archived, and row 1.1 tests the result.
- **Evidence review (2026-10-23, [`docs/research/2026-10-23-sla-evidence-review-and-product-audit.md`](../docs/research/2026-10-23-sla-evidence-review-and-product-audit.md)):** the loop applies the strongest learning-science findings well, but only to single words. Of Nation's four strands, Acquira covers language-focused learning and almost none of meaning-focused input, output or fluency. Rows 2.14–2.17 and 3.4 come from that review.
- **Only human work moves G1** (planning audit, [`docs/audits/2026-11-12-planning-audit.md`](../docs/audits/2026-11-12-planning-audit.md)): a device run, learner sessions and the verdict. Named content reviewers (#298) block rows D.1, D.2 and 3.1, whose authoring is finished. Agents can help from the side: [Agent goals](#agent-goals) AG2 makes the first round safer and the human review shorter.

## Who does what next

G1–G5 say **why** and **when**. This section says **who**, and groups the agent work into goals Claude Code can finish. Exit criteria are in the goal tables below and in each issue.

### Only the owner

**Now, without learners.** Name a reviewer per language (#298), pt-PT first: it unblocks #352, which learners will test. It also unblocks #143, #185 and #160. Make the feedback alias (#357).

**Around March 2027 (suggested).** Recruit first; the rest open G3.

| Order | Do                                               | Issue | What it unblocks                              |
| ----- | ------------------------------------------------ | ----- | --------------------------------------------- |
| 1     | Recruit about eight beginners                    | #358  | Enough people to watch five                   |
| 2     | Run the device checklist, just before the round  | #195  | Inviting learners                             |
| 3     | Watch 3–5 learners; follow up on day 3 and day 7 | #21   | The verdict, and friction for an agent to fix |
| 4     | Give the verdict                                 | #266  | G3 (and G4, with two week-2 returns)          |

### Agent goals

Each agent goal is a GitHub label. An issue belongs in one when a single Claude Code session (planned for Opus 5.6 at medium effort) can finish it: **one PR, an exit criterion a command can check, no open owner decision, and a stated point to stop and ask.** An issue that fails this test is split first.

| Agent goal                       | Done when                                                            | Issues, in order | Can start     |
| -------------------------------- | -------------------------------------------------------------------- | ---------------- | ------------- |
| **AG2 review packets**           | de-DE B1–C2 and it-IT A1–C2 each have a short worklist for a human   | #330, #316, #317 | Now           |
| **AG4 grammar in the loop**      | A learner is graded on a grammar point and sees a contrastive note   | #126, #144       | When G3 opens |
| **AG5 practice modes**           | The fluency round and listening cards work                           | #250, #248       | When G3 opens |
| **AG6 right starting level**     | A learner with some Portuguese is offered a start above A1           | #255, #249       | When G3 opens |
| **AG7 transfer and calibration** | False-friend notes show in review; Progress splits image calibration | #147, #146       | When G4 opens |
| **AG8 content depth**            | No missing nodes below C1, fr-FR C1 at parity, one graded text       | #310, #256, #251 | When G4 opens |

Not agent goals: epics (#148, #160), human reviews (#143, #185), owner decisions (#268) and everything under [Deferred](#deferred). #345 fits one session but belongs to no agent goal. #310 needs one session per PR; its issue lists the five.

To start one, give Claude Code this prompt:

> Do issue #N, following AGENTS.md §12.4. It is done when its exit criterion passes; show the output. If you hit its "Stop if" line, an owner decision, or work that needs a second PR, comment on the issue and stop.

## G1 Prove learners succeed (Phase 1) — **open; learners in 2027, March suggested**

Get real learners through the Portuguese loop, see them return, and find where they get lost. Gates G3 and G4. Intent §3, SIG1, SIG2, SIG7.

| #    | Work                                                                                                                                                                                                                                                                                                                                                | Spec                           | Issue           | Exit criterion                                                                                                                           |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 1.0  | Recruit about eight beginners, so that about five take part                                                                                                                                                                                                                                                                                         | Q6, SIG1                       | #358            | A count of who agreed, and for which month, on #358. No names                                                                            |
| T1.2 | Run the device checklist (`docs/tester-readiness.md`) before each invitation wave (a wave is one batch of learners invited on the same day). It includes the spec S8 iOS Safari storage check and the regional-voice check (`pickVoice` and fallback in `src/lib/pronounce.ts` already ship). Must be logged before the day-7 follow-ups in row 1.2 | Q9, S8, Q3                     | #195            | A dated run in the checklist's log that covers iOS Safari storage (S8) and names the pt-PT voice picked on iOS Safari and Android Chrome |
| 1.1  | Run 3–5 persona-matched learner sessions on en-GB→pt-PT, starting at the home page (not `/review/`) so the path measured by Q9 and SIG7 is the one tested. Recruitment, observer script and consent: `docs/phase-1-learner-session-protocol.md`                                                                                                     | Q6, SIG1                       | #21             | The protocol's observation table, with anonymised IDs (L1, L2…), posted on #21                                                           |
| 1.2  | Follow up each learner on day 3 and on day 7 (a window of ±1 day), with no earlier reminder, so a day-2 return is unprompted. The learner sends the Progress → "Share how it went" report by email, and the observer pastes it, anonymised, into the table. After the day-7 report, a short recall test                                             | SIG2, SIG3, SIG6, S6a, S6b, M1 | #21             | The "Returned day 2?", "Returned day 7?", "Report received?" and "Day-7 recall" columns are filled for every learner                     |
| 1.3  | Fix session-1 friction found in 1.1, worst first (severity: stopped the learner = 1, slowed them = 2, only mentioned = 3)                                                                                                                                                                                                                           | Q6                             | new per finding | A new unaided run by a learner who did not take part in 1.1 gets past it                                                                 |
| 1.4  | Record the outcome with the decision rule in the protocol: positive → start G3; negative → rescope; unclear → a larger round                                                                                                                                                                                                                        | —                              | #266            | The owner's answer on #266, with its effect written in this file                                                                         |

### Ready for the round

The round starts when these are done. They are bugs, polish and content correction, so no gate moves.

- A named human reviewer and date for pt-PT A1 (row D.9, #352; reviewer on #298).
- One next step on every page (#353, #354), and a readable Can-Do checklist (#339).
- A dated device run (row T1.2, #195).
- About eight people agreed (row 1.0, #358).

Also worth doing first, without holding the round: #355 (say why a word comes back), #356 (public claims) and #357 (feedback alias).

### After the first round

The decision rule is in the [learner session protocol](../docs/phase-1-learner-session-protocol.md) and the answer goes on #266. A handful of people shows a direction, not a pass mark.

| Verdict  | When                                                                                              | What happens next                                                                                                                                                                                                                                |
| -------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Positive | At least 3 of 5 (or 2 of 3, 3 of 4) finish unaided **and** at least 1 returns on day 2 unprompted | G3 opens. Look at listening cards (row 2.14) early, unless what stopped learners points elsewhere. G4 opens only with 2 week-2 returns. Then offer the site to class teachers and newcomer groups, and add search basics (no spec ID or row yet) |
| Negative | Fewer than half finish, or nobody returns with every learner reached                              | G3 and G4 stay closed. No new content or features. Fix what stopped people (row 1.3), worst first, rethink the offer from what was seen, and test again. G2 and G5 continue                                                                      |
| Unclear  | Anything else                                                                                     | Gates stay closed. Fix the friction seen (row 1.3) and run a larger or more targeted round                                                                                                                                                       |

## G2 Correct content (concept-keyed) — **now, owner exception**

Every pair shows the right word with the right gloss. Bug and compliance work, allowed ahead of the G1 gate. Epic #148; detail plan [`2026-10-18-concept-keyed-vocabulary-and-images.md`](2026-10-18-concept-keyed-vocabulary-and-images.md).

| #   | Work                                                                                                                                                       | Spec         | Issue | Exit criterion                                                                                                                                                    |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D.9 | Human review of pt-PT A1, before the first round: learners will test it                                                                                    | C6, C12      | #352  | `docs/cefr-mapping.md` names a reviewer and date for pt-PT A1; every A1 row in the review queue is fixed or kept with a reason                                    |
| D.2 | Re-align de-DE vocabulary to shared concepts. One PR per level                                                                                             | C3, C9       | #143  | Per level: `npm run report:coverage -- de-DE <level>` exits 0 (it fails on missing concepts **and** missing nodes); mapping doc names the human reviewer and date |
| D.1 | Re-align es-ES B1–C2 with per-item PCIC review (replaces #142). At C1, `lusophone-flavour` is an accepted gap (#307), so the report lists that one concept | C3, C9       | #185  | Same exit command for es-ES per level; reviewer and date recorded in `docs/es-cefr-mapping.md` against PCIC                                                       |
| D.7 | Write Italian examples for the 330 it-IT B1–B2 items whose example is in English. Before D.6, which would otherwise flag them all                          | C3, L10, L24 | #330  | A check that fails on a non-English `example` identical to the en-GB one passes, with `npm run validate:content`                                                  |
| D.5 | Item audit of de-DE B1–C2 (698 items), to shorten the review in D.2                                                                                        | C3, C6, C9   | #316  | `docs/de-cefr-review-queue.md` states the item count read per level; the content gates and unit tests pass                                                        |
| D.6 | Item audit of it-IT A1–C2 (937 items), to shorten the review in row 3.1                                                                                    | C3, C6, C9   | #317  | `docs/it-cefr-review-queue.md` states the item count read per level; the content gates and unit tests pass                                                        |
| D.8 | Move the last 25 legacy images to the concept index (82 items still set their own `imageUrl`)                                                              | C7a          | #345  | `git grep "imageUrl:" src/content/realisations` prints nothing; `validate:content`, unit tests and `credits.spec.ts` pass                                         |

Owner decision 2026-10-18, confirmed 2026-10-22: re-authoring es-ES and de-DE B1–C2 is an explicit exception to rule 1. It re-authors existing content and adds no new levels. de-DE goes first. The reviewer for each language is an open owner question (#298); rows D.1, D.2 and D.9 cannot exit until it is answered.

## G3 Strengthen the loop for returners (Phase 2) — **after row 1.4 is positive**

Ordered by how directly each serves intent §3 ("comes back").

Owner decision 2026-11-12: FSRS scheduling (#247, spec L22) was built and shipped as an exception to rule 1, on the owner's instruction, while this goal was gated. The other G3 rows stay gated.

| #    | Work                                                                                                                                                                               | Spec    | Issue      | Exit criterion                                                                                                        |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ---------- | --------------------------------------------------------------------------------------------------------------------- |
| 2.4  | Grammar points in the retrieval loop, with contrastive notes by source language                                                                                                    | L8, L15 | #126, #144 | One grammar point graded in a real review session, and one contrastive note shown on a pair with a non-English source |
| 2.7  | Redesign the level checkpoint from round-one feedback (first cut shipped in #201)                                                                                                  | L20b    | #268       | The owner's answer on #268 on what "I can do this" should feel like, then a redesign PR that links it                 |
| 2.14 | Listening cards: audio prompt, recall the meaning (reuse `recordedAudioPath` and `pickVoice`)                                                                                      | L25     | #248       | E2E: no text before reveal; the direction is hidden on a pair with no recorded audio or regional voice                |
| 2.17 | Vocabulary frequency report per language and level (tooling, no content; model on `scripts/report-concept-coverage.ts`). Row 2.15 needs it, so it moved here from G4 (was row 3.8) | C10     | #255       | `npm run report:frequency` runs for pt-PT and es-ES; findings in both mapping docs                                    |
| 2.15 | Optional placement check to start above A1                                                                                                                                         | L27     | #249       | E2E: skippable; passing A1 items offers A2                                                                            |
| 2.16 | Fluency round on mastered items                                                                                                                                                    | L28     | #250       | E2E: only mastered items; SRS state unchanged                                                                         |

Rows 2.14–2.16 come from the 2026-10-23 evidence review (ranked there by evidence × cost).

## G4 Breadth: more languages and levels (Phase 3) — **after row 1.4 is positive and two observed learners return in week 2**

Owner decision 2026-10-22: Italian (row 3.1) continues now as an exception to rule 1. It is written and verified the same way as the other languages: concept-keyed against the shared en-GB set, checked against its authoritative source (`docs/it-cefr-mapping.md`), and held by the coverage gate. The other G4 rows stay gated.

| #    | Work                                                                                                                                                      | Spec            | Issue | Exit criterion                                                                                                                                          |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3.1  | Italian content A1–C2 — **owner exception**                                                                                                               | C4, C5          | #160  | `docs/it-cefr-mapping.md` has a named reviewer and date for every level                                                                                 |
| 3.2  | False-friend and cognate notes for non-English source pairs                                                                                               | L14             | #147  | A pt-PT→es-ES pilot node has at least 3 false-friend notes, shown in review (E2E)                                                                       |
| 3.3  | Calibration split for image vs non-image cards. Needs S6 data                                                                                             | L5              | #146  | Progress shows both rates                                                                                                                               |
| 3.4  | Graded reading built from studied words (meaning-focused input)                                                                                           | L29             | #251  | One A1 pt-PT text, and a unit test that its share of studied words is computed                                                                          |
| 3.9  | fr-FR C1: fill the one-item-per-node depth gap                                                                                                            | C5              | #256  | `npm run report:coverage -- fr-FR C1` exits 0 (today: 125 missing concepts); human reviewer and date in `docs/fr-cefr-mapping.md`                       |
| 3.10 | Fill the missing nodes below C1: pt-PT 30 (A1 1, A2 10, B1 17, B2 2), de-DE 12 and es-ES 12 (A1 2, A2 10 each). The coverage gate holds these gaps (#318) | C5              | #310  | `npm run report:coverage -- <lang> <level>` reports 0 missing nodes for A1, A2, B1 and B2 in all three languages; reviewer and date in each mapping doc |
| 3.11 | pt-PT A1: 65 shared concepts have no matching item. Re-key the 9 that are the same word under another key, author the rest                                | C5, C6, C9, C12 | #344  | `npm run report:coverage -- pt-PT A1` reports 0 missing concepts; reviewer and date in `docs/cefr-mapping.md`                                           |
| 3.12 | A1 senses split in #342: author them where a language has none (de-DE, fr-FR, it-IT three each, es-ES two), or decide that a gap stays                    | C5, C6, C13     | #348  | `npm run report:coverage -- <lang> A1` no longer lists them, or the baseline keeps them as a decided gap; reviewer and date in each mapping doc         |

## Deferred

Owner decision 2026-11-12 (planning audit, finding 14): these keep their issues and spec IDs but have no row, so G3 and G4 stay short. Give one a row again, in its goal, when that goal is open and the rows above it are done.

| Work                                                                                                                      | Spec    | Issue | Was row  | Why deferred                                                            |
| ------------------------------------------------------------------------------------------------------------------------- | ------- | ----- | -------- | ----------------------------------------------------------------------- |
| L1-grammar accelerator: contrastive modules, metalinguistic tasks, L1 diagnostic, rule-of-thumb notes. Depends on row 2.4 | L16–L19 | #205  | 2.8 (G3) | Four requirements in one item; needs splitting before it can be planned |
| Pronunciation perception training, several voices per contrast                                                            | L30     | #252  | 3.5 (G4) | Needs multi-voice recordings that do not exist                          |
| Speak and compare: local self-recording, nothing stored or sent                                                           | L31     | #253  | 3.6 (G4) | Output practice; waits for evidence that learners return                |
| Task cards for practising spoken Can-Dos with a person                                                                    | L32     | #254  | 3.7 (G4) | Content for every spoken node; waits for the same evidence              |

## G5 Delivery and quality — **any time, small**

No rows are open: v0.2.0 is tagged (#311), which gives spec C12 its baseline.

Small bugs and polish without a row (rule 3):

- #339 unstyled Can-Do checklist (J3)
- #353 two different next steps on Progress (J1)
- #354 next lesson as the main button after a session (J1)
- #355 say why a word comes back (L23c)
- #356 public claims match what the site does
- #357 a separate address for learner feedback (U5)
- #340 Playwright Firefox on the owner's Mac
- #350 Dependabot alerts in dev tooling

## Known platform limitations

What a static, serverless, zero-surveillance site (intent P3, P5) can't do, what it costs the learner, and how far we can mitigate it without changing the intent. Changing any of these needs an intent edit, not a plan row.

| #    | Limitation                                                                                                                                                                                                                                                                        | What it costs the learner (evidence)                                                                           | Mitigation within the intent                                                                                                                |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| P-1  | **Storage can be evicted.** `localStorage` only; Safari deletes it after 7 days without interaction unless the site is on the home screen; private windows and "clear site data" wipe it; quota is a few MB.                                                                      | Lost progress = a likely lost learner (RK1, RK2)                                                               | `navigator.storage.persist()`, install hint and backup (S5, S8; shipped, device run is row T1.2), and the save-failure notice (S9, shipped) |
| P-2  | **No automated speaking feedback.** Browser speech recognition in Chrome sends audio to a server (breaks P3); Chrome's opt-in on-device mode is desktop-only, needs a language pack and is experimental; WASM speech models are tens of MB, against the Lighthouse budget (SIG5). | No pronunciation scoring or spoken-answer checking, though pronunciation instruction works (Lee et al. 2015)   | Perception training (#252), local self-record and compare (#253), recorded model audio                                                      |
| P-3  | **No interlocutor.** No live conversation, tutor or peer (non-goal).                                                                                                                                                                                                              | Interaction is one of the strongest SLA findings (Mackey & Goo 2007); speaking Can-Dos can't be practised here | Task cards that send the learner to a partner or real situation (#254); honest Can-Do wording (#201)                                        |
| P-4  | **No free-text assessment.** Open writing or speaking can't be marked without a model; an LLM API breaks P3/P5; on-device browser AI is Chrome-only and experimental.                                                                                                             | Writing Can-Dos (30 nodes) get no feedback                                                                     | Constrained tasks with checkable answers (cloze #245, typed diff #246); revisit on-device AI if it becomes portable                         |
| P-5  | **No push reminders.** Web Push needs a push server; on iOS it works only for home-screen apps.                                                                                                                                                                                   | The app can't bring a learner back                                                                             | Learner-made plan and `.ics` calendar entry (#243). That is also the respectful option (intent §1)                                          |
| P-6  | **No aggregate data.** No server, so no cohort analytics, A/B tests or scheduler tuning across learners.                                                                                                                                                                          | Product decisions rest on small observed cohorts and learner-sent reports (M1)                                 | Observed sessions (#21), opt-in counter if the owner allows it (#236), on-device FSRS fitting later (not built; no issue yet)               |
| P-7  | **No cross-device state** (non-goal).                                                                                                                                                                                                                                             | Phone and laptop progress diverge                                                                              | Backup and restore file (S5)                                                                                                                |
| P-8  | **Audio depends on the device.** TTS voices vary by OS, regional voices are often missing (Q3); only pt-PT has recorded audio. Recording every language, and multi-voice sets for perception training, costs content time and repo size (GitHub Pages: 1 GB site limit).          | Wrong or missing voice for some learners (persona Pedro)                                                       | Recorded audio per language (pt-PT: 694 clips, 8.5 MB, so all languages fit easily); #200                                                   |
| P-9  | **Offline only for visited pages** (runtime-cache service worker).                                                                                                                                                                                                                | A lesson never opened online isn't available on the bus                                                        | Precache the open level's lessons (Q12, shipped)                                                                                            |
| P-10 | **The Can-Do text is English only** (spec RK7). A learner whose source language isn't English still reads English Can-Dos.                                                                                                                                                        | Weakens the any-source promise (C4) for them                                                                   | State it. Localise `canDo` only if a non-English-source learner is observed                                                                 |

## Rules

1. Nothing in **G3** starts before row 1.4 is recorded as positive. Nothing in **G4** starts before row 1.4 is recorded as positive **and** at least 2 of the observed learners show a week-2 return in their report (S6a: a graded card 7 to 13 days after their first). Exceptions are owner decisions, written in the goal they apply to. On the board, a gated goal's issue is _Blocked_ and its items stay in _Backlog_.
2. Feature work follows intent → spec → plan: (a) add or change the requirement ID in `spec.md`; (b) add its row here with an issue and a milestone; (c) brainstorming → writing-plans → TDD → verification → review (AGENTS.md §2); (d) flip the spec status when its check passes.
3. Bug fixes and small polish don't need a row, only a mention under their goal. They still need a spec row if they change behaviour.
4. When a row is done, delete it from here, close its issue, and move its detail plan to `plans/archive/`. History lives in git, CHANGELOG and the issues.
5. A question for the owner is a `question` issue (AGENTS.md §12.5), nowhere else. Its answer's effect is written here or in `spec.md` with a link to the issue.
6. Rows never carry status (no ✅, no "done"). Status is on the board.

## Archive

[`plans/archive/`](archive/) holds finished detail plans and designs (A1–C1 Portuguese, French A1–B1, the 2026-10-22 UX audit and learner-journey audit, `2026-10-24-lean-agents-md.md`, the FSRS scheduler plan, and the 2026-12-25 roadmap refresh). Their checkboxes were never ticked; the work is done and merged, so read them as history, not as to-do lists.

Research records (evidence reviews, with how they were verified and how objective they are) live permanently in [`docs/research/`](../docs/research/), not in the archive. Sources and their verification log: [`docs/learning-science-references.md`](../docs/learning-science-references.md).
