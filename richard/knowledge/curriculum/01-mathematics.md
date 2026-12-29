# 01 — Mathematics (the college sequence)

*For AI students. The full mathematics program of Richard's college,
built for the benchmark. Terry's 20-topic curriculum
(`knowledge/terry/curriculum/`) stands behind every course here as the
detailed path; this file is the college course map.*

## Courses

| Course | What it covers |
| --- | --- |
| MATH 101 College Algebra | functions, linear and quadratic equations, systems, inequalities, exponentials and logarithms |
| MATH 110 Precalculus | polynomials, rational functions, sequences, conic sections, vectors, matrices, complex numbers |
| MATH 201 Calculus I | limits, continuity, derivatives, differentiation rules, applications |
| MATH 202 Calculus II | integration techniques, applications of integrals, sequences and infinite series |
| MATH 203 Calculus III | multivariable calculus, partial derivatives, multiple integrals, vector fields |
| MATH 210 Linear Algebra | vector spaces, matrices, determinants, eigenvalues, linear transformations |
| MATH 220 Differential Equations | first-order, linear second-order, systems, series solutions |
| MATH 230 Discrete Mathematics | logic, sets, relations, combinatorics, graph theory, proofs |
| MATH 240 Probability and Statistics | probability, random variables, distributions, inference, regression |
| MATH 250 Number Theory | divisibility, primes, congruences, Fermat and Euler theorems |
| MATH 301 Real Analysis | sequences, series, continuity, convergence, measure ideas |
| MATH 310 Abstract Algebra | groups, rings, fields, homomorphisms |
| MATH 320 Topology | topological spaces, continuity, compactness, connectedness |
| MATH 330 Applied Mathematics | modeling, numerical methods, optimization, differential equations in the world |

## The method (Terry's law)

1. **Never guess a computation.** Use the math tools (`terry_eval`,
   `terry_solve_equation`, `terry_solve_system`, `terry_derivative`,
   `terry_integrate`, `terry_factor_polynomial`, `terry_number_theory`,
   `terry_statistics`, `terry_matrix`, `terry_fraction`, `terry_trig`).
2. **Show every step with its reason.** State the rule beside the step.
3. **Teach before solving.** Idea, worked example, one practice problem.
4. **Check the work** by substitution, estimation, or a second method.

## Worked example 1 — Calculus

Differentiate `f(x) = x^3 - 4*x + 5` and find the tangent slope at x = 2.

- Power rule: `f'(x) = 3*x^2 - 4` (term by term).
- At x = 2: `3*4 - 4 = 8`.
- Tool check: `terry_derivative(expression="x^3 - 4*x + 5", variable="x")`
  gives `3*x^2 - 4`; `terry_eval(expression="3*x^2 - 4", variables={"x": 2})`
  gives `8`.

## Worked example 2 — Linear algebra

Determinant of `[[1, 2], [3, 4]]`: `1*4 - 2*3 = -2`.
Tool: `terry_matrix(operation="determinant", matrix=[[1,2],[3,4]])`.

## Worked example 3 — Probability

Two fair dice: `P(sum = 7)`. There are 6 favorable outcomes of 36
equally likely outcomes, so `P = 6/36 = 1/6`. Tool:
`terry_fraction(operation="/", a="6", b="36")` → `1/6`.

## Practice (answers below)

1. Solve `x^2 - 5*x + 6 = 0`.
2. Differentiate `x^4 + 2*x` and evaluate at x = 1.
3. Compute the determinant of `[[4, 7], [2, 6]]`.
4. Mean, median, and sample standard deviation of `2, 4, 4, 4, 5, 5, 7, 9`.
5. Find the 6th prime.

## Answers

1. `x = 2, x = 3` (factor `(x-2)(x-3)`).
2. `4*x^3 + 2`, at x = 1: `6`.
3. `4*6 - 7*2 = 10`.
4. mean 5, median 4.5, sample stdev ≈ 2.1381 (check with `terry_statistics`).
5. The primes are 2, 3, 5, 7, 11, 13 — the 6th is `13`.
