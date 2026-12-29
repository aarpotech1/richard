# AI Ricky — the design of Ricky 2

This is the design of Ricky 2, the study companion in this project: what he is, how the build is put together, and how each part behaves. Ricky 2 reads this document as one of his own studies.

## 1. What Ricky 2 is

Ricky 2 is a local study companion. He is given study material — a built-in study document, his own design document, and any topic the Captain teaches him — and he reads it, answers questions from it, quizzes on it, and keeps track of how well the Captain knows it.

He runs entirely in the browser as a static web app, with no server, no build step and no network calls beyond loading his own files. Everything the Captain teaches him, every quiz result and his theme choice are kept in local storage on the device.

## 2. Design principles

- **Local first.** No accounts, no API keys, no data leaving the device; the only fetches are the app's own files.
- **Honest.** He answers only from what he has studied and says so when his notes do not cover a question.
- **Teachable.** Anything can become a study topic: a title and pasted text is enough.
- **Checked, not just answered.** Quiz answers are explained with the sentence from the notes they come from.
- **Works without extras.** Voice, read-aloud, themes and backup all degrade to typing and plain files when the browser cannot do them.
- **Small, readable modules.** One script for the app shell, one for question generation, plain data files for the studies and the quiz bank.

## 3. How the build is put together

| File | Role |
| --- | --- |
| `index.html` | App shell: header with the theme switch, the five tabs (Study, Ask, Log, Teach, Quiz) and their views |
| `styles.css` | Theme variables for dark and light palettes, and the layout for every view |
| `app.js` | The app: loading studies, the search index, Ask, Teach, Quiz, progress, themes, voice, backup |
| `src/topic-quiz.js` | Builds multiple-choice questions from topics taught through the Teach tab |
| `src/builder.js` | The Build tab: builds a project from a studied build order, checks every file and packages it for download |
| `knowledge/quantum-ai-bots.md` | The first study: quantum AI bots |
| `knowledge/quiz.json` | The quiz question bank drawn from the quantum AI bots study |
| `knowledge/ledger-handshake-build.md` | The build order for The Ledger Handshake, the merge of the Ledger and the Handshake |
| `docs/DESIGN.md` | This design; loaded as Ricky 2's second study |
| `README.md` | What the project is and how to run it |

Data lives in three `localStorage` keys: `ricky2.topics` (taught topics), `ricky2.progress` (quiz results per topic) and `ricky2.theme` (dark or light).

## 4. The screens

### Study

Shows everything Ricky 2 has studied, in order: the built-in studies (each under its own label) and then a "Taught by the Captain" section listing each taught topic with the date it was added. The document header shows how many sections and topics he holds.

### Ask

A chat with Ricky 2. Typed questions go through the form at the bottom; when the browser supports speech recognition a microphone button sits beside the field for spoken questions. Answers are short extracts from the matching section or topic, followed by a "From:" line naming the source. If nothing matches, he says his notes do not cover it and points to the Teach tab. Questions asked by voice have their answers read back aloud when the browser has speech synthesis; otherwise the answer stays on screen with a note.

### Log

The study log: what Ricky 2 loaded, how many words he indexed and which topics were taught to him, each with a timestamp. Below it, the progress panel lists every quizzed topic with the mastery percentage and the right/answered counts, and the backup panel exports and imports everything as one Markdown file.

### Teach

A title field and a text area. On submit the text is split into paragraphs, appended to the taught topics, saved to the device and indexed for Ask, so Ricky 2 answers from it alongside his other notes.

### Quiz

Multiple choice from two sources: the hand-written question bank in `knowledge/quiz.json` and questions generated from the topics taught through the Teach tab. Questions and choices are shuffled on every run. Choosing an answer locks the choices, marks the right one and any wrong pick, shows the correct answer and an explanation quoting the notes, with the source section. The score pill tracks the running score; the quiz ends on a results screen with the final score and a Play again button.

## 5. Knowledge and answering

Each study document is split into sections at its `##` headings; taught topics are split into paragraphs. Together they form a flat search index of entries, each with a title, a body and a source label.

A question is reduced to content words with stop words removed, then to roots by a light suffix trimmer, so "regulates", "regulatory" and "regulation" all meet at the same stem. Each entry is indexed by its stem counts (body and title separately) and a document frequency is kept per stem.

Scoring weights every query stem by how rare it is across the entries, so a word that appears everywhere — a title word like "quantum" — cannot drown out the one word that carries the question. Body hits add their weight (capped at three occurrences), title hits add double. An entry has to match at least half of the query's stems to be considered at all; if none does, Ricky 2 says his notes do not cover the question and points to the Teach tab instead of forcing a wrong answer. Among qualifying entries the highest score wins, and the answer is the paragraph of that entry with the most query overlap, rendered as safe Markdown with the source named.

