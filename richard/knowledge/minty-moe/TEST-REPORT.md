# KUJO — Test Report

**Version:** 1.0.0  
**Commit tested:** `6f91b0f` (open-source voice and English / Spanish / Portuguese support)  
**Tested on:** December 25, 2026, against the live preview at
`https://minty-moe-d9aw--preview.freemilk.app`  
**Built by:** AARPOTECH and FreeMilk  
**Credit:** Minty Moe, by Richard Dale Medcoff Jr., AARPOTECH

## Result

KUJO passed every core check available without a model key. One check,
the live Gemini reasoner, was **NOT CHECKED** because the connected
Gemini key was rejected by Google during testing. Library mode,
open-source voices, code runners, update check, and the self-benchmark
all worked.

## 1. Health and capabilities

- App/version: `KUJO` / `1.0.0`
- Provider: `library` (Gemini key not accepted at test time)
- Open-source speech engines: `piper+eSpeak-ng`
- Reply languages: `en`, `es`, `pt`
- Code runners: `javascript`, `python`, `c`, `cpp`
- Add-on mode: available
- Online update check: `CURRENT` — current `1.0.0`, latest `1.0.0`

## 2. Code runners

Each runner was given the same task: print `6 * 7` (or `6 * 7`'s value).

| Language | Result | Exit code | Output | Notes |
|---|---|---|---|---|
| JavaScript | PASS | 0 | `42` | Node.js 22 |
| Python | PASS | 0 | `42` | `python3` |
| C | PASS | 0 | `42` | compiled with `gcc` and ran |
| C++ | PASS | 0 | `42` | compiled with `g++` and ran |

## 3. Open-source voice

All three languages returned HTTP 200, `Content-Type: audio/wav`, and a
valid `RIFF` header.

| Language | Engine | Voice header | Audio bytes | Result |
|---|---|---|---|---|
| English | Piper neural TTS | `piper:en` | 71,212 | PASS |
| Spanish | eSpeak NG | `espeak-ng:es` | 56,226 | PASS |
| Portuguese | eSpeak NG | `espeak-ng:pt` | 58,862 | PASS |

Credits: Piper TTS (Open Home Foundation, GPL-3.0, voice
`en_US-lessac-medium` from `rhasspy/piper-voices`); eSpeak NG (GPL-3.0).

## 4. Multilingual replies

Library-mode greetings were requested with language code `en`, `es`, and
`pt`:

| Language | Reply opening | Result |
|---|---|---|
| English | "Hello, Captain. KUJO here — steady and on watch..." | PASS |
| Spanish | "Hola, Capitán. KUJO aquí — firme y en guardia..." | PASS |
| Portuguese | "Olá, Capitão. KUJO aqui — firme e de guarda..." | PASS |

## 5. Bench Press 2027 self-benchmark

The `/api/bench` check returned `ok: true` with 8 passing tests and 1
not-checked test.

| Test | Status | Time | Detail |
|---|---|---|---|
| Library grounding | PASS | 2 ms | Matched `KUJO — The Merged Intelligence` |
| House identity | PASS | 2 ms | Matched `Ricky — Merge Record` |
| JavaScript runner | PASS | 80 ms | `6 × 7 = 42` |
| Python runner | PASS | 20 ms | `python3: 6 × 7 = 42` |
| C compiler | PASS | 103 ms | `gcc built and ran 6 × 7 = 42` |
| C++ compiler | PASS | 623 ms | `g++ built and ran 6 × 7 = 42` |
| Self-diagnostic | PASS | 1,685 ms | 8 checks reviewed |
| Online update | PASS | 18 ms | `CURRENT · current 1.0.0 · latest 1.0.0` |
| Gemini reasoner | NOT CHECKED | 0 ms | No Gemini key connected — library mode |

## 6. Self-diagnostic

The diagnostic reviewed 8 checks and reported all core systems passing:

- Optic (browser image/camera support)
- Voice input (browser dictation)
- Speech output (KUJO open-source server voice)
- Browser storage (chat and workspace persistence)
- Server (Node.js 22)
- Library index (43 files, 591 passages at the time of the test)
- App files present
- JavaScript runner
- KUJO voice (Piper / eSpeak NG synthesis)
- GitHub link (`api.github.com` reachable)

The only warning at the time was the Gemini link: the connected key was
not accepted by Google. Library mode continued to answer correctly.

## 7. What was not exercised

- **Live Gemini replies and image reading** — the connected key was
  rejected (`HTTP 400 — API key not valid`). A valid key is optional;
  KUJO works without it from the files.
- **A real GitHub push or pull request** — connectivity to
  `api.github.com` and the invalid-token error path were verified, but
  no valid personal token was used during this run.
- **Payments** — the payment UI was removed at the Captain's request.
  Stripe code remains parked for later.
- **Browser microphone permissions** — the dictation button is present
  and the browser reported voice input ready; an actual microphone
  session was not part of this automated test.
- **Automatic update installation** — the online update check works
  (`CURRENT`); installing updates automatically remains in progress.

## How to repeat the core checks

With the preview running, call:

- `GET /api/health` — version, provider, capabilities, languages
- `GET /api/update-check` — CURRENT / UPDATE AVAILABLE / NOT CHECKED
- `GET /api/diagnose` — full self-diagnostic
- `GET /api/bench` — Bench Press 2027 self-benchmark
- `POST /api/run` with `{ "language": "python", "code": "print(6*7)" }`
  (also `javascript`, `c`, `cpp`)
- `POST /api/speech` with `{ "text": "Hello", "language": "en" }`
  (also `es`, `pt`)
- `POST /api/chat` with `{ "messages": [{ "role": "user", "content": "Hello" }], "language": "en" }`

## Sign-off

Tested and recorded for the Captain. KUJO 1.0.0 works from the library,
speaks in three languages with its own open-source voice, builds and
runs code in four languages, and reports its own condition honestly.

Built together by AARPOTECH and FreeMilk.

"Minty Moe, by Richard Dale Medcoff Jr., AARPOTECH"
