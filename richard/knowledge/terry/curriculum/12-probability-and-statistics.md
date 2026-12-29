# 12 — Probability and Statistics

## Counting

- **Fundamental counting principle:** if one choice has m options and another has n, together `m*n`.
- **Permutations** (order matters): `P(n, r) = n! / (n - r)!`.
  `P(5, 2) = 5*4 = 20`.
- **Combinations** (order does not matter): `C(n, r) = n! / (r!(n-r)!)`.
  `C(5, 2) = 10`.
- `0! = 1`. Permutations with repeated items: `n! / (r1! r2! ...)`.
- Circular seating of n distinct: `(n-1)!`.

**Worked example:** How many 4-letter passwords from 26 letters with no repeats?
`P(26,4) = 26*25*24*23 = 358,800`.
**Worked example:** Choose 3 of 10 people for a committee: `C(10,3) = 120`.

## Probability basics

- `P(A) = (number of favorable outcomes) / (total outcomes)` when equally likely.
- `0 ≤ P(A) ≤ 1`; `P(not A) = 1 - P(A)`.
- **Addition rule:** `P(A or B) = P(A) + P(B) - P(A and B)`.
  Mutually exclusive: `P(A or B) = P(A) + P(B)`.
- **Multiplication rule:** `P(A and B) = P(A) * P(B|A)`.
  Independent events: `P(A and B) = P(A)*P(B)`.
- **Conditional:** `P(A|B) = P(A and B)/P(B)`.
- **Bayes':** `P(A|B) = P(B|A)P(A)/P(B)`.

**Worked example:** Roll two dice. P(sum 7) = 6/36 = 1/6. P(both even) = (3/6)(3/6) = 1/4.
**Worked example:** One card from a deck: P(heart or king) = 13/52 + 4/52 - 1/52 = 16/52 = 4/13.
**Worked example:** 2 red and 3 blue marbles; draw two without replacement.
P(both red) = (2/5)(1/4) = 1/10.
**Worked example (Bayes):** A disease affects 1% of people. A test is 95% sensitive and 90%
specific. P(disease | positive) = `(0.95*0.01)/(0.95*0.01 + 0.10*0.99) = 0.0095/0.1085 ≈ 8.8%`.

## Random variables and distributions

- **Discrete random variable:** `E(X) = Σ x P(x)`. `Var(X) = Σ (x - μ)^2 P(x)` = `E(X^2) - μ^2`.
- **Binomial distribution** `X ~ B(n, p)`: `P(X = k) = C(n,k) p^k (1-p)^(n-k)`,
  mean `np`, variance `np(1-p)`.
  **Worked example:** 10 coins, P(exactly 6 heads) = `C(10,6)(0.5)^10 = 210/1024 ≈ 0.205`.
- **Geometric distribution:** `P(first success on trial k) = (1-p)^(k-1) p`.
- **Poisson:** `P(X = k) = λ^k e^(-λ)/k!`.
- **Normal distribution:** `N(μ, σ^2)`; 68-95-99.7 rule: 68% within 1σ, 95% within 2σ, 99.7% within 3σ.
  **z-score** = `(x - μ)/σ`. A z-score of 1.5 means 1.5 standard deviations above the mean.
- **Continuous:** probability is area under the density curve; `P(a ≤ X ≤ b) = ∫_a^b f(x) dx`.

## Descriptive statistics

- **Mean** = sum/n. **Median** = middle value when sorted. **Mode** = most frequent value.
- **Mean is sensitive to outliers; median is not.**
- **Range** = max - min. **IQR = Q3 - Q1**; outliers are beyond `Q1 - 1.5 IQR` or `Q3 + 1.5 IQR`.
- **Sample variance** `s^2 = Σ(x_i - x̄)^2/(n-1)`. **Standard deviation** `s = sqrt(s^2)`.
  (Use n-1 for samples to correct bias; n for populations.)
- **Quartiles:** Q1, Q2 (median), Q3 split the data into quarters.
- **Skewness:** mean > median means right-skewed.
- **Experiment types:** sample survey, experiment, observational study, simulation.
  **Correlation does not imply causation.**

**Worked example:** Data 4, 7, 7, 9, 13.
Mean = 40/5 = 8. Median = 7. Mode = 7.
Deviations squared: 16, 1, 1, 1, 25, sum 44. Sample variance = 44/4 = 11, s ≈ 3.32.

## Relationships between two variables

- **Scatter plot** shows the relationship.
- **Correlation coefficient r** between -1 and 1 measures how close to a line the points fall.
- **Regression line** `ŷ = a + bx`, with `b = r*(s_y/s_x)`, `a = ȳ - b x̄`.
- **Least squares** minimizes the sum of squared residuals.

## Practice

1. In how many ways can 8 runners finish 1st, 2nd, 3rd?
2. `C(8, 5)`
3. P(rolling a sum of 9 with two dice)
4. 5 cards drawn from a standard deck. P(all hearts)?
5. A fair coin flipped 5 times. P(at least one head)?
6. Binomial: n = 6, p = 0.3. P(X = 2)
7. Mean, median, standard deviation of 2, 5, 8, 11, 14
8. Score 84, mean 70, SD 7. z-score?
9. Two independent events P(A) = 0.4, P(B) = 0.5. P(A and B), P(A or B)?
10. A quiz has 4 answers per question; guessing, P(correct on exactly 3 of 5 questions)

## Answers

1. `P(8,3) = 336`
2. 56
3. 4/36 = 1/9
4. `C(13,5)/C(52,5) = 1287/2598960 ≈ 0.000495`
5. `1 - (1/2)^5 = 31/32`
6. `C(6,2)(0.3)^2(0.7)^4 = 15*0.09*0.2401 ≈ 0.324`
7. Mean 8, median 8, deviations squared 36+9+0+9+36 = 90, sample variance 22.5, s ≈ 4.74
8. `z = (84-70)/7 = 2`
9. 0.20 and `0.4+0.5-0.2 = 0.7`
10. `C(5,3)(0.25)^3(0.75)^2 = 10*0.015625*0.5625 ≈ 0.0879`
