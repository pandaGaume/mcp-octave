# Set operations and permutations

[Index](README.md) · [Français](../fr/set-operations-and-permutations.md)

[`unique`](#octaveunique) · [`uniquetol`](#octaveuniquetol) · [`union`](#octaveunion) · [`intersect`](#octaveintersect) · [`setdiff`](#octavesetdiff) · [`setxor`](#octavesetxor) · [`ismember`](#octaveismember) · [`ismembertol`](#octaveismembertol) · [`powerset`](#octavepowerset) · [`perms`](#octaveperms)

## octave.unique

**List distinct values**

Remove duplicates and return the remaining values in ascending order.

GNU Octave 11.3.0 · [unique](https://docs.octave.org/v11.3.0/Sets.html#index-unique) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/set/unique.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.unique","arguments":{"x":[3,1,1,4,2]}}
```

**Result** · `structuredContent`

```json
{"value":[1,2,3,4]}
```

## octave.uniquetol

**List distinct values within tolerance**

Group nearby values using a tolerance scaled by the largest absolute input value.

GNU Octave 11.3.0 · [uniquetol](https://docs.octave.org/v11.3.0/Sets.html#index-uniquetol) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/set/uniquetol.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |
| `tol` | `number` | Yes | Nonnegative relative tolerance. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.uniquetol","arguments":{"x":[1,1.0001,2],"tol":0.001}}
```

**Result** · `structuredContent`

```json
{"value":[1,2]}
```

## octave.union

**Find the union**

Return all distinct values present in either input, sorted in ascending order.

GNU Octave 11.3.0 · [union](https://docs.octave.org/v11.3.0/Set-Operations.html#index-union) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/set/union.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `number [1..1024]` | Yes | Elements of the first set. |
| `b` | `number [1..1024]` | Yes | Elements of the second set. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.union","arguments":{"a":[2,1,1],"b":[2,3]}}
```

**Result** · `structuredContent`

```json
{"value":[1,2,3]}
```

## octave.intersect

**Find the intersection**

Return the sorted common values without duplicates, or an empty vector for disjoint sets.

GNU Octave 11.3.0 · [intersect](https://docs.octave.org/v11.3.0/Set-Operations.html#index-intersect) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/set/intersect.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `number [1..1024]` | Yes | Elements of the first set. |
| `b` | `number [1..1024]` | Yes | Elements of the second set. |

**Output** · `value number[]`

**Example** · `tools/call`

```json
{"name":"octave.intersect","arguments":{"a":[2,1,1],"b":[2,3]}}
```

**Result** · `structuredContent`

```json
{"value":[2]}
```

## octave.setdiff

**Find the set difference**

Return the distinct values of a absent from b in ascending order.

GNU Octave 11.3.0 · [setdiff](https://docs.octave.org/v11.3.0/Set-Operations.html#index-setdiff) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/set/setdiff.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `number [1..1024]` | Yes | Elements of the first set. |
| `b` | `number [1..1024]` | Yes | Elements of the second set. |

**Output** · `value number[]`

**Example** · `tools/call`

```json
{"name":"octave.setdiff","arguments":{"a":[2,1,1],"b":[2,3]}}
```

**Result** · `structuredContent`

```json
{"value":[1]}
```

## octave.setxor

**Find the symmetric difference**

Return the sorted distinct values present in exactly one input.

GNU Octave 11.3.0 · [setxor](https://docs.octave.org/v11.3.0/Set-Operations.html#index-setxor) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/set/setxor.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `number [1..1024]` | Yes | Elements of the first set. |
| `b` | `number [1..1024]` | Yes | Elements of the second set. |

**Output** · `value number[]`

**Example** · `tools/call`

```json
{"name":"octave.setxor","arguments":{"a":[2,1,1],"b":[2,3]}}
```

**Result** · `structuredContent`

```json
{"value":[1,3]}
```

## octave.ismember

**Check set membership**

Return a numeric mask with 1 for each element of a present in b and 0 otherwise.

GNU Octave 11.3.0 · [ismember](https://docs.octave.org/v11.3.0/Set-Operations.html#index-ismember) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/set/ismember.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `number [1..1024]` | Yes | Elements of the first set. |
| `b` | `number [1..1024]` | Yes | Elements of the second set. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ismember","arguments":{"a":[1,2,3],"b":[1,3]}}
```

**Result** · `structuredContent`

```json
{"value":[1,0,1]}
```

## octave.ismembertol

**Check set membership within tolerance**

Return a 0/1 membership mask using a tolerance scaled by the largest absolute value across both inputs.

GNU Octave 11.3.0 · [ismembertol](https://docs.octave.org/v11.3.0/Set-Operations.html#index-ismembertol) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/set/ismembertol.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `number [1..512]` | Yes | Elements of the first set. |
| `b` | `number [1..512]` | Yes | Elements of the second set. |
| `tol` | `number` | Yes | Positive relative tolerance. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ismembertol","arguments":{"a":[1,2,3],"b":[1.0001,3],"tol":0.001}}
```

**Result** · `structuredContent`

```json
{"value":[1,0,1]}
```

## octave.powerset

**Enumerate all subsets**

Remove duplicates and enumerate all subsets, including the empty vector. Rows can have different lengths.

GNU Octave 11.3.0 · [powerset](https://docs.octave.org/v11.3.0/Set-Operations.html#index-powerset) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/set/powerset.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `number [1..8]` | Yes | Up to eight values defining the set. |

**Output** · `value number[][]`

**Example** · `tools/call`

```json
{"name":"octave.powerset","arguments":{"a":[1,2]}}
```

**Result** · `structuredContent`

```json
{"value":[[],[1],[2],[1,2]]}
```

## octave.perms

**Enumerate permutations**

Return one row per permutation. Repeated inputs can produce identical rows.

GNU Octave 11.3.0 · [perms](https://docs.octave.org/v11.3.0/Basic-Statistical-Functions.html#index-perms) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/perms.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..5]` | Yes | Up to five values to permute. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.perms","arguments":{"x":[1,2,3]}}
```

**Result** · `structuredContent`

```json
{"value":[[3,2,1],[3,1,2],[2,3,1],[2,1,3],[1,3,2],[1,2,3]]}
```
