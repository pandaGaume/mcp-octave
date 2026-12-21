# Factorizations and updates

[Index](README.md) · [Français](../fr/factorizations-and-updates.md)

[`chol`](#octavechol) · [`cholinv`](#octavecholinv) · [`chol2inv`](#octavechol2inv) · [`cholupdate`](#octavecholupdate) · [`cholinsert`](#octavecholinsert) · [`choldelete`](#octavecholdelete) · [`cholshift`](#octavecholshift) · [`hess`](#octavehess) · [`lu`](#octavelu) · [`luupdate`](#octaveluupdate) · [`qr`](#octaveqr) · [`qrupdate`](#octaveqrupdate) · [`qrinsert`](#octaveqrinsert) · [`qrdelete`](#octaveqrdelete) · [`qrshift`](#octaveqrshift) · [`qz`](#octaveqz) · [`qzhess`](#octaveqzhess) · [`schur`](#octaveschur) · [`rsf2csf`](#octaversf2csf) · [`ordschur`](#octaveordschur) · [`ordqz`](#octaveordqz) · [`ordeig`](#octaveordeig) · [`subspace`](#octavesubspace) · [`svd`](#octavesvd) · [`housh`](#octavehoush) · [`krylov`](#octavekrylov)

## octave.chol

**Cholesky factor**

Return upper triangular R such that transpose(R) R = A for a symmetric positive definite A.

GNU Octave 11.3.0 · [chol](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-chol) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/chol.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `R number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.chol","arguments":{"A":[[4,2],[2,5]]}}
```

**Result** · `structuredContent`

```json
{"R":[[2,1],[0,2]]}
```

## octave.cholinv

**Inverse by Cholesky**

Invert a symmetric positive definite matrix using Cholesky factorization.

GNU Octave 11.3.0 · [cholinv](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-cholinv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/chol.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.cholinv","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":[[0.4999999999999999,0],[0,0.3333333333333334]]}
```

## octave.chol2inv

**Inverse from Cholesky**

Recover the inverse of transpose(U) U from its nonsingular upper triangular factor.

GNU Octave 11.3.0 · [chol2inv](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-chol2inv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/chol.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `U` | `number [1..64] [1..64]` | Yes | Upper triangular Cholesky factor. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.chol2inv","arguments":{"U":[[2,1],[0,2]]}}
```

**Result** · `structuredContent`

```json
{"value":[[0.3125,-0.125],[-0.125,0.25]]}
```

## octave.cholupdate

**Cholesky rank-one update**

Update (+) or downdate (-) the Cholesky factor by u times its transpose. The updated matrix must stay positive definite.

GNU Octave 11.3.0 · [cholupdate](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-cholupdate) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/chol.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `U` | `number [1..64] [1..64]` | Yes | Upper triangular Cholesky factor. |
| `u` | `number [1..64]` | Yes | Left update vector. |
| `operation` | `string` | Yes | Use + to add or - to subtract. `+`, `-` |

**Output** · `R number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.cholupdate","arguments":{"U":[[2,1],[0,2]],"u":[1,1],"operation":"+"}}
```

**Result** · `structuredContent`

```json
{"R":[[2.23606797749979,1.3416407864998738],[0,2.04939015319192]]}
```

## octave.cholinsert

**Insert in a Cholesky factorization**

Insert x as row and column p of the original matrix. Supply one more entry than the order of U and preserve positive definiteness.

GNU Octave 11.3.0 · [cholinsert](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-cholinsert) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/chol.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `U` | `number [1..64] [1..64]` | Yes | Upper triangular Cholesky factor. |
| `p` | `integer [1..64]` | Yes | Column index. |
| `x` | `number [1..64]` | Yes | Input vector. |

**Output** · `R number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.cholinsert","arguments":{"U":[[2,1],[0,2]],"p":1,"x":[1,0,0]}}
```

**Result** · `structuredContent`

```json
{"R":[[1,0,0],[0,-2,-1],[0,0,-2]]}
```

## octave.choldelete

**Delete in a Cholesky factorization**

Remove row and column p of the original matrix and return the updated factor.

GNU Octave 11.3.0 · [choldelete](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-choldelete) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/chol.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `U` | `number [2..64] [2..64]` | Yes | Upper triangular Cholesky factor. |
| `p` | `integer [1..64]` | Yes | Column index. |

**Output** · `R number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.choldelete","arguments":{"U":[[2,1],[0,2]],"p":1}}
```

**Result** · `structuredContent`

```json
{"R":[[2.23606797749979]]}
```

## octave.cholshift

**Shift a Cholesky factorization**

Move the original row and column p to q and update the Cholesky factor.

GNU Octave 11.3.0 · [cholshift](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-cholshift) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/chol.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `U` | `number [1..64] [1..64]` | Yes | Upper triangular Cholesky factor. |
| `p` | `integer [1..64]` | Yes | Column index. |
| `q` | `integer [1..64]` | Yes | Destination column index. |

**Output** · `R number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.cholshift","arguments":{"U":[[2,1],[0,2]],"p":1,"q":2}}
```

**Result** · `structuredContent`

```json
{"R":[[2.23606797749979,0.8944271909999159],[0,-1.7888543819998317]]}
```

## octave.hess

**Hessenberg reduction**

Return orthogonal P and upper Hessenberg H with A = P H transpose(P) for square A.

GNU Octave 11.3.0 · [hess](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-hess) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/hess.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `P number [1..∞] [1..∞]`, `H number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.hess","arguments":{"A":[[1,2],[3,4]]}}
```

**Result** · `structuredContent`

```json
{"P":[[1,0],[0,1]],"H":[[1,2],[3,4]]}
```

## octave.lu

**Pivoted LU**

Return factors satisfying P A = L U. P encodes the row permutation.

GNU Octave 11.3.0 · [lu](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-lu) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/lu.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Yes | Input real matrix. |

**Output** · `L number [1..∞] [1..∞]`, `U number [1..∞] [1..∞]`, `P number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.lu","arguments":{"A":[[1,2],[3,4]]}}
```

**Result** · `structuredContent`

```json
{"L":[[1,0],[0.3333333333333333,1]],"U":[[3,4],[0,0.6666666666666667]],"P":[[0,1],[1,0]]}
```

## octave.luupdate

**Update LU factors**

Return factors of L U + u transpose(v) without pivoting. Use a well-conditioned update.

GNU Octave 11.3.0 · [luupdate](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-luupdate) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/lu.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `L` | `number [1..32] [1..32]` | Yes | Lower triangular factor. |
| `U` | `number [1..32] [1..32]` | Yes | Upper triangular factor. |
| `u` | `number [1..32]` | Yes | Left update vector. |
| `v` | `number [1..32]` | Yes | Right update vector. |

**Output** · `L number [1..∞] [1..∞]`, `U number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.luupdate","arguments":{"L":[[1,0],[1,1]],"U":[[2,1],[0,2]],"u":[1,1],"v":[1,2]}}
```

**Result** · `structuredContent`

```json
{"L":[[1,0],[1,1]],"U":[[3,3],[0,2]]}
```

## octave.qr

**QR factorization**

Return orthogonal Q and upper trapezoidal R with A = Q R.

GNU Octave 11.3.0 · [qr](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-qr) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/qr.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Yes | Input real matrix. |

**Output** · `Q number [1..∞] [1..∞]`, `R number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.qr","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"Q":[[1,0],[0,1]],"R":[[2,0],[0,3]]}
```

## octave.qrupdate

**Update QR factors**

Compute QR factors of Q R + u transpose(v).

GNU Octave 11.3.0 · [qrupdate](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-qrupdate) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/qr.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `Q` | `number [1..32] [1..32]` | Yes | Orthogonal factor. |
| `R` | `number [1..32] [1..32]` | Yes | Upper triangular or trapezoidal factor. |
| `u` | `number [1..32]` | Yes | Left update vector. |
| `v` | `number [1..32]` | Yes | Right update vector. |

**Output** · `Q number [1..∞] [1..∞]`, `R number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.qrupdate","arguments":{"Q":[[1,0],[0,1]],"R":[[2,1],[0,3]],"u":[1,1],"v":[1,2]}}
```

**Result** · `structuredContent`

```json
{"Q":[[0.9486832980505137,-0.3162277660168379],[0.3162277660168379,0.9486832980505137]],"R":[[3.162277660168379,4.42718872423573],[0,3.7947331922020546]]}
```

## octave.qrinsert

**Insert a column in QR**

Insert vector x at column p of Q R and return the updated factors.

GNU Octave 11.3.0 · [qrinsert](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-qrinsert) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/qr.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `Q` | `number [1..32] [1..32]` | Yes | Orthogonal factor. |
| `R` | `number [1..32] [1..32]` | Yes | Upper triangular or trapezoidal factor. |
| `p` | `integer [1..33]` | Yes | Column index. |
| `x` | `number [1..32]` | Yes | Input vector. |

**Output** · `Q number [1..∞] [1..∞]`, `R number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.qrinsert","arguments":{"Q":[[1,0],[0,1]],"R":[[2,1],[0,3]],"p":1,"x":[1,2]}}
```

**Result** · `structuredContent`

```json
{"Q":[[0.4472135954999579,-0.8944271909999159],[0.8944271909999159,0.4472135954999579]],"R":[[2.23606797749979,0.8944271909999159,3.1304951684997055],[0,-1.7888543819998317,0.447213595499958]]}
```

## octave.qrdelete

**Delete a column in QR**

Remove column p of Q R and return the updated factors.

GNU Octave 11.3.0 · [qrdelete](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-qrdelete) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/qr.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `Q` | `number [1..32] [1..32]` | Yes | Orthogonal factor. |
| `R` | `number [2..32] [2..32]` | Yes | Upper triangular or trapezoidal factor. |
| `p` | `integer [1..32]` | Yes | Column index. |

**Output** · `Q number [1..∞] [1..∞]`, `R number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.qrdelete","arguments":{"Q":[[1,0],[0,1]],"R":[[2,1],[0,3]],"p":1}}
```

**Result** · `structuredContent`

```json
{"Q":[[0.31622776601683794,-0.9486832980505138],[0.9486832980505138,0.31622776601683794]],"R":[[3.1622776601683795],[0]]}
```

## octave.qrshift

**Shift a column in QR**

Move column p of Q R to q and update the factors.

GNU Octave 11.3.0 · [qrshift](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-qrshift) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/qr.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `Q` | `number [1..32] [1..32]` | Yes | Orthogonal factor. |
| `R` | `number [1..32] [1..32]` | Yes | Upper triangular or trapezoidal factor. |
| `p` | `integer [1..32]` | Yes | Column index. |
| `q` | `integer [1..32]` | Yes | Destination column index. |

**Output** · `Q number [1..∞] [1..∞]`, `R number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.qrshift","arguments":{"Q":[[1,0],[0,1]],"R":[[2,1],[0,3]],"p":1,"q":2}}
```

**Result** · `structuredContent`

```json
{"Q":[[0.31622776601683794,-0.9486832980505138],[0.9486832980505138,0.31622776601683794]],"R":[[3.1622776601683795,0.6324555320336759],[0,-1.8973665961010275]]}
```

## octave.qz

**Generalized Schur decomposition**

For square matrices of equal order return the complex factors AA = Q A Z and BB = Q B Z.

GNU Octave 11.3.0 · [qz](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-qz) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/qz.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..24] [1..24]` | Yes | Input real matrix. |
| `B` | `number [1..24] [1..24]` | Yes | Second real matrix. |

**Output** · `AA { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`, `BB { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`, `Q { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`, `Z { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`

**Example** · `tools/call`

```json
{"name":"octave.qz","arguments":{"A":[[2,0],[0,3]],"B":[[1,0],[0,1]]}}
```

**Result** · `structuredContent`

```json
{"AA":{"real":[[2,0],[0,3]],"imag":[[0,0],[0,0]]},"BB":{"real":[[1,0],[0,1]],"imag":[[0,0],[0,0]]},"Q":{"real":[[1,0],[0,1]],"imag":[[0,0],[0,0]]},"Z":{"real":[[1,0],[0,1]],"imag":[[0,0],[0,0]]}}
```

## octave.qzhess

**Generalized Hessenberg reduction**

Reduce a pair of square matrices of the same size to upper Hessenberg and upper triangular forms.

GNU Octave 11.3.0 · [qzhess](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-qzhess) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/qzhess.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..24] [1..24]` | Yes | Input real matrix. |
| `B` | `number [1..24] [1..24]` | Yes | Second real matrix. |

**Output** · `AA number [1..∞] [1..∞]`, `BB number [1..∞] [1..∞]`, `Q number [1..∞] [1..∞]`, `Z number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.qzhess","arguments":{"A":[[2,0],[0,3]],"B":[[1,0],[0,1]]}}
```

**Result** · `structuredContent`

```json
{"AA":[[2,0],[0,3]],"BB":[[1,0],[0,1]],"Q":[[1,0],[0,1]],"Z":[[1,0],[0,1]]}
```

## octave.schur

**Real Schur decomposition**

Return orthogonal U and quasi-triangular T satisfying A = U T transpose(U).

GNU Octave 11.3.0 · [schur](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-schur) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/schur.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Yes | Input real matrix. |

**Output** · `U number [1..∞] [1..∞]`, `T number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.schur","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"U":[[1,0],[0,1]],"T":[[2,0],[0,3]]}
```

## octave.rsf2csf

**Convert Schur form to complex**

Convert a real Schur factorization Q,S into a complex unitary factor and a triangular form.

GNU Octave 11.3.0 · [rsf2csf](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-rsf2csf) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/schur.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `Q` | `number [1..24] [1..24]` | Yes | Orthogonal factor. |
| `S` | `number [1..24] [1..24]` | Yes | Real quasi-triangular Schur form. |

**Output** · `U { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`, `T { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`

**Example** · `tools/call`

```json
{"name":"octave.rsf2csf","arguments":{"Q":[[1,0],[0,1]],"S":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"U":{"real":[[1,0],[0,1]],"imag":[[0,0],[0,0]]},"T":{"real":[[2,0],[0,3]],"imag":[[0,0],[0,0]]}}
```

## octave.ordschur

**Reorder Schur blocks**

Reorder the real Schur form to put selected eigenvalues first.

GNU Octave 11.3.0 · [ordschur](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-ordschur) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/ordschur.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `Q` | `number [1..32] [1..32]` | Yes | Orthogonal factor. |
| `S` | `number [1..32] [1..32]` | Yes | Real quasi-triangular Schur form. |
| `select` | `number [1..32]` | Yes | One 0 or 1 per eigenvalue. Select both members of conjugate pairs. |

**Output** · `U number [1..∞] [1..∞]`, `S number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ordschur","arguments":{"Q":[[1,0],[0,1]],"S":[[2,0],[0,3]],"select":[0,1]}}
```

**Result** · `structuredContent`

```json
{"U":[[0,-1],[1,0]],"S":[[3,0],[0,2]]}
```

## octave.ordqz

**Reorder QZ blocks**

Reorder a generalized real Schur factorization, moving selected eigenvalues to the leading block.

GNU Octave 11.3.0 · [ordqz](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-ordqz) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/ordqz.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..24] [1..24]` | Yes | Quasi-triangular first factor. |
| `B` | `number [1..24] [1..24]` | Yes | Triangular second factor. |
| `Q` | `number [1..24] [1..24]` | Yes | Orthogonal factor. |
| `Z` | `number [1..24] [1..24]` | Yes | Right orthogonal factor. |
| `select` | `number [1..24]` | Yes | One 0 or 1 per eigenvalue. Select both members of conjugate pairs. |

**Output** · `AA number [1..∞] [1..∞]`, `BB number [1..∞] [1..∞]`, `Q number [1..∞] [1..∞]`, `Z number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ordqz","arguments":{"A":[[2,0],[0,3]],"B":[[1,0],[0,1]],"Q":[[1,0],[0,1]],"Z":[[1,0],[0,1]],"select":[0,1]}}
```

**Result** · `structuredContent`

```json
{"AA":[[3,0],[0,2]],"BB":[[1,0],[0,1]],"Q":[[0,-1],[1,0]],"Z":[[0,1],[-1,0]]}
```

## octave.ordeig

**Ordered Schur eigenvalues**

Extract eigenvalues in the block order of a real Schur matrix.

GNU Octave 11.3.0 · [ordeig](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-ordeig) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/ordeig.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Yes | Real quasi-triangular Schur form. |

**Output** · `value { real number [1..∞], imag number [1..∞] }`

**Example** · `tools/call`

```json
{"name":"octave.ordeig","arguments":{"S":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":{"real":[2,3],"imag":[0,0]}}
```

## octave.subspace

**Subspace angle**

Return the largest principal angle in radians between column spaces with equal ambient dimension.

GNU Octave 11.3.0 · [subspace](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-subspace) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/subspace.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `B` | `number [1..64] [1..64]` | Yes | Second real matrix. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.subspace","arguments":{"A":[[1],[0]],"B":[[0],[1]]}}
```

**Result** · `structuredContent`

```json
{"value":1.5707963267948966}
```

## octave.svd

**Singular values**

Return singular values in descending order. Use matrix_decompose for the factor matrices.

GNU Octave 11.3.0 · [svd](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-svd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/svd.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.svd","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":[2.9999999999999996,2.0000000000000004]}
```

## octave.housh

**Householder reflection**

Return the vector and coefficient for reflection onto coordinate p, with a zero-vector indicator.

GNU Octave 11.3.0 · [housh](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-housh) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/housh.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Yes | Input vector. |
| `p` | `integer [1..64]` | Yes | Target coordinate starting at 1. |
| `threshold` | `number` | Yes | Nonnegative zero threshold, usually 0. |

**Output** · `v number [1..∞]`, `beta number`, `zero boolean`

**Example** · `tools/call`

```json
{"name":"octave.housh","arguments":{"x":[3,4],"p":1,"threshold":0}}
```

**Result** · `structuredContent`

```json
{"v":[2,1],"beta":0.4,"zero":false}
```

## octave.krylov

**Krylov basis**

Build a basis U for the Krylov subspace of square A and starting vector v. Return the Hessenberg factor H and dimension nu.

GNU Octave 11.3.0 · [krylov](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-krylov) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/krylov.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Yes | Input real matrix. |
| `v` | `number [1..32]` | Yes | Nonzero starting vector. |
| `k` | `integer [1..32]` | Yes | Maximum number of steps. |

**Output** · `U number[][]`, `H number[][]`, `nu number`

**Example** · `tools/call`

```json
{"name":"octave.krylov","arguments":{"A":[[2,1],[1,2]],"v":[1,2],"k":2}}
```

**Result** · `structuredContent`

```json
{"U":[[-0.44721359549995787,0.8944271909999159],[-0.8944271909999159,-0.447213595499958]],"H":[[2.8,-0.5999999999999999],[-0.5999999999999996,1.1999999999999997]],"nu":2}
```
