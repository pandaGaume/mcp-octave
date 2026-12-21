# Construction de matrices et de grilles

[Index](README.md) · [English](../en-US/matrix-constructors-and-grids.md)

[`eye`](#octaveeye) · [`ones`](#octaveones) · [`zeros`](#octavezeros) · [`repmat`](#octaverepmat) · [`repelem`](#octaverepelem) · [`linspace`](#octavelinspace) · [`logspace`](#octavelogspace) · [`meshgrid`](#octavemeshgrid) · [`ndgrid`](#octavendgrid) · [`commutation_matrix`](#octavecommutation_matrix) · [`duplication_matrix`](#octaveduplication_matrix)

## octave.eye

**Matrice identité**

Construit une matrice identité rectangulaire avec des uns sur la diagonale principale.

GNU Octave 11.3.0 · [eye](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-eye) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `r` | `integer [1..64]` | Oui | Nombre de lignes. |
| `c` | `integer [1..64]` | Oui | Nombre de colonnes. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.eye","arguments":{"r":2,"c":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0,0],[0,1,0]]}
```

## octave.ones

**Matrice de uns**

Remplit une matrice rectangulaire de uns.

GNU Octave 11.3.0 · [ones](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-ones) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `r` | `integer [1..64]` | Oui | Nombre de lignes. |
| `c` | `integer [1..64]` | Oui | Nombre de colonnes. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ones","arguments":{"r":2,"c":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,1,1],[1,1,1]]}
```

## octave.zeros

**Matrice nulle**

Remplit une matrice rectangulaire de zéros.

GNU Octave 11.3.0 · [zeros](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-zeros) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `r` | `integer [1..64]` | Oui | Nombre de lignes. |
| `c` | `integer [1..64]` | Oui | Nombre de colonnes. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.zeros","arguments":{"r":2,"c":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,0,0],[0,0,0]]}
```

## octave.repmat

**Répéter une matrice**

Répète la matrice entière r fois en hauteur et c fois en largeur.

GNU Octave 11.3.0 · [repmat](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-repmat) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/repmat.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..16] [1..16]` | Oui | Matrice réelle d’entrée. |
| `r` | `integer [1..4]` | Oui | Répétitions verticales. |
| `c` | `integer [1..4]` | Oui | Répétitions horizontales. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.repmat","arguments":{"A":[[2,1],[1,2]],"r":2,"c":2}}
```

**Résultat** · `structuredContent`

```json
{"value":[[2,1,2,1],[1,2,1,2],[2,1,2,1],[1,2,1,2]]}
```

## octave.repelem

**Répéter chaque entrée**

Remplace chaque entrée par un bloc de r lignes et c colonnes.

GNU Octave 11.3.0 · [repelem](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-repelem) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/repelem.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..16] [1..16]` | Oui | Matrice réelle d’entrée. |
| `r` | `integer [1..4]` | Oui | Répétitions verticales. |
| `c` | `integer [1..4]` | Oui | Répétitions horizontales. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.repelem","arguments":{"A":[[2,1],[1,2]],"r":2,"c":2}}
```

**Résultat** · `structuredContent`

```json
{"value":[[2,2,1,1],[2,2,1,1],[1,1,2,2],[1,1,2,2]]}
```

## octave.linspace

**Échantillonnage linéaire**

Renvoie t points régulièrement espacés de a à z, bornes incluses.

GNU Octave 11.3.0 · [linspace](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-linspace) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `number` | Oui | Première borne. |
| `z` | `number` | Oui | Dernière borne. |
| `t` | `integer [2..256]` | Oui | Nombre de points souhaité. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.linspace","arguments":{"a":0,"z":1,"t":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[0,0.5,1]}
```

## octave.logspace

**Échantillonnage logarithmique**

Répartit t points de 10^a à 10^z. Pour z égal à pi, Octave prend pi comme borne finale.

GNU Octave 11.3.0 · [logspace](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-logspace) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/logspace.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `number` | Oui | Exposant décimal initial. |
| `z` | `number` | Oui | Exposant final ou valeur spéciale pi. |
| `t` | `integer [2..256]` | Oui | Nombre de points souhaité. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.logspace","arguments":{"a":0,"z":2,"t":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,10,100]}
```

## octave.meshgrid

**Grille cartésienne**

Renvoie les matrices de coordonnées X et Y avec une ligne par y et une colonne par x.

GNU Octave 11.3.0 · [meshgrid](https://docs.octave.org/v11.3.0/Three_002dDimensional-Plots.html#index-meshgrid) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/plot/util/meshgrid.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Oui | Coordonnées horizontales. |
| `y` | `number [1..64]` | Oui | Coordonnées verticales. |

**Sortie** · `X number [1..∞] [1..∞]`, `Y number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.meshgrid","arguments":{"x":[1,2],"y":[3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"X":[[1,2],[1,2],[1,2]],"Y":[[3,3],[4,4],[5,5]]}
```

## octave.ndgrid

**Grille de tableaux**

Renvoie X et Y où x varie suivant l’indice de ligne et y suivant l’indice de colonne.

GNU Octave 11.3.0 · [ndgrid](https://docs.octave.org/v11.3.0/Three_002dDimensional-Plots.html#index-ndgrid) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/plot/util/ndgrid.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Oui | Coordonnées du premier axe. |
| `y` | `number [1..64]` | Oui | Coordonnées du second axe. |

**Sortie** · `X number [1..∞] [1..∞]`, `Y number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ndgrid","arguments":{"x":[1,2],"y":[3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"X":[[1,1,1],[2,2,2]],"Y":[[3,4,5],[3,4,5]]}
```

## octave.commutation_matrix

**Matrice de commutation**

Construit la permutation de vec(A) vers vec(transpose(A)) pour une matrice de m lignes et c colonnes.

GNU Octave 11.3.0 · [commutation_matrix](https://docs.octave.org/v11.3.0/Special-Functions.html#index-commutation_005fmatrix) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/commutation_matrix.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `m` | `integer [1..8]` | Oui | Nombre de lignes. |
| `c` | `integer [1..8]` | Oui | Nombre de colonnes. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.commutation_matrix","arguments":{"m":2,"c":2}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]]}
```

## octave.duplication_matrix

**Matrice de duplication**

Transforme vech(A) en vec(A) pour une matrice symétrique d’ordre n.

GNU Octave 11.3.0 · [duplication_matrix](https://docs.octave.org/v11.3.0/Special-Functions.html#index-duplication_005fmatrix) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/duplication_matrix.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..8]` | Oui | Ordre de la matrice. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.duplication_matrix","arguments":{"n":2}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0,0],[0,1,0],[0,1,0],[0,0,1]]}
```
