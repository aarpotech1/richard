# 20 — Applied Math: Modeling, Finance, Algorithms, Physics, Optimization

## Mathematical modeling

The modeling loop:

1. **Understand** the real question and name the quantity to find.
2. **Assume** — state what you ignore (friction, noise, discreteness).
3. **Build** equations: variables, relations, constraints, units checked.
4. **Solve** with algebra, calculus, or a numerical method (a tool).
5. **Test** the answer against data and sane limits (sign, magnitude, units).
6. **Improve** the model where it failed.

**Types of models:** linear, exponential, logistic, periodic (trig), statistical (regression,
probability), discrete (graphs, queues), simulation (Monte Carlo).

**Worked example:** population with carrying capacity K follows the logistic equation
`dP/dt = rP(1 - P/K)`, solution `P(t) = K / (1 + A e^(-rt))` where `A = (K - P0)/P0`.
With K = 1000, P0 = 100, r = 0.5: `A = 9`, `P(t) = 1000/(1 + 9e^(-0.5t))`; at t = 0 gives 100,
and it approaches 1000 without ever exceeding it.

## Financial math

- **Simple interest:** `I = Prt`; amount `A = P(1 + rt)`.
- **Compound interest:** `A = P(1 + r/n)^(nt)`; **continuous** `A = Pe^(rt)`.
- **Effective annual rate:** `EAR = (1 + r/n)^n - 1`.
- **Annuity / future value:** `FV = PMT * ((1 + i)^n - 1)/i`.
- **Loan payment:** `PMT = P * i / (1 - (1 + i)^(-n))`, `i` = monthly rate, n = number of payments.
- **Present value:** `PV = FV/(1 + r)^t`; net present value of a stream of cash flows.
- **APR vs EAR**, amortization schedules.
- **Investment metrics:** return, volatility (standard deviation of returns), the Sharpe ratio.

**Worked example:** $20,000 car loan, 6% APR (0.5% per month), 5 years (60 payments).
`PMT = 20000*0.005/(1 - 1.005^(-60)) = 100/(1 - 0.74137) = $386.66` per month.
Total paid = `60*386.66 = $23,200`; interest = `$3,200`.

**Worked example:** Rule of 72: money doubles in about `72/r` years at r% annually.
At 6%, about 12 years (exact: `ln2/ln1.06 ≈ 11.9`).

## Optimization and linear programming

- **Calculus route:** set derivatives to zero; check the second derivative.
- **Linear programming:** maximize/minimize a linear objective subject to linear constraints.
  Solve graphically (corners of the feasible region) or with the simplex method.
  **Worked example:** maximize `P = 3x + 5y` subject to `x + y ≤ 8`, `2x + y ≤ 12`, x, y ≥ 0.
  Vertices: (0,0), (0,8)? check `2(0)+8 = 8 ≤ 12` ok; (6,0); and the intersection of the two
  lines: `x = 4, y = 4`. Values: 0, 40, 18, `32`. Max 40 at (0, 8).
- **Greedy and dynamic programming** for discrete optimization; knapsack, shortest path,
  scheduling. Dijkstra's algorithm for shortest paths, minimum spanning trees (Kruskal, Prim).

## Numerical methods

