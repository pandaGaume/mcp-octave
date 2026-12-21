# Solver interfaces

[Index](README.md) · [Français](../fr/solver-interfaces.md)

[`solve_linear`](#octavesolve_linear) · [`det`](#octavedet) · [`matrix_decompose`](#octavematrix_decompose) · [`eigenvalues`](#octaveeigenvalues) · [`polynomial_roots`](#octavepolynomial_roots) · [`fft`](#octavefft) · [`interpolate`](#octaveinterpolate) · [`find_root`](#octavefind_root) · [`solve_nonlinear`](#octavesolve_nonlinear) · [`minimize`](#octaveminimize) · [`integrate`](#octaveintegrate) · [`solve_ode`](#octavesolve_ode) · [`info`](#octaveinfo)

## octave.solve_linear

**Solve a linear system**

Solve A*x = b for a nonsingular square real matrix. Return x as a JSON array.

GNU Octave 11.3.0 · [linsolve](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-linsolve) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/linsolve.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..∞] [1..∞]` | Yes | Square matrix, one array per row. |
| `b` | `number [1..∞]` | Yes | Right-hand side, one value per row. |

**Output** · `x number [1..∞]`

The original text response keeps the flat solution vector.

**Example** · `tools/call`

```json
{"name":"octave.solve_linear","arguments":{"A":[[3,1],[2,4]],"b":[9,16]}}
```

**Result** · `structuredContent`

```json
{"x":[2,3]}
```

## octave.det

**Compute a determinant**

Compute the determinant of a real square matrix. The result is returned in value.

GNU Octave 11.3.0 · [det](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-det) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/det.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..∞] [1..∞]` | Yes | A nonempty array of rows of finite real numbers. Each row must have as many entries as there are rows. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.det","arguments":{"A":[[4,1],[1,3]]}}
```

**Result** · `structuredContent`

```json
{"value":11}
```

## octave.matrix_decompose

**Factor a matrix**

Factor a real matrix. SVD returns U,S,V with A=U*S*V'. QR returns Q,R with A=Q*R. LU returns L,U,P with P*A=L*U.

GNU Octave 11.3.0 · [svd](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-svd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/svd.cc)) · [qr](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-qr) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/qr.cc)) · [lu](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-lu) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/lu.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..128] [1..128]` | Yes | Rectangular array of real rows, all of the same length. |
| `method` | `string` | Yes | Choose svd, qr or lu. `svd`, `qr`, `lu` |

**Output** · `U number [1..∞] [1..∞]`, `S number [1..∞] [1..∞]`, `V number [1..∞] [1..∞]` or `Q number [1..∞] [1..∞]`, `R number [1..∞] [1..∞]` or `L number [1..∞] [1..∞]`, `U number [1..∞] [1..∞]`, `P number [1..∞] [1..∞]`

SVD → U, S, V · QR → Q, R · LU → L, U, P

**Example** · `tools/call`

```json
{"name":"octave.matrix_decompose","arguments":{"A":[[1,2],[4,3]],"method":"svd"}}
```

**Result** · `structuredContent`

```json
{"U":[[-0.38268343236509,-0.923879532511287],[-0.923879532511287,0.38268343236508984]],"S":[[5.39834563766817,0],[0,0.92620968266859]],"V":[[-0.7554539549957063,0.655201741360129],[-0.655201741360129,-0.7554539549957063]]}
```

## octave.eigenvalues

**Compute eigenpairs**

Return values and the matching columns of vectors. Each has real and imag arrays. No sorting is guaranteed.

