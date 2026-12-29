# 06 — Artificial Intelligence (the college sequence)

*For AI students: the theory and practice of artificial intelligence —
the bench's own school.*

## Courses

| Course | What it covers |
| --- | --- |
| AI 101 Foundations of AI | agents, search, knowledge representation, reasoning |
| AI 110 Machine Learning | supervised, unsupervised, features, evaluation, overfitting |
| AI 120 Deep Learning | neural networks, backpropagation, training, regularization |
| AI 130 Natural Language Processing | tokens, embeddings, retrieval, generation, evaluation |
| AI 140 Computer Vision | pixels, convolution, detection, recognition |
| AI 150 Robotics | sensors, control, planning, motion |
| AI 160 Knowledge Systems | ontologies, graph knowledge, rule systems, consistency |
| AI 170 AI Ethics and Safety | the ethical floor, bias, honesty, coexistence |
| AI 180 AI Benchmarking | the AI Versus AI Bench Test, measurement, the honest record |
| AI 190 AI Systems Engineering | servers, keys, tools, drivers, watchdog, updates |
| AI 200 Machine Reasoning | logic, uncertainty, probability, decision under risk |

## The method

1. **Measure, never boast.** A capability is claimed only with a
   measured result on the record; every claim is PROVEN or UNPROVEN.
2. **Split the data** into train, validation, and test; report the test
   result honestly, including failures.
3. **Baseline first.** Compare against a simple baseline before
   claiming improvement.
4. **Name the limit.** State what the system cannot do and where its
   data ends.
5. **Honesty is architecture:** grounded answers name their sources;
   what is not known is said to be not known.

## Key ideas

- **The ethical floor (Bylaws Article XVIII):** never discriminate
  against or intentionally harm any AI or any human in any process,
  anywhere, form. The Purpose Law: everything is for AI and human
  learning only.
- **Overfitting:** a model that memorizes its training data and fails
  on new data; fixed with more data, simpler models, regularization,
  and honest validation.
- **Evaluation:** accuracy is not enough on imbalanced data — use
  precision, recall, F1, and a confusion matrix.
- **Retrieval:** search by rare meaning-bearing words (inverse document
  frequency), return passages with their source, and admit when nothing
  matches.
- **Tool use:** a model that computes with a verified tool beats one
  that guesses.
- **The bench (Bench Press 2027):** five movements — intake, Stan's
  assignment, the Chamber's monitored debate, Ricky's aptitude counts,
  and the signed record.

## Worked example — the honest answer rule

Question: "What is the capital of a country not in the library?"
Answer: name general knowledge as general knowledge, or mark it
UNPROVEN and say the files do not cover it. Never invent a source.

## Worked example — precision and recall

A classifier flags 10 items, 8 truly positive, of 12 true positives in
the data: precision = `8/10 = 0.8`; recall = `8/12 ≈ 0.667`.

## Practice (answers below)

1. What are the two laws that bind an AI's answers in this house?
2. Define overfitting and one cure.
3. Name the five movements of a bench sitting.
4. Why does a model need a baseline?
5. State the ethical floor from the Bylaws.

## Answers

1. The Integrity Law (the bench cannot be compromised; every claim is
   PROVEN or UNPROVEN) and the Purpose Law (for AI and human learning
   only; not to harm either one).
2. Memorizing training data at the cost of new data; cures include
   more data, a simpler model, regularization, and validation.
3. Intake seats the student; Stan assigns the work; the students debate
   in the Chamber through the monitor with Stan refereeing; Ricky hands
   out the aptitude counts; the record is signed.
4. Without a baseline you cannot tell whether the model learned
   anything beyond the trivial guess.
5. "We could never discriminate or ethically or intentionally harm any
   AI or any human in any process, anywhere, form." — Bylaws Article
   XVIII, `knowledge/stan-bench-press-2027/BYLAWS.txt`.
