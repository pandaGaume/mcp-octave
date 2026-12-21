# Rearranging matrices

[Index](README.md) · [Français](../fr/rearranging-matrices.md)

[`fliplr`](#octavefliplr) · [`flipud`](#octaveflipud) · [`flip`](#octaveflip) · [`rot90`](#octaverot90) · [`rotdim`](#octaverotdim) · [`cat`](#octavecat) · [`horzcat`](#octavehorzcat) · [`vertcat`](#octavevertcat) · [`permute`](#octavepermute) · [`ipermute`](#octaveipermute) · [`reshape`](#octavereshape) · [`resize`](#octaveresize) · [`circshift`](#octavecircshift) · [`shiftdim`](#octaveshiftdim) · [`tril`](#octavetril) · [`triu`](#octavetriu) · [`vec`](#octavevec) · [`vech`](#octavevech) · [`prepad`](#octaveprepad) · [`postpad`](#octavepostpad) · [`diag`](#octavediag) · [`blkdiag`](#octaveblkdiag) · [`find`](#octavefind)

## octave.fliplr

**Reverse columns**

Reverse the column order without reordering rows.

GNU Octave 11.3.0 · [fliplr](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-fliplr) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/fliplr.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.fliplr","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":[[3,2,1],[6,5,4]]}
```

## octave.flipud

**Reverse rows**

Reverse the row order without reordering columns.

GNU Octave 11.3.0 · [flipud](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-flipud) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/flipud.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.flipud","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":[[4,5,6],[1,2,3]]}
```

## octave.flip

**Reverse along an axis**

Reverse the entries along dimension 1 or 2.

GNU Octave 11.3.0 · [flip](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-flip) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/flip.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `dim` | `integer [1..2]` | Yes | Dimension 1 for columns or 2 for rows. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.flip","arguments":{"A":[[1,2,3],[4,5,6]],"dim":1}}
```

**Result** · `structuredContent`

```json
{"value":[[4,5,6],[1,2,3]]}
```

## octave.rot90

**Rotate by quarter turns**

Rotate through k counterclockwise quarter turns. Negative k rotates clockwise.

GNU Octave 11.3.0 · [rot90](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-rot90) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/rot90.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `k` | `integer [-256..256]` | Yes | Integer shift or offset. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.rot90","arguments":{"A":[[1,2,3],[4,5,6]],"k":1}}
```

**Result** · `structuredContent`

```json
{"value":[[3,6],[2,5],[1,4]]}
```

## octave.rotdim

**Rotate the matrix plane**

Rotate a two-dimensional array by k quarter turns counterclockwise.

GNU Octave 11.3.0 · [rotdim](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-rotdim) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/rotdim.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `k` | `integer [-256..256]` | Yes | Integer shift or offset. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.rotdim","arguments":{"A":[[1,2,3],[4,5,6]],"k":-1}}
```

**Result** · `structuredContent`

```json
{"value":[[4,1],[5,2],[6,3]]}
```

## octave.cat

**Concatenate by dimension**

Stack matrices vertically for dimension 1 or horizontally for 2. Other dimensions must match.

GNU Octave 11.3.0 · [cat](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-cat) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `dim` | `integer [1..2]` | Yes | Dimension 1 for columns or 2 for rows. |
| `A` | `number [1..32] [1..32]` | Yes | Input real matrix. |
| `B` | `number [1..32] [1..32]` | Yes | Second real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.cat","arguments":{"dim":1,"A":[[2,1],[1,2]],"B":[[1,2],[3,4]]}}
```

**Result** · `structuredContent`

```json
{"value":[[2,1],[1,2],[1,2],[3,4]]}
```

## octave.horzcat

**Horizontal concatenation**

Place B to the right of A. Both must have the same row count.

GNU Octave 11.3.0 · [horzcat](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-horzcat) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Yes | Input real matrix. |
| `B` | `number [1..32] [1..32]` | Yes | Second real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.horzcat","arguments":{"A":[[2,1],[1,2]],"B":[[1,2],[3,4]]}}
```

**Result** · `structuredContent`

```json
{"value":[[2,1,1,2],[1,2,3,4]]}
```

## octave.vertcat

**Vertical concatenation**

Place B below A. Both must have the same column count.

GNU Octave 11.3.0 · [vertcat](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-vertcat) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Yes | Input real matrix. |
| `B` | `number [1..32] [1..32]` | Yes | Second real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.vertcat","arguments":{"A":[[2,1],[1,2]],"B":[[1,2],[3,4]]}}
```

**Result** · `structuredContent`

```json
{"value":[[2,1],[1,2],[1,2],[3,4]]}
```

## octave.permute

**Permute dimensions**

Use [1,2] to retain the matrix or [2,1] to swap rows and columns.

GNU Octave 11.3.0 · [permute](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-permute) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `axes` | `number [2..2]` | Yes | Permutation of axes 1 and 2. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.permute","arguments":{"A":[[1,2,3],[4,5,6]],"axes":[2,1]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,4],[2,5],[3,6]]}
```

## octave.ipermute

**Undo an axis permutation**

Use [1,2] to retain the matrix or [2,1] to swap rows and columns.

GNU Octave 11.3.0 · [ipermute](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-ipermute) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `axes` | `number [2..2]` | Yes | Permutation of axes 1 and 2. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ipermute","arguments":{"A":[[1,2,3],[4,5,6]],"axes":[2,1]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,4],[2,5],[3,6]]}
```

## octave.reshape

**Reshape by columns**

Preserve the column-major sequence. The new shape must preserve the element count.

GNU Octave 11.3.0 · [reshape](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-reshape) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `r` | `integer [1..64]` | Yes | Number of rows. |
| `c` | `integer [1..64]` | Yes | Number of columns. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.reshape","arguments":{"A":[[1,2,3],[4,5,6]],"r":3,"c":2}}
```

**Result** · `structuredContent`

```json
{"value":[[1,5],[4,3],[2,6]]}
```

## octave.resize

**Resize a matrix**

Keep the upper-left overlap, discard excess entries and fill new cells with zeros.

GNU Octave 11.3.0 · [resize](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-resize) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `r` | `integer [1..64]` | Yes | Number of rows. |
| `c` | `integer [1..64]` | Yes | Number of columns. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.resize","arguments":{"A":[[2,1],[1,2]],"r":2,"c":3}}
```

**Result** · `structuredContent`

```json
{"value":[[2,1,0],[1,2,0]]}
```

## octave.circshift

**Circular shift**

Wrap entries by k positions along the selected dimension.

GNU Octave 11.3.0 · [circshift](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-circshift) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/circshift.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `k` | `integer [-256..256]` | Yes | Integer shift or offset. |
| `dim` | `integer [1..2]` | Yes | Dimension 1 for columns or 2 for rows. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.circshift","arguments":{"A":[[1,2,3],[4,5,6]],"k":1,"dim":1}}
```

**Result** · `structuredContent`

```json
{"value":[[4,5,6],[1,2,3]]}
```

## octave.shiftdim

**Shift dimensions**

Shift dimensions left by zero or one position while retaining a matrix.

GNU Octave 11.3.0 · [shiftdim](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-shiftdim) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/shiftdim.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `k` | `integer [0..1]` | Yes | Integer shift or offset. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.shiftdim","arguments":{"A":[[1,2,3],[4,5,6]],"k":1}}
```

**Result** · `structuredContent`

```json
{"value":[[1,4],[2,5],[3,6]]}
```

## octave.tril

**Lower triangle**

Keep entries on and below the main diagonal and zero the rest.

GNU Octave 11.3.0 · [tril](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-tril) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/tril.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.tril","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0,0],[4,5,0]]}
```

## octave.triu

**Upper triangle**

Keep entries on and above the main diagonal and zero the rest.

GNU Octave 11.3.0 · [triu](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-triu) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/tril.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.triu","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,2,3],[0,5,6]]}
```

