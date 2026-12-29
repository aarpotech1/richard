# AI Ricky

Ricky 2 — a study companion web app. He loads his own study documents, and you can teach him new topics from the Teach tab (title + pasted text, saved on the device in local storage). He answers questions from everything he has studied, quizzes on it, tracks mastery per topic, switches between dark and light themes, takes spoken questions with read-aloud answers, backs everything up to one Markdown file, and builds projects from the build orders he has studied: every file taken out, checked and counted, ready to download.

The full design of the build is in [docs/DESIGN.md](docs/DESIGN.md), which Ricky 2 also studies.

## Files

- `index.html` — the app shell (Study, Ask, Log, Teach, Quiz tabs, theme switch)
- `styles.css` — dark and light theme variables and layout for every view
- `app.js` — loading studies, search index, Ask, Teach, Quiz, progress, themes, voice, backup
- `src/topic-quiz.js` — generates multiple-choice questions from taught topics
- `src/builder.js` — the Build tab: takes a studied build order apart into files, checks each one and packages the build for download
- `knowledge/quantum-ai-bots.md` — the study on quantum AI bots
- `knowledge/quiz.json` — the quiz question bank drawn from that study
- `knowledge/ledger-handshake-build.md` — the build order for The Ledger Handshake, the merge of the Ledger and the Handshake
- `docs/DESIGN.md` — the design of Ricky 2

Runs as plain static files with no build step. Tap Run to open the preview.
