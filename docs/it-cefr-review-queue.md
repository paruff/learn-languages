# it-IT A1–C2 review queue (#317)

Item-by-item audit of every it-IT A1–C2 vocabulary item against its concept, its gloss and its example. It lists what was corrected and every item the audit was not sure of. **The audit was done by an AI model on 2026-12-29. It did not consult the _Profilo della lingua italiana_ (Spinelli and Parizzi) or any other Italian CEFR inventory, and no Italian speaker has checked it. It is not the review that [#160](https://github.com/paruff/learn-languages/issues/160) requires**; it is the worklist for that review.

## Scope and method

- 937 items in 154 files (`src/content/realisations/it-IT/`): 923 share a concept with the en-GB item for the same node, 14 do not.

| Level | Files | Items read | Shared concept | Not shared | Corrected items | Queued |
| ----- | ----- | ---------- | -------------- | ---------- | --------------- | ------ |
| A1    | 24    | 157        | 143            | 14         | 123             | 14     |
| A2    | 30    | 180        | 180            | 0          | 1               | 3      |
| B1    | 35    | 210        | 210            | 0          | 9               | 17     |
| B2    | 20    | 120        | 120            | 0          | 0               | 5      |
| C1    | 25    | 150        | 150            | 0          | 3               | 7      |
| C2    | 20    | 120        | 120            | 0          | 1               | 5      |
| Total | 154   | 937        | 923            | 14         | 137             | 51     |

- Each item was read for four things: the `term` has the sense of the `concept`; `translation` is the single en-GB term; `exampleTranslation` translates the Italian `example`; the Italian is correct and plausible for Italy.
- Grammar points were not audited.
- No positional drift of the kind reverted in #155 was found.
- **Most A1 example translations did not translate their Italian example.** 121 of the 157 A1 translations were rewritten. Most said something else altogether; the rest added or dropped words. Several named another language or place ("in German", "Fahrrad", "Lisbon"), so they seem to have been written for other sentences. They were visible in lessons and in reviews.
- 23 nouns have no `gender`. Most carry their article or are plural. They were left as they are.
- Items not listed here read as correct to the auditor. That is an AI opinion, not a sign-off.

Each flagged item also carries a `# REVIEW #317 (A|B|C): …` comment above it in its YAML file. Remove the comment and the row here when the item is resolved. Suggestions under "Consider" are not verified.

| Severity | Means                                                                                      | Count |
| -------- | ------------------------------------------------------------------------------------------ | ----- |
| A        | The card probably teaches a wrong or misleading pairing. Decide before learners rely on it | 13    |
| B        | Doubt about sense, register or Italian usage. An Italian speaker should decide             | 14    |
| C        | Minor: a literal rendering, an unnatural example, or a note                                | 24    |

| Level | A   | B   | C   |
| ----- | --- | --- | --- |
| A1    | 3   | 5   | 6   |
| A2    | 0   | 0   | 3   |
| B1    | 8   | 6   | 3   |
| B2    | 0   | 1   | 4   |
| C1    | 2   | 1   | 4   |
| C2    | 0   | 1   | 4   |

## Corrected in this audit

138 field changes on 137 items: 126 `exampleTranslation`, 7 `gender`, 3 `term`, 1 `example`, 1 `translation`. Only errors judged to have one possible correction were changed. The new wording is the auditor's.

The three `term` changes fix misspellings of "parafrasare". Their IDs are in `src/content/shipped-id-exceptions.txt` as spelling fixes (spec C12) for the owner to confirm.

### A1

| Item               | Field                | Was                                          | Now                                    |
| ------------------ | -------------------- | -------------------------------------------- | -------------------------------------- |
| A1-BODY-001-002    | `exampleTranslation` | Her hand is cold.                            | I have an injured hand.                |
| A1-BODY-001-003    | `exampleTranslation` | My foot hurts after running.                 | My foot hurts.                         |
| A1-BODY-001-004    | `exampleTranslation` | He has green eyes.                           | I have two eyes.                       |
| A1-BODY-001-005    | `exampleTranslation` | I broke my arm last year.                    | My arm is tired.                       |
| A1-BODY-001-006    | `exampleTranslation` | His leg is swollen.                          | My leg hurts.                          |
| A1-CAPAB-001-001   | `exampleTranslation` | I can swim well.                             | I can speak Italian.                   |
| A1-CAPAB-001-002   | `exampleTranslation` | I can't sing.                                | I can't come today.                    |
| A1-CAPAB-001-003   | `exampleTranslation` | I understand German, but I don't speak well. | I understand the question well.        |
| A1-CAPAB-001-004   | `exampleTranslation` | I don't know.                                | I already know the answer.             |
| A1-CAPAB-001-005   | `exampleTranslation` | Can you help me?                             | I am able to help you.                 |
| A1-CAPAB-001-006   | `exampleTranslation` | I can't come today.                          | I am not able to arrive on time.       |
| A1-CLARIFY-001-001 | `exampleTranslation` | Sorry, can you repeat that, please?          | Can you repeat that, please?           |
| A1-CLARIFY-001-002 | `exampleTranslation` | How do you say "library" in German?          | How do you say "x" in Italian?         |
| A1-CLARIFY-001-003 | `exampleTranslation` | Sorry, I don't understand.                   | I don't understand the sentence.       |
| A1-CLARIFY-001-004 | `exampleTranslation` | Can you speak more slowly, please?           | Please speak more slowly.              |
| A1-CLARIFY-001-005 | `exampleTranslation` | What does "Fahrrad" mean?                    | What does this word mean?              |
| A1-CLARIFY-001-006 | `exampleTranslation` | Can you spell your name, please?             | Can you write the word, please?        |
| A1-FAMILY-001-001  | `exampleTranslation` | My mother is called Ana.                     | My mother is very kind.                |
| A1-FAMILY-001-002  | `exampleTranslation` | My father works in Lisbon.                   | My father works in Turin.              |
| A1-FAMILY-001-003  | `exampleTranslation` | I have a younger brother.                    | My brother is older than me.           |
| A1-FAMILY-001-004  | `example`            | La mia sorella è studentessa.                | Mia sorella è studentessa.             |
| A1-FAMILY-001-004  | `exampleTranslation` | My sister is a teacher.                      | My sister is a student.                |
| A1-FAMILY-001-005  | `exampleTranslation` | My father is tall.                           | My brother is tall.                    |
| A1-FAMILY-001-006  | `gender`             | feminine                                     | masculine                              |
| A1-FEEL-001-001    | `exampleTranslation` | I am very happy today.                       | I am happy today.                      |
| A1-FEEL-001-002    | `exampleTranslation` | He is sad.                                   | I am sad about the news.               |
| A1-FEEL-001-003    | `exampleTranslation` | I am very tired.                             | I am very tired this evening.          |
| A1-FEEL-001-005    | `exampleTranslation` | She is sick.                                 | I am ill and I am staying at home.     |
| A1-FEEL-001-010    | `translation`        | I'm hungry/thirsty                           | I'm hungry                             |
| A1-FOOD-001-002    | `exampleTranslation` | I eat bread for breakfast.                   | I would like a sandwich with bread.    |
| A1-FOOD-001-003    | `exampleTranslation` | Would you like coffee?                       | I like coffee in the morning.          |
| A1-FOOD-001-005    | `exampleTranslation` | I eat an apple.                              | I eat an apple every day.              |
| A1-FORM-001-002    | `exampleTranslation` | My surname is Silva.                         | My surname is Rossi.                   |
| A1-FORM-001-003    | `exampleTranslation` | Nationality: British.                        | My nationality is Italian.             |
| A1-FORM-001-004    | `exampleTranslation` | Please write your address in the box below.  | Your address is 12 Via Roma.           |
| A1-FORM-001-005    | `exampleTranslation` | Date of birth: 12/05/1990.                   | Date of birth: 15/03/1992.             |
| A1-GREET-001-002   | `exampleTranslation` | Good morning, Mr. Schmidt.                   | Good morning, Mr Rossi.                |
| A1-GREET-001-003   | `exampleTranslation` | Good evening, ladies and gentlemen.          | Good evening, Mrs Bianchi.             |
| A1-GREET-002-001   | `exampleTranslation` | Goodbye, see you tomorrow.                   | Goodbye, see you soon!                 |
| A1-GREET-002-002   | `exampleTranslation` | Bye, take care!                              | Bye, see you tomorrow.                 |
| A1-GREET-002-003   | `exampleTranslation` | See you later at the office.                 | See you later, we'll meet later on.    |
| A1-GREET-002-004   | `exampleTranslation` | Have a good evening! See you tomorrow.       | See you tomorrow, thank you very much. |
| A1-GREET-002-006   | `exampleTranslation` | It was nice meeting you. Take care!          | Take care, and see you soon!           |
| A1-HOBBY-001-001   | `exampleTranslation` | I like to play football on Sundays.          | I play football on Saturdays.          |
| A1-HOBBY-001-002   | `exampleTranslation` | She listens to music every night.            | I listen to music every day.           |
| A1-HOBBY-001-004   | `exampleTranslation` | Shall we go to the cinema on Saturday?       | I go to the cinema on Fridays.         |
| A1-HOBBY-001-005   | `exampleTranslation` | In summer I go to the beach every day.       | I like going to the beach.             |
| A1-INTRO-001-001   | `exampleTranslation` | My name is Thomas.                           | My name is Luca.                       |
| A1-INTRO-001-003   | `exampleTranslation` | I am from England.                           | I am from Rome.                        |
| A1-INTRO-001-004   | `exampleTranslation` | I live in Berlin.                            | I live in Florence.                    |
| A1-INTRO-001-005   | `exampleTranslation` | I am 25 years old.                           | I am twenty-two years old.             |
| A1-INTRO-001-006   | `exampleTranslation` | I speak English and a little German.         | I speak English and Italian.           |
| A1-INTRO-002-001   | `exampleTranslation` | Excuse me, what is your name?                | What is your name?                     |
| A1-INTRO-002-004   | `exampleTranslation` | I am a student at the university.            | I am a medical student.                |
| A1-INTRO-002-006   | `exampleTranslation` | Excuse me, do you speak English?             | Do you speak English?                  |
| A1-LOC-001-002     | `exampleTranslation` | Go left.                                     | Turn left at the square.               |
| A1-LOC-001-003     | `exampleTranslation` | The restaurant is on the right.              | Go straight on and then right.         |
| A1-LOC-001-004     | `exampleTranslation` | Go straight ahead.                           | Carry straight on for two minutes.     |
| A1-LOC-001-005     | `exampleTranslation` | The street is long.                          | The street is very long.               |
| A1-LOC-001-006     | `exampleTranslation` | How far away is it?                          | The shop is far from here.             |
| A1-NUMB-001-001    | `exampleTranslation` | I have one brother.                          | One, two, three.                       |
| A1-NUMB-001-002    | `exampleTranslation` | There are two cats.                          | I have two brothers.                   |
| A1-NUMB-001-003    | `exampleTranslation` | I would like three coffees.                  | There are three chairs.                |
| A1-NUMB-001-004    | `exampleTranslation` | The meeting is at ten.                       | The room has ten windows.              |
| A1-NUMB-001-005    | `exampleTranslation` | I am twenty years old.                       | Twenty euros, please.                  |
| A1-OFFER-001-001   | `exampleTranslation` | Would you like a coffee?                     | Would you like a tea?                  |
| A1-OFFER-001-002   | `exampleTranslation` | Shall we go to the cinema?                   | Shall we go and eat?                   |
| A1-OFFER-001-004   | `exampleTranslation` | Thank you very much for the invitation.      | I'm inviting you to dinner.            |
| A1-OFFER-001-005   | `exampleTranslation` | Can I offer you something?                   | Can I offer you a drink?               |
| A1-OFFER-001-006   | `exampleTranslation` | Yes, with pleasure!                          | With pleasure, thank you.              |
| A1-OPIN-001-001    | `exampleTranslation` | I think that is good.                        | I think it is very beautiful.          |
| A1-OPIN-001-002    | `exampleTranslation` | I like chocolate.                            | I like the cinema.                     |
| A1-OPIN-001-003    | `exampleTranslation` | I don't like soup.                           | I don't like bitter coffee.            |
| A1-OPIN-001-004    | `exampleTranslation` | That is very good.                           | The food is very good.                 |
| A1-OPIN-001-005    | `exampleTranslation` | The weather is bad.                          | The weather is bad today.              |
| A1-OPIN-001-006    | `exampleTranslation` | I like reading.                              | I am fond of music.                    |
| A1-REQUEST-001-001 | `exampleTranslation` | Excuse me, can you help me?                  | Can you help me, please?               |
| A1-REQUEST-001-002 | `exampleTranslation` | I would like to order a coffee.              | I would like a table for two.          |
| A1-REQUEST-001-003 | `exampleTranslation` | A water, please.                             | Please give me a table.                |
| A1-REQUEST-001-004 | `exampleTranslation` | Thank you for your help.                     | Thank you very much for your help.     |
| A1-REQUEST-001-005 | `exampleTranslation` | May I pass?                                  | May I sit here?                        |
| A1-REQUEST-001-006 | `exampleTranslation` | Can you say that more slowly, please?        | Can you repeat that, please?           |
| A1-ROUTINE-001-001 | `exampleTranslation` | My house is small.                           | My house is big.                       |
| A1-ROUTINE-001-002 | `exampleTranslation` | The bedroom has a big window.                | The bedroom is quiet.                  |
| A1-ROUTINE-001-003 | `exampleTranslation` | I cook every day in the kitchen.             | The kitchen is small but practical.    |
| A1-ROUTINE-001-004 | `exampleTranslation` | I wash the clothes on Saturdays.             | I need new clothes.                    |
| A1-ROUTINE-001-005 | `exampleTranslation` | Where is the door key?                       | I have lost the key.                   |
| A1-ROUTINE-001-006 | `exampleTranslation` | My phone is on the table.                    | The phone is on the table.             |
| A1-SHOP-001-001    | `exampleTranslation` | The shop closes at seven in the evening.     | The shop opens at nine.                |
| A1-SHOP-001-002    | `exampleTranslation` | I do not have money with me.                 | I have little money today.             |
| A1-SHOP-001-003    | `exampleTranslation` | What is the price of this coat?              | What is the price?                     |
| A1-SHOP-001-004    | `exampleTranslation` | It costs ten euros.                          | It costs twenty euros.                 |
| A1-SHOP-001-005    | `exampleTranslation` | Can I pay by card?                           | I have to pay at the till.             |
| A1-SHOP-001-006    | `exampleTranslation` | The queue at the till is long.               | I am going to the till.                |
| A1-SORRY-001-001   | `exampleTranslation` | Excuse me, where is the train station?       | Sorry, I hadn't seen you.              |
| A1-SORRY-001-002   | `exampleTranslation` | I'm sorry, I can't come.                     | I'm sorry, I didn't do it on purpose.  |
| A1-SORRY-001-003   | `exampleTranslation` | No problem, that happens.                    | No problem, it's fine.                 |
| A1-SORRY-001-004   | `exampleTranslation` | It's okay, try again.                        | It's fine, everything's okay.          |
| A1-SORRY-001-005   | `exampleTranslation` | Pardon, I didn't hear you.                   | Pardon me, may I get past?             |
| A1-SORRY-001-006   | `exampleTranslation` | Excuse the disturbance.                      | Excuse me, where is the toilet?        |
| A1-THANK-001-001   | `exampleTranslation` | Thank you for your help.                     | Thank you very much for your help.     |
| A1-THANK-001-002   | `exampleTranslation` | Thank you very much for the gift!            | Thank you very much, you are kind.     |
| A1-THANK-001-003   | `exampleTranslation` | - Thank you! - You're welcome!               | You're welcome, it was a pleasure.     |
| A1-THANK-001-004   | `exampleTranslation` | - Thank you very much! - You're welcome!     | You're welcome, I'm happy to help you. |
| A1-THANK-001-005   | `exampleTranslation` | Thanks for everything.                       | Thanks for your time.                  |
| A1-THANK-001-006   | `exampleTranslation` | Thank you for your time.                     | Thank you very much for your help.     |
| A1-TIME-001-001    | `exampleTranslation` | Excuse me, what time is it?                  | What time is it?                       |
| A1-TIME-001-002    | `exampleTranslation` | Today is Monday.                             | Today is a beautiful day.              |
| A1-TIME-001-003    | `exampleTranslation` | Tomorrow I will come again.                  | Tomorrow I am leaving early.           |
| A1-TIME-001-004    | `exampleTranslation` | Yesterday I was at the cinema.               | Yesterday I went to work.              |
| A1-TIME-001-005    | `exampleTranslation` | It's three o'clock.                          | It's eight o'clock.                    |
| A1-TIME-001-006    | `exampleTranslation` | What day of the week is it today?            | On Tuesdays I work from home.          |
| A1-WANT-001-001    | `exampleTranslation` | I want to go home.                           | I want to buy a book.                  |
| A1-WANT-001-002    | `exampleTranslation` | I would like to drink a tea.                 | I would like a table for two.          |
| A1-WANT-001-003    | `exampleTranslation` | I'm going to travel tomorrow.                | I'm about to leave the house.          |
| A1-WANT-001-004    | `exampleTranslation` | I hope you are doing well.                   | I hope to see you soon.                |
| A1-WANT-001-005    | `exampleTranslation` | I wish you a nice day.                       | I wish for a bit of peace.             |
| A1-WANT-001-006    | `exampleTranslation` | That is my greatest wish.                    | The wish to travel is strong.          |
| A1-WRITE-001-001   | `exampleTranslation` | Dear Claire, here is a photo of my town.     | Dear friend, how are you?              |
| A1-WRITE-001-002   | `exampleTranslation` | Here is my new address.                      | Here is my photo.                      |
| A1-WRITE-001-003   | `exampleTranslation` | I live in Bristol.                           | I live in Florence.                    |
| A1-WRITE-001-004   | `exampleTranslation` | She is twelve years old.                     | He is my friend.                       |
| A1-WRITE-001-005   | `exampleTranslation` | See you soon, see you on Sunday!             | See you soon, we'll meet again soon.   |
| A1-WRITE-001-006   | `exampleTranslation` | Best wishes, Anna.                           | Best wishes, and see you soon.         |

### A2

| Item            | Field    | Was | Now      |
| --------------- | -------- | --- | -------- |
| A2-CULT-002-005 | `gender` | n/a | feminine |

### B1

| Item               | Field                | Was                                               | Now                                          |
| ------------------ | -------------------- | ------------------------------------------------- | -------------------------------------------- |
| B1-CLARIFY-001-003 | `term`               | paraffrasare                                      | parafrasare                                  |
| B1-OPINION-004-005 | `gender`             | feminine                                          | masculine                                    |
| B1-SOCIAL-001-004  | `exampleTranslation` | The conversation was very interesting, thank you. | The conversation was interesting, thank you. |
| B1-SOCIAL-002-005  | `term`               | paraffrare ciò che è stato ascoltato              | parafrasare ciò che è stato ascoltato        |
| B1-SUMMARY-001-004 | `term`               | paraffrasare                                      | parafrasare                                  |
| B1-TEXT-003-002    | `gender`             | feminine                                          | masculine                                    |
| B1-TEXT-005-002    | `gender`             | masculine                                         | feminine                                     |
| B1-TEXT-005-003    | `gender`             | feminine                                          | masculine                                    |
| B1-TEXT-005-004    | `gender`             | feminine                                          | masculine                                    |

### C1

| Item               | Field                | Was                                                                          | Now                                                                          |
| ------------------ | -------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| C1-NUANCED-001-002 | `exampleTranslation` | As the conversation heated up, he fine-tunes his language so as not to hurt. | As the conversation heated up, he fine-tuned his language so as not to hurt. |
| C1-NUANCED-001-003 | `exampleTranslation` | In family debates, it is wise to tread carefully when touching the matter.   | In family debates, it is wise to tread carefully.                            |
| C1-WRITTEN-002-006 | `exampleTranslation` | The final assessment is positive, with occasional reservations.              | The final assessment is positive, with some reservations.                    |

### C2

| Item                | Field                | Was                                            | Now                                            |
| ------------------- | -------------------- | ---------------------------------------------- | ---------------------------------------------- |
| C2-ACADEMIC-001-001 | `exampleTranslation` | I master advanced academic writing in English. | I master advanced academic writing in Italian. |

## Flagged for human review

### A1

| Item               | Sev | Concept                    | Term                    | Concern                                                                                                                      | Consider                                    |
| ------------------ | --- | -------------------------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| A1-BODY-001-005    | C   | `arm`                      | braccio                 | The example "Ho un braccio stanco" is unnatural Italian.                                                                     | Ho il braccio stanco                        |
| A1-CAPAB-001-001   | B   | `i-can`                    | posso                   | "posso" is mainly permission or circumstance; a learned ability such as speaking a language is usually "so".                 | confirm "posso" for "I can…"                |
| A1-CLARIFY-001-006 | A   | `can-you-spell-that`       | può scrivere la parola? | "può scrivere la parola?" asks someone to write the word, not to spell it.                                                   | Come si scrive?                             |
| A1-FOOD-001-002    | C   | `bread`                    | pane                    | "un panino con pane" (a bread roll with bread) is a nonsense example.                                                        | Vorrei un po' di pane.                      |
| A1-GREET-002-006   | A   | `take-care`                | stai attento            | "stai attento" means "be careful", not the farewell "take care".                                                             | stammi bene / abbi cura di te               |
| A1-INTRO-001-005   | B   | `i-am-years-old`           | ho anni                 | "ho anni" leaves no gap for the number, so as an answer it is not a phrase.                                                  | ho … anni                                   |
| A1-OFFER-001-004   | C   | `invitation`               | invito                  | The term is the noun "invito" but the example uses the verb "ti invito".                                                     | Grazie per l'invito.                        |
| A1-ROUTINE-001-004 | C   | `clothes`                  | abbigliamento           | The example uses "vestiti", the everyday word, and not the term "abbigliamento".                                             | vestiti, or an example with "abbigliamento" |
| A1-SORRY-001-005   | B   | `pardon`                   | perdono                 | "perdono" is mainly the noun "forgiveness"; to get past, "permesso?" is usual.                                               | permesso? / scusi                           |
| A1-THANK-001-004   | C   | `you-re-welcome-polite`    | di niente               | "di niente" is informal, but the concept is the polite "you're welcome".                                                     | si figuri / non c'è di che                  |
| A1-THANK-001-006   | B   | `thanks-formal`            | ringraziamenti          | "ringraziamenti" is the noun "thanks, acknowledgements", not a phrase for thanking someone; the example uses "vi ringrazio". | La ringrazio                                |
| A1-THANK-001-007   | B   | `thank-you-female-speaker` | Grazie                  | Italian "grazie" does not change with the speaker's gender, so the "(female speaker)" gloss misleads.                        | drop the item or reword the gloss           |
| A1-TIME-001-006    | C   | `day-of-the-week`          | giorno della settimana  | The example does not use "giorno della settimana".                                                                           | Che giorno della settimana è oggi?          |
| A1-WRITE-001-004   | A   | `he`                       | lui                     | The gloss is "He/She is … years old" but the term "lui" is only "he".                                                        | ha … anni (new ID)                          |

### A2

| Item             | Sev | Concept     | Term         | Concern                                                          | Consider                              |
| ---------------- | --- | ----------- | ------------ | ---------------------------------------------------------------- | ------------------------------------- |
| A2-CULT-002-002  | C   | `custom`    | consuetudine | The example uses "usanza", not the term "consuetudine".          | Questa consuetudine è molto antica.   |
| A2-HABIT-002-005 | C   | `activity`  | attività     | "L'attività preferita" has no "my", though the translation does. | La mia attività preferita è il nuoto. |
| A2-JOB-002-005   | C   | `sometimes` | a volte      | "prendo il pranzo fuori" is not idiomatic.                       | A volte pranzo fuori.                 |

### B1

| Item                  | Sev | Concept                | Term                                 | Concern                                                                                                          | Consider                              |
| --------------------- | --- | ---------------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| B1-CORRESPOND-001-002 | C   | `a-pen-friend`         | un amico epistolare                  | "amico epistolare" is bookish.                                                                                   | amico di penna                        |
| B1-DISCOURSE-004-005  | A   | `in-my-experience`     | in mia esperienza                    | "in mia esperienza" is a calque of the English.                                                                  | nella mia esperienza / per esperienza |
| B1-EXCHANGE-001-005   | A   | `to-make-sure`         | essere sicuro                        | "essere sicuro" is "to be sure", not "to make sure".                                                             | assicurarsi                           |
| B1-LOCATE-001-001     | A   | `to-scan-a-text`       | scansionare un testo                 | "scansionare" is to scan with a scanner, not to look through a text for information.                             | scorrere un testo                     |
| B1-MEDIA-001-001      | C   | `a-news-bulletin`      | un bollettino di notizie             | "bollettino di notizie" is literal.                                                                              | un notiziario                         |
| B1-MEDIA-001-003      | B   | `a-recorded-document`  | un documento registrato              | "documento registrato" reads as an officially registered document.                                               | una registrazione                     |
| B1-OPINION-001-001    | A   | `in-my-opinion`        | in mia opinione                      | "in mia opinione" is a calque of the English.                                                                    | a mio parere / secondo me             |
| B1-OPINION-004-005    | B   | `current-events`       | eventi attuali                       | "eventi attuali" is a calque of "current events".                                                                | l'attualità                           |
| B1-PROCEDURE-001-005  | A   | `in-order`             | per                                  | The concept is "in order" meaning in sequence (en-GB "Carry out the tasks in order"); "per" means "in order to". | in ordine (new ID)                    |
| B1-RECAP-001-003      | A   | `a-follow-up-question` | una domanda di chiarimento           | "una domanda di chiarimento" is a clarifying question, not a follow-up question.                                 | una domanda di approfondimento        |
| B1-RECAP-001-005      | B   | `the-gist`             | l'essenza                            | "l'essenza" is "the essence".                                                                                    | il succo                              |
| B1-SOCIAL-001-005     | A   | `in-my-experience`     | in mia esperienza                    | "in mia esperienza" is a calque of the English.                                                                  | nella mia esperienza / per esperienza |
| B1-SOCIAL-003-004     | C   | `to-disagree-politely` | essere in disaccordo in modo educato | "essere in disaccordo in modo educato" is a literal rendering.                                                   | dissentire con garbo                  |
| B1-SOCIAL-004-001     | A   | `to-invite-opinion`    | invitare un'opinione                 | "invitare un'opinione" is a calque; "invitare" takes a person.                                                   | chiedere un'opinione                  |
| B1-SUMMARY-001-002    | B   | `a-factual-source`     | una fonte di fatti                   | "una fonte di fatti" is a calque of "a factual source".                                                          | una fonte attendibile                 |
| B1-TEXT-001-001       | B   | `factual-article`      | articolo di attualità                | "articolo di attualità" is a current-affairs article, not a factual article.                                     | articolo informativo                  |
| B1-TEXT-004-001       | B   | `connected-text`       | testo collegato                      | "testo collegato" reads as "linked text".                                                                        | testo coeso                           |

### B2

| Item               | Sev | Concept                          | Term                       | Concern                                                               | Consider                        |
| ------------------ | --- | -------------------------------- | -------------------------- | --------------------------------------------------------------------- | ------------------------------- |
| B2-SOCIAL-001-002  | C   | `to-keep-the-conversation-going` | mantenere la conversazione | "mantenere la conversazione" lacks "viva".                            | mantenere viva la conversazione |
| B2-SPOKEN-001-001  | C   | `to-understand-extended-speech`  | capire il discorso esteso  | "il discorso esteso" is a literal rendering of "extended speech".     | discorsi lunghi e articolati    |
| B2-SPOKEN-005-001  | C   | `to-depart-from-the-script`      | allontanarsi dallo script  | "script" is an anglicism for a speaker's script.                      | allontanarsi dal copione        |
| B2-SPOKEN-005-006  | B   | `to-think-on-one-s-feet`         | ragionare sul momento      | "ragionare sul momento" misses the idiom "to think on one's feet".    | avere la risposta pronta        |
| B2-WRITTEN-001-002 | C   | `to-develop-the-writing`         | sviluppare la scrittura    | "sviluppare la scrittura" is awkward, as is the shared English gloss. | sviluppare il testo             |

### C1

| Item                    | Sev | Concept                        | Term                          | Concern                                                                                                                                              | Consider                                |
| ----------------------- | --- | ------------------------------ | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| C1-ACADEMIC-002-006     | C   | `to-refute-without-aggression` | confutare senza aggressività  | The example "Ha risposto sapendo confutare senza aggressività" is awkward.                                                                           | Ha saputo confutare senza aggressività. |
| C1-ARGUE-003-005        | A   | `to-guard-one-s-opinion`       | custodire la propria opinione | "custodire la propria opinione" is to keep an opinion to oneself, and the example does not make sense; the English concept is itself unclear.        | settle the meaning of the concept first |
| C1-LITERARY-001-002     | C   | `extended-metaphor`            | metafora estesa               | The usual term is "metafora continuata".                                                                                                             | metafora continuata                     |
| C1-PROFESSIONAL-001-003 | B   | `to-set-the-record-straight`   | chiarire la situazione        | "chiarire la situazione" is "to clarify the situation"; setting the record straight corrects a wrong account.                                        | mettere le cose in chiaro               |
| C1-SPOKEN-005-006       | C   | `to-interpret-the-tone`        | interpretare il tono          | The example does not contain "interpretare il tono".                                                                                                 | —                                       |
| C1-TEXT-003-006         | C   | `lusophone-flavour`            | sapore lusofono               | "Lusophone flavour" is a Portuguese-specific concept that teaches little about Italian; it is in the shared inventory, so it affects every language. | —                                       |
| C1-WRITTEN-003-006      | A   | `a-one-breath-effect`          | effetto di un solo respiro    | "effetto di un solo respiro" is a literal rendering that does not read as Italian.                                                                   | (si legge) tutto d'un fiato             |

### C2

| Item                 | Sev | Concept                  | Term                      | Concern                                                                        | Consider                                  |
| -------------------- | --- | ------------------------ | ------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------- |
| C2-ACADEMIC-001-004  | B   | `wide-range-of-language` | ampia gamma di linguaggio | "gamma di linguaggio" is unidiomatic.                                          | ampia gamma espressiva                    |
| C2-MEDIATION-001-001 | C   | `effective-mediation`    | mediazione efficace       | The example uses "intermediario efficace", not the term "mediazione efficace". | —                                         |
| C2-MODALITY-002-002  | C   | `appropriate-style`      | stile appropriato         | "Adatto lo stile appropriato al contesto" is odd.                              | Scelgo uno stile appropriato al contesto. |
| C2-MODALITY-004-005  | C   | `reading-with-ease`      | lettura agevole           | The example uses "con agio", not the term "lettura agevole".                   | —                                         |
| C2-SUMMARY-001-002   | C   | `extended-sources`       | fonti estese              | "fonti estese" is odd for "extended sources".                                  | fonti ampie                               |

## Near-duplicate items

Items that teach the same Italian term, compared without case or end punctuation. Some are a shared concept repeated in another node, which affects every language. 63 groups.

| Term                       | Items                                                                    |
| -------------------------- | ------------------------------------------------------------------------ |
| posso                      | A1-CAPAB-001-001, A1-REQUEST-001-005                                     |
| può ripetere per favore?   | A1-CLARIFY-001-001, A1-REQUEST-001-006                                   |
| ciao                       | A1-GREET-001-001, A1-GREET-002-002                                       |
| come stai?                 | A1-GREET-001-004, A2-SOCIAL-001-002                                      |
| piacere di conoscerti      | A1-GREET-001-006, A1-INTRO-001-002, A2-SOCIAL-001-001                    |
| musica                     | A1-HOBBY-001-002, A2-CULT-001-004                                        |
| libro                      | A1-HOBBY-001-003, A2-STUDY-003-002                                       |
| abito a                    | A1-INTRO-001-004, A1-WRITE-001-003                                       |
| penso che                  | A1-OPIN-001-001, A2-NEWS-003-001, B1-OPINION-001-002                     |
| mi piace                   | A1-OPIN-001-002, A2-CULT-003-001                                         |
| vorrei                     | A1-REQUEST-001-002, A1-WANT-001-002                                      |
| per favore                 | A1-REQUEST-001-003, A2-SOCIAL-001-003                                    |
| grazie                     | A1-REQUEST-001-004, A1-THANK-001-001, A1-THANK-001-005, A1-THANK-001-007 |
| Voglio...                  | A1-REQUEST-001-008, A1-WANT-001-001                                      |
| casa                       | A1-ROUTINE-001-001, A2-DESCRIBE-001-002                                  |
| prezzo                     | A1-SHOP-001-003, A2-SHOP-001-002                                         |
| scusi                      | A1-SORRY-001-006, A2-SOCIAL-001-004                                      |
| prego                      | A1-THANK-001-003, A1-THANK-001-008                                       |
| oggi                       | A1-TIME-001-002, A2-HABIT-002-003                                        |
| ieri                       | A1-TIME-001-004, A2-HABIT-002-002, A2-PAST-001-001                       |
| caro                       | A1-WRITE-001-001, A2-LETTER-001-004                                      |
| diverso                    | A2-CULT-002-003, A2-DESCRIBE-001-006, A2-PAST-004-006                    |
| importante                 | A2-CULT-003-003, A2-NEWS-003-004                                         |
| descrivere                 | A2-DESCRIBE-001-003, A2-NEWS-002-005, B1-DESCRIBE-001-001                |
| cambiare                   | A2-HABIT-001-005, A2-PAST-002-003                                        |
| giornale                   | A2-HABIT-003-004, A2-NEWS-001-001                                        |
| articolo                   | A2-HABIT-003-005, A2-STUDY-003-001                                       |
| appuntamento               | A2-HEALTH-001-006, A2-PLANS-001-006                                      |
| orario                     | A2-JOB-001-003, A2-SIGN-001-002                                          |
| esperienza                 | A2-JOB-003-003, A2-PAST-002-005                                          |
| succedere                  | A2-NEWS-002-001, A2-PAST-003-002                                         |
| a mio parere               | A2-NEWS-003-002, B1-SUMMARY-001-005                                      |
| perché                     | A2-OPIN-001-003, A2-WRITE-001-003                                        |
| presentare                 | A2-SOCIAL-001-005, B1-DESCRIBE-001-005                                   |
| ripetere                   | A2-STUDY-002-006, B1-CLARIFY-001-002                                     |
| parafrasare                | B1-CLARIFY-001-003, B1-SUMMARY-001-004                                   |
| a causa di                 | B1-DISCOURSE-003-001, B1-DISCOURSE-003-003                               |
| di conseguenza             | B1-DISCOURSE-003-002, B1-DISCOURSE-003-004                               |
| in mia esperienza          | B1-DISCOURSE-004-005, B1-SOCIAL-001-005                                  |
| trarre conclusioni         | B1-DISCOURSE-005-005, B2-TEXT-003-006, C1-ARGUE-002-005                  |
| trasmettere un messaggio   | B1-EXCHANGE-001-004, B2-SPOKEN-004-005                                   |
| prendere appunti           | B1-NOTES-001-001, B1-TEXT-002-006                                        |
| articolo di opinione       | B1-OPINION-004-001, C1-WRITTEN-001-002                                   |
| presentare dati a supporto | B2-ARGUE-004-002, B2-WRITTEN-002-004                                     |
| scrivere un saggio         | B2-ARGUE-004-006, B2-WRITTEN-002-001                                     |
| leggere tra le righe       | B2-TEXT-002-006, C1-SPOKEN-004-001, C1-TEXT-001-001                      |
| cambiare registro          | C1-SOCIAL-002-001, C1-SPOKEN-003-005                                     |
| conclusione appropriata    | C2-ACADEMIC-002-004, C2-MODALITY-002-006                                 |
| argomento complesso        | C2-ACADEMIC-002-005, C2-MODALITY-002-003                                 |
| catena di ragionamenti     | C2-ARGUE-002-004, C2-WRITTEN-001-005                                     |
| letteratura contemporanea  | C2-LITERARY-001-002, C2-MEDIATION-002-005                                |
| effetto voluto             | C2-LITERARY-002-002, C2-WRITTEN-002-002                                  |
| registro appropriato       | C2-LITERARY-002-003, C2-NUANCE-001-005, C2-WRITTEN-002-003               |
| stile adattato             | C2-LITERARY-002-004, C2-WRITTEN-002-004                                  |
| precisione e finezza       | C2-LITERARY-002-005, C2-WRITTEN-002-001                                  |
| espressione colta          | C2-LITERARY-002-006, C2-WRITTEN-002-005                                  |
| comunicazione efficace     | C2-MEDIATION-001-006, C2-SOCIAL-001-004                                  |
| scioltezza da madrelingua  | C2-MODALITY-001-002, C2-SOCIAL-001-001                                   |
| punti chiave               | C2-MODALITY-002-004, C2-PROFESSIONAL-001-002                             |
| stile adeguato             | C2-MODALITY-005-006, C2-WRITTEN-001-006                                  |
| precisione totale          | C2-NUANCE-001-006, C2-PROFESSIONAL-002-003                               |
| formato appropriato        | C2-PROFESSIONAL-001-003, C2-WRITTEN-001-004                              |
| sicurezza comunicativa     | C2-PROFESSIONAL-002-006, C2-SOCIAL-001-006                               |

## Still open on #160

- An Italian speaker's review of each level, recorded in [`it-cefr-mapping.md`](it-cefr-mapping.md). This queue does not replace it.
- The B1 and B2 example sentences added for #330 were read here by an AI model only.
