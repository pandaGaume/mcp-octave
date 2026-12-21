# Integer arithmetic and combinatorics

[Index](README.md) · [Français](../fr/integer-arithmetic-and-combinatorics.md)

[`gcd`](#octavegcd) · [`lcm`](#octavelcm) · [`factorial`](#octavefactorial) · [`bincoeff`](#octavebincoeff) · [`nchoosek`](#octavenchoosek) · [`isprime`](#octaveisprime) · [`primes`](#octaveprimes) · [`factor`](#octavefactor)

## octave.gcd

**Greatest common divisor**

Compute the greatest common divisor of two integers.

GNU Octave 11.3.0 · [gcd](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-gcd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/gcd.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `integer [-256..256]` | Yes | First integer. |
| `b` | `integer [-256..256]` | Yes | Second integer. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.gcd","arguments":{"a":42,"b":30}}
```

**Result** · `structuredContent`

```json
{"value":6}
```

## octave.lcm

**Least common multiple**

Compute the least common multiple of two integers.

GNU Octave 11.3.0 · [lcm](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-lcm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/lcm.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `integer [-256..256]` | Yes | First integer. |
| `b` | `integer [-256..256]` | Yes | Second integer. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.lcm","arguments":{"a":12,"b":18}}
```

**Result** · `structuredContent`

```json
{"value":36}
```

## octave.factorial

**Factorial**

Compute n! as a double. Zero factorial is one.

GNU Octave 11.3.0 · [factorial](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-factorial) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/factorial.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [0..170]` | Yes | Integer from 0 to 170. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.factorial","arguments":{"n":6}}
```

**Result** · `structuredContent`

```json
{"value":720}
```

## octave.bincoeff

**Generalized binomial coefficient**

Compute the generalized binomial coefficient for real n and integer k.

GNU Octave 11.3.0 · [bincoeff](https://docs.octave.org/v11.3.0/Special-Functions.html#index-bincoeff) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/bincoeff.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `number` | Yes | Real upper argument. |
| `k` | `integer [0..256]` | Yes | Nonnegative integer index. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.bincoeff","arguments":{"n":4.5,"k":2}}
```

**Result** · `structuredContent`

```json
{"value":7.875000000000001}
```

## octave.nchoosek

**Count combinations**

Count the ways to choose k elements from n without repetition. Large counts may be rounded.

GNU Octave 11.3.0 · [nchoosek](https://docs.octave.org/v11.3.0/Basic-Statistical-Functions.html#index-nchoosek) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/nchoosek.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [0..256]` | Yes | Nonnegative integer size. |
| `k` | `integer [0..256]` | Yes | Integer from 0 to n. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.nchoosek","arguments":{"n":6,"k":2}}
```

**Result** · `structuredContent`

```json
{"value":15}
```

## octave.isprime

**Primality test**

Test whether the given nonnegative integer is prime.

GNU Octave 11.3.0 · [isprime](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isprime) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/isprime.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `integer [0..1000000]` | Yes | Integer from 0 to 1000000. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isprime","arguments":{"x":37}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.primes

**List primes up to n**

Return all prime numbers less than or equal to n in ascending order.

GNU Octave 11.3.0 · [primes](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-primes) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/primes.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [2..4096]` | Yes | Integer upper bound from 2 to 4096. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.primes","arguments":{"n":12}}
```

**Result** · `structuredContent`

```json
{"value":[2,3,5,7,11]}
```

## octave.factor

**Prime factors**

Return the prime factors of a positive integer in ascending order, repeated according to multiplicity.

GNU Octave 11.3.0 · [factor](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-factor) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/factor.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [2..1000000]` | Yes | Integer from 2 to 1000000. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.factor","arguments":{"n":60}}
```

**Result** · `structuredContent`

```json
{"value":[2,2,3,5]}
```
