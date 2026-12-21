# Discrete and empirical distributions

[Index](README.md) · [Français](../fr/discrete-and-empirical-distributions.md)

[`discrete_pdf`](#octavediscrete_pdf) · [`discrete_cdf`](#octavediscrete_cdf) · [`discrete_inv`](#octavediscrete_inv) · [`empirical_pdf`](#octaveempirical_pdf) · [`empirical_cdf`](#octaveempirical_cdf) · [`empirical_inv`](#octaveempirical_inv)

## octave.discrete_pdf

**Evaluate discrete probability masses**

Return P(X = x) for each query. Weights are normalized by their sum.

GNU Octave 11.3.0 · [discrete_pdf](https://docs.octave.org/v11.3.0/Distributions.html#index-discrete_005fpdf) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/discrete_pdf.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Query values. |
| `v` | `number [1..1024]` | Yes | Support values in the same order as the weights. |
| `p` | `number [1..1024]` | Yes | One nonnegative weight per support value, with positive sum. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.discrete_pdf","arguments":{"x":[0,1,2,3],"v":[1,2,3],"p":[2,1,1]}}
```

**Result** · `structuredContent`

```json
{"value":[0,0.5,0.25,0.25]}
```

## octave.discrete_cdf

**Evaluate a discrete cumulative distribution**

Return P(X <= x) for each query. Weights are normalized by their sum.

GNU Octave 11.3.0 · [discrete_cdf](https://docs.octave.org/v11.3.0/Distributions.html#index-discrete_005fcdf) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/discrete_cdf.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Query values. |
| `v` | `number [1..1024]` | Yes | Support values in the same order as the weights. |
| `p` | `number [1..1024]` | Yes | One nonnegative weight per support value, with positive sum. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.discrete_cdf","arguments":{"x":[0,1,2,3],"v":[1,2,3],"p":[2,1,1]}}
```

**Result** · `structuredContent`

```json
{"value":[0,0.5,0.75,1]}
```

## octave.discrete_inv

**Evaluate discrete quantiles**

Return the generalized inverse of the cumulative distribution for each probability. Weights are normalized by their sum.

GNU Octave 11.3.0 · [discrete_inv](https://docs.octave.org/v11.3.0/Distributions.html#index-discrete_005finv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/discrete_inv.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Probabilities from 0 to 1. |
| `v` | `number [1..1024]` | Yes | Support values in the same order as the weights. |
| `p` | `number [1..1024]` | Yes | One nonnegative weight per support value, with positive sum. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.discrete_inv","arguments":{"x":[0,0.5,0.75,1],"v":[1,2,3],"p":[2,1,1]}}
```

**Result** · `structuredContent`

```json
{"value":[1,1,2,3]}
```

## octave.empirical_pdf

**Evaluate empirical probability masses**

Return P(X = x) for each query. Each observation has equal weight.

GNU Octave 11.3.0 · [empirical_pdf](https://docs.octave.org/v11.3.0/Distributions.html#index-empirical_005fpdf) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/empirical_pdf.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Query values. |
| `data` | `number [1..1024]` | Yes | Observed sample, retaining duplicates. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.empirical_pdf","arguments":{"x":[0,1,2,3],"data":[1,1,2,3]}}
```

**Result** · `structuredContent`

```json
{"value":[0,0.5,0.25,0.25]}
```

## octave.empirical_cdf

**Evaluate an empirical cumulative distribution**

Return P(X <= x) for each query. Each observation has equal weight.

GNU Octave 11.3.0 · [empirical_cdf](https://docs.octave.org/v11.3.0/Distributions.html#index-empirical_005fcdf) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/empirical_cdf.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Query values. |
| `data` | `number [1..1024]` | Yes | Observed sample, retaining duplicates. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.empirical_cdf","arguments":{"x":[0,1,2,3],"data":[1,1,2,3]}}
```

**Result** · `structuredContent`

```json
{"value":[0,0.5,0.75,1]}
```

## octave.empirical_inv

**Evaluate empirical quantiles**

Return the generalized inverse of the cumulative distribution for each probability. Each observation has equal weight.

GNU Octave 11.3.0 · [empirical_inv](https://docs.octave.org/v11.3.0/Distributions.html#index-empirical_005finv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/empirical_inv.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Probabilities from 0 to 1. |
| `data` | `number [1..1024]` | Yes | Observed sample, retaining duplicates. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.empirical_inv","arguments":{"x":[0,0.5,0.75,1],"data":[1,1,2,3]}}
```

**Result** · `structuredContent`

```json
{"value":[1,1,2,3]}
```
