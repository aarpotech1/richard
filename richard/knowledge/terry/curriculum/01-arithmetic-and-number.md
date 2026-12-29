# 01 — Arithmetic and Number

## Place value and the four operations

Every number is built from digits in places: ones, tens, hundreds, and so on, plus
places after the decimal point: tenths, hundredths.

- **Addition** combines quantities. Order does not matter: `a + b = b + a`.
- **Subtraction** finds the difference. Order matters: `5 - 3 ≠ 3 - 5`.
- **Multiplication** is repeated addition: `4 * 3 = 4 + 4 + 4 = 12`.
  Order and grouping do not matter: `a*b = b*a`, `(a*b)*c = a*(b*c)`.
- **Division** is the inverse of multiplication: `12 / 4 = 3` because `3 * 4 = 12`.
  Division by zero is undefined.

## Place-value example

`472.5` means `4*100 + 7*10 + 2*1 + 5*(1/10)` = 400 + 70 + 2 + 0.5 = 472.5.

## Order of operations (PEMDAS/BODMAS)

1. **P**arentheses (innermost first)
2. **E**xponents
3. **M**ultiplication and **D**ivision, left to right
4. **A**ddition and **S**ubtraction, left to right

**Worked example:** `2 + 3 * (4 + 2^2)`
= `2 + 3 * (4 + 4)` (exponent inside parentheses)
= `2 + 3 * 8` (parentheses)
= `2 + 24` (multiplication)
= `26` (addition)

**Common mistake:** `2 + 3 * 4` is `14`, not `20`. Multiplication before addition.

**Worked example:** `20 / 4 * 5` = `5 * 5` = `25`, not `20 / 20` = 1. Left to right.

## Signed numbers

- Adding a negative is subtracting: `7 + (-3) = 4`.
- Subtracting a negative is adding: `7 - (-3) = 10`.
- Multiplying or dividing two numbers of the **same** sign gives a positive:
  `(-4)*(-5) = 20`, `(-12)/(-3) = 4`.
- **Different** signs give a negative: `(-4)*5 = -20`, `(-12)/3 = -4`.
- Absolute value `|x|` is the distance from zero: `|-7| = 7`, `|7| = 7`.

**Worked example:** `-3 - 4*(2 - 5)^2`
= `-3 - 4*(-3)^2` = `-3 - 4*9` = `-3 - 36` = `-39`.

## Factors, multiples, primes

- A **factor** of n divides n evenly. The factors of 12 are 1, 2, 3, 4, 6, 12.
- A **multiple** of n is n times an integer: 12, 24, 36, ...
- A **prime** has exactly two positive divisors: 1 and itself. Primes: 2, 3, 5, 7, 11, 13, 17, 19, 23, ...
- 1 is not prime; 2 is the only even prime.
- The **prime factorization** of 60: `60 = 2*30 = 2*2*15 = 2*2*3*5 = 2^2 * 3 * 5`.
- **GCF** (greatest common factor) of 12 and 18: factors of 12 are 1,2,3,4,6,12; of 18 are 1,2,3,6,9,18; GCF = 6.
- **LCM** (least common multiple) of 4 and 6: multiples of 4 are 4,8,12...; of 6 are 6,12...; LCM = 12.
  Shortcut: `LCM = a*b / GCF` = `24/2 = 12`.
- **Divisibility tests:** by 2 (last digit even), by 3 (digit sum divisible by 3), by 5 (last digit 0 or 5),
  by 9 (digit sum divisible by 9), by 10 (last digit 0).

## Exponents and roots

- `a^n` means a multiplied by itself n times: `2^5 = 32`.
- Product rule: `a^m * a^n = a^(m+n)`
- Quotient rule: `a^m / a^n = a^(m-n)`
- Power of a power: `(a^m)^n = a^(m*n)`
- Power of a product: `(ab)^n = a^n b^n`
- Zero exponent: `a^0 = 1` for `a ≠ 0`
- Negative exponent: `a^(-n) = 1/a^n`, e.g. `2^(-3) = 1/8`
- Fractional exponent: `a^(1/n) = n-th root of a`, e.g. `8^(1/3) = 2`
- `sqrt(a)` and `-sqrt(a)` both square to a. `sqrt(2) ≈ 1.414`, `sqrt(3) ≈ 1.732`.

**Worked example:** `2^3 * 2^4 / 2^2 = 2^(3+4-2) = 2^5 = 32`.

**Worked example:** simplify `sqrt(50)`. `50 = 25*2`, so `sqrt(50) = sqrt(25)*sqrt(2) = 5*sqrt(2)`.

## Rounding and estimation

- Round `3.146` to two decimals: third decimal is 6 ≥ 5, so round up: `3.15`.
- Estimation: `19*21 ≈ 20*20 = 400`; the true value is 399.

## Practice

1. `6 + 2 * (5 - 3)^3`
2. `-8 - 2 * (-3)`
3. Prime factorization of 84
4. GCF and LCM of 15 and 25
5. Simplify `(3^4 * 3^2) / 3^3`
6. Simplify `sqrt(72)`
7. `(-2)^4` and `-2^4` (are they the same?)
8. Round 12.955 to two decimals
9. `1/2 * 8 / 4 + 1` (left to right!)

## Answers

1. `6 + 2*8 = 22`
2. `-8 + 6 = -2`
3. `2^2 * 3 * 7`
4. GCF 5, LCM 75
5. `3^3 = 27`
6. `6*sqrt(2)`
7. 16 and -16 — different, because `-2^4 = -(2^4)`
8. 12.96
9. `4/4 + 1 = 2`
