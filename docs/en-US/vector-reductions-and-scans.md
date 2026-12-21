# Vector reductions and scans

[Index](README.md) · [Français](../fr/vector-reductions-and-scans.md)

[`sum`](#octavesum) · [`prod`](#octaveprod) · [`sumsq`](#octavesumsq) · [`cumsum`](#octavecumsum) · [`cumprod`](#octavecumprod) · [`diff`](#octavediff) · [`min`](#octavemin) · [`max`](#octavemax) · [`cummin`](#octavecummin) · [`cummax`](#octavecummax) · [`any`](#octaveany) · [`all`](#octaveall)

## octave.sum

**Sum a vector**

Add all entries of x.

GNU Octave 11.3.0 · [sum](https://docs.octave.org/v11.3.0/Sums-and-Products.html#index-sum) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.sum","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":15}
```

## octave.prod

**Multiply vector entries**

Multiply all entries of x.

GNU Octave 11.3.0 · [prod](https://docs.octave.org/v11.3.0/Sums-and-Products.html#index-prod) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.prod","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":120}
```

## octave.sumsq

**Sum squared values**

Add the squares of all real entries of x.

GNU Octave 11.3.0 · [sumsq](https://docs.octave.org/v11.3.0/Sums-and-Products.html#index-sumsq) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.sumsq","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":55}
```

## octave.cumsum

**Compute cumulative sums**

Return the running sum through each sample.

GNU Octave 11.3.0 · [cumsum](https://docs.octave.org/v11.3.0/Sums-and-Products.html#index-cumsum) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.cumsum","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":[1,3,6,10,15]}
```

## octave.cumprod

**Compute cumulative products**

Return the running product through each sample.

GNU Octave 11.3.0 · [cumprod](https://docs.octave.org/v11.3.0/Sums-and-Products.html#index-cumprod) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.cumprod","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":[1,2,6,24,120]}
```

## octave.diff

**Compute successive differences**

Subtract each entry from the next. The result has one fewer entry than the input.

GNU Octave 11.3.0 · [diff](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-diff) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number[]`

**Example** · `tools/call`

```json
{"name":"octave.diff","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":[1,1,1,1]}
```

## octave.min

**Find the minimum**

Return the smallest value and its first one-based index.

GNU Octave 11.3.0 · [min](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-min) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/max.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number`, `index number`

**Example** · `tools/call`

```json
{"name":"octave.min","arguments":{"x":[3,1,1,4,2]}}
```

**Result** · `structuredContent`

```json
{"value":1,"index":2}
```

## octave.max

**Find the maximum**

Return the largest value and its first one-based index.

GNU Octave 11.3.0 · [max](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-max) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/max.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number`, `index number`

**Example** · `tools/call`

```json
{"name":"octave.max","arguments":{"x":[3,1,1,4,2]}}
```

**Result** · `structuredContent`

```json
{"value":4,"index":4}
```

## octave.cummin

**Find running minima**

For each prefix return the minimum and its first one-based index.

GNU Octave 11.3.0 · [cummin](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-cummin) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/max.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number [1..∞]`, `index number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.cummin","arguments":{"x":[3,1,1,4,2]}}
```

**Result** · `structuredContent`

```json
{"value":[3,1,1,1,1],"index":[1,2,2,2,2]}
```

## octave.cummax

**Find running maxima**

For each prefix return the maximum and its first one-based index.

GNU Octave 11.3.0 · [cummax](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-cummax) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/max.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number [1..∞]`, `index number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.cummax","arguments":{"x":[3,1,1,4,2]}}
```

**Result** · `structuredContent`

```json
{"value":[3,3,3,4,4],"index":[1,1,1,4,4]}
```

## octave.any

**Test for any nonzero value**

Return true if at least one entry is nonzero.

GNU Octave 11.3.0 · [any](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-any) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.any","arguments":{"x":[0,1,0]}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.all

**Test that every value is nonzero**

Return true only if every entry is nonzero.

GNU Octave 11.3.0 · [all](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-all) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.all","arguments":{"x":[1,0,1]}}
```

**Result** · `structuredContent`

```json
{"value":false}
```
