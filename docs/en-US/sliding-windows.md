# Sliding windows

[Index](README.md) · [Français](../fr/sliding-windows.md)

[`movmean`](#octavemovmean) · [`movmedian`](#octavemovmedian) · [`movmad`](#octavemovmad) · [`movmin`](#octavemovmin) · [`movmax`](#octavemovmax) · [`movprod`](#octavemovprod) · [`movsum`](#octavemovsum) · [`movstd`](#octavemovstd) · [`movvar`](#octavemovvar) · [`movslice`](#octavemovslice)

## octave.movmean

**Compute the moving mean**

Compute the moving mean in windows of width wlen. Windows shrink at the ends. Even widths include one more preceding sample.

GNU Octave 11.3.0 · [movmean](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movmean) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/movmean.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Yes | Series in sample order. |
| `wlen` | `integer [2..128]` | Yes | Window width in samples, no greater than the series length. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.movmean","arguments":{"x":[1,2,3,4,5],"wlen":3}}
```

**Result** · `structuredContent`

```json
{"value":[1.5,2,3,4,4.5]}
```

## octave.movmedian

**Compute the moving median**

Compute the moving median in windows of width wlen. Windows shrink at the ends. Even widths include one more preceding sample.

GNU Octave 11.3.0 · [movmedian](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movmedian) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/movmedian.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Yes | Series in sample order. |
| `wlen` | `integer [2..128]` | Yes | Window width in samples, no greater than the series length. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.movmedian","arguments":{"x":[1,2,3,4,5],"wlen":3}}
```

**Result** · `structuredContent`

```json
{"value":[1.5,2,3,4,4.5]}
```

## octave.movmad

**Compute the moving median absolute deviation**

Compute the moving median absolute deviation in windows of width wlen. Windows shrink at the ends. Even widths include one more preceding sample.

GNU Octave 11.3.0 · [movmad](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movmad) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/movmad.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Yes | Series in sample order. |
| `wlen` | `integer [2..128]` | Yes | Window width in samples, no greater than the series length. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.movmad","arguments":{"x":[1,2,3,4,5],"wlen":3}}
```

**Result** · `structuredContent`

```json
{"value":[0.5,1,1,1,0.5]}
```

## octave.movmin

**Compute the moving minimum**

Compute the moving minimum in windows of width wlen. Windows shrink at the ends. Even widths include one more preceding sample.

GNU Octave 11.3.0 · [movmin](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movmin) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/movmin.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Yes | Series in sample order. |
| `wlen` | `integer [2..128]` | Yes | Window width in samples, no greater than the series length. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.movmin","arguments":{"x":[1,2,3,4,5],"wlen":3}}
```

**Result** · `structuredContent`

```json
{"value":[1,1,2,3,4]}
```

## octave.movmax

**Compute the moving maximum**

Compute the moving maximum in windows of width wlen. Windows shrink at the ends. Even widths include one more preceding sample.

GNU Octave 11.3.0 · [movmax](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movmax) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/movmax.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Yes | Series in sample order. |
| `wlen` | `integer [2..128]` | Yes | Window width in samples, no greater than the series length. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.movmax","arguments":{"x":[1,2,3,4,5],"wlen":3}}
```

**Result** · `structuredContent`

```json
{"value":[2,3,4,5,5]}
```

## octave.movprod

**Compute the moving product**

Compute the moving product in windows of width wlen. Windows shrink at the ends. Even widths include one more preceding sample.

GNU Octave 11.3.0 · [movprod](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movprod) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/movprod.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Yes | Series in sample order. |
| `wlen` | `integer [2..128]` | Yes | Window width in samples, no greater than the series length. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.movprod","arguments":{"x":[1,2,3,4,5],"wlen":3}}
```

**Result** · `structuredContent`

```json
{"value":[2,6,24,60,20]}
```

## octave.movsum

**Compute the moving sum**

Compute the moving sum in windows of width wlen. Windows shrink at the ends. Even widths include one more preceding sample.

GNU Octave 11.3.0 · [movsum](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movsum) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/movsum.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Yes | Series in sample order. |
| `wlen` | `integer [2..128]` | Yes | Window width in samples, no greater than the series length. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.movsum","arguments":{"x":[1,2,3,4,5],"wlen":3}}
```

**Result** · `structuredContent`

```json
{"value":[3,6,9,12,9]}
```

## octave.movstd

**Compute the moving sample standard deviation**

Compute the moving sample standard deviation in windows of width wlen. Windows shrink at the ends. Even widths include one more preceding sample.

GNU Octave 11.3.0 · [movstd](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movstd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/movstd.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Yes | Series in sample order. |
| `wlen` | `integer [2..128]` | Yes | Window width in samples, no greater than the series length. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.movstd","arguments":{"x":[1,2,3,4,5],"wlen":3}}
```

**Result** · `structuredContent`

```json
{"value":[0.7071067811865476,1,1,1,0.7071067811865476]}
```

## octave.movvar

**Compute the moving sample variance**

Compute the moving sample variance in windows of width wlen. Windows shrink at the ends. Even widths include one more preceding sample.

GNU Octave 11.3.0 · [movvar](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movvar) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/movvar.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Yes | Series in sample order. |
| `wlen` | `integer [2..128]` | Yes | Window width in samples, no greater than the series length. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.movvar","arguments":{"x":[1,2,3,4,5],"wlen":3}}
```

**Result** · `structuredContent`

```json
{"value":[0.5,1,1,1,0.5]}
```

## octave.movslice

**Index complete sliding windows**

Return one column of one-based indices per complete window of width wlen over n samples.

GNU Octave 11.3.0 · [movslice](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movslice) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/movslice.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [2..64]` | Yes | Number of samples. |
| `wlen` | `integer [2..64]` | Yes | Window width, no greater than n. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.movslice","arguments":{"n":5,"wlen":3}}
```

**Result** · `structuredContent`

```json
{"value":[[1,2,3],[2,3,4],[3,4,5]]}
```
