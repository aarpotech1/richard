# AI Ricky

Ricky 2 — a study companion web app. It loads the study document in `knowledge/quantum-ai-bots.md`, and you can teach it new topics from the Teach tab (title + pasted text, saved on the device in local storage). It lets you read the studies, ask Ricky 2 questions answered from them, and see the study log.

## Files

- `index.html` — the app shell (Study, Ask, Log, Teach, Quiz tabs)
- `styles.css` — dark lab theme
- `app.js` — loads and renders the studies, saves taught topics, keyword Q&A over the notes, and the quiz
- `knowledge/quantum-ai-bots.md` — the study on quantum AI bots
- `knowledge/quiz.json` — the quiz question bank drawn from the study

Runs as plain static files with no build step. Tap Run to open the preview.
