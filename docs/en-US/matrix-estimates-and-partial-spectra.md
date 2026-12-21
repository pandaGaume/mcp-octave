# Matrix estimates and partial spectra

[Index](README.md) · [Français](../fr/matrix-estimates-and-partial-spectra.md)

[`normest`](#octavenormest) · [`normest1`](#octavenormest1) · [`condest`](#octavecondest) · [`eigs`](#octaveeigs) · [`svds`](#octavesvds)

## octave.normest

**Estimate the matrix 2-norm**

Estimate the matrix 2-norm. Reproducible initialization in the local engine.

GNU Octave 11.3.0 · [normest](https://docs.octave.org/v11.3.0/Sparse-Linear-Algebra.html#index-normest) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/normest.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Yes | Real matrix, square for eigs and condest. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.normest","arguments":{"A":[[2,0],[0,4]]}}
```

**Result** · `structuredContent`

```json
{"value":3.9999999791773933}
```

## octave.normest1

**Estimate the matrix 1-norm**

Estimate the matrix 1-norm. Reproducible initialization in the local engine.

GNU Octave 11.3.0 · [normest1](https://docs.octave.org/v11.3.0/Sparse-Linear-Algebra.html#index-normest1) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/normest1.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Yes | Real matrix, square for eigs and condest. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.normest1","arguments":{"A":[[2,0],[0,4]]}}
```

**Result** · `structuredContent`

```json
{"value":4}
```

## octave.condest

**Estimate the 1-norm condition number**

Estimate the 1-norm condition number. Reproducible initialization in the local engine.

GNU Octave 11.3.0 · [condest](https://docs.octave.org/v11.3.0/Sparse-Linear-Algebra.html#index-condest) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/condest.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Yes | Real matrix, square for eigs and condest. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.condest","arguments":{"A":[[2,0],[0,4]]}}
```

**Result** · `structuredContent`

```json
{"value":2}
```

## octave.eigs

**Compute the k eigenvalues of greatest magnitude**

Compute the k eigenvalues of greatest magnitude. Reproducible initialization in the local engine.

GNU Octave 11.3.0 · [eigs](https://docs.octave.org/v11.3.0/Sparse-Linear-Algebra.html#index-eigs) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/eigs.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Yes | Real matrix, square for eigs and condest. |
| `k` | `integer [1..32]` | Yes | Number of spectral values. |

**Output** · `value { real number [1..∞], imag number [1..∞] }`

**Example** · `tools/call`

```json
{"name":"octave.eigs","arguments":{"A":[[5,0,0],[0,2,0],[0,0,1]],"k":1}}
```

**Result** · `structuredContent`

```json
{"value":{"real":[5],"imag":[0]}}
```

## octave.svds

**Compute the k largest singular values**

Compute the k largest singular values. Reproducible initialization in the local engine.

GNU Octave 11.3.0 · [svds](https://docs.octave.org/v11.3.0/Sparse-Linear-Algebra.html#index-svds) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/svds.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Yes | Real matrix, square for eigs and condest. |
| `k` | `integer [1..32]` | Yes | Number of spectral values. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.svds","arguments":{"A":[[5,0,0],[0,2,0],[0,0,1]],"k":1}}
```

**Result** · `structuredContent`

```json
{"value":[5]}
```
