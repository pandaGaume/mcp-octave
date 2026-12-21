# Dense linear algebra

[Index](README.md) · [Français](../fr/dense-linear-algebra.md)

[`balance`](#octavebalance) · [`bandwidth`](#octavebandwidth) · [`cond`](#octavecond) · [`condeig`](#octavecondeig) · [`eig`](#octaveeig) · [`givens`](#octavegivens) · [`gsvd`](#octavegsvd) · [`planerot`](#octaveplanerot) · [`inv`](#octaveinv) · [`inverse`](#octaveinverse) · [`linsolve`](#octavelinsolve) · [`matrix_type`](#octavematrix_type) · [`norm`](#octavenorm) · [`null`](#octavenull) · [`orth`](#octaveorth) · [`mgorth`](#octavemgorth) · [`pinv`](#octavepinv) · [`rank`](#octaverank) · [`rcond`](#octavercond) · [`trace`](#octavetrace) · [`rref`](#octaverref) · [`vecnorm`](#octavevecnorm)

## octave.balance

**Balance eigenvalue scales**

Permute and scale a square matrix to reduce discrepancies between row and column norms.

GNU Octave 11.3.0 · [balance](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-balance) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/balance.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.balance","arguments":{"A":[[1,2],[3,4]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,2],[3,4]]}
```

## octave.bandwidth

**Matrix bandwidths**

Count the occupied subdiagonal and superdiagonal ranges.

GNU Octave 11.3.0 · [bandwidth](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-bandwidth) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/bandwidth.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `lower number`, `upper number`

**Example** · `tools/call`

```json
{"name":"octave.bandwidth","arguments":{"A":[[2,1],[1,2]]}}
```

**Result** · `structuredContent`

```json
{"lower":1,"upper":1}
```

## octave.cond

**Condition number**

Return the 2-norm condition number. The result must be finite.

GNU Octave 11.3.0 · [cond](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-cond) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/cond.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.cond","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":1.4999999999999996}
```

## octave.condeig

**Eigenvalue condition numbers**

Estimate each eigenvalue’s sensitivity using left and right eigenvectors of a square matrix.

GNU Octave 11.3.0 · [condeig](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-condeig) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/condeig.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.condeig","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":[1,1]}
```

## octave.eig

**Eigenvalues**

Return real and imaginary parts of the eigenvalues of a square matrix. Ordering is implementation dependent.

GNU Octave 11.3.0 · [eig](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-eig) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/eig.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value { real number [1..∞], imag number [1..∞] }`

**Example** · `tools/call`

```json
{"name":"octave.eig","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":{"real":[2,3],"imag":[0,0]}}
```

## octave.givens

**Givens rotation**

Return the rotation eliminating the second component of [x,y].

GNU Octave 11.3.0 · [givens](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-givens) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/givens.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | First scalar component. |
| `y` | `number` | Yes | Second scalar component. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.givens","arguments":{"x":3,"y":4}}
```

**Result** · `structuredContent`

```json
{"value":[[0.6,0.8],[-0.8,0.6]]}
```

## octave.gsvd

**Generalized singular values**

Return finite generalized singular values for matrices sharing a column count. Use a full column rank stacked pair.

GNU Octave 11.3.0 · [gsvd](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-gsvd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/gsvd.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `B` | `number [1..64] [1..64]` | Yes | Second real matrix. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.gsvd","arguments":{"A":[[2,0],[0,3]],"B":[[1,0],[0,1]]}}
```

**Result** · `structuredContent`

```json
{"value":[2,3.0000000000000004]}
```

## octave.planerot

**Plane rotation**

Return an orthogonal matrix G and the rotated vector y = G x with second component zero.

GNU Octave 11.3.0 · [planerot](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-planerot) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/planerot.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [2..2]` | Yes | Input vector. |

**Output** · `G number [1..∞] [1..∞]`, `y number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.planerot","arguments":{"x":[3,4]}}
```

**Result** · `structuredContent`

```json
{"G":[[0.6,0.8],[-0.8,0.6]],"y":[5,-4.440892098500626e-16]}
```

## octave.inv

**Matrix inverse**

Invert a nonsingular square matrix. For solving systems directly use linsolve.

GNU Octave 11.3.0 · [inv](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-inv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/inv.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.inv","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":[[0.5,0],[0,0.3333333333333333]]}
```

## octave.inverse

**Matrix inverse alias**

Invert a nonsingular square matrix using Octave’s inverse alias for inv.

GNU Octave 11.3.0 · [inverse](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-inverse) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/inv.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.inverse","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":[[0.5,0],[0,0.3333333333333333]]}
```

## octave.linsolve

**Linear systems**

Solve A X = B for a matrix of right-hand sides. Rectangular A permits least-squares solutions.

GNU Octave 11.3.0 · [linsolve](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-linsolve) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/linsolve.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `B` | `number [1..64] [1..64]` | Yes | Right-hand sides with as many rows as A. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.linsolve","arguments":{"A":[[2,0],[0,3]],"B":[[1,2],[3,4]]}}
```

**Result** · `structuredContent`

```json
{"value":[[0.5,1],[1,1.3333333333333333]]}
```

## octave.matrix_type

**Matrix classification**

Return Octave’s structural type for the supplied dense matrix.

GNU Octave 11.3.0 · [matrix_type](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-matrix_005ftype) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/matrix_type.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value string`

**Example** · `tools/call`

```json
{"name":"octave.matrix_type","arguments":{"A":[[1,2],[3,4]]}}
```

**Result** · `structuredContent`

```json
{"value":"Full"}
```

## octave.norm

**Euclidean or spectral norm**

Compute the Euclidean norm of a vector or the largest singular value of a matrix.

GNU Octave 11.3.0 · [norm](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-norm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.norm","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":2.9999999999999996}
```

## octave.null

**Null space**

Return orthonormal basis columns for the null space. A full column rank input has no basis columns.

GNU Octave 11.3.0 · [null](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-null) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/null.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number[][]`

**Example** · `tools/call`

```json
{"name":"octave.null","arguments":{"A":[[1,0]]}}
```

**Result** · `structuredContent`

```json
{"value":[[0],[1]]}
```

## octave.orth

**Column space**

Return orthonormal basis columns for the range of A at Octave’s default tolerance.

GNU Octave 11.3.0 · [orth](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-orth) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/orth.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number[][]`

**Example** · `tools/call`

```json
{"name":"octave.orth","arguments":{"A":[[1],[0]]}}
```

**Result** · `structuredContent`

```json
{"value":[[-1],[0]]}
```

## octave.mgorth

**Modified Gram-Schmidt**

Orthogonalize x against the orthonormal columns of V and return direction y and coefficients h.

GNU Octave 11.3.0 · [mgorth](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-mgorth) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mgorth.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Yes | Input vector. |
| `V` | `number [1..64] [1..64]` | Yes | Orthonormal columns with one row per element of x. |

**Output** · `y number [1..∞]`, `h number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.mgorth","arguments":{"x":[3,4],"V":[[1],[0]]}}
```

**Result** · `structuredContent`

```json
{"y":[0,1],"h":[3,4]}
```

## octave.pinv

**Moore-Penrose pseudoinverse**

Compute a pseudoinverse including for rectangular or rank-deficient matrices.

GNU Octave 11.3.0 · [pinv](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-pinv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/pinv.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.pinv","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":[[0.5,0],[0,0.3333333333333333]]}
```

## octave.rank

**Numerical rank**

Count singular values exceeding Octave’s default tolerance.

GNU Octave 11.3.0 · [rank](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-rank) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/rank.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.rank","arguments":{"A":[[1,2,3],[4,5,6],[7,8,9]]}}
```

**Result** · `structuredContent`

```json
{"value":2}
```

## octave.rcond

**Reciprocal condition estimate**

Estimate the reciprocal condition number of a square matrix in the 1-norm.

GNU Octave 11.3.0 · [rcond](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-rcond) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/rcond.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.rcond","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":0.6666666666666666}
```

## octave.trace

**Matrix trace**

Sum the entries on the main diagonal.

GNU Octave 11.3.0 · [trace](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-trace) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/trace.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.trace","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":5}
```

## octave.rref

**Reduced row echelon form**

Return the reduced matrix and one-based pivot column indices.

GNU Octave 11.3.0 · [rref](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-rref) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/rref.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `R number [1..∞] [1..∞]`, `pivots number[]`

**Example** · `tools/call`

```json
{"name":"octave.rref","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"R":[[1,0,-1],[0,1,2]],"pivots":[1,2]}
```

## octave.vecnorm

**Vector norms**

Compute Euclidean norms along the first nonsingleton dimension, typically one per column.

GNU Octave 11.3.0 · [vecnorm](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-vecnorm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/vecnorm.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.vecnorm","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":[2,3]}
```
