# Polynômes

[Index](README.md) · [English](../en-US/polynomials.md)

[`polyval`](#octavepolyval) · [`polyvalm`](#octavepolyvalm) · [`poly`](#octavepoly) · [`roots`](#octaveroots) · [`polyeig`](#octavepolyeig) · [`compan`](#octavecompan) · [`mpoles`](#octavempoles) · [`conv`](#octaveconv) · [`conv2`](#octaveconv2) · [`convn`](#octaveconvn) · [`deconv`](#octavedeconv) · [`polygcd`](#octavepolygcd) · [`residue`](#octaveresidue) · [`polyder`](#octavepolyder) · [`polyint`](#octavepolyint) · [`polyaffine`](#octavepolyaffine) · [`polyfit`](#octavepolyfit) · [`padecoef`](#octavepadecoef) · [`polyreduce`](#octavepolyreduce) · [`mkpp`](#octavemkpp) · [`unmkpp`](#octaveunmkpp) · [`ppval`](#octaveppval) · [`ppder`](#octaveppder) · [`ppint`](#octaveppint) · [`ppjumps`](#octaveppjumps) · [`splinefit`](#octavesplinefit)

## octave.polyval

**Évaluer un polynôme en chaque point**

GNU Octave 11.3.0 · [polyval](https://docs.octave.org/v11.3.0/Evaluating-Polynomials.html#index-polyval) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polyval.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `p` | `number [1..256]` | Oui | Coefficients par puissances décroissantes. |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.polyval","arguments":{"p":[1,-3,2],"x":[0,1,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":[2,0,0]}
```

## octave.polyvalm

**Évaluer un polynôme de matrice carrée**

GNU Octave 11.3.0 · [polyvalm](https://docs.octave.org/v11.3.0/Evaluating-Polynomials.html#index-polyvalm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polyvalm.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `p` | `number [1..64]` | Oui | Coefficients par puissances décroissantes. |
| `A` | `number [1..64] [1..64]` | Oui | Matrice d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.polyvalm","arguments":{"p":[1,-3,2],"A":[[1,0],[0,2]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,0],[0,0]]}
```

## octave.poly

**Construire un polynôme unitaire à partir de ses racines réelles**

GNU Octave 11.3.0 · [poly](https://docs.octave.org/v11.3.0/Miscellaneous-Functions.html#index-poly) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/poly.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `roots` | `number [1..64]` | Oui | Racines réelles avec leurs multiplicités. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.poly","arguments":{"roots":[1,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,-3,2]}
```

## octave.roots

**Calculer les racines complexes d’un polynôme**

GNU Octave 11.3.0 · [roots](https://docs.octave.org/v11.3.0/Finding-Roots.html#index-roots) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/roots.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `p` | `number [2..129]` | Oui | Coefficients par puissances décroissantes. |

**Sortie** · `value { real number [1..∞], imag number [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.roots","arguments":{"p":[1,-3,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":{"real":[2,1],"imag":[0,0]}}
```

## octave.polyeig

**Calculer les valeurs propres du faisceau A + λB**

GNU Octave 11.3.0 · [polyeig](https://docs.octave.org/v11.3.0/Finding-Roots.html#index-polyeig) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polyeig.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice d’entrée. |
| `B` | `number [1..64] [1..64]` | Oui | Deuxième matrice. |

**Sortie** · `value { real number [1..∞], imag number [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.polyeig","arguments":{"A":[[1,0],[0,2]],"B":[[-1,0],[0,-1]]}}
```

**Résultat** · `structuredContent`

```json
{"value":{"real":[1,2],"imag":[0,0]}}
```

## octave.compan

**Construire la matrice compagnon**

GNU Octave 11.3.0 · [compan](https://docs.octave.org/v11.3.0/Finding-Roots.html#index-compan) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/compan.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `p` | `number [2..64]` | Oui | Coefficients par puissances décroissantes. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.compan","arguments":{"p":[1,-3,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[3,-2],[1,0]]}
```

## octave.mpoles

**Regrouper les pôles réels répétés et indiquer leur ordre**

GNU Octave 11.3.0 · [mpoles](https://docs.octave.org/v11.3.0/Finding-Roots.html#index-mpoles) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/mpoles.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `poles` | `number [1..256]` | Oui | Liste des pôles réels. |

**Sortie** · `multiplicity number [1..∞]`, `index number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.mpoles","arguments":{"poles":[2,2,1]}}
```

**Résultat** · `structuredContent`

```json
{"multiplicity":[1,2,1],"index":[1,2,3]}
```

## octave.conv

**Convoluer des vecteurs ou multiplier des polynômes**

GNU Octave 11.3.0 · [conv](https://docs.octave.org/v11.3.0/Products-of-Polynomials.html#index-conv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/conv.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `number [1..512]` | Oui | Premier opérande. |
| `b` | `number [1..512]` | Oui | Second opérande. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.conv","arguments":{"a":[1,2],"b":[1,1]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,3,2]}
```

## octave.conv2

**Calculer la convolution complète de deux matrices**

GNU Octave 11.3.0 · [conv2](https://docs.octave.org/v11.3.0/Products-of-Polynomials.html#index-conv2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/conv2.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..24] [1..24]` | Oui | Matrice d’entrée. |
| `B` | `number [1..24] [1..24]` | Oui | Deuxième matrice. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.conv2","arguments":{"A":[[1,0],[0,2]],"B":[[1,1],[0,1]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,1,0],[0,3,2],[0,0,2]]}
```

## octave.convn

**Calculer la convolution complète de deux matrices**

GNU Octave 11.3.0 · [convn](https://docs.octave.org/v11.3.0/Products-of-Polynomials.html#index-convn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/conv2.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..24] [1..24]` | Oui | Matrice d’entrée. |
| `B` | `number [1..24] [1..24]` | Oui | Deuxième matrice. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.convn","arguments":{"A":[[1,0],[0,2]],"B":[[1,1],[0,1]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,1,0],[0,3,2],[0,0,2]]}
```

## octave.deconv

**Diviser deux polynômes avec reste**

GNU Octave 11.3.0 · [deconv](https://docs.octave.org/v11.3.0/Products-of-Polynomials.html#index-deconv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/deconv.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `number [1..256]` | Oui | Premier opérande. |
| `b` | `number [1..256]` | Oui | Second opérande. |

**Sortie** · `quotient number [1..∞]`, `remainder number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.deconv","arguments":{"a":[1,-3,2],"b":[1,-1]}}
```

**Résultat** · `structuredContent`

```json
{"quotient":[1,-2],"remainder":[0,0,0]}
```

## octave.polygcd

**Calculer le PGCD unitaire de deux polynômes**

GNU Octave 11.3.0 · [polygcd](https://docs.octave.org/v11.3.0/Products-of-Polynomials.html#index-polygcd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polygcd.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `number [1..64]` | Oui | Premier opérande. |
| `b` | `number [1..64]` | Oui | Second opérande. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.polygcd","arguments":{"a":[1,-3,2],"b":[1,-1]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,-1]}
```

## octave.residue

**Décomposer une fraction rationnelle propre en éléments simples**

GNU Octave 11.3.0 · [residue](https://docs.octave.org/v11.3.0/Products-of-Polynomials.html#index-residue) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/residue.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `b` | `number [1..64]` | Oui | Coefficients du numérateur. |
| `a` | `number [1..64]` | Oui | Coefficients du dénominateur. |

**Sortie** · `residues { real number [1..∞], imag number [1..∞] }`, `poles { real number [1..∞], imag number [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.residue","arguments":{"b":[1],"a":[1,-3,2]}}
```

**Résultat** · `structuredContent`

```json
{"residues":{"real":[1,-1],"imag":[0,0]},"poles":{"real":[2,1],"imag":[0,0]}}
```

## octave.polyder

**Dériver un polynôme à partir de ses coefficients**

GNU Octave 11.3.0 · [polyder](https://docs.octave.org/v11.3.0/Derivatives-_002f-Integrals-_002f-Transforms.html#index-polyder) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polyder.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `p` | `number [1..256]` | Oui | Coefficients par puissances décroissantes. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.polyder","arguments":{"p":[1,-3,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":[2,-3]}
```

## octave.polyint

**Intégrer un polynôme avec une constante fixée**

GNU Octave 11.3.0 · [polyint](https://docs.octave.org/v11.3.0/Derivatives-_002f-Integrals-_002f-Transforms.html#index-polyint) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polyint.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `p` | `number [1..256]` | Oui | Coefficients par puissances décroissantes. |
| `constant` | `number` | Oui | Constante d’intégration. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.polyint","arguments":{"p":[1,-3,2],"constant":1}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.3333333333333333,-1.5,2,1]}
```

## octave.polyaffine

**Calculer les coefficients de p((x−μ₁)/μ₂)**

GNU Octave 11.3.0 · [polyaffine](https://docs.octave.org/v11.3.0/Derivatives-_002f-Integrals-_002f-Transforms.html#index-polyaffine) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polyaffine.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `p` | `number [1..256]` | Oui | Coefficients par puissances décroissantes. |
| `mu` | `number [2..2]` | Oui | Translation et facteur d’échelle non nul. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.polyaffine","arguments":{"p":[1,-3,2],"mu":[1,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.25,-2,3.75]}
```

## octave.polyfit

**Ajuster un polynôme par moindres carrés**

GNU Octave 11.3.0 · [polyfit](https://docs.octave.org/v11.3.0/Polynomial-Interpolation.html#index-polyfit) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polyfit.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Abscisses des échantillons. |
| `y` | `number [1..256]` | Oui | Valeurs observées. |
| `degree` | `integer [0..32]` | Oui | Degré du polynôme. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.polyfit","arguments":{"x":[0,1,2],"y":[0,1,4],"degree":2}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.9999999999999998,2.830524433501838e-16,-3.3464020727818855e-16]}
```

## octave.padecoef

**Approcher un retard par une fraction de Padé**

GNU Octave 11.3.0 · [padecoef](https://docs.octave.org/v11.3.0/Polynomial-Interpolation.html#index-padecoef) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/padecoef.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `delay` | `number` | Oui | Retard temporel. |
| `degree` | `integer [1..32]` | Oui | Degré du polynôme. |

**Sortie** · `numerator number [1..∞]`, `denominator number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.padecoef","arguments":{"delay":1,"degree":2}}
```

**Résultat** · `structuredContent`

```json
{"numerator":[1,-6,12],"denominator":[1,6,12]}
```

## octave.polyreduce

**Supprimer les coefficients de tête nuls**

GNU Octave 11.3.0 · [polyreduce](https://docs.octave.org/v11.3.0/Miscellaneous-Functions.html#index-polyreduce) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polyreduce.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `p` | `number [1..256]` | Oui | Coefficients par puissances décroissantes. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.polyreduce","arguments":{"p":[0,0,1,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,2]}
```

## octave.mkpp

**Construire des polynômes par morceaux à coefficients locaux**

GNU Octave 11.3.0 · [mkpp](https://docs.octave.org/v11.3.0/Polynomial-Interpolation.html#index-mkpp) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/mkpp.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `breaks` | `number [1..256]` | Oui | Bornes strictement croissantes des intervalles. |
| `coefficients` | `number [1..64] [1..64]` | Oui | Coefficients locaux par puissances décroissantes, une ligne par intervalle. |

**Sortie** · `breaks number [1..∞]`, `coefficients number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.mkpp","arguments":{"breaks":[0,1,2],"coefficients":[[2,1],[3,3]]}}
```

**Résultat** · `structuredContent`

```json
{"breaks":[0,1,2],"coefficients":[[2,1],[3,3]]}
```

## octave.unmkpp

**Extraire les intervalles et l’ordre du polynôme par morceaux**

GNU Octave 11.3.0 · [unmkpp](https://docs.octave.org/v11.3.0/Polynomial-Interpolation.html#index-unmkpp) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/unmkpp.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `breaks` | `number [1..256]` | Oui | Bornes strictement croissantes des intervalles. |
| `coefficients` | `number [1..64] [1..64]` | Oui | Coefficients locaux par puissances décroissantes, une ligne par intervalle. |

**Sortie** · `breaks number [1..∞]`, `coefficients number [1..∞] [1..∞]`, `pieces number`, `order number`, `dimension number`

**Exemple** · `tools/call`

```json
{"name":"octave.unmkpp","arguments":{"breaks":[0,1,2],"coefficients":[[2,1],[3,3]]}}
```

**Résultat** · `structuredContent`

```json
{"breaks":[0,1,2],"coefficients":[[2,1],[3,3]],"pieces":2,"order":2,"dimension":1}
```

## octave.ppval

**Évaluer un polynôme par morceaux**

GNU Octave 11.3.0 · [ppval](https://docs.octave.org/v11.3.0/Polynomial-Interpolation.html#index-ppval) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/ppval.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `breaks` | `number [1..256]` | Oui | Bornes strictement croissantes des intervalles. |
| `coefficients` | `number [1..64] [1..64]` | Oui | Coefficients locaux par puissances décroissantes, une ligne par intervalle. |
| `xq` | `number [1..256]` | Oui | Abscisses à évaluer. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ppval","arguments":{"breaks":[0,1,2],"coefficients":[[2,1],[3,3]],"xq":[0.5,1.5]}}
```

**Résultat** · `structuredContent`

```json
{"value":[2,4.5]}
```

## octave.ppder

**Dériver un polynôme par morceaux**

GNU Octave 11.3.0 · [ppder](https://docs.octave.org/v11.3.0/Polynomial-Interpolation.html#index-ppder) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/ppder.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `breaks` | `number [1..256]` | Oui | Bornes strictement croissantes des intervalles. |
| `coefficients` | `number [1..64] [1..64]` | Oui | Coefficients locaux par puissances décroissantes, une ligne par intervalle. |

**Sortie** · `breaks number [1..∞]`, `coefficients number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ppder","arguments":{"breaks":[0,1,2],"coefficients":[[2,1],[3,3]]}}
```

**Résultat** · `structuredContent`

```json
{"breaks":[0,1,2],"coefficients":[[2],[3]]}
```

## octave.ppint

**Intégrer un polynôme par morceaux à partir de zéro**

GNU Octave 11.3.0 · [ppint](https://docs.octave.org/v11.3.0/Polynomial-Interpolation.html#index-ppint) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/ppint.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `breaks` | `number [1..256]` | Oui | Bornes strictement croissantes des intervalles. |
| `coefficients` | `number [1..64] [1..64]` | Oui | Coefficients locaux par puissances décroissantes, une ligne par intervalle. |

**Sortie** · `breaks number [1..∞]`, `coefficients number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ppint","arguments":{"breaks":[0,1,2],"coefficients":[[2,1],[3,3]]}}
```

**Résultat** · `structuredContent`

```json
{"breaks":[0,1,2],"coefficients":[[1,1,0],[1.5,3,2]]}
```

## octave.ppjumps

**Mesurer les sauts aux points de raccordement**

GNU Octave 11.3.0 · [ppjumps](https://docs.octave.org/v11.3.0/Polynomial-Interpolation.html#index-ppjumps) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/ppjumps.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `breaks` | `number [1..256]` | Oui | Bornes strictement croissantes des intervalles. |
| `coefficients` | `number [1..64] [1..64]` | Oui | Coefficients locaux par puissances décroissantes, une ligne par intervalle. |

**Sortie** · `value number[]`

**Exemple** · `tools/call`

```json
{"name":"octave.ppjumps","arguments":{"breaks":[0,1,2],"coefficients":[[2,1],[3,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0]}
```

## octave.splinefit

**Ajuster une spline cubique et l’évaluer**

GNU Octave 11.3.0 · [splinefit](https://docs.octave.org/v11.3.0/Polynomial-Interpolation.html#index-splinefit) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/splinefit.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Abscisses des échantillons. |
| `y` | `number [1..256]` | Oui | Valeurs observées. |
| `pieces` | `integer [1..32]` | Oui | Nombre d’intervalles de la spline. |
| `xq` | `number [1..256]` | Oui | Abscisses à évaluer. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.splinefit","arguments":{"x":[0,1,2,3,4],"y":[0,1,4,9,16],"pieces":2,"xq":[1,1.5]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,2.25]}
```
