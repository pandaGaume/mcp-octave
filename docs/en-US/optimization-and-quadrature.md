# Optimization and quadrature

[Index](README.md) · [Français](../fr/optimization-and-quadrature.md)

[`humps`](#octavehumps) · [`ols`](#octaveols) · [`gls`](#octavegls) · [`lscov`](#octavelscov) · [`lsqnonneg`](#octavelsqnonneg) · [`pqpnonneg`](#octavepqpnonneg) · [`qp`](#octaveqp) · [`glpk`](#octaveglpk) · [`sqp`](#octavesqp) · [`fminsearch`](#octavefminsearch) · [`fminbnd`](#octavefminbnd) · [`fminunc`](#octavefminunc) · [`fsolve`](#octavefsolve) · [`fzero`](#octavefzero) · [`quad`](#octavequad) · [`quadv`](#octavequadv) · [`quadl`](#octavequadl) · [`quadgk`](#octavequadgk) · [`quadcc`](#octavequadcc) · [`integral`](#octaveintegral) · [`dblquad`](#octavedblquad) · [`quad2d`](#octavequad2d) · [`integral2`](#octaveintegral2) · [`triplequad`](#octavetriplequad) · [`integral3`](#octaveintegral3) · [`trapz`](#octavetrapz) · [`cumtrapz`](#octavecumtrapz) · [`colloc`](#octavecolloc) · [`movfun`](#octavemovfun)

## octave.humps

**Evaluate the two-peak test function**

GNU Octave 11.3.0 · [humps](https://docs.octave.org/v11.3.0/Minimizers.html#index-humps) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/humps.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Input samples. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.humps","arguments":{"x":[0,0.5,1]}}
```

**Result** · `structuredContent`

```json
{"value":[5.176470588235294,19,16]}
```

## octave.ols

**Fit ordinary least squares**

GNU Octave 11.3.0 · [ols](https://docs.octave.org/v11.3.0/Linear-Least-Squares.html#index-ols) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/ols.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `y` | `number [1..256]` | Yes | Observed values. |
| `X` | `number [1..64] [1..64]` | Yes | Design matrix with observations in rows. |

**Output** · `beta number [1..∞] [1..∞]`, `covariance number [1..∞] [1..∞]`, `residuals number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ols","arguments":{"y":[1,3,5],"X":[[1,0],[1,1],[1,2]]}}
```

**Result** · `structuredContent`

```json
{"beta":[[0.9999999999999994],[2.0000000000000004]],"covariance":[[3.0814879110195774e-31]],"residuals":[[5.551115123125783e-16],[0],[0]]}
```

## octave.gls

**Fit generalized least squares with known covariance**

GNU Octave 11.3.0 · [gls](https://docs.octave.org/v11.3.0/Linear-Least-Squares.html#index-gls) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/gls.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `y` | `number [1..16]` | Yes | Observed values. |
| `X` | `number [1..16] [1..16]` | Yes | Design matrix with observations in rows. |
| `covariance` | `number [1..16] [1..16]` | Yes | Observation covariance matrix. |

**Output** · `beta number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.gls","arguments":{"y":[1,3,5],"X":[[1,0],[1,1],[1,2]],"covariance":[[1,0,0],[0,1,0],[0,0,1]]}}
```

**Result** · `structuredContent`

```json
{"beta":[[0.9999999999999992],[2.0000000000000004]]}
```

## octave.lscov

**Solve a linear least-squares problem**

GNU Octave 11.3.0 · [lscov](https://docs.octave.org/v11.3.0/Linear-Least-Squares.html#index-lscov) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/lscov.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input matrix. |
| `b` | `number [1..256]` | Yes | Right-hand side. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.lscov","arguments":{"A":[[1,0],[1,1],[1,2]],"b":[1,3,5]}}
```

**Result** · `structuredContent`

```json
{"value":[0.9999999999999997,1.9999999999999991]}
```

## octave.lsqnonneg

**Fit linear coefficients constrained to be nonnegative**

GNU Octave 11.3.0 · [lsqnonneg](https://docs.octave.org/v11.3.0/Linear-Least-Squares.html#index-lsqnonneg) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/lsqnonneg.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input matrix. |
| `b` | `number [1..256]` | Yes | Right-hand side. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.lsqnonneg","arguments":{"A":[[1,0],[1,1],[1,2]],"b":[1,3,5]}}
```

**Result** · `structuredContent`

```json
{"value":[0.9999999999999997,1.9999999999999998]}
```

## octave.pqpnonneg

**Minimize a positive definite quadratic with nonnegative variables**

GNU Octave 11.3.0 · [pqpnonneg](https://docs.octave.org/v11.3.0/Quadratic-Programming.html#index-pqpnonneg) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/pqpnonneg.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `H` | `number [1..64] [1..64]` | Yes | Symmetric Hessian matrix. |
| `q` | `number [1..256]` | Yes | Linear term of the objective. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.pqpnonneg","arguments":{"H":[[2,0],[0,2]],"q":[-2,-4]}}
```

**Result** · `structuredContent`

```json
{"value":[1,2]}
```

## octave.qp

**Solve an unconstrained quadratic program**

GNU Octave 11.3.0 · [qp](https://docs.octave.org/v11.3.0/Quadratic-Programming.html#index-qp) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/qp.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x0` | `number [1..256]` | Yes | Initial values for x1, x2 and subsequent variables. |
| `H` | `number [1..64] [1..64]` | Yes | Symmetric Hessian matrix. |
| `q` | `number [1..256]` | Yes | Linear term of the objective. |

**Output** · `x number [1..∞]`, `objective number`

**Example** · `tools/call`

```json
{"name":"octave.qp","arguments":{"x0":[0,0],"H":[[2,0],[0,2]],"q":[-2,-4]}}
```

**Result** · `structuredContent`

```json
{"x":[0.9999999999999998,1.9999999999999996],"objective":-5}
```

## octave.glpk

**Minimize linear cost with equality constraints and nonnegative variables**

Minimize linear cost with equality constraints and nonnegative variables. Minimize cᵀx subject to Ax = b, x ≥ 0.

GNU Octave 11.3.0 · [glpk](https://docs.octave.org/v11.3.0/Linear-Programming.html#index-glpk) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/glpk.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `c` | `number [1..32]` | Yes | Linear cost coefficients. |
| `A` | `number [1..32] [1..32]` | Yes | Input matrix. |
| `b` | `number [1..32]` | Yes | Right-hand side. |

**Output** · `x number [1..∞]`, `objective number`

**Example** · `tools/call`

```json
{"name":"octave.glpk","arguments":{"c":[1,2],"A":[[1,1]],"b":[3]}}
```

**Result** · `structuredContent`

```json
{"x":[3,0],"objective":3}
```

## octave.sqp

**Minimize an unconstrained objective by sequential quadratic programming**

GNU Octave 11.3.0 · [sqp](https://docs.octave.org/v11.3.0/Nonlinear-Programming.html#index-sqp) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/sqp.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Yes | Restricted expression in x1, x2 and subsequent coordinates. |
| `x0` | `number [1..16]` | Yes | Initial values for x1, x2 and subsequent variables. |

**Output** · `x number [1..∞]`, `objective number`

**Example** · `tools/call`

```json
{"name":"octave.sqp","arguments":{"expression":"(x1-2)^2","x0":[0]}}
```

**Result** · `structuredContent`

```json
{"x":[1.9999999916698374],"objective":6.939160827176539e-17}
```

## octave.fminsearch

**Minimize an objective using the Nelder-Mead simplex**

GNU Octave 11.3.0 · [fminsearch](https://docs.octave.org/v11.3.0/Minimizers.html#index-fminsearch) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/fminsearch.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Yes | Restricted expression in x1, x2 and subsequent coordinates. |
| `x0` | `number [1..16]` | Yes | Initial values for x1, x2 and subsequent variables. |

**Output** · `x number [1..∞]`, `objective number`

**Example** · `tools/call`

```json
{"name":"octave.fminsearch","arguments":{"expression":"(x1-2)^2","x0":[0]}}
```

**Result** · `structuredContent`

```json
{"x":[2],"objective":0}
```

## octave.fminbnd

**Minimize a scalar function on a bounded interval**

GNU Octave 11.3.0 · [fminbnd](https://docs.octave.org/v11.3.0/Minimizers.html#index-fminbnd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/fminbnd.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Yes | Restricted expression in x. |
| `bounds` | `number [2..2]` | Yes | Increasing lower and upper bounds. |

**Output** · `x number`, `value number`, `info number`

**Example** · `tools/call`

```json
{"name":"octave.fminbnd","arguments":{"expression":"(x-2)^2","bounds":[0,4]}}
```

**Result** · `structuredContent`

```json
{"x":2,"value":0,"info":1}
```

## octave.fminunc

**Minimize an unconstrained multivariate function**

GNU Octave 11.3.0 · [fminunc](https://docs.octave.org/v11.3.0/Minimizers.html#index-fminunc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/fminunc.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Yes | Restricted expression in x1, x2 and subsequent coordinates. |
| `x0` | `number [1..64]` | Yes | Initial values for x1, x2 and subsequent variables. |

**Output** · `x number [1..∞]`, `value number`, `info number`

**Example** · `tools/call`

```json
{"name":"octave.fminunc","arguments":{"expression":"(x1-2)^2","x0":[0]}}
```

**Result** · `structuredContent`

```json
{"x":[1.9999999859401005],"value":0,"info":1}
```

## octave.fsolve

**Solve a system of nonlinear equations**

GNU Octave 11.3.0 · [fsolve](https://docs.octave.org/v11.3.0/Solvers.html#index-fsolve) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/fsolve.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `equations` | `string [1..512] [1..64]` | Yes | One expression per unknown, set equal to zero. |
| `x0` | `number [1..64]` | Yes | Initial values for x1, x2 and subsequent variables. |

**Output** · `x number [1..∞]`, `residual number`, `info number`

**Example** · `tools/call`

```json
{"name":"octave.fsolve","arguments":{"equations":["x1-2"],"x0":[0]}}
```

**Result** · `structuredContent`

```json
{"x":[2],"residual":0,"info":1}
```

## octave.fzero

**Find a zero in a bracket**

GNU Octave 11.3.0 · [fzero](https://docs.octave.org/v11.3.0/Solvers.html#index-fzero) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/fzero.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Yes | Restricted expression in x. |
| `bracket` | `number [2..2]` | Yes | Two increasing endpoints bracketing the root. |

**Output** · `x number`, `fx number`, `info number`

**Example** · `tools/call`

```json
{"name":"octave.fzero","arguments":{"expression":"x^2-2","bracket":[0,2]}}
```

**Result** · `structuredContent`

```json
{"x":1.414213562373095,"fx":-4.440892098500626e-16,"info":1}
```

## octave.quad

**Integrate a scalar function using QUADPACK**

GNU Octave 11.3.0 · [quad](https://docs.octave.org/v11.3.0/Functions-of-One-Variable.html#index-quad) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/quad.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Yes | Restricted expression in x. |
| `a` | `number` | Yes | Start of the integration interval. |
| `b` | `number` | Yes | End of the integration interval. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.quad","arguments":{"expression":"x^2","a":0,"b":1}}
```

**Result** · `structuredContent`

```json
{"value":0.33333333333333337}
```

## octave.quadv

**Integrate a scalar function using adaptive Simpson quadrature**

GNU Octave 11.3.0 · [quadv](https://docs.octave.org/v11.3.0/Functions-of-One-Variable.html#index-quadv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/quadv.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Yes | Restricted expression in x. |
| `a` | `number` | Yes | Start of the integration interval. |
| `b` | `number` | Yes | End of the integration interval. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.quadv","arguments":{"expression":"x^2","a":0,"b":1}}
```

**Result** · `structuredContent`

```json
{"value":0.33333333333333326}
```

## octave.quadl

**Integrate a scalar function using adaptive Lobatto quadrature**

GNU Octave 11.3.0 · [quadl](https://docs.octave.org/v11.3.0/Functions-of-One-Variable.html#index-quadl) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/quadl.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Yes | Restricted expression in x. |
| `a` | `number` | Yes | Start of the integration interval. |
| `b` | `number` | Yes | End of the integration interval. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.quadl","arguments":{"expression":"x^2","a":0,"b":1}}
```

**Result** · `structuredContent`

```json
{"value":0.3333333333333333}
```

## octave.quadgk

**Integrate a scalar function using Gauss-Kronrod quadrature**

GNU Octave 11.3.0 · [quadgk](https://docs.octave.org/v11.3.0/Functions-of-One-Variable.html#index-quadgk) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/quadgk.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Yes | Restricted expression in x. |
| `a` | `number` | Yes | Start of the integration interval. |
| `b` | `number` | Yes | End of the integration interval. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.quadgk","arguments":{"expression":"x^2","a":0,"b":1}}
```

**Result** · `structuredContent`

```json
{"value":0.3333333333333333}
```

## octave.quadcc

**Integrate a scalar function using Clenshaw-Curtis quadrature**

GNU Octave 11.3.0 · [quadcc](https://docs.octave.org/v11.3.0/Functions-of-One-Variable.html#index-quadcc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/quadcc.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Yes | Restricted expression in x. |
| `a` | `number` | Yes | Start of the integration interval. |
| `b` | `number` | Yes | End of the integration interval. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.quadcc","arguments":{"expression":"x^2","a":0,"b":1}}
```

**Result** · `structuredContent`

```json
{"value":0.33333333333333337}
```

## octave.integral

**Integrate a scalar function using adaptive quadrature**

GNU Octave 11.3.0 · [integral](https://docs.octave.org/v11.3.0/Functions-of-One-Variable.html#index-integral) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/integral.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Yes | Restricted expression in x. |
| `a` | `number` | Yes | Start of the integration interval. |
| `b` | `number` | Yes | End of the integration interval. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.integral","arguments":{"expression":"x^2","a":0,"b":1}}
```

**Result** · `structuredContent`

```json
{"value":0.33333333333333337}
```

## octave.dblquad

**Integrate a function over a 2D box**

GNU Octave 11.3.0 · [dblquad](https://docs.octave.org/v11.3.0/Functions-of-Multiple-Variables.html#index-dblquad) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/dblquad.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Yes | Restricted expression in x1, x2 and subsequent coordinates. |
| `lower` | `number [2..2]` | Yes | Lower bounds for each coordinate. |
| `upper` | `number [2..2]` | Yes | Upper bounds for each coordinate. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.dblquad","arguments":{"expression":"x1+x2","lower":[0,0],"upper":[1,1]}}
```

**Result** · `structuredContent`

```json
{"value":1.0000000000000002}
```

## octave.quad2d

**Integrate a function over a 2D box**

GNU Octave 11.3.0 · [quad2d](https://docs.octave.org/v11.3.0/Functions-of-Multiple-Variables.html#index-quad2d) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/quad2d.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Yes | Restricted expression in x1, x2 and subsequent coordinates. |
| `lower` | `number [2..2]` | Yes | Lower bounds for each coordinate. |
| `upper` | `number [2..2]` | Yes | Upper bounds for each coordinate. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.quad2d","arguments":{"expression":"x1+x2","lower":[0,0],"upper":[1,1]}}
```

**Result** · `structuredContent`

```json
{"value":1}
```

## octave.integral2

**Integrate a function over a 2D box**

GNU Octave 11.3.0 · [integral2](https://docs.octave.org/v11.3.0/Functions-of-Multiple-Variables.html#index-integral2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/integral2.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Yes | Restricted expression in x1, x2 and subsequent coordinates. |
| `lower` | `number [2..2]` | Yes | Lower bounds for each coordinate. |
| `upper` | `number [2..2]` | Yes | Upper bounds for each coordinate. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.integral2","arguments":{"expression":"x1+x2","lower":[0,0],"upper":[1,1]}}
```

**Result** · `structuredContent`

```json
{"value":1}
```

## octave.triplequad

**Integrate a function over a 3D box**

GNU Octave 11.3.0 · [triplequad](https://docs.octave.org/v11.3.0/Functions-of-Multiple-Variables.html#index-triplequad) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/triplequad.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Yes | Restricted expression in x1, x2 and subsequent coordinates. |
| `lower` | `number [3..3]` | Yes | Lower bounds for each coordinate. |
| `upper` | `number [3..3]` | Yes | Upper bounds for each coordinate. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.triplequad","arguments":{"expression":"x1+x2+x3","lower":[0,0,0],"upper":[1,1,1]}}
```

**Result** · `structuredContent`

```json
{"value":1.5}
```

## octave.integral3

**Integrate a function over a 3D box**

GNU Octave 11.3.0 · [integral3](https://docs.octave.org/v11.3.0/Functions-of-Multiple-Variables.html#index-integral3) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/integral3.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Yes | Restricted expression in x1, x2 and subsequent coordinates. |
| `lower` | `number [3..3]` | Yes | Lower bounds for each coordinate. |
| `upper` | `number [3..3]` | Yes | Upper bounds for each coordinate. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.integral3","arguments":{"expression":"x1+x2+x3","lower":[0,0,0],"upper":[1,1,1]}}
```

**Result** · `structuredContent`

```json
{"value":1.5}
```

## octave.trapz

**Integrate sampled values by the trapezoidal rule**

GNU Octave 11.3.0 · [trapz](https://docs.octave.org/v11.3.0/Functions-of-One-Variable.html#index-trapz) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/trapz.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Sample abscissae. |
| `y` | `number [1..256]` | Yes | Observed values. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.trapz","arguments":{"x":[0,1,2],"y":[0,1,4]}}
```

**Result** · `structuredContent`

```json
{"value":3}
```

## octave.cumtrapz

**Accumulate trapezoidal integrals**

GNU Octave 11.3.0 · [cumtrapz](https://docs.octave.org/v11.3.0/Functions-of-One-Variable.html#index-cumtrapz) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/cumtrapz.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Sample abscissae. |
| `y` | `number [1..256]` | Yes | Observed values. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.cumtrapz","arguments":{"x":[0,1,2],"y":[0,1,4]}}
```

**Result** · `structuredContent`

```json
{"value":[0,0.5,3]}
```

## octave.colloc

**Build orthogonal collocation nodes, derivatives and weights**

GNU Octave 11.3.0 · [colloc](https://docs.octave.org/v11.3.0/Orthogonal-Collocation.html#index-colloc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/colloc.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..24]` | Yes | Number of interior nodes. |

**Output** · `nodes number [1..∞]`, `first number [1..∞] [1..∞]`, `second number [1..∞] [1..∞]`, `weights number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.colloc","arguments":{"n":2}}
```

**Result** · `structuredContent`

```json
{"nodes":[0.21132486540518713,0.7886751345948129],"first":[[-1.7320508075688774,1.7320508075688774],[-1.7320508075688774,1.7320508075688774]],"second":[[0,0],[0,0]],"weights":[0.5,0.5]}
```

## octave.movfun

**Apply a fixed reduction to moving windows**

GNU Octave 11.3.0 · [movfun](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movfun) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/movfun.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `operation` | `string` | Yes | Operation from the compiled list. `mean`, `median`, `sum`, `min`, `max`, `std`, `var`, `prod` |
| `x` | `number [1..256]` | Yes | Input samples. |
| `window` | `integer [1..128]` | Yes | Moving window length. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.movfun","arguments":{"operation":"mean","x":[1,2,3,4],"window":3}}
```

**Result** · `structuredContent`

```json
{"value":[1.5,2,3,3.5]}
```
