# 14 — Calculus I: Limits and Derivatives

## Limits

`lim_{x→a} f(x) = L` means f(x) can be made as close to L as we like by taking x close to a
(but not equal to a). A limit exists iff the left-hand and right-hand limits agree.

**Evaluating limits:**
1. **Direct substitution** first: `lim_{x→2} (x^2 + 3) = 7`.
2. If 0/0, **factor/cancel**: `lim_{x→3} (x^2 - 9)/(x - 3) = lim (x+3) = 6`.
3. **Multiply by conjugate** for radicals: `lim_{x→0} (sqrt(x+4) - 2)/x`
   = multiply top and bottom by `sqrt(x+4) + 2` => `x/(x(sqrt(x+4)+2))` => `1/4`.
4. **Divide by highest power** for x → ∞: `lim_{x→∞} (3x^2 + 1)/(5x^2 - x) = 3/5`.
5. **L'Hôpital's rule** for 0/0 or ∞/∞: `lim f/g = lim f'/g'`.
   `lim_{x→0} sin x / x = lim cos x / 1 = 1`.

**Special limits:** `lim_{x→0} sin x/x = 1`, `lim_{x→0} (1 - cos x)/x = 0`,
`lim_{x→0} (e^x - 1)/x = 1`, `lim_{x→∞} (1 + 1/x)^x = e`.

**Continuity:** f is continuous at a if `lim_{x→a} f(x) = f(a)`. Types of discontinuity: removable
(hole), jump, infinite (vertical asymptote).

## The derivative

**Definition:** `f'(a) = lim_{h→0} (f(a+h) - f(a))/h` — the instantaneous rate of change,
the slope of the tangent line at a.

**Worked example (from the definition):** `f(x) = x^2`.
`(f(x+h) - f(x))/h = (x^2 + 2xh + h^2 - x^2)/h = 2x + h` → `2x` as h → 0. So `f'(x) = 2x`.

**Notation:** `f'(x)`, `dy/dx`, `y'`, `d/dx[f(x)]`.

**Interpretations:** slope of tangent, velocity (derivative of position), marginal cost,
rate of change. Equation of the tangent at a: `y - f(a) = f'(a)(x - a)`.

**Worked example:** tangent to `y = x^2` at x = 3: slope 6, point (3, 9),
`y - 9 = 6(x - 3)` => `y = 6x - 9`.

## Differentiation rules

- **Constant:** `d/dx c = 0`
- **Power rule:** `d/dx x^n = n x^(n-1)` (works for any real n)
- **Constant multiple:** `d/dx [c f] = c f'`
- **Sum:** `(f + g)' = f' + g'`
- **Product rule:** `(fg)' = f'g + fg'`
- **Quotient rule:** `(f/g)' = (f'g - fg')/g^2`
- **Chain rule:** `d/dx f(g(x)) = f'(g(x)) * g'(x)`

**Worked examples:**
- `d/dx (3x^4 - 2x + 7) = 12x^3 - 2`
- `d/dx (x^2 * sin x) = 2x sin x + x^2 cos x`
- `d/dx (x/(x+1)) = ((1)(x+1) - x(1))/(x+1)^2 = 1/(x+1)^2`
- `d/dx ((3x+1)^5) = 5(3x+1)^4 * 3 = 15(3x+1)^4`
- `d/dx e^(2x) = 2e^(2x)`
- `d/dx ln(x^2 + 1) = 2x/(x^2 + 1)`

## Derivatives of the standard functions

| Function | Derivative |
|---|---|
| `sin x` | `cos x` |
| `cos x` | `-sin x` |
| `tan x` | `sec^2 x` |
| `sec x` | `sec x tan x` |
| `csc x` | `-csc x cot x` |
| `cot x` | `-csc^2 x` |
| `e^x` | `e^x` |
| `a^x` | `a^x ln a` |
| `ln x` | `1/x` |
| `log_a x` | `1/(x ln a)` |
| `arcsin x` | `1/sqrt(1 - x^2)` |
| `arccos x` | `-1/sqrt(1 - x^2)` |
| `arctan x` | `1/(1 + x^2)` |

