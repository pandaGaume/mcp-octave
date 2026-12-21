# Calcul vectoriel discret

[Index](README.md) · [English](../en-US/discrete-vector-calculus.md)

[`gradient`](#octavegradient) · [`divergence`](#octavedivergence) · [`curl`](#octavecurl) · [`del2`](#octavedel2)

## octave.gradient

**Gradient numérique**

Estime les dérivées selon les colonnes (dx) et les lignes (dy) à pas unitaire.

GNU Octave 11.3.0 · [gradient](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-gradient) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/gradient.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [2..48] [2..48]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `dx number [1..∞] [1..∞]`, `dy number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.gradient","arguments":{"A":[[1,2,3],[4,5,6],[7,8,9]]}}
```

**Résultat** · `structuredContent`

```json
{"dx":[[1,1,1],[1,1,1],[1,1,1]],"dy":[[3,3,3],[3,3,3],[3,3,3]]}
```

## octave.divergence

**Divergence plane**

Calcule dF/dx + dG/dy sur une grille à pas unitaire.

GNU Octave 11.3.0 · [divergence](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-divergence) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/divergence.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `F` | `number [2..48] [2..48]` | Oui | Composante horizontale sur une grille régulière. |
| `G` | `number [2..48] [2..48]` | Oui | Composante verticale sur la même grille. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.divergence","arguments":{"F":[[1,2,3],[2,3,4],[3,4,5]],"G":[[1,1,1],[3,3,3],[5,5,5]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[3,3,3],[3,3,3],[3,3,3]]}
```

## octave.curl

**Rotationnel plan**

Renvoie dG/dx moins dF/dy et sa moitié comme vitesse angulaire sur une grille à pas unitaire.

GNU Octave 11.3.0 · [curl](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-curl) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/curl.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `F` | `number [2..48] [2..48]` | Oui | Composante horizontale sur une grille régulière. |
| `G` | `number [2..48] [2..48]` | Oui | Composante verticale sur la même grille. |

**Sortie** · `cz number [1..∞] [1..∞]`, `rotation number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.curl","arguments":{"F":[[1,2,3],[2,3,4],[3,4,5]],"G":[[1,1,1],[3,3,3],[5,5,5]]}}
```

**Résultat** · `structuredContent`

```json
{"cz":[[-1,-1,-1],[-1,-1,-1],[-1,-1,-1]],"rotation":[[-0.5,-0.5,-0.5],[-0.5,-0.5,-0.5],[-0.5,-0.5,-0.5]]}
```

## octave.del2

**Laplacien discret**

Calcule le quart du laplacien discret bidimensionnel à pas unitaire.

GNU Octave 11.3.0 · [del2](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-del2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/del2.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [3..64] [3..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.del2","arguments":{"A":[[1,4,9],[1,4,9],[1,4,9]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0.5,0.5,0.5],[0.5,0.5,0.5],[0.5,0.5,0.5]]}
```
