# Statistiques descriptives

[Index](README.md) · [English](../en-US/descriptive-statistics.md)

[`mean`](#octavemean) · [`median`](#octavemedian) · [`range`](#octaverange) · [`iqr`](#octaveiqr) · [`mad`](#octavemad) · [`meansq`](#octavemeansq) · [`rms`](#octaverms) · [`std`](#octavestd) · [`var`](#octavevar) · [`skewness`](#octaveskewness) · [`kurtosis`](#octavekurtosis) · [`statistics`](#octavestatistics) · [`mode`](#octavemode) · [`bounds`](#octavebounds) · [`moment`](#octavemoment) · [`quantile`](#octavequantile) · [`prctile`](#octaveprctile)

## octave.mean

**Calculer la moyenne arithmétique**

Divise la somme des observations par leur nombre.

GNU Octave 11.3.0 · [mean](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-mean) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/mean.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.mean","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":3}
```

## octave.median

**Trouver la médiane**

Renvoie la valeur centrale après tri, ou la moyenne des deux valeurs centrales pour un effectif pair.

GNU Octave 11.3.0 · [median](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-median) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/median.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.median","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":3}
```

## octave.range

**Calculer l’étendue**

Soustrait le minimum du maximum.

GNU Octave 11.3.0 · [range](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-range) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/range.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.range","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":4}
```

## octave.iqr

**Calculer l’écart interquartile**

Soustrait le premier quartile du troisième selon la méthode de quantile par défaut d’Octave.

GNU Octave 11.3.0 · [iqr](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-iqr) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/iqr.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.iqr","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":2.5}
```

## octave.mad

**Calculer l’écart absolu moyen**

Calcule la moyenne des distances absolues à la moyenne arithmétique.

GNU Octave 11.3.0 · [mad](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-mad) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/mad.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.mad","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":1.2}
```

## octave.meansq

**Calculer la moyenne des carrés**

Renvoie la moyenne arithmétique des observations au carré.

GNU Octave 11.3.0 · [meansq](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-meansq) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/meansq.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.meansq","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":11}
```

## octave.rms

**Calculer la moyenne quadratique**

Renvoie la racine carrée de la moyenne des carrés.

GNU Octave 11.3.0 · [rms](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-rms) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/rms.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.rms","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":3.3166247903554}
```

## octave.std

**Calculer l’écart-type de l’échantillon**

Utilise la variance de l’échantillon avec le diviseur n - 1. Une seule valeur donne un écart-type nul.

GNU Octave 11.3.0 · [std](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-std) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/std.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.std","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":1.5811388300841898}
```

## octave.var

**Calculer la variance de l’échantillon**

Utilise le diviseur n - 1 à partir de deux observations. Une seule valeur donne une variance nulle.

GNU Octave 11.3.0 · [var](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-var) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/var.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.var","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":2.5}
```

## octave.skewness

**Calculer le coefficient d’asymétrie**

Renvoie le troisième moment centré réduit d’un échantillon non constant sans correction de biais.

GNU Octave 11.3.0 · [skewness](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-skewness) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/skewness.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Oui | Au moins deux observations de variance non nulle. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.skewness","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":0}
```

## octave.kurtosis

**Calculer le coefficient d’aplatissement**

Renvoie le quatrième moment centré réduit d’un échantillon non constant sans soustraire trois.

GNU Octave 11.3.0 · [kurtosis](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-kurtosis) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/kurtosis.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Oui | Au moins deux observations de variance non nulle. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.kurtosis","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":1.7}
```

## octave.statistics

**Résumer un échantillon**

Pour une série non constante, renvoie dans l’ordre le minimum, Q1, la médiane, Q3, le maximum, la moyenne, l’écart-type, l’asymétrie et l’aplatissement. Les quartiles utilisent la méthode 7.

GNU Octave 11.3.0 · [statistics](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-statistics) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/statistics.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Oui | Au moins deux observations de variance non nulle. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.statistics","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,2,3,4,5,3,1.5811388300841898,0,1.7]}
```

## octave.mode

**Trouver le mode**

Renvoie la plus petite valeur modale et son nombre d’occurrences.

GNU Octave 11.3.0 · [mode](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-mode) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/mode.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number`, `count number`

**Exemple** · `tools/call`

```json
{"name":"octave.mode","arguments":{"x":[3,1,1,4,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":1,"count":2}
```

## octave.bounds

**Trouver les deux extrêmes**

Renvoie le minimum et le maximum de l’échantillon.

GNU Octave 11.3.0 · [bounds](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-bounds) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/bounds.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `min number`, `max number`

**Exemple** · `tools/call`

```json
{"name":"octave.bounds","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"min":1,"max":5}
```

## octave.moment

**Calculer un moment centré**

Calcule la moyenne des écarts à la moyenne élevés à la puissance k.

GNU Octave 11.3.0 · [moment](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-moment) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/moment.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |
| `k` | `integer [1..64]` | Oui | Ordre du moment, entier strictement positif. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.moment","arguments":{"x":[1,2,3,4,5],"k":2}}
```

**Résultat** · `structuredContent`

```json
{"value":2}
```

## octave.quantile

**Estimer des quantiles**

Estime les quantiles aux probabilités p par la méthode 5, avec des nœuds en (k - 0,5) / n.

GNU Octave 11.3.0 · [quantile](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-quantile) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/quantile.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |
| `p` | `number [1..256]` | Oui | Probabilités de 0 à 1. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.quantile","arguments":{"x":[1,2,3,4,5],"p":[0.25,0.5,0.75]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1.75,3,4.25]}
```

## octave.prctile

**Estimer des centiles**

Évalue les centiles p par l’interpolation par défaut des quantiles d’Octave.

GNU Octave 11.3.0 · [prctile](https://docs.octave.org/v11.3.0/Descriptive-Statistics.html#index-prctile) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/prctile.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |
| `p` | `number [1..256]` | Oui | Pourcentages de 0 à 100. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.prctile","arguments":{"x":[1,2,3,4,5],"p":[25,50,75]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1.75,3,4.25]}
```