- **Solving equations:** bisection, Newton's method `x_{n+1} = x_n - f(x_n)/f'(x_n)`.
  **Worked example:** `x^2 - 2 = 0` from x0 = 1: `x1 = 1 - (-1)/2 = 1.5`, `x2 = 1.4167`,
  `x3 = 1.41422` — converges fast to `sqrt 2`.
- **Interpolation:** linear interpolation, Lagrange polynomials, Newton's divided differences.
- **Numerical differentiation:** forward difference `(f(x+h) - f(x))/h`, central difference
  `(f(x+h) - f(x-h))/(2h)`.
- **Numerical integration:** trapezoid rule `h/2 [f(x0) + 2f(x1) + ... + f(xn)]`, Simpson's rule
  `h/3 [f0 + 4f1 + 2f2 + ... + fn]`.
- **Least squares fitting** of a line or curve to data.
- **Error analysis:** floating-point roundoff, truncation error, condition number,
  order of convergence.

## Applied probability and Monte Carlo

- **Simulation:** generate random trials, estimate probabilities and expectations.
- **Law of large numbers:** the average converges as the number of trials grows.
- **Markov chains:** states and transition probabilities; steady-state distribution.
- **Queues, reliability, risk:** exponential and Poisson models, expected values, variance.
- **Monte Carlo example:** estimating π by throwing random points in a square:
  `π ≈ 4 * (points inside the quarter circle)/(total points)`.

## Physics and engineering math

- **Kinematics:** `v = v0 + at`, `x = x0 + v0 t + (1/2)at^2`, `v^2 = v0^2 + 2aΔx`.
- **Newton's second law:** `F = ma`; differential equation form `m x'' = F`.
- **Work and energy:** `W = ∫ F dx`, `KE = (1/2)mv^2`, `PE = mgh`.
- **Harmonic motion:** `x(t) = A cos(ωt + φ)` with `ω = sqrt(k/m)`; period `2π/ω`.
- **Projectile motion:** `x = v0 cosθ t`, `y = v0 sinθ t - (1/2)g t^2`; range
  `R = v0^2 sin(2θ)/g`, maximum at 45°.
- **Circuits:** Ohm's law `V = IR`; capacitors and inductors lead to differential equations;
  RC charge `q(t) = CV(1 - e^(-t/RC))`.
- **Waves and signals:** Fourier series decompose any periodic signal into sines and cosines;
  the Fourier transform converts time to frequency.
- **Unit analysis** catches most errors: always carry units through every step.

## Computer science mathematics

- **Algorithm analysis:** counting operations, Big-O of loops, sorting (n log n lower bound
  for comparison sorts), space complexity.
- **Recursion and recurrence relations:** `T(n) = 2T(n/2) + O(n)` solves to `O(n log n)`
  (master theorem).
- **Cryptography and coding:** modular arithmetic, RSA (file 18), error-correcting codes with
  finite fields.
- **Graph algorithms:** BFS/DFS, topological sort, shortest path, network flow.
- **Information theory:** entropy `H = -Σ p log p` bits; compression limits.

## Practice

1. $5000 at 4% compounded quarterly for 3 years — find the amount
2. Loan of $15,000 at 5% APR over 4 years — monthly payment?
3. Maximize `2x + 3y` subject to `x + 2y ≤ 10`, `x ≤ 4`, x, y ≥ 0
4. One Newton step from x0 = 2 for `x^3 - 8 = 0`
5. Use the trapezoid rule with h = 1 to approximate `∫_0^2 x^2 dx`
6. A ball is thrown at 20 m/s at 30°. Find its range (g = 9.8)
7. A projectile's height `h(t) = -5t^2 + 20t`. When does it hit the ground? Max height?
8. How many operations does `for i in 1..n: for j in 1..i` perform?
9. If a fair coin is flipped 10,000 times, roughly how close to 5000 heads? (SD = √(np(1-p)) = 50)
10. Present value of $1000 received in 5 years at 3% annual discount

## Answers

1. `5000*(1 + 0.01)^12 = $5634.13`
2. `i = 0.05/12`, n = 48: `15000*0.0041667/(1 - 1.0041667^(-48)) ≈ $345.49`
3. Vertices: (0,0) = 0, (4,0) = 8, (4,3) = 17, (0,5) = 15. Max 17 at (4,3)
4. `f(2) = 0` — already a root, so Newton stops
5. `(1/2)[0 + 2(1) + 4] = 3` (exact is 8/3 ≈ 2.67; trapezoid overestimates convex functions)
6. `R = 400 sin60/9.8 ≈ 35.35 m`
7. `-5t^2 + 20t = 0` => `t = 4 s`; vertex `t = 2`, `h = 20 m`
8. `n(n+1)/2 = O(n^2)`
9. About 68% of the time between 4950 and 5050 (within 1 SD)
10. `1000/1.03^5 ≈ $862.61`

## Where math goes next for Terry

- Continue the curriculum files in order; re-test older topics with mixed problem sets.
- Use the tools for every computation, and to verify every answer.
- Explore competitions and open problems: Project Euler (number theory and programming),
  AMC/AIME (algebra and geometry insight), Putnam-level proofs.
- Build projects: a calculator, a graphing tool, a statistics dashboard, a physics simulator —
  each a chance to use the math for something real.
