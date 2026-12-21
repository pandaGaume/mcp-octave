# Trigonometry in radians

[Index](README.md) · [Français](../fr/trigonometry-in-radians.md)

[`sin`](#octavesin) · [`asin`](#octaveasin) · [`cos`](#octavecos) · [`acos`](#octaveacos) · [`tan`](#octavetan) · [`atan`](#octaveatan) · [`cot`](#octavecot) · [`acot`](#octaveacot) · [`sec`](#octavesec) · [`asec`](#octaveasec) · [`csc`](#octavecsc) · [`acsc`](#octaveacsc)

## octave.sin

**Sine (radians)**

Compute the sine of an angle in radians.

GNU Octave 11.3.0 · [sin](https://docs.octave.org/v11.3.0/Trigonometry.html#index-sin) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Angle in radians. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.sin","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":0.479425538604203}
```

## octave.asin

**Arcsine (radians)**

Return the principal arcsine in radians.

GNU Octave 11.3.0 · [asin](https://docs.octave.org/v11.3.0/Trigonometry.html#index-asin) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number, [-1, 1]. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.asin","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":0.5235987755982989}
```

## octave.cos

**Cosine (radians)**

Compute the cosine of an angle in radians.

GNU Octave 11.3.0 · [cos](https://docs.octave.org/v11.3.0/Trigonometry.html#index-cos) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Angle in radians. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.cos","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":0.8775825618903728}
```

## octave.acos

**Arccosine (radians)**

Return the principal arccosine in radians.

GNU Octave 11.3.0 · [acos](https://docs.octave.org/v11.3.0/Trigonometry.html#index-acos) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number, [-1, 1]. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.acos","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":1.0471975511965979}
```

## octave.tan

**Tangent (radians)**

Compute the tangent of an angle in radians.

GNU Octave 11.3.0 · [tan](https://docs.octave.org/v11.3.0/Trigonometry.html#index-tan) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Angle in radians with nonzero cosine. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.tan","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":0.5463024898437905}
```

## octave.atan

**Arctangent (radians)**

Return the principal arctangent in radians.

GNU Octave 11.3.0 · [atan](https://docs.octave.org/v11.3.0/Trigonometry.html#index-atan) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.atan","arguments":{"x":1}}
```

**Result** · `structuredContent`

```json
{"value":0.7853981633974483}
```

## octave.cot

**Cotangent (radians)**

Compute the cotangent of an angle in radians.

GNU Octave 11.3.0 · [cot](https://docs.octave.org/v11.3.0/Trigonometry.html#index-cot) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/cot.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Angle in radians with nonzero sine. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.cot","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":1.830487721712452}
```

## octave.acot

**Arccotangent (radians)**

Return the principal arccotangent in radians.

GNU Octave 11.3.0 · [acot](https://docs.octave.org/v11.3.0/Trigonometry.html#index-acot) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/acot.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.acot","arguments":{"x":1}}
```

**Result** · `structuredContent`

```json
{"value":0.7853981633974483}
```

## octave.sec

**Secant (radians)**

Compute the secant of an angle in radians.

GNU Octave 11.3.0 · [sec](https://docs.octave.org/v11.3.0/Trigonometry.html#index-sec) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/sec.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Angle in radians with nonzero cosine. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.sec","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":1.139493927324549}
```

## octave.asec

**Arcsecant (radians)**

Return the principal arcsecant in radians.

GNU Octave 11.3.0 · [asec](https://docs.octave.org/v11.3.0/Trigonometry.html#index-asec) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/asec.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number, abs(x) ≥ 1. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.asec","arguments":{"x":2}}
```

**Result** · `structuredContent`

```json
{"value":1.0471975511965979}
```

## octave.csc

**Cosecant (radians)**

Compute the cosecant of an angle in radians.

GNU Octave 11.3.0 · [csc](https://docs.octave.org/v11.3.0/Trigonometry.html#index-csc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/csc.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Angle in radians with nonzero sine. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.csc","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":2.085829642933488}
```

## octave.acsc

**Arccosecant (radians)**

Return the principal arccosecant in radians.

GNU Octave 11.3.0 · [acsc](https://docs.octave.org/v11.3.0/Trigonometry.html#index-acsc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/acsc.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number, abs(x) ≥ 1. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.acsc","arguments":{"x":2}}
```

**Result** · `structuredContent`

```json
{"value":0.5235987755982989}
```
