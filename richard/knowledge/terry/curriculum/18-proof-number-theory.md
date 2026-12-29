# 18 — Proof, Logic, and Number Theory

## Logic and sets

- **Statement** is true or false. **Negation** `¬P`. **And** `P ∧ Q`; **or** `P ∨ Q`;
  **implication** `P → Q`; **biconditional** `P ↔ Q`.
- Truth tables test validity. `P → Q` is false only when P is true and Q is false.
- **Contrapositive** of `P → Q` is `¬Q → ¬P` (equivalent). The **converse** `Q → P` is not equivalent.
- **Quantifiers:** `∀` for all, `∃` exists. Negating flips them: `¬(∀x P(x)) = ∃x ¬P(x)`.
- **Set operations:** union, intersection, complement, difference, Cartesian product.
  `|A ∪ B| = |A| + |B| - |A ∩ B|` (inclusion-exclusion). Power set has `2^n` subsets.
- **De Morgan's laws:** `¬(P ∧ Q) = ¬P ∨ ¬Q`, and vice versa.

## Methods of proof

1. **Direct proof:** assume the hypotheses, derive the conclusion.
2. **Contradiction:** assume the negation and derive an impossibility (`sqrt(2)` irrational).
3. **Contrapositive:** prove `¬Q → ¬P`.
4. **Induction:** base case + inductive step.
5. **Strong induction:** assume all cases below k.
6. **Counterexample:** disproves a universal claim.
7. **Pigeonhole principle:** if n items go into m boxes and n > m, some box gets ≥ 2 items.

**Worked example (direct):** if n is odd, `n^2` is odd. `n = 2k+1`, `n^2 = 4k^2 + 4k + 1`
= `2(2k^2 + 2k) + 1`, odd.
**Worked example (contradiction):** `sqrt(2) = p/q` in lowest terms => `p^2 = 2q^2` => p even =>
`p = 2r` => `4r^2 = 2q^2` => `q^2 = 2r^2` => q even. Both even contradicts lowest terms.
**Worked example (pigeonhole):** in any 13 people, at least two share a birth month
(12 months, 13 people).

## Number theory

- **Division algorithm:** `a = qb + r`, `0 ≤ r < b`. **Euclidean algorithm** finds the GCD:
  gcd(48, 18): 48 = 2*18 + 12; 18 = 1*12 + 6; 12 = 2*6 + 0 => gcd = 6.
- **Bezout's identity:** `ax + by = gcd(a,b)` for some integers x, y.
  Used to solve linear Diophantine equations and find modular inverses.
- **Primes:** infinitely many (Euclid's proof). Fundamental theorem of arithmetic: every
  n > 1 has a unique prime factorization.
- **Modular arithmetic:** `a ≡ b (mod n)` when n divides `a - b`.
  Add, subtract, multiply freely; divide only by invertible residues.
  **Fermat's little theorem:** for prime p and `p ∤ a`, `a^(p-1) ≡ 1 (mod p)`.
  **Euler's theorem:** `a^φ(n) ≡ 1 (mod n)` when gcd(a, n) = 1, where φ is Euler's totient.
  **Chinese remainder theorem** combines congruences with coprime moduli.
- **Cryptography:** RSA picks primes p, q, `n = pq`, `φ(n) = (p-1)(q-1)`; public key (e, n)
  with `ed ≡ 1 (mod φ(n))`; encryption `c = m^e mod n`, decryption `m = c^d mod n`.
- **Diophantine equations:** integer solutions only, e.g. `3x + 5y = 1` has solutions
  `x = 2 + 5t`, `y = -1 - 3t`.
- **Famous theorems:** Fermat's Last Theorem (`x^n + y^n = z^n` has no positive integer solutions
  for n > 2), Goldbach's conjecture (open), prime number theorem (primes up to x ~ x/ln x).

**Worked example (mod arithmetic):** `7^100 mod 5`. `7 ≡ 2 (mod 5)`, cycle of powers of 2 is
2, 4, 3, 1 (period 4). 100 divisible by 4 => `7^100 ≡ 1 (mod 5)`.

## Graph theory and combinatorics (discrete math)

- A **graph** is vertices plus edges. Degree sum = 2 × number of edges.
- **Euler path** exists iff exactly 0 or 2 vertices have odd degree; **Euler circuit** iff all even.
- **Tree:** connected acyclic graph; n vertices have n - 1 edges.
- **Planar graphs:** `V - E + F = 2` (Euler's formula).
- **Coloring:** the four-color theorem; chromatic number.
- **Recurrences:** solve by iteration, characteristic equations (like linear recurrences),
  or generating functions.
- **Asymptotics:** Big-O, Big-Theta, Big-Omega describe growth rates for algorithms.

## Practice

1. Write the contrapositive of "if x is even then x^2 is even"
2. Prove by contradiction that there are infinitely many primes
3. gcd(84, 36) by the Euclidean algorithm
4. Compute `3^50 mod 7`
5. Find x, y with `12x + 20y = 4`
6. Solve `x ≡ 2 (mod 3)` and `x ≡ 3 (mod 5)` (Chinese remainder theorem)
7. Prove by induction `2^n > n` for n ≥ 1
8. In a class of 30, at least how many must share a birth month? Why?
9. How many subsets does a 5-element set have?
10. Is "if it rains, the ground is wet" logically equivalent to "if the ground is not wet, it did not rain"?

## Answers

1. "If x^2 is odd then x is odd"
2. Suppose finitely many primes; multiply them and add 1 — the result is divisible by no prime
3. 84 = 2*36 + 12; 36 = 3*12 + 0 => gcd 12
4. `3^6 ≡ 1 (mod 7)`, 50 = 6*8 + 2 => `3^2 = 9 ≡ 2 (mod 7)`
5. `3x + 5y = 1` after dividing by 4; `x = 2, y = -1` => `12(2) + 20(-1) = 4`
6. `x = 8` (mod 15)
7. Base: 2 > 1. Step: `2^(k+1) = 2*2^k > 2k ≥ k+1` for k ≥ 1
8. 3 by the pigeonhole principle: 30 > 2*12
9. 32
10. Yes — they are contrapositives of each other
