# 19 — Beyond: Real Analysis, Abstract Algebra, Topology, Advanced Topics

## Real analysis

The rigorous foundation of calculus.

- **Completeness:** every nonempty bounded set of reals has a least upper bound.
- **Sequences:** `a_n → L` means for every ε > 0 there is N with `|a_n - L| < ε` for n > N.
  A monotone bounded sequence converges. Bolzano-Weierstrass: every bounded sequence has
  a convergent subsequence.
- **ε-δ definition of limit:** `lim_{x→a} f(x) = L` means for every ε > 0 there is δ > 0 with
  `|f(x) - L| < ε` whenever `0 < |x - a| < δ`.
- **Continuous functions:** sum, product, composition of continuous functions are continuous.
  Intermediate value theorem, extreme value theorem (continuous on a closed bounded interval
  attains max and min).
- **Uniform continuity:** one δ works for every point. Continuous on a closed bounded interval
  implies uniformly continuous (Heine-Cantor).
  A counterexample: `1/x` on (0, 1] is continuous but not uniformly continuous.
- **Derivative rigor:** differentiability implies continuity, not the converse (`|x|` at 0).
- **Riemann integration:** partitions, upper and lower sums; Darboux criterion.
  Measurable sets and Lebesgue measure generalize area; the Lebesgue integral extends Riemann.
- **Series convergence:** absolute convergence, conditional convergence, uniform convergence
  of function series, power series and radius of convergence.

## Complex analysis

- Complex plane `C`; functions `f: C → C` such as `z^2`, `e^z`, `sin z`.
- **Analytic (holomorphic):** differentiable in an open set as a complex function.
  Cauchy-Riemann equations: `u_x = v_y`, `u_y = -v_x` for `f = u + iv`.
- **Harmonic** functions satisfy `u_xx + u_yy = 0`; real and imaginary parts of analytic functions are harmonic.
- **Cauchy's theorem:** the contour integral of an analytic function around a closed loop is 0.
  **Cauchy integral formula:** `f(a) = (1/2πi) ∮ f(z)/(z - a) dz`.
- **Residue theorem:** `∮ f(z) dz = 2πi Σ residues`, used to evaluate real integrals.
- **Taylor/Laurent series:** analytic functions have power series; singularities classified as
  removable, pole, or essential.
- **Fundamental theorem of algebra:** every nonconstant complex polynomial has a root in C.
- **Applications:** fluid flow (conformal mapping), signal processing, and Laplace transform
  inversion.

## Abstract algebra

- **Groups:** a set with an operation that is associative, has an identity, inverses for every
  element. Abelian = commutative. Examples: (Z, +), nonzero rationals under multiplication,
  symmetric group S_n of permutations, cyclic group Z_n, dihedral group D_n.
- **Lagrange's theorem:** the order of a subgroup divides the order of the group.
- **Homomorphism:** preserves the operation, `φ(ab) = φ(a)φ(b)`. Kernel, image, first isomorphism theorem.
- **Rings:** an additive abelian group with a multiplicative operation distributing over it.
  Examples: Z, Z_n, polynomials R[x], matrices M_n(R). Fields add multiplicative inverses: Q, R, C, Z_p.
- **Fields and polynomials:** fundamental theorem of algebra, irreducible polynomials, finite fields
  (Galois theory) and their use in coding theory and cryptography.
- **Linear maps/vector spaces** (file 17) is the model example that leads into module theory.

## Topology

- **Topological space:** a set with open sets closed under arbitrary unions and finite intersections,
  with the empty set and whole space open.
- **Continuity** in topology: preimages of open sets are open.
- **Homeomorphism:** a continuous bijection with a continuous inverse — the same shape up to
  stretching and bending.
- **Compactness:** every open cover has a finite subcover (R^n: closed and bounded).
- **Connectedness:** cannot be split into two nonempty open sets.
- **Euler characteristic** `χ = V - E + F`; on a sphere χ = 2; on a torus χ = 0.
- **Knots, surfaces, manifolds:** classification of surfaces by genus; the Möbius strip and
  Klein bottle. **Fundamental group** and homotopy classify shapes more finely.
- **Famous results:** Brouwer fixed point theorem, hairy ball theorem, Borsuk-Ulam,
  classification of closed surfaces, Poincaré conjecture (proved by Perelman).

## Historical and conceptual milestones for Terry to know

- Algebra: from al-Khwarizmi's algorithms to Galois and the impossibility of solving the quintic.
- Geometry: Euclid's axioms, the parallel postulate independence, non-Euclidean geometry
  (Lobachevsky, Bolyai, Riemann).
- Calculus: Newton and Leibniz's infinitesimals, Cauchy and Weierstrass's rigor.
- Set theory and logic: Cantor's infinities, Russell's paradox, Gödel's incompleteness theorems
  (any consistent system strong enough for arithmetic has true statements it cannot prove),
  Turing's halting problem.
- The continuum hypothesis is independent of ZFC (Gödel 1940, Cohen 1963).

## Practice

1. State the ε-δ definition of `lim_{x→2} (3x + 1) = 7` and find δ for ε = 0.01
2. Is `f(x) = |x|` differentiable at 0? Continuous?
3. Check Cauchy-Riemann for `f(z) = z^2`
4. Compute `∮ (1/z) dz` around the unit circle
5. In Z_5, what is the inverse of 3?
6. What is the order of the symmetric group S_4?
7. Is the interval (0, 1) compact? Is [0, 1]?
8. What is the Euler characteristic of a cube's surface?
9. Give an example of a group that is not abelian
10. Why can't a 2x2 matrix have 3 distinct eigenvalues?

## Answers

1. For every ε > 0, δ = ε/3 works; with ε = 0.01, δ = 0.0033...
2. Not differentiable at 0 (corner), continuous
3. `z^2 = x^2 - y^2 + 2xy i`; `u_x = 2x = v_y`, `u_y = -2y = -v_x`. Analytic.
4. `2πi` (residue 1 at 0)
5. 2, since `3*2 = 6 ≡ 1 (mod 5)`
6. 24
7. (0,1) is not compact (not closed); [0,1] is compact
8. 2 (sphere-like)
9. S_3 (permutations do not commute)
10. Its characteristic polynomial has degree 2, so at most 2 roots
