# Dimensions and matrix predicates

[Index](README.md) · [Français](../fr/dimensions-and-matrix-predicates.md)

[`rows`](#octaverows) · [`columns`](#octavecolumns) · [`size`](#octavesize) · [`length`](#octavelength) · [`numel`](#octavenumel) · [`size_equal`](#octavesize_equal) · [`issquare`](#octaveissquare) · [`isrow`](#octaveisrow) · [`iscolumn`](#octaveiscolumn) · [`isvector`](#octaveisvector) · [`isscalar`](#octaveisscalar) · [`issymmetric`](#octaveissymmetric) · [`ishermitian`](#octaveishermitian) · [`isdefinite`](#octaveisdefinite) · [`isbanded`](#octaveisbanded) · [`isdiag`](#octaveisdiag) · [`istril`](#octaveistril) · [`istriu`](#octaveistriu) · [`height`](#octaveheight) · [`width`](#octavewidth) · [`ndims`](#octavendims) · [`ismatrix`](#octaveismatrix) · [`isempty`](#octaveisempty) · [`sizeof`](#octavesizeof) · [`squeeze`](#octavesqueeze)

## octave.rows

**Row count**

Return the number of rows in A.

GNU Octave 11.3.0 · [rows](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-rows) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.rows","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":2}
```

## octave.columns

**Column count**

Return the number of columns in A.

GNU Octave 11.3.0 · [columns](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-columns) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.columns","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":3}
```

## octave.size

**Matrix shape**

Return [rows, columns] for the input matrix.

GNU Octave 11.3.0 · [size](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-size) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.size","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":[2,3]}
```

## octave.length

**Largest dimension**

Return the larger of the row and column counts.

GNU Octave 11.3.0 · [length](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-length) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.length","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":3}
```

## octave.numel

**Element count**

Count every matrix entry, including zeros.

GNU Octave 11.3.0 · [numel](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-numel) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.numel","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":6}
```

## octave.size_equal

**Compare shapes**

Check whether A and B have identical dimensions.

GNU Octave 11.3.0 · [size_equal](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-size_005fequal) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `B` | `number [1..64] [1..64]` | Yes | Second real matrix. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.size_equal","arguments":{"A":[[1,2,3],[4,5,6]],"B":[[1,2],[3,4]]}}
```

**Result** · `structuredContent`

```json
{"value":false}
```

## octave.issquare

**Square matrix test**

Check whether the row and column counts match.

GNU Octave 11.3.0 · [issquare](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-issquare) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.issquare","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":false}
```

## octave.isrow

**Row vector test**

Check whether A has exactly one row.

GNU Octave 11.3.0 · [isrow](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isrow) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isrow","arguments":{"A":[[2,1]]}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.iscolumn

**Column vector test**

Check whether A has exactly one column.

GNU Octave 11.3.0 · [iscolumn](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-iscolumn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.iscolumn","arguments":{"A":[[2],[1]]}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.isvector

**Vector test**

Check whether A has a single row or a single column.

GNU Octave 11.3.0 · [isvector](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isvector) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isvector","arguments":{"A":[[1,2],[3,4]]}}
```

**Result** · `structuredContent`

```json
{"value":false}
```

## octave.isscalar

**Scalar shape test**

Check whether A has exactly one entry.

GNU Octave 11.3.0 · [isscalar](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isscalar) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isscalar","arguments":{"A":[[6]]}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.issymmetric

**Symmetry test**

Check exact equality with the transpose.

GNU Octave 11.3.0 · [issymmetric](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-issymmetric) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/issymmetric.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.issymmetric","arguments":{"A":[[2,1],[1,2]]}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.ishermitian

**Hermitian matrix test**

For real inputs, check exact symmetry.

GNU Octave 11.3.0 · [ishermitian](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-ishermitian) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/ishermitian.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.ishermitian","arguments":{"A":[[1,2],[3,4]]}}
```

**Result** · `structuredContent`

```json
{"value":false}
```

## octave.isdefinite

**Positive definiteness test**

Check positive definiteness of a real symmetric matrix using Octave’s default tolerance.

GNU Octave 11.3.0 · [isdefinite](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isdefinite) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/isdefinite.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isdefinite","arguments":{"A":[[2,1],[1,2]]}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.isbanded

**Band structure test**

Check for zeros outside the specified lower and upper bands.

GNU Octave 11.3.0 · [isbanded](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isbanded) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/isbanded.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `lower` | `integer [0..64]` | Yes | Allowed subdiagonals. |
| `upper` | `integer [0..64]` | Yes | Allowed superdiagonals. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isbanded","arguments":{"A":[[2,1],[1,2]],"lower":1,"upper":0}}
```

**Result** · `structuredContent`

```json
{"value":false}
```

## octave.isdiag

**Diagonal matrix test**

Check that all off-diagonal entries are zero.

GNU Octave 11.3.0 · [isdiag](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isdiag) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/isdiag.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isdiag","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.istril

**Lower triangular test**

Check that entries above the main diagonal are zero.

GNU Octave 11.3.0 · [istril](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-istril) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/istril.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.istril","arguments":{"A":[[1,0],[2,3]]}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.istriu

**Upper triangular test**

Check that entries below the main diagonal are zero.

GNU Octave 11.3.0 · [istriu](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-istriu) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/istriu.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.istriu","arguments":{"A":[[1,2],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.height

**Matrix height**

Return the row count, equivalent to rows.

GNU Octave 11.3.0 · [height](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-height) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.height","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":2}
```

## octave.width

**Matrix width**

Return the column count, equivalent to columns.

GNU Octave 11.3.0 · [width](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-width) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.width","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":3}
```

## octave.ndims

**Number of dimensions**

Report the dimensionality. The matrix interface always uses two dimensions.

GNU Octave 11.3.0 · [ndims](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-ndims) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.ndims","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":2}
```

## octave.ismatrix

**Matrix shape check**

Verify the two-dimensional shape, including vectors and singletons.

GNU Octave 11.3.0 · [ismatrix](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-ismatrix) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.ismatrix","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.isempty

**Empty matrix test**

Detect any zero-length axis. The MCP input must already be nonempty.

GNU Octave 11.3.0 · [isempty](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-isempty) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isempty","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":false}
```

## octave.sizeof

**Matrix storage size**

Report the number of bytes Octave uses for the matrix data.

GNU Octave 11.3.0 · [sizeof](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-sizeof) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.sizeof","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":48}
```

## octave.squeeze

**Remove singleton dimensions**

Remove redundant singleton dimensions while retaining Octave’s two-dimensional minimum.

GNU Octave 11.3.0 · [squeeze](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-squeeze) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.squeeze","arguments":{"A":[[1],[2]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1],[2]]}
```
