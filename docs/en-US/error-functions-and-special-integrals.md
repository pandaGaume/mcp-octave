# Error functions and special integrals

[Index](README.md) · [Français](../fr/error-functions-and-special-integrals.md)

[`erf`](#octaveerf) · [`erfc`](#octaveerfc) · [`erfcx`](#octaveerfcx) · [`erfi`](#octaveerfi) · [`erfinv`](#octaveerfinv) · [`erfcinv`](#octaveerfcinv) · [`dawson`](#octavedawson) · [`expint`](#octaveexpint) · [`cosint`](#octavecosint) · [`sinint`](#octavesinint) · [`ellipj`](#octaveellipj) · [`ellipke`](#octaveellipke) · [`legendre`](#octavelegendre)

## octave.erf

**Error function**

Evaluate the Gaussian error function.

GNU Octave 11.3.0 · [erf](https://docs.octave.org/v11.3.0/Special-Functions.html#index-erf) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real argument. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.erf","arguments":{"x":1}}
```

**Result** · `structuredContent`

```json
{"value":0.8427007929497149}
```

## octave.erfc

**Complementary error function**

Compute one minus erf(x) directly.

GNU Octave 11.3.0 · [erfc](https://docs.octave.org/v11.3.0/Special-Functions.html#index-erfc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real argument. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.erfc","arguments":{"x":1}}
```

**Result** · `structuredContent`

```json
{"value":0.1572992070502851}
```

## octave.erfcx

**Scaled complementary error function**

Compute exp(x^2) times erfc(x) with scaling.

GNU Octave 11.3.0 · [erfcx](https://docs.octave.org/v11.3.0/Special-Functions.html#index-erfcx) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real argument. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.erfcx","arguments":{"x":1}}
```

**Result** · `structuredContent`

```json
{"value":0.427583576155807}
```

## octave.erfi

**Imaginary error function**

Compute the real value of -i times erf(i*x).

GNU Octave 11.3.0 · [erfi](https://docs.octave.org/v11.3.0/Special-Functions.html#index-erfi) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real argument. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.erfi","arguments":{"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":0.6149520946965109}
```

## octave.erfinv

**Inverse error function**

Solve erf(x) = p for a finite x.

GNU Octave 11.3.0 · [erfinv](https://docs.octave.org/v11.3.0/Special-Functions.html#index-erfinv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `p` | `number` | Yes | Value strictly between -1 and 1. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.erfinv","arguments":{"p":0.5}}
```

**Result** · `structuredContent`

```json
{"value":0.4769362762044699}
```

## octave.erfcinv

**Inverse complementary error function**

Solve erfc(x) = p for a finite x.

GNU Octave 11.3.0 · [erfcinv](https://docs.octave.org/v11.3.0/Special-Functions.html#index-erfcinv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `p` | `number` | Yes | Value strictly between 0 and 2. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.erfcinv","arguments":{"p":0.5}}
```

**Result** · `structuredContent`

```json
{"value":0.4769362762044699}
```

## octave.dawson

**Dawson integral**

Evaluate Dawson’s integral at x.

GNU Octave 11.3.0 · [dawson](https://docs.octave.org/v11.3.0/Special-Functions.html#index-dawson) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real argument. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.dawson","arguments":{"x":1}}
```

**Result** · `structuredContent`

```json
{"value":0.5380795069127684}
```

## octave.expint

**Exponential integral E1**

Evaluate the exponential integral E1 for positive x.

GNU Octave 11.3.0 · [expint](https://docs.octave.org/v11.3.0/Special-Functions.html#index-expint) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/expint.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Positive argument. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.expint","arguments":{"x":1}}
```

**Result** · `structuredContent`

```json
{"value":0.2193839343955205}
```

## octave.cosint

**Cosine integral Ci**

Compute the cosine integral on the positive real axis.

GNU Octave 11.3.0 · [cosint](https://docs.octave.org/v11.3.0/Special-Functions.html#index-cosint) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/cosint.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Positive argument. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.cosint","arguments":{"x":1}}
```

**Result** · `structuredContent`

```json
{"value":0.33740392290096816}
```

## octave.sinint

**Sine integral Si**

Integrate sin(t)/t from zero to x.

GNU Octave 11.3.0 · [sinint](https://docs.octave.org/v11.3.0/Special-Functions.html#index-sinint) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/sinint.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real argument. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.sinint","arguments":{"x":1}}
```

**Result** · `structuredContent`

```json
{"value":0.946083070367183}
```

## octave.ellipj

**Jacobi elliptic functions**

Evaluate the Jacobi functions sn, cn and dn at u with parameter m.

GNU Octave 11.3.0 · [ellipj](https://docs.octave.org/v11.3.0/Special-Functions.html#index-ellipj) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/ellipj.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `u` | `number` | Yes | Real argument. |
| `m` | `number` | Yes | Parameter in [0, 1], the squared modulus. |

**Output** · `sn number`, `cn number`, `dn number`

**Example** · `tools/call`

```json
{"name":"octave.ellipj","arguments":{"u":1,"m":0.5}}
```

**Result** · `structuredContent`

```json
{"sn":0.8030018248956439,"cn":0.5959765676721407,"dn":0.8231610016315963}
```

## octave.ellipke

**Complete elliptic integrals**

Return the complete elliptic integrals of the first and second kinds.

GNU Octave 11.3.0 · [ellipke](https://docs.octave.org/v11.3.0/Special-Functions.html#index-ellipke) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/ellipke.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `m` | `number` | Yes | Real parameter less than 1. |

**Output** · `K number`, `E number`

**Example** · `tools/call`

```json
{"name":"octave.ellipke","arguments":{"m":0.5}}
```

**Result** · `structuredContent`

```json
{"K":1.8540746773013717,"E":1.350643881047675}
```

## octave.legendre

**Associated Legendre functions**

Compute unnormalized associated Legendre values of degree n for orders 0 through n.

GNU Octave 11.3.0 · [legendre](https://docs.octave.org/v11.3.0/Special-Functions.html#index-legendre) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/legendre.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [0..64]` | Yes | Integer degree from 0 to 64. |
| `x` | `number` | Yes | Argument in [-1, 1]. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.legendre","arguments":{"n":2,"x":0.5}}
```

**Result** · `structuredContent`

```json
{"value":[-0.125,-1.299038105676658,2.25]}
```
