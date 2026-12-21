# Indexing and vectorization

[Index](README.md) · [Français](../fr/indexing-and-vectorization.md)

[`sub2ind`](#octavesub2ind) · [`ind2sub`](#octaveind2sub) · [`isindex`](#octaveisindex) · [`accumarray`](#octaveaccumarray) · [`accumdim`](#octaveaccumdim) · [`common_size`](#octavecommon_size) · [`repelems`](#octaverepelems) · [`spconvert`](#octavespconvert) · [`bsxfun`](#octavebsxfun) · [`arrayfun`](#octavearrayfun) · [`spfun`](#octavespfun) · [`cellfun`](#octavecellfun) · [`funm`](#octavefunm) · [`structfun`](#octavestructfun) · [`treelayout`](#octavetreelayout) · [`sizemax`](#octavesizemax)

## octave.sub2ind

**Convert subscripts to one-based column-major indices**

GNU Octave 11.3.0 · [sub2ind](https://docs.octave.org/v11.3.0/Advanced-Indexing.html#index-sub2ind) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/sub2ind.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `dimensions` | `number [2..2]` | Yes | Dimensions in row, column and optional depth order. |
| `rows` | `number [1..256]` | Yes | One-based row positions. |
| `cols` | `number [1..256]` | Yes | One-based column positions. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.sub2ind","arguments":{"dimensions":[2,3],"rows":[1,2,2],"cols":[1,2,3]}}
```

**Result** · `structuredContent`

```json
{"value":[1,4,6]}
```

## octave.ind2sub

**Convert linear indices to row and column subscripts**

GNU Octave 11.3.0 · [ind2sub](https://docs.octave.org/v11.3.0/Advanced-Indexing.html#index-ind2sub) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/sub2ind.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `dimensions` | `number [2..2]` | Yes | Dimensions in row, column and optional depth order. |
| `indices` | `number [1..256]` | Yes | One-based indices. |

**Output** · `rows number [1..∞]`, `cols number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ind2sub","arguments":{"dimensions":[2,3],"indices":[1,3,6]}}
```

**Result** · `structuredContent`

```json
{"rows":[1,1,2],"cols":[1,2,3]}
```

## octave.isindex

**Check positive integer indices against an upper bound**

GNU Octave 11.3.0 · [isindex](https://docs.octave.org/v11.3.0/Advanced-Indexing.html#index-isindex) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/utils.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `indices` | `number [1..256]` | Yes | One-based indices. |
| `n` | `integer [1..4096]` | Yes | Largest valid index. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isindex","arguments":{"indices":[1,2,1],"n":3}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.accumarray

**Sum values grouped by one-based indices**

GNU Octave 11.3.0 · [accumarray](https://docs.octave.org/v11.3.0/Accumulation.html#index-accumarray) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/accumarray.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `indices` | `number [1..256]` | Yes | Integer group indices from 1 to 256. |
| `values` | `number [1..256]` | Yes | Input values. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.accumarray","arguments":{"indices":[1,2,1],"values":[1,3,6]}}
```

**Result** · `structuredContent`

```json
{"value":[7,3]}
```

## octave.accumdim

**Sum matrix rows by one-based group index**

GNU Octave 11.3.0 · [accumdim](https://docs.octave.org/v11.3.0/Accumulation.html#index-accumdim) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/accumdim.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `indices` | `number [1..256]` | Yes | Integer group indices from 1 to 256. |
| `A` | `number [1..64] [1..64]` | Yes | Input matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.accumdim","arguments":{"indices":[1,2,1],"A":[[1,2],[3,4],[5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":[[6,8],[3,4]]}
```

## octave.common_size

**Expand a scalar to match a matrix**

GNU Octave 11.3.0 · [common_size](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-common_005fsize) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/common_size.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Input samples. |
| `A` | `number [1..64] [1..64]` | Yes | Input matrix. |

**Output** · `code number`, `expanded number [1..∞] [1..∞]`, `matrix number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.common_size","arguments":{"x":2,"A":[[1,4],[9,16]]}}
```

**Result** · `structuredContent`

```json
{"code":0,"expanded":[[2,2],[2,2]],"matrix":[[1,4],[9,16]]}
```

## octave.repelems

**Repeat selected elements using index and count rows**

GNU Octave 11.3.0 · [repelems](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-repelems) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Input samples. |
| `counts` | `number [1..64] [1..64]` | Yes | First row selects input positions, second row gives repeat counts from 1 to 64. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.repelems","arguments":{"x":[1,2,3],"counts":[[1,3],[2,1]]}}
```

**Result** · `structuredContent`

```json
{"value":[1,1,3]}
```

## octave.spconvert

**Construct a sparse matrix from row, column and value triples**

GNU Octave 11.3.0 · [spconvert](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-spconvert) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/spconvert.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `triplets` | `number [1..64] [1..64]` | Yes | Rows of one-based row and column indices up to 64 followed by the value. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.spconvert","arguments":{"triplets":[[1,1,1],[2,2,3]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0],[0,3]]}
```

## octave.bsxfun

**Apply a binary function by column broadcasting**

GNU Octave 11.3.0 · [bsxfun](https://docs.octave.org/v11.3.0/Broadcasting.html#index-bsxfun) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/bsxfun.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `operation` | `string` | Yes | Operation from the compiled list. `plus`, `minus`, `times`, `rdivide`, `max`, `min` |
| `A` | `number [1..64] [1..64]` | Yes | Input matrix. |
| `x` | `number [1..256]` | Yes | Input samples. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.bsxfun","arguments":{"operation":"plus","A":[[1,4],[9,16]],"x":[1,2]}}
```

**Result** · `structuredContent`

```json
{"value":[[2,5],[11,18]]}
```

## octave.arrayfun

**Apply a numerical function to every matrix element**

GNU Octave 11.3.0 · [arrayfun](https://docs.octave.org/v11.3.0/Function-Application.html#index-arrayfun) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/cellfun.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `operation` | `string` | Yes | Operation from the compiled list. `sqrt`, `sin`, `cos`, `exp`, `log`, `abs` |
| `A` | `number [1..64] [1..64]` | Yes | Input matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.arrayfun","arguments":{"operation":"sqrt","A":[[1,4],[9,16]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,2],[3,4]]}
```

## octave.spfun

**Apply a function only to nonzero entries**

GNU Octave 11.3.0 · [spfun](https://docs.octave.org/v11.3.0/Function-Application.html#index-spfun) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/spfun.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `operation` | `string` | Yes | Operation from the compiled list. `sqrt`, `sin`, `cos`, `exp`, `log`, `abs` |
| `A` | `number [1..64] [1..64]` | Yes | Input matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.spfun","arguments":{"operation":"sqrt","A":[[1,4],[9,16]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,2],[3,4]]}
```

## octave.cellfun

**Apply a function to each numeric cell of a matrix**

GNU Octave 11.3.0 · [cellfun](https://docs.octave.org/v11.3.0/Function-Application.html#index-cellfun) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/cellfun.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `operation` | `string` | Yes | Operation from the compiled list. `sqrt`, `sin`, `cos`, `exp`, `log`, `abs` |
| `A` | `number [1..64] [1..64]` | Yes | Input matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.cellfun","arguments":{"operation":"sqrt","A":[[1,4],[9,16]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,2],[3,4]]}
```

## octave.funm

**Evaluate a matrix function on a square matrix**

GNU Octave 11.3.0 · [funm](https://docs.octave.org/v11.3.0/Functions-of-a-Matrix.html#index-funm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/funm.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `operation` | `string` | Yes | Operation from the compiled list. `sqrt`, `sin`, `cos`, `exp`, `log` |
| `A` | `number [1..64] [1..64]` | Yes | Input matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.funm","arguments":{"operation":"sqrt","A":[[1,0],[0,4]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0],[0,2]]}
```

## octave.structfun

**Apply a numerical function to two named scalar fields**

GNU Octave 11.3.0 · [structfun](https://docs.octave.org/v11.3.0/Function-Application.html#index-structfun) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/structfun.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `operation` | `string` | Yes | Operation from the compiled list. `sqrt`, `sin`, `cos`, `exp`, `log`, `abs` |
| `a` | `number` | Yes | First operand. |
| `b` | `number` | Yes | Second operand. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.structfun","arguments":{"operation":"abs","a":-2,"b":3}}
```

**Result** · `structuredContent`

```json
{"value":[2,3]}
```

## octave.treelayout

**Calculate the coordinates of a rooted tree**

GNU Octave 11.3.0 · [treelayout](https://docs.octave.org/v11.3.0/Information.html#index-treelayout) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/treelayout.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `parents` | `number [1..64]` | Yes | Root zero first, then one-based indices of preceding parents. |

**Output** · `x number [1..∞]`, `y number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.treelayout","arguments":{"parents":[0,1,1]}}
```

**Result** · `structuredContent`

```json
{"x":[1.5,2,1],"y":[2,1,1]}
```

## octave.sizemax

**Return the maximum array index as a floating-point approximation**

GNU Octave 11.3.0 · [sizemax](https://docs.octave.org/v11.3.0/Matrices.html#index-sizemax) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/bitfcns.cc))

No arguments.

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.sizemax","arguments":{}}
```

**Result** · `structuredContent`

```json
{"value":9223372036854776000}
```
