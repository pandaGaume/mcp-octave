# Reproducible sampling

[Index](README.md) · [Français](../fr/reproducible-sampling.md)

[`rand`](#octaverand) · [`randn`](#octaverandn) · [`rande`](#octaverande) · [`randi`](#octaverandi) · [`randperm`](#octaverandperm) · [`randg`](#octaverandg) · [`randp`](#octaverandp) · [`sprand`](#octavesprand) · [`sprandn`](#octavesprandn) · [`sprandsym`](#octavesprandsym) · [`discrete_rnd`](#octavediscrete_rnd) · [`empirical_rnd`](#octaveempirical_rnd) · [`arch_rnd`](#octavearch_rnd) · [`arma_rnd`](#octavearma_rnd)

## octave.rand

**Draw uniform samples with an explicit seed**

GNU Octave 11.3.0 · [rand](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-rand) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/rand.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of samples. |
| `seed` | `integer [0..2147483647]` | Yes | Explicit integer seed for repeatable samples. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.rand","arguments":{"n":4,"seed":42}}
```

**Result** · `structuredContent`

```json
{"value":[0.6394267984578837,0.025010755222666936,0.27502931836911926,0.22321073814882275]}
```

## octave.randn

**Draw standard normal samples with an explicit seed**

GNU Octave 11.3.0 · [randn](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-randn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/rand.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of samples. |
| `seed` | `integer [0..2147483647]` | Yes | Explicit integer seed for repeatable samples. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.randn","arguments":{"n":4,"seed":42}}
```

**Result** · `structuredContent`

```json
{"value":[-0.006545920389467027,-0.47788141818317387,-0.7136510428612115,1.260321146904706]}
```

## octave.rande

**Draw unit exponential samples with an explicit seed**

GNU Octave 11.3.0 · [rande](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-rande) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/rand.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of samples. |
| `seed` | `integer [0..2147483647]` | Yes | Explicit integer seed for repeatable samples. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.rande","arguments":{"n":4,"seed":42}}
```

**Result** · `structuredContent`

```json
{"value":[0.012484501998502618,2.160282973630054,0.6444950515413338,2.731302246902581]}
```

## octave.randi

**Draw uniform integers from 1 to imax**

GNU Octave 11.3.0 · [randi](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-randi) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/rand.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `imax` | `integer [1..65536]` | Yes | Largest integer to draw. |
| `n` | `integer [1..256]` | Yes | Number of samples. |
| `seed` | `integer [0..2147483647]` | Yes | Explicit integer seed for repeatable samples. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.randi","arguments":{"imax":8,"n":4,"seed":42}}
```

**Result** · `structuredContent`

```json
{"value":[6,1,3,2]}
```

## octave.randperm

**Permute the integers from 1 to n**

GNU Octave 11.3.0 · [randperm](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-randperm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/rand.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of samples. |
| `seed` | `integer [0..2147483647]` | Yes | Explicit integer seed for repeatable samples. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.randperm","arguments":{"n":4,"seed":42}}
```

**Result** · `structuredContent`

```json
{"value":[3,2,1,4]}
```

## octave.randg

**Sample the unit-scale gamma distribution**

GNU Octave 11.3.0 · [randg](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-randg) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/rand.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `shape` | `number` | Yes | Positive shape parameter at most 1000000. |
| `n` | `integer [1..256]` | Yes | Number of samples. |
| `seed` | `integer [0..2147483647]` | Yes | Explicit integer seed for repeatable samples. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.randg","arguments":{"shape":2,"n":4,"seed":42}}
```

**Result** · `structuredContent`

```json
{"value":[1.658230194759765,0.9046858240524707,0.5582836951170408,2.983917489719851]}
```

## octave.randp

**Sample the Poisson distribution**

GNU Octave 11.3.0 · [randp](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-randp) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/rand.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `lambda` | `number` | Yes | Rate from 0 to 1000000. |
| `n` | `integer [1..256]` | Yes | Number of samples. |
| `seed` | `integer [0..2147483647]` | Yes | Explicit integer seed for repeatable samples. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.randp","arguments":{"lambda":3,"n":4,"seed":42}}
```

**Result** · `structuredContent`

```json
{"value":[2,2,0,3]}
```

## octave.sprand

**Generate a sparse square matrix (uniform)**

GNU Octave 11.3.0 · [sprand](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-sprand) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/sprand.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..32]` | Yes | Order of the square matrix. |
| `density` | `number` | Yes | Density between 0 and 1. |
| `seed` | `integer [0..2147483647]` | Yes | Explicit integer seed for repeatable samples. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.sprand","arguments":{"n":3,"density":0.4,"seed":42}}
```

**Result** · `structuredContent`

```json
{"value":[[0,0.8921795677048454,0],[0.6766994874229113,0.08693883262941615,0],[0,0.7364712141640124,0]]}
```

## octave.sprandn

**Generate a sparse square matrix (normal)**

GNU Octave 11.3.0 · [sprandn](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-sprandn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/sprandn.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..32]` | Yes | Order of the square matrix. |
| `density` | `number` | Yes | Density between 0 and 1. |
| `seed` | `integer [0..2147483647]` | Yes | Explicit integer seed for repeatable samples. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.sprandn","arguments":{"n":3,"density":0.4,"seed":42}}
```

**Result** · `structuredContent`

```json
{"value":[[0,-0.7136510428612115,0],[-0.47788141818317387,1.260321146904706,0],[0,-0.006545920389467027,0]]}
```

## octave.sprandsym

**Generate a sparse square matrix (symmetric)**

GNU Octave 11.3.0 · [sprandsym](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-sprandsym) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/sprandsym.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..32]` | Yes | Order of the square matrix. |
| `density` | `number` | Yes | Density between 0 and 1. |
| `seed` | `integer [0..2147483647]` | Yes | Explicit integer seed for repeatable samples. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.sprandsym","arguments":{"n":3,"density":0.4,"seed":42}}
```

**Result** · `structuredContent`

```json
{"value":[[-0.006545920389467027,-0.7136510428612115,0],[-0.7136510428612115,-0.47788141818317387,0],[0,0,0]]}
```

## octave.discrete_rnd

**Draw values from a weighted discrete distribution**

GNU Octave 11.3.0 · [discrete_rnd](https://docs.octave.org/v11.3.0/Random-Number-Generation.html#index-discrete_005frnd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/discrete_rnd.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `v` | `number [1..256]` | Yes | Discrete support values. |
| `weights` | `number [1..256]` | Yes | Nonnegative weights with positive finite sum. |
| `n` | `integer [1..256]` | Yes | Number of samples. |
| `seed` | `integer [0..2147483647]` | Yes | Explicit integer seed for repeatable samples. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.discrete_rnd","arguments":{"v":[1,2],"weights":[1,2],"n":4,"seed":42}}
```

**Result** · `structuredContent`

```json
{"value":[2,1,1,1]}
```

## octave.empirical_rnd

**Resample observations with replacement**

GNU Octave 11.3.0 · [empirical_rnd](https://docs.octave.org/v11.3.0/Random-Number-Generation.html#index-empirical_005frnd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/empirical_rnd.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Input samples. |
| `n` | `integer [1..256]` | Yes | Number of samples. |
| `seed` | `integer [0..2147483647]` | Yes | Explicit integer seed for repeatable samples. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.empirical_rnd","arguments":{"x":[1,4,9],"n":4,"seed":42}}
```

**Result** · `structuredContent`

```json
{"value":[4,1,1,1]}
```

## octave.arch_rnd

**Simulate an ARCH series with an explicit seed**

GNU Octave 11.3.0 · [arch_rnd](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-arch_005frnd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/arch_rnd.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `number [1..16]` | Yes | Variance equation parameters. |
| `b` | `number [1..16]` | Yes | Mean equation parameters. |
| `n` | `integer [1..256]` | Yes | Number of samples. |
| `seed` | `integer [0..2147483647]` | Yes | Explicit integer seed for repeatable samples. |

**Output** · `value number [1..∞]`

GNU Octave 11.3.0 reuses the requested length as a loop index in arch_rnd. The [slot adapter](../../c/cpp/octave/mcp_octave_adapter.m) evaluates the documented recurrence with Octave's seeded normal generator. The first entries of a and b are the variance and mean intercepts. The remaining entries start at lag one. The result always has n samples.

**Example** · `tools/call`

```json
{"name":"octave.arch_rnd","arguments":{"a":[1,0.2],"b":[0.5,0.25],"n":4,"seed":42}}
```

**Result** · `structuredContent`

```json
{"value":[0.49345407961053295,0.14548005404623354,-0.1933968977259346,1.777393576245072]}
```

## octave.arma_rnd

**Simulate an ARMA series with an explicit seed**

GNU Octave 11.3.0 · [arma_rnd](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-arma_005frnd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/arma_rnd.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `number [1..16]` | Yes | Autoregressive coefficients. |
| `b` | `number [1..16]` | Yes | Moving-average coefficients. |
| `variance` | `number` | Yes | Nonnegative innovation variance. |
| `n` | `integer [1..256]` | Yes | Number of samples. |
| `seed` | `integer [0..2147483647]` | Yes | Explicit integer seed for repeatable samples. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.arma_rnd","arguments":{"a":[0.2],"b":[0.1],"variance":1,"n":4,"seed":42}}
```

**Result** · `structuredContent`

```json
{"value":[-0.8574082235395317,1.0174743979106784,-0.8536912096752349,-1.1484315626703736]}
```
