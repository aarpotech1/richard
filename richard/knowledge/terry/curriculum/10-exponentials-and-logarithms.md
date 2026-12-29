# 10 — Exponentials and Logarithms

## Exponent rules (review and extend)

`a^m a^n = a^(m+n)`, `a^m/a^n = a^(m-n)`, `(a^m)^n = a^(mn)`, `(ab)^n = a^n b^n`,
`a^0 = 1`, `a^(-n) = 1/a^n`, `a^(1/n) = nth root of a`.

**Rational exponents:** `a^(m/n) = (nth root of a)^m`.
`8^(2/3) = (cuberoot 8)^2 = 2^2 = 4`. `16^(3/4) = 8`.

## Exponential functions

`f(x) = a * b^x`, with `b > 0`, `b ≠ 1`.

- `b > 1`: **growth**; `0 < b < 1`: **decay**.
- `y = a` is the horizontal asymptote for the basic `b^x`.
- `f(x) = a*e^(kx)` where `e ≈ 2.71828`. k > 0 growth, k < 0 decay.
- **Doubling time** with growth rate r (continuous): `t = ln 2 / r`.
- **Half-life**: `t = ln 2 / |k|`.

**Worked example:** Bacteria triple every hour starting at 100.
`N(t) = 100 * 3^t`. After 4 hours: `100*81 = 8100`.
**Worked example (decay):** A car worth $20,000 loses 15% per year.
`V(t) = 20000*(0.85)^t`. After 3 years: `20000*0.614125 ≈ $12,282.50`.

## Logarithms

`log_b(x)` is the exponent to which b must be raised to get x. `log_b(x) = y <=> b^y = x`.

- Common log: `log x = log_10 x`. Natural log: `ln x = log_e x`.
- `log_b 1 = 0`, `log_b b = 1`, `log_b(b^x) = x`, `b^(log_b x) = x`.
- **Product rule:** `log(xy) = log x + log y`
- **Quotient rule:** `log(x/y) = log x - log y`
- **Power rule:** `log(x^n) = n log x`
- **Change of base:** `log_b x = ln x / ln b`
- The log of 0 or a negative is undefined in the reals; `log_b x` has domain x > 0.

**Worked example:** `log_2 32 = 5` because `2^5 = 32`.
**Worked example:** `log 30 = log 3 + log 10 = log 3 + 1 ≈ 1.477` (because 30 = 3*10).
**Worked example:** `ln(e^7) = 7`. `log_10(0.001) = -3`.
**Worked example (expand):** `log( x^3 / y ) = 3 log x - log y`.
**Worked example (condense):** `2 ln x + ln 5 = ln(x^2 * 5)`.

## Solving exponential equations

**Same base:** `2^(x+1) = 2^5` => `x = 4`.
`4^x = 8` => `(2^2)^x = 2^3` => `2x = 3` => `x = 3/2`.

**Different base:** take a log of both sides.
`3^x = 20` => `x ln 3 = ln 20` => `x = ln20/ln3 ≈ 2.727`.

**Worked example:** `5^(2x) = 50` => `2x = log 50 / log 5 ≈ 2.431` => `x ≈ 1.215`.

## Solving log equations

Take the exponent of both sides, then **check the domain**.

**Worked example:** `log_2(x) + log_2(x - 3) = 2`
Condense: `log_2(x(x-3)) = 2` => `x(x-3) = 4` => `x^2 - 3x - 4 = 0` => `(x-4)(x+1) = 0`.
x = 4 works. x = -1 makes `log_2(-1)` undefined. Only `x = 4`.

**Worked example:** `ln(3x - 2) = 2` => `3x - 2 = e^2` => `x = (e^2 + 2)/3 ≈ 3.13`.

## Applications

- **Compound interest:** `A = P(1 + r/n)^(nt)`; continuous `A = Pe^(rt)`.
- **Population growth:** `P(t) = P0 e^(kt)`. Solve for k from two data points.
- **Radioactive decay:** `A(t) = A0 * (1/2)^(t / half-life)`.
- **Exponential model fitting:** given two points, set up two equations and divide to solve.
- **Log scale:** pH = -log[H+]; Richter scale magnitude; decibels.

**Worked example:** $1000 at 6% compounded monthly for 5 years:
`1000*(1 + 0.06/12)^(60) = 1000*1.34885 ≈ $1348.85`.
Continuous: `1000*e^(0.3) ≈ $1349.86`.

**Worked example:** Find k if a population grows from 500 to 800 in 4 years.
`800 = 500 e^(4k)` => `1.6 = e^(4k)` => `4k = ln1.6` => `k = ln1.6/4 ≈ 0.1175`.

## Practice

1. Simplify `27^(2/3)`
2. Write as a single log: `3 log x - log y`
3. Evaluate `log_3(1/9)`
4. Solve `2^(3x) = 5` to two decimals
5. Solve `log(x) + log(x - 1) = 1` (base 10)
6. Solve `e^(2x) = 10`
7. Half-life of a substance is 12 years. How much of 50 g remains after 30 years?
8. Solve `4^(x+1) = 16`
9. $2000 invested at 5% compounded continuously; value after 10 years?
10. Solve `ln(x) - ln(3) = 1`

## Answers

1. `(cuberoot 27)^2 = 9`
2. `log(x^3 / y)`
3. `-2` (since `3^(-2) = 1/9`)
4. `3x ln2 = ln5` => `x = ln5/(3 ln2) ≈ 0.774`
5. `x(x-1) = 10` => `x^2 - x - 10 = 0` => `x = (1 ± sqrt(41))/2`; only the positive root `(1 + sqrt(41))/2 ≈ 3.70` works
6. `2x = ln10` => `x ≈ 1.151`
7. `50*(1/2)^(30/12) = 50*2^(-2.5) ≈ 8.84 g`
8. `4^(x+1) = 4^2` => `x = 1`
9. `2000 e^(0.5) ≈ $3297.44`
10. `ln(x/3) = 1` => `x = 3e ≈ 8.15`
