# Airy and Bessel functions

[Index](README.md) · [Français](../fr/airy-and-bessel-functions.md)

[`airy`](#octaveairy) · [`besselj`](#octavebesselj) · [`bessely`](#octavebessely) · [`besseli`](#octavebesseli) · [`besselk`](#octavebesselk) · [`besselh`](#octavebesselh)

## octave.airy

**Airy function or derivative**

Evaluate the unscaled Airy function or its first derivative at x.

GNU Octave 11.3.0 · [airy](https://docs.octave.org/v11.3.0/Special-Functions.html#index-airy) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/besselj.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `k` | `integer [0..3]` | Yes | 0 for Ai, 1 for Ai′, 2 for Bi, 3 for Bi′. |
| `x` | `number` | Yes | Real argument. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.airy","arguments":{"k":0,"x":1}}
```

**Result** · `structuredContent`

```json
{"value":0.13529241631288147}
```

## octave.besselj

**Bessel J**

Compute the Bessel function of the first kind.

GNU Octave 11.3.0 · [besselj](https://docs.octave.org/v11.3.0/Special-Functions.html#index-besselj) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/besselj.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `alpha` | `number` | Yes | Real order. |
| `x` | `number` | Yes | Real argument yielding a finite real value. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.besselj","arguments":{"alpha":0,"x":1}}
```

**Result** · `structuredContent`

```json
{"value":0.7651976865579666}
```

## octave.bessely

**Bessel Y**

Compute the Bessel function of the second kind.

GNU Octave 11.3.0 · [bessely](https://docs.octave.org/v11.3.0/Special-Functions.html#index-bessely) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/besselj.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `alpha` | `number` | Yes | Real order. |
| `x` | `number` | Yes | Positive argument. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.bessely","arguments":{"alpha":0,"x":1}}
```

**Result** · `structuredContent`

```json
{"value":0.088256964215677}
```

## octave.besseli

**Modified Bessel I**

Compute the modified Bessel function of the first kind.

GNU Octave 11.3.0 · [besseli](https://docs.octave.org/v11.3.0/Special-Functions.html#index-besseli) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/besselj.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `alpha` | `number` | Yes | Real order. |
| `x` | `number` | Yes | Real argument yielding a finite real value. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.besseli","arguments":{"alpha":0,"x":1}}
```

**Result** · `structuredContent`

```json
{"value":1.2660658777520082}
```

## octave.besselk

**Modified Bessel K**

Compute the modified Bessel function of the second kind.

GNU Octave 11.3.0 · [besselk](https://docs.octave.org/v11.3.0/Special-Functions.html#index-besselk) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/besselj.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `alpha` | `number` | Yes | Real order. |
| `x` | `number` | Yes | Positive argument. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.besselk","arguments":{"alpha":0,"x":1}}
```

**Result** · `structuredContent`

```json
{"value":0.42102443824070834}
```

## octave.besselh

**Hankel function**

Compute a Hankel function and return its real and imaginary parts as one-element vectors.

GNU Octave 11.3.0 · [besselh](https://docs.octave.org/v11.3.0/Special-Functions.html#index-besselh) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/besselj.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `alpha` | `number` | Yes | Real order. |
| `k` | `integer [1..2]` | Yes | Kind 1 or 2. |
| `x` | `number` | Yes | Positive argument. |

**Output** · `value { real number [1..∞], imag number [1..∞] }`

**Example** · `tools/call`

```json
{"name":"octave.besselh","arguments":{"alpha":0,"k":1,"x":1}}
```

**Result** · `structuredContent`

```json
{"value":{"real":[0.7651976865579664],"imag":[0.088256964215677]}}
```
