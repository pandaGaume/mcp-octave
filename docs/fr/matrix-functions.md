# Fonctions matricielles

[Index](README.md) · [English](../en-US/matrix-functions.md)

[`trexc`](#octavetrexc) · [`expm`](#octaveexpm) · [`logm`](#octavelogm) · [`sqrtm`](#octavesqrtm) · [`kron`](#octavekron) · [`tensorprod`](#octavetensorprod) · [`blkmm`](#octaveblkmm) · [`sylvester`](#octavesylvester)

## octave.trexc

**Déplacer des valeurs de Schur**

Applique en ordre des déplacements [origine, destination] à partir de 1 à la forme triangulaire de Schur. Renvoie les facteurs complexes.

GNU Octave 11.3.0 · [trexc](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-trexc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/trexc.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `Q` | `number [1..24] [1..24]` | Oui | Facteur orthogonal. |
| `S` | `number [1..24] [1..24]` | Oui | Facteur de Schur réel triangulaire supérieur. |
| `swaps` | `number [1..24] [1..24]` | Oui | Une paire d’indices par ligne. |

**Sortie** · `U { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`, `T { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.trexc","arguments":{"Q":[[1,0],[0,1]],"S":[[2,0],[0,3]],"swaps":[[1,2]]}}
```

**Résultat** · `structuredContent`

```json
{"U":{"real":[[0,-1],[1,0]],"imag":[[0,0],[0,0]]},"T":{"real":[[3,0],[0,2]],"imag":[[0,0],[0,0]]}}
```

## octave.expm

**Exponentielle matricielle**

Calcule l’exponentielle matricielle d’une matrice carrée.

GNU Octave 11.3.0 · [expm](https://docs.octave.org/v11.3.0/Functions-of-a-Matrix.html#index-expm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/expm.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.expm","arguments":{"A":[[0,1],[0,0]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,1],[0,1]]}
```

## octave.logm

**Logarithme matriciel**

Calcule un logarithme matriciel d’une matrice carrée non singulière et renvoie ses parties réelle et imaginaire.

GNU Octave 11.3.0 · [logm](https://docs.octave.org/v11.3.0/Functions-of-a-Matrix.html#index-logm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/logm.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.logm","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":{"real":[[0.6931471805599453,0],[0,1.0986122886681098]],"imag":[[0,0],[0,0]]}}
```

## octave.sqrtm

**Racine carrée matricielle**

Calcule une racine carrée matricielle de A carrée et renvoie ses parties réelle et imaginaire.

GNU Octave 11.3.0 · [sqrtm](https://docs.octave.org/v11.3.0/Functions-of-a-Matrix.html#index-sqrtm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/sqrtm.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.sqrtm","arguments":{"A":[[4,0],[0,-9]]}}
```

**Résultat** · `structuredContent`

```json
{"value":{"real":[[2,0],[0,0]],"imag":[[0,0],[0,3]]}}
```

## octave.kron

**Produit de Kronecker**

Construit la matrice par blocs dont le bloc (i,j) vaut A(i,j) fois B.

GNU Octave 11.3.0 · [kron](https://docs.octave.org/v11.3.0/Functions-of-a-Matrix.html#index-kron) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/kron.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..8] [1..8]` | Oui | Matrice réelle d’entrée. |
| `B` | `number [1..8] [1..8]` | Oui | Deuxième matrice réelle. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.kron","arguments":{"A":[[2,1],[1,2]],"B":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[2,4,1,2],[6,8,3,4],[1,2,2,4],[3,4,6,8]]}
```

## octave.tensorprod

**Contraction de deux matrices**

Somme les produits selon la dimension commune choisie de A et B. Les tailles doivent correspondre sur cet axe.

GNU Octave 11.3.0 · [tensorprod](https://docs.octave.org/v11.3.0/Functions-of-a-Matrix.html#index-tensorprod) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/tensorprod.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `B` | `number [1..64] [1..64]` | Oui | Deuxième matrice réelle. |
| `dim` | `integer [1..2]` | Oui | Dimension 1 pour les colonnes ou 2 pour les lignes. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.tensorprod","arguments":{"A":[[2,1],[1,2]],"B":[[1,2],[3,4]],"dim":1}}
```

**Résultat** · `structuredContent`

```json
{"value":[[5,8],[7,10]]}
```

## octave.blkmm

**Multiplication matricielle par blocs**

Multiplie les deux pages matricielles fournies avec des dimensions internes compatibles.

GNU Octave 11.3.0 · [blkmm](https://docs.octave.org/v11.3.0/Functions-of-a-Matrix.html#index-blkmm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/dot.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `B` | `number [1..64] [1..64]` | Oui | Deuxième matrice réelle. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.blkmm","arguments":{"A":[[2,1],[1,2]],"B":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[5,8],[7,10]]}
```

## octave.sylvester

**Équation de Sylvester**

Résout A X + X B = C pour A et B carrées lorsque les spectres de A et de l’opposé de B sont disjoints.

GNU Octave 11.3.0 · [sylvester](https://docs.octave.org/v11.3.0/Functions-of-a-Matrix.html#index-sylvester) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/sylvester.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `B` | `number [1..64] [1..64]` | Oui | Deuxième matrice réelle. |
| `C` | `number [1..64] [1..64]` | Oui | Second membre de même nombre de lignes que A et de colonnes que B. |

**Sortie** · `X number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.sylvester","arguments":{"A":[[2,0],[0,3]],"B":[[3,0],[0,4]],"C":[[5,6],[6,7]]}}
```

**Résultat** · `structuredContent`

```json
{"X":[[1,1],[1,1]]}
```
