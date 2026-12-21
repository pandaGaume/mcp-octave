# Algèbre linéaire dense

[Index](README.md) · [English](../en-US/dense-linear-algebra.md)

[`balance`](#octavebalance) · [`bandwidth`](#octavebandwidth) · [`cond`](#octavecond) · [`condeig`](#octavecondeig) · [`eig`](#octaveeig) · [`givens`](#octavegivens) · [`gsvd`](#octavegsvd) · [`planerot`](#octaveplanerot) · [`inv`](#octaveinv) · [`inverse`](#octaveinverse) · [`linsolve`](#octavelinsolve) · [`matrix_type`](#octavematrix_type) · [`norm`](#octavenorm) · [`null`](#octavenull) · [`orth`](#octaveorth) · [`mgorth`](#octavemgorth) · [`pinv`](#octavepinv) · [`rank`](#octaverank) · [`rcond`](#octavercond) · [`trace`](#octavetrace) · [`rref`](#octaverref) · [`vecnorm`](#octavevecnorm)

## octave.balance

**Équilibrer une matrice**

Permute et met à l’échelle une matrice carrée pour rapprocher les normes de ses lignes et colonnes.

GNU Octave 11.3.0 · [balance](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-balance) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/balance.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.balance","arguments":{"A":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,2],[3,4]]}
```

## octave.bandwidth

**Largeurs de bande**

Mesure l’étendue des coefficients sous la diagonale et au-dessus.

GNU Octave 11.3.0 · [bandwidth](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-bandwidth) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/bandwidth.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `lower number`, `upper number`

**Exemple** · `tools/call`

```json
{"name":"octave.bandwidth","arguments":{"A":[[2,1],[1,2]]}}
```

**Résultat** · `structuredContent`

```json
{"lower":1,"upper":1}
```

## octave.cond

**Nombre de conditionnement**

Renvoie le conditionnement en norme 2. Le résultat doit être fini.

GNU Octave 11.3.0 · [cond](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-cond) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/cond.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.cond","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":1.4999999999999996}
```

## octave.condeig

**Conditionnement des valeurs propres**

Estime la sensibilité de chaque valeur propre à partir des vecteurs propres gauches et droits d’une matrice carrée.

GNU Octave 11.3.0 · [condeig](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-condeig) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/condeig.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.condeig","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,1]}
```

## octave.eig

**Valeurs propres**

Renvoie les parties réelles et imaginaires des valeurs propres d’une matrice carrée. L’ordre dépend de l’implémentation.

GNU Octave 11.3.0 · [eig](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-eig) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/eig.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value { real number [1..∞], imag number [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.eig","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":{"real":[2,3],"imag":[0,0]}}
```

## octave.givens

**Rotation de Givens**

Renvoie la rotation qui annule la seconde composante de [x,y].

GNU Octave 11.3.0 · [givens](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-givens) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/givens.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Première composante scalaire. |
| `y` | `number` | Oui | Deuxième composante scalaire. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.givens","arguments":{"x":3,"y":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0.6,0.8],[-0.8,0.6]]}
```

## octave.gsvd

**Valeurs singulières généralisées**

Renvoie les valeurs singulières généralisées finies de deux matrices de même nombre de colonnes dont l’empilement est de rang colonne plein.

GNU Octave 11.3.0 · [gsvd](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-gsvd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/gsvd.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `B` | `number [1..64] [1..64]` | Oui | Deuxième matrice réelle. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.gsvd","arguments":{"A":[[2,0],[0,3]],"B":[[1,0],[0,1]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[2,3.0000000000000004]}
```

## octave.planerot

**Rotation plane**

Renvoie une matrice orthogonale G et le vecteur y = G x dont la deuxième composante est nulle.

GNU Octave 11.3.0 · [planerot](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-planerot) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/planerot.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [2..2]` | Oui | Vecteur d’entrée. |

**Sortie** · `G number [1..∞] [1..∞]`, `y number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.planerot","arguments":{"x":[3,4]}}
```

**Résultat** · `structuredContent`

```json
{"G":[[0.6,0.8],[-0.8,0.6]],"y":[5,-4.440892098500626e-16]}
```

## octave.inv

**Inverse matricielle**

Inverse une matrice carrée non singulière. Pour résoudre directement un système, utiliser linsolve.

GNU Octave 11.3.0 · [inv](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-inv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/inv.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.inv","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0.5,0],[0,0.3333333333333333]]}
```

## octave.inverse

**Alias de l’inverse matricielle**

Inverse une matrice carrée non singulière avec inverse, alias d’inv.

