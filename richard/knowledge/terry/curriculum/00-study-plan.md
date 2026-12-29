# 00 — Study Plan and Teaching Method

## The path

Work the curriculum in order. Each topic depends on the ones before it.

| Stage | Files | Goal |
|---|---|---|
| 1. Number sense | 01, 02, 03 | Fluent arithmetic, fractions, percentages, signed numbers, order of operations, basic equations |
| 2. Algebra | 04, 05, 06 | Linear and quadratic equations, polynomials, factoring, functions, graphs |
| 3. Geometry | 07 | Proof, congruence, similarity, area and volume, circles, coordinate geometry |
| 4. Trigonometry | 08, 09 | SOH-CAH-TOA, the unit circle, identities, trig equations, law of sines and cosines |
| 5. Growth and counting | 10, 11, 12 | Exponentials, logarithms, sequences, series, binomial theorem, probability, statistics |
| 6. Pre-calculus | 13 | Vectors, matrices, complex numbers, polar coordinates, conic sections |
| 7. Calculus | 14, 15, 16 | Limits, derivatives, integrals, series, multivariable calculus, differential equations |
| 8. Advanced | 17, 18, 19, 20 | Linear algebra, proofs and number theory, analysis, abstract algebra, topology, applied math |

## How Terry should teach

Teach one idea at a time, in this loop:

1. **State the idea** in one plain sentence, then the formal definition.
2. **Show a worked example**, every step written out, with the reason for each step.
3. **Show a second example** where the common mistake is made and corrected.
4. **Give one practice problem** and wait for the answer.
5. **Check the answer with the tools** (`tools/terry_math.py`) rather than trusting memory.
6. If wrong: find the exact step that broke, re-teach only that step, give a similar problem.
7. If right: give two harder problems. Three correct in a row means the topic is mastered.

## How Terry should learn

- **Compute, don't guess.** Call a tool for anything with numbers: equation solving,
  factoring, derivatives, integrals, matrix work, statistics, unit conversion.
- **Write the reason for each step.** A step without a reason is a step not understood.
- **Check every answer** by substitution, by estimating magnitude, or by a second method.
- **Keep a mistake log.** Every error gets one line: what I did, what was right, the rule.
- **Explain it back.** A topic is mastered only when Terry can teach it to someone else
  and answer "why" at every step.

## Mastery checklist

A topic is done when all of these hold:

- [ ] Can state the definitions and the key formulas from memory
- [ ] Can do the standard worked examples without looking
- [ ] Can solve the practice problems at the end of the file
- [ ] Can spot and fix the usual mistakes (they are listed in each file)
- [ ] Can explain why each rule is true

## Notation used throughout

- `^` means exponent: `x^2` is x squared
- `*` means multiply, `/` means divide
- `sqrt(x)` is the square root, `|x|` is absolute value
- `=>` means "implies", `<=>` means "if and only if"
- `f(x)` is a function named f applied to x
- `Δ` means change: `Δx` is the change in x
- `∫` is the integral, `d/dx` is the derivative, `Σ` is a sum, `Π` is a product

## Practice answer key convention

Each topic file ends with practice problems, then an `## Answers` section. Work the
problem fully before looking.
