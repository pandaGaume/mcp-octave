# Special matrices

[Index](README.md) · [Français](../fr/special-matrices.md)

[`hadamard`](#octavehadamard) · [`hankel`](#octavehankel) · [`hilb`](#octavehilb) · [`invhilb`](#octaveinvhilb) · [`magic`](#octavemagic) · [`pascal`](#octavepascal) · [`rosser`](#octaverosser) · [`toeplitz`](#octavetoeplitz) · [`vander`](#octavevander) · [`wilkinson`](#octavewilkinson) · [`gallery`](#octavegallery)

## octave.hadamard

**Hadamard matrix**

Construct an orthogonal sign matrix for supported orders 2^k, 12 times 2^k, 20 times 2^k or 28 times 2^k.

GNU Octave 11.3.0 · [hadamard](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-hadamard) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/hadamard.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..64]` | Yes | Matrix order. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.hadamard","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]]}
```

## octave.hankel

**Hankel matrix**

Use x as the first column. Fill remaining anti-diagonals with zeros.

GNU Octave 11.3.0 · [hankel](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-hankel) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/hankel.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Yes | Input vector. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.hankel","arguments":{"x":[1,2,3]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,2,3],[2,3,0],[3,0,0]]}
```

## octave.hilb

**Hilbert matrix**

Create the ill-conditioned test matrix with entries 1/(i+j-1).

GNU Octave 11.3.0 · [hilb](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-hilb) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/hilb.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..64]` | Yes | Matrix order. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.hilb","arguments":{"n":3}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0.5,0.3333333333333333],[0.5,0.3333333333333333,0.25],[0.3333333333333333,0.25,0.2]]}
```

## octave.invhilb

**Inverse Hilbert matrix**

Generate the inverse Hilbert matrix using the direct formula. Large entries can lose precision.

GNU Octave 11.3.0 · [invhilb](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-invhilb) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/invhilb.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..64]` | Yes | Matrix order. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.invhilb","arguments":{"n":3}}
```

**Result** · `structuredContent`

```json
{"value":[[9,-36,30],[-36,192,-180],[30,-180,180]]}
```

## octave.magic

**Magic square**

Arrange 1 through n² so rows, columns and the two main diagonals have equal sums.

GNU Octave 11.3.0 · [magic](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-magic) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/magic.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [3..64]` | Yes | Matrix order. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.magic","arguments":{"n":3}}
```

**Result** · `structuredContent`

```json
{"value":[[8,1,6],[3,5,7],[4,9,2]]}
```

## octave.pascal

**Pascal matrix**

Create the symmetric positive definite Pascal matrix of binomial coefficients.

GNU Octave 11.3.0 · [pascal](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-pascal) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/pascal.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..64]` | Yes | Matrix order. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.pascal","arguments":{"n":3}}
```

**Result** · `structuredContent`

```json
{"value":[[1,1,1],[1,2,3],[1,3,6]]}
```

## octave.rosser

**Rosser test matrix**

Return the fixed 8-by-8 symmetric eigenvalue test matrix.

GNU Octave 11.3.0 · [rosser](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-rosser) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/rosser.m))

No arguments.

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.rosser","arguments":{}}
```

**Result** · `structuredContent`

```json
{"value":[[611,196,-192,407,-8,-52,-49,29],[196,899,113,-192,-71,-43,-8,-44],[-192,113,899,196,61,49,8,52],[407,-192,196,611,8,44,59,-23],[-8,-71,61,8,411,-599,208,208],[-52,-43,49,44,-599,411,208,208],[-49,-8,8,59,208,208,99,-911],[29,-44,52,-23,208,208,-911,99]]}
```

## octave.toeplitz

**Toeplitz matrix**

Use x as the first column of a real symmetric matrix with constant diagonals.

GNU Octave 11.3.0 · [toeplitz](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-toeplitz) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/toeplitz.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Yes | Input vector. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.toeplitz","arguments":{"x":[1,2,3]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,2,3],[2,1,2],[3,2,1]]}
```

## octave.vander

**Vandermonde matrix**

Build one row per entry of x with powers descending to zero.

GNU Octave 11.3.0 · [vander](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-vander) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/vander.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Yes | Input vector. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.vander","arguments":{"x":[1,2,3]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,1,1],[4,2,1],[9,3,1]]}
```

## octave.wilkinson

**Wilkinson matrix**

Create a symmetric tridiagonal matrix with closely paired eigenvalues.

GNU Octave 11.3.0 · [wilkinson](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-wilkinson) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/wilkinson.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..64]` | Yes | Matrix order. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.wilkinson","arguments":{"n":3}}
```

**Result** · `structuredContent`

```json
{"value":[[1,1,0],[1,0,1],[0,1,1]]}
```

## octave.gallery

**Gallery test matrix**

Generate a named deterministic test matrix. For poisson the matrix order is n².

GNU Octave 11.3.0 · [gallery](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-gallery) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/gallery.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `family` | `string` | Yes | Test family from the fixed list. `cauchy`, `chebspec`, `chebvand`, `chow`, `circul`, `clement`, `condex`, `dorr`, `dramadah`, `fiedler`, `forsythe`, `frank`, `gcdmat`, `gearmat`, `grcar`, `hanowa`, `invhess`, `invol`, `ipjfact`, `jordbloc`, `kahan`, `kms`, `lauchli`, `lehmer`, `lesp`, `lotkin`, `minij`, `moler`, `orthog`, `parter`, `pei`, `poisson`, `prolate`, `redheff`, `riemann`, `ris`, `toeppen`, `tridiag`, `triw` |
| `n` | `integer [4..8]` | Yes | Size parameter from 4 to 8. Use even n for hanowa. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.gallery","arguments":{"family":"tridiag","n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[2,-1,0,0],[-1,2,-1,0],[0,-1,2,-1],[0,0,-1,2]]}
```
