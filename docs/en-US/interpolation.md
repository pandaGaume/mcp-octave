# Interpolation

[Index](README.md) · [Français](../fr/interpolation.md)

[`interp1`](#octaveinterp1) · [`interpft`](#octaveinterpft) · [`spline`](#octavespline) · [`pchip`](#octavepchip) · [`interp2`](#octaveinterp2) · [`interpn`](#octaveinterpn) · [`interp3`](#octaveinterp3)

## octave.interp1

**Interpolate linearly inside a one-dimensional grid**

GNU Octave 11.3.0 · [interp1](https://docs.octave.org/v11.3.0/One_002ddimensional-Interpolation.html#index-interp1) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/interp1.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Sample abscissae. |
| `y` | `number [1..256]` | Yes | Observed values. |
| `xq` | `number [1..256]` | Yes | Query abscissae. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.interp1","arguments":{"x":[0,1,2],"y":[0,1,4],"xq":[0.5,1.5]}}
```

**Result** · `structuredContent`

```json
{"value":[0.5,2.5]}
```

## octave.interpft

**Resample a periodic signal in the Fourier domain**

GNU Octave 11.3.0 · [interpft](https://docs.octave.org/v11.3.0/One_002ddimensional-Interpolation.html#index-interpft) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/interpft.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Input samples. |
| `n` | `integer [1..1024]` | Yes | Number of samples. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.interpft","arguments":{"x":[1,0,-1,0],"n":8}}
```

**Result** · `structuredContent`

```json
{"value":[1,0.7071067811865476,0,-0.7071067811865476,-1,-0.7071067811865476,0,0.7071067811865476]}
```

## octave.spline

**Evaluate a cubic spline interpolant**

GNU Octave 11.3.0 · [spline](https://docs.octave.org/v11.3.0/One_002ddimensional-Interpolation.html#index-spline) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/spline.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Sample abscissae. |
| `y` | `number [1..256]` | Yes | Observed values. |
| `xq` | `number [1..256]` | Yes | Query abscissae. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.spline","arguments":{"x":[0,1,2],"y":[0,1,4],"xq":[0.5,1.5]}}
```

**Result** · `structuredContent`

```json
{"value":[0.25,2.25]}
```

## octave.pchip

**Interpolate with shape-preserving cubic Hermite polynomials**

GNU Octave 11.3.0 · [pchip](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-pchip) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/pchip.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Sample abscissae. |
| `y` | `number [1..256]` | Yes | Observed values. |
| `xq` | `number [1..256]` | Yes | Query abscissae. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.pchip","arguments":{"x":[0,1,2],"y":[0,1,4],"xq":[0.5,1.5]}}
```

**Result** · `structuredContent`

```json
{"value":[0.3125,2.1875]}
```

## octave.interp2

**Bilinearly interpolate at paired points in a rectangular grid**

GNU Octave 11.3.0 · [interp2](https://docs.octave.org/v11.3.0/Multi_002ddimensional-Interpolation.html#index-interp2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/interp2.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Input samples. |
| `y` | `number [1..256]` | Yes | Observed values. |
| `z` | `number [1..64] [1..64]` | Yes | Values at grid points. |
| `xq` | `number [1..256]` | Yes | Query abscissae. |
| `yq` | `number [1..256]` | Yes | Query ordinates paired with xq. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.interp2","arguments":{"x":[0,1],"y":[0,1],"z":[[0,1],[2,3]],"xq":[0.5,0.25],"yq":[0.5,0.75]}}
```

**Result** · `structuredContent`

```json
{"value":[1.5,1.75]}
```

## octave.interpn

**Interpolate a matrix at one-based row and column coordinates**

GNU Octave 11.3.0 · [interpn](https://docs.octave.org/v11.3.0/Multi_002ddimensional-Interpolation.html#index-interpn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/interpn.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `values` | `number [1..64] [1..64]` | Yes | Input values. |
| `rows` | `number [1..256]` | Yes | One-based row positions. |
| `cols` | `number [1..256]` | Yes | One-based column positions. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.interpn","arguments":{"values":[[0,1],[2,3]],"rows":[1.5,2],"cols":[1.5,2]}}
```

**Result** · `structuredContent`

```json
{"value":[1.5,3]}
```

## octave.interp3

**Trilinearly interpolate a volume in column-major order**

GNU Octave 11.3.0 · [interp3](https://docs.octave.org/v11.3.0/Multi_002ddimensional-Interpolation.html#index-interp3) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/interp3.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `dimensions` | `number [3..3]` | Yes | Dimensions in row, column and optional depth order. |
| `values` | `number [1..4096]` | Yes | Input values. |
| `xq` | `number [1..256]` | Yes | Query abscissae. |
| `yq` | `number [1..256]` | Yes | Query ordinates paired with xq. |
| `zq` | `number [1..256]` | Yes | Query depths paired with xq and yq. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.interp3","arguments":{"dimensions":[2,2,2],"values":[0,1,2,3,4,5,6,7],"xq":[1.5],"yq":[1.5],"zq":[1.5]}}
```

**Result** · `structuredContent`

```json
{"value":[3.5]}
```
