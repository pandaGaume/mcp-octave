# Discrete vector calculus

[Index](README.md) · [Français](../fr/discrete-vector-calculus.md)

[`gradient`](#octavegradient) · [`divergence`](#octavedivergence) · [`curl`](#octavecurl) · [`del2`](#octavedel2)

## octave.gradient

**Numerical gradient**

Estimate derivatives along columns (dx) and rows (dy) with unit spacing.

GNU Octave 11.3.0 · [gradient](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-gradient) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/gradient.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [2..48] [2..48]` | Yes | Input real matrix. |

**Output** · `dx number [1..∞] [1..∞]`, `dy number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.gradient","arguments":{"A":[[1,2,3],[4,5,6],[7,8,9]]}}
```

**Result** · `structuredContent`

```json
{"dx":[[1,1,1],[1,1,1],[1,1,1]],"dy":[[3,3,3],[3,3,3],[3,3,3]]}
```

## octave.divergence

**Planar divergence**

Compute dF/dx + dG/dy on a unit-spaced grid.

GNU Octave 11.3.0 · [divergence](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-divergence) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/divergence.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `F` | `number [2..48] [2..48]` | Yes | Horizontal component on a regular grid. |
| `G` | `number [2..48] [2..48]` | Yes | Vertical component on the same grid. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.divergence","arguments":{"F":[[1,2,3],[2,3,4],[3,4,5]],"G":[[1,1,1],[3,3,3],[5,5,5]]}}
```

**Result** · `structuredContent`

```json
{"value":[[3,3,3],[3,3,3],[3,3,3]]}
```

## octave.curl

**Planar curl**

Return dG/dx minus dF/dy and half that value as angular velocity, on a unit grid.

GNU Octave 11.3.0 · [curl](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-curl) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/curl.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `F` | `number [2..48] [2..48]` | Yes | Horizontal component on a regular grid. |
| `G` | `number [2..48] [2..48]` | Yes | Vertical component on the same grid. |

**Output** · `cz number [1..∞] [1..∞]`, `rotation number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.curl","arguments":{"F":[[1,2,3],[2,3,4],[3,4,5]],"G":[[1,1,1],[3,3,3],[5,5,5]]}}
```

**Result** · `structuredContent`

```json
{"cz":[[-1,-1,-1],[-1,-1,-1],[-1,-1,-1]],"rotation":[[-0.5,-0.5,-0.5],[-0.5,-0.5,-0.5],[-0.5,-0.5,-0.5]]}
```

## octave.del2

**Discrete Laplacian**

Compute one quarter of the two-dimensional discrete Laplacian with unit spacing.

GNU Octave 11.3.0 · [del2](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-del2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/del2.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [3..64] [3..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.del2","arguments":{"A":[[1,4,9],[1,4,9],[1,4,9]]}}
```

**Result** · `structuredContent`

```json
{"value":[[0.5,0.5,0.5],[0.5,0.5,0.5],[0.5,0.5,0.5]]}
```
