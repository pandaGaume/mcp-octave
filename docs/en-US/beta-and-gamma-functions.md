# Beta and gamma functions

[Index](README.md) · [Français](../fr/beta-and-gamma-functions.md)

[`beta`](#octavebeta) · [`betainc`](#octavebetainc) · [`betaincinv`](#octavebetaincinv) · [`betaln`](#octavebetaln) · [`gamma`](#octavegamma) · [`gammainc`](#octavegammainc) · [`gammaincinv`](#octavegammaincinv) · [`lgamma`](#octavelgamma) · [`gammaln`](#octavegammaln) · [`psi`](#octavepsi)

## octave.beta

**Beta function**

Compute Euler’s beta integral for positive parameters.

GNU Octave 11.3.0 · [beta](https://docs.octave.org/v11.3.0/Special-Functions.html#index-beta) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/beta.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `number` | Yes | Positive first parameter. |
| `b` | `number` | Yes | Positive second parameter. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.beta","arguments":{"a":2,"b":3}}
```

**Result** · `structuredContent`

```json
{"value":0.08333333333333333}
```

## octave.betainc

**Incomplete beta function**

Compute the regularized lower incomplete beta function.

GNU Octave 11.3.0 · [betainc](https://docs.octave.org/v11.3.0/Special-Functions.html#index-betainc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/betainc.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Upper integration limit in [0, 1]. |
| `a` | `number` | Yes | Positive first shape. |
| `b` | `number` | Yes | Positive second shape. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.betainc","arguments":{"x":0.5,"a":2,"b":3}}
```

**Result** · `structuredContent`

```json
{"value":0.6874999999999999}
```

## octave.betaincinv

**Inverse incomplete beta function**

Solve betainc(x,a,b) = p for x.

GNU Octave 11.3.0 · [betaincinv](https://docs.octave.org/v11.3.0/Special-Functions.html#index-betaincinv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/betaincinv.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `p` | `number` | Yes | Probability in [0, 1]. |
| `a` | `number` | Yes | Positive first shape. |
| `b` | `number` | Yes | Positive second shape. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.betaincinv","arguments":{"p":0.6875,"a":2,"b":3}}
```

**Result** · `structuredContent`

```json
{"value":0.5000000000000001}
```

## octave.betaln

**Log beta function**

Compute the natural logarithm of the beta function.

GNU Octave 11.3.0 · [betaln](https://docs.octave.org/v11.3.0/Special-Functions.html#index-betaln) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/betaln.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `number` | Yes | Positive first parameter. |
| `b` | `number` | Yes | Positive second parameter. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.betaln","arguments":{"a":2,"b":3}}
```

**Result** · `structuredContent`

```json
{"value":-2.4849066497880004}
```

## octave.gamma

**Gamma function**

Evaluate Euler’s gamma function. For positive integers n the value is (n-1)!.

GNU Octave 11.3.0 · [gamma](https://docs.octave.org/v11.3.0/Special-Functions.html#index-gamma) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real argument excluding zero and negative integers. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.gamma","arguments":{"x":5}}
```

**Result** · `structuredContent`

```json
{"value":24}
```

## octave.gammainc

**Incomplete gamma function**

Compute the regularized lower incomplete gamma function.

GNU Octave 11.3.0 · [gammainc](https://docs.octave.org/v11.3.0/Special-Functions.html#index-gammainc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/gammainc.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Nonnegative upper integration limit. |
| `a` | `number` | Yes | Positive shape. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.gammainc","arguments":{"x":1,"a":2}}
```

**Result** · `structuredContent`

```json
{"value":0.26424111765711533}
```

## octave.gammaincinv

**Inverse incomplete gamma function**

Solve gammainc(x,a) = p for a finite x.

GNU Octave 11.3.0 · [gammaincinv](https://docs.octave.org/v11.3.0/Special-Functions.html#index-gammaincinv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/gammaincinv.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `p` | `number` | Yes | Probability from 0 inclusive to 1 exclusive. |
| `a` | `number` | Yes | Positive shape. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.gammaincinv","arguments":{"p":0.5,"a":1}}
```

**Result** · `structuredContent`

```json
{"value":0.6931471805599453}
```

## octave.lgamma

**Log gamma function**

Compute the natural logarithm of gamma(x) for positive x.

GNU Octave 11.3.0 · [lgamma](https://docs.octave.org/v11.3.0/Special-Functions.html#index-lgamma) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Positive argument. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.lgamma","arguments":{"x":5}}
```

**Result** · `structuredContent`

```json
{"value":3.1780538303479458}
```

## octave.gammaln

**Log gamma function (gammaln)**

Evaluate the logarithm of gamma(x) with the gammaln alias.

GNU Octave 11.3.0 · [gammaln](https://docs.octave.org/v11.3.0/Special-Functions.html#index-gammaln) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Positive argument. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.gammaln","arguments":{"x":4}}
```

**Result** · `structuredContent`

```json
{"value":1.791759469228055}
```

## octave.psi

**Digamma function**

Evaluate the logarithmic derivative of gamma at x.

GNU Octave 11.3.0 · [psi](https://docs.octave.org/v11.3.0/Special-Functions.html#index-psi) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/psi.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number excluding zero and negative integers. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.psi","arguments":{"x":1}}
```

**Result** · `structuredContent`

```json
{"value":-0.5772156649015329}
```
