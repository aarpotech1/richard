# 06 — Functions and Graphs

## What a function is

A **function** maps each input to exactly one output. `f(x) = 2x + 1` takes x and returns 2x+1.

- **Domain**: all allowed inputs. `f(x) = 1/(x-2)` has domain `x ≠ 2`.
  `f(x) = sqrt(x)` has domain `x ≥ 0`.
- **Range**: all possible outputs.
- **Vertical line test**: a graph is a function if no vertical line crosses it twice.
- **Function notation**: `f(3)` means substitute 3. `f(x+h) - f(x)` builds up difference quotients.

**Worked example:** `f(x) = x^2 - 3x`.
`f(2) = 4 - 6 = -2`. `f(a+1) = (a+1)^2 - 3(a+1) = a^2 + 2a + 1 - 3a - 3 = a^2 - a - 2`.
`f(x+h) - f(x) = (x+h)^2 - 3(x+h) - (x^2 - 3x) = 2xh + h^2 - 3h = h(2x + h - 3)`.

## Function families and their shapes

| Family | Form | Shape | Domain/range notes |
|---|---|---|---|
| Constant | `y = c` | horizontal line | range {c} |
| Linear | `y = mx + b` | line | slope m |
| Quadratic | `y = ax^2` | parabola | vertex at origin |
| Cubic | `y = x^3` | S-curve | increasing |
| Absolute value | `y = |x|` | V-shape | range y ≥ 0 |
| Square root | `y = sqrt(x)` | half parabola on its side | x ≥ 0 |
| Reciprocal | `y = 1/x` | hyperbola in two quadrants | x ≠ 0 |
| Exponential | `y = a^x` | rapid growth/decay | range y > 0 |
| Logarithm | `y = log_a x` | inverse of exponential | x > 0 |

## Transformations

Starting from `y = f(x)`:
- `f(x) + k`: shift up k (down if k negative)
- `f(x - h)`: shift right h (left if h negative) — the opposite of what looks natural
- `a*f(x)`: vertical stretch by a if |a| > 1, shrink if 0 < |a| < 1; negative a flips
- `f(-x)`: reflect across the y-axis
- `-f(x)`: reflect across the x-axis
- `f(bx)`: horizontal stretch by 1/b (shrink if |b| > 1)

**Worked example:** `y = (x - 3)^2 + 2` is the parabola `y = x^2` shifted right 3 and up 2.
Vertex (3, 2).

## Operations on functions

- `(f + g)(x) = f(x) + g(x)`, `(f*g)(x) = f(x)g(x)`
- **Composition** `(f ∘ g)(x) = f(g(x))` — apply g first, then f.
- **Inverse function** `f^(-1)`: undoes f. `f(f^(-1)(y)) = y`.
  Find it: write `y = f(x)`, swap x and y, solve for y.
  `y = 3x - 6` => `x = 3y - 6` => `y = (x + 6)/3` = f^(-1)(x).
  A function has an inverse iff it is one-to-one (passes the horizontal line test).
  Graphs of f and f^(-1) mirror across the line `y = x`.

## Even, odd, symmetric

- **Even**: `f(-x) = f(x)` — symmetric about the y-axis (e.g. `x^2`, `cos x`).
- **Odd**: `f(-x) = -f(x)` — symmetric about the origin (e.g. `x^3`, `sin x`).

## Exponential and polynomial behavior

- End behavior of polynomials: leading term dominates. Even degree, positive leading
  coefficient: up on both ends. Odd degree positive: down left, up right.
- Exponential growth `a^x` (a>1) outpaces any polynomial eventually; `log x` grows slower than any polynomial.

## Piecewise and step functions

```
f(x) = 2x + 1     if x < 0
       x^2        if 0 ≤ x < 3
       9          if x ≥ 3
```
Evaluate: `f(-1) = -1`, `f(2) = 4`, `f(5) = 9`.

## Practice

1. Domain of `f(x) = sqrt(5 - x)`?
2. If `f(x) = 2x^2 - x`, find `f(-3)`
3. If `f(x) = x + 1` and `g(x) = 3x`, find `(f ∘ g)(2)` and `(g ∘ f)(2)`
4. Inverse of `f(x) = (x - 4)/5`
5. Describe the transformation `y = -0.5(x + 1)^2`
6. Is `f(x) = x^4 - 3x^2` even, odd, or neither?
7. Compute the difference quotient `(f(x+h) - f(x))/h` for `f(x) = 3x^2`

## Answers

1. `x ≤ 5`
2. `2(9) - (-3) = 21`
3. `g(2) = 6`, `f(6) = 7`; `f(2) = 3`, `g(3) = 9`. Composition is not commutative.
4. `f^(-1)(x) = 5x + 4`
5. Shift left 1, reflect across x-axis, vertical shrink by 1/2
6. Even: `(-x)^4 - 3(-x)^2 = x^4 - 3x^2`
7. `(3(x+h)^2 - 3x^2)/h = (3(x^2 + 2xh + h^2) - 3x^2)/h = (6xh + 3h^2)/h = 6x + 3h` (→ 6x as h→0)
