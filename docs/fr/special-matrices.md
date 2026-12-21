# Matrices spéciales

[Index](README.md) · [English](../en-US/special-matrices.md)

[`hadamard`](#octavehadamard) · [`hankel`](#octavehankel) · [`hilb`](#octavehilb) · [`invhilb`](#octaveinvhilb) · [`magic`](#octavemagic) · [`pascal`](#octavepascal) · [`rosser`](#octaverosser) · [`toeplitz`](#octavetoeplitz) · [`vander`](#octavevander) · [`wilkinson`](#octavewilkinson) · [`gallery`](#octavegallery)

## octave.hadamard

**Matrice de Hadamard**

Construit une matrice de signes à lignes orthogonales pour les ordres admis 2^k, 12, 20 ou 28 fois 2^k.

GNU Octave 11.3.0 · [hadamard](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-hadamard) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/hadamard.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..64]` | Oui | Ordre de la matrice. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.hadamard","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]]}
```

## octave.hankel

**Matrice de Hankel**

Utilise x comme première colonne et complète les antidiagonales restantes par des zéros.

GNU Octave 11.3.0 · [hankel](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-hankel) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/hankel.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Oui | Vecteur d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.hankel","arguments":{"x":[1,2,3]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,2,3],[2,3,0],[3,0,0]]}
```

## octave.hilb

**Matrice de Hilbert**

Construit la matrice de test mal conditionnée de coefficients 1/(i+j-1).

GNU Octave 11.3.0 · [hilb](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-hilb) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/hilb.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..64]` | Oui | Ordre de la matrice. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.hilb","arguments":{"n":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0.5,0.3333333333333333],[0.5,0.3333333333333333,0.25],[0.3333333333333333,0.25,0.2]]}
```

## octave.invhilb

**Inverse de Hilbert**

Calcule la matrice de Hilbert inverse par formule directe. Les grandes valeurs peuvent perdre en précision.

GNU Octave 11.3.0 · [invhilb](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-invhilb) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/invhilb.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..64]` | Oui | Ordre de la matrice. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.invhilb","arguments":{"n":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[[9,-36,30],[-36,192,-180],[30,-180,180]]}
```

## octave.magic

**Carré magique**

Dispose les entiers de 1 à n² pour égaliser les sommes des lignes, des colonnes et des deux diagonales principales.

GNU Octave 11.3.0 · [magic](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-magic) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/magic.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [3..64]` | Oui | Ordre de la matrice. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.magic","arguments":{"n":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[[8,1,6],[3,5,7],[4,9,2]]}
```

## octave.pascal

**Matrice de Pascal**

Construit la matrice de Pascal symétrique définie positive à coefficients binomiaux.

GNU Octave 11.3.0 · [pascal](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-pascal) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/pascal.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..64]` | Oui | Ordre de la matrice. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.pascal","arguments":{"n":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,1,1],[1,2,3],[1,3,6]]}
```

## octave.rosser

**Matrice de Rosser**

Renvoie la matrice symétrique fixe 8 × 8 utilisée pour tester les valeurs propres.

GNU Octave 11.3.0 · [rosser](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-rosser) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/rosser.m))

Aucun paramètre.

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.rosser","arguments":{}}
```

**Résultat** · `structuredContent`

```json
{"value":[[611,196,-192,407,-8,-52,-49,29],[196,899,113,-192,-71,-43,-8,-44],[-192,113,899,196,61,49,8,52],[407,-192,196,611,8,44,59,-23],[-8,-71,61,8,411,-599,208,208],[-52,-43,49,44,-599,411,208,208],[-49,-8,8,59,208,208,99,-911],[29,-44,52,-23,208,208,-911,99]]}
```

## octave.toeplitz

**Matrice de Toeplitz**

Utilise x comme première colonne d’une matrice réelle symétrique à diagonales constantes.

GNU Octave 11.3.0 · [toeplitz](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-toeplitz) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/toeplitz.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Oui | Vecteur d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.toeplitz","arguments":{"x":[1,2,3]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,2,3],[2,1,2],[3,2,1]]}
```

## octave.vander

**Matrice de Vandermonde**

Construit une ligne par entrée de x avec des puissances décroissant jusqu’à zéro.

GNU Octave 11.3.0 · [vander](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-vander) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/vander.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Oui | Vecteur d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.vander","arguments":{"x":[1,2,3]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,1,1],[4,2,1],[9,3,1]]}
```

## octave.wilkinson

**Matrice de Wilkinson**

Construit une matrice symétrique tridiagonale dont les valeurs propres sont proches par paires.

GNU Octave 11.3.0 · [wilkinson](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-wilkinson) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/wilkinson.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..64]` | Oui | Ordre de la matrice. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.wilkinson","arguments":{"n":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,1,0],[1,0,1],[0,1,1]]}
```

## octave.gallery

**Matrice de test Gallery**

Construit une matrice de test déterministe au choix. Pour poisson son ordre vaut n².

GNU Octave 11.3.0 · [gallery](https://docs.octave.org/v11.3.0/Famous-Matrices.html#index-gallery) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/special-matrix/gallery.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `family` | `string` | Oui | Famille de test dans la liste autorisée. `cauchy`, `chebspec`, `chebvand`, `chow`, `circul`, `clement`, `condex`, `dorr`, `dramadah`, `fiedler`, `forsythe`, `frank`, `gcdmat`, `gearmat`, `grcar`, `hanowa`, `invhess`, `invol`, `ipjfact`, `jordbloc`, `kahan`, `kms`, `lauchli`, `lehmer`, `lesp`, `lotkin`, `minij`, `moler`, `orthog`, `parter`, `pei`, `poisson`, `prolate`, `redheff`, `riemann`, `ris`, `toeppen`, `tridiag`, `triw` |
| `n` | `integer [4..8]` | Oui | Taille de 4 à 8. Choisir n pair pour hanowa. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.gallery","arguments":{"family":"tridiag","n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[2,-1,0,0],[-1,2,-1,0],[0,-1,2,-1],[0,0,-1,2]]}
```
