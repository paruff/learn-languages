# de-DE B1–C2 review queue (#316)

Item-by-item audit of every de-DE B1–C2 vocabulary item against its concept, its gloss and its example. It lists what was corrected and every item the audit was not sure of. **The audit was done by an AI model on 2026-12-29, without checking against the Goethe-Institut Prüfungsziele. It is not the native-speaker review that #143 and [`de-cefr-mapping.md`](de-cefr-mapping.md) require**; it is the worklist for that review.

## Scope and method

- 698 vocabulary items in 100 files (`src/content/realisations/de-DE/{b1,b2,c1,c2}-*.yaml`). Grammar points and cultural notes were not audited.
- Each item was read for four things: the `term` has the sense of the `concept`; `translation` is the single en-GB term; `exampleTranslation` translates the German `example`; the German is correct and plausible for Germany.
- Items not listed here read as correct to the auditor. That is an AI opinion, not a sign-off.

Shared means en-GB has the same concept in the same node.

| Level | Items read | Shared | Not shared | Flagged |
| ----- | ---------- | ------ | ---------- | ------- |
| B1    | 307        | 210    | 97         | 37      |
| B2    | 120        | 120    | 0          | 41      |
| C1    | 151        | 150    | 1          | 19      |
| C2    | 120        | 120    | 0          | 12      |
| Total | 698        | 600    | 98         | 109     |

Each flagged item also carries a `# REVIEW #316 (A|B|C): …` comment above it in its YAML file. Remove the comment and the row here when the item is resolved.

| Severity | Means                                                                                      | Count |
| -------- | ------------------------------------------------------------------------------------------ | ----- |
| A        | The card probably teaches a wrong or misleading pairing. Decide before learners rely on it | 5     |
| B        | Doubt about sense, register or German usage. A German speaker should decide                | 19    |
| C        | Minor: a literal rendering, an unnatural example, or a note                                | 85    |

## Corrected in this audit

Only errors with one possible correction were changed.

| Item                                         | Change                                                                                                                                  |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| B1-DISCOURSE-001-001, -002, -003, -004, -006 | `partOfSpeech` conjunction → adverb (außerdem, deshalb, trotzdem, allerdings, dagegen are conjunctional adverbs: the verb follows them) |
| B1-DISCOURSE-003-002, -003                   | `partOfSpeech` conjunction → adverb (deshalb, folglich)                                                                                 |
| B1-OPINION-003-003, -004                     | `partOfSpeech` conjunction → adverb (einerseits, andererseits)                                                                          |
| B1-OPINION-002-006                           | `term` "Allerdings" → "allerdings"; `partOfSpeech` conjunction → adverb                                                                 |
| B1-OPINION-003-003                           | `exampleTranslation` now translates the second half ("andererseits...")                                                                 |
| B2-ARGUE-003-011                             | `exampleTranslation` had dropped "the text"                                                                                             |
| C1-LITERARY-001-007                          | `exampleTranslation` had dropped "new" ("neue Bedeutungsebenen")                                                                        |
| C1-NUANCED-001-008                           | `exampleTranslation` "fine-tunes" → "fine-tuned" (the German is past tense)                                                             |
| C1-SPOKEN-001-012                            | `exampleTranslation` "local market" → "weekly market" (Wochenmarkt)                                                                     |
| C2-ACADEMIC-001-007                          | `exampleTranslation` said "in English" for "auf Deutsch"                                                                                |
| C2-MODALITY-002-008                          | `exampleTranslation` "I adapt" → "I select" (wählen, as in the sibling items)                                                           |

The one `term` change (a capital letter) is listed in `src/content/shipped-id-exceptions.txt` (spec C12) for the owner to confirm.

## Flagged for human review

"Consider" is a suggestion to check, not a verified replacement.

### B1

