---
name: content-audit
description: Audit vocabulary items in src/content/realisations one by one for a target language and CEFR levels, fix certain errors, and write a review queue for a human. Use for item-audit issues, or when asked to audit, check or proofread a language's vocabulary content. Not for writing new content.
---

# Content audit

Read every vocabulary item for one language and a set of CEFR levels. Fix what is certainly wrong and queue every doubt for a human reviewer.

The result is a worklist, not a review. Only a human can approve content (intent P6, spec C6), so never fill in a reviewer or date in `docs/*-cefr-mapping.md`, and never describe a level as reviewed or approved.

If there is an issue, its scope, exit criterion and "Stop if" line win over this file. The worked example is `docs/es-cefr-review-queue.md` (PR #306): use it for layout and for how severity is judged.

## Scope

Count the items per level before you start. The queue file reports these numbers, and they show whether you read everything:

```bash
grep -hE '^ *(- )?term:' src/content/realisations/<lang>/<level>-*.yaml | wc -l
```

Count `term:` lines, not `id:` lines: some items don't start with `id`, and grammar points have IDs too. If the total differs from the issue's, say so in the PR.

## Read each item

Read whole files, not search results: an error in meaning doesn't match a pattern. For each item check:

1. **Sense.** `term` means what `concept` says. When the slug is ambiguous, see how the other languages realise it: `grep -rnE -A3 "concept: ['\"]?<slug>['\"]?$" src/content/realisations`.
2. **Gloss.** `translation` is the en-GB `term` for the same node and concept, as one term and not "a / b". If en-GB doesn't have the concept, judge the gloss against the slug and count the item as "not shared".
3. **Example.** `example` uses the term in the same sense, and `exampleTranslation` translates that sentence.
4. **Language.** Spelling, `gender`, `partOfSpeech` and agreement are right, and the wording is natural for the region in the language code (pt-PT is European Portuguese, not Brazilian).

Also look for two items in a node that teach nearly the same word, and for a run of items whose terms look shifted by one against their concepts (the #155 failure). If you find a shift, stop and report it, because fixing it means re-keying.

## Fix or queue

**Fix** only an error with one possible correction: a misspelling, wrong gender or part of speech, a double gloss reduced to the en-GB term, or an example translation that says something else.

**Queue** everything else and leave the content as it is, including any item that needs a different word, meaning or concept. A different word needs a new ID (spec C12), and that is a human's decision. If the fault is in the concept or the en-GB gloss, queue it and say so, since it affects every language.

| Severity | Means                                                                    |
| -------- | ------------------------------------------------------------------------ |
| A        | The card probably teaches a wrong or misleading pairing                  |
| B        | Doubt about sense, register or regional use that a speaker should decide |
| C        | Minor: a literal rendering, an unnatural example, or a note              |

Queue real doubts only. A long list of maybes costs the reviewer the time this audit is meant to save.

A queued item goes in two places:

- a comment above the item in its YAML: `# REVIEW #<issue> (A|B|C): <concern>. Consider: <suggestion>.`
- a row in `docs/<xx>-cefr-review-queue.md`, where `<xx>` is the language part of the code (`pt`, `de`, `it`), with item, severity, concept, term, concern and "Consider". Suggestions are unverified; say so in the file.

If you fix the spelling of a `term`, `npm run check:item-ids` fails until that ID is in `src/content/shipped-id-exceptions.txt`. Add it with a comment naming the issue, and list those IDs in the PR for the owner to confirm. Use the file only for spelling fixes to the same word.

## Order of work

Do one CEFR level at a time: read it, make the fixes, write its queue rows, run `npm run validate:content`, and commit as `content(<lang>): audit <level> items`. An interrupted audit resumes at the first level without a commit.

The queue file states:

- the date, that an AI model did the audit, and which authoritative source it could not consult
- items read per level, split into shared and not shared
- corrections made, as item and change
- flagged items by level, and counts by severity
- near-duplicate items

Link it from `docs/<xx>-cefr-mapping.md` (pt-PT's is `docs/cefr-mapping.md`).

## Finish

These must pass:

```bash
npm run validate:content
npm run check:coverage
npm run check:item-ids
npm test
```

Then check that the counts agree: items read against the `term:` count, and queue rows against comments (`grep -rn '# REVIEW #<issue>' src/content/realisations/<lang>`).

Add a CHANGELOG entry if you corrected learner-visible content. Follow `AGENTS.md` §12.4 for the PR. In its body give the counts, the corrections, the A-rated items, the `shipped-id-exceptions.txt` IDs to confirm, and any decision the owner has to make.
