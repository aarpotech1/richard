# 07 — Geometry

## Foundations: points, lines, angles, proofs

- A **point** has no size; a **line** extends forever both ways; a **line segment** has endpoints;
  a **ray** starts at one point and goes forever in one direction; a **plane** is flat and infinite.
- **Angle** measures are in degrees (360° in a circle) or radians (2π in a circle). `180° = π radians`.
- Types: acute (< 90°), right (= 90°), obtuse (> 90°), straight (= 180°).
- **Complementary** angles sum to 90°; **supplementary** sum to 180°; **vertical** angles are equal.
- Parallel lines cut by a transversal: corresponding angles equal, alternate interior angles equal,
  alternate exterior angles equal, same-side interior angles sum to 180°.

**Proof structure:** given, prove, statements each with a reason. Common reasons:
definition, given, vertical angles are equal, linear pair is supplementary, transitive property,
SAS/ASA/SSS congruence.

## Triangles

- Angle sum: 180°. Exterior angle equals the sum of the two opposite interior angles.
- Triangle inequality: any two sides sum to more than the third.
- Types by sides: equilateral (all equal), isosceles (two equal), scalene.
- **Congruence** (same size and shape): SSS, SAS, ASA, AAS, HL (right triangles only).
- **Similarity** (same shape, proportional sides): AA, SSS~, SAS~.
  Similar triangles: corresponding sides have the same ratio, angles equal.
- **Pythagorean theorem** (right triangles): `a^2 + b^2 = c^2` (c = hypotenuse).
  Common triples: 3-4-5, 5-12-13, 8-15-17, 7-24-25.
  Converse: if `a^2 + b^2 = c^2`, the triangle is right.
- Special right triangles: 45-45-90 has sides `x, x, x*sqrt(2)`; 30-60-90 has sides `x, x*sqrt(3), 2x`.
- **Angle bisector**, **median** (vertex to midpoint of opposite side), **altitude** (perpendicular
  to opposite side), **centroid**, **orthocenter**, **circumcenter**, **incenter**.

**Worked example (similar triangles):** A 6-ft person casts an 8-ft shadow; a tree casts a 28-ft shadow.
`6/8 = T/28` => `T = 21` ft.

**Worked example (Pythagoras):** Legs 9 and 12: `c = sqrt(81 + 144) = sqrt(225) = 15`.

## Quadrilaterals and polygons

- Sum of interior angles of an n-gon: `(n - 2)*180°`. The exterior angles of any polygon sum to 360°.
- **Parallelogram**: opposite sides and angles equal, diagonals bisect each other, area `b*h`.
- **Rectangle**: area `l*w`, perimeter `2(l+w)`, diagonals equal.
- **Rhombus**: all sides equal, diagonals perpendicular and bisect angles, area `(d1*d2)/2`.
- **Trapezoid**: area `(b1 + b2)/2 * h`.
- **Square**: area `s^2`. **Kite**: area `(d1*d2)/2`.
- Regular polygon: each interior angle `(n-2)*180/n`.

## Circles

- Circumference `C = 2πr = πd`; area `A = πr^2`.
- Central angle = intercepted arc measure. Inscribed angle = half its intercepted arc.
- An angle inscribed in a semicircle is 90°.
- Chord lengths: equal chords are equidistant from the center.
- Tangent is perpendicular to the radius at the point of tangency.
- **Arc length** for a central angle θ in radians: `s = rθ`. In degrees: `s = (θ/360)*2πr`.
- **Sector area** = `(θ/360)*πr^2` = `(1/2)r^2θ` (radians).
- **Power of a point / chord-chord:** if two chords intersect, `a*b = c*d`.
- Two tangents from an external point are equal in length.

**Worked example:** Circle radius 6, central angle 60°. Arc length = `(60/360)*2π*6 = 2π`.
Sector area = `(60/360)*π*36 = 6π`.

## Angles and lengths — area formulas

