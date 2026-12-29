# 04 — Algebra I: Linear Equations, Lines, Systems

## Linear equations in one variable

General form: `ax + b = c`. Steps: simplify each side, gather variables on one side,
constants on the other, divide by the coefficient.

**Worked example:** `4(2x - 1) - 3(x + 2) = 5x - 10`
Left: `8x - 4 - 3x - 6 = 5x - 10`. So `5x - 10 = 5x - 10` — an identity: all real numbers.

**Worked example (no solution):** `2x + 3 = 2x + 7` => `3 = 7`, impossible, so no solution.
Contradiction.

**Worked example (proportions):** `(x+1)/3 = (2x-1)/5`
Cross-multiply: `5(x+1) = 3(2x-1)` => `5x + 5 = 6x - 3` => `x = 8`.

## Linear equations in two variables and their graphs

`y = mx + b` is slope-intercept form.

- **Slope** `m = (y2 - y1)/(x2 - x1)` = rise / run.
- A positive slope rises left to right, negative falls, 0 is horizontal, undefined is vertical.
- **y-intercept** b is where the line crosses the y-axis; **x-intercept** is where y = 0.
- **Point-slope form:** `y - y1 = m(x - x1)`.
- **Standard form:** `Ax + By = C`; slope `-A/B`.
- **Parallel lines** have equal slopes. **Perpendicular lines** have slopes that are
  negative reciprocals: `m1 * m2 = -1`.

**Worked example:** Line through (2, 3) and (6, 11).
`m = (11-3)/(6-2) = 8/4 = 2`. Point-slope: `y - 3 = 2(x - 2)` => `y = 2x - 1`.

**Worked example:** Through (3, 4) perpendicular to `y = (1/2)x + 1`.
Slope of the perpendicular is -2. `y - 4 = -2(x - 3)` => `y = -2x + 10`.

**Worked example:** Find the intersection (the solution of the system) of
`y = 2x - 1` and `y = -x + 5`: `2x - 1 = -x + 5` => `3x = 6` => `x = 2`, `y = 3`.
The intersection point is (2, 3).

## Systems of equations

Method 1 — **substitution**: solve one equation for a variable, put it into the other.
Method 2 — **elimination**: add/subtract multiples of equations to cancel a variable.

**Worked example (elimination):**
```
3x + 2y = 16
5x - 2y = 8
```
Add: `8x = 24`, `x = 3`. Back-substitute: `9 + 2y = 16`, `y = 3.5`.
Solution (3, 3.5).

**Worked example (substitution):**
```
x + y = 10
2x - y = 2
```
From the first, `y = 10 - x`. Substitute: `2x - (10 - x) = 2` => `3x = 12` => `x = 4`, `y = 6`.

**Three variables:** eliminate one variable across pairs of equations, then solve the
smaller 2x2 system, then back-substitute.

**Word problem:** 200 tickets sold for $1450. Adult $10, child $5. How many of each?
`a + c = 200`, `10a + 5c = 1450`. Divide the second by 5: `2a + c = 290`.
Subtract the first: `a = 90`, `c = 110`. Check: `900 + 550 = 1450`.

## Graphing linear inequalities

Graph `Ax + By > C` by graphing the boundary line (dashed if strict > or <, solid if
≥ or ≤), then test a point such as (0,0) to decide which side to shade.

**Worked example:** `y > 2x - 3`. Boundary: line y = 2x - 3, dashed. Test (0,0): `0 > -3` true,
so shade the side containing the origin.

**Systems of inequalities:** the solution is the region where the shaded areas overlap.

## Absolute value equations

`|ax + b| = c` with c ≥ 0 gives two cases: `ax + b = c` or `ax + b = -c`.
No solution when c < 0.

**Worked example:** `|2x - 5| = 9`
`2x - 5 = 9` => `x = 7`; or `2x - 5 = -9` => `x = -2`.

## Practice

1. `7 - 3(2x - 5) = 4x + 6`
2. Find the slope and y-intercept of `3x - 2y = 8`
3. Equation of the line through (1, -2) and (4, 7)
4. Are `y = -3x + 2` and `y = (1/3)x - 1` parallel, perpendicular, or neither?
5. Solve the system `2x + 3y = 12`, `x - y = 1`
6. Solve `|3x + 1| = 10`
7. Three of a number plus 5 equals 2 more than the number. Find it.
8. A rectangle's perimeter is 44 and length is 4 more than width. Solve with a system.

## Answers

1. `7 - 6x + 15 = 22 - 6x = 4x + 6` => `16 = 10x` => `x = 8/5`
2. `y = (3/2)x - 4`; slope 3/2, y-intercept -4
3. `m = 9/3 = 3`; `y = 3x - 5`
4. Perpendicular (slopes multiply to -1)
5. From the second, `x = y + 1`; `2y + 2 + 3y = 12` => `5y = 10` => `y = 2`, `x = 3`
6. `3x+1 = 10` => `x = 3`; or `3x+1 = -10` => `x = -11/3`
7. `3n + 5 = n + 2` => `2n = -3` => `n = -3/2`
8. `2(L + W) = 44` and `L = W + 4` => `W = 9`, `L = 13`