| Item                  | Sev | Concept                    | Term                                       | Concern                                                                                                                                                                                                     | Consider                                                   |
| --------------------- | --- | -------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| B1-CONSULT-001-006    | C   | `with-limited-precision`   | mit begrenzter Genauigkeit                 | "mit begrenzter Genauigkeit" and its example are a literal rendering of "with limited precision".                                                                                                           | nicht ganz genau                                           |
| B1-DISCOURSE-001-001  | C   | `furthermore`              | außerdem                                   | `translation` "furthermore / besides" differs from the en-GB term "furthermore" (spec C9). Listed in `gloss-exceptions.txt`, which this audit does not edit: fix both together.                             | furthermore                                                |
| B1-DISCOURSE-001-004  | C   | `however`                  | allerdings                                 | `translation` "however / though" differs from the en-GB term "however" (spec C9). Listed in `gloss-exceptions.txt`, which this audit does not edit: fix both together.                                      | however                                                    |
| B1-DISCOURSE-003-004  | B   | `to-lead-to`               | führen zu                                  | The example does not use the term "führen zu" (it uses "verursacht"), and rain "causing the traffic" is odd. The gloss is also a double (a / b).                                                            | Der starke Regen führte zu Staus.                          |
| B1-DISCOURSE-004-003  | B   | `events`                   | Geschehen                                  | Term is the noun "Geschehen" (what is going on) glossed "events / occurrences"; the example uses the verb "geschehen" instead. The gloss is also a double (a / b).                                          | die Ereignisse, with a new example                         |
| B1-DISCOURSE-005-010  | C   | `to-do-an-analysis`        | eine Analyse machen                        | "eine Analyse machen" is plain; written German usually says "durchführen".                                                                                                                                  | eine Analyse durchführen                                   |
| B1-EXCHANGE-001-004   | C   | `to-relay-a-message`       | eine Nachricht weitergeben                 | "eine Nachricht weitergeben" is marked for a check in `de-cefr-mapping.md`. It reads correct to the auditor.                                                                                                | —                                                          |
| B1-EXPERIENCE-001-001 | C   | `to-relate-an-experience`  | ein Erlebnis erzählen                      | Term "ein Erlebnis erzählen", but the example uses "von ihrem Erlebnis erzählte", the more usual pattern.                                                                                                   | von einem Erlebnis erzählen                                |
| B1-INSTRUCT-001-004   | B   | `to-follow-a-procedure`    | einem Verfahren folgen                     | "einem Verfahren folgen" looks like a calque of "to follow a procedure".                                                                                                                                    | ein Verfahren befolgen / nach einem Verfahren vorgehen     |
| B1-LOCATE-001-001     | C   | `to-scan-a-text`           | einen Text überfliegen                     | "überfliegen" is closer to skimming than to scanning for one piece of information.                                                                                                                          | einen Text absuchen                                        |
| B1-MEDIA-001-003      | C   | `a-recorded-document`      | ein aufgezeichnetes Dokument               | "ein aufgezeichnetes Dokument" is a literal rendering of "a recorded document".                                                                                                                             | eine Aufzeichnung                                          |
| B1-MESSAGE-001-006    | B   | `the-key-points`           | die Kernpunkte                             | Example "Lass die Kernpunkte hervortreten." is unnatural.                                                                                                                                                   | Hebe die Kernpunkte hervor.                                |
| B1-OPINION-002-003    | C   | `i-see-it-differently`     | Das sehe ich anders                        | Example breaks off at "denn...", so it shows no reason.                                                                                                                                                     | —                                                          |
| B1-RECAP-001-005      | C   | `the-gist`                 | der Kern der Sache                         | "der Kern der Sache" is used here for "the gist" and in C1-MEDIATION-001-011 for "the heart of the matter".                                                                                                 | das Wesentliche                                            |
| B1-SERVICE-001-006    | C   | `to-sort-it-out`           | es klären                                  | "es klären" is marked for a check in `de-cefr-mapping.md`. It reads correct to the auditor.                                                                                                                 | —                                                          |
| B1-SOCIAL-002-004     | C   | `to-ask`                   | nachfragen                                 | The example "Können Sie das bitte erklären?" does not use the term "nachfragen".                                                                                                                            | Darf ich kurz nachfragen?                                  |
| B1-SOCIAL-002-012     | C   | `to-confirm-understanding` | sich vergewissern, dass man verstanden hat | "sich vergewissern, dass man verstanden hat" is marked for a check in `de-cefr-mapping.md`. Correct, but long for a card.                                                                                   | —                                                          |
| B1-SOCIAL-003-002     | A   | `to-be-glad`               | freuen                                     | "freuen" without "sich" means to please, so the card teaches the wrong verb. The example "Ich freue mich darauf." also means "I am looking forward to it", not "to be glad". The gloss is a double (a / b). | sich freuen, with the example Ich freue mich sehr darüber. |
| B1-SOCIAL-004-001     | C   | `opinion`                  | Meinung                                    | Term is the noun "Meinung", but the example uses the verb "meinen".                                                                                                                                         | Was ist deine Meinung dazu?                                |
| B1-SOCIAL-004-004     | A   | `to-converse`              | unterhalten                                | "unterhalten" without "sich" means to entertain or to maintain; "to converse" is "sich unterhalten", as the example has it.                                                                                 | sich unterhalten                                           |
| B1-SOCIAL-004-007     | C   | `to-invite-opinion`        | um eine Meinung bitten                     | "um eine Meinung bitten" is marked for a check in `de-cefr-mapping.md`. It reads correct to the auditor.                                                                                                    | —                                                          |
| B1-SUMMARY-001-002    | C   | `a-factual-source`         | eine sachliche Quelle                      | "eine sachliche Quelle" is marked for a check in `de-cefr-mapping.md`. It reads correct to the auditor.                                                                                                     | —                                                          |
| B1-TEXT-001-008       | C   | `topic-of-interest`        | Thema von Interesse                        | "Thema von Interesse" is a literal rendering of "topic of interest".                                                                                                                                        | ein interessantes Thema                                    |
| B1-TEXT-003-005       | C   | `field-of-work`            | Arbeitsbereich                             | Example "In welchem Arbeitsbereich tätig?" has no verb or subject; acceptable on a form, odd as a spoken question.                                                                                          | In welchem Arbeitsbereich sind Sie tätig?                  |

