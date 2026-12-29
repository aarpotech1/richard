# 17 — Linear Algebra

## Vectors and vector spaces

A **vector space** is a set closed under addition and scalar multiplication, satisfying
associativity, commutativity, distributivity, and having a zero vector and additive inverses.

- **Subspace:** contains 0, closed under addition and scalar multiplication.
- **Linear combination:** `c1 v1 + ... + ck vk`.
- **Span:** all linear combinations of a set of vectors.
- **Linear independence:** the only solution to `c1 v1 + ... + ck vk = 0` is all `c_i = 0`.
- **Basis:** an independent set that spans the space. The **dimension** is its size.
  The standard basis of R^n is `e1, ..., en`.
- **Coordinates:** express a vector as a combination of a basis by solving a system.

**Worked example:** are `<1, 2>` and `<3, 6>` independent? `<3,6> = 3<1,2>`, so dependent.
**Worked example:** write `<7, 10>` in the basis `<1, 2>`, `<2, 1>`:
`c1 + 2c2 = 7`, `2c1 + c2 = 10` => `c1 = 13/3`, `c2 = 4/3`.

## Matrices and linear transformations

- A matrix is a linear transformation: `T(x) = Ax`.
- **Column space**: span of the columns; dimension = **rank**.
  **Null space**: solutions of `Ax = 0`; dimension = **nullity**.
  **Rank-nullity theorem:** rank + nullity = number of columns (the domain dimension).
- **Row operations** (swap, scale, add multiple) preserve the solution set; use them to find
  echelon form, rank, determinant, and inverses. Row echelon form, reduced row echelon form.
- **Elementary matrices** represent row operations; the inverse `A^(-1)` can be found by
  row-reducing `[A | I]` to `[I | A^(-1)]`.
- **Linear systems `Ax = b`:** consistent iff b is in the column space.
  Unique solution when A is square and invertible. Otherwise zero or infinitely many.

**Worked example:** Solve the system with an augmented matrix, reducing to RREF.
`x + 2y = 5`, `3x + y = 10` => RREF gives `x = 3, y = 1`.

## Determinants and eigenvalues

- **Determinant** measures volume scaling; 0 means the transformation squashes space (not invertible).
  Compute by cofactor expansion or row reduction. `det(AB) = det A det B`;
  `det(A^T) = det A`; `det(A^(-1)) = 1/det A`.
- **Eigenvalues and eigenvectors:** `A v = λ v`. Solve `det(A - λI) = 0` for λ,
  then solve `(A - λI)v = 0` for v.
  **Worked example:** `A = [[2, 0],[1, 3]]`. `det(A - λI) = (2-λ)(3-λ) = 0` => λ = 2, 3.
  For λ = 2: `[[0,0],[1,1]]v = 0` => v = `<1, -1>`. For λ = 3: `<0, 1>`.
- **Diagonalization:** `A = P D P^(-1)` when A has a full set of eigenvectors; D holds the eigenvalues.
  This makes powers easy: `A^n = P D^n P^(-1)`.
- **Trace** = sum of eigenvalues = sum of diagonal entries.
- **Characteristic polynomial:** `det(A - λI)`.

## Inner products, orthogonality, projections

- **Dot product** defines length `|v| = sqrt(v·v)` and angle `cos θ = (u·v)/(|u||v|)`.
- **Orthogonal** means dot product 0. **Orthonormal** set: orthogonal unit vectors.
- **Gram-Schmidt process** turns a basis into an orthonormal one: subtract the projections
  onto the earlier vectors, then normalize.
- **Projection** of v onto u: `(v·u / u·u) u`.
- **QR decomposition:** A = QR with Q orthonormal, R upper triangular (via Gram-Schmidt).
- **Least squares:** best fit `x̂ = (A^T A)^(-1) A^T b` minimizes `|Ax - b|^2`.
  Used for regression lines and overdetermined systems.
- **Orthogonal diagonalization:** symmetric matrices can be diagonalized by an orthogonal
  matrix; eigenvalues are real, eigenvectors orthogonal.

**Worked example:** Project `<4, 3>` onto `<1, 2>`: `(4 + 6)/(1 + 4) * <1, 2> = 2<1, 2> = <2, 4>`.

## Practice

1. Are `<1, 0, 1>`, `<0, 1, 1>`, `<1, 1, 0>` independent?
2. Find the rank of `[[1, 2, 3],[4, 5, 6],[7, 8, 9]]`
3. Determinant of `[[3, 1],[2, 4]]`
4. Eigenvalues of `[[4, 1],[2, 3]]`
5. Solve `2x + y = 7`, `x - y = 2` using a matrix inverse
6. Project `<3, 4>` onto `<1, 0>` and onto `<1, 1>`
7. Is `[[1, 0],[0, 1]]` diagonalizable? Why?
8. Compute `(A^T A)` for `A = [[1, 1],[1, 2],[1, 3]]` (least squares setup)
9. Find the null space of `[[1, 2],[2, 4]]`
10. What is the rank-nullity relation for a 3x5 matrix?

## Answers

1. The determinant is 2 ≠ 0, so yes, independent
2. Rank 2 (row 3 = 2*row 2 - row 1)
3. `12 - 2 = 10`
4. `(4-λ)(3-λ) - 2 = λ^2 - 7λ + 10 = 0` => λ = 5, 2
5. det = -3; inverse `(-1/3)[[-1,-1],[-1,2]]`; x = 3, y = 1
6. Onto `<1,0>`: `<3, 0>`; onto `<1,1>`: `(7/2)<1,1>`
7. Yes, it is already diagonal, with both eigenvalues 1
8. `[[3, 6],[6, 14]]`
9. `x + 2y = 0` => span of `<2, -1>` (a line through the origin)
10. rank + nullity = 5 (number of columns)

## Linear algebra in practice

- **Data:** least squares regression, principal component analysis (eigenvectors of the
  covariance matrix), recommender systems (SVD).
- **Graphics:** rotation, scaling, and projection matrices; quaternions for 3D rotations.
- **Differential equations:** eigenvalues decide stability of systems.
- **SVD:** `A = U Σ V^T`; singular values are square roots of eigenvalues of `A^T A`;
  low-rank approximation powers image compression.