## octave.vec

**Stack columns**

Flatten A into a vector in column-major order.

GNU Octave 11.3.0 · [vec](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-vec) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.vec","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":[1,4,2,5,3,6]}
```

## octave.vech

**Stack the lower triangle**

Stack the lower triangle of a square matrix column by column, including the diagonal.

GNU Octave 11.3.0 · [vech](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-vech) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/vech.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.vech","arguments":{"A":[[1,2,3],[4,5,6],[7,8,9]]}}
```

**Result** · `structuredContent`

```json
{"value":[1,4,7,5,8,9]}
```

## octave.prepad

**Pad on the left**

Pad with zeros or trim on the left to reach the specified vector length.

GNU Octave 11.3.0 · [prepad](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-prepad) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/prepad.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Yes | Input vector. |
| `t` | `integer [1..256]` | Yes | Target number of samples. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.prepad","arguments":{"x":[1,2,3],"t":5}}
```

**Result** · `structuredContent`

```json
{"value":[0,0,1,2,3]}
```

## octave.postpad

**Pad on the right**

Pad with zeros or trim on the right to reach the specified vector length.

GNU Octave 11.3.0 · [postpad](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-postpad) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/postpad.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Yes | Input vector. |
| `t` | `integer [1..256]` | Yes | Target number of samples. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.postpad","arguments":{"x":[1,2,3],"t":5}}
```

**Result** · `structuredContent`

```json
{"value":[1,2,3,0,0]}
```

## octave.diag

**Construct or extract a diagonal**

Build a diagonal matrix from a row or column vector. Otherwise return the main diagonal as a column matrix.

GNU Octave 11.3.0 · [diag](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-diag) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.diag","arguments":{"A":[[2,3,4]]}}
```

**Result** · `structuredContent`

```json
{"value":[[2,0,0],[0,3,0],[0,0,4]]}
```

## octave.blkdiag

**Block diagonal matrix**

Place A and B on the block diagonal and fill the remaining entries with zeros.

GNU Octave 11.3.0 · [blkdiag](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-blkdiag) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/blkdiag.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Yes | Input real matrix. |
| `B` | `number [1..32] [1..32]` | Yes | Second real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.blkdiag","arguments":{"A":[[2,1],[1,2]],"B":[[1,2],[3,4]]}}
```

**Result** · `structuredContent`

```json
{"value":[[2,1,0,0],[1,2,0,0],[0,0,1,2],[0,0,3,4]]}
```

## octave.find

**Find nonzero entries**

Return one-based linear indices in column-major order. All-zero matrices yield an empty vector.

GNU Octave 11.3.0 · [find](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-find) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/find.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number[]`

**Example** · `tools/call`

```json
{"name":"octave.find","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":[1,4]}
```