## Implicit, higher, and related rates

- **Implicit differentiation:** differentiate both sides with respect to x, treating y as a
  function of x, then solve for dy/dx. For `x^2 + y^2 = 25`: `2x + 2y y' = 0` => `y' = -x/y`.
  For `x^3 + y^3 = 6xy` (folium): `3x^2 + 3y^2 y' = 6y + 6x y'`, solve for y'.
- **Higher derivatives:** `f''(x)` is the derivative of f', gives concavity and acceleration.
- **Related rates:** differentiate the relationship with respect to time.
  **Worked example:** A balloon's radius grows at 2 cm/s. `V = (4/3)πr^3`,
  `dV/dt = 4πr^2 dr/dt`. At r = 5: `4π*25*2 = 200π cm^3/s`.

## Applications: curve analysis and optimization

- **Critical points:** f' = 0 or undefined.
- **First derivative test:** sign change + to - is a local max; - to + is a local min.
- **Second derivative test:** f''(a) > 0 local min, f''(a) < 0 local max.
- **Concavity:** f'' > 0 concave up, f'' < 0 concave down; **inflection point** where concavity changes.
- **Mean Value Theorem:** if f is continuous on [a,b] and differentiable inside, some c in (a,b)
  has `f'(c) = (f(b) - f(a))/(b - a)`.
- **Rolle's theorem:** if f(a) = f(b), some c has f'(c) = 0.

**Worked example (optimization):** A farmer has 100 m of fence, wants the largest rectangular pen
against a barn (fence on three sides). Let width x, length y = 100 - 2x.
Area `A = x(100 - 2x) = 100x - 2x^2`. `A' = 100 - 4x = 0` => `x = 25`, `y = 50`.
Max area = 1250 m².

**Worked example (curve sketch):** `f(x) = x^3 - 3x`.
`f' = 3x^2 - 3 = 0` at `x = ±1`. `f'' = 6x`. At x = 1, f'' > 0 local min (`f(1) = -2`); at x = -1
f'' < 0 local max (`f(-1) = 2`). Inflection at x = 0.

## Practice

1. `lim_{x→2} (x^2 - 4)/(x - 2)`
2. `lim_{x→∞} (4x^3 - x)/(2x^3 + 5)`
3. `d/dx (5x^3 - 4/x + 2*sqrt(x))`
4. `d/dx (x^3 e^x)` (product rule)
5. `d/dx (sin(3x^2))` (chain rule)
6. `d/dx ((x^2 + 1)/(x - 1))` (quotient rule)
7. Find dy/dx for `x^2 y + y^2 = 10` at the point (3, 1)
8. Equation of the tangent to `y = x^3` at x = 2
9. Find the local extremes of `f(x) = x^2 - 6x + 5`
10. A ladder 10 ft leans on a wall; its base slides away at 1 ft/s when 6 ft from the wall.
    How fast is the top falling?

## Answers

1. `x + 2` → 4
2. 2
3. `15x^2 + 4/x^2 + 1/sqrt(x)`
4. `3x^2 e^x + x^3 e^x = x^2 e^x(3 + x)`
5. `6x cos(3x^2)`
6. `((2x)(x-1) - (x^2+1))/(x-1)^2 = (x^2 - 2x - 1)/(x-1)^2`
7. `2xy + x^2 y' + 2y y' = 0` => at (3,1): `6 + 9y' + 2y' = 0` => `y' = -6/11`
8. Slope `3(4) = 12`, point (2,8): `y = 12x - 16`
9. `f' = 2x - 6 = 0` => x = 3, `f'' = 2 > 0` local min (3, -4)
10. `x^2 + y^2 = 100`, `2x dx/dt + 2y dy/dt = 0`. x=6, y=8: `6(1) + 8 dy/dt = 0` => `dy/dt = -0.75` ft/s
