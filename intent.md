# Vision — Acquira (learn-languages intent)

> **What this file is:** the _why_ and the _what-good-looks-like_. It changes rarely and only on purpose.
> Every spec and plan in this repo must trace back to something here. If a proposed change can't, either the change is wrong or this file needs an explicit, reviewed edit first.
>
> Flow: **intent.md** (the vision: why) → **spec.md** (the PRD: what the product must do) → **plans/README.md** (the roadmap: what we do next, in what order) → issues/PRs (how).

## 1. Problem

Independent adult language learners with fragmented time (commutes, 5–10 minute gaps) don't have a tool that is at once:

- **Structured against a real standard** (CEFR Can-Do statements), not an app's private curriculum
- **Built on how memory actually works** (retrieval practice, spacing, interleaving), not on engagement mechanics
- **Respectful**: no account, no ads, no streak-guilt, no tracking, works offline

Existing options make trade-offs: Duolingo is gamified, Babbel needs a backend account, and most apps don't trace progress back to CEFR. (Source: `docs/archive/discovery-brief.md` §1, which stays as the historical record.)

## 2. Who it's for

| Persona                     | What they need from us                                               |
| --------------------------- | -------------------------------------------------------------------- |
| **Commuter Carlos**         | A useful session in under 15 minutes, offline, without needing audio |
| **Fragmented-Time Fiona**   | Instant resume, no onboarding, value in 5 minutes                    |
| **Credential-Seeker Chloe** | Progress mapped to CEFR Can-Do statements that she can show someone  |
| **Pronunciation Pedro**     | The right regional voice (pt-PT, not pt-BR; es-ES, not es-MX)        |

**Known limit (Chloe):** "show someone" today means the learner-made session report (spec M1) or JSON backup (spec S5). Both are self-reported and a third party cannot verify them. Acquira does not meet a need for verifiable proof (see the certification non-goal below).

## 3. Desired outcome

> **A learner who opens Acquira for 10 minutes measurably remembers what they studied of a CEFR-mapped language, comes back the next day without being nagged, and over weeks can _demonstrate_ the CEFR Can-Do statements they studied.**

Success is measured at three levels: _behaviour_ (they return), _memory_ (they retain what they studied) and _ability_ (they can do the Can-Do on items they have not seen). Memory is the learning mechanism (spec §2). Behaviour (_comes back_) is the **biggest unvalidated risk** (`docs/archive/discovery-brief.md` §6; spec RK1) and the main thing this repo has to prove next. Ability is measured last (SIG8).

## 4. Success signals

Ordered by how soon we can observe them. Earlier signals gate later investment. Cite them as `intent SIG<n>`; `spec.md` has its own S1–S11. Current status is on the board and in `spec.md`, not here.

| ID   | Signal                                                                                                                                        |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| SIG1 | At least 3 of 5 persona-matched first-time learners finish session 1 without help                                                             |
| SIG2 | At least 1 of those learners returns on day 2 without a reminder                                                                              |
| SIG3 | 40% week-2 return rate                                                                                                                        |
| SIG4 | 60% of A1 vocab reviewed reaches an SRS interval of at least 21 days                                                                          |
| SIG5 | Lighthouse Performance ≥95 and Accessibility 100 on every page                                                                                |
| SIG6 | Delayed recall: of reviews made at least 7 days after a card's previous review, the share graded Good/Easy rises over a learner's first month |
| SIG7 | First-run success: a stranger on a phone reaches a graded card in under 2 minutes with no help; zero wrong-pair or lost-orientation reports   |
| SIG8 | Ability: a learner passes an unseen-item checkpoint at least 7 days after study and self-rates "I can do this"                                |

## 5. Principles (decide ties with these)

- **P1. Learning mechanism over decoration.** A feature must strengthen retrieval, spacing, interleaving, generation, calibration, or dual coding, or remove friction from them. Otherwise it is polish, and polish waits. (AGENTS.md §1.0; evidence base and source tiers: `docs/learning-science-references.md`)
- **P2. Evidence before investment.** Don't build more content or UI on a loop no learner has validated. Content volume is the cheapest thing to add later.
- **P3. Zero surveillance.** No accounts, cookies, PII, or third-party scripts. State lives in `localStorage` only. Measurement is opt-in, anonymous and learner-sent (the report in spec M1); the app makes no measurement request itself. A self-hosted counter would need an owner decision and an edit here first (#236). Known limit: a learner who never returns never sends a report, so return data covers only the observed cohort.
- **P4. Language-agnostic core.** CEFR nodes are abstract. Languages are realisations joined by `nodeId`. No code path names a specific language.
- **P5. Static and free to run.** GitHub Pages, no backend, no running costs.
- **P6. Human-reviewed content.** AI may draft content, but nothing ships without verification against an authoritative CEFR source (Referencial Camões, PCIC, Profile Deutsch, Référentiel FLE).

## 6. Non-goals

| Non-goal                                 | Why                                                                 |
| ---------------------------------------- | ------------------------------------------------------------------- |
| Accounts, cloud sync, multi-device state | Breaks P3. Revisit only if retention is proven and users ask for it |
| Formal CEFR certification or assessment  | We map to CEFR; we don't certify against it                         |
| Native mobile apps                       | The web plus offline support covers the persona needs               |
| Live tutoring or social features         | Out of scope for a static product                                   |
| Gamification: streaks, XP, leaderboards  | Directly contradicts the problem statement                          |
| Advertising                              | Contradicts "respectful" (§1) and P3                                |
| Unreviewed AI-generated content          | P6                                                                  |

## 7. Constraints

- Astro 7.x static output on GitHub Pages; vanilla-JS islands; no CSS framework
- Zod-validated YAML content; the build fails on invalid content
- WCAG 2.1 AA; reduced-motion respected
- Conventional Commits and SemVer; `main` is production (GitOps)

## 8. Changing this file

Edit it in its own PR with a `docs(intent):` commit, and say which spec or plan sections the change affects. Intent edits are rare by design. If you're editing this file often, the edits probably belong in `spec.md` or `plans/README.md`.