| Shape | Area |
|---|---|
| Triangle | `(1/2)bh` or Heron `sqrt(s(s-a)(s-b)(s-c))`, `s = (a+b+c)/2` |
| Parallelogram | `bh` |
| Trapezoid | `(b1+b2)h/2` |
| Circle | `πr^2` |
| Sector | `θ/360 * πr^2` |
| Regular polygon | `(1/2) * perimeter * apothem` |

**Worked example (Heron):** sides 5, 6, 7: `s = 9`, area = `sqrt(9*4*3*2) = sqrt(216) = 6*sqrt(6) ≈ 14.7`.

## 3D solids

| Solid | Volume | Surface area |
|---|---|---|
| Rectangular prism | `lwh` | `2(lw + lh + wh)` |
| Cylinder | `πr^2h` | `2πr^2 + 2πrh` |
| Cone | `(1/3)πr^2h` | `πr^2 + πrl` (l = slant height) |
| Sphere | `(4/3)πr^3` | `4πr^2` |
| Pyramid | `(1/3)*base area*h` | base + triangular faces |
| Prism | base area × h | 2×base + lateral |

**Worked example:** A cone with r = 3, h = 4 has slant `l = sqrt(9 + 16) = 5`.
Volume = `(1/3)π*9*4 = 12π`. Surface area = `9π + π*3*5 = 24π`.

## Coordinate geometry

- **Distance** between points: `sqrt((x2-x1)^2 + (y2-y1)^2)`.
- **Midpoint**: `((x1+x2)/2, (y1+y2)/2)`.
- **Circle** with center (h, k), radius r: `(x-h)^2 + (y-k)^2 = r^2`.
- Equation of a line through two points, slope, parallel/perpendicular covered in file 04.
- **Area of a polygon** from coordinates: shoelace formula
  `A = (1/2)|Σ(x_i y_(i+1) - x_(i+1) y_i)|`.

**Worked example:** Distance from (1, 2) to (4, 6): `sqrt(9 + 16) = 5`.
Circle center (2, -3), radius 4: `(x-2)^2 + (y+3)^2 = 16`.

## Transformations

- **Translation**: slide `(x, y) → (x + a, y + b)`.
- **Reflection**: across x-axis `(x, -y)`, across y-axis `(-x, y)`, across y = x `(y, x)`.
- **Rotation** 90° about origin: `(x, y) → (-y, x)`; 180°: `(-x, -y)`.
- **Dilation** by factor k about origin: `(kx, ky)`. Preserves shape and angles, changes size.
- Rigid motions (translation, reflection, rotation) preserve distance and angle — they give congruence.

## Practice

1. Triangle angles are 2x, 3x, and 4x, find x and each angle
2. Right triangle legs 8 and 15, find hypotenuse
3. A 45-45-90 triangle has hypotenuse 10, find the legs
4. Area of a regular hexagon with side 6 (apothem `3*sqrt(3)`)
5. Central angle 120° on a circle of radius 4: arc length and sector area
6. Inscribed angle intercepting arc of 130°
7. Distance and midpoint between (-1, 3) and (5, -5)
8. Surface area of a sphere with diameter 10
9. Two similar rectangles have sides 4 and 10. What is the ratio of their areas?
10. Area of a triangle with vertices (0,0), (4,0), (4,3)

## Answers

1. `9x = 180` => x = 20; angles 40°, 60°, 80°
2. 17
3. `10/sqrt(2) = 5*sqrt(2)`
4. `(1/2)*perimeter*apothem = (1/2)*36*3sqrt(3) = 54sqrt(3)`
5. Arc = `(120/360)*2π*4 = 8π/3`; sector = `(120/360)*π*16 = 16π/3`
6. 65°
7. Distance `sqrt(36 + 64) = 10`; midpoint (2, -1)
8. r = 5, `4π*25 = 100π`
9. `(4/10)^2 = 4/25`
10. Right triangle legs 4 and 3: area 6
