# Vector operations and matrix arithmetic

[Index](README.md) · [Français](../fr/vector-operations-and-matrix-arithmetic.md)

[`dot`](#octavedot) · [`cross`](#octavecross) · [`mtimes`](#octavemtimes) · [`mldivide`](#octavemldivide) · [`mrdivide`](#octavemrdivide) · [`mpower`](#octavempower) · [`transpose`](#octavetranspose) · [`ctranspose`](#octavectranspose) · [`pagetranspose`](#octavepagetranspose) · [`pagectranspose`](#octavepagectranspose)

## octave.dot

**Dot product**

Compute the Euclidean scalar product of two real vectors.

GNU Octave 11.3.0 · [dot](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-dot) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/dot.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Yes | Input vector. |
| `y` | `number [1..64]` | Yes | Second vector of the same length. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.dot","arguments":{"x":[1,2,3],"y":[4,5,6]}}
```

**Result** · `structuredContent`

```json
{"value":32}
```

## octave.cross

**Cross product**

Compute the oriented cross product of two three-dimensional vectors.

GNU Octave 11.3.0 · [cross](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-cross) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/cross.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [3..3]` | Yes | Input vector. |
| `y` | `number [3..3]` | Yes | Second vector of the same length. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.cross","arguments":{"x":[1,2,3],"y":[4,5,6]}}
```

**Result** · `structuredContent`

```json
{"value":[-3,6,-3]}
```

## octave.mtimes

**Matrix product**

Compute A times B. Inner dimensions must match unless one argument is scalar.

GNU Octave 11.3.0 · [mtimes](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-mtimes) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `B` | `number [1..64] [1..64]` | Yes | Second real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.mtimes","arguments":{"A":[[2,1],[1,2]],"B":[[1,2],[3,4]]}}
```

**Result** · `structuredContent`

```json
{"value":[[5,8],[7,10]]}
```

## octave.mldivide

**Left matrix division**

Solve A X = B for one or more right-hand sides, in the least-squares sense when needed.

GNU Octave 11.3.0 · [mldivide](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-mldivide) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `B` | `number [1..64] [1..64]` | Yes | Second real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.mldivide","arguments":{"A":[[2,1],[1,2]],"B":[[1,2],[3,4]]}}
```

**Result** · `structuredContent`

```json
{"value":[[-0.33333333333333337,-1.570092458683775e-16],[1.666666666666667,2.0000000000000004]]}
```

## octave.mrdivide

**Right matrix division**

Solve X B = A with compatible column counts. Use least squares if needed.

GNU Octave 11.3.0 · [mrdivide](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-mrdivide) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `B` | `number [1..64] [1..64]` | Yes | Second real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.mrdivide","arguments":{"A":[[2,1],[1,2]],"B":[[1,2],[3,4]]}}
```

**Result** · `structuredContent`

```json
{"value":[[-2.5,1.5],[1,0]]}
```

## octave.mpower

**Integer matrix power**

Raise a square matrix to integer power k. Negative powers require an inverse.

GNU Octave 11.3.0 · [mpower](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-mpower) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `k` | `integer [-256..256]` | Yes | Integer exponent. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.mpower","arguments":{"A":[[2,1],[1,2]],"k":2}}
```

**Result** · `structuredContent`

```json
{"value":[[5,4],[4,5]]}
```

## octave.transpose

**Transpose**

Exchange rows and columns.

GNU Octave 11.3.0 · [transpose](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-transpose-2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.transpose","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,4],[2,5],[3,6]]}
```

## octave.ctranspose

**Conjugate transpose**

Transpose and conjugate. For real data the result equals transpose.

GNU Octave 11.3.0 · [ctranspose](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-ctranspose) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ctranspose","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,4],[2,5],[3,6]]}
```

## octave.pagetranspose

**Page transpose**

Transpose the single two-dimensional page supplied by MCP.

GNU Octave 11.3.0 · [pagetranspose](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-pagetranspose) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/pagetranspose.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.pagetranspose","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,4],[2,5],[3,6]]}
```

## octave.pagectranspose

**Conjugate page transpose**

Conjugate-transpose the single real matrix page.

GNU Octave 11.3.0 · [pagectranspose](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-pagectranspose) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/pagectranspose.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.pagectranspose","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,4],[2,5],[3,6]]}
```
