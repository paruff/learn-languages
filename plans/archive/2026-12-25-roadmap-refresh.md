# Roadmap refresh: design and plan

**Why.** The owner asked for a vision, PRD, roadmap and milestones built from `intent.md`, joined to the spec and plan and brought up to date. Approved 2026-12-25.

**Approaches.**

- **Relabel and refresh the three existing files (chosen).** `intent.md` is already the vision, `spec.md` the PRD and `plans/README.md` the plan. One fact stays in one place.
- **New `VISION.md`, `PRD.md` and `ROADMAP.md`.** Familiar names, but each fact would live in two files and drift.
- **Keep the roadmap only on GitHub.** Always current, but it can't hold the gates, the order or the reasons.

**Not changed.** Product scope, the G3 and G4 gates, and status, which stays on the board.

**Steps.**

1. Label `intent.md` as the vision, in its own `docs(intent):` PR.
2. Add "Roadmap at a glance" to `plans/README.md`; move the learner round to 2027 (owner, 2026-12-25).
3. Match the rows to the open issues, and every unfinished spec requirement to an issue.
4. Correct spec statuses that have evidence (C7b, D1, D2); file the missing issue for C7a (#345).
5. Give the five milestones and goal issue #269 the same outcomes and exits.

**Check.** Every open issue except the five goal issues is cited in `plans/README.md`, and every 🟡 or ⬜ requirement in `spec.md` is covered there or by an open issue. Prettier passes.