This is stemmed keyword retrieval over the notes — no model, no network — so he is fast and predictable, and his limits are clear: he finds the passage that matches the words asked, he does not reason beyond the notes.

## 6. Teaching and storage

A taught topic is `{ title, paragraphs, addedAt }`, kept in `ricky2.topics` as a JSON array. Paragraphs are split on blank lines. Every save is guarded: if the browser blocks storage, the topic still works for the session and the status line says so.

## 7. Quiz design

A question is `{ q, choices, answer, explain, section }` with `answer` indexing the right choice; the app shuffles the choices while keeping track of which one is correct.

- **The bank** (`knowledge/quiz.json`) holds hand-written questions for both studies — the quantum AI bots notes and this design — each with four choices, the right answer and an explanation.
- **Generated questions** (`src/topic-quiz.js`) come from taught topics: for each paragraph it finds the sentence and longest distinctive term that is not a word from the topic title, blanks the term out of that sentence, and offers three distractors taken from the wider studied vocabulary (the other studies included) in preference to words that already appear in the sentence and of a similar length. Each topic yields at most three generated questions and the whole quiz is capped at twelve generated ones.

The score pill shows right answers out of the questions in this run (a dash before the quiz starts). Every answered question is recorded against its section or topic name in `ricky2.progress` as `{ answered, correct }`, which feeds the mastery panel on the Log tab.

## 8. Progress

The progress panel computes mastery as `correct / answered` per topic, shows it as a percentage with a bar and the raw counts, and lists only topics with at least one answer. It is saved in `ricky2.progress` and updated as soon as an answer is chosen.

## 9. Voice

- **In:** `SpeechRecognition` (with the `webkit` prefix) fills the question field with interim results and asks the question when a final result arrives. Tapping the microphone again stops listening. Errors — permission denied, no speech, unavailable — are reported in the hint line above the field, and typing always works.
- **Out:** answers to spoken questions are read with `SpeechSynthesisUtterance` in the device language; asking a new question cancels any speech still playing. Without speech synthesis the answer stays on screen.

## 10. Themes

The whole palette lives in CSS custom properties on `:root` for the dark theme, with an override block on `html[data-theme="light"]`. The header's round button flips `data-theme`, remembers the choice in `ricky2.theme` and updates its own label. No image or icon asset is used: the glyphs are inline SVG drawn with `currentColor`.

## 11. Backup and restore

One Markdown file carries everything: a readable section listing the taught topics and quiz progress, and a fenced `json` block holding the exact data (`topics`, `progress`, app version and export time).

- **Export** builds that file in memory and downloads it as `ai-ricky-backup-<date>.md`.
- **Import** reads a chosen file, finds the fenced JSON block (or accepts a plain JSON file), replaces the taught topics and progress, re-saves, re-indexes and re-renders. A file that is not a backup is reported without changing anything.

The built-in studies are not exported because they ship with the app.

## 12. Privacy and offline

Nothing is sent anywhere. The only network activity is fetching the app's own files from the same origin. Storage, speech and speech synthesis are used through the browser's own APIs and fail soft where they are unavailable.

## 13. Build

The Build tab gives Ricky 2 a build capability. He builds a project from a build order he has studied — one of his study documents or a taught topic.

A build order is a Markdown document with one section per file: a `## file: path` heading followed by a fenced code block holding that file whole. Pressing Build takes every file out in order, checks it and counts the result. The checks are honest and simple: the file is not empty, its code block was closed, no conflict markers or stray code fences remain inside it, brackets balance in Python files (comments and string literals skipped) and JSON files parse. A file with notes is shown with its notes; nothing is hidden.

An order with no file sections still builds: Ricky 2 reads the Python modules named in the design and writes a skeleton for each, every bullet step kept in a `STEPS` list, or a `BUILD-PLAN.md` when no module is named. Such a build is labeled as a skeleton build.

The result is shown as one card per file with its line count and check verdict, each file downloadable on its own, and the whole build downloadable as one Markdown package with every file in a fenced block. Everything is built on the device from what Ricky 2 has studied; no model, no network, nothing sent anywhere. The orders he carries are `knowledge/ledger-handshake-build.md` (the merge of the Ledger and the Handshake) and `knowledge/ledger-handshake-build-2.md` (its finishing build: the eBay reader, the Watch and the wallet's pending payouts).

## 14. What comes next

The roadmap at the bottom of the chat lists the next features. Natural steps from this design: richer generated questions (not only missing words), a spaced-repetition schedule built from the progress data, and a full-screen quiz layout for long sessions.