**One pattern, 13 items (all C).** `translation` is a double ("a / b"). en-GB has no item for the concept, so there is no term to reduce it to. Choose one gloss.

B1-DISCOURSE-004-001, B1-DISCOURSE-004-004, B1-OPINION-001-006, B1-OPINION-003-006, B1-SOCIAL-001-001, B1-SOCIAL-001-005, B1-SOCIAL-002-003, B1-SOCIAL-003-004, B1-TEXT-003-003, B1-TEXT-003-006, B1-TEXT-004-005, B1-TEXT-004-006, B1-TEXT-005-006.

### B2

| Item               | Sev | Concept                                    | Term                                          | Concern                                                                                                                                                                                                             | Consider                                            |
| ------------------ | --- | ------------------------------------------ | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| B2-SOCIAL-003-011  | C   | `to-explain-the-reasoning`                 | die Überlegung erklären                       | "die Überlegung erklären": "Überlegung" is a consideration more than "reasoning".                                                                                                                                   | den Gedankengang erklären                           |
| B2-SOCIAL-004-008  | C   | `to-detail-the-explanation`                | die Erklärung ausführen                       | "die Erklärung ausführen" is an unusual pairing.                                                                                                                                                                    | die Erklärung genauer ausführen                     |
| B2-SOCIAL-004-011  | A   | `to-reinterpret-the-idea`                  | die Idee neu formulieren                      | Concept is "to reinterpret the idea"; "neu formulieren" means to rephrase, while the exampleTranslation says "reinterpret" (and adds "I will"). es-ES had the same doubt, so the concept itself may be the problem. | die Idee neu deuten                                 |
| B2-SPOKEN-002-008  | C   | `to-follow-current-affairs-programmes`     | aktuelle Sendungen verfolgen                  | The example uses "aktuelle Magazinsendungen", not the term "aktuelle Sendungen".                                                                                                                                    | —                                                   |
| B2-SPOKEN-005-005  | C   | `to-engage-with-the-audience`              | mit dem Publikum interagieren                 | The example uses "in Kontakt treten", not the term "interagieren".                                                                                                                                                  | —                                                   |
| B2-SPOKEN-005-006  | C   | `to-think-on-one-s-feet`                   | schlagfertig sein                             | "schlagfertig sein" (quick with a reply) is marked for a check in `de-cefr-mapping.md`. It reads acceptable to the auditor.                                                                                         | aus dem Stegreif reagieren                          |
| B2-TEXT-001-008    | C   | `to-understand-texts-of-medium-difficulty` | Texte mittleren Schwierigkeitsgrads verstehen | Example "Ich werde Texte mittleren Schwierigkeitsgrads verstehen." is unnatural.                                                                                                                                    | —                                                   |
| B2-TEXT-004-008    | C   | `to-identify-conclusion-markers`           | Schlussmarker erkennen                        | I am not sure "Schlussmarker" is used for conclusion markers.                                                                                                                                                       | Signalwörter für Schlussfolgerungen                 |
| B2-TEXT-004-010    | C   | `to-evaluate-the-conclusion`               | die Schlussfolgerung bewerten                 | exampleTranslation "is sustained" for "begründet ist"; "justified" reads better.                                                                                                                                    | … whether the conclusion is justified               |
| B2-TEXT-004-012    | C   | `to-extract-implications`                  | Folgerungen ableiten                          | "Folgerungen ableiten" (draw conclusions) for "to extract implications" overlaps item 007.                                                                                                                          | Implikationen ableiten                              |
| B2-WRITTEN-001-012 | C   | `to-rewrite-to-improve`                    | zur Verbesserung umschreiben                  | "zur Verbesserung umschreiben" is a literal rendering of "to rewrite to improve".                                                                                                                                   | überarbeiten, um zu verbessern                      |
| B2-WRITTEN-002-011 | B   | `to-use-academic-vocabulary`               | Fachsprache verwenden                         | "Fachsprache" is specialist language, not "academic vocabulary".                                                                                                                                                    | wissenschaftlichen Wortschatz verwenden             |
| B2-WRITTEN-003-007 | C   | `to-write-with-correct-spelling`           | korrekt schreiben                             | "korrekt schreiben" does not say spelling; the example adds "orthografisch".                                                                                                                                        | richtig schreiben / orthografisch korrekt schreiben |

