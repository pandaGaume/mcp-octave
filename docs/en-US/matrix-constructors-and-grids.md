# Matrix constructors and grids

[Index](README.md) · [Français](../fr/matrix-constructors-and-grids.md)

[`eye`](#octaveeye) · [`ones`](#octaveones) · [`zeros`](#octavezeros) · [`repmat`](#octaverepmat) · [`repelem`](#octaverepelem) · [`linspace`](#octavelinspace) · [`logspace`](#octavelogspace) · [`meshgrid`](#octavemeshgrid) · [`ndgrid`](#octavendgrid) · [`commutation_matrix`](#octavecommutation_matrix) · [`duplication_matrix`](#octaveduplication_matrix)

## octave.eye

**Identity matrix**

Create a rectangular identity matrix with ones on the main diagonal.

GNU Octave 11.3.0 · [eye](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-eye) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `r` | `integer [1..64]` | Yes | Number of rows. |
| `c` | `integer [1..64]` | Yes | Number of columns. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.eye","arguments":{"r":2,"c":3}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0,0],[0,1,0]]}
```

## octave.ones

**Matrix of ones**

Fill a rectangular matrix with ones.

GNU Octave 11.3.0 · [ones](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-ones) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `r` | `integer [1..64]` | Yes | Number of rows. |
| `c` | `integer [1..64]` | Yes | Number of columns. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ones","arguments":{"r":2,"c":3}}
```

**Result** · `structuredContent`

```json
{"value":[[1,1,1],[1,1,1]]}
```

## octave.zeros

**Zero matrix**

Fill a rectangular matrix with zeros.

GNU Octave 11.3.0 · [zeros](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-zeros) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `r` | `integer [1..64]` | Yes | Number of rows. |
| `c` | `integer [1..64]` | Yes | Number of columns. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.zeros","arguments":{"r":2,"c":3}}
```

**Result** · `structuredContent`

```json
{"value":[[0,0,0],[0,0,0]]}
```

## octave.repmat

**Tile a matrix**

Repeat the entire matrix r times vertically and c times horizontally.

GNU Octave 11.3.0 · [repmat](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-repmat) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/repmat.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..16] [1..16]` | Yes | Input real matrix. |
| `r` | `integer [1..4]` | Yes | Vertical repetitions. |
| `c` | `integer [1..4]` | Yes | Horizontal repetitions. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.repmat","arguments":{"A":[[2,1],[1,2]],"r":2,"c":2}}
```

**Result** · `structuredContent`

```json
{"value":[[2,1,2,1],[1,2,1,2],[2,1,2,1],[1,2,1,2]]}
```

## octave.repelem

**Repeat individual entries**

Expand each entry into an r-by-c block.

GNU Octave 11.3.0 · [repelem](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-repelem) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/repelem.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..16] [1..16]` | Yes | Input real matrix. |
| `r` | `integer [1..4]` | Yes | Vertical repetitions. |
| `c` | `integer [1..4]` | Yes | Horizontal repetitions. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.repelem","arguments":{"A":[[2,1],[1,2]],"r":2,"c":2}}
```

**Result** · `structuredContent`

```json
{"value":[[2,2,1,1],[2,2,1,1],[1,1,2,2],[1,1,2,2]]}
```

## octave.linspace

**Linearly spaced values**

Return t evenly spaced samples from a to z, including both endpoints.

GNU Octave 11.3.0 · [linspace](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-linspace) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `number` | Yes | First endpoint. |
| `z` | `number` | Yes | Last endpoint. |
| `t` | `integer [2..256]` | Yes | Target number of samples. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.linspace","arguments":{"a":0,"z":1,"t":3}}
```

**Result** · `structuredContent`

```json
{"value":[0,0.5,1]}
```

## octave.logspace

**Logarithmically spaced values**

Space t samples from 10^a to 10^z. Octave treats z equal to pi as the endpoint pi.

GNU Octave 11.3.0 · [logspace](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-logspace) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/logspace.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `number` | Yes | Initial base-10 exponent. |
| `z` | `number` | Yes | Final exponent or the special value pi. |
| `t` | `integer [2..256]` | Yes | Target number of samples. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.logspace","arguments":{"a":0,"z":2,"t":3}}
```

**Result** · `structuredContent`

```json
{"value":[1,10,100]}
```

## octave.meshgrid

**Cartesian plotting grid**

Return coordinate matrices X and Y with one row per y and one column per x.

GNU Octave 11.3.0 · [meshgrid](https://docs.octave.org/v11.3.0/Three_002dDimensional-Plots.html#index-meshgrid) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/plot/util/meshgrid.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Yes | Horizontal coordinates. |
| `y` | `number [1..64]` | Yes | Vertical coordinates. |

**Output** · `X number [1..∞] [1..∞]`, `Y number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.meshgrid","arguments":{"x":[1,2],"y":[3,4,5]}}
```

**Result** · `structuredContent`

```json
{"X":[[1,2],[1,2],[1,2]],"Y":[[3,3],[4,4],[5,5]]}
```

## octave.ndgrid

**Cartesian array grid**

Return X and Y with x varying along rows and y varying along columns.

GNU Octave 11.3.0 · [ndgrid](https://docs.octave.org/v11.3.0/Three_002dDimensional-Plots.html#index-ndgrid) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/plot/util/ndgrid.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Yes | First axis coordinates. |
| `y` | `number [1..64]` | Yes | Second axis coordinates. |

**Output** · `X number [1..∞] [1..∞]`, `Y number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ndgrid","arguments":{"x":[1,2],"y":[3,4,5]}}
```

**Result** · `structuredContent`

```json
{"X":[[1,1,1],[2,2,2]],"Y":[[3,4,5],[3,4,5]]}
```

## octave.commutation_matrix

**Commutation matrix**

Build the permutation taking vec(A) to vec(transpose(A)) for an m-by-c matrix.

GNU Octave 11.3.0 · [commutation_matrix](https://docs.octave.org/v11.3.0/Special-Functions.html#index-commutation_005fmatrix) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/commutation_matrix.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `m` | `integer [1..8]` | Yes | Number of rows. |
| `c` | `integer [1..8]` | Yes | Number of columns. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.commutation_matrix","arguments":{"m":2,"c":2}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]]}
```

## octave.duplication_matrix

**Duplication matrix**

Map vech(A) to vec(A) for a symmetric matrix of order n.

GNU Octave 11.3.0 · [duplication_matrix](https://docs.octave.org/v11.3.0/Special-Functions.html#index-duplication_005fmatrix) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/duplication_matrix.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..8]` | Yes | Matrix order. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.duplication_matrix","arguments":{"n":2}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0,0],[0,1,0],[0,1,0],[0,0,1]]}
```
