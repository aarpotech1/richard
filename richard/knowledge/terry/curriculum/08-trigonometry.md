# 08 — Trigonometry I: Right Triangles and the Unit Circle

## Angles and radians

- `180° = π rad`, `90° = π/2`, `60° = π/3`, `45° = π/4`, `30° = π/6`, `360° = 2π`.
- Convert: degrees × π/180 = radians; radians × 180/π = degrees.
- **Standard position**: angle starts at the positive x-axis, rotates counterclockwise for positive.
- **Coterminal angles** differ by a multiple of 360°: 30° and 390° are coterminal.
- **Reference angle**: the acute angle to the x-axis; used to evaluate any angle.

## Right-triangle trigonometry (SOH-CAH-TOA)

For an acute angle θ in a right triangle:
- `sin θ = opposite / hypotenuse`
- `cos θ = adjacent / hypotenuse`
- `tan θ = opposite / adjacent`
- `csc θ = 1/sin θ`, `sec θ = 1/cos θ`, `cot θ = 1/tan θ`

**Worked example:** A right triangle has θ with opposite 3, adjacent 4, hypotenuse 5.
`sin θ = 3/5`, `cos θ = 4/5`, `tan θ = 3/4`, `csc θ = 5/3`, `sec θ = 5/4`, `cot θ = 4/3`.

**Solving right triangles:** pick a ratio linking the known side and the unknown side.
**Worked example:** From 50 m away, the angle of elevation to a tower is 32°.
Height `h`: `tan 32° = h/50` => `h = 50 tan 32° ≈ 31.2 m`.

## Special angles

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | √2/2 | √3/2 | 1 |
| cos | 1 | √3/2 | √2/2 | 1/2 | 0 |
| tan | 0 | √3/3 | 1 | √3 | undefined |

Memory trick: sin is `sqrt(0)/2, sqrt(1)/2, sqrt(2)/2, sqrt(3)/2, sqrt(4)/2` for 0°, 30°, 45°, 60°, 90°.
cos runs the same list backwards.

## The unit circle

The circle of radius 1 centered at the origin. For angle θ, the point on the circle is
`(cos θ, sin θ)`. `x = cos θ`, `y = sin θ`.

- **Quadrants:** Q1 all positive; Q2 sin positive; Q3 tan positive; Q4 cos positive. ("All Students Take Calculus")
- `sin^2 θ + cos^2 θ = 1` is the Pythagorean identity — just the circle equation.
- **Reference angle evaluation:** find the reference angle (acute), take the function of it, then
  attach the quadrant sign.

**Worked example:** `cos 210°`. Reference angle 30°. In Q3, cos is negative => `-cos 30° = -√3/2`.
**Worked example:** `sin(-45°) = -sin 45° = -√2/2` (odd function).
`cos(-60°) = cos 60° = 1/2` (even function).

## Graphs of sine, cosine, tangent

- `y = A sin(Bx + C) + D`:
  - **Amplitude** `|A|` (sine and cosine only)
  - **Period** `2π/|B|` (for tangent, `π/|B|`)
  - **Phase shift** `-C/B`
  - **Vertical shift** D (midline y = D)
- `sin x` starts at (0,0) going up; `cos x` starts at (0,1).
- Tangent has vertical asymptotes where cos x = 0: x = π/2 + kπ.
- Domain of sin and cos: all reals; range [-1, 1].

**Worked example:** `y = 3 sin(2x) - 1`: amplitude 3, period π, midline y = -1, range [-4, 2].

## Inverse trig functions

- `arcsin(x) = sin^(-1)(x)` returns the angle in `[-π/2, π/2]` with that sine.
- `arccos(x)` returns the angle in `[0, π]`.
- `arctan(x)` returns the angle in `(-π/2, π/2)`.
- **Worked example:** `arcsin(1/2) = π/6` (30°), because 30° is in the restricted range.
- **Worked example:** `tan(arccos(3/5))`. Let θ = arccos(3/5) so cos θ = 3/5.
  Build a triangle: adjacent 3, hypotenuse 5, opposite 4. `tan θ = 4/3`.

## Solving right triangles, bearings, elevation

- Angle of elevation is up from horizontal; angle of depression is down from horizontal.
- Bearings are measured clockwise from north.
- **Worked example:** A ladder 12 ft long reaches a wall at 70°. Height = `12 sin 70° ≈ 11.3` ft;
  the base is `12 cos 70° ≈ 4.1` ft from the wall.

## Practice

1. Convert 135° to radians and 5π/6 to degrees
2. A right triangle has hypotenuse 13 and leg 5. Find sin, cos, tan of the angle opposite the 5 leg
3. `sin 150°`
4. `tan 225°`
5. `cos(4π/3)`
6. Amplitude, period, midline of `y = -2 cos(3x) + 4`
7. `arccos(-√2/2)`
8. From 20 m away the angle of elevation to a building is 60°. Height?
9. If `sin θ = 5/13` and θ is in Q1, find `cos θ` and `tan θ`

## Answers

1. `135° = 3π/4`; `5π/6 = 150°`
2. opposite 5, adjacent 12, hyp 13: `sin = 5/13`, `cos = 12/13`, `tan = 5/12`
3. `sin 150° = sin 30° = 1/2`
4. `tan 225° = tan 45° = 1`
5. Reference angle π/3, Q3 cos negative => `-1/2`
6. Amplitude 2, period `2π/3`, midline y = 4
7. `3π/4` (135°)
8. `20 tan 60° = 20√3 ≈ 34.6 m`
9. `cos θ = 12/13`, `tan θ = 5/12`
