# Rounding, signs and scalar parts

[Index](README.md) · [Français](../fr/rounding-signs-and-scalar-parts.md)

[`ceil`](#octaveceil) · [`floor`](#octavefloor) · [`fix`](#octavefix) · [`round`](#octaveround) · [`roundb`](#octaveroundb) · [`sign`](#octavesign) · [`signbit`](#octavesignbit) · [`abs`](#octaveabs) · [`arg`](#octavearg) · [`angle`](#octaveangle) · [`hypot`](#octavehypot)

## octave.ceil

**Round up**

Return the least integer greater than or equal to x.

GNU Octave 11.3.0 · [ceil](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-ceil) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.ceil","arguments":{"x":-2.3}}
```

**Result** · `structuredContent`

```json
{"value":-2}
```

## octave.floor

**Round down**

Return the greatest integer less than or equal to x.

GNU Octave 11.3.0 · [floor](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-floor) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.floor","arguments":{"x":-2.3}}
```

**Result** · `structuredContent`

```json
{"value":-3}
```

## octave.fix

**Truncate toward zero**

Discard the fractional part of x.

GNU Octave 11.3.0 · [fix](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-fix) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.fix","arguments":{"x":-2.9}}
```

**Result** · `structuredContent`

```json
{"value":-2}
```

## octave.round

**Round to nearest**

Round to the nearest integer, breaking ties away from zero.

GNU Octave 11.3.0 · [round](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-round) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.round","arguments":{"x":-2.5}}
```

**Result** · `structuredContent`

```json
{"value":-3}
```

## octave.roundb

**Round ties to even**

Round to the nearest integer, choosing the even one in a tie.

GNU Octave 11.3.0 · [roundb](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-roundb) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.roundb","arguments":{"x":2.5}}
```

**Result** · `structuredContent`

```json
{"value":2}
```

## octave.sign

**Sign of a number**

Return -1, 0 or 1 according to the sign of x.

GNU Octave 11.3.0 · [sign](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-sign) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.sign","arguments":{"x":-7}}
```

**Result** · `structuredContent`

```json
{"value":-1}
```

## octave.signbit

**Test the sign bit**

Report whether the floating-point sign bit is set.

GNU Octave 11.3.0 · [signbit](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-signbit) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.signbit","arguments":{"x":-7}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.abs

**Absolute value**

Compute the magnitude of a real scalar.

GNU Octave 11.3.0 · [abs](https://docs.octave.org/v11.3.0/Complex-Arithmetic.html#index-abs) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.abs","arguments":{"x":-7}}
```

**Result** · `structuredContent`

```json
{"value":7}
```

## octave.arg

**Principal argument**

Return the principal argument in radians for a real input.

GNU Octave 11.3.0 · [arg](https://docs.octave.org/v11.3.0/Complex-Arithmetic.html#index-arg) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.arg","arguments":{"x":-3}}
```

**Result** · `structuredContent`

```json
{"value":3.141592653589793}
```

## octave.angle

**Phase angle**

Compute the phase angle of a real input in radians.

GNU Octave 11.3.0 · [angle](https://docs.octave.org/v11.3.0/Complex-Arithmetic.html#index-angle) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.angle","arguments":{"x":-3}}
```

**Result** · `structuredContent`

```json
{"value":3.141592653589793}
```

## octave.hypot

**Hypotenuse**

Compute the Euclidean length of a pair without squaring large values directly.

GNU Octave 11.3.0 · [hypot](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-hypot) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | First component. |
| `y` | `number` | Yes | Second component. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.hypot","arguments":{"x":3,"y":4}}
```

**Result** · `structuredContent`

```json
{"value":5}
```
