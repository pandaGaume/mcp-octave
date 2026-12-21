# Angular conversion and quadrants

[Index](README.md) · [Français](../fr/angular-conversion-and-quadrants.md)

[`deg2rad`](#octavedeg2rad) · [`rad2deg`](#octaverad2deg) · [`atan2`](#octaveatan2) · [`atan2d`](#octaveatan2d) · [`sinpi`](#octavesinpi) · [`cospi`](#octavecospi)

## octave.deg2rad

**Degrees to radians**

Convert degrees to radians.

GNU Octave 11.3.0 · [deg2rad](https://docs.octave.org/v11.3.0/Trigonometry.html#index-deg2rad) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/deg2rad.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Angle in degrees. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.deg2rad","arguments":{"x":90}}
```

**Result** · `structuredContent`

```json
{"value":1.5707963267948966}
```

## octave.rad2deg

**Radians to degrees**

Convert radians to degrees.

GNU Octave 11.3.0 · [rad2deg](https://docs.octave.org/v11.3.0/Trigonometry.html#index-rad2deg) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/rad2deg.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Angle in radians. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.rad2deg","arguments":{"x":3.141592653589793}}
```

**Result** · `structuredContent`

```json
{"value":180}
```

## octave.atan2

**Four-quadrant angle in radians**

Return the angle of the point (x,y) in radians, using the signs of both coordinates.

GNU Octave 11.3.0 · [atan2](https://docs.octave.org/v11.3.0/Trigonometry.html#index-atan2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `y` | `number` | Yes | Vertical coordinate. |
| `x` | `number` | Yes | Horizontal coordinate. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.atan2","arguments":{"y":1,"x":-1}}
```

**Result** · `structuredContent`

```json
{"value":2.356194490192345}
```

## octave.atan2d

**Four-quadrant angle in degrees**

Return the angle of the point (x,y) in degrees, using the signs of both coordinates.

GNU Octave 11.3.0 · [atan2d](https://docs.octave.org/v11.3.0/Trigonometry.html#index-atan2d) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/atan2d.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `y` | `number` | Yes | Vertical coordinate. |
| `x` | `number` | Yes | Horizontal coordinate. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.atan2d","arguments":{"y":1,"x":-1}}
```

**Result** · `structuredContent`

```json
{"value":135}
```

## octave.sinpi

**Sine of pi times x**

Evaluate sin(pi*x) with exact zeros at integer x.

GNU Octave 11.3.0 · [sinpi](https://docs.octave.org/v11.3.0/Trigonometry.html#index-sinpi) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/sinpi.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Multiple of pi. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.sinpi","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":1}
```

## octave.cospi

**Cosine of pi times x**

Evaluate cos(pi*x) with exact zeros at odd half-integers.

GNU Octave 11.3.0 · [cospi](https://docs.octave.org/v11.3.0/Trigonometry.html#index-cospi) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/cospi.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Multiple of pi. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.cospi","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":0}
```
