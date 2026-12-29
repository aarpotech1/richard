# 15 — Calculus II: Integrals, Applications, Series

## Antiderivatives and the indefinite integral

An antiderivative F satisfies `F' = f`. The indefinite integral `∫ f(x) dx = F(x) + C`.

- **Power rule:** `∫ x^n dx = x^(n+1)/(n+1) + C`, n ≠ -1
- `∫ (1/x) dx = ln|x| + C`
- `∫ e^x dx = e^x + C`, `∫ a^x dx = a^x/ln a + C`
- `∫ sin x dx = -cos x + C`, `∫ cos x dx = sin x + C`
- `∫ sec^2 x dx = tan x + C`, `∫ sec x tan x dx = sec x + C`
- `∫ 1/(1+x^2) dx = arctan x + C`, `∫ 1/sqrt(1-x^2) dx = arcsin x + C`

**Worked example:** `∫ (3x^2 - 4/x + 5) dx = x^3 - 4 ln|x| + 5x + C`.

## The definite integral and the Fundamental Theorem

If F is an antiderivative of f, then `∫_a^b f(x) dx = F(b) - F(a)`.
This is the signed area under the curve between a and b. It is the accumulation (net sum)
of the quantity as the input moves from a to b.

**Worked example:** `∫_1^3 x^2 dx = [x^3/3]_1^3 = 27/3 - 1/3 = 26/3`.
**Worked example (area between curves):** area between `y = x^2` and `y = x` from 0 to 1:
`∫_0^1 (x - x^2) dx = 1/2 - 1/3 = 1/6`.
**Worked example (signed area):** `∫_{-1}^{1} x dx = 0` — the areas cancel.

## Integration techniques

1. **u-substitution** (reverse chain rule): `∫ 2x cos(x^2) dx`. Let `u = x^2`, `du = 2x dx`:
   `= ∫ cos u du = sin u + C = sin(x^2) + C`.
   Definite: change the limits too. `∫_0^2 x(x^2+1)^3 dx`: u = x^2+1, limits 1 to 5,
   `= (1/2) ∫_1^5 u^3 du = (1/2)(625 - 1)/4 = 78`.
2. **Integration by parts:** `∫ u dv = uv - ∫ v du`. Choose u by LIATE (Log, Inverse trig,
   Algebraic, Trig, Exponential).
   `∫ x e^x dx`: u = x, dv = e^x dx => `x e^x - ∫ e^x dx = x e^x - e^x + C`.
   `∫ x cos x dx = x sin x + cos x + C`.
3. **Trigonometric substitution:** `sqrt(a^2 - x^2)` → `x = a sin θ`; `sqrt(a^2 + x^2)` →
   `x = a tan θ`; `sqrt(x^2 - a^2)` → `x = a sec θ`.
4. **Partial fractions:** split a rational function into simpler pieces.
   `∫ 1/(x^2 - 1) dx = ∫ (1/(x-1) - 1/(x+1))/2 dx = (1/2)ln|x-1| - (1/2)ln|x+1| + C`.
5. **Improper integrals:** an infinite limit or an unbounded integrand is handled with a limit.
   `∫_1^∞ x^(-2) dx = 1` (converges); `∫_1^∞ x^(-1) dx` diverges.

## Applications of the integral

- **Area:** `∫ (top - bottom) dx` or `∫ (right - left) dy`; in polar `(1/2)∫ r^2 dθ`.
- **Volume of a solid of revolution:**
  - Disk method: `V = π ∫ [f(x)]^2 dx` (or washers: outer squared minus inner squared).
  - Shells: `V = 2π ∫ x f(x) dx`.
  - **Worked example:** rotate `y = x^2` on [0, 2] about the x-axis:
    `π∫_0^2 x^4 dx = π * 32/5 = 32π/5`.
- **Arc length:** `L = ∫ sqrt(1 + (f'(x))^2) dx`.
- **Average value:** `(1/(b-a)) ∫_a^b f(x) dx`.
- **Physics:** work `∫ F dx`; center of mass; kinetic energy `(1/2)mv^2`; charge accumulation.

