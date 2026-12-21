# Trigonometry in degrees

[Index](README.md) · [Français](../fr/trigonometry-in-degrees.md)

[`sind`](#octavesind) · [`asind`](#octaveasind) · [`cosd`](#octavecosd) · [`acosd`](#octaveacosd) · [`tand`](#octavetand) · [`atand`](#octaveatand) · [`cotd`](#octavecotd) · [`acotd`](#octaveacotd) · [`secd`](#octavesecd) · [`asecd`](#octaveasecd) · [`cscd`](#octavecscd) · [`acscd`](#octaveacscd)

## octave.sind

**Sine (degrees)**

Compute the sine of an angle in degrees.

GNU Octave 11.3.0 · [sind](https://docs.octave.org/v11.3.0/Trigonometry.html#index-sind) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/sind.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Angle in degrees. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.sind","arguments":{"x":30}}
```

**Result** · `structuredContent`

```json
{"value":0.49999999999999994}
```

## octave.asind

**Arcsine (degrees)**

Return the principal arcsine in degrees.

GNU Octave 11.3.0 · [asind](https://docs.octave.org/v11.3.0/Trigonometry.html#index-asind) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/asind.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number, [-1, 1]. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.asind","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":30.000000000000004}
```

## octave.cosd

**Cosine (degrees)**

Compute the cosine of an angle in degrees.

GNU Octave 11.3.0 · [cosd](https://docs.octave.org/v11.3.0/Trigonometry.html#index-cosd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/cosd.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Angle in degrees. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.cosd","arguments":{"x":30}}
```

**Result** · `structuredContent`

```json
{"value":0.8660254037844387}
```

## octave.acosd

**Arccosine (degrees)**

Return the principal arccosine in degrees.

GNU Octave 11.3.0 · [acosd](https://docs.octave.org/v11.3.0/Trigonometry.html#index-acosd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/acosd.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number, [-1, 1]. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.acosd","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":60.00000000000001}
```

## octave.tand

**Tangent (degrees)**

Compute the tangent of an angle in degrees.

GNU Octave 11.3.0 · [tand](https://docs.octave.org/v11.3.0/Trigonometry.html#index-tand) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/tand.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Angle in degrees with nonzero cosine. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.tand","arguments":{"x":30}}
```

**Result** · `structuredContent`

```json
{"value":0.5773502691896257}
```

## octave.atand

**Arctangent (degrees)**

Return the principal arctangent in degrees.

GNU Octave 11.3.0 · [atand](https://docs.octave.org/v11.3.0/Trigonometry.html#index-atand) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/atand.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.atand","arguments":{"x":1}}
```

**Result** · `structuredContent`

```json
{"value":45}
```

## octave.cotd

**Cotangent (degrees)**

Compute the cotangent of an angle in degrees.

GNU Octave 11.3.0 · [cotd](https://docs.octave.org/v11.3.0/Trigonometry.html#index-cotd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/cotd.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Angle in degrees with nonzero sine. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.cotd","arguments":{"x":30}}
```

**Result** · `structuredContent`

```json
{"value":1.7320508075688774}
```

## octave.acotd

**Arccotangent (degrees)**

Return the principal arccotangent in degrees.

GNU Octave 11.3.0 · [acotd](https://docs.octave.org/v11.3.0/Trigonometry.html#index-acotd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/acotd.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.acotd","arguments":{"x":1}}
```

**Result** · `structuredContent`

```json
{"value":45}
```

## octave.secd

**Secant (degrees)**

Compute the secant of an angle in degrees.

GNU Octave 11.3.0 · [secd](https://docs.octave.org/v11.3.0/Trigonometry.html#index-secd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/secd.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Angle in degrees with nonzero cosine. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.secd","arguments":{"x":30}}
```

**Result** · `structuredContent`

```json
{"value":1.1547005383792515}
```

## octave.asecd

**Arcsecant (degrees)**

Return the principal arcsecant in degrees.

GNU Octave 11.3.0 · [asecd](https://docs.octave.org/v11.3.0/Trigonometry.html#index-asecd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/asecd.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number, abs(x) ≥ 1. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.asecd","arguments":{"x":2}}
```

**Result** · `structuredContent`

```json
{"value":60.00000000000001}
```

## octave.cscd

**Cosecant (degrees)**

Compute the cosecant of an angle in degrees.

GNU Octave 11.3.0 · [cscd](https://docs.octave.org/v11.3.0/Trigonometry.html#index-cscd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/cscd.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Angle in degrees with nonzero sine. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.cscd","arguments":{"x":30}}
```

**Result** · `structuredContent`

```json
{"value":2.0000000000000004}
```

## octave.acscd

**Arccosecant (degrees)**

Return the principal arccosecant in degrees.

GNU Octave 11.3.0 · [acscd](https://docs.octave.org/v11.3.0/Trigonometry.html#index-acscd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/acscd.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number, abs(x) ≥ 1. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.acscd","arguments":{"x":2}}
```

**Result** · `structuredContent`

```json
{"value":30.000000000000004}
```