GNU Octave 11.3.0 · [eig](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-eig) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/eig.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..128] [1..128]` | Yes | Real square matrix, one array per row. |

**Output** · `values { real number [1..∞], imag number [1..∞] }`, `vectors { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`

**Example** · `tools/call`

```json
{"name":"octave.eigenvalues","arguments":{"A":[[2,1],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"values":{"real":[2,3],"imag":[0,0]},"vectors":{"real":[[1,0.7071067811865475],[0,0.7071067811865475]],"imag":[[0,0],[0,0]]}}
```

## octave.polynomial_roots

**Find polynomial roots**

Return all roots as roots.real and roots.imag in matching order. Root order is unspecified.

GNU Octave 11.3.0 · [roots](https://docs.octave.org/v11.3.0/Finding-Roots.html#index-roots) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/roots.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `coefficients` | `number [2..129]` | Yes | Descending powers, including zeros. The leading coefficient must be nonzero. |

**Output** · `roots { real number [1..∞], imag number [1..∞] }`

**Example** · `tools/call`

```json
{"name":"octave.polynomial_roots","arguments":{"coefficients":[1,0,1]}}
```

**Result** · `structuredContent`

```json
{"roots":{"real":[0,0],"imag":[1,-1]}}
```

## octave.fft

**Compute a Fourier transform**

Transform a vector with fft or ifft. Return real and imag arrays in Octave frequency order.

GNU Octave 11.3.0 · [fft](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-fft) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/fft.cc)) · [ifft](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-ifft) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/fft.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `real` | `number [1..∞]` | Yes | Real components of the input vector. |
| `imag` | `number [1..∞]` | No | Imaginary components of the same length. Defaults to zero. |
| `inverse` | `boolean` | No | Use the inverse transform if true. |

**Output** · `real number [1..∞]`, `imag number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.fft","arguments":{"real":[1,2,3,4]}}
```

**Result** · `structuredContent`

```json
{"real":[10,-2,-2,-2],"imag":[0,2,0,-2]}
```

## octave.interpolate

**Interpolate samples**

Interpolate 1D data or a 2D grid at points inside the sampled domain. Return a values array.

GNU Octave 11.3.0 · [interp1](https://docs.octave.org/v11.3.0/One_002ddimensional-Interpolation.html#index-interp1) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/interp1.m)) · [interp2](https://docs.octave.org/v11.3.0/Multi_002ddimensional-Interpolation.html#index-interp2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/interp2.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [2..∞]` | Yes | Strictly increasing x coordinates. |
| `y` | `number [2..∞]` | Yes | 1D samples or strictly increasing y coordinates of a 2D grid. |
| `z` | `number [1..∞] [1..∞]` | No | 2D only. Rows correspond to y and columns to x. Supply yq too. |
| `xq` | `number [1..∞]` | Yes | Requested x coordinates inside the domain. |
| `yq` | `number [1..∞]` | No | 2D only. One y coordinate paired with each xq entry. |
| `method` | `string` | No | Interpolation method, linear by default. `linear`, `nearest`, `pchip`, `spline` |

Supply these together · `z`, `yq`.

**Output** · `values number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.interpolate","arguments":{"x":[0,1,2],"y":[0,1],"z":[[0,2,4],[3,5,7]],"xq":[0.25,1.5],"yq":[0.5,1],"method":"linear"}}
```

**Result** · `structuredContent`

```json
{"values":[2,6]}
```

## octave.find_root

**Find a real root**

Find a zero of a continuous scalar function with fzero. Return x, fx and info.

GNU Octave 11.3.0 · [fzero](https://docs.octave.org/v11.3.0/Solvers.html#index-fzero) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/fzero.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Yes | Expression in x, e.g. x^2-2. |
| `bracket` | `number [2..2]` | Yes | Increasing endpoints with opposite function signs or a zero at an endpoint. |

**Output** · `x number`, `fx number`, `info integer`

**Example** · `tools/call`

```json
{"name":"octave.find_root","arguments":{"expression":"x^2-2","bracket":[0,2]}}
```

**Result** · `structuredContent`

```json
{"x":1.414213562373095,"fx":-4.440892098500626e-16,"info":1}
```

## octave.solve_nonlinear

**Solve nonlinear equations**

Solve F(x) = 0 from an initial guess with fsolve. Return x, the residual norm and the solver status info.

GNU Octave 11.3.0 · [fsolve](https://docs.octave.org/v11.3.0/Solvers.html#index-fsolve) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/fsolve.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `equations` | `string [1..512] [1..64]` | Yes | One expression per unknown, each equal to zero. Use x1, x2, etc., e.g. x1^2+x2^2-5. |
| `x0` | `number [1..64]` | Yes | Initial values in variable order. |

**Output** · `x number [1..∞]`, `residual number`, `info integer`

**Example** · `tools/call`

```json
{"name":"octave.solve_nonlinear","arguments":{"equations":["x1^2+x2^2-5","x1-x2+1"],"x0":[0.9,1.9]}}
```

**Result** · `structuredContent`

```json
{"x":[1.000000000006033,2.000000000006033],"residual":3.6197711494878604e-11,"info":1}
```

## octave.minimize

**Minimize an objective**

Minimize a scalar objective with fminbnd on bounds or fminunc from x0. Return x, value and info. The minimum may be local.

GNU Octave 11.3.0 · [fminbnd](https://docs.octave.org/v11.3.0/Minimizers.html#index-fminbnd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/fminbnd.m)) · [fminunc](https://docs.octave.org/v11.3.0/Minimizers.html#index-fminunc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/fminunc.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Yes | Use x with bounds or x1, x2, etc. with x0. |
| `bounds` | `number [2..2]` | No | Two increasing bounds for x. Omit x0. |
| `x0` | `number [1..64]` | No | Initial point for unconstrained minimization. Omit bounds. |

Supply exactly one of `bounds`, `x0`.

**Output** · `x number / number [1..∞]`, `value number`, `info integer`

**Example** · `tools/call`

```json
{"name":"octave.minimize","arguments":{"expression":"(x1-1)^2+(x2-2)^2","x0":[0,0]}}
```

**Result** · `structuredContent`

```json
{"x":[1.000000003290429,1.9999999815083775],"value":3.5276702430577736e-16,"info":1}
```

## octave.integrate

**Integrate a function**

Integrate a real function over a finite interval with quadgk. Return value and error_estimate.

GNU Octave 11.3.0 · [quadgk](https://docs.octave.org/v11.3.0/Functions-of-One-Variable.html#index-quadgk) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/quadgk.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Yes | Integrand in x, e.g. sin(x). |
| `a` | `number` | Yes | Lower limit. |
| `b` | `number` | Yes | Upper limit. |

**Output** · `value number`, `error_estimate number`

**Example** · `tools/call`

```json
{"name":"octave.integrate","arguments":{"expression":"sin(x)","a":0,"b":3.141592653589793}}
```

**Result** · `structuredContent`

```json
{"value":1.9999999999999998,"error_estimate":1.3991715772099234e-13}
```

## octave.solve_ode

**Solve an initial value problem**

Solve y'=f(t,y). Return t and y with one row per requested time. Limit the total number of time and state values to 4096.

GNU Octave 11.3.0 · [ode45](https://docs.octave.org/v11.3.0/Matlab_002dcompatible-solvers.html#index-ode45) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/ode/ode45.m)) · [ode15s](https://docs.octave.org/v11.3.0/Matlab_002dcompatible-solvers.html#index-ode15s) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/ode/ode15s.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `derivatives` | `string [1..512] [1..64]` | Yes | One right-hand side per state in t, y1, y2, etc. For an oscillator use ["y2","-y1"]. |
| `times` | `number [2..2048]` | Yes | Strictly increasing sample times, starting at the initial time. |
| `y0` | `number [1..64]` | Yes | Initial state in derivative order. |
| `method` | `string` | No | Choose ode45 for general use or ode15s for stiff systems. `ode45`, `ode15s` |

**Output** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.solve_ode","arguments":{"derivatives":["-y1"],"y0":[1],"times":[0,0.5,1],"method":"ode45"}}
```

**Result** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.6065306601512218],[0.3678794421599676]]}
```

## octave.info

**Inspect GNU Octave**

Return the embedded Octave version and locally installed package names and versions.

GNU Octave 11.3.0 · [version](https://docs.octave.org/v11.3.0/System-Information.html#index-version) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/miscellaneous/version.m)) · [pkg](https://docs.octave.org/v11.3.0/Packages.html#index-pkg) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/pkg/pkg.m))

No arguments.

**Output** · `version string`, `packages { name string, version string }[]`

**Example** · `tools/call`

```json
{"name":"octave.info","arguments":{}}
```

**Result** · `structuredContent`

```json
{"version":"11.3.0","packages":[{"name":"audio","version":"2.0.11"},{"name":"biosig","version":"3.9.5"},{"name":"cfitsio","version":"0.0.8"},{"name":"coder","version":"1.11.1"},{"name":"communications","version":"1.2.7"},{"name":"control","version":"4.2.1"},{"name":"data-smoothing","version":"1.3.0"},{"name":"database","version":"2.4.4"},{"name":"dataframe","version":"1.2.0"},{"name":"datatypes","version":"1.2.3"},{"name":"dicom","version":"0.7.2"},{"name":"financial","version":"0.5.4"},{"name":"fl-core","version":"1.0.2"},{"name":"fuzzy-logic-toolkit","version":"0.6.2"},{"name":"ga","version":"0.10.4"},{"name":"general","version":"2.1.4"},{"name":"generate_html","version":"0.3.3"},{"name":"geometry","version":"4.1.0"},{"name":"gsl","version":"2.1.1"},{"name":"image","version":"2.20.0"},{"name":"image-acquisition","version":"0.3.3"},{"name":"instrument-control","version":"0.10.1"},{"name":"interval","version":"3.2.2"},{"name":"io","version":"2.7.1"},{"name":"linear-algebra","version":"2.2.4"},{"name":"lssa","version":"0.1.4"},{"name":"ltfat","version":"2.6.0"},{"name":"mapping","version":"1.4.3"},{"name":"matgeom","version":"1.2.4"},{"name":"miscellaneous","version":"1.3.3"},{"name":"mqtt","version":"0.0.7"},{"name":"nan","version":"3.7.2"},{"name":"netcdf","version":"1.0.20"},{"name":"nurbs","version":"1.4.4"},{"name":"ocs","version":"0.1.5"},{"name":"octproj","version":"3.1.0"},{"name":"optim","version":"1.6.3"},{"name":"optiminterp","version":"0.3.7"},{"name":"parallel","version":"4.0.2"},{"name":"quaternion","version":"2.4.2"},{"name":"queueing","version":"1.2.8"},{"name":"signal","version":"1.4.7"},{"name":"sockets","version":"1.5.0"},{"name":"sparsersb","version":"1.0.9"},{"name":"splines","version":"1.3.5"},{"name":"statistics","version":"1.8.3"},{"name":"stk","version":"2.8.1"},{"name":"strings","version":"1.3.1"},{"name":"struct","version":"1.0.18"},{"name":"symbolic","version":"3.2.2"},{"name":"tablicious","version":"0.4.7"},{"name":"tsa","version":"4.6.3"},{"name":"video","version":"2.1.3"},{"name":"windows","version":"1.7.0"},{"name":"zeromq","version":"1.5.7"}]}
```
