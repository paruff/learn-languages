# pt-PT A1–A2 review queue (#315)

Item-by-item audit of every pt-PT A1–A2 vocabulary item against its concept, its gloss and its example, before the first learner round (#21). It lists what was corrected and every item the audit was not sure of. **The audit was done by an AI model on 2026-12-24, without consulting the full Referencial Camões PLE inventories. It is not a human review** (spec C6); it is the worklist for one. The reviewer for pt-PT is still an open question (#298).

## Scope and method

| Level | Items read | Shared with en-GB | Not shared | Files |
| ----- | ---------- | ----------------- | ---------- | ----- |
| A1    | 88         | 74                | 14         | 23    |
| A2    | 120        | 120               | 0          | 20    |
| Total | 208        | 194               | 14         | 43    |

- Each item was read for four things: the `term` has the sense of the `concept`; `translation` is the single en-GB term; `exampleTranslation` translates the `example`; the Portuguese is correct and natural for Portugal.
- "Not shared" means en-GB has no item with that concept in the node, so the gloss was judged against the concept slug.
- No run of items is shifted against its concepts (the #155 failure).
- For a shared item, an English speaker's prompt is the en-GB `term`, not the pt-PT `translation`. Some concerns below are therefore about the en-GB side and affect other languages too.
- Grammar points, cultural notes, mnemonics and images were not audited.
- Items not listed here read as correct to the auditor. That is an AI opinion, not a sign-off.

Each flagged item also carries a `# REVIEW #315 (A|B|C): …` comment above it in its YAML file. Remove the comment and the row here when the item is resolved.

| Severity | Means                                                                                      | Count |
| -------- | ------------------------------------------------------------------------------------------ | ----- |
| A        | The card probably teaches a wrong or misleading pairing. Decide before learners rely on it | 3     |
| B        | Doubt about sense, register or regional use. A speaker from Portugal should decide         | 13    |
| C        | Minor: a literal rendering, an unnatural example, or a note                                | 9     |

## Corrected in this audit

Only errors with one possible correction were changed. No `term` changed, so no ID was added to `src/content/shipped-id-exceptions.txt`.

| Item             | Change                                                                        |
| ---------------- | ----------------------------------------------------------------------------- |
| A1-FORM-001-002  | `gender` of "Apelido" was missing → masculine                                 |
| A1-FORM-001-003  | `gender` of "Nacionalidade" was missing → feminine                            |
| A1-FORM-001-004  | `gender` of "Morada" was missing → feminine                                   |
| A1-SORRY-001-001 | `translation` "Sorry (formal) / Excuse me" → "Sorry" (single en-GB term)      |
| A1-SORRY-001-003 | `translation` "It's okay / No problem" → "It's okay" (single en-GB term)      |
| A2-CULT-001-006  | `translation` "party / festival" → "party" (single en-GB term)                |
| A2-CULT-003-003  | `gender` of "importante" removed: the adjective has one form for both genders |
| A2-CULT-003-006  | `gender` of "interessante" removed: one form for both genders                 |
| A2-NEWS-002-003  | `example` "trabajo" (Spanish) → "trabalho"                                    |
| A2-NEWS-003-004  | `gender` of "importante" removed: one form for both genders                   |

## Flagged for human review

"Consider" is an unverified suggestion, not a replacement. A different word needs a new item ID (spec C12).

### A1

| Item               | Sev | Concept              | Term                   | Concern                                                                                                                                                                                                                 | Consider                                                   |
| ------------------ | --- | -------------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| A1-CAPAB-001-003   | A   | `i-know`             | Sei... / Não sei...    | The prompt an English speaker sees is "I know", but the answer also contains its opposite, "Não sei..." (I don't know). Typed recall and cloze cannot match it either.                                                  | Sei... (with "Não sei..." as its own item)                 |
| A1-CLARIFY-001-003 | B   | `i-don-t-understand` | Não entendo            | "Não percebo" is the everyday form I would expect in Portugal; "Não entendo" is correct but more typical of Brazil.                                                                                                     | Não percebo                                                |
| A1-FEEL-001-004    | B   | `i-m-hungry`         | Tenho fome/sede        | Two words in one card: the concept is only "hungry" and the example only uses "fome".                                                                                                                                   | Tenho fome (with "Tenho sede" as its own item)             |
| A1-REQUEST-001-002 | C   | `i-want`             | Quero... / Eu quero... | Same word as A1-WANT-001-001 "Quero...", and it lists two forms of one phrase.                                                                                                                                          | retire one of the two items                                |
| A1-ROUTINE-001-006 | B   | `phone`              | telefone               | For a mobile phone, which the example "O meu telefone está na mesa" suggests, Portugal says "telemóvel".                                                                                                                | telemóvel                                                  |
| A1-SORRY-001-002   | A   | `excuse-me`          | Com licença            | en-GB gloss problem: the prompt is "Excuse me (formal)" with the example "Excuse the disturbance", but "Com licença" is for passing by or leaving. A learner would use it to get attention, where "Desculpe" is needed. | en-GB term "Excuse me (to pass by)", or a separate concept |
| A1-THANK-001-001   | C   | `thank-you`          | Obrigado               | The en-GB prompt is only "Thank you", so the card does not say that "Obrigado" is the form a man uses; 002 "Obrigada" does say so.                                                                                      | add the speaker to the en-GB prompt or a note              |

### A2

| Item             | Sev | Concept         | Term           | Concern                                                                                                                                                     | Consider                                              |
| ---------------- | --- | --------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| A2-CULT-001-006  | C   | `party`         | festa          | The example "A festa popular" is a public festival, not the "party" of the gloss.                                                                           | an example about a party                              |
| A2-CULT-002-003  | C   | `different`     | diferentes     | The term is a plural form; A2-PAST-004-006 teaches the same word as "diferente".                                                                            | diferente                                             |
| A2-CULT-002-005  | B   | `people`        | povo           | "povo" is a people or nation. The prompt "people" on its own usually means "pessoas" (it-IT has "persone").                                                 | pessoas, or an en-GB prompt such as "people (nation)" |
| A2-HABIT-001-004 | B   | `to-stop-doing` | parar de       | For giving up a habit, as in the example, "deixar de" is the form I would expect in Portugal.                                                               | deixar de                                             |
| A2-HABIT-002-004 | C   | `still`         | ainda          | The example "Ainda não vi" means "not yet", so it does not show "still".                                                                                    | an example such as "Ainda moro aqui"                  |
| A2-HABIT-002-006 | B   | `season`        | temporada      | A season of the year is "estação" (it-IT "stagione"); "temporada" is a tourist, sports or theatre season. "temporada de verão" fits only the tourist sense. | estação                                               |
| A2-JOB-002-004   | B   | `always`        | sempre         | Example "Sempre chego a tempo": in Portugal "always" follows the verb, and "sempre" before it can mean "after all".                                         | Chego sempre a tempo ao trabalho.                     |
| A2-JOB-003-004   | C   | `salary`        | salário        | Example "O salário é indicado": a state is normally "está indicado".                                                                                        | O salário está indicado no anúncio.                   |
| A2-PAST-001-002  | B   | `last-week`     | semana passada | Used as an adverb it needs "na" or "a" in Portugal; the example "Semana passada viajei" is colloquial Brazilian.                                            | na semana passada                                     |
| A2-PAST-001-003  | B   | `last-year`     | ano passado    | Same as 002: the example "Ano passado mudei" needs "no" or "o".                                                                                             | no ano passado                                        |
| A2-PAST-003-005  | C   | `at-that-time`  | naquela época  | Correct; "naquela altura" is the more usual form in Portugal.                                                                                               | naquela altura                                        |
| A2-PAST-003-006  | C   | `to-recall`     | recordar       | The example uses the reflexive "Recordo-me de", the term is not reflexive; 004 "lembrar-se" has nearly the same meaning.                                    | recordar-se, or "Recordo bem aquela viagem."          |
| A2-STUDY-001-003 | B   | `degree`        | diploma        | "diploma" is the certificate; a university degree is "licenciatura" (it-IT "laurea", es-ES "carrera").                                                      | licenciatura                                          |
| A2-STUDY-001-005 | B   | `exam`          | exame          | Example "na semana seguinte" is "the following week", but the translation says "next week".                                                                 | na próxima semana / para a semana                     |
| A2-STUDY-001-006 | A   | `to-pass`       | aprovar        | "aprovar" is "to approve". A student who passes an exam "passa no exame"; "aprovar no exame" looks like a calque from Spanish.                              | passar (Espero passar no exame de matemática.)        |
| A2-STUDY-002-003 | B   | `subject`       | matéria        | A school subject in Portugal is "disciplina"; "matéria" is the content taught.                                                                              | disciplina                                            |
| A2-STUDY-003-002 | C   | `book`          | livro          | Example "livro de texto" is a literal rendering of "textbook".                                                                                              | manual / manual escolar                               |
| A2-STUDY-003-004 | B   | `research`      | pesquisa       | "pesquisa" is a search or looking things up; academic research in Portugal is "investigação".                                                               | investigação                                          |

## Near-duplicates

Same or nearly the same word taught by two items. Within one node:

- A2-PAST-003-004 "lembrar-se" and 006 "recordar"

Across nodes (an identical term; harmless repetition unless the reviewer thinks a learner should not meet two cards for it):

- "música": A1-HOBBY-001-002, A2-CULT-001-004
- "livro": A1-HOBBY-001-003, A2-STUDY-003-002
- "gostaria de": A1-OFFER-001-002, A1-WANT-001-003
- "acho que": A1-OPIN-001-001, A2-NEWS-003-001
- "gosto de": A1-OPIN-001-002, A2-CULT-003-001
- "na minha opinião": A1-OPIN-001-004, A2-NEWS-003-002
- "quero": A1-REQUEST-001-002, A1-WANT-001-001
- "hoje": A1-TIME-001-002, A2-HABIT-002-003
- "ontem": A1-TIME-001-004, A2-HABIT-002-002, A2-PAST-001-001
- "importante": A2-CULT-003-003, A2-NEWS-003-004
- "jornal": A2-HABIT-003-004, A2-NEWS-001-001
- "artigo": A2-HABIT-003-005, A2-STUDY-003-001
- "reportagem": A2-HABIT-003-006, A2-NEWS-002-002
- "experiência": A2-JOB-003-003, A2-PAST-002-005
- "acontecer": A2-NEWS-002-001, A2-PAST-003-002
