# Ordering and searches

[Index](README.md) · [Français](../fr/ordering-and-searches.md)

[`sort`](#octavesort) · [`sortrows`](#octavesortrows) · [`issorted`](#octaveissorted) · [`isuniform`](#octaveisuniform) · [`nth_element`](#octaventh_element) · [`lookup`](#octavelookup)

## octave.sort

**Sort a vector**

Return values in ascending order and the corresponding one-based source indices.

GNU Octave 11.3.0 · [sort](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-sort) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number [1..∞]`, `index number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.sort","arguments":{"x":[3,1,1,4,2]}}
```

**Result** · `structuredContent`

```json
{"value":[1,1,2,3,4],"index":[2,3,5,1,4]}
```

## octave.sortrows

**Sort rows lexicographically**

Sort rows by the first column, breaking ties with successive columns. Return the original one-based row indices.

GNU Octave 11.3.0 · [sortrows](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-sortrows) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/sortrows.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Rows to sort. |

**Output** · `value number [1..∞] [1..∞]`, `index number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.sortrows","arguments":{"A":[[2,1],[1,2],[1,1]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,1],[1,2],[2,1]],"index":[3,2,1]}
```

## octave.issorted

**Check ascending order**

Test whether x is nondecreasing. Ties are allowed.

GNU Octave 11.3.0 · [issorted](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-issorted) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.issorted","arguments":{"x":[1,1,2]}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.isuniform

**Check uniform spacing**

Test whether consecutive differences are equal within Octave’s numerical tolerance.

GNU Octave 11.3.0 · [isuniform](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isuniform) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/isuniform.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isuniform","arguments":{"x":[1,3,5]}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.nth_element

**Select an order statistic**

Return the n-th smallest value without requiring a full sort.

GNU Octave 11.3.0 · [nth_element](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-nth_005felement) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |
| `n` | `integer [1..1024]` | Yes | One-based rank, no greater than the sample size. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.nth_element","arguments":{"x":[3,1,1,4,2],"n":3}}
```

**Result** · `structuredContent`

```json
{"value":2}
```

## octave.lookup

**Locate intervals in a sorted table**

For an increasing table, return the last index with table(i) <= x for each query, or 0 below the first entry.

GNU Octave 11.3.0 · [lookup](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-lookup) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/lookup.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `table` | `number [1..1024]` | Yes | Ascending breakpoints. |
| `x` | `number [1..1024]` | Yes | Values to locate. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.lookup","arguments":{"table":[1,3,5],"x":[0,2,3,6]}}
```

**Result** · `structuredContent`

```json
{"value":[0,1,2,3]}
```
