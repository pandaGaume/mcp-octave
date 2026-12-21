# Vecteurs et arithmétique matricielle

[Index](README.md) · [English](../en-US/vector-operations-and-matrix-arithmetic.md)

[`dot`](#octavedot) · [`cross`](#octavecross) · [`mtimes`](#octavemtimes) · [`mldivide`](#octavemldivide) · [`mrdivide`](#octavemrdivide) · [`mpower`](#octavempower) · [`transpose`](#octavetranspose) · [`ctranspose`](#octavectranspose) · [`pagetranspose`](#octavepagetranspose) · [`pagectranspose`](#octavepagectranspose)

## octave.dot

**Produit scalaire**

Calcule le produit scalaire euclidien de deux vecteurs réels.

GNU Octave 11.3.0 · [dot](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-dot) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/dot.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Oui | Vecteur d’entrée. |
| `y` | `number [1..64]` | Oui | Second vecteur de même longueur. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.dot","arguments":{"x":[1,2,3],"y":[4,5,6]}}
```

**Résultat** · `structuredContent`

```json
{"value":32}
```

## octave.cross

**Produit vectoriel**

Calcule le produit vectoriel orienté de deux vecteurs à trois composantes.

GNU Octave 11.3.0 · [cross](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-cross) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/cross.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [3..3]` | Oui | Vecteur d’entrée. |
| `y` | `number [3..3]` | Oui | Second vecteur de même longueur. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.cross","arguments":{"x":[1,2,3],"y":[4,5,6]}}
```

**Résultat** · `structuredContent`

```json
{"value":[-3,6,-3]}
```

## octave.mtimes

**Produit matriciel**

Calcule A fois B. Les dimensions internes doivent coïncider sauf si un argument est scalaire.

GNU Octave 11.3.0 · [mtimes](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-mtimes) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `B` | `number [1..64] [1..64]` | Oui | Deuxième matrice réelle. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.mtimes","arguments":{"A":[[2,1],[1,2]],"B":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[5,8],[7,10]]}
```

## octave.mldivide

**Division matricielle à gauche**

Résout A X = B pour un ou plusieurs seconds membres, au sens des moindres carrés si nécessaire.

GNU Octave 11.3.0 · [mldivide](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-mldivide) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `B` | `number [1..64] [1..64]` | Oui | Deuxième matrice réelle. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.mldivide","arguments":{"A":[[2,1],[1,2]],"B":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[-0.33333333333333337,-1.570092458683775e-16],[1.666666666666667,2.0000000000000004]]}
```

## octave.mrdivide

**Division matricielle à droite**

Résout X B = A avec des nombres de colonnes compatibles, aux moindres carrés si nécessaire.

GNU Octave 11.3.0 · [mrdivide](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-mrdivide) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `B` | `number [1..64] [1..64]` | Oui | Deuxième matrice réelle. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.mrdivide","arguments":{"A":[[2,1],[1,2]],"B":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[-2.5,1.5],[1,0]]}
```

## octave.mpower

**Puissance matricielle entière**

Élève une matrice carrée à la puissance entière k. Les puissances négatives nécessitent une inverse.

GNU Octave 11.3.0 · [mpower](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-mpower) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `k` | `integer [-256..256]` | Oui | Exposant entier. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.mpower","arguments":{"A":[[2,1],[1,2]],"k":2}}
```

**Résultat** · `structuredContent`

```json
{"value":[[5,4],[4,5]]}
```

## octave.transpose

**Transposée**

Échange les lignes et les colonnes.

GNU Octave 11.3.0 · [transpose](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-transpose-2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.transpose","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,4],[2,5],[3,6]]}
```

## octave.ctranspose

**Transposée conjuguée**

Transpose et conjugue. Pour les données réelles le résultat égale la transposée.

GNU Octave 11.3.0 · [ctranspose](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-ctranspose) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ctranspose","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,4],[2,5],[3,6]]}
```

## octave.pagetranspose

**Transposition par page**

Transpose la page bidimensionnelle fournie par MCP.

GNU Octave 11.3.0 · [pagetranspose](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-pagetranspose) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/pagetranspose.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.pagetranspose","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,4],[2,5],[3,6]]}
```

## octave.pagectranspose

**Transposition conjuguée par page**

Calcule la transposée conjuguée de la page réelle unique.

GNU Octave 11.3.0 · [pagectranspose](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-pagectranspose) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/pagectranspose.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.pagectranspose","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,4],[2,5],[3,6]]}
```
