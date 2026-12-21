# Hyperbolic functions

[Index](README.md) · [Français](../fr/hyperbolic-functions.md)

[`sinh`](#octavesinh) · [`asinh`](#octaveasinh) · [`cosh`](#octavecosh) · [`acosh`](#octaveacosh) · [`tanh`](#octavetanh) · [`atanh`](#octaveatanh) · [`coth`](#octavecoth) · [`acoth`](#octaveacoth) · [`sech`](#octavesech) · [`asech`](#octaveasech) · [`csch`](#octavecsch) · [`acsch`](#octaveacsch)

## octave.sinh

**Hyperbolic sine**

Compute the hyperbolic sine.

GNU Octave 11.3.0 · [sinh](https://docs.octave.org/v11.3.0/Trigonometry.html#index-sinh) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.sinh","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":0.5210953054937474}
```

## octave.asinh

**Inverse hyperbolic sine**

Compute the inverse hyperbolic sine on its real domain.

GNU Octave 11.3.0 · [asinh](https://docs.octave.org/v11.3.0/Trigonometry.html#index-asinh) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.asinh","arguments":{"x":1}}
```

**Result** · `structuredContent`

```json
{"value":0.881373587019543}
```

## octave.cosh

**Hyperbolic cosine**

Compute the hyperbolic cosine.

GNU Octave 11.3.0 · [cosh](https://docs.octave.org/v11.3.0/Trigonometry.html#index-cosh) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.cosh","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":1.1276259652063807}
```

## octave.acosh

**Inverse hyperbolic cosine**

Compute the inverse hyperbolic cosine on its real domain.

GNU Octave 11.3.0 · [acosh](https://docs.octave.org/v11.3.0/Trigonometry.html#index-acosh) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number, [1, +∞). |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.acosh","arguments":{"x":2}}
```

**Result** · `structuredContent`

```json
{"value":1.3169578969248166}
```

## octave.tanh

**Hyperbolic tangent**

Compute the hyperbolic tangent.

GNU Octave 11.3.0 · [tanh](https://docs.octave.org/v11.3.0/Trigonometry.html#index-tanh) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.tanh","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":0.46211715726000974}
```

## octave.atanh

**Inverse hyperbolic tangent**

Compute the inverse hyperbolic tangent on its real domain.

GNU Octave 11.3.0 · [atanh](https://docs.octave.org/v11.3.0/Trigonometry.html#index-atanh) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number, (-1, 1). |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.atanh","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":0.5493061443340549}
```

## octave.coth

**Hyperbolic cotangent**

Compute the hyperbolic cotangent.

GNU Octave 11.3.0 · [coth](https://docs.octave.org/v11.3.0/Trigonometry.html#index-coth) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/coth.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Nonzero real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.coth","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":2.163953413738653}
```

## octave.acoth

**Inverse hyperbolic cotangent**

Compute the inverse hyperbolic cotangent on its real domain.

GNU Octave 11.3.0 · [acoth](https://docs.octave.org/v11.3.0/Trigonometry.html#index-acoth) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/acoth.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number, abs(x) > 1. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.acoth","arguments":{"x":2}}
```

**Result** · `structuredContent`

```json
{"value":0.5493061443340549}
```

## octave.sech

**Hyperbolic secant**

Compute the hyperbolic secant.

GNU Octave 11.3.0 · [sech](https://docs.octave.org/v11.3.0/Trigonometry.html#index-sech) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/sech.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.sech","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":0.886818883970074}
```

## octave.asech

**Inverse hyperbolic secant**

Compute the inverse hyperbolic secant on its real domain.

GNU Octave 11.3.0 · [asech](https://docs.octave.org/v11.3.0/Trigonometry.html#index-asech) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/asech.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number, (0, 1]. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.asech","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":1.3169578969248166}
```

## octave.csch

**Hyperbolic cosecant**

Compute the hyperbolic cosecant.

GNU Octave 11.3.0 · [csch](https://docs.octave.org/v11.3.0/Trigonometry.html#index-csch) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/csch.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Nonzero real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.csch","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":1.9190347513349437}
```

## octave.acsch

**Inverse hyperbolic cosecant**

Compute the inverse hyperbolic cosecant on its real domain.

GNU Octave 11.3.0 · [acsch](https://docs.octave.org/v11.3.0/Trigonometry.html#index-acsch) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/acsch.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number, x ≠ 0. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.acsch","arguments":{"x":2}}
```

**Result** · `structuredContent`

```json
{"value":0.48121182505960347}
```
