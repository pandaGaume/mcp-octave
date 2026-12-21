# Dimensions et prédicats matriciels

[Index](README.md) · [English](../en-US/dimensions-and-matrix-predicates.md)

[`rows`](#octaverows) · [`columns`](#octavecolumns) · [`size`](#octavesize) · [`length`](#octavelength) · [`numel`](#octavenumel) · [`size_equal`](#octavesize_equal) · [`issquare`](#octaveissquare) · [`isrow`](#octaveisrow) · [`iscolumn`](#octaveiscolumn) · [`isvector`](#octaveisvector) · [`isscalar`](#octaveisscalar) · [`issymmetric`](#octaveissymmetric) · [`ishermitian`](#octaveishermitian) · [`isdefinite`](#octaveisdefinite) · [`isbanded`](#octaveisbanded) · [`isdiag`](#octaveisdiag) · [`istril`](#octaveistril) · [`istriu`](#octaveistriu) · [`height`](#octaveheight) · [`width`](#octavewidth) · [`ndims`](#octavendims) · [`ismatrix`](#octaveismatrix) · [`isempty`](#octaveisempty) · [`sizeof`](#octavesizeof) · [`squeeze`](#octavesqueeze)

## octave.rows

**Nombre de lignes**

Renvoie le nombre de lignes de A.

GNU Octave 11.3.0 · [rows](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-rows) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.rows","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":2}
```

## octave.columns

**Nombre de colonnes**

Renvoie le nombre de colonnes de A.

GNU Octave 11.3.0 · [columns](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-columns) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.columns","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":3}
```

## octave.size

**Dimensions de la matrice**

Renvoie [lignes, colonnes] pour la matrice.

GNU Octave 11.3.0 · [size](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-size) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.size","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[2,3]}
```

## octave.length

**Plus grande dimension**

Renvoie le plus grand des nombres de lignes et de colonnes.

GNU Octave 11.3.0 · [length](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-length) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.length","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":3}
```

## octave.numel

**Nombre d’éléments**

Compte toutes les entrées de la matrice, zéros compris.

GNU Octave 11.3.0 · [numel](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-numel) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.numel","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":6}
```

## octave.size_equal

**Comparer les dimensions**

Vérifie si A et B ont les mêmes dimensions.

GNU Octave 11.3.0 · [size_equal](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-size_005fequal) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `B` | `number [1..64] [1..64]` | Oui | Deuxième matrice réelle. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.size_equal","arguments":{"A":[[1,2,3],[4,5,6]],"B":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":false}
```

## octave.issquare

**Matrice carrée**

Vérifie si le nombre de lignes est égal au nombre de colonnes.

GNU Octave 11.3.0 · [issquare](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-issquare) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.issquare","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":false}
```

## octave.isrow

**Vecteur ligne**

Vérifie si A possède une seule ligne.

GNU Octave 11.3.0 · [isrow](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isrow) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isrow","arguments":{"A":[[2,1]]}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.iscolumn

**Vecteur colonne**

Vérifie si A possède une seule colonne.

GNU Octave 11.3.0 · [iscolumn](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-iscolumn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.iscolumn","arguments":{"A":[[2],[1]]}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.isvector

**Test de vecteur**

Vérifie si A possède une seule ligne ou une seule colonne.

GNU Octave 11.3.0 · [isvector](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isvector) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isvector","arguments":{"A":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":false}
```

## octave.isscalar

**Test de taille scalaire**

Vérifie si A ne contient qu’une seule entrée.

GNU Octave 11.3.0 · [isscalar](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isscalar) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isscalar","arguments":{"A":[[6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.issymmetric

**Test de symétrie**

Teste l’égalité exacte avec la transposée.

GNU Octave 11.3.0 · [issymmetric](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-issymmetric) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/issymmetric.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.issymmetric","arguments":{"A":[[2,1],[1,2]]}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.ishermitian

**Test de matrice hermitienne**

Pour les entrées réelles, teste la symétrie exacte.

GNU Octave 11.3.0 · [ishermitian](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-ishermitian) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/ishermitian.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.ishermitian","arguments":{"A":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":false}
```

## octave.isdefinite

**Test de positivité définie**

Vérifie si une matrice réelle symétrique est définie positive avec la tolérance par défaut d’Octave.

GNU Octave 11.3.0 · [isdefinite](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isdefinite) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/isdefinite.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isdefinite","arguments":{"A":[[2,1],[1,2]]}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.isbanded

**Test de matrice à bande**

Vérifie que les entrées sont nulles hors des bandes indiquées.

GNU Octave 11.3.0 · [isbanded](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isbanded) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/isbanded.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `lower` | `integer [0..64]` | Oui | Nombre de sous-diagonales admises. |
| `upper` | `integer [0..64]` | Oui | Nombre de surdiagonales admises. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isbanded","arguments":{"A":[[2,1],[1,2]],"lower":1,"upper":0}}
```

**Résultat** · `structuredContent`

```json
{"value":false}
```

## octave.isdiag

**Test de matrice diagonale**

Vérifie que toutes les entrées hors diagonale sont nulles.

GNU Octave 11.3.0 · [isdiag](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isdiag) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/isdiag.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isdiag","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.istril

**Test triangulaire inférieur**

Vérifie que les entrées au-dessus de la diagonale sont nulles.

GNU Octave 11.3.0 · [istril](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-istril) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/istril.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.istril","arguments":{"A":[[1,0],[2,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.istriu

**Test triangulaire supérieur**

Vérifie que les entrées sous la diagonale sont nulles.

GNU Octave 11.3.0 · [istriu](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-istriu) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/istriu.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.istriu","arguments":{"A":[[1,2],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.height

**Hauteur d’une matrice**

Renvoie le nombre de lignes, comme rows.

GNU Octave 11.3.0 · [height](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-height) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.height","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":2}
```

## octave.width

**Largeur d’une matrice**

Renvoie le nombre de colonnes, comme columns.

GNU Octave 11.3.0 · [width](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-width) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.width","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":3}
```

## octave.ndims

**Nombre de dimensions**

Renvoie le nombre de dimensions, toujours deux pour les matrices de cette interface.

GNU Octave 11.3.0 · [ndims](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-ndims) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.ndims","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":2}
```

## octave.ismatrix

**Vérifier la forme matricielle**

Vérifie la structure à deux dimensions, y compris les vecteurs et les matrices 1 × 1.

GNU Octave 11.3.0 · [ismatrix](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-ismatrix) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.ismatrix","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.isempty

**Test de matrice vide**

Détecte une dimension nulle. L’interface MCP exige une entrée non vide.

GNU Octave 11.3.0 · [isempty](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-isempty) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isempty","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":false}
```

## octave.sizeof

**Taille en mémoire**

Renvoie la taille en octets des données de la matrice dans Octave.

GNU Octave 11.3.0 · [sizeof](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-sizeof) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.sizeof","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":48}
```

## octave.squeeze

**Retirer les dimensions unitaires**

Supprime les dimensions superflues en conservant le minimum de deux dimensions d’Octave.

GNU Octave 11.3.0 · [squeeze](https://docs.octave.org/v11.3.0/Object-Sizes.html#index-squeeze) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.squeeze","arguments":{"A":[[1],[2]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1],[2]]}
```
