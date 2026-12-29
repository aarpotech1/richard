# 13 — Pre-Calculus: Vectors, Matrices, Complex Numbers, Conics, Polar

## Vectors

A vector has magnitude and direction. In components `v = <x, y>`.

- Magnitude `|v| = sqrt(x^2 + y^2)`.
- **Addition** component by component; **scalar multiplication** scales magnitude.
- **Dot product:** `u·v = x1*x2 + y1*y2 = |u||v|cos θ`.
  - Dot product 0 means perpendicular.
  - `cos θ = (u·v)/(|u||v|)` gives the angle between them.
  - Projection of u onto v: `(u·v/|v|^2) v`.
- **Cross product** (3D): `u × v` is a vector perpendicular to both, with
  `|u × v| = |u||v| sin θ` = area of the parallelogram they span.
  `u × v = (u2v3 - u3v2, u3v1 - u1v3, u1v2 - u2v1)`.
- **Unit vector:** `v/|v|`.

**Worked example:** u = <3, 4>, v = <1, -2>. `u·v = 3 - 8 = -5`,
`|u| = 5`, `|v| = sqrt(5)`, `cos θ = -5/(5*sqrt5) = -1/sqrt5`, `θ ≈ 116.6°`.
**Worked example:** Force 10 N at 30° above horizontal: components
`<10cos30, 10sin30> = <5√3, 5>`.

## Matrices

- **Add/subtract:** same size, entry by entry.
- **Multiply:** `(A B)_ij` = row i of A dot column j of B.
  `[[2,1],[3,4]] * [[1,0],[2,5]] = [[4,5],[11,20]]`.
- **Identity matrix** I has 1s on the diagonal; `AI = IA = A`.
- **Determinant** 2x2: `ad - bc`. 3x3 by expansion along a row/column.
- **Inverse** 2x2: if `det = ad - bc ≠ 0`, `A^(-1) = (1/det)[[d,-b],[-c,a]]`.
  A matrix is invertible iff det ≠ 0. `A A^(-1) = I`.
- **Solving systems:** `AX = B` => `X = A^(-1) B`.
  **Worked example:** `2x + y = 5`, `3x + 4y = 15`.
  det = 8 - 3 = 5. `A^(-1) = (1/5)[[4,-1],[-3,2]]`, `X = (1/5)[[4*5 - 1*15],[-3*5 + 2*15]] = (1/5)[[5],[15]] = [[1],[3]]`.
  So x = 1, y = 3.
- **Cramer's rule:** `x = det(A_x)/det(A)` where `A_x` replaces the x-column with B.
- **Properties:** `(AB)^T = B^T A^T`, `(AB)^(-1) = B^(-1) A^(-1)`, `det(AB) = det(A)det(B)`.

## Complex numbers in polar form

- `z = a + bi = r(cos θ + i sin θ)`, where `r = sqrt(a^2 + b^2)`, `θ = atan2(b, a)`.
- **Multiply (polar):** multiply magnitudes, add angles: `r1 r2 (cos(θ1+θ2) + i sin(θ1+θ2))`.
- **Divide:** divide magnitudes, subtract angles.
- **De Moivre:** `[r(cos θ + i sin θ)]^n = r^n (cos nθ + i sin nθ)`.
- **Roots:** the nth roots of `r(cos θ + i sin θ)` are
  `r^(1/n)(cos((θ + 2πk)/n) + i sin((θ + 2πk)/n))`, k = 0, 1, ..., n-1 — n roots evenly spaced.
- **Euler's formula:** `e^(iθ) = cos θ + i sin θ`; `e^(iπ) = -1`.
- **Worked example:** `(1 + i)^8`. Polar: `r = √2`, θ = π/4.
  `= (√2)^8 (cos 2π + i sin 2π) = 16`.
- **Cube roots of 1:** 1, `-1/2 + (√3/2)i`, `-1/2 - (√3/2)i`.

## Polar coordinates and graphs

- Conversion: `x = r cos θ`, `y = r sin θ`; `r^2 = x^2 + y^2`, `tan θ = y/x`.
- Negative r reflects through the origin.
- Common curves: `r = a` circle, `r = 2a cos θ` circle tangent to the y-axis,
  `r = a(1 ± cos θ)` cardioid, `r^2 = a^2 cos 2θ` lemniscate, `r = aθ` spiral.

## Parametric equations

A pair `x(t), y(t)` traced as t varies. Eliminate t to get a Cartesian equation.
**Worked example:** `x = 3 cos t`, `y = 3 sin t` => `x^2 + y^2 = 9`, a circle of radius 3.
**Worked example:** `x = t + 1`, `y = t^2` => `y = (x - 1)^2`, a parabola.

## Conic sections

| Conic | Standard form | Notes |
|---|---|---|
| Parabola | `(x-h)^2 = 4p(y-k)` | vertex (h,k), opens up if p>0, focus (h, k+p) |
| Circle | `(x-h)^2 + (y-k)^2 = r^2` | center (h,k) |
| Ellipse | `(x-h)^2/a^2 + (y-k)^2/b^2 = 1` | major axis 2a, c^2 = a^2 - b^2, foci ±c from center |
| Hyperbola | `(x-h)^2/a^2 - (y-k)^2/b^2 = 1` | opens left/right, asymptotes `y = ±(b/a)(x-h)+k`, c^2 = a^2 + b^2 |

- **Eccentricity** `e = c/a`: e = 0 circle, 0 < e < 1 ellipse, e = 1 parabola, e > 1 hyperbola.
- **Complete the square** to convert general form: `x^2 + y^2 - 6x + 4y - 12 = 0`
  => `(x-3)^2 + (y+2)^2 = 25`, circle center (3, -2), radius 5.
- A conic is the intersection of a plane with a cone.

## Limits and continuity preview

`lim_{x→a} f(x)` is the value f approaches. A limit exists iff left and right limits are equal.
Continuity at a: `lim_{x→a} f(x) = f(a)`. File 14 takes this further.

## Practice

1. `|u|` and unit vector for `u = <6, 8>`
2. Dot product and angle between `<2, 3>` and `<4, -1>`
3. Cross product of `<1, 2, 3>` and `<0, 1, 1>`
4. Multiply `[[1,2],[3,4]]` and `[[5],[6]]`
5. Determinant and inverse of `[[4, 1],[2, 3]]`
6. Solve `x + 2y = 7`, `3x - y = 5` with matrices
7. `(2 + 2i)^4`
8. Convert `(-3, 3√3)` to polar form
9. Write `(x-1)^2/9 + (y+2)^2/4 = 1`'s center, axes, and foci
10. Eliminate t from `x = 2t + 1`, `y = t^2 - 3`

## Answers

1. `|u| = 10`, unit `<3/5, 4/5>`
2. `8 - 3 = 5`; `|u||v| = sqrt13*sqrt17 ≈ 14.87`; `cosθ ≈ 0.336`, θ ≈ 70.3°
3. `(2*1 - 3*1, 3*0 - 1*1, 1*1 - 2*0) = (-1, -1, 1)`
4. `[[17],[39]]`
5. det = 10; inverse `(1/10)[[3,-1],[-2,4]]`
6. det = -7; solve gives x = 17/7, y = 16/7
7. Polar: `r = 2√2`, θ = π/4 => `(2√2)^4 = 64` times (cos π + i sin π) = -64
8. `r = 6`, θ = 150° => `6(cos 150° + i sin 150°)`
9. Center (1, -2), horizontal major axis length 6, minor 4, `c^2 = 9 - 4 = 5`, foci `(1 ± √5, -2)`
10. `t = (x-1)/2`, `y = ((x-1)/2)^2 - 3`
