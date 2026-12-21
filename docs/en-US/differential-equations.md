# Differential equations

[Index](README.md) · [Français](../fr/differential-equations.md)

[`ode45`](#octaveode45) · [`ode23`](#octaveode23) · [`ode23s`](#octaveode23s) · [`ode15s`](#octaveode15s) · [`lsode`](#octavelsode) · [`ode15i`](#octaveode15i) · [`dassl`](#octavedassl) · [`daspk`](#octavedaspk) · [`dasrt`](#octavedasrt) · [`decic`](#octavedecic)

## octave.ode45

**Integrate an initial value problem using Dormand-Prince**

GNU Octave 11.3.0 · [ode45](https://docs.octave.org/v11.3.0/Matlab_002dcompatible-solvers.html#index-ode45) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/ode/ode45.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `derivatives` | `string [1..512] [1..64]` | Yes | One expression per derivative in t and y1, y2, etc.. |
| `times` | `number [2..2048]` | Yes | Strictly increasing times. |
| `y0` | `number [1..64]` | Yes | Initial state vector. |

**Output** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ode45","arguments":{"derivatives":["-y1"],"times":[0,0.5,1],"y0":[1]}}
```

**Result** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.6065306601512218],[0.3678794421599676]]}
```

## octave.ode23

**Integrate an initial value problem using Bogacki-Shampine**

GNU Octave 11.3.0 · [ode23](https://docs.octave.org/v11.3.0/Matlab_002dcompatible-solvers.html#index-ode23) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/ode/ode23.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `derivatives` | `string [1..512] [1..64]` | Yes | One expression per derivative in t and y1, y2, etc.. |
| `times` | `number [2..2048]` | Yes | Strictly increasing times. |
| `y0` | `number [1..64]` | Yes | Initial state vector. |

**Output** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ode23","arguments":{"derivatives":["-y1"],"times":[0,0.5,1],"y0":[1]}}
```

**Result** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.6065306371730003],[0.36787941338675356]]}
```

## octave.ode23s

**Integrate an initial value problem using Rosenbrock**

GNU Octave 11.3.0 · [ode23s](https://docs.octave.org/v11.3.0/Matlab_002dcompatible-solvers.html#index-ode23s) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/ode/ode23s.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `derivatives` | `string [1..512] [1..64]` | Yes | One expression per derivative in t and y1, y2, etc.. |
| `times` | `number [2..2048]` | Yes | Strictly increasing times. |
| `y0` | `number [1..64]` | Yes | Initial state vector. |

**Output** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ode23s","arguments":{"derivatives":["-y1"],"times":[0,0.5,1],"y0":[1]}}
```

**Result** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.6065336800144754],[0.36787803151919574]]}
```

## octave.ode15s

**Integrate an initial value problem using BDF**

GNU Octave 11.3.0 · [ode15s](https://docs.octave.org/v11.3.0/Matlab_002dcompatible-solvers.html#index-ode15s) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/ode/ode15s.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `derivatives` | `string [1..512] [1..64]` | Yes | One expression per derivative in t and y1, y2, etc.. |
| `times` | `number [2..2048]` | Yes | Strictly increasing times. |
| `y0` | `number [1..64]` | Yes | Initial state vector. |

**Output** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ode15s","arguments":{"derivatives":["-y1"],"times":[0,0.5,1],"y0":[1]}}
```

**Result** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.6065306739797381],[0.3678795404204089]]}
```

## octave.lsode

**Integrate an initial value problem using LSODE**

GNU Octave 11.3.0 · [lsode](https://docs.octave.org/v11.3.0/Ordinary-Differential-Equations.html#index-lsode) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/lsode.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `derivatives` | `string [1..512] [1..64]` | Yes | One expression per derivative in t and y1, y2, etc.. |
| `times` | `number [2..2048]` | Yes | Strictly increasing times. |
| `y0` | `number [1..64]` | Yes | Initial state vector. |

**Output** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.lsode","arguments":{"derivatives":["-y1"],"times":[0,0.5,1],"y0":[1]}}
```

**Result** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.6065306216329703],[0.36787944170798453]]}
```

## octave.ode15i

**Solve implicit equations F(y,y′,t) = 0 with ode15i**

GNU Octave 11.3.0 · [ode15i](https://docs.octave.org/v11.3.0/Matlab_002dcompatible-solvers.html#index-ode15i) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/ode/ode15i.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `equations` | `string [1..512] [1..64]` | Yes | One residual per state. For n states use x1 to xn for y, the next n variables for slopes, then time. |
| `times` | `number [2..256]` | Yes | Strictly increasing times. |
| `y0` | `number [1..16]` | Yes | Initial state vector. |
| `yp0` | `number [1..16]` | Yes | Initial state derivatives. |

**Output** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ode15i","arguments":{"equations":["x1+x2"],"times":[0,0.5,1],"y0":[1],"yp0":[-1]}}
```

**Result** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.6065306739797381],[0.3678795404204089]]}
```

## octave.dassl

**Solve implicit equations F(y,y′,t) = 0 with dassl**

GNU Octave 11.3.0 · [dassl](https://docs.octave.org/v11.3.0/Differential_002dAlgebraic-Equations.html#index-dassl) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/dassl.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `equations` | `string [1..512] [1..64]` | Yes | One residual per state. For n states use x1 to xn for y, the next n variables for slopes, then time. |
| `times` | `number [2..256]` | Yes | Strictly increasing times. |
| `y0` | `number [1..16]` | Yes | Initial state vector. |
| `yp0` | `number [1..16]` | Yes | Initial state derivatives. |

**Output** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.dassl","arguments":{"equations":["x1+x2"],"times":[0,0.5,1],"y0":[1],"yp0":[-1]}}
```

**Result** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.606530639365881],[0.3678794587569736]]}
```

## octave.daspk

**Solve implicit equations F(y,y′,t) = 0 with daspk**

GNU Octave 11.3.0 · [daspk](https://docs.octave.org/v11.3.0/Differential_002dAlgebraic-Equations.html#index-daspk) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/daspk.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `equations` | `string [1..512] [1..64]` | Yes | One residual per state. For n states use x1 to xn for y, the next n variables for slopes, then time. |
| `times` | `number [2..256]` | Yes | Strictly increasing times. |
| `y0` | `number [1..16]` | Yes | Initial state vector. |
| `yp0` | `number [1..16]` | Yes | Initial state derivatives. |

**Output** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.daspk","arguments":{"equations":["x1+x2"],"times":[0,0.5,1],"y0":[1],"yp0":[-1]}}
```

**Result** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.606530639365881],[0.3678794587569736]]}
```

## octave.dasrt

**Solve implicit equations F(y,y′,t) = 0 with dasrt**

GNU Octave 11.3.0 · [dasrt](https://docs.octave.org/v11.3.0/Differential_002dAlgebraic-Equations.html#index-dasrt) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/dasrt.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `equations` | `string [1..512] [1..64]` | Yes | One residual per state. For n states use x1 to xn for y, the next n variables for slopes, then time. |
| `times` | `number [2..256]` | Yes | Strictly increasing times. |
| `y0` | `number [1..16]` | Yes | Initial state vector. |
| `yp0` | `number [1..16]` | Yes | Initial state derivatives. |

**Output** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.dasrt","arguments":{"equations":["x1+x2"],"times":[0,0.5,1],"y0":[1],"yp0":[-1]}}
```

**Result** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.606530639365881],[0.3678794587569736]]}
```

## octave.decic

**Compute consistent initial slopes with the initial state fixed**

GNU Octave 11.3.0 · [decic](https://docs.octave.org/v11.3.0/Matlab_002dcompatible-solvers.html#index-decic) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/ode/decic.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `equations` | `string [1..512] [1..64]` | Yes | One residual per state. For n states use x1 to xn for y, the next n variables for slopes, then time. |
| `t` | `number` | Yes | Initial time. |
| `y0` | `number [1..16]` | Yes | Initial state vector. |
| `yp0` | `number [1..16]` | Yes | Initial state derivatives. |

**Output** · `y number [1..∞]`, `yp number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.decic","arguments":{"equations":["x1+x2"],"t":0,"y0":[1],"yp0":[0]}}
```

**Result** · `structuredContent`

```json
{"y":[1],"yp":[-1]}
```
