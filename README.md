# AI Ricky

Ricky 2 — a minty, toy-like study companion web app. He loads his own study documents, and you can teach him new topics from the Teach tab (title + pasted text, saved on the device in local storage). He answers questions from everything he has studied, quizzes on it, tracks mastery per topic, switches between dark and light mint themes, takes spoken questions with read-aloud answers, and backs everything up to one Markdown file.

The full design of the build is in [docs/DESIGN.md](docs/DESIGN.md), which Ricky 2 also studies.

## Files

- `index.html` — the app shell (My Notes, Ask, Journal, Teach, Quiz tabs, theme switch, Ricky 2 mascot)
- `styles.css` — mint-forward dark and light theme variables and layout for every view
- `app.js` — loading studies, search index, Ask, Teach, Quiz, progress, themes, voice, backup
- `src/topic-quiz.js` — generates multiple-choice questions from taught topics
- `knowledge/quantum-ai-bots.md` — the study on quantum AI bots
- `knowledge/quiz.json` — the quiz question bank drawn from the studies
- `docs/DESIGN.md` — the design of Ricky 2

Runs as plain static files with no build step. Tap Run to open the preview.
