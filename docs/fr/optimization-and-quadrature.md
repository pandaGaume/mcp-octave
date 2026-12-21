# Optimisation et intégration numérique

[Index](README.md) · [English](../en-US/optimization-and-quadrature.md)

[`humps`](#octavehumps) · [`ols`](#octaveols) · [`gls`](#octavegls) · [`lscov`](#octavelscov) · [`lsqnonneg`](#octavelsqnonneg) · [`pqpnonneg`](#octavepqpnonneg) · [`qp`](#octaveqp) · [`glpk`](#octaveglpk) · [`sqp`](#octavesqp) · [`fminsearch`](#octavefminsearch) · [`fminbnd`](#octavefminbnd) · [`fminunc`](#octavefminunc) · [`fsolve`](#octavefsolve) · [`fzero`](#octavefzero) · [`quad`](#octavequad) · [`quadv`](#octavequadv) · [`quadl`](#octavequadl) · [`quadgk`](#octavequadgk) · [`quadcc`](#octavequadcc) · [`integral`](#octaveintegral) · [`dblquad`](#octavedblquad) · [`quad2d`](#octavequad2d) · [`integral2`](#octaveintegral2) · [`triplequad`](#octavetriplequad) · [`integral3`](#octaveintegral3) · [`trapz`](#octavetrapz) · [`cumtrapz`](#octavecumtrapz) · [`colloc`](#octavecolloc) · [`movfun`](#octavemovfun)

## octave.humps

**Évaluer la fonction de test à deux pics**

GNU Octave 11.3.0 · [humps](https://docs.octave.org/v11.3.0/Minimizers.html#index-humps) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/humps.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.humps","arguments":{"x":[0,0.5,1]}}
```

**Résultat** · `structuredContent`

```json
{"value":[5.176470588235294,19,16]}
```

## octave.ols

**Estimer les moindres carrés ordinaires**

GNU Octave 11.3.0 · [ols](https://docs.octave.org/v11.3.0/Linear-Least-Squares.html#index-ols) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/ols.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `y` | `number [1..256]` | Oui | Valeurs observées. |
| `X` | `number [1..64] [1..64]` | Oui | Matrice de régression avec observations en lignes. |

**Sortie** · `beta number [1..∞] [1..∞]`, `covariance number [1..∞] [1..∞]`, `residuals number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ols","arguments":{"y":[1,3,5],"X":[[1,0],[1,1],[1,2]]}}
```

**Résultat** · `structuredContent`

```json
{"beta":[[0.9999999999999994],[2.0000000000000004]],"covariance":[[3.0814879110195774e-31]],"residuals":[[5.551115123125783e-16],[0],[0]]}
```

## octave.gls

**Estimer les moindres carrés généralisés à covariance connue**

GNU Octave 11.3.0 · [gls](https://docs.octave.org/v11.3.0/Linear-Least-Squares.html#index-gls) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/gls.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `y` | `number [1..16]` | Oui | Valeurs observées. |
| `X` | `number [1..16] [1..16]` | Oui | Matrice de régression avec observations en lignes. |
| `covariance` | `number [1..16] [1..16]` | Oui | Matrice de covariance des observations. |

**Sortie** · `beta number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.gls","arguments":{"y":[1,3,5],"X":[[1,0],[1,1],[1,2]],"covariance":[[1,0,0],[0,1,0],[0,0,1]]}}
```

**Résultat** · `structuredContent`

```json
{"beta":[[0.9999999999999992],[2.0000000000000004]]}
```

## octave.lscov

**Résoudre un problème linéaire de moindres carrés**

GNU Octave 11.3.0 · [lscov](https://docs.octave.org/v11.3.0/Linear-Least-Squares.html#index-lscov) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/lscov.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice d’entrée. |
| `b` | `number [1..256]` | Oui | Second membre. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.lscov","arguments":{"A":[[1,0],[1,1],[1,2]],"b":[1,3,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.9999999999999997,1.9999999999999991]}
```

## octave.lsqnonneg

**Ajuster des coefficients linéaires positifs ou nuls**

GNU Octave 11.3.0 · [lsqnonneg](https://docs.octave.org/v11.3.0/Linear-Least-Squares.html#index-lsqnonneg) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/lsqnonneg.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice d’entrée. |
| `b` | `number [1..256]` | Oui | Second membre. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.lsqnonneg","arguments":{"A":[[1,0],[1,1],[1,2]],"b":[1,3,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.9999999999999997,1.9999999999999998]}
```

## octave.pqpnonneg

**Minimiser une forme quadratique définie positive avec variables positives ou nulles**

GNU Octave 11.3.0 · [pqpnonneg](https://docs.octave.org/v11.3.0/Quadratic-Programming.html#index-pqpnonneg) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/pqpnonneg.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `H` | `number [1..64] [1..64]` | Oui | Matrice hessienne symétrique. |
| `q` | `number [1..256]` | Oui | Terme linéaire de la fonction objectif. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.pqpnonneg","arguments":{"H":[[2,0],[0,2]],"q":[-2,-4]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,2]}
```

## octave.qp

**Résoudre un programme quadratique sans contraintes**

GNU Octave 11.3.0 · [qp](https://docs.octave.org/v11.3.0/Quadratic-Programming.html#index-qp) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/qp.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x0` | `number [1..256]` | Oui | Valeurs initiales de x1, x2 et des variables suivantes. |
| `H` | `number [1..64] [1..64]` | Oui | Matrice hessienne symétrique. |
| `q` | `number [1..256]` | Oui | Terme linéaire de la fonction objectif. |

**Sortie** · `x number [1..∞]`, `objective number`

**Exemple** · `tools/call`

```json
{"name":"octave.qp","arguments":{"x0":[0,0],"H":[[2,0],[0,2]],"q":[-2,-4]}}
```

**Résultat** · `structuredContent`

```json
{"x":[0.9999999999999998,1.9999999999999996],"objective":-5}
```

## octave.glpk

**Minimiser un coût linéaire sous contraintes d’égalité et de positivité**

Minimiser un coût linéaire sous contraintes d’égalité et de positivité. Minimise cᵀx sous Ax = b, x ≥ 0.

GNU Octave 11.3.0 · [glpk](https://docs.octave.org/v11.3.0/Linear-Programming.html#index-glpk) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/glpk.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `c` | `number [1..32]` | Oui | Coefficients du coût linéaire. |
| `A` | `number [1..32] [1..32]` | Oui | Matrice d’entrée. |
| `b` | `number [1..32]` | Oui | Second membre. |

**Sortie** · `x number [1..∞]`, `objective number`

**Exemple** · `tools/call`

```json
{"name":"octave.glpk","arguments":{"c":[1,2],"A":[[1,1]],"b":[3]}}
```

**Résultat** · `structuredContent`

```json
{"x":[3,0],"objective":3}
```

## octave.sqp

**Minimiser une fonction sans contraintes par programmation quadratique séquentielle**

GNU Octave 11.3.0 · [sqp](https://docs.octave.org/v11.3.0/Nonlinear-Programming.html#index-sqp) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/sqp.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Oui | Expression restreinte en x1, x2 et coordonnées suivantes. |
| `x0` | `number [1..16]` | Oui | Valeurs initiales de x1, x2 et des variables suivantes. |

**Sortie** · `x number [1..∞]`, `objective number`

**Exemple** · `tools/call`

```json
{"name":"octave.sqp","arguments":{"expression":"(x1-2)^2","x0":[0]}}
```

**Résultat** · `structuredContent`

```json
{"x":[1.9999999916698374],"objective":6.939160827176539e-17}
```

## octave.fminsearch

**Minimiser une fonction par le simplexe de Nelder-Mead**

GNU Octave 11.3.0 · [fminsearch](https://docs.octave.org/v11.3.0/Minimizers.html#index-fminsearch) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/fminsearch.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Oui | Expression restreinte en x1, x2 et coordonnées suivantes. |
| `x0` | `number [1..16]` | Oui | Valeurs initiales de x1, x2 et des variables suivantes. |

**Sortie** · `x number [1..∞]`, `objective number`

**Exemple** · `tools/call`

```json
{"name":"octave.fminsearch","arguments":{"expression":"(x1-2)^2","x0":[0]}}
```

**Résultat** · `structuredContent`

```json
{"x":[2],"objective":0}
```

## octave.fminbnd

**Minimiser une fonction scalaire sur un intervalle borné**

GNU Octave 11.3.0 · [fminbnd](https://docs.octave.org/v11.3.0/Minimizers.html#index-fminbnd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/fminbnd.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Oui | Expression restreinte en x. |
| `bounds` | `number [2..2]` | Oui | Bornes inférieure et supérieure croissantes. |

**Sortie** · `x number`, `value number`, `info number`

**Exemple** · `tools/call`

```json
{"name":"octave.fminbnd","arguments":{"expression":"(x-2)^2","bounds":[0,4]}}
```

**Résultat** · `structuredContent`

```json
{"x":2,"value":0,"info":1}
```

## octave.fminunc

**Minimiser une fonction multivariée sans contraintes**

GNU Octave 11.3.0 · [fminunc](https://docs.octave.org/v11.3.0/Minimizers.html#index-fminunc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/fminunc.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Oui | Expression restreinte en x1, x2 et coordonnées suivantes. |
| `x0` | `number [1..64]` | Oui | Valeurs initiales de x1, x2 et des variables suivantes. |

**Sortie** · `x number [1..∞]`, `value number`, `info number`

**Exemple** · `tools/call`

```json
{"name":"octave.fminunc","arguments":{"expression":"(x1-2)^2","x0":[0]}}
```

**Résultat** · `structuredContent`

```json
{"x":[1.9999999859401005],"value":0,"info":1}
```

## octave.fsolve

**Résoudre un système d’équations non linéaires**

GNU Octave 11.3.0 · [fsolve](https://docs.octave.org/v11.3.0/Solvers.html#index-fsolve) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/fsolve.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `equations` | `string [1..512] [1..64]` | Oui | Une expression par inconnue à annuler. |
| `x0` | `number [1..64]` | Oui | Valeurs initiales de x1, x2 et des variables suivantes. |

**Sortie** · `x number [1..∞]`, `residual number`, `info number`

**Exemple** · `tools/call`

```json
{"name":"octave.fsolve","arguments":{"equations":["x1-2"],"x0":[0]}}
```

**Résultat** · `structuredContent`

```json
{"x":[2],"residual":0,"info":1}
```

## octave.fzero

**Chercher un zéro dans un intervalle d’encadrement**

GNU Octave 11.3.0 · [fzero](https://docs.octave.org/v11.3.0/Solvers.html#index-fzero) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/fzero.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Oui | Expression restreinte en x. |
| `bracket` | `number [2..2]` | Oui | Deux bornes croissantes encadrant la racine. |

**Sortie** · `x number`, `fx number`, `info number`

**Exemple** · `tools/call`

```json
{"name":"octave.fzero","arguments":{"expression":"x^2-2","bracket":[0,2]}}
```

**Résultat** · `structuredContent`

```json
{"x":1.414213562373095,"fx":-4.440892098500626e-16,"info":1}
```

## octave.quad

**Intégrer une fonction scalaire par QUADPACK**

GNU Octave 11.3.0 · [quad](https://docs.octave.org/v11.3.0/Functions-of-One-Variable.html#index-quad) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/quad.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Oui | Expression restreinte en x. |
| `a` | `number` | Oui | Début de l’intervalle d’intégration. |
| `b` | `number` | Oui | Fin de l’intervalle d’intégration. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.quad","arguments":{"expression":"x^2","a":0,"b":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.33333333333333337}
```

## octave.quadv

**Intégrer une fonction scalaire par la quadrature adaptative de Simpson**

GNU Octave 11.3.0 · [quadv](https://docs.octave.org/v11.3.0/Functions-of-One-Variable.html#index-quadv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/quadv.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Oui | Expression restreinte en x. |
| `a` | `number` | Oui | Début de l’intervalle d’intégration. |
| `b` | `number` | Oui | Fin de l’intervalle d’intégration. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.quadv","arguments":{"expression":"x^2","a":0,"b":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.33333333333333326}
```

## octave.quadl

**Intégrer une fonction scalaire par la quadrature adaptative de Lobatto**

GNU Octave 11.3.0 · [quadl](https://docs.octave.org/v11.3.0/Functions-of-One-Variable.html#index-quadl) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/quadl.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Oui | Expression restreinte en x. |
| `a` | `number` | Oui | Début de l’intervalle d’intégration. |
| `b` | `number` | Oui | Fin de l’intervalle d’intégration. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.quadl","arguments":{"expression":"x^2","a":0,"b":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.3333333333333333}
```

## octave.quadgk

**Intégrer une fonction scalaire par la quadrature de Gauss-Kronrod**

GNU Octave 11.3.0 · [quadgk](https://docs.octave.org/v11.3.0/Functions-of-One-Variable.html#index-quadgk) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/quadgk.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Oui | Expression restreinte en x. |
| `a` | `number` | Oui | Début de l’intervalle d’intégration. |
| `b` | `number` | Oui | Fin de l’intervalle d’intégration. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.quadgk","arguments":{"expression":"x^2","a":0,"b":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.3333333333333333}
```

## octave.quadcc

**Intégrer une fonction scalaire par la quadrature de Clenshaw-Curtis**

GNU Octave 11.3.0 · [quadcc](https://docs.octave.org/v11.3.0/Functions-of-One-Variable.html#index-quadcc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/quadcc.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Oui | Expression restreinte en x. |
| `a` | `number` | Oui | Début de l’intervalle d’intégration. |
| `b` | `number` | Oui | Fin de l’intervalle d’intégration. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.quadcc","arguments":{"expression":"x^2","a":0,"b":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.33333333333333337}
```

## octave.integral

**Intégrer une fonction scalaire par la quadrature adaptative**

GNU Octave 11.3.0 · [integral](https://docs.octave.org/v11.3.0/Functions-of-One-Variable.html#index-integral) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/integral.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Oui | Expression restreinte en x. |
| `a` | `number` | Oui | Début de l’intervalle d’intégration. |
| `b` | `number` | Oui | Fin de l’intervalle d’intégration. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.integral","arguments":{"expression":"x^2","a":0,"b":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.33333333333333337}
```

## octave.dblquad

**Intégrer une fonction sur un domaine rectangulaire en 2D**

GNU Octave 11.3.0 · [dblquad](https://docs.octave.org/v11.3.0/Functions-of-Multiple-Variables.html#index-dblquad) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/dblquad.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Oui | Expression restreinte en x1, x2 et coordonnées suivantes. |
| `lower` | `number [2..2]` | Oui | Bornes inférieures de chaque coordonnée. |
| `upper` | `number [2..2]` | Oui | Bornes supérieures de chaque coordonnée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.dblquad","arguments":{"expression":"x1+x2","lower":[0,0],"upper":[1,1]}}
```

**Résultat** · `structuredContent`

```json
{"value":1.0000000000000002}
```

## octave.quad2d

**Intégrer une fonction sur un domaine rectangulaire en 2D**

GNU Octave 11.3.0 · [quad2d](https://docs.octave.org/v11.3.0/Functions-of-Multiple-Variables.html#index-quad2d) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/quad2d.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Oui | Expression restreinte en x1, x2 et coordonnées suivantes. |
| `lower` | `number [2..2]` | Oui | Bornes inférieures de chaque coordonnée. |
| `upper` | `number [2..2]` | Oui | Bornes supérieures de chaque coordonnée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.quad2d","arguments":{"expression":"x1+x2","lower":[0,0],"upper":[1,1]}}
```

**Résultat** · `structuredContent`

```json
{"value":1}
```

## octave.integral2

**Intégrer une fonction sur un domaine rectangulaire en 2D**

GNU Octave 11.3.0 · [integral2](https://docs.octave.org/v11.3.0/Functions-of-Multiple-Variables.html#index-integral2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/integral2.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Oui | Expression restreinte en x1, x2 et coordonnées suivantes. |
| `lower` | `number [2..2]` | Oui | Bornes inférieures de chaque coordonnée. |
| `upper` | `number [2..2]` | Oui | Bornes supérieures de chaque coordonnée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.integral2","arguments":{"expression":"x1+x2","lower":[0,0],"upper":[1,1]}}
```

**Résultat** · `structuredContent`

```json
{"value":1}
```

## octave.triplequad

**Intégrer une fonction sur un domaine rectangulaire en 3D**

GNU Octave 11.3.0 · [triplequad](https://docs.octave.org/v11.3.0/Functions-of-Multiple-Variables.html#index-triplequad) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/triplequad.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Oui | Expression restreinte en x1, x2 et coordonnées suivantes. |
| `lower` | `number [3..3]` | Oui | Bornes inférieures de chaque coordonnée. |
| `upper` | `number [3..3]` | Oui | Bornes supérieures de chaque coordonnée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.triplequad","arguments":{"expression":"x1+x2+x3","lower":[0,0,0],"upper":[1,1,1]}}
```

**Résultat** · `structuredContent`

```json
{"value":1.5}
```

## octave.integral3

**Intégrer une fonction sur un domaine rectangulaire en 3D**

GNU Octave 11.3.0 · [integral3](https://docs.octave.org/v11.3.0/Functions-of-Multiple-Variables.html#index-integral3) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/integral3.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Oui | Expression restreinte en x1, x2 et coordonnées suivantes. |
| `lower` | `number [3..3]` | Oui | Bornes inférieures de chaque coordonnée. |
| `upper` | `number [3..3]` | Oui | Bornes supérieures de chaque coordonnée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.integral3","arguments":{"expression":"x1+x2+x3","lower":[0,0,0],"upper":[1,1,1]}}
```

**Résultat** · `structuredContent`

```json
{"value":1.5}
```

## octave.trapz

**Intégrer des échantillons par la méthode des trapèzes**

GNU Octave 11.3.0 · [trapz](https://docs.octave.org/v11.3.0/Functions-of-One-Variable.html#index-trapz) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/trapz.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Abscisses des échantillons. |
| `y` | `number [1..256]` | Oui | Valeurs observées. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.trapz","arguments":{"x":[0,1,2],"y":[0,1,4]}}
```

**Résultat** · `structuredContent`

```json
{"value":3}
```

## octave.cumtrapz

**Cumuler les intégrales par la méthode des trapèzes**

GNU Octave 11.3.0 · [cumtrapz](https://docs.octave.org/v11.3.0/Functions-of-One-Variable.html#index-cumtrapz) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/cumtrapz.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Abscisses des échantillons. |
| `y` | `number [1..256]` | Oui | Valeurs observées. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.cumtrapz","arguments":{"x":[0,1,2],"y":[0,1,4]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0,0.5,3]}
```

## octave.colloc

**Construire les nœuds, dérivées et poids de collocation orthogonale**

GNU Octave 11.3.0 · [colloc](https://docs.octave.org/v11.3.0/Orthogonal-Collocation.html#index-colloc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/colloc.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..24]` | Oui | Nombre de nœuds intérieurs. |

**Sortie** · `nodes number [1..∞]`, `first number [1..∞] [1..∞]`, `second number [1..∞] [1..∞]`, `weights number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.colloc","arguments":{"n":2}}
```

**Résultat** · `structuredContent`

```json
{"nodes":[0.21132486540518713,0.7886751345948129],"first":[[-1.7320508075688774,1.7320508075688774],[-1.7320508075688774,1.7320508075688774]],"second":[[0,0],[0,0]],"weights":[0.5,0.5]}
```

## octave.movfun

**Appliquer une réduction prédéfinie à des fenêtres glissantes**

GNU Octave 11.3.0 · [movfun](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movfun) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/movfun.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `operation` | `string` | Oui | Opération de la liste compilée. `mean`, `median`, `sum`, `min`, `max`, `std`, `var`, `prod` |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |
| `window` | `integer [1..128]` | Oui | Largeur de la fenêtre glissante. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.movfun","arguments":{"operation":"mean","x":[1,2,3,4],"window":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[1.5,2,3,3.5]}
```
