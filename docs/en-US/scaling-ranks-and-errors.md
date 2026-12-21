# Scaling, ranks and errors

[Index](README.md) · [Français](../fr/scaling-ranks-and-errors.md)

[`center`](#octavecenter) · [`zscore`](#octavezscore) · [`normalize`](#octavenormalize) · [`rescale`](#octaverescale) · [`histc`](#octavehistc) · [`ranks`](#octaveranks) · [`run_count`](#octaverun_count) · [`runlength`](#octaverunlength) · [`rmse`](#octavermse) · [`mape`](#octavemape)

## octave.center

**Center a sample**

Subtract the arithmetic mean from each value.

GNU Octave 11.3.0 · [center](https://docs.octave.org/v11.3.0/Basic-Statistical-Functions.html#index-center) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/center.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.center","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":[-2,-1,0,1,2]}
```

## octave.zscore

**Standardize a sample**

Subtract the mean and divide by the sample standard deviation. Constant samples give zeros.

GNU Octave 11.3.0 · [zscore](https://docs.octave.org/v11.3.0/Basic-Statistical-Functions.html#index-zscore) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/zscore.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.zscore","arguments":{"x":[1,2,3]}}
```

**Result** · `structuredContent`

```json
{"value":[-1,0,1]}
```

## octave.normalize

**Compute normalized data and scaling factors**

Use the default z-score transformation and return the center and scale alongside the normalized values.

GNU Octave 11.3.0 · [normalize](https://docs.octave.org/v11.3.0/Basic-Statistical-Functions.html#index-normalize) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/normalize.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number [1..∞]`, `center number`, `scale number`

**Example** · `tools/call`

```json
{"name":"octave.normalize","arguments":{"x":[1,2,3]}}
```

**Result** · `structuredContent`

```json
{"value":[-1,0,1],"center":2,"scale":1}
```

## octave.rescale

**Scale values to the unit interval**

Map the minimum to 0 and the maximum to 1 by linear scaling. Constant samples give zeros.

GNU Octave 11.3.0 · [rescale](https://docs.octave.org/v11.3.0/Simple-File-I_002fO.html#index-rescale) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/rescale.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.rescale","arguments":{"x":[1,2,3,4,5]}}
```

**Result** · `structuredContent`

```json
{"value":[0,0.25,0.5,0.75,1]}
```

## octave.histc

**Count observations by interval**

Count values in each left-closed, right-open interval. The last bin counts exact matches with the final edge.

GNU Octave 11.3.0 · [histc](https://docs.octave.org/v11.3.0/Basic-Statistical-Functions.html#index-histc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/histc.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |
| `edges` | `number [2..256]` | Yes | Increasing interval edges. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.histc","arguments":{"x":[-1,0,0.5,1,2,3],"edges":[0,1,2]}}
```

**Result** · `structuredContent`

```json
{"value":[2,1,1]}
```

## octave.ranks

**Rank observations**

Return the one-based rank of each entry in original order. Ties share their average rank.

GNU Octave 11.3.0 · [ranks](https://docs.octave.org/v11.3.0/Basic-Statistical-Functions.html#index-ranks) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/ranks.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ranks","arguments":{"x":[3,1,1,4,2]}}
```

**Result** · `structuredContent`

```json
{"value":[4,1.5,1.5,5,3]}
```

## octave.run_count

**Count ascending runs**

Count ascending runs of lengths 1 through n - 1. The last bin groups runs of length n or greater.

GNU Octave 11.3.0 · [run_count](https://docs.octave.org/v11.3.0/Basic-Statistical-Functions.html#index-run_005fcount) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/run_count.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |
| `n` | `integer [1..256]` | Yes | Number of run-length classes. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.run_count","arguments":{"x":[1,2,3,2,4,0],"n":3}}
```

**Result** · `structuredContent`

```json
{"value":[1,1,1]}
```

## octave.runlength

**Encode consecutive equal values**

Return the length and value of each consecutive run of equal samples.

GNU Octave 11.3.0 · [runlength](https://docs.octave.org/v11.3.0/Basic-Statistical-Functions.html#index-runlength) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/runlength.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Yes | Data values in sample order. |

**Output** · `length number [1..∞]`, `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.runlength","arguments":{"x":[2,2,0,3,3,3]}}
```

**Result** · `structuredContent`

```json
{"length":[2,1,3],"value":[2,0,3]}
```

## octave.rmse

**Compute the root mean squared error**

Compare forecasts F with observations A using the root mean square of their differences.

GNU Octave 11.3.0 · [rmse](https://docs.octave.org/v11.3.0/Forecasting-Metrics.html#index-rmse) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/rmse.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `F` | `number [1..1024]` | Yes | Forecasts in observation order. |
| `A` | `number [1..1024]` | Yes | Observations paired with forecasts. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.rmse","arguments":{"F":[11,18],"A":[10,20]}}
```

**Result** · `structuredContent`

```json
{"value":1.5811388300841895}
```

## octave.mape

**Compute the mean absolute percentage error**

Average the absolute relative forecast errors and multiply by 100. Use nonzero observations.

GNU Octave 11.3.0 · [mape](https://docs.octave.org/v11.3.0/Forecasting-Metrics.html#index-mape) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/mape.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `F` | `number [1..1024]` | Yes | Forecasts in observation order. |
| `A` | `number [1..1024]` | Yes | Nonzero observations paired with forecasts. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.mape","arguments":{"F":[11,18],"A":[10,20]}}
```

**Result** · `structuredContent`

```json
{"value":10}
```
