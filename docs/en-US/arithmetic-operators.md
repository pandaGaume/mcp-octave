# Arithmetic operators

[Index](README.md) · [Français](../fr/arithmetic-operators.md)

[`plus`](#octaveplus) · [`minus`](#octaveminus) · [`times`](#octavetimes) · [`rdivide`](#octaverdivide) · [`ldivide`](#octaveldivide) · [`power`](#octavepower) · [`uplus`](#octaveuplus) · [`uminus`](#octaveuminus) · [`idivide`](#octaveidivide) · [`rem`](#octaverem) · [`mod`](#octavemod) · [`rat`](#octaverat)

## octave.plus

**Addition**

Add two real numbers.

GNU Octave 11.3.0 · [plus](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-plus) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | First term. |
| `y` | `number` | Yes | Second term. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.plus","arguments":{"x":7,"y":2}}
```

**Result** · `structuredContent`

```json
{"value":9}
```

## octave.minus

**Subtraction**

Subtract y from x.

GNU Octave 11.3.0 · [minus](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-minus) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Minuend. |
| `y` | `number` | Yes | Subtrahend. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.minus","arguments":{"x":7,"y":2}}
```

**Result** · `structuredContent`

```json
{"value":5}
```

## octave.times

**Multiplication**

Multiply two real numbers.

GNU Octave 11.3.0 · [times](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-times) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | First factor. |
| `y` | `number` | Yes | Second factor. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.times","arguments":{"x":7,"y":2}}
```

**Result** · `structuredContent`

```json
{"value":14}
```

## octave.rdivide

**Right division**

Compute x divided by y.

GNU Octave 11.3.0 · [rdivide](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-rdivide) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Dividend. |
| `y` | `number` | Yes | Nonzero divisor. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.rdivide","arguments":{"x":6,"y":3}}
```

**Result** · `structuredContent`

```json
{"value":2}
```

## octave.ldivide

**Left division**

Compute y divided by x.

GNU Octave 11.3.0 · [ldivide](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-ldivide) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Nonzero divisor. |
| `y` | `number` | Yes | Dividend. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.ldivide","arguments":{"x":3,"y":6}}
```

**Result** · `structuredContent`

```json
{"value":2}
```

## octave.power

**Exponentiation**

Compute x raised to y when the result is real and finite.

GNU Octave 11.3.0 · [power](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-power) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real base. |
| `y` | `number` | Yes | Real exponent, integral for a negative base. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.power","arguments":{"x":3,"y":4}}
```

**Result** · `structuredContent`

```json
{"value":81}
```

## octave.uplus

**Unary plus**

Apply unary plus and preserve the value.

GNU Octave 11.3.0 · [uplus](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-uplus) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real input. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.uplus","arguments":{"x":-4}}
```

**Result** · `structuredContent`

```json
{"value":-4}
```

## octave.uminus

**Unary minus**

Return the opposite of x.

GNU Octave 11.3.0 · [uminus](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-uminus) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real input. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.uminus","arguments":{"x":-4}}
```

**Result** · `structuredContent`

```json
{"value":4}
```

## octave.idivide

**Integer division**

Divide nonnegative integers and truncate the quotient toward zero.

GNU Octave 11.3.0 · [idivide](https://docs.octave.org/v11.3.0/Integer-Arithmetic.html#index-idivide) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/idivide.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `integer [0..256]` | Yes | Integer dividend from 0 to 256. |
| `b` | `integer [1..256]` | Yes | Integer divisor from 1 to 256. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.idivide","arguments":{"a":7,"b":3}}
```

**Result** · `structuredContent`

```json
{"value":2}
```

## octave.rem

**Division remainder**

Compute the remainder with the sign of the dividend.

GNU Octave 11.3.0 · [rem](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-rem) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Dividend. |
| `y` | `number` | Yes | Nonzero divisor. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.rem","arguments":{"x":-7,"y":3}}
```

**Result** · `structuredContent`

```json
{"value":-1}
```

## octave.mod

**Modulo**

Compute the remainder with the divisor’s sign. A zero divisor returns x.

GNU Octave 11.3.0 · [mod](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-mod) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Dividend. |
| `y` | `number` | Yes | Divisor. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.mod","arguments":{"x":-7,"y":3}}
```

**Result** · `structuredContent`

```json
{"value":2}
```

## octave.rat

**Rational approximation**

Approximate x by a continued fraction and return numerator and denominator using Octave’s default tolerance.

GNU Octave 11.3.0 · [rat](https://docs.octave.org/v11.3.0/Rational-Approximations.html#index-rat) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/rat.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `numerator number`, `denominator number`

**Example** · `tools/call`

```json
{"name":"octave.rat","arguments":{"x":0.625}}
```

**Result** · `structuredContent`

```json
{"numerator":5,"denominator":8}
```
