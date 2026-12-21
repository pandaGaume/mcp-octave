# Covariance and correlation

[Index](README.md) · [Français](../fr/covariance-and-correlation.md)

[`cov`](#octavecov) · [`corr`](#octavecorr) · [`corrcoef`](#octavecorrcoef) · [`corrcov`](#octavecorrcov) · [`spearman`](#octavespearman) · [`kendall`](#octavekendall)

## octave.cov

**Compute the sample covariance matrix**

Estimate the covariance of every pair of columns using the sample divisor n - 1. Supply at least two observations.

GNU Octave 11.3.0 · [cov](https://docs.octave.org/v11.3.0/Correlation-and-Regression-Analysis.html#index-cov) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/cov.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | One observation per row and one variable per column. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.cov","arguments":{"A":[[1,1],[2,3],[3,2]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0.5],[0.5,1]]}
```

## octave.corr

**Compute linear correlation**

Return a matrix of Pearson correlations between nonconstant columns of A. Supply at least two observations.

GNU Octave 11.3.0 · [corr](https://docs.octave.org/v11.3.0/Correlation-and-Regression-Analysis.html#index-corr) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/corr.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | One observation per row and one variable per column. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.corr","arguments":{"A":[[1,1],[2,3],[3,2]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0.5],[0.5,1]]}
```

## octave.corrcoef

**Compute Pearson correlation coefficients**

Return a matrix of Pearson correlations between nonconstant columns of A. Supply at least two observations.

GNU Octave 11.3.0 · [corrcoef](https://docs.octave.org/v11.3.0/Correlation-and-Regression-Analysis.html#index-corrcoef) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/corrcoef.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | One observation per row and one variable per column. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.corrcoef","arguments":{"A":[[1,1],[2,3],[3,2]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0.5],[0.5,1]]}
```

## octave.corrcov

**Convert covariance to correlation**

Convert a symmetric covariance matrix with positive diagonal to a matrix of linear correlation coefficients.

GNU Octave 11.3.0 · [corrcov](https://docs.octave.org/v11.3.0/Correlation-and-Regression-Analysis.html#index-corrcov) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/corrcov.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `C` | `number [1..64] [1..64]` | Yes | Symmetric positive semidefinite covariance matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.corrcov","arguments":{"C":[[4,3],[3,9]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0.5],[0.5,1]]}
```

## octave.spearman

**Compute Spearman’s rho**

Measure the linear correlation of the ranks of paired nonconstant samples.

GNU Octave 11.3.0 · [spearman](https://docs.octave.org/v11.3.0/Correlation-and-Regression-Analysis.html#index-spearman) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/spearman.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Yes | First sample. |
| `y` | `number [2..1024]` | Yes | Second sample of the same length. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.spearman","arguments":{"x":[1,2,3],"y":[1,3,2]}}
```

**Result** · `structuredContent`

```json
{"value":0.5}
```

## octave.kendall

**Compute Kendall’s tau**

Measure rank association by comparing the order of pairs in two nonconstant samples.

GNU Octave 11.3.0 · [kendall](https://docs.octave.org/v11.3.0/Correlation-and-Regression-Analysis.html#index-kendall) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/kendall.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [2..256]` | Yes | First sample. |
| `y` | `number [2..256]` | Yes | Second sample of the same length. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.kendall","arguments":{"x":[1,2,3],"y":[1,3,2]}}
```

**Result** · `structuredContent`

```json
{"value":0.33333333333333337}
```
