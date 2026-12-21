# Indexation et vectorisation

[Index](README.md) · [English](../en-US/indexing-and-vectorization.md)

[`sub2ind`](#octavesub2ind) · [`ind2sub`](#octaveind2sub) · [`isindex`](#octaveisindex) · [`accumarray`](#octaveaccumarray) · [`accumdim`](#octaveaccumdim) · [`common_size`](#octavecommon_size) · [`repelems`](#octaverepelems) · [`spconvert`](#octavespconvert) · [`bsxfun`](#octavebsxfun) · [`arrayfun`](#octavearrayfun) · [`spfun`](#octavespfun) · [`cellfun`](#octavecellfun) · [`funm`](#octavefunm) · [`structfun`](#octavestructfun) · [`treelayout`](#octavetreelayout) · [`sizemax`](#octavesizemax)

## octave.sub2ind

**Convertir des coordonnées en indices linéaires à partir de 1**

GNU Octave 11.3.0 · [sub2ind](https://docs.octave.org/v11.3.0/Advanced-Indexing.html#index-sub2ind) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/sub2ind.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `dimensions` | `number [2..2]` | Oui | Dimensions dans l’ordre lignes, colonnes et profondeur éventuelle. |
| `rows` | `number [1..256]` | Oui | Positions de ligne à partir de 1. |
| `cols` | `number [1..256]` | Oui | Positions de colonne à partir de 1. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.sub2ind","arguments":{"dimensions":[2,3],"rows":[1,2,2],"cols":[1,2,3]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,4,6]}
```

## octave.ind2sub

**Convertir les indices linéaires en coordonnées de ligne et de colonne**

GNU Octave 11.3.0 · [ind2sub](https://docs.octave.org/v11.3.0/Advanced-Indexing.html#index-ind2sub) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/sub2ind.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `dimensions` | `number [2..2]` | Oui | Dimensions dans l’ordre lignes, colonnes et profondeur éventuelle. |
| `indices` | `number [1..256]` | Oui | Indices à partir de 1. |

**Sortie** · `rows number [1..∞]`, `cols number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ind2sub","arguments":{"dimensions":[2,3],"indices":[1,3,6]}}
```

**Résultat** · `structuredContent`

```json
{"rows":[1,1,2],"cols":[1,2,3]}
```

## octave.isindex

**Vérifier des indices entiers positifs par rapport à une borne**

GNU Octave 11.3.0 · [isindex](https://docs.octave.org/v11.3.0/Advanced-Indexing.html#index-isindex) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/utils.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `indices` | `number [1..256]` | Oui | Indices à partir de 1. |
| `n` | `integer [1..4096]` | Oui | Indice maximal autorisé. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isindex","arguments":{"indices":[1,2,1],"n":3}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.accumarray

**Additionner les valeurs par indice à partir de 1**

GNU Octave 11.3.0 · [accumarray](https://docs.octave.org/v11.3.0/Accumulation.html#index-accumarray) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/accumarray.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `indices` | `number [1..256]` | Oui | Indices entiers de groupe de 1 à 256. |
| `values` | `number [1..256]` | Oui | Valeurs d’entrée. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.accumarray","arguments":{"indices":[1,2,1],"values":[1,3,6]}}
```

**Résultat** · `structuredContent`

```json
{"value":[7,3]}
```

## octave.accumdim

**Sommer les lignes par indice de groupe à partir de 1**

GNU Octave 11.3.0 · [accumdim](https://docs.octave.org/v11.3.0/Accumulation.html#index-accumdim) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/accumdim.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `indices` | `number [1..256]` | Oui | Indices entiers de groupe de 1 à 256. |
| `A` | `number [1..64] [1..64]` | Oui | Matrice d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.accumdim","arguments":{"indices":[1,2,1],"A":[[1,2],[3,4],[5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[6,8],[3,4]]}
```

## octave.common_size

**Étendre un scalaire aux dimensions d’une matrice**

GNU Octave 11.3.0 · [common_size](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-common_005fsize) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/common_size.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Échantillons d’entrée. |
| `A` | `number [1..64] [1..64]` | Oui | Matrice d’entrée. |

**Sortie** · `code number`, `expanded number [1..∞] [1..∞]`, `matrix number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.common_size","arguments":{"x":2,"A":[[1,4],[9,16]]}}
```

**Résultat** · `structuredContent`

```json
{"code":0,"expanded":[[2,2],[2,2]],"matrix":[[1,4],[9,16]]}
```

## octave.repelems

**Répéter des éléments selon deux lignes d’indices et de nombres de répétitions**

GNU Octave 11.3.0 · [repelems](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-repelems) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |
| `counts` | `number [1..64] [1..64]` | Oui | Première ligne pour les indices, deuxième ligne pour les nombres de répétitions de 1 à 64. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.repelems","arguments":{"x":[1,2,3],"counts":[[1,3],[2,1]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,1,3]}
```

## octave.spconvert

**Former une matrice creuse à partir de triplets ligne, colonne et valeur**

GNU Octave 11.3.0 · [spconvert](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-spconvert) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/spconvert.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `triplets` | `number [1..64] [1..64]` | Oui | Lignes de triplets avec indices de ligne et de colonne de 1 à 64 puis valeur. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.spconvert","arguments":{"triplets":[[1,1,1],[2,2,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0],[0,3]]}
```

## octave.bsxfun

**Appliquer une fonction binaire par diffusion en colonne**

GNU Octave 11.3.0 · [bsxfun](https://docs.octave.org/v11.3.0/Broadcasting.html#index-bsxfun) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/bsxfun.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `operation` | `string` | Oui | Opération de la liste compilée. `plus`, `minus`, `times`, `rdivide`, `max`, `min` |
| `A` | `number [1..64] [1..64]` | Oui | Matrice d’entrée. |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.bsxfun","arguments":{"operation":"plus","A":[[1,4],[9,16]],"x":[1,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[2,5],[11,18]]}
```

## octave.arrayfun

**Appliquer une fonction numérique à chaque élément**

GNU Octave 11.3.0 · [arrayfun](https://docs.octave.org/v11.3.0/Function-Application.html#index-arrayfun) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/cellfun.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `operation` | `string` | Oui | Opération de la liste compilée. `sqrt`, `sin`, `cos`, `exp`, `log`, `abs` |
| `A` | `number [1..64] [1..64]` | Oui | Matrice d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.arrayfun","arguments":{"operation":"sqrt","A":[[1,4],[9,16]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,2],[3,4]]}
```

## octave.spfun

**Appliquer une fonction aux seuls éléments non nuls**

GNU Octave 11.3.0 · [spfun](https://docs.octave.org/v11.3.0/Function-Application.html#index-spfun) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/spfun.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `operation` | `string` | Oui | Opération de la liste compilée. `sqrt`, `sin`, `cos`, `exp`, `log`, `abs` |
| `A` | `number [1..64] [1..64]` | Oui | Matrice d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.spfun","arguments":{"operation":"sqrt","A":[[1,4],[9,16]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,2],[3,4]]}
```

## octave.cellfun

**Appliquer une fonction à chaque cellule numérique d’une matrice**

GNU Octave 11.3.0 · [cellfun](https://docs.octave.org/v11.3.0/Function-Application.html#index-cellfun) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/cellfun.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `operation` | `string` | Oui | Opération de la liste compilée. `sqrt`, `sin`, `cos`, `exp`, `log`, `abs` |
| `A` | `number [1..64] [1..64]` | Oui | Matrice d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.cellfun","arguments":{"operation":"sqrt","A":[[1,4],[9,16]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,2],[3,4]]}
```

## octave.funm

**Évaluer une fonction matricielle sur une matrice carrée**

GNU Octave 11.3.0 · [funm](https://docs.octave.org/v11.3.0/Functions-of-a-Matrix.html#index-funm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/funm.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `operation` | `string` | Oui | Opération de la liste compilée. `sqrt`, `sin`, `cos`, `exp`, `log` |
| `A` | `number [1..64] [1..64]` | Oui | Matrice d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.funm","arguments":{"operation":"sqrt","A":[[1,0],[0,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0],[0,2]]}
```

## octave.structfun

**Appliquer une fonction numérique à deux champs scalaires nommés**

GNU Octave 11.3.0 · [structfun](https://docs.octave.org/v11.3.0/Function-Application.html#index-structfun) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/structfun.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `operation` | `string` | Oui | Opération de la liste compilée. `sqrt`, `sin`, `cos`, `exp`, `log`, `abs` |
| `a` | `number` | Oui | Premier opérande. |
| `b` | `number` | Oui | Second opérande. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.structfun","arguments":{"operation":"abs","a":-2,"b":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[2,3]}
```

## octave.treelayout

**Calculer les coordonnées d’un arbre enraciné**

GNU Octave 11.3.0 · [treelayout](https://docs.octave.org/v11.3.0/Information.html#index-treelayout) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/treelayout.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `parents` | `number [1..64]` | Oui | Racine zéro en tête, puis indices des parents précédents à partir de 1. |

**Sortie** · `x number [1..∞]`, `y number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.treelayout","arguments":{"parents":[0,1,1]}}
```

**Résultat** · `structuredContent`

```json
{"x":[1.5,2,1],"y":[2,1,1]}
```

## octave.sizemax

**Renvoyer l’indice maximal de tableau en approximation flottante**

GNU Octave 11.3.0 · [sizemax](https://docs.octave.org/v11.3.0/Matrices.html#index-sizemax) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/bitfcns.cc))

Aucun paramètre.

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.sizemax","arguments":{}}
```

**Résultat** · `structuredContent`

```json
{"value":9223372036854776000}
```