**One pattern, 28 items (all C).** exampleTranslation adds a future ("I will …") that the German present does not state. Decide once for all: "I …" or keep.

B2-ARGUE-001-007, B2-ARGUE-001-012, B2-ARGUE-002-007, B2-ARGUE-002-010, B2-ARGUE-003-009, B2-ARGUE-003-012, B2-ARGUE-004-008, B2-ARGUE-004-010, B2-ARGUE-004-012, B2-SOCIAL-003-010, B2-SPOKEN-001-009, B2-SPOKEN-001-012, B2-SPOKEN-002-012, B2-SPOKEN-003-008, B2-TEXT-001-010, B2-TEXT-001-012, B2-TEXT-002-008, B2-TEXT-002-011, B2-TEXT-003-008, B2-TEXT-003-011, B2-TEXT-004-009, B2-TEXT-004-011, B2-WRITTEN-001-008, B2-WRITTEN-001-011, B2-WRITTEN-002-007, B2-WRITTEN-002-010, B2-WRITTEN-003-009, B2-WRITTEN-003-012.

### C1

| Item                    | Sev | Concept                         | Term                             | Concern                                                                                                                                                     | Consider                                         |
| ----------------------- | --- | ------------------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| C1-ACADEMIC-001-007     | C   | `academic-dissertation`         | die wissenschaftliche Abhandlung | "wissenschaftliche Abhandlung" is a treatise more than a dissertation, and the exampleTranslation "articulates" is a calque of "verbindet".                 | die Dissertation / die Abschlussarbeit           |
| C1-ACADEMIC-002-012     | C   | `to-refute-without-aggression`  | ohne Aggression widerlegen       | Example "indem er ohne Aggression zu widerlegen wusste" is awkward.                                                                                         | —                                                |
| C1-ARGUE-001-008        | C   | `to-structure-the-presentation` | den Vortrag gliedern             | exampleTranslation adds "Knowing how to", which the German does not say.                                                                                    | —                                                |
| C1-ARGUE-003-011        | B   | `to-guard-one-s-opinion`        | die eigene Meinung absichern     | "die eigene Meinung absichern" is possible, but the concept "to guard one's opinion" is itself unclear (hedging?). Same doubt in es-ES.                     | sich absichern                                   |
| C1-ARGUE-004-009        | B   | `to-articulate-the-ideas`       | die Gedanken ordnen              | "die Gedanken ordnen" is to organise one's thoughts, not "to articulate the ideas".                                                                         | die Gedanken formulieren                         |
| C1-LITERARY-001-008     | B   | `extended-metaphor`             | die ausgeführte Metapher         | I am not sure "ausgeführte Metapher" is the term for an extended metaphor.                                                                                  | die fortgeführte Metapher                        |
| C1-LITERARY-001-012     | C   | `flavour-of-the-era`            | das Zeitkolorit                  | exampleTranslation "with rigour" follows "mit Strenge" literally; both read oddly.                                                                          | —                                                |
| C1-NUANCED-001-008      | B   | `to-fine-tune-one-s-language`   | die Wortwahl feinabstimmen       | Spelling of the term: I expect "fein abstimmen" as two words (the noun "Feinabstimmung" is one). Check Duden.                                               | die Wortwahl fein abstimmen                      |
| C1-NUANCED-001-012      | B   | `to-be-frowned-upon`            | unangebracht sein                | "unangebracht sein" is "to be inappropriate"; "frowned upon" is usually "verpönt".                                                                          | verpönt sein                                     |
| C1-PROFESSIONAL-001-007 | C   | `proposal-for-discussion`       | der Diskussionsvorschlag         | exampleTranslation "earned careful analysis" for "wurde sorgfältig geprüft" (was carefully examined).                                                       | —                                                |
| C1-SPOKEN-002-013       | B   | `to-be-a-superfluous-addition`  | fehl am Platz sein               | "fehl am Platz sein" means out of place, not "to be a superfluous addition" (a de-DE only concept).                                                         | überflüssig sein                                 |
| C1-SPOKEN-002-014       | B   | `to-fit-perfectly`              | wie angegossen passen            | New term (#307), drafted by an AI model. "wie angegossen passen" is mostly said of clothes.                                                                 | wie gerufen kommen / perfekt passen              |
| C1-SPOKEN-003-007       | B   | `to-hit-the-nail-on-the-head`   | den Nagel auf den Kopf treffen   | Example "traf er den Nagel auf den Kopf der Debatte" is wrong: the idiom takes no complement.                                                               | Mit dieser Frage traf er den Nagel auf den Kopf. |
| C1-SPOKEN-003-010       | C   | `beside-the-point`              | nebensächlich                    | "nebensächlich" is "unimportant"; "beside the point" can also mean off the subject.                                                                         | am Thema vorbei                                  |
| C1-SPOKEN-004-012       | B   | `unmarked-communication`        | die unmarkierte Kommunikation    | "unmarkierte Kommunikation" is a literal rendering, and the concept "unmarked communication" is unclear (no discourse markers?). es-ES rates its version A. | —                                                |
| C1-SPOKEN-005-008       | C   | `fast-paced-dialogue`           | der schnelle Dialog              | Example "verlangt große Wendigkeit": "Wendigkeit" is mostly said of vehicles.                                                                               | große geistige Beweglichkeit                     |
| C1-TEXT-001-010         | C   | `long-form-text`                | der längere Text                 | "der längere Text" is "the longer text", not a named text type.                                                                                             | der Langtext                                     |
| C1-TEXT-004-009         | C   | `circumstantial-evidence`       | der Indizienbeweis               | Example says the "Indizienbeweis" does not prove the thesis, though "Beweis" means proof.                                                                   | Die Indizien legen die These nahe …              |
| C1-WRITTEN-003-012      | A   | `a-one-breath-effect`           | der Effekt in einem Zug          | "der Effekt in einem Zug" does not read as German; it looks like a calque of pt-PT "de um só fôlego". The example repeats it.                               | sich in einem Zug lesen (lassen)                 |

### C2

| Item                    | Sev | Concept                     | Term                              | Concern                                                                                                                             | Consider                                       |
| ----------------------- | --- | --------------------------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| C2-ARGUE-001-008        | B   | `range-of-linguistic-means` | ein Spektrum sprachlicher Mittel  | Example "mit natürlicher Flüssigkeit": "Flüssigkeit" mainly means a liquid, not fluency.                                            | ganz natürlich und flüssig                     |
| C2-LITERARY-001-008     | C   | `contemporary-literature`   | die Gegenwartsliteratur           | "Ich beherrsche die Gegenwartsliteratur" is odd (one masters a skill, not a literature), and the card repeats C2-MEDIATION-002-011. | Ich kenne mich in der Gegenwartsliteratur aus. |
| C2-MEDIATION-001-007    | C   | `effective-mediation`       | wirksam vermitteln                | Concept is the noun "effective mediation"; the term is the verb phrase "wirksam vermitteln".                                        | die wirksame Vermittlung                       |
| C2-MEDIATION-002-011    | C   | `contemporary-literature`   | die Gegenwartsliteratur           | Same concept, term and example as C2-LITERARY-001-008.                                                                              | —                                              |
| C2-MODALITY-001-008     | B   | `native-fluency`            | muttersprachliche Flüssigkeit     | "muttersprachliche Flüssigkeit": "Flüssigkeit" for fluency is doubtful. Same in C2-SOCIAL-001-007 and C2-PROFESSIONAL-002-007.      | Sprachfluss wie ein Muttersprachler            |
| C2-MODALITY-003-008     | A   | `fast-native-speech`        | schnell gesprochene Muttersprache | "schnell gesprochene Muttersprache" reads as "rapidly spoken mother tongue", not speech by native speakers.                         | schnelle Rede von Muttersprachlern             |
| C2-PROFESSIONAL-002-007 | B   | `spontaneous-fluency`       | spontane Flüssigkeit              | "spontane Flüssigkeit": see C2-MODALITY-001-008.                                                                                    | spontaner Redefluss                            |
| C2-PROFESSIONAL-002-008 | B   | `native-vocabulary`         | muttersprachlicher Wortschatz     | "muttersprachlicher Wortschatz" reads as "vocabulary of one's mother tongue" rather than native-like.                               | Wortschatz auf muttersprachlichem Niveau       |
| C2-SOCIAL-001-007       | B   | `native-fluency`            | muttersprachliche Flüssigkeit     | "muttersprachliche Flüssigkeit": see C2-MODALITY-001-008.                                                                           | Sprachfluss wie ein Muttersprachler            |
| C2-SOCIAL-001-009       | C   | `native-precision`          | muttersprachliche Präzision       | "muttersprachliche Präzision": "muttersprachlich" for native-like is worth a check.                                                 | Präzision auf muttersprachlichem Niveau        |
| C2-SUMMARY-001-008      | C   | `extended-sources`          | erweiterte Quellen                | "erweiterte Quellen" is a literal rendering of "extended sources".                                                                  | umfangreiche Quellen                           |
| C2-SUMMARY-001-009      | C   | `diversified-argumentation` | eine vielfältige Argumentation    | "eine vielfältige Argumentation" mirrors an odd shared gloss ("diversified argumentation"). Same in es-ES.                          | —                                              |

## Near-duplicate items

Not errors in themselves. No run of terms shifted against their concepts (the #155 failure) was found.

Same node, nearly the same words:

- B1-OPINION-001-005 "Ich denke" and -007 "ich denke, dass".
- B1-OPINION-002-001 "Dem stimme ich zu" and -007 "ich stimme voll und ganz zu".
- B1-OPINION-003-003 "einerseits", -004 "andererseits" and -009 "einerseits … andererseits".
- B1-SOCIAL-001-005 "Entschuldigung" and -007 "Entschuldigung, können Sie mir helfen?".

Same term in two or more items:

- "die Argumentationslinie": B1-ARGUMENT-001-003, C1-TEXT-004-007.
- "beschreiben": B1-DESCRIBE-001-001, B1-TEXT-005-004.
- "deshalb": B1-DISCOURSE-001-002, B1-DISCOURSE-003-002.
- "allerdings": B1-DISCOURSE-001-004, B1-OPINION-002-006.
- "schildern": B1-DISCOURSE-004-004, B1-DISCOURSE-005-002.
- "Bericht": B1-DISCOURSE-004-005, B1-DISCOURSE-005-003.
- "zusammenfassen": B1-DISCOURSE-004-006, B1-DISCOURSE-005-006, B1-SUMMARY-001-001, B1-TEXT-001-004, B1-TEXT-002-005.
- "meiner Erfahrung nach": B1-DISCOURSE-004-011, B1-SOCIAL-001-011.
- "Inhalt": B1-DISCOURSE-005-004, B1-TEXT-002-003.
- "Struktur": B1-DISCOURSE-005-005, B1-TEXT-004-003.
- "Nachricht": B1-MESSAGE-001-002, B1-TEXT-001-006, B1-TEXT-002-001.
- "die Kernpunkte": B1-MESSAGE-001-006, C2-MODALITY-002-010, C2-PROFESSIONAL-001-008.
- "Notizen machen": B1-NOTES-001-001, B1-TEXT-002-011.
- "Meinung": B1-OPINION-004-003, B1-SOCIAL-003-006, B1-SOCIAL-004-001.
- "der Kern der Sache": B1-RECAP-001-005, C1-MEDIATION-001-011.
- "Gespräch": B1-SOCIAL-002-001, B1-SOCIAL-004-005.
- "Thema": B1-SOCIAL-002-002, B1-TEXT-004-002.
- "verstehen": B1-SOCIAL-002-005, B1-TEXT-001-005.
- "einen Aufsatz schreiben": B2-ARGUE-004-012, B2-WRITTEN-002-007.
- "zwischen den Zeilen lesen": B2-TEXT-002-012, C1-TEXT-001-007.
- "Schlüsse ziehen": B2-TEXT-003-012, C1-ARGUE-002-011.
- "das Register wechseln": C1-SOCIAL-002-007, C1-SPOKEN-003-011.
- "ein angemessener Schluss": C2-ACADEMIC-002-010, C2-MODALITY-002-012.
- "ein komplexes Thema": C2-ACADEMIC-002-011, C2-MODALITY-002-009.
- "eine Argumentationskette": C2-ARGUE-002-010, C2-WRITTEN-001-011.
- "die Gegenwartsliteratur": C2-LITERARY-001-008, C2-MEDIATION-002-011.
- "die beabsichtigte Wirkung": C2-LITERARY-002-008, C2-WRITTEN-002-008.
- "das passende Register": C2-LITERARY-002-009, C2-NUANCE-001-011, C2-WRITTEN-002-009.
- "der angepasste Stil": C2-LITERARY-002-010, C2-WRITTEN-002-010.
- "Präzision und Feinheit": C2-LITERARY-002-011, C2-WRITTEN-002-007.
- "ein gebildeter Ausdruck": C2-LITERARY-002-012, C2-WRITTEN-002-011.
- "die wirksame Kommunikation": C2-MEDIATION-001-012, C2-SOCIAL-001-010.
- "muttersprachliche Flüssigkeit": C2-MODALITY-001-008, C2-SOCIAL-001-007.
- "der passende Stil": C2-MODALITY-002-008, C2-MODALITY-005-012, C2-WRITTEN-001-012.
- "völlige Präzision": C2-NUANCE-001-012, C2-PROFESSIONAL-002-009.
- "das passende Format": C2-PROFESSIONAL-001-009, C2-WRITTEN-001-010.
- "kommunikative Sicherheit": C2-PROFESSIONAL-002-012, C2-SOCIAL-001-012.

## Still open on #143

- Native-speaker review per level against the Goethe-Institut Prüfungsziele, with reviewer and date recorded in `de-cefr-mapping.md`.
- Grammar points and cultural notes at B1–C2 still need a review.
