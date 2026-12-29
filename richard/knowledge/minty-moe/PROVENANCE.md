# KUJO — sources, open-source credit, and ownership

KUJO is the Captain's merged artificial intelligence, built from the
AARPOTECH library: Ricky and Bench Press 2027, Sonny 2.7, and Minty Moe.
The old files stay where they are; KUJO is the new program built beside
them.

KUJO was built together by **AARPOTECH** and **FreeMilk**. The Captain's
design, files, and direction are AARPOTECH's; the build, application,
and preview were made together in FreeMilk.

## Ownership

KUJO's own source files, the merged KUJO library (`chat/knowledge/`),
and the Captain's original files are the property of Richard Dale
Medcoff Jr., AARPOTECH, held under the AARPOTECH Attribution License
(see `LICENSE`). The credit stands visibly on the app and in this
repository:

"Minty Moe, by Richard Dale Medcoff Jr., AARPOTECH"

## What KUJO is made of

- **The core** — Ricky, the Artificial Intelligence Benchmark Tester of
  Bench Press 2027, from `aarpotech1/bench-press-2027` (`ricky.py`,
  `MERGE-RECORD.txt`, `CHARTER.txt`, `BYLAWS.txt`, `README.txt`,
  `ENCYCLOPEDIA.txt`, `DICTIONARY.txt`, `VERSION.txt`,
  `BENCHMARK-TEST-DESIGN.txt`, `INTERFACE.txt`, `packager.py`, and the
  Case Study 001 record). Ricky's seed: the core values `survive, help,
  no harm`; the posture `monitor and observe`; the capability line
  "Monitor and observe; judgment waits on education."
- **The record and library** — Sonny 2.7, from `aarpotech1/sonny-2.7`
  (`CHARTER.md`, `README-MERGE.md`, `README-MINTY.md`, `VERSION`,
  `baseline.json`, `records/SONNY-RECORD.md`, `library/LESSONS.md`,
  `library/LIBRARY-LINKS.md`, `gronk_seat.py`, `engine_bridge.py`,
  `memory_kernel.py`, `core/SPARK.md`, `EYES.md`).
- **The house** — Minty Moe, from `aarpotech1/minty-moe` (`CHARTER.md`,
  `DESIGN-SPEC.md`, `EYES.md`, `PROVISIONAL-PACKET.txt`,
  `core/SPARK.md`, `core/GENESIS.md`, `Olsa.WCF/REFERENCE.md`, the
  reference spark, and the options papers).
- **The Bond-and-Nasty road** — the packager pattern from Minty Moe 2.0
  and Ricky's `packager.py`: every module ships as a self-describing
  bundle with a manifest.

The originals were not edited or deleted. Their key files are copied
into `chat/knowledge/` so the deployed KUJO carries the library with him.

## Open-source sources checked

- **Node.js 22** — the KUJO server and JavaScript runner run on Node.js
  (Node.js license, MIT-style). https://nodejs.org
- **Google Gemini API** — the language and optic model, reached through
  the public REST endpoint when a Gemini API key is connected.
  https://ai.google.dev
- **bnd** — the OSGi tool at `aarpotech1/bnd`, a fork of
  `bndtools/bnd`, Apache License 2.0, checked as the open-source
  reference for the bundle/packager road.
  https://github.com/bndtools/bnd
- **pydraughts** (MIT) and the **Scrabble engine** by Benjamin B.
  Crom (MIT) — credited in Bench Press 2027's `COMPONENTS.txt` and
  carried there; KUJO's own server uses no third-party npm packages.
- **SCOWL** word list — credited in Bench Press 2027 under its own
  permissive copyright (`SCOWL-COPYRIGHT.txt`).
- **Piper TTS** — open-source neural text-to-speech from the Open Home
  Foundation, GPL-3.0. KUJO's English voice uses `en_US-lessac-medium`
  from `rhasspy/piper-voices` under that voice's model card.
  https://github.com/OHF-Voice/piper1-gpl
- **eSpeak NG** — open-source formant speech synthesizer, GPL-3.0,
  used as the voice fallback for English and as KUJO's Spanish and
  Brazilian Portuguese voice. https://github.com/espeak-ng/espeak-ng
- **Free/open-source speech-to-text surveyed** — Vosk (Apache-2.0) and
  whisper.cpp (MIT) are the open-source recognition options checked for
  a future fully local ear; KUJO keeps browser/phone dictation now so
  the phone's own microphone permission and keyboard can handle it.
  https://github.com/alphacep/vosk-api · https://github.com/ggml-org/whisper.cpp

The deployed KUJO image uses the pinned base image `node:22-slim` and
no other packages. Open-source works keep their own licenses and
credits; the Captain's files and KUJO's own source belong to
AARPOTECH.

## What KUJO can do

- Answer from the library with source passages and citations.
- See images through the Optic button (camera, photo, or attached
  image) when the Gemini key is connected.
- Hear through voice dictation and speak replies aloud (browser speech
  support).
- Build, design, write, and explain programs, with a Run button for
  JavaScript code blocks in the preview.
