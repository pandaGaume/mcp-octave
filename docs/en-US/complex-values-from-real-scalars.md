# Complex values from real scalars

[Index](README.md) · [Français](../fr/complex-values-from-real-scalars.md)

[`complex`](#octavecomplex) · [`real`](#octavereal) · [`imag`](#octaveimag) · [`conj`](#octaveconj) · [`cplxpair`](#octavecplxpair)

## octave.complex

**Build a complex number**

Combine real and imaginary parts and return one element in each component vector.

GNU Octave 11.3.0 · [complex](https://docs.octave.org/v11.3.0/Numeric-Data-Types.html#index-complex) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `real` | `number` | Yes | Real part. |
| `imag` | `number` | Yes | Imaginary part. |

**Output** · `value { real number [1..∞], imag number [1..∞] }`

**Example** · `tools/call`

```json
{"name":"octave.complex","arguments":{"real":3,"imag":4}}
```

**Result** · `structuredContent`

```json
{"value":{"real":[3],"imag":[4]}}
```

## octave.real

**Real part**

Extract the real part, equal to x for a real input.

GNU Octave 11.3.0 · [real](https://docs.octave.org/v11.3.0/Complex-Arithmetic.html#index-real) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.real","arguments":{"x":-2}}
```

**Result** · `structuredContent`

```json
{"value":-2}
```

## octave.imag

**Imaginary part**

Extract the imaginary part, zero for a real input.

GNU Octave 11.3.0 · [imag](https://docs.octave.org/v11.3.0/Complex-Arithmetic.html#index-imag) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.imag","arguments":{"x":-2}}
```

**Result** · `structuredContent`

```json
{"value":0}
```

## octave.conj

**Complex conjugate**

Compute the conjugate, unchanged for a real input.

GNU Octave 11.3.0 · [conj](https://docs.octave.org/v11.3.0/Complex-Arithmetic.html#index-conj) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real number. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.conj","arguments":{"x":-2}}
```

**Result** · `structuredContent`

```json
{"value":-2}
```

## octave.cplxpair

**Sort with cplxpair**

Apply cplxpair to a real vector. Real entries are returned in ascending order.

GNU Octave 11.3.0 · [cplxpair](https://docs.octave.org/v11.3.0/Complex-Arithmetic.html#index-cplxpair) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/cplxpair.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..128]` | Yes | Real vector of at most 128 entries. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.cplxpair","arguments":{"x":[4,2,3]}}
```

**Result** · `structuredContent`

```json
{"value":[2,3,4]}
```
