# 16 — Multivariable Calculus and Differential Equations

## Partial derivatives

For `f(x, y)`, the partial derivative `∂f/∂x` differentiates with respect to x holding y constant.

**Worked example:** `f(x, y) = x^2 y + 3y^3`.
`∂f/∂x = 2xy`, `∂f/∂y = x^2 + 9y^2`.

- **Higher partials:** `f_xy = ∂²f/∂x∂y` (usually equal to `f_yx` for smooth functions).
- **Gradient** `∇f = <f_x, f_y>` points in the direction of steepest increase.
- **Directional derivative** along unit vector u: `∇f · u`.
- **Tangent plane** at (a, b): `z = f(a,b) + f_x(a,b)(x-a) + f_y(a,b)(y-b)`.
- **Chain rule:** if `z = f(x,y)` with x, y functions of t, `dz/dt = f_x dx/dt + f_y dy/dt`.

**Worked example:** `f = x^2 + y^2` at (1, 2): `∇f = <2x, 2y> = <2, 4>`; steepest ascent direction.

## Optimization in several variables

1. Find critical points where `∇f = 0` (both partials zero).
2. **Second derivative test:** with `D = f_xx f_yy - f_xy^2`,
   D > 0 and f_xx > 0: local min; D > 0 and f_xx < 0: local max;
   D < 0: saddle point; D = 0: inconclusive.
3. **Lagrange multipliers** for constraints `g(x,y) = c`: solve `∇f = λ∇g` together with g = c.

**Worked example:** `f(x,y) = x^2 + y^2 - 4x`. Critical: `2x - 4 = 0, 2y = 0` => (2, 0).
`f_xx = 2, f_yy = 2, f_xy = 0`, D = 4 > 0, f_xx > 0 => local min, f(2,0) = -4.
**Worked example (Lagrange):** maximize `xy` subject to `x + y = 10`.
`y = λ`, `x = λ` => x = y = 5, max = 25.

## Multiple integrals

- **Double integral** over a rectangle: `∫∫ f(x,y) dA = ∫_a^b ∫_c^d f(x,y) dy dx`.
  Usually Fubini lets you swap the order.
- **Over a general region:** integrate one variable with variable limits.
  `∫_0^1 ∫_0^x x y dy dx = ∫_0^1 x(x^2/2) dx = 1/8`.
- **Polar coordinates:** `dA = r dr dθ`; `∫∫ f dA = ∫∫ f(r cosθ, r sinθ) r dr dθ`.
- **Applications:** area, volume under a surface, mass, center of mass, moments.
- **Triple integrals:** volume elements `dz dy dx` (Cartesian) or `r dz dr dθ` (cylindrical)
  or `ρ^2 sin φ dρ dφ dθ` (spherical).

**Worked example (volume):** volume under `z = 4 - x^2 - y^2` over the unit disk:
`∫_0^{2π} ∫_0^1 (4 - r^2) r dr dθ = 2π * (2 - 1/4) = 7π/2`.

## Vector calculus

- **Vector field** `F = <P, Q, R>`.
- **Line integral** along a curve C: `∫_C F · dr`. For a **conservative** field (a gradient
  field), the integral is path-independent and equals the potential difference.
- **Green's theorem:** `∮_C (P dx + Q dy) = ∫∫_D (∂Q/∂x - ∂P/∂y) dA`.
- **Curl** `∇ × F` measures rotation; **divergence** `∇ · F` measures source/sink strength.
  A field is conservative iff curl = 0 (on a simply connected region).
- **Stokes' theorem:** `∮_C F · dr = ∫∫_S (∇ × F) · n dS`.
- **Divergence theorem (Gauss):** `∮∮_S F · n dS = ∫∫∫_V (∇ · F) dV`.

**Worked example:** For `F = <P, Q> = <-y, x>`, curl = `∂Q/∂x - ∂P/∂y = 1 + 1 = 2`.
Circulation around the unit circle = `2 * area = 2π`.

## Differential equations

- **Order** = highest derivative present. **Linear** if y and its derivatives appear only to
  the first power, multiplied by functions of x.
- **Separable** (see file 15). **Exact** equations solve when `M_y = N_x`.
- **Linear first-order:** `y' + P(x)y = Q(x)`; multiplying factor `μ = e^(∫P dx)`;
  solution `y = (1/μ)(∫ μ Q dx + C)`.
  **Worked example:** `y' + 2y = 4`. μ = `e^(2x)`. `(e^(2x)y)' = 4e^(2x)` => `e^(2x)y = 2e^(2x) + C`
  => `y = 2 + C e^(-2x)`.
- **Homogeneous second-order:** `ay'' + by' + cy = 0`; roots of `ar^2 + br + c = 0`.
  - Distinct real roots r1, r2: `y = C1 e^(r1 x) + C2 e^(r2 x)`
  - Repeated root r: `y = (C1 + C2 x) e^(rx)`
  - Complex roots α ± βi: `y = e^(αx)(C1 cos βx + C2 sin βx)`
- **Non-homogeneous:** general solution = complementary + particular.
  Undetermined coefficients for polynomials, exponentials, sines and cosines.
- **Systems and phase portraits:** write higher-order equations as first-order systems `X' = AX`;
  eigenvalues of A give the behavior (stable node, spiral, saddle).
- **Numerical methods:** Euler's method `y_{n+1} = y_n + h f(t_n, y_n)`;
  improved Euler and Runge-Kutta (RK4).

**Worked example (harmonic oscillator):** `y'' + 4y = 0`. Characteristic `r^2 + 4 = 0` =>
`r = ±2i`, so `y = C1 cos 2x + C2 sin 2x` — oscillation with frequency 2.

## Practice

1. `∂f/∂x` and `∂f/∂y` for `f = sin(xy)`
2. Gradient of `f = 3x^2 y - y^3` at (1, 1)
3. Find critical points and classify `f(x,y) = x^2 + y^2 - 2x - 4y`
4. Maximize `x + 2y` subject to `x^2 + y^2 = 5` (Lagrange)
5. `∫_0^1 ∫_0^1 x y dx dy`
6. Volume under `z = x + y` over `[0,1] x [0,1]`
7. Solve `y' = 3y` with y(0) = 5
8. Solve `y'' - y = 0`
9. Solve `y'' + 2y' + y = 0`
10. Solve the first-order linear `y' + y = e^x`

## Answers

1. `f_x = y cos(xy)`, `f_y = x cos(xy)`
2. `∇f = <6xy, 3x^2 - 3y^2>` = `<6, 0>`
3. `2x - 2 = 0`, `2y - 4 = 0` => (1, 2); D = 4 > 0, f_xx = 2 > 0 => local min
4. `1 = 2λx`, `2 = 2λy` => `y = 2x`; `x^2 + 4x^2 = 5` => `x = ±1`; max at (1, 2) = 5
5. 1/4
6. `∫_0^1 ∫_0^1 (x+y) dy dx = 1`
7. `y = 5e^(3x)`
8. `r^2 - 1 = 0`, r = ±1 => `y = C1 e^x + C2 e^(-x)`
9. `r^2 + 2r + 1 = 0`, r = -1 double => `y = (C1 + C2 x)e^(-x)`
10. μ = `e^x`; `(e^x y)' = e^(2x)` => `e^x y = (1/2)e^(2x) + C` => `y = (1/2)e^x + C e^(-x)`