**Worked example (average):** average of `f(x) = x^2` on [0, 3]: `(1/3)∫_0^3 x^2 dx = (1/3)(9) = 3`.

## Differential equations (first look)

- **Separable:** `dy/dx = g(x)h(y)` => `dy/h(y) = g(x) dx`, integrate both sides.
  `dy/dx = 2x y` => `dy/y = 2x dx` => `ln|y| = x^2 + C` => `y = A e^(x^2)`.
- **Linear first order:** `y' + P(x)y = Q(x)`; integrating factor `μ = e^(∫P dx)`;
  `(μy)' = μQ`.
- **Exponential growth/decay:** `dy/dt = ky` => `y = y0 e^(kt)`.
- **Second order constant coefficients:** `ay'' + by' + cy = 0`; characteristic equation
  `ar^2 + br + c = 0`. Two real roots, repeated root, or complex conjugates `α ± βi` giving
  `e^(αx)(C1 cos βx + C2 sin βx)`.

## Infinite series

- **Geometric:** `Σ ar^n = a/(1-r)` for |r| < 1.
- **p-series:** `Σ 1/n^p` converges iff p > 1.
- **Harmonic series** `Σ 1/n` diverges.
- **Convergence tests:** nth term (divergence if term → 0 fails), integral test, comparison,
  ratio test (`lim |a_{n+1}/a_n| < 1` converges), alternating series test, root test.
- **Absolute vs conditional convergence:** `Σ (-1)^n/n` converges conditionally —
  it converges but `Σ 1/n` does not.

## Taylor and Maclaurin series

`f(x) = Σ f^(n)(a)/n! * (x - a)^n`. Maclaurin is a = 0.

- `e^x = 1 + x + x^2/2! + x^3/3! + ...`
- `sin x = x - x^3/3! + x^5/5! - ...`
- `cos x = 1 - x^2/2! + x^4/4! - ...`
- `1/(1 - x) = 1 + x + x^2 + ...` for |x| < 1
- `ln(1 + x) = x - x^2/2 + x^3/3 - ...` for -1 < x ≤ 1

**Worked example:** approximate `e^0.1` to 3 terms: `1 + 0.1 + 0.005 = 1.105`, close to 1.10517.

## Parametric and polar calculus

- `dy/dx = (dy/dt)/(dx/dt)` for parametric curves.
- Area in polar: `(1/2) ∫ r^2 dθ`. **Worked example:** area of `r = 2 cos θ` over one loop:
  `(1/2)∫_{-π/2}^{π/2} 4cos^2 θ dθ = 2 * (π/2) = π` — a circle of radius 1, area π.

## Practice

1. `∫ (4x^3 - 2x + 1) dx`
2. `∫_0^2 (x^2 + 1) dx`
3. `∫ x sin(x^2) dx`
4. `∫ x ln x dx`
5. `∫ e^x cos x dx` (by parts twice)
6. Area between `y = 4 - x^2` and the x-axis
7. Volume when `y = x` on [0, 3] is rotated about the x-axis
8. Does `Σ 1/n^2` converge?
9. Write the first 3 nonzero terms of the Maclaurin series for `sin x`
10. Solve `dy/dx = y/x` with y(1) = 2

## Answers

1. `x^4 - x^2 + x + C`
2. `[x^3/3 + x]_0^2 = 8/3 + 2 = 14/3`
3. `-(1/2)cos(x^2) + C`
4. `(x^2/2) ln x - x^2/4 + C`
5. `(e^x/2)(cos x + sin x) + C`
6. `∫_{-2}^{2} (4 - x^2) dx = 32/3`
7. `π∫_0^3 x^2 dx = π*9 = 9π`
8. Yes, p = 2 > 1
9. `x - x^3/6 + x^5/120`
10. Separate: `dy/y = dx/x` => `ln y = ln x + C` => `y = Cx`; y(1)=2 => `y = 2x`
