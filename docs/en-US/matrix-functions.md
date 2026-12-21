# Matrix functions

[Index](README.md) · [Français](../fr/matrix-functions.md)

[`trexc`](#octavetrexc) · [`expm`](#octaveexpm) · [`logm`](#octavelogm) · [`sqrtm`](#octavesqrtm) · [`kron`](#octavekron) · [`tensorprod`](#octavetensorprod) · [`blkmm`](#octaveblkmm) · [`sylvester`](#octavesylvester)

## octave.trexc

**Move Schur entries**

Apply one-based [source, destination] swaps in order to the triangular Schur form. Return complex factors.

GNU Octave 11.3.0 · [trexc](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-trexc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/trexc.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `Q` | `number [1..24] [1..24]` | Yes | Orthogonal factor. |
| `S` | `number [1..24] [1..24]` | Yes | Real upper triangular Schur factor. |
| `swaps` | `number [1..24] [1..24]` | Yes | One pair of indices per row. |

**Output** · `U { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`, `T { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`

**Example** · `tools/call`

```json
{"name":"octave.trexc","arguments":{"Q":[[1,0],[0,1]],"S":[[2,0],[0,3]],"swaps":[[1,2]]}}
```

**Result** · `structuredContent`

```json
{"U":{"real":[[0,-1],[1,0]],"imag":[[0,0],[0,0]]},"T":{"real":[[3,0],[0,2]],"imag":[[0,0],[0,0]]}}
```

## octave.expm

**Matrix exponential**

Compute the matrix exponential of a square matrix.

GNU Octave 11.3.0 · [expm](https://docs.octave.org/v11.3.0/Functions-of-a-Matrix.html#index-expm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/expm.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.expm","arguments":{"A":[[0,1],[0,0]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,1],[0,1]]}
```

## octave.logm

**Matrix logarithm**

Compute a matrix logarithm of a nonsingular square matrix and return real and imaginary parts.

GNU Octave 11.3.0 · [logm](https://docs.octave.org/v11.3.0/Functions-of-a-Matrix.html#index-logm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/logm.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Yes | Input real matrix. |

**Output** · `value { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`

**Example** · `tools/call`

```json
{"name":"octave.logm","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":{"real":[[0.6931471805599453,0],[0,1.0986122886681098]],"imag":[[0,0],[0,0]]}}
```

## octave.sqrtm

**Matrix square root**

Compute a matrix square root of square A and return real and imaginary parts.

GNU Octave 11.3.0 · [sqrtm](https://docs.octave.org/v11.3.0/Functions-of-a-Matrix.html#index-sqrtm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/sqrtm.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Yes | Input real matrix. |

**Output** · `value { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`

**Example** · `tools/call`

```json
{"name":"octave.sqrtm","arguments":{"A":[[4,0],[0,-9]]}}
```

**Result** · `structuredContent`

```json
{"value":{"real":[[2,0],[0,0]],"imag":[[0,0],[0,3]]}}
```

## octave.kron

**Kronecker product**

Form the block matrix whose block (i,j) is A(i,j) times B.

GNU Octave 11.3.0 · [kron](https://docs.octave.org/v11.3.0/Functions-of-a-Matrix.html#index-kron) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/kron.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..8] [1..8]` | Yes | Input real matrix. |
| `B` | `number [1..8] [1..8]` | Yes | Second real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.kron","arguments":{"A":[[2,1],[1,2]],"B":[[1,2],[3,4]]}}
```

**Result** · `structuredContent`

```json
{"value":[[2,4,1,2],[6,8,3,4],[1,2,2,4],[3,4,6,8]]}
```

## octave.tensorprod

**Contract two matrices**

Sum products along the same chosen dimension of A and B. That dimension must have equal length.

GNU Octave 11.3.0 · [tensorprod](https://docs.octave.org/v11.3.0/Functions-of-a-Matrix.html#index-tensorprod) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/tensorprod.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `B` | `number [1..64] [1..64]` | Yes | Second real matrix. |
| `dim` | `integer [1..2]` | Yes | Dimension 1 for columns or 2 for rows. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.tensorprod","arguments":{"A":[[2,1],[1,2]],"B":[[1,2],[3,4]],"dim":1}}
```

**Result** · `structuredContent`

```json
{"value":[[5,8],[7,10]]}
```

## octave.blkmm

**Block matrix multiplication**

Multiply the two supplied matrix pages with compatible inner dimensions.

GNU Octave 11.3.0 · [blkmm](https://docs.octave.org/v11.3.0/Functions-of-a-Matrix.html#index-blkmm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/dot.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `B` | `number [1..64] [1..64]` | Yes | Second real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.blkmm","arguments":{"A":[[2,1],[1,2]],"B":[[1,2],[3,4]]}}
```

**Result** · `structuredContent`

```json
{"value":[[5,8],[7,10]]}
```

## octave.sylvester

**Sylvester equation**

Solve A X + X B = C for square A and B when A and negative B have disjoint spectra.

GNU Octave 11.3.0 · [sylvester](https://docs.octave.org/v11.3.0/Functions-of-a-Matrix.html#index-sylvester) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/sylvester.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `B` | `number [1..64] [1..64]` | Yes | Second real matrix. |
| `C` | `number [1..64] [1..64]` | Yes | Right-hand side with the rows of A and columns of B. |

**Output** · `X number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.sylvester","arguments":{"A":[[2,0],[0,3]],"B":[[3,0],[0,4]],"C":[[5,6],[6,7]]}}
```

**Result** · `structuredContent`

```json
{"X":[[1,1],[1,1]]}
```
