# 09 — Trigonometry II: Identities, Equations, Triangles

## The fundamental identities

- **Reciprocal:** `csc θ = 1/sin θ`, `sec θ = 1/cos θ`, `cot θ = 1/tan θ`
- **Quotient:** `tan θ = sin θ / cos θ`, `cot θ = cos θ / sin θ`
- **Pythagorean:** `sin^2 θ + cos^2 θ = 1`, `1 + tan^2 θ = sec^2 θ`, `1 + cot^2 θ = csc^2 θ`
- **Even/odd:** `sin(-θ) = -sin θ`, `cos(-θ) = cos θ`, `tan(-θ) = -tan θ`
- **Cofunction:** `sin(π/2 - θ) = cos θ`, `tan(π/2 - θ) = cot θ`

## Sum and difference formulas

- `sin(α ± β) = sin α cos β ± cos α sin β`
- `cos(α ± β) = cos α cos β ∓ sin α sin β`  (note the sign flips)
- `tan(α ± β) = (tan α ± tan β) / (1 ∓ tan α tan β)`

**Worked example:** `sin(75°) = sin(45° + 30°) = sin45 cos30 + cos45 sin30`
= `(√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4 ≈ 0.966`.

## Double-angle and half-angle formulas

- `sin 2θ = 2 sin θ cos θ`
- `cos 2θ = cos^2 θ - sin^2 θ = 2cos^2 θ - 1 = 1 - 2sin^2 θ`
- `tan 2θ = 2 tan θ / (1 - tan^2 θ)`
- `sin^2 θ = (1 - cos 2θ)/2`, `cos^2 θ = (1 + cos 2θ)/2` (power reduction)
- Half angle: `sin(θ/2) = ±sqrt((1 - cos θ)/2)`, `cos(θ/2) = ±sqrt((1 + cos θ)/2)`

**Worked example:** Given `sin θ = 3/5`, θ in Q1, find `sin 2θ`.
`cos θ = 4/5`, so `sin 2θ = 2*(3/5)*(4/5) = 24/25`.
`cos 2θ = 1 - 2*(9/25) = 7/25`.

## Proving identities

Strategy: work on one side only (usually the more complicated), convert everything to sin and cos,
factor, combine fractions, and look for Pythagorean identities. Never move terms across the `=`.

**Worked example:** Prove `(1 - cos^2 θ) / sin θ = sin θ`.
Left: `1 - cos^2 θ = sin^2 θ`. So left = `sin^2 θ / sin θ = sin θ`. Done.

**Worked example:** Prove `tan θ * cos θ = sin θ`.
Left: `(sin θ / cos θ) * cos θ = sin θ`. Done.

## Trigonometric equations

Solve for all solutions in a given interval, or the general solution.

**Worked example:** Solve `sin θ = 1/2` for `0 ≤ θ < 2π`.
Reference angle π/6. Sin positive in Q1 and Q2: `θ = π/6` or `θ = 5π/6`.
General: `θ = π/6 + 2kπ` or `θ = 5π/6 + 2kπ`.

**Worked example:** Solve `2cos^2 θ - 1 = 0`.
`cos^2 θ = 1/2` => `cos θ = ±√2/2`. Solutions in [0, 2π): `π/4, 3π/4, 5π/4, 7π/4`.

**Worked example (factoring):** `sin^2 θ - sin θ = 0` => `sin θ (sin θ - 1) = 0`.
`sin θ = 0` => `θ = 0, π`; `sin θ = 1` => `θ = π/2`. Solutions: 0, π/2, π.

**Worked example (quadratic form):** `2sin^2 θ + 3sin θ + 1 = 0` factors as
`(2sin θ + 1)(sin θ + 1) = 0`. `sin θ = -1/2` => `7π/6, 11π/6`; `sin θ = -1` => `3π/2`.

## Law of Sines and Law of Cosines (non-right triangles)

- **Law of Sines:** `a/sin A = b/sin B = c/sin C` (sides opposite the named angles)
- **Law of Cosines:** `c^2 = a^2 + b^2 - 2ab cos C`
- **Area:** `(1/2)ab sin C` (two sides and the included angle)
- **Ambiguous case (SSA):** may give 0, 1, or 2 triangles — always check.

**Worked example (Law of Sines):** A = 40°, B = 70°, a = 8. C = 70°, so b = 8 and
`c = 8 sin70/sin40 ≈ 11.7`.
**Worked example (Law of Cosines):** sides 7, 9 with included angle 120°:
`c^2 = 49 + 81 - 2*7*9*cos120 = 130 + 63 = 193`, `c ≈ 13.9`.
Area = `(1/2)*7*9*sin120 = (63/2)(√3/2) = 63√3/4 ≈ 27.3`.

## Polar coordinates and vectors (bridge to precalculus)

- Polar point `(r, θ)` relates to rectangular by `x = r cos θ`, `y = r sin θ`,
  `r = sqrt(x^2 + y^2)`, `tan θ = y/x` (adjust quadrant).
- `(3, 4)` in polar: `r = 5`, `θ = arctan(4/3) ≈ 53.1°`.
- De Moivre: `(r(cos θ + i sin θ))^n = r^n(cos nθ + i sin nθ)`.

## Practice

1. Prove `sin θ sec θ = tan θ`
2. Simplify `(1 + tan^2 θ) cos^2 θ`
3. Find exact `cos 15°` using a difference formula
4. Given `cos θ = -3/5` (Q2), find `sin 2θ`
5. Solve `cos θ = -1/2` in `[0, 2π)`
6. Solve `2 sin θ cos θ = sin θ` in `[0, 2π)`
7. Triangle: a = 5, b = 8, angle C = 60°. Find c
8. Two angles and a side: A = 30°, C = 100°, b = 10. Find a
9. Find the area of a triangle with sides 6, 10 and included angle 45°
10. Convert `(2, 60°)` to rectangular coordinates

## Answers

1. `sin θ * (1/cos θ) = sin θ/cos θ = tan θ`
2. `(sec^2 θ) cos^2 θ = 1`
3. `cos(45° - 30°) = cos45 cos30 + sin45 sin30 = (√6 + √2)/4`
4. `sin θ = 4/5`, `sin 2θ = 2*(4/5)*(-3/5) = -24/25`
5. `2π/3, 4π/3`
6. `sinθ(2cosθ - 1) = 0` => `0, π, π/3, 5π/3`
7. `c^2 = 25 + 64 - 80cos60 = 89 - 40 = 49`, `c = 7`
8. B = 50°; `a = 10 sin30/sin50 ≈ 6.53`
9. `(1/2)*6*10*sin45 = 30*(√2/2) = 15√2`
10. `x = 1`, `y = √3` => `(1, √3)`
