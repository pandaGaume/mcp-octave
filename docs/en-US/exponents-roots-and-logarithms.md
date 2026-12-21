# Exponents, roots and logarithms

[Index](README.md) · [Français](../fr/exponents-roots-and-logarithms.md)

[`exp`](#octaveexp) · [`expm1`](#octaveexpm1) · [`log`](#octavelog) · [`reallog`](#octavereallog) · [`log1p`](#octavelog1p) · [`log10`](#octavelog10) · [`log2`](#octavelog2) · [`pow2`](#octavepow2) · [`nextpow2`](#octavenextpow2) · [`realpow`](#octaverealpow) · [`sqrt`](#octavesqrt) · [`realsqrt`](#octaverealsqrt) · [`cbrt`](#octavecbrt) · [`nthroot`](#octaventhroot)

## octave.exp

**Exponential**

Compute e raised to the power x.

GNU Octave 11.3.0 · [exp](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-exp) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real exponent. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.exp","arguments":{"x":1}}
```

**Result** · `structuredContent`

```json
{"value":2.718281828459045}
```

## octave.expm1

**Exponential minus one**

Compute exp(x) minus one accurately near zero.

GNU Octave 11.3.0 · [expm1](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-expm1) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real exponent. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.expm1","arguments":{"x":0.00001}}
```

**Result** · `structuredContent`

```json
{"value":0.000010000050000166668}
```

## octave.log

**Natural logarithm**

Compute the natural logarithm of a positive number.

GNU Octave 11.3.0 · [log](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-log) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Positive real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.log","arguments":{"x":2}}
```

**Result** · `structuredContent`

```json
{"value":0.6931471805599453}
```

## octave.reallog

**Real logarithm**

Compute the natural logarithm on its real domain.

GNU Octave 11.3.0 · [reallog](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-reallog) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/reallog.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Positive real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.reallog","arguments":{"x":10}}
```

**Result** · `structuredContent`

```json
{"value":2.302585092994046}
```

## octave.log1p

**Logarithm of one plus x**

Compute log(1 + x) accurately near zero.

GNU Octave 11.3.0 · [log1p](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-log1p) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number greater than -1. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.log1p","arguments":{"x":0.00001}}
```

**Result** · `structuredContent`

```json
{"value":0.00000999995000033333}
```

## octave.log10

**Base-10 logarithm**

Compute the base-10 logarithm.

GNU Octave 11.3.0 · [log10](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-log10) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Positive real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.log10","arguments":{"x":1000}}
```

**Result** · `structuredContent`

```json
{"value":3}
```

## octave.log2

**Base-2 logarithm**

Compute the base-2 logarithm.

GNU Octave 11.3.0 · [log2](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-log2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Positive real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.log2","arguments":{"x":8}}
```

**Result** · `structuredContent`

```json
{"value":3}
```

## octave.pow2

**Power of two**

Compute 2 raised to the power x.

GNU Octave 11.3.0 · [pow2](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-pow2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/pow2.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real exponent. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.pow2","arguments":{"x":5}}
```

**Result** · `structuredContent`

```json
{"value":32}
```

## octave.nextpow2

**Next power-of-two exponent**

Find the smallest integer n for which 2^n covers abs(x). For zero return 0.

GNU Octave 11.3.0 · [nextpow2](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-nextpow2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/nextpow2.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.nextpow2","arguments":{"x":15}}
```

**Result** · `structuredContent`

```json
{"value":4}
```

## octave.realpow

**Real power**

Raise x to y and reject complex results.

GNU Octave 11.3.0 · [realpow](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-realpow) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/realpow.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real base. |
| `y` | `number` | Yes | Real exponent, integral for a negative base. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.realpow","arguments":{"x":-2,"y":3}}
```

**Result** · `structuredContent`

```json
{"value":-8}
```

## octave.sqrt

**Square root**

Compute the nonnegative square root.

GNU Octave 11.3.0 · [sqrt](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-sqrt) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Nonnegative number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.sqrt","arguments":{"x":9}}
```

**Result** · `structuredContent`

```json
{"value":3}
```

## octave.realsqrt

**Real square root**

Compute the square root on its real domain.

GNU Octave 11.3.0 · [realsqrt](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-realsqrt) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/realsqrt.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Nonnegative number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.realsqrt","arguments":{"x":25}}
```

**Result** · `structuredContent`

```json
{"value":5}
```

## octave.cbrt

**Cube root**

Compute the real cube root, including for negative numbers.

GNU Octave 11.3.0 · [cbrt](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-cbrt) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real radicand. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.cbrt","arguments":{"x":-27}}
```

**Result** · `structuredContent`

```json
{"value":-3}
```

## octave.nthroot

**Real nth root**

Compute the real nth root of x.

GNU Octave 11.3.0 · [nthroot](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-nthroot) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/nthroot.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real radicand. |
| `n` | `number` | Yes | Nonzero order, an odd integer for negative x. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.nthroot","arguments":{"x":-32,"n":5}}
```

**Result** · `structuredContent`

```json
{"value":-2}
```
