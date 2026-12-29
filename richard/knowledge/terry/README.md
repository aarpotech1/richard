# Terry — Math Curriculum and Tools

Terry's complete math education: a full curriculum from arithmetic through algebra,
geometry, trigonometry, calculus and beyond, with worked examples, plus a toolkit of
math functions Terry can call.

## What is in here

| Path | What it is |
|---|---|
| `TERRY.md` | Terry's system prompt: who Terry is and how Terry teaches and computes |
| `curriculum/00-study-plan.md` | How Terry should teach and learn: the path, the method, mastery checks |
| `curriculum/01-…` through `20-…` | The curriculum, one topic per file, each with rules, worked examples and practice with answers |
| `tools/terry_math.py` | A pure-Python math engine (no dependencies): safe expression evaluation, equation solving, polynomial algebra, trig, statistics, primes, matrices, derivatives |
| `tools/tool_schemas.json` | Function-calling schemas so Terry can call the tools as structured actions |
| `tools/test_terry_math.py` | Self-tests for the math engine |
| `.github/workflows/tests.yml` | Runs the tests on GitHub Actions |

## How to use it with Terry

1. Load `TERRY.md` as Terry's system prompt.
2. Load `curriculum/00-study-plan.md` next. It tells Terry how to teach, in what order,
   and when a topic counts as mastered.
3. Load the topic file that matches what Terry is working on.
4. Give Terry the tools in `tools/terry_math.py` (import them) or the schemas in
   `tools/tool_schemas.json` (as function calls) so Terry computes instead of guessing.
5. Terry works a topic until the practice problems at the end are correct, then moves on.

## The curriculum at a glance

- **Foundations**: arithmetic and number, fractions/decimals/percents, pre-algebra
- **Algebra**: Algebra I, Algebra II, functions and graphs
- **Geometry and trigonometry**: Euclidean geometry, right-triangle and unit-circle trig, identities and trig equations
- **Pre-calculus and discrete**: exponentials and logs, sequences and series, probability and statistics, vectors/matrices/complex numbers
- **Calculus**: limits and derivatives, integrals and series, multivariable and differential equations
- **Advanced**: linear algebra, proofs and number theory, real and complex analysis, abstract algebra, topology, applied math

## Running the tools

```bash
python3 tools/terry_math.py "solve(2*x + 3 = 11, x)"
python3 tools/terry_math.py "derivative(x^3 - 4*x, x)"
python3 tools/test_terry_math.py
```
