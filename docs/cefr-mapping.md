# CEFR Mapping — A1–C2 Inventory

Tracks the CEFR A1–C2 Can-Do statement inventory against `cefr-nodes` and `realisations` content, per the original mapping process (`docs/archive/specification-design.md` §5.3, archived) and issues #5, #50, #51, #52, #53, #54, #55.

**Source:** [Referencial Camões PLE](https://www.instituto-camoes.pt/images/REFERENCIAL_ebook.pdf) (Direção de Serviços de Língua e Cultura, Camões — Instituto da Cooperação e da Língua, I.P., 1st ed., September 2017, ISBN 978-989-8751-10-2). Freely downloadable — no access blocker, corrected from an earlier version of this doc that assumed otherwise. One real limitation remains: the printed/PDF edition explicitly states it presents only an _illustrative excerpt_ of each inventory ("optou-se por apresentar apenas uma parte de cada um dos inventários, a título ilustrativo", p.10) — the complete inventories live behind a searchable web interface at the [Centro Virtual Camões](https://www.instituto-camoes.pt/activity/centro-virtual/referencial-camoes-ple) that isn't fetchable from here. So this doc now reflects the real category _structure_ (authoritative) plus everything the PDF excerpt actually shows, not a claim of 100% vocabulary completeness.

## Content reviewers (spec C6, RK8)

A level counts as reviewed only when its mapping doc records a named human reviewer and a date. The reviewer for each language is an open owner question (#298).

| Language                          | Reviewer             | Levels with a recorded review                                              |
| --------------------------------- | -------------------- | -------------------------------------------------------------------------- |
| pt-PT, es-ES, de-DE, fr-FR, it-IT | not yet named (#298) | none recorded centrally; per-language docs say which levels are unverified |

**Item audit of pt-PT A1–A2 (#315, 2026-12-24).** An AI model read all 208 items. Ten certain errors were corrected and 25 items are marked for a human in [`pt-cefr-review-queue.md`](pt-cefr-review-queue.md). This is a worklist, not a review, so the table above is unchanged.

## Status legend

| Status         | Meaning                                                                                |
| -------------- | -------------------------------------------------------------------------------------- |
| ✅ Realised    | Node exists in `cefr-nodes/`, paired en-GB/pt-PT realisations exist in `realisations/` |
| 🟡 Node only   | Node exists in `cefr-nodes/`, no realisations yet                                      |
| ⬜ Not started | Identified but no node file yet                                                        |

## A1 nodes in the repo

| nodeId         | Skill              | Can-Do                                                                    | Status      |
| -------------- | ------------------ | ------------------------------------------------------------------------- | ----------- |
| A1-GREET-001   | spoken_interaction | Can greet people and respond to greetings                                 | ✅ Realised |
| A1-GREET-002   | spoken_interaction | Can use basic formulas for leave-taking                                   | ✅ Realised |
| A1-INTRO-001   | spoken_interaction | Can introduce themselves and others                                       | ✅ Realised |
| A1-INTRO-002   | spoken_interaction | Can ask and answer basic questions about personal details                 | ✅ Realised |
| A1-NUMB-001    | reading            | Can recognize and write numbers 1-100                                     | ✅ Realised |
| A1-FOOD-001    | reading            | Can identify common food and drink items                                  | ✅ Realised |
| A1-THANK-001   | spoken_interaction | Can express thanks and respond to thanks                                  | ✅ Realised |
| A1-SORRY-001   | spoken_interaction | Can apologise and respond to apologies                                    | ✅ Realised |
| A1-LOC-001     | spoken_interaction | Can ask for and understand simple directions                              | ✅ Realised |
| A1-TIME-001    | reading            | Can understand basic time and date expressions                            | ✅ Realised |
| A1-REQUEST-001 | spoken_interaction | Can make simple requests using polite forms                               | ✅ Realised |
| A1-OFFER-001   | spoken_production  | Can offer things and make simple invitations                              | ✅ Realised |
| A1-OPIN-001    | spoken_production  | Can express simple opinions about everyday topics                         | ✅ Realised |
| A1-CAPAB-001   | spoken_production  | Can express ability and inability to do things                            | ✅ Realised |
| A1-WANT-001    | spoken_production  | Can express simple desires and intentions                                 | ✅ Realised |
| A1-FEEL-001    | listening          | Can understand and express basic emotions                                 | ✅ Realised |
| A1-CLARIFY-001 | spoken_interaction | Can ask someone to repeat or clarify                                      | ✅ Realised |
| A1-BODY-001    | reading            | Can identify basic body parts and simple health vocabulary                | ✅ Realised |
| A1-FAMILY-001  | reading            | Can identify immediate family members and basic physical appearance terms | ✅ Realised |
| A1-HOBBY-001   | reading            | Can identify common hobbies and free-time activities                      | ✅ Realised |
| A1-ROUTINE-001 | reading            | Can identify common daily-life objects and rooms in a home                | ✅ Realised |
| A1-SHOP-001    | reading            | Can identify basic shopping and money vocabulary                          | ✅ Realised |
| A1-FORM-001    | writing            | Can fill in a simple form with basic personal details                     | ✅ Realised |

A1 Coverage: 23/23 nodes fully realised (100%). All 5 CEFR skills now have at least one A1 node (#50's last remaining gap — `writing` — closed by A1-FORM-001, mapped to Referencial Camões Category B "Trocar informações" and AIMA's A1M1 module, both already covered by spoken nodes but never in writing modality until now).

## A2 nodes in the repo

| nodeId        | Skill              | Can-Do                                               | Status      |
| ------------- | ------------------ | ---------------------------------------------------- | ----------- |
| A2-JOB-001    | spoken_production  | Can describe my job and working hours                | ✅ Realised |
| A2-JOB-002    | spoken_production  | Can talk about daily work routines                   | ✅ Realised |
| A2-JOB-003    | reading            | Can understand simple job advertisements             | ✅ Realised |
| A2-STUDY-001  | spoken_production  | Can describe my studies and qualifications           | ✅ Realised |
| A2-STUDY-002  | spoken_interaction | Can talk about my educational background             | ✅ Realised |
| A2-STUDY-003  | reading            | Can understand simple academic texts                 | ✅ Realised |
| A2-PAST-001   | spoken_production  | Can describe past events and experiences             | ✅ Realised |
| A2-PAST-002   | spoken_production  | Can talk about changes over time                     | ✅ Realised |
| A2-PAST-003   | listening          | Can understand simple narratives about the past      | ✅ Realised |
| A2-PAST-004   | writing            | Can compare past and present situations              | ✅ Realised |
| A2-HABIT-001  | spoken_production  | Can describe recent changes in habits                | ✅ Realised |
| A2-HABIT-002  | listening          | Can talk about recent activities                     | ✅ Realised |
| A2-HABIT-003  | reading            | Can understand simple news items about recent events | ✅ Realised |
| A2-NEWS-001   | reading            | Can understand simple news articles                  | ✅ Realised |
| A2-NEWS-002   | spoken_production  | Can describe events reported in the media            | ✅ Realised |
| A2-NEWS-003   | spoken_production  | Can express basic opinions about news items          | ✅ Realised |
| A2-CULT-001   | listening          | Can talk about cultural events and traditions        | ✅ Realised |
| A2-CULT-002   | spoken_interaction | Can describe simple aspects of different cultures    | ✅ Realised |
| A2-CULT-003   | spoken_production  | Can express opinions about cultural topics           | ✅ Realised |
| A2-HEALTH-001 | spoken_interaction | Can describe symptoms and understand medical advice  | ✅ Realised |

A2 Coverage: 20/20 nodes fully realised (100%).

## B1 nodes in the repo

| nodeId           | Skill              | Can-Do                                                                    | Status      |
| ---------------- | ------------------ | ------------------------------------------------------------------------- | ----------- |
| B1-SOCIAL-001    | spoken_interaction | Can handle most situations while travelling in a Portuguese-speaking area | ✅ Realised |
| B1-SOCIAL-002    | spoken_interaction | Can engage in extended conversation on familiar topics                    | ✅ Realised |
| B1-SOCIAL-003    | spoken_interaction | Can express and respond to feelings and opinions during conversations     | ✅ Realised |
| B1-SOCIAL-004    | spoken_production  | Can keep a conversation going by inviting opinions and reacting           | ✅ Realised |
| B1-OPINION-001   | spoken_production  | Can express opinions with supporting reasons                              | ✅ Realised |
| B1-OPINION-002   | spoken_interaction | Can agree and disagree politely                                           | ✅ Realised |
| B1-OPINION-003   | spoken_production  | Can describe advantages and disadvantages                                 | ✅ Realised |
| B1-OPINION-004   | writing            | Can write simple opinions about current events                            | ✅ Realised |
| B1-DISCOURSE-001 | spoken_interaction | Can use connectors to link ideas in extended speech                       | ✅ Realised |
| B1-DISCOURSE-002 | spoken_production  | Can narrate events in correct temporal sequence                           | ✅ Realised |
| B1-DISCOURSE-003 | spoken_production  | Can describe cause and effect relationships                               | ✅ Realised |
| B1-DISCOURSE-004 | writing            | Can write a simple narrative with temporal markers                        | ✅ Realised |
| B1-DISCOURSE-005 | writing            | Can write short reports describing experiences                            | ✅ Realised |
| B1-TEXT-001      | reading            | Can understand factual articles on topics of interest                     | ✅ Realised |
| B1-TEXT-002      | reading            | Can identify the main points in news articles                             | ✅ Realised |
| B1-TEXT-003      | reading            | Can read simple technical information in their field                      | ✅ Realised |
| B1-TEXT-004      | writing            | Can write straightforward connected text on familiar topics               | ✅ Realised |
| B1-TEXT-005      | writing            | Can write a letter or email describing experiences and impressions        | ✅ Realised |

B1 Coverage: 18/18 nodes fully realised (100%).

## B2 nodes in the repo

| nodeId         | Skill              | Can-Do                                                                                     | Status      |
| -------------- | ------------------ | ------------------------------------------------------------------------------------------ | ----------- |
| B2-SOCIAL-001  | spoken_interaction | Can interact with a degree of fluency and spontaneity                                      | ✅ Realised |
| B2-SOCIAL-002  | spoken_interaction | Can take an active part in discussions in familiar contexts                                | ✅ Realised |
| B2-SOCIAL-003  | spoken_interaction | Can sustain my viewpoint by putting forward relevant arguments                             | ✅ Realised |
| B2-SOCIAL-004  | spoken_interaction | Can explain a viewpoint on a topical issue giving the advantages and disadvantages         | ✅ Realised |
| B2-ARGUE-001   | spoken_production  | Can construct a chain of reasoning                                                         | ✅ Realised |
| B2-ARGUE-002   | spoken_production  | Can justify my viewpoint on topical issues                                                 | ✅ Realised |
| B2-ARGUE-003   | spoken_production  | Can develop an argument systematically with appropriate highlighting of significant points | ✅ Realised |
| B2-ARGUE-004   | writing            | Can sustain my viewpoint by providing relevant supporting detail                           | ✅ Realised |
| B2-TEXT-001    | reading            | Can read with a large degree of independence on familiar topics                            | ✅ Realised |
| B2-TEXT-002    | reading            | Can understand articles and reports concerned with contemporary problems                   | ✅ Realised |
| B2-TEXT-003    | reading            | Can recognise the line of argument in the treatment of the issue presented                 | ✅ Realised |
| B2-TEXT-004    | reading            | Can understand the main conclusions of clearly signposted argumentative texts              | ✅ Realised |
| B2-SPOKEN-001  | listening          | Can understand extended speech and lectures and follow complex lines of argument           | ✅ Realised |
| B2-SPOKEN-002  | listening          | Can understand most TV news, current affairs programmes and films                          | ✅ Realised |
| B2-SPOKEN-003  | listening          | Can understand the main ideas of complex speech on both concrete and abstract topics       | ✅ Realised |
| B2-WRITTEN-001 | writing            | Can write clear, detailed text on a wide range of subjects                                 | ✅ Realised |
| B2-WRITTEN-002 | writing            | Can write an essay or report that develops an argument                                     | ✅ Realised |
| B2-WRITTEN-003 | writing            | Can write with correct spelling and punctuation                                            | ✅ Realised |

B2 Coverage: 18/18 nodes fully realised (100%).

**B2 Design:** Topic-based grouping (SOCIAL, ARGUE, TEXT, SPOKEN, WRITTEN) with CEFR category mapping. Grammar progression: future subjunctive, reported speech (complex), mixed conditionals, passive voice, extended relative clauses, advanced discourse markers.

## C1 nodes in the repo

| nodeId              | Skill              | Can-Do                                                                                                                                                       | Status      |
| ------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| C1-SOCIAL-001       | spoken_interaction | Can express him/herself fluently and spontaneously without much obvious searching for expressions                                                            | ✅ Realised |
| C1-SOCIAL-002       | spoken_interaction | Can use language flexibly and effectively for social purposes in a wide range of contexts                                                                    | ✅ Realised |
| C1-ARGUE-001        | spoken_production  | Can present clear, detailed descriptions of complex subjects integrating sub-themes and developing particular points                                         | ✅ Realised |
| C1-ARGUE-002        | spoken_production  | Can develop an argument systematically with appropriate highlighting of significant points and relevant supporting detail while evaluating counter-arguments | ✅ Realised |
| C1-ARGUE-003        | spoken_production  | Can express subtle shades of meaning using a wide range of qualifying devices                                                                                | ✅ Realised |
| C1-ARGUE-004        | writing            | Can sustain a viewpoint in writing by providing relevant supporting detail and evaluating counter-arguments                                                  | ✅ Realised |
| C1-TEXT-001         | reading            | Can understand a wide range of demanding, longer texts and recognise implicit meaning                                                                        | ✅ Realised |
| C1-TEXT-002         | reading            | Can understand specialised articles and longer technical instructions, even when not related to their own field                                              | ✅ Realised |
| C1-TEXT-003         | reading            | Can appreciate contemporary literary texts including idiomatic, cultural and historic allusions                                                              | ✅ Realised |
| C1-TEXT-004         | reading            | Can understand complex argumentative texts and identify the author's line of argumentation, claims, evidence and conclusion                                  | ✅ Realised |
| C1-SPOKEN-001       | spoken_production  | Can give elaborate descriptions and narratives, embedding sub-themes, developing particular aspects and rounding off with an appropriate conclusion          | ✅ Realised |
| C1-SPOKEN-002       | spoken_production  | Can express ideas and opinions without much searching for expressions, using idiomatic expressions appropriately                                             | ✅ Realised |
| C1-SPOKEN-003       | spoken_interaction | Can keep up a fluent conversation on abstract and complex topics, using a variety of devices to structure and emphasise discourse                            | ✅ Realised |
| C1-SPOKEN-004       | listening          | Can understand extended speech even when it is not clearly structured and when relationships are only implied and not signalled explicitly                   | ✅ Realised |
| C1-SPOKEN-005       | listening          | Can understand television programmes and films without too much effort                                                                                       | ✅ Realised |
| C1-WRITTEN-001      | writing            | Can write a convincing, coherent text on abstract and topical subjects, adapting the register to the intended reader                                         | ✅ Realised |
| C1-WRITTEN-002      | writing            | Can write a critical review of a film, exhibition or work, choosing the style appropriate to the intended publication                                        | ✅ Realised |
| C1-WRITTEN-003      | writing            | Can write a well-structured personal narrative of a complex experience with a coherent, convincing and personal point of view                                | ✅ Realised |
| C1-ACADEMIC-001     | writing            | Can write a dissertation or report of substance, presenting a reasoned conclusion and engaging with the sources consulted                                    | ✅ Realised |
| C1-ACADEMIC-002     | spoken_production  | Can present complex content to a specialist or general audience, structuring the talk coherently and adapting it to the listeners                            | ✅ Realised |
| C1-PROFESSIONAL-001 | spoken_interaction | Can make a well-structured proposal or presentation in a professional context and deal confidently with questions and objections                             | ✅ Realised |
| C1-PROFESSIONAL-002 | writing            | Can write clear, well-structured documents on complex subjects in a formal professional register, highlighting decisive points                               | ✅ Realised |
| C1-NUANCED-001      | spoken_interaction | Can handle a disagreement in a conversation with nuance, adjusting the choice of expression to the interlocutor and the stakes                               | ✅ Realised |
| C1-LITERARY-001     | reading            | Can appreciate the wider, implicit layers of meaning in literary texts, including allusion, irony and cultural reference                                     | ✅ Realised |
| C1-MEDIATION-001    | spoken_production  | Can explain a complicated issue in a way that makes it accessible to a non-expert, reformulating and simplifying without losing accuracy                     | ✅ Realised |

C1 Coverage: 25/25 nodes fully realised (100%).

**C1 Design:** Grouping extends B2's topic-based set (SOCIAL, ARGUE, TEXT, SPOKEN, WRITTEN) with five new groups (ACADEMIC, PROFESSIONAL, NUANCED, LITERARY, MEDIATION). Grammar progression: compound subjunctive tenses, cleft sentences, inversion, ellipsis, nuanced modality, register switching, idiomatic expressions, advanced connectors. Two listening nodes (C1-SPOKEN-004/005) were added in a follow-up to restore listening coverage, which authoring had rebalanced away.

**C1 category coverage:** The same Category A–G function structure remains the substrate at C1; the 25 C1 nodes map onto it across all seven categories (e.g. **C. Influir sobre o interlocutor** → C1-ARGUE-002/003, C1-PROFESSIONAL-001; **D. Exprimir posicionamentos** → C1-ARGUE-001/004, C1-NUANCED-001; **F. Organizar o discurso** → C1-ARGUE-002, C1-ACADEMIC-002, C1-WRITTEN-002; **G. Regular a comunicação** → C1-SOCIAL-002, C1-MEDIATION-001).

> **Note on C1 skill distribution:** Authoring rebalanced the original spec's planned distribution (2 listening, 6 reading, 3 spoken_interaction, 5 spoken_production, 7 writing — see `plans/archive/2026-09-21-c1-content-design.md` §Node Inventory, which slated much of the SPOKEN group as listening). Two listening nodes (C1-SPOKEN-004/005) were added in a follow-up to restore listening coverage at C1.

## Skill distribution (A1–C2 combined)

Recomputed directly from `grep skill: src/content/cefr-nodes/*.yaml` rather than hand-copied, after finding two per-level errors this way (A1-FAMILY-001/A1-HOBBY-001 mislabeled `spoken_production` instead of `reading`; B1's row undercounted `spoken_interaction`/`spoken_production` by one each). This table previously stopped at C1 even though C2 content has existed (and been 100% realised) since #61 — the C1-only combined view was simply never updated when C2 landed; C2 always had its own disconnected subsection below instead.

| Skill              | A1     | A2     | B1     | B2     | C1     | C2     | Total   |
| ------------------ | ------ | ------ | ------ | ------ | ------ | ------ | ------- |
| listening          | 1      | 3      | 0      | 3      | 2      | 1      | 10      |
| reading            | 8      | 4      | 3      | 4      | 5      | 3      | 27      |
| spoken_interaction | 9      | 3      | 5      | 4      | 5      | 6      | 32      |
| spoken_production  | 4      | 9      | 5      | 3      | 7      | 2      | 30      |
| writing            | 1      | 1      | 5      | 4      | 6      | 8      | 25      |
| **Total**          | **23** | **20** | **18** | **18** | **25** | **20** | **124** |

## Referencial Camões's real function category structure (Componente Pragmática, Part II)

The document organizes communicative functions into 7 categories, each with subcategories, present at every CEFR level including A1 (realisations get simpler, not the categories themselves). This is the actual authoritative structure — not inferred or invented:

| Category                                   | Subcategories (A1-relevant)                                                                                                               | Repo coverage                                                                                     |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **A. Interagir socialmente**               | 1. Estabelecer contactos sociais; 2. Cortesia; 3. Apresentações                                                                           | ✅ A1-GREET-001/002, A1-INTRO-001, A1-THANK-001, A1-SORRY-001, A2-CULT-001/002/003, A2-HEALTH-001 |
| **B. Trocar informações**                  | 1. Solicitar informação; 2. Transmitir informação; 3. Confirmar/corrigir                                                                  | ✅ A1-INTRO-002, A1-LOC-001, A1-TIME-001, A2-JOB-001/002/003, A2-STUDY-001/002/003                |
| **C. Influir sobre o interlocutor**        | 1. Pedir e ordenar; 2. Oferecer/convidar/sugerir; 3. Aconselhar/advertir; 4. Prometer                                                     | ✅ A1-REQUEST-001, A1-OFFER-001                                                                   |
| **D. Exprimir posicionamentos e atitudes** | 1. Opinião; 2. Apreciação; 3. Concordância/discordância; 4. Conhecimento; 5. Certeza/possibilidade; 6. Capacidade; 7. Obrigação/permissão | ✅ A1-OPIN-001, A1-CAPAB-001, A2-NEWS-003, A2-CULT-003                                            |
| **E. Expressar desejos e emoções**         | 1. Desejos e intenções; 2. Emoções                                                                                                        | ✅ A1-WANT-001, A1-FEEL-001, A2-PAST-001/002/003/004, A2-HABIT-001/002/003                        |
| **F. Organizar o discurso**                | Iniciar/mudar de tema, exemplificar, comparar, concluir... (15 subcats, mostly B1+)                                                       | ⬜ out of scope at A2                                                                             |
| **G. Regular a comunicação**               | 1. Gerir a interação; 2. Garantir a intercompreensão                                                                                      | ✅ A1-CLARIFY-001                                                                                 |

## Cross-reference: AIMA "Português Para Todos" module list

For context when planning future nodes, here are the module _titles_ from AIMA's (Agência para a Integração, Migrações e Asilo) Portuguese-for-migrants course — titles only, not the course's copyrighted content itself (audio/text/images), which isn't reusable here without a license. Useful as an independent cross-check that our topic priorities line up with what another real-world A1 Portuguese course covers:

**Utilizador Elementar (A1/A2):**
A1M1 Identificação e Caracterização Pessoal · A1M2 Vida Quotidiana · A1M3 Alimentação · A1M4 Festas e Tempos Livres · A1M5 Compras, Serviços e Direções · A1M6 O Corpo Humano e a Saúde · A2M7 Profissões e Trabalho · A2M8 Estudos e Experiência Profissional · A2M9 Passado e Presente · A2M10 Hábitos Recentes · A2M11 Notícias e Outros Textos · A2M12 Cidadania e Diversidade Cultural

**Module coverage:**

| Module | Topic                             | Repo coverage                               |
| ------ | --------------------------------- | ------------------------------------------- |
| A1M1   | Personal identification           | ✅ A1-INTRO-001/002, A1-FAMILY-001          |
| A1M2   | Daily life                        | ✅ A1-FOOD-001, A1-TIME-001, A1-ROUTINE-001 |
| A1M3   | Food & drink                      | ✅ A1-FOOD-001                              |
| A1M4   | Leisure & free time               | ✅ A1-OFFER-001, A1-HOBBY-001               |
| A1M5   | Shopping, services & directions   | ✅ A1-LOC-001, A1-REQUEST-001, A1-SHOP-001  |
| A1M6   | Body & health                     | ✅ A1-FEEL-001, A1-BODY-001                 |
| A2M7   | Professions & work                | ✅ A2-JOB-001/002/003                       |
| A2M8   | Studies & professional experience | ✅ A2-STUDY-001/002/003                     |
| A2M9   | Past & present                    | ✅ A2-PAST-001/002/003/004                  |
| A2M10  | Recent habits                     | ✅ A2-HABIT-001/002/003                     |
| A2M11  | News & texts                      | ✅ A2-NEWS-001/002/003                      |
| A2M12  | Citizenship & cultural diversity  | ✅ A2-CULT-001/002/003                      |

## pt-PT realisation totals

| Level     | Vocabulary items | Grammar points | Files   |
| --------- | ---------------- | -------------- | ------- |
| A1        | 102              | 17             | 17      |
| A2        | 102              | 12             | 17      |
| B1        | 102              | 12             | 17      |
| B2        | 102              | 12             | 17      |
| C1        | 150              | 25             | 25      |
| C2        | 120              | 20             | 20      |
| **Total** | **678**          | **98**         | **113** |

## C2 nodes in the repo (EN→PT)

All 20 C2 `cefr-nodes/` are language-agnostic Can-Do statements sourced from the CEFR C2 descriptors (Council of Europe). CEFR Can-Do statements describe communicative ability, not any one language, so this epic created paired en-GB/pt-PT realisations.

| nodeId              | Skill              | Can-Do                                                                                | Status      |
| ------------------- | ------------------ | ------------------------------------------------------------------------------------- | ----------- |
| C2-MODALITY-001     | spoken_interaction | Can express spontaneously, fluently and precisely, differentiating finer shades       | ✅ Realised |
| C2-MODALITY-002     | spoken_production  | Can present a clear, smoothly-flowing accurate description or argument                | ✅ Realised |
| C2-MODALITY-003     | listening          | Can understand any kind of spoken language at fast native speed                       | ✅ Realised |
| C2-MODALITY-004     | reading            | Can understand virtually everything heard or read, summarising from different sources | ✅ Realised |
| C2-MODALITY-005     | writing            | Can write clear, smoothly-flowing text on a complex subject with appropriate style    | ✅ Realised |
| C2-SUMMARY-001      | writing            | Can summarise concisely information from extended spoken and written sources          | ✅ Realised |
| C2-ARGUE-001        | writing            | Can select appropriate formulation from a broad range of language                     | ✅ Realised |
| C2-ARGUE-002        | spoken_interaction | Can take active part in discussion in all registers, constructing chains of reasoning | ✅ Realised |
| C2-NUANCE-001       | spoken_interaction | Can express clearly and precisely, differentiating finer shades of meaning            | ✅ Realised |
| C2-PROFESSIONAL-001 | writing            | Can write excellent, well-structured summaries of complex factual material            | ✅ Realised |
| C2-PROFESSIONAL-002 | spoken_interaction | Can express fluently with near-native command of vocabulary and syntax                | ✅ Realised |
| C2-LITERARY-001     | reading            | Can read and appreciate complex literary texts, poetry, song lyrics, opinion pieces   | ✅ Realised |
| C2-LITERARY-002     | writing            | Can write with precision and subtlety, adapting style to text and audience            | ✅ Realised |
| C2-ACADEMIC-001     | writing            | Can write clearly and fluently on complex subjects with coherent, convincing text     | ✅ Realised |
| C2-ACADEMIC-002     | spoken_production  | Can present clear, detailed and accurate descriptions of complex subjects             | ✅ Realised |
| C2-MEDIATION-001    | spoken_interaction | Can act as effective intermediary, simplifying messages and resolving disagreements   | ✅ Realised |
| C2-MEDIATION-002    | reading            | Can understand all forms of written language including abstract and complex texts     | ✅ Realised |
| C2-SOCIAL-001       | spoken_interaction | Can interact with native speakers with fluency, spontaneity and precision             | ✅ Realised |
| C2-WRITTEN-001      | writing            | Can write clear, detailed texts developing arguments and hypotheses                   | ✅ Realised |
| C2-WRITTEN-002      | writing            | Can write with precision and subtlety, conveying intended effect on the reader        | ✅ Realised |

C2 Coverage: 20/20 nodes fully realised (100%).

### C2 skill distribution

| Skill              | Count | Nodes                                                                                               |
| ------------------ | ----- | --------------------------------------------------------------------------------------------------- |
| spoken_interaction | 6     | MODALITY-001/003, ARGUE-002, NUANCE-001, PROFESSIONAL-002, MEDIATION-001, SOCIAL-001                |
| spoken_production  | 2     | MODALITY-002, ACADEMIC-002                                                                          |
| writing            | 8     | MODALITY-005, SUMMARY-001, ARGUE-001, PROFESSIONAL-001, LITERARY-002, ACADEMIC-001, WRITTEN-001/002 |
| reading            | 3     | MODALITY-004, LITERARY-001, MEDIATION-002                                                           |
| listening          | 1     | MODALITY-003                                                                                        |

## Process for adding a node

1. Identify the Can-Do statement in Referencial Camões.
2. Add a row to the table above as "Not started".
3. Create the `cefr-nodes/` YAML file (see #3) — row becomes "🟡 Node only".
4. Author paired `en-GB`/`pt-PT` realisations (see #4, #7) — row becomes "✅ Realised".