GNU Octave 11.3.0 · [inverse](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-inverse) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/inv.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.inverse","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0.5,0],[0,0.3333333333333333]]}
```

## octave.linsolve

**Systèmes linéaires**

Résout A X = B avec une matrice de seconds membres. Une matrice A rectangulaire permet une solution aux moindres carrés.

GNU Octave 11.3.0 · [linsolve](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-linsolve) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/linsolve.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `B` | `number [1..64] [1..64]` | Oui | Seconds membres avec autant de lignes que A. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.linsolve","arguments":{"A":[[2,0],[0,3]],"B":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0.5,1],[1,1.3333333333333333]]}
```

## octave.matrix_type

**Classification matricielle**

Renvoie le type structurel déterminé par Octave pour la matrice dense fournie.

GNU Octave 11.3.0 · [matrix_type](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-matrix_005ftype) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/matrix_type.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value string`

**Exemple** · `tools/call`

```json
{"name":"octave.matrix_type","arguments":{"A":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":"Full"}
```

## octave.norm

**Norme euclidienne ou spectrale**

Calcule la norme euclidienne d’un vecteur ou la plus grande valeur singulière d’une matrice.

GNU Octave 11.3.0 · [norm](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-norm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.norm","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":2.9999999999999996}
```

## octave.null

**Noyau**

Renvoie une base orthonormée du noyau en colonnes. Une matrice de rang colonne plein donne zéro colonne.

GNU Octave 11.3.0 · [null](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-null) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/null.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number[][]`

**Exemple** · `tools/call`

```json
{"name":"octave.null","arguments":{"A":[[1,0]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0],[1]]}
```

## octave.orth

**Image de la matrice**

Renvoie les colonnes d’une base orthonormée de l’image de A à la tolérance par défaut d’Octave.

GNU Octave 11.3.0 · [orth](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-orth) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/orth.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number[][]`

**Exemple** · `tools/call`

```json
{"name":"octave.orth","arguments":{"A":[[1],[0]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[-1],[0]]}
```

## octave.mgorth

**Gram-Schmidt modifié**

Orthogonalise x par rapport aux colonnes orthonormées de V et renvoie la direction y et les coefficients h.

GNU Octave 11.3.0 · [mgorth](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-mgorth) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mgorth.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Oui | Vecteur d’entrée. |
| `V` | `number [1..64] [1..64]` | Oui | Colonnes orthonormées avec une ligne par composante de x. |

**Sortie** · `y number [1..∞]`, `h number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.mgorth","arguments":{"x":[3,4],"V":[[1],[0]]}}
```

**Résultat** · `structuredContent`

```json
{"y":[0,1],"h":[3,4]}
```

## octave.pinv

**Pseudo-inverse de Moore-Penrose**

Calcule une pseudo-inverse, y compris pour les matrices rectangulaires ou de rang déficient.

GNU Octave 11.3.0 · [pinv](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-pinv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/pinv.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.pinv","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0.5,0],[0,0.3333333333333333]]}
```

## octave.rank

**Rang numérique**

Compte les valeurs singulières au-dessus de la tolérance par défaut d’Octave.

GNU Octave 11.3.0 · [rank](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-rank) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/rank.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.rank","arguments":{"A":[[1,2,3],[4,5,6],[7,8,9]]}}
```

**Résultat** · `structuredContent`

```json
{"value":2}
```

## octave.rcond

**Estimation du conditionnement réciproque**

Estime l’inverse du nombre de conditionnement en norme 1 d’une matrice carrée.

GNU Octave 11.3.0 · [rcond](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-rcond) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/rcond.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.rcond","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":0.6666666666666666}
```

## octave.trace

**Trace matricielle**

Additionne les entrées de la diagonale principale.

GNU Octave 11.3.0 · [trace](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-trace) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/trace.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.trace","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":5}
```

## octave.rref

**Forme échelonnée réduite**

Renvoie la matrice réduite et les indices des colonnes pivots à partir de 1.

GNU Octave 11.3.0 · [rref](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-rref) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/rref.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `R number [1..∞] [1..∞]`, `pivots number[]`

**Exemple** · `tools/call`

```json
{"name":"octave.rref","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"R":[[1,0,-1],[0,1,2]],"pivots":[1,2]}
```

## octave.vecnorm

**Normes des vecteurs**

Calcule les normes euclidiennes selon la première dimension non unitaire, généralement une par colonne.

GNU Octave 11.3.0 · [vecnorm](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-vecnorm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/vecnorm.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.vecnorm","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[2,3]}
```
