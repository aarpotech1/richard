# 05 — Algebra II: Polynomials, Quadratics, Exponents, Rationals

## Polynomial operations

A polynomial is a sum of terms `a_n x^n`. The **degree** is the highest exponent.

- **Add/subtract**: combine like terms.
- **Multiply**: distribute every term of one factor over every term of the other.
  `(2x + 3)(x - 5) = 2x^2 - 10x + 3x - 15 = 2x^2 - 7x - 15`.
- **Special products** to memorize:
  - `(a + b)^2 = a^2 + 2ab + b^2`
  - `(a - b)^2 = a^2 - 2ab + b^2`
  - `(a + b)(a - b) = a^2 - b^2` (difference of squares)
  - `(a + b)(a^2 - ab + b^2) = a^3 + b^3` (sum of cubes)
  - `(a - b)(a^2 + ab + b^2) = a^3 - b^3` (difference of cubes)

**Common mistake:** `(a + b)^2 ≠ a^2 + b^2`. The middle term `2ab` is missing.

## Factoring

Steps, in order:

1. **GCF** first: `6x^3 - 9x^2 = 3x^2(2x - 3)`.
2. **Difference of squares**: `x^2 - 49 = (x-7)(x+7)`.
3. **Trinomial `x^2 + bx + c`**: find two numbers multiplying to c and adding to b.
   `x^2 + 7x + 12 = (x+3)(x+4)`.
   `x^2 - 2x - 15 = (x-5)(x+3)`.
4. **Trinomial `ax^2 + bx + c` with a ≠ 1**: factor by grouping or "ac" method.
   `6x^2 + 11x - 10`: need ac = -60 with sum 11: 15 and -4. Split: `6x^2 + 15x - 4x - 10`
   = `3x(2x+5) - 2(2x+5)` = `(3x-2)(2x+5)`.
5. **Sum/difference of cubes**: `x^3 + 8 = (x+2)(x^2 - 2x + 4)`.

**Worked example (mixed):** `2x^3 - 8x = 2x(x^2 - 4) = 2x(x-2)(x+2)`.

## Quadratic equations

Standard form: `ax^2 + bx + c = 0`.

**Methods:**
1. **Factoring**: `x^2 - 5x + 6 = 0` => `(x-2)(x-3) = 0` => `x = 2` or `x = 3`.
2. **Square root property**: `x^2 = 25` => `x = ±5`; `(x-2)^2 = 9` => `x - 2 = ±3` => `x = 5` or `-1`.
3. **Completing the square**: `x^2 + 6x - 7 = 0` => `x^2 + 6x = 7` => add 9: `(x+3)^2 = 16`
   => `x+3 = ±4` => `x = 1` or `x = -7`.
4. **Quadratic formula:** `x = (-b ± sqrt(b^2 - 4ac)) / (2a)`.

**Worked example (formula):** `2x^2 - 4x - 3 = 0`
`x = (4 ± sqrt(16 + 24)) / 4 = (4 ± sqrt(40)) / 4 = (4 ± 2sqrt(10))/4 = (2 ± sqrt(10))/2`.

**The discriminant** `D = b^2 - 4ac` tells the number of real roots:
- D > 0: two distinct real roots
- D = 0: one real root (double root), graph touches the x-axis
- D < 0: two complex roots, graph misses the x-axis

**The vertex** of a parabola `ax^2 + bx + c`: x-coordinate `-b/(2a)`, y-coordinate by
substitution. `a > 0` opens up (minimum), `a < 0` opens down (maximum).
**Worked example:** `y = x^2 - 6x + 5`: vertex x = 3, y = 9 - 18 + 5 = -4, so vertex (3, -4).

**Sum and product of roots:** `r1 + r2 = -b/a`, `r1*r2 = c/a`.

## Exponents, radicals, complex numbers

- `i = sqrt(-1)`, `i^2 = -1`, `i^3 = -i`, `i^4 = 1` (cycle of 4).
- `sqrt(-9) = 3i`.
- **(a + bi)(c + di) = (ac - bd) + (ad + bc)i**.
  `(2 + 3i)(1 - 4i) = 2 - 8i + 3i - 12i^2 = 2 - 5i + 12 = 14 - 5i`.
- **Conjugate** of a+bi is a-bi; multiplying gives `a^2 + b^2`.
  `(2+3i)/(1-2i) = (2+3i)(1+2i)/5 = (2+4i+3i-6)/5 = (-4+7i)/5`.
- **Rationalizing denominators:** `1/sqrt(2) = sqrt(2)/2`.
- **Radical equations:** isolate the radical, square both sides, **check for extraneous roots**.
  `sqrt(2x+3) = x` => `2x+3 = x^2` => `x^2 - 2x - 3 = 0` => `x = 3` or `x = -1`.
  Check: x = 3 works (`sqrt(9) = 3`); x = -1 fails (`sqrt(1) = 1`, not -1). Only x = 3.

## Rational expressions

Simplify by factoring top and bottom: `(x^2 - 9)/(x^2 + 3x) = (x-3)(x+3)/(x(x+3)) = (x-3)/x`, `x ≠ 0, -3`.

**Restrictions** (values making a denominator zero) must be stated.
Add with a common denominator:
`1/x + 1/(x+2) = (x+2 + x)/(x(x+2)) = (2x+2)/(x(x+2))`.

**Rational equation:** `1/x + 1/(x+2) = 3/4`. Multiply by `4x(x+2)`:
`4(x+2) + 4x = 3x(x+2)` => `8x + 8 = 3x^2 + 6x` => `3x^2 - 2x - 8 = 0`
=> `(3x+4)(x-2) = 0` => `x = 2` or `x = -4/3`. Neither makes a denominator zero.

## Practice

1. Multiply `(3x - 2)(2x + 5)`
2. Factor completely: `x^3 - 4x^2 - 12x`
3. Solve `x^2 - 7x + 12 = 0` by factoring
4. Solve `3x^2 + 2x - 4 = 0` with the quadratic formula
5. Discriminant of `x^2 + 4x + 5`; how many real roots?
6. Vertex of `y = 2x^2 - 8x + 1`
7. Simplify `(5 + 2i)/(3 - i)`
8. Solve `sqrt(x + 6) = x`
9. Simplify `(x^2 - 16)/(x^2 - 3x - 4)`
10. Find the roots of `x^2 - 6x - 7 = 0` by completing the square

## Answers

1. `6x^2 + 15x - 4x - 10 = 6x^2 + 11x - 10`
2. `x(x^2 - 4x - 12) = x(x - 6)(x + 2)`
3. `(x-3)(x-4) = 0` => `x = 3, 4`
4. `x = (-2 ± sqrt(4 + 48))/6 = (-2 ± 2sqrt(13))/6 = (-1 ± sqrt(13))/3`
5. D = 16 - 20 = -4 < 0, two complex roots, no real roots
6. x = 2, y = 8 - 16 + 1 = -7 => vertex (2, -7)
7. `(5+2i)(3+i)/10 = (15 + 5i + 6i - 2)/10 = (13 + 11i)/10`
8. `x + 6 = x^2` => `x^2 - x - 6 = 0` => `x = 3` or `-2`. x = -2 fails the check. `x = 3`
9. `(x-4)(x+4)/((x-4)(x+1)) = (x+4)/(x+1)`
10. `(x-3)^2 = 16` => `x-3 = ±4` => `x = 7` or `-1`
