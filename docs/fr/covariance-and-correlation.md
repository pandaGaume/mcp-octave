# Covariance et corrélation

[Index](README.md) · [English](../en-US/covariance-and-correlation.md)

[`cov`](#octavecov) · [`corr`](#octavecorr) · [`corrcoef`](#octavecorrcoef) · [`corrcov`](#octavecorrcov) · [`spearman`](#octavespearman) · [`kendall`](#octavekendall)

## octave.cov

**Calculer la matrice de covariance empirique**

Estime la covariance de chaque paire de colonnes avec le diviseur n - 1. Fournir au moins deux observations.

GNU Octave 11.3.0 · [cov](https://docs.octave.org/v11.3.0/Correlation-and-Regression-Analysis.html#index-cov) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/cov.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Une observation par ligne, une variable par colonne. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.cov","arguments":{"A":[[1,1],[2,3],[3,2]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0.5],[0.5,1]]}
```

## octave.corr

**Calculer la corrélation linéaire**

Renvoie la matrice des corrélations de Pearson entre les colonnes non constantes de A. Fournir au moins deux observations.

GNU Octave 11.3.0 · [corr](https://docs.octave.org/v11.3.0/Correlation-and-Regression-Analysis.html#index-corr) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/corr.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Une observation par ligne, une variable par colonne. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.corr","arguments":{"A":[[1,1],[2,3],[3,2]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0.5],[0.5,1]]}
```

## octave.corrcoef

**Calculer les coefficients de corrélation de Pearson**

Renvoie la matrice des corrélations de Pearson entre les colonnes non constantes de A. Fournir au moins deux observations.

GNU Octave 11.3.0 · [corrcoef](https://docs.octave.org/v11.3.0/Correlation-and-Regression-Analysis.html#index-corrcoef) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/corrcoef.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Une observation par ligne, une variable par colonne. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.corrcoef","arguments":{"A":[[1,1],[2,3],[3,2]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0.5],[0.5,1]]}
```

## octave.corrcov

**Convertir une covariance en corrélation**

Convertit une matrice de covariance symétrique à diagonale strictement positive en matrice de corrélation linéaire.

GNU Octave 11.3.0 · [corrcov](https://docs.octave.org/v11.3.0/Correlation-and-Regression-Analysis.html#index-corrcov) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/corrcov.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `C` | `number [1..64] [1..64]` | Oui | Matrice de covariance symétrique positive. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.corrcov","arguments":{"C":[[4,3],[3,9]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0.5],[0.5,1]]}
```

## octave.spearman

**Calculer le rho de Spearman**

Mesure la corrélation linéaire des rangs de deux séries appariées non constantes.

GNU Octave 11.3.0 · [spearman](https://docs.octave.org/v11.3.0/Correlation-and-Regression-Analysis.html#index-spearman) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/spearman.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Oui | Première série. |
| `y` | `number [2..1024]` | Oui | Deuxième série, de même longueur. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.spearman","arguments":{"x":[1,2,3],"y":[1,3,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":0.5}
```

## octave.kendall

**Calculer le tau de Kendall**

Mesure l’association des rangs en comparant l’ordre des paires dans deux séries non constantes.

GNU Octave 11.3.0 · [kendall](https://docs.octave.org/v11.3.0/Correlation-and-Regression-Analysis.html#index-kendall) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/kendall.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [2..256]` | Oui | Première série. |
| `y` | `number [2..256]` | Oui | Deuxième série, de même longueur. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.kendall","arguments":{"x":[1,2,3],"y":[1,3,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":0.33333333333333337}
```
