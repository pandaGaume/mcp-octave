# Descriptive statistics

[Index](README.md) · [Français](../fr/descriptive-statistics.md)

[`mean`](#octavemean) · [`median`](#octavemedian) · [`range`](#octaverange) · [`iqr`](#octaveiqr) · [`mad`](#octavemad) · [`meansq`](#octavemeansq) · [`rms`](#octaverms) · [`std`](#octavestd) · [`var`](#octavevar) · [`skewness`](#octaveskewness) · [`kurtosis`](#octavekurtosis) · [`statistics`](#octavestatistics) · [`mode`](#octavemode) · [`bounds`](#octavebounds) · [`moment`](#octavemoment) · [`quantile`](#octavequantile) · [`prctile`](#octaveprctile)

## octave.mean

**Compute the arithmetic mean**

Divide the sum of the sample by its size.

GNU Octave 11.3.0 · [mean](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-mean) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/mean.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.mean","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":3}
```

## octave.median

**Find the median**

Return the middle value after sorting, averaging the middle pair for an even sample size.

GNU Octave 11.3.0 · [median](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-median) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/median.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.median","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":3}
```

## octave.range

**Compute the data range**

Subtract the minimum value from the maximum.

GNU Octave 11.3.0 · [range](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-range) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/range.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.range","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":4}
```

## octave.iqr

**Compute the interquartile range**

Subtract the first quartile from the third using Octave’s default quantile method.

GNU Octave 11.3.0 · [iqr](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-iqr) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/iqr.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.iqr","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":2.5}
```

## octave.mad

**Compute the mean absolute deviation**

Average the absolute differences from the arithmetic mean.

GNU Octave 11.3.0 · [mad](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-mad) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/mad.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.mad","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":1.2}
```

## octave.meansq

**Compute the mean square**

Return the arithmetic mean of the squared data.

GNU Octave 11.3.0 · [meansq](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-meansq) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/meansq.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.meansq","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":11}
```

## octave.rms

**Compute the root mean square**

Return the square root of the mean of the squared values.

GNU Octave 11.3.0 · [rms](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-rms) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/rms.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.rms","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":3.3166247903554}
```

## octave.std

**Compute the sample standard deviation**

Use the sample variance with divisor n - 1. A singleton has standard deviation zero.

GNU Octave 11.3.0 · [std](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-std) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/std.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.std","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":1.5811388300841898}
```

## octave.var

**Compute the sample variance**

Use divisor n - 1 for two or more values. A singleton has variance zero.

GNU Octave 11.3.0 · [var](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-var) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/var.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.var","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":2.5}
```

## octave.skewness

**Compute skewness**

Return the third standardized moment of a nonconstant sample without bias correction.

GNU Octave 11.3.0 · [skewness](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-skewness) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/skewness.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Yes | At least two observations with nonzero variance. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.skewness","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":0}
```

## octave.kurtosis

**Compute kurtosis**

Return the fourth standardized moment of a nonconstant sample without subtracting three.

GNU Octave 11.3.0 · [kurtosis](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-kurtosis) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/kurtosis.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Yes | At least two observations with nonzero variance. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.kurtosis","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":1.7}
```

## octave.statistics

**Summarize a sample**

For nonconstant data return the minimum, Q1, median, Q3, maximum, mean, standard deviation, skewness and kurtosis in that order. Quartiles use method 7.

GNU Octave 11.3.0 · [statistics](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-statistics) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/statistics.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Yes | At least two observations with nonzero variance. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.statistics","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":[1,2,3,4,5,3,1.5811388300841898,0,1.7]}
```

## octave.mode

**Find the most frequent value**

Return the smallest mode and its number of occurrences.

GNU Octave 11.3.0 · [mode](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-mode) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/mode.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number`, `count number`

**Example** · `tools/call`

```json
{"name":"octave.mode","arguments":{"x":[3,1,1,4,2]}}
```

**Result** · `structuredContent`

```json
{"value":1,"count":2}
```

## octave.bounds

**Find both extrema**

Return the minimum and maximum of the sample.

GNU Octave 11.3.0 · [bounds](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-bounds) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/bounds.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `min number`, `max number`

**Example** · `tools/call`

```json
{"name":"octave.bounds","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"min":1,"max":5}
```

## octave.moment

**Compute a central moment**

Average the k-th powers of deviations from the sample mean.

GNU Octave 11.3.0 · [moment](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-moment) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/moment.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |
| `k` | `integer [1..64]` | Yes | Positive integer moment order. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.moment","arguments":{"x":[1,2,3,4,5],"k":2}}
```

**Result** · `structuredContent`

```json
{"value":2}
```

## octave.quantile

**Estimate sample quantiles**

Evaluate sample quantiles at probabilities p by the default method 5, with knots at (k - 0.5) / n.

GNU Octave 11.3.0 · [quantile](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-quantile) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/quantile.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |
| `p` | `number [1..256]` | Yes | Probabilities from 0 to 1. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.quantile","arguments":{"x":[1,2,3,4,5],"p":[0.25,0.5,0.75]}}
```

**Result** · `structuredContent`

```json
{"value":[1.75,3,4.25]}
```

## octave.prctile

**Estimate sample percentiles**

Evaluate percentiles p using Octave’s default quantile interpolation.

GNU Octave 11.3.0 · [prctile](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-prctile) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/prctile.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |
| `p` | `number [1..256]` | Yes | Percentages from 0 to 100. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.prctile","arguments":{"x":[1,2,3,4,5],"p":[25,50,75]}}
```

**Result** · `structuredContent`

```json
{"value":[1.75,3,4.25]}
```
