# 11 — Sequences, Series, Binomial Theorem, Induction

## Sequences

A sequence is an ordered list `a1, a2, a3, ...`. A **recursive** definition gives the
next term from the previous ones; an **explicit** formula gives the nth term directly.

**Arithmetic sequence:** constant difference d. `a_n = a_1 + (n - 1)d`.
**Geometric sequence:** constant ratio r. `a_n = a_1 * r^(n-1)`.

**Worked example:** 5, 9, 13, 17, ... is arithmetic, d = 4. `a_n = 5 + 4(n-1) = 4n + 1`.
The 20th term is `4(20) + 1 = 81`.

**Worked example:** 3, 6, 12, 24, ... is geometric, r = 2. `a_n = 3*2^(n-1)`.
The 8th term: `3*128 = 384`.

**Worked example (recursive):** `a1 = 2`, `a_n = 3a_(n-1) - 1`. Then `a2 = 5`, `a3 = 14`, `a4 = 41`.

## Series: summing terms

**Arithmetic series:** `S_n = n/2 * (a1 + a_n)` = `n/2 * (2a1 + (n-1)d)`.
**Geometric series (finite):** `S_n = a1 (1 - r^n)/(1 - r)`, `r ≠ 1`.
**Infinite geometric series:** `S = a1/(1 - r)` when `|r| < 1`; otherwise diverges.

**Worked example:** Sum of 1 + 2 + ... + 100 = `100/2 * (1 + 100) = 5050`.
**Worked example:** Sum of first 15 terms of 4, 7, 10, ... (d = 3, a1 = 4):
`S = 15/2 * (8 + 14*3) = 7.5 * 50 = 375`.
**Worked example:** `1/2 + 1/4 + 1/8 + ...` = `(1/2)/(1 - 1/2) = 1`.
**Worked example:** A bouncing ball: drops 10 m, rebounds 60% each time.
Total distance = `10 + 2*(6 + 3.6 + ...) = 10 + 2*(6/(1-0.6)) = 10 + 30 = 40 m`.

## Summation notation and formulas

- `Σ_{k=1}^{n} k = n(n+1)/2`
- `Σ_{k=1}^{n} k^2 = n(n+1)(2n+1)/6`
- `Σ_{k=1}^{n} k^3 = [n(n+1)/2]^2`
- `Σ c = cn`; `Σ (a_k + b_k) = Σ a_k + Σ b_k`

**Worked example:** `Σ_{k=1}^{10} k^2 = 10*11*21/6 = 385`.

## Binomial theorem

`(a + b)^n = Σ_{k=0}^{n} C(n,k) a^(n-k) b^k`, where `C(n,k) = n! / (k!(n-k)!)`

- **Pascal's triangle** gives the coefficients: row n has `C(n, k)`.
- **Worked example:** `(x + 2)^4 = x^4 + 4x^3*2 + 6x^2*4 + 4x*8 + 16`
  = `x^4 + 8x^3 + 24x^2 + 32x + 16`.
- **Worked example (specific term):** the x^5 term of `(2x - 3)^8`:
  `C(8,5) (2x)^5 (-3)^3 = 56 * 32 x^5 * (-27) = -48,384 x^5`.
- `C(10, 3) = 120`.

## Mathematical induction

To prove a statement P(n) for all n ≥ 1:
1. **Base case:** show P(1) is true.
2. **Inductive step:** assume P(k) is true, prove P(k+1) is true.

**Worked example:** Prove `1 + 2 + ... + n = n(n+1)/2`.
Base: n = 1, left = 1, right = 1*2/2 = 1. True.
Step: assume `1+...+k = k(k+1)/2`. Then
`1+...+k+(k+1) = k(k+1)/2 + (k+1) = (k+1)(k/2 + 1) = (k+1)(k+2)/2`, which is the formula for k+1.

**Worked example:** Prove `3^n - 1` is divisible by 2.
Base n = 1: `3-1 = 2`. Step: `3^(k+1) - 1 = 3*3^k - 1 = 3(3^k - 1) + 2`, both terms even.

## Practice

1. Find the 12th term of 7, 11, 15, ...
2. Sum of the first 20 terms of 3, 7, 11, ...
3. Geometric: a1 = 2, r = 3. Find a5 and S5
4. Infinite geometric: a1 = 8, r = -1/2. Find the sum
5. `Σ_{k=1}^{8} k^2`
6. Expand `(3x - 1)^3`
7. The x^3 term of `(x + 4)^6`
8. C(9, 4)
9. Prove by induction that `1 + 3 + 5 + ... + (2n-1) = n^2`
10. Is the sequence `n^2/(n+1)` convergent? What is its limit?

## Answers

1. `7 + 11*4 = 51`
2. `S = 20/2*(6 + 19*4) = 10*82 = 820`
3. `a5 = 2*81 = 162`; `S5 = 2(1 - 243)/(1 - 3) = 2(-242)/(-2) = 242`
4. `8/(1 + 1/2) = 16/3`
5. `8*9*17/6 = 204`
6. `27x^3 - 27x^2 + 9x - 1`
7. `C(6,3) x^3 4^3 = 20*64 x^3 = 1280x^3`
8. 126
9. Base n=1: 1 = 1. Step: sum to k+1 is `k^2 + (2k+1) = (k+1)^2`. True.
10. Converges to 1 (divide top and bottom by n^2)
