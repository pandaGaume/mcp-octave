# Réorganisation de matrices

[Index](README.md) · [English](../en-US/rearranging-matrices.md)

[`fliplr`](#octavefliplr) · [`flipud`](#octaveflipud) · [`flip`](#octaveflip) · [`rot90`](#octaverot90) · [`rotdim`](#octaverotdim) · [`cat`](#octavecat) · [`horzcat`](#octavehorzcat) · [`vertcat`](#octavevertcat) · [`permute`](#octavepermute) · [`ipermute`](#octaveipermute) · [`reshape`](#octavereshape) · [`resize`](#octaveresize) · [`circshift`](#octavecircshift) · [`shiftdim`](#octaveshiftdim) · [`tril`](#octavetril) · [`triu`](#octavetriu) · [`vec`](#octavevec) · [`vech`](#octavevech) · [`prepad`](#octaveprepad) · [`postpad`](#octavepostpad) · [`diag`](#octavediag) · [`blkdiag`](#octaveblkdiag) · [`find`](#octavefind)

## octave.fliplr

**Inverser les colonnes**

Inverse l’ordre des colonnes et conserve celui des lignes.

GNU Octave 11.3.0 · [fliplr](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-fliplr) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/fliplr.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.fliplr","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[3,2,1],[6,5,4]]}
```

## octave.flipud

**Inverser les lignes**

Inverse l’ordre des lignes et conserve celui des colonnes.

GNU Octave 11.3.0 · [flipud](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-flipud) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/flipud.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.flipud","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[4,5,6],[1,2,3]]}
```

## octave.flip

**Inverser selon un axe**

Inverse les entrées le long de la dimension 1 ou 2.

GNU Octave 11.3.0 · [flip](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-flip) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/flip.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `dim` | `integer [1..2]` | Oui | Dimension 1 pour les colonnes ou 2 pour les lignes. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.flip","arguments":{"A":[[1,2,3],[4,5,6]],"dim":1}}
```

**Résultat** · `structuredContent`

```json
{"value":[[4,5,6],[1,2,3]]}
```

## octave.rot90

**Rotation par quarts de tour**

Applique k quarts de tour dans le sens trigonométrique. Un k négatif inverse le sens.

GNU Octave 11.3.0 · [rot90](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-rot90) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/rot90.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `k` | `integer [-256..256]` | Oui | Décalage entier. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.rot90","arguments":{"A":[[1,2,3],[4,5,6]],"k":1}}
```

**Résultat** · `structuredContent`

```json
{"value":[[3,6],[2,5],[1,4]]}
```

## octave.rotdim

**Rotation du plan matriciel**

Tourne le tableau bidimensionnel de k quarts de tour dans le sens trigonométrique.

GNU Octave 11.3.0 · [rotdim](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-rotdim) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/rotdim.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `k` | `integer [-256..256]` | Oui | Décalage entier. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.rotdim","arguments":{"A":[[1,2,3],[4,5,6]],"k":-1}}
```

**Résultat** · `structuredContent`

```json
{"value":[[4,1],[5,2],[6,3]]}
```

## octave.cat

**Concaténer selon un axe**

Empile les matrices pour la dimension 1 ou les juxtapose pour la dimension 2. Les autres dimensions doivent coïncider.

GNU Octave 11.3.0 · [cat](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-cat) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `dim` | `integer [1..2]` | Oui | Dimension 1 pour les colonnes ou 2 pour les lignes. |
| `A` | `number [1..32] [1..32]` | Oui | Matrice réelle d’entrée. |
| `B` | `number [1..32] [1..32]` | Oui | Deuxième matrice réelle. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.cat","arguments":{"dim":1,"A":[[2,1],[1,2]],"B":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[2,1],[1,2],[1,2],[3,4]]}
```

## octave.horzcat

**Concaténation horizontale**

Place B à droite de A. Les deux matrices doivent avoir le même nombre de lignes.

GNU Octave 11.3.0 · [horzcat](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-horzcat) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Oui | Matrice réelle d’entrée. |
| `B` | `number [1..32] [1..32]` | Oui | Deuxième matrice réelle. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.horzcat","arguments":{"A":[[2,1],[1,2]],"B":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[2,1,1,2],[1,2,3,4]]}
```

## octave.vertcat

**Concaténation verticale**

Place B sous A. Les deux matrices doivent avoir le même nombre de colonnes.

GNU Octave 11.3.0 · [vertcat](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-vertcat) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Oui | Matrice réelle d’entrée. |
| `B` | `number [1..32] [1..32]` | Oui | Deuxième matrice réelle. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.vertcat","arguments":{"A":[[2,1],[1,2]],"B":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[2,1],[1,2],[1,2],[3,4]]}
```

## octave.permute

**Permuter les dimensions**

Conserve la matrice pour [1,2] ou échange les lignes et les colonnes pour [2,1].

GNU Octave 11.3.0 · [permute](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-permute) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `axes` | `number [2..2]` | Oui | Permutation des axes 1 et 2. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.permute","arguments":{"A":[[1,2,3],[4,5,6]],"axes":[2,1]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,4],[2,5],[3,6]]}
```

## octave.ipermute

**Annuler une permutation d’axes**

Conserve la matrice pour [1,2] ou échange les lignes et les colonnes pour [2,1].

GNU Octave 11.3.0 · [ipermute](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-ipermute) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `axes` | `number [2..2]` | Oui | Permutation des axes 1 et 2. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ipermute","arguments":{"A":[[1,2,3],[4,5,6]],"axes":[2,1]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,4],[2,5],[3,6]]}
```

