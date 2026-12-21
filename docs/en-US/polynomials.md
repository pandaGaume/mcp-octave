# Polynomials

[Index](README.md) · [Français](../fr/polynomials.md)

[`polyval`](#octavepolyval) · [`polyvalm`](#octavepolyvalm) · [`poly`](#octavepoly) · [`roots`](#octaveroots) · [`polyeig`](#octavepolyeig) · [`compan`](#octavecompan) · [`mpoles`](#octavempoles) · [`conv`](#octaveconv) · [`conv2`](#octaveconv2) · [`convn`](#octaveconvn) · [`deconv`](#octavedeconv) · [`polygcd`](#octavepolygcd) · [`residue`](#octaveresidue) · [`polyder`](#octavepolyder) · [`polyint`](#octavepolyint) · [`polyaffine`](#octavepolyaffine) · [`polyfit`](#octavepolyfit) · [`padecoef`](#octavepadecoef) · [`polyreduce`](#octavepolyreduce) · [`mkpp`](#octavemkpp) · [`unmkpp`](#octaveunmkpp) · [`ppval`](#octaveppval) · [`ppder`](#octaveppder) · [`ppint`](#octaveppint) · [`ppjumps`](#octaveppjumps) · [`splinefit`](#octavesplinefit)

## octave.polyval

**Evaluate a polynomial at each point**

GNU Octave 11.3.0 · [polyval](https://docs.octave.org/v11.3.0/Evaluating-Polynomials.html#index-polyval) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polyval.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `p` | `number [1..256]` | Yes | Coefficients in descending powers. |
| `x` | `number [1..256]` | Yes | Input samples. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.polyval","arguments":{"p":[1,-3,2],"x":[0,1,2]}}
```

**Result** · `structuredContent`

```json
{"value":[2,0,0]}
```

## octave.polyvalm

**Evaluate a polynomial of a square matrix**

GNU Octave 11.3.0 · [polyvalm](https://docs.octave.org/v11.3.0/Evaluating-Polynomials.html#index-polyvalm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polyvalm.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `p` | `number [1..64]` | Yes | Coefficients in descending powers. |
| `A` | `number [1..64] [1..64]` | Yes | Input matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.polyvalm","arguments":{"p":[1,-3,2],"A":[[1,0],[0,2]]}}
```

**Result** · `structuredContent`

```json
{"value":[[0,0],[0,0]]}
```

## octave.poly

**Construct a monic polynomial from its real roots**

GNU Octave 11.3.0 · [poly](https://docs.octave.org/v11.3.0/Miscellaneous-Functions.html#index-poly) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/poly.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `roots` | `number [1..64]` | Yes | Real roots, including multiplicities. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.poly","arguments":{"roots":[1,2]}}
```

**Result** · `structuredContent`

```json
{"value":[1,-3,2]}
```

## octave.roots

**Find complex roots of a polynomial**

GNU Octave 11.3.0 · [roots](https://docs.octave.org/v11.3.0/Finding-Roots.html#index-roots) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/roots.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `p` | `number [2..129]` | Yes | Coefficients in descending powers. |

**Output** · `value { real number [1..∞], imag number [1..∞] }`

**Example** · `tools/call`

```json
{"name":"octave.roots","arguments":{"p":[1,-3,2]}}
```

**Result** · `structuredContent`

```json
{"value":{"real":[2,1],"imag":[0,0]}}
```

## octave.polyeig

**Solve the eigenvalue problem for A + λB**

GNU Octave 11.3.0 · [polyeig](https://docs.octave.org/v11.3.0/Finding-Roots.html#index-polyeig) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polyeig.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input matrix. |
| `B` | `number [1..64] [1..64]` | Yes | Second matrix. |

**Output** · `value { real number [1..∞], imag number [1..∞] }`

**Example** · `tools/call`

```json
{"name":"octave.polyeig","arguments":{"A":[[1,0],[0,2]],"B":[[-1,0],[0,-1]]}}
```

**Result** · `structuredContent`

```json
{"value":{"real":[1,2],"imag":[0,0]}}
```

## octave.compan

**Build the companion matrix**

GNU Octave 11.3.0 · [compan](https://docs.octave.org/v11.3.0/Finding-Roots.html#index-compan) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/compan.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `p` | `number [2..64]` | Yes | Coefficients in descending powers. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.compan","arguments":{"p":[1,-3,2]}}
```

**Result** · `structuredContent`

```json
{"value":[[3,-2],[1,0]]}
```

## octave.mpoles

**Group repeated real poles and report their ordering**

GNU Octave 11.3.0 · [mpoles](https://docs.octave.org/v11.3.0/Finding-Roots.html#index-mpoles) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/mpoles.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `poles` | `number [1..256]` | Yes | List of real poles. |

**Output** · `multiplicity number [1..∞]`, `index number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.mpoles","arguments":{"poles":[2,2,1]}}
```

**Result** · `structuredContent`

```json
{"multiplicity":[1,2,1],"index":[1,2,3]}
```

## octave.conv

**Convolve vectors or multiply polynomials**

GNU Octave 11.3.0 · [conv](https://docs.octave.org/v11.3.0/Products-of-Polynomials.html#index-conv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/conv.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `number [1..512]` | Yes | First operand. |
| `b` | `number [1..512]` | Yes | Second operand. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.conv","arguments":{"a":[1,2],"b":[1,1]}}
```

**Result** · `structuredContent`

```json
{"value":[1,3,2]}
```

## octave.conv2

**Compute the full convolution of two matrices**

GNU Octave 11.3.0 · [conv2](https://docs.octave.org/v11.3.0/Products-of-Polynomials.html#index-conv2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/conv2.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..24] [1..24]` | Yes | Input matrix. |
| `B` | `number [1..24] [1..24]` | Yes | Second matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.conv2","arguments":{"A":[[1,0],[0,2]],"B":[[1,1],[0,1]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,1,0],[0,3,2],[0,0,2]]}
```

## octave.convn

**Compute the full convolution of two matrices**

GNU Octave 11.3.0 · [convn](https://docs.octave.org/v11.3.0/Products-of-Polynomials.html#index-convn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/conv2.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..24] [1..24]` | Yes | Input matrix. |
| `B` | `number [1..24] [1..24]` | Yes | Second matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.convn","arguments":{"A":[[1,0],[0,2]],"B":[[1,1],[0,1]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,1,0],[0,3,2],[0,0,2]]}
```

## octave.deconv

**Divide two polynomials and return the remainder**

GNU Octave 11.3.0 · [deconv](https://docs.octave.org/v11.3.0/Products-of-Polynomials.html#index-deconv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/deconv.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `number [1..256]` | Yes | First operand. |
| `b` | `number [1..256]` | Yes | Second operand. |

**Output** · `quotient number [1..∞]`, `remainder number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.deconv","arguments":{"a":[1,-3,2],"b":[1,-1]}}
```

**Result** · `structuredContent`

```json
{"quotient":[1,-2],"remainder":[0,0,0]}
```

## octave.polygcd

**Find the monic greatest common divisor of two polynomials**

GNU Octave 11.3.0 · [polygcd](https://docs.octave.org/v11.3.0/Products-of-Polynomials.html#index-polygcd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polygcd.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `number [1..64]` | Yes | First operand. |
| `b` | `number [1..64]` | Yes | Second operand. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.polygcd","arguments":{"a":[1,-3,2],"b":[1,-1]}}
```

**Result** · `structuredContent`

```json
{"value":[1,-1]}
```

## octave.residue

**Expand a proper rational function into partial fractions**

GNU Octave 11.3.0 · [residue](https://docs.octave.org/v11.3.0/Products-of-Polynomials.html#index-residue) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/residue.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `b` | `number [1..64]` | Yes | Numerator coefficients. |
| `a` | `number [1..64]` | Yes | Denominator coefficients. |

**Output** · `residues { real number [1..∞], imag number [1..∞] }`, `poles { real number [1..∞], imag number [1..∞] }`

**Example** · `tools/call`

```json
{"name":"octave.residue","arguments":{"b":[1],"a":[1,-3,2]}}
```

**Result** · `structuredContent`

```json
{"residues":{"real":[1,-1],"imag":[0,0]},"poles":{"real":[2,1],"imag":[0,0]}}
```

## octave.polyder

**Differentiate polynomial coefficients**

GNU Octave 11.3.0 · [polyder](https://docs.octave.org/v11.3.0/Derivatives-_002f-Integrals-_002f-Transforms.html#index-polyder) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polyder.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `p` | `number [1..256]` | Yes | Coefficients in descending powers. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.polyder","arguments":{"p":[1,-3,2]}}
```

**Result** · `structuredContent`

```json
{"value":[2,-3]}
```

## octave.polyint

**Integrate a polynomial with a chosen constant**

GNU Octave 11.3.0 · [polyint](https://docs.octave.org/v11.3.0/Derivatives-_002f-Integrals-_002f-Transforms.html#index-polyint) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polyint.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `p` | `number [1..256]` | Yes | Coefficients in descending powers. |
| `constant` | `number` | Yes | Integration constant. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.polyint","arguments":{"p":[1,-3,2],"constant":1}}
```

**Result** · `structuredContent`

```json
{"value":[0.3333333333333333,-1.5,2,1]}
```

## octave.polyaffine

**Compute coefficients of p((x−μ₁)/μ₂)**

GNU Octave 11.3.0 · [polyaffine](https://docs.octave.org/v11.3.0/Derivatives-_002f-Integrals-_002f-Transforms.html#index-polyaffine) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polyaffine.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `p` | `number [1..256]` | Yes | Coefficients in descending powers. |
| `mu` | `number [2..2]` | Yes | Translation and nonzero scale. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.polyaffine","arguments":{"p":[1,-3,2],"mu":[1,2]}}
```

**Result** · `structuredContent`

```json
{"value":[0.25,-2,3.75]}
```

## octave.polyfit

**Fit a polynomial by least squares**

GNU Octave 11.3.0 · [polyfit](https://docs.octave.org/v11.3.0/Polynomial-Interpolation.html#index-polyfit) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polyfit.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Sample abscissae. |
| `y` | `number [1..256]` | Yes | Observed values. |
| `degree` | `integer [0..32]` | Yes | Polynomial degree. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.polyfit","arguments":{"x":[0,1,2],"y":[0,1,4],"degree":2}}
```

**Result** · `structuredContent`

```json
{"value":[0.9999999999999998,2.830524433501838e-16,-3.3464020727818855e-16]}
```

## octave.padecoef

**Approximate a time delay by a Padé rational function**

GNU Octave 11.3.0 · [padecoef](https://docs.octave.org/v11.3.0/Polynomial-Interpolation.html#index-padecoef) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/padecoef.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `delay` | `number` | Yes | Time delay. |
| `degree` | `integer [1..32]` | Yes | Polynomial degree. |

**Output** · `numerator number [1..∞]`, `denominator number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.padecoef","arguments":{"delay":1,"degree":2}}
```

**Result** · `structuredContent`

```json
{"numerator":[1,-6,12],"denominator":[1,6,12]}
```

## octave.polyreduce

**Remove leading zero coefficients**

GNU Octave 11.3.0 · [polyreduce](https://docs.octave.org/v11.3.0/Miscellaneous-Functions.html#index-polyreduce) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polyreduce.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `p` | `number [1..256]` | Yes | Coefficients in descending powers. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.polyreduce","arguments":{"p":[0,0,1,2]}}
```

**Result** · `structuredContent`

```json
{"value":[1,2]}
```

## octave.mkpp

**Construct scalar piecewise polynomials from local coefficients**

GNU Octave 11.3.0 · [mkpp](https://docs.octave.org/v11.3.0/Polynomial-Interpolation.html#index-mkpp) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/mkpp.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `breaks` | `number [1..256]` | Yes | Strictly increasing interval boundaries. |
| `coefficients` | `number [1..64] [1..64]` | Yes | Local coefficients in descending powers, one row per interval. |

**Output** · `breaks number [1..∞]`, `coefficients number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.mkpp","arguments":{"breaks":[0,1,2],"coefficients":[[2,1],[3,3]]}}
```

**Result** · `structuredContent`

```json
{"breaks":[0,1,2],"coefficients":[[2,1],[3,3]]}
```

## octave.unmkpp

**Extract the pieces and order of a piecewise polynomial**

GNU Octave 11.3.0 · [unmkpp](https://docs.octave.org/v11.3.0/Polynomial-Interpolation.html#index-unmkpp) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/unmkpp.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `breaks` | `number [1..256]` | Yes | Strictly increasing interval boundaries. |
| `coefficients` | `number [1..64] [1..64]` | Yes | Local coefficients in descending powers, one row per interval. |

**Output** · `breaks number [1..∞]`, `coefficients number [1..∞] [1..∞]`, `pieces number`, `order number`, `dimension number`

**Example** · `tools/call`

```json
{"name":"octave.unmkpp","arguments":{"breaks":[0,1,2],"coefficients":[[2,1],[3,3]]}}
```

**Result** · `structuredContent`

```json
{"breaks":[0,1,2],"coefficients":[[2,1],[3,3]],"pieces":2,"order":2,"dimension":1}
```

## octave.ppval

**Evaluate a piecewise polynomial**

GNU Octave 11.3.0 · [ppval](https://docs.octave.org/v11.3.0/Polynomial-Interpolation.html#index-ppval) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/ppval.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `breaks` | `number [1..256]` | Yes | Strictly increasing interval boundaries. |
| `coefficients` | `number [1..64] [1..64]` | Yes | Local coefficients in descending powers, one row per interval. |
| `xq` | `number [1..256]` | Yes | Query abscissae. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ppval","arguments":{"breaks":[0,1,2],"coefficients":[[2,1],[3,3]],"xq":[0.5,1.5]}}
```

**Result** · `structuredContent`

```json
{"value":[2,4.5]}
```

## octave.ppder

**Differentiate a piecewise polynomial**

GNU Octave 11.3.0 · [ppder](https://docs.octave.org/v11.3.0/Polynomial-Interpolation.html#index-ppder) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/ppder.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `breaks` | `number [1..256]` | Yes | Strictly increasing interval boundaries. |
| `coefficients` | `number [1..64] [1..64]` | Yes | Local coefficients in descending powers, one row per interval. |

**Output** · `breaks number [1..∞]`, `coefficients number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ppder","arguments":{"breaks":[0,1,2],"coefficients":[[2,1],[3,3]]}}
```

**Result** · `structuredContent`

```json
{"breaks":[0,1,2],"coefficients":[[2],[3]]}
```

## octave.ppint

**Integrate a piecewise polynomial with zero initial value**

GNU Octave 11.3.0 · [ppint](https://docs.octave.org/v11.3.0/Polynomial-Interpolation.html#index-ppint) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/ppint.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `breaks` | `number [1..256]` | Yes | Strictly increasing interval boundaries. |
| `coefficients` | `number [1..64] [1..64]` | Yes | Local coefficients in descending powers, one row per interval. |

**Output** · `breaks number [1..∞]`, `coefficients number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ppint","arguments":{"breaks":[0,1,2],"coefficients":[[2,1],[3,3]]}}
```

**Result** · `structuredContent`

```json
{"breaks":[0,1,2],"coefficients":[[1,1,0],[1.5,3,2]]}
```

## octave.ppjumps

**Measure jumps at interior breakpoints**

GNU Octave 11.3.0 · [ppjumps](https://docs.octave.org/v11.3.0/Polynomial-Interpolation.html#index-ppjumps) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/ppjumps.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `breaks` | `number [1..256]` | Yes | Strictly increasing interval boundaries. |
| `coefficients` | `number [1..64] [1..64]` | Yes | Local coefficients in descending powers, one row per interval. |

**Output** · `value number[]`

**Example** · `tools/call`

```json
{"name":"octave.ppjumps","arguments":{"breaks":[0,1,2],"coefficients":[[2,1],[3,3]]}}
```

**Result** · `structuredContent`

```json
{"value":[0]}
```

## octave.splinefit

**Fit a cubic spline and evaluate it**

GNU Octave 11.3.0 · [splinefit](https://docs.octave.org/v11.3.0/Polynomial-Interpolation.html#index-splinefit) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/splinefit.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Sample abscissae. |
| `y` | `number [1..256]` | Yes | Observed values. |
| `pieces` | `integer [1..32]` | Yes | Number of spline intervals. |
| `xq` | `number [1..256]` | Yes | Query abscissae. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.splinefit","arguments":{"x":[0,1,2,3,4],"y":[0,1,4,9,16],"pieces":2,"xq":[1,1.5]}}
```

**Result** · `structuredContent`

```json
{"value":[1,2.25]}
```
