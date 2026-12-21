# Additional numerical operations

[Index](README.md) · [Français](../fr/additional-numerical-operations.md)

[`list_primes`](#octavelist_primes) · [`rats`](#octaverats) · [`polyout`](#octavepolyout) · [`dither`](#octavedither)

## octave.list_primes

**Return the first n primes**

GNU Octave 11.3.0 · [list_primes](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-list_005fprimes) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/miscellaneous/list_primes.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..1024]` | Yes | Number of primes. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.list_primes","arguments":{"n":6}}
```

**Result** · `structuredContent`

```json
{"value":[2,3,5,7,11,13]}
```

## octave.rats

**Format a scalar as a rational approximation**

GNU Octave 11.3.0 · [rats](https://docs.octave.org/v11.3.0/Rational-Approximations.html#index-rats) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/pr-output.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real scalar. |

**Output** · `value string`

**Example** · `tools/call`

```json
{"name":"octave.rats","arguments":{"x":1.5}}
```

**Result** · `structuredContent`

```json
{"value":"          3/2"}
```

## octave.polyout

**Format a polynomial in the variable s**

GNU Octave 11.3.0 · [polyout](https://docs.octave.org/v11.3.0/Miscellaneous-Functions.html#index-polyout) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polyout.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `p` | `number [1..256]` | Yes | Coefficients in descending powers. |

**Output** · `value string`

**Example** · `tools/call`

```json
{"name":"octave.polyout","arguments":{"p":[1,-3,2]}}
```

**Result** · `structuredContent`

```json
{"value":"1*s^2 - 3*s^1 + 2"}
```

## octave.dither

**Dither a grayscale array to a binary image**

GNU Octave 11.3.0 · [dither](https://docs.octave.org/v11.3.0/Representing-Images.html#index-dither) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/dither.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Yes | Grayscale values from 0 to 1. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.dither","arguments":{"A":[[0,1],[1,0]]}}
```

**Result** · `structuredContent`

```json
{"value":[[0,1],[1,0]]}
```