## octave.reshape

**Remodeler par colonnes**

Conserve l’ordre de lecture par colonnes. La nouvelle forme doit conserver le nombre d’éléments.

GNU Octave 11.3.0 · [reshape](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-reshape) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `r` | `integer [1..64]` | Oui | Nombre de lignes. |
| `c` | `integer [1..64]` | Oui | Nombre de colonnes. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.reshape","arguments":{"A":[[1,2,3],[4,5,6]],"r":3,"c":2}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,5],[4,3],[2,6]]}
```

## octave.resize

**Redimensionner une matrice**

Conserve la zone commune en haut à gauche, retire les entrées en excès et complète par des zéros.

GNU Octave 11.3.0 · [resize](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-resize) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `r` | `integer [1..64]` | Oui | Nombre de lignes. |
| `c` | `integer [1..64]` | Oui | Nombre de colonnes. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.resize","arguments":{"A":[[2,1],[1,2]],"r":2,"c":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[[2,1,0],[1,2,0]]}
```

## octave.circshift

**Décalage circulaire**

Décale les entrées de k positions selon la dimension choisie avec rebouclage.

GNU Octave 11.3.0 · [circshift](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-circshift) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/circshift.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `k` | `integer [-256..256]` | Oui | Décalage entier. |
| `dim` | `integer [1..2]` | Oui | Dimension 1 pour les colonnes ou 2 pour les lignes. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.circshift","arguments":{"A":[[1,2,3],[4,5,6]],"k":1,"dim":1}}
```

**Résultat** · `structuredContent`

```json
{"value":[[4,5,6],[1,2,3]]}
```

## octave.shiftdim

**Décaler les dimensions**

Décale les dimensions de zéro ou d’une position vers la gauche en conservant une matrice.

GNU Octave 11.3.0 · [shiftdim](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-shiftdim) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/shiftdim.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `k` | `integer [0..1]` | Oui | Décalage entier. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.shiftdim","arguments":{"A":[[1,2,3],[4,5,6]],"k":1}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,4],[2,5],[3,6]]}
```

## octave.tril

**Triangle inférieur**

Conserve la diagonale principale et les entrées situées en dessous. Annule les autres.

GNU Octave 11.3.0 · [tril](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-tril) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/tril.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.tril","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0,0],[4,5,0]]}
```

## octave.triu

**Triangle supérieur**

Conserve la diagonale principale et les entrées situées au-dessus. Annule les autres.

GNU Octave 11.3.0 · [triu](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-triu) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/tril.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.triu","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,2,3],[0,5,6]]}
```

## octave.vec

**Empiler les colonnes**

Déroule A en vecteur en parcourant les colonnes successives.

GNU Octave 11.3.0 · [vec](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-vec) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.vec","arguments":{"A":[[1,2,3],[4,5,6]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,4,2,5,3,6]}
```

## octave.vech

**Vectoriser le triangle inférieur**

Empile par colonnes le triangle inférieur d’une matrice carrée, diagonale comprise.

GNU Octave 11.3.0 · [vech](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-vech) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/vech.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.vech","arguments":{"A":[[1,2,3],[4,5,6],[7,8,9]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,4,7,5,8,9]}
```

## octave.prepad

**Ajuster à gauche**

Complète par des zéros ou tronque à gauche pour obtenir la longueur demandée.

GNU Octave 11.3.0 · [prepad](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-prepad) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/prepad.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Oui | Vecteur d’entrée. |
| `t` | `integer [1..256]` | Oui | Nombre de points souhaité. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.prepad","arguments":{"x":[1,2,3],"t":5}}
```

**Résultat** · `structuredContent`

```json
{"value":[0,0,1,2,3]}
```

## octave.postpad

**Ajuster à droite**

Complète par des zéros ou tronque à droite pour obtenir la longueur demandée.

GNU Octave 11.3.0 · [postpad](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-postpad) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/postpad.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Oui | Vecteur d’entrée. |
| `t` | `integer [1..256]` | Oui | Nombre de points souhaité. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.postpad","arguments":{"x":[1,2,3],"t":5}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,2,3,0,0]}
```

## octave.diag

**Construire ou extraire une diagonale**

Crée une matrice diagonale à partir d’un vecteur ligne ou colonne. Sinon renvoie la diagonale principale sous forme de matrice colonne.

GNU Octave 11.3.0 · [diag](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-diag) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.diag","arguments":{"A":[[2,3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[2,0,0],[0,3,0],[0,0,4]]}
```

## octave.blkdiag

**Matrice diagonale par blocs**

Place A et B sur la diagonale par blocs et complète par des zéros.

GNU Octave 11.3.0 · [blkdiag](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-blkdiag) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/blkdiag.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Oui | Matrice réelle d’entrée. |
| `B` | `number [1..32] [1..32]` | Oui | Deuxième matrice réelle. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.blkdiag","arguments":{"A":[[2,1],[1,2]],"B":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[2,1,0,0],[1,2,0,0],[0,0,1,2],[0,0,3,4]]}
```

## octave.find

**Indices des entrées non nulles**

Renvoie les indices linéaires à partir de 1 en parcourant les colonnes. Une matrice nulle donne un vecteur vide.

GNU Octave 11.3.0 · [find](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-find) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/find.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number[]`

**Exemple** · `tools/call`

```json
{"name":"octave.find","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,4]}
```
