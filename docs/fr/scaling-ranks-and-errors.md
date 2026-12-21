# Échelles, rangs et erreurs

[Index](README.md) · [English](../en-US/scaling-ranks-and-errors.md)

[`center`](#octavecenter) · [`zscore`](#octavezscore) · [`normalize`](#octavenormalize) · [`rescale`](#octaverescale) · [`histc`](#octavehistc) · [`ranks`](#octaveranks) · [`run_count`](#octaverun_count) · [`runlength`](#octaverunlength) · [`rmse`](#octavermse) · [`mape`](#octavemape)

## octave.center

**Centrer un échantillon**

Soustrait la moyenne arithmétique de chaque valeur.

GNU Octave 11.3.0 · [center](https://docs.octave.org/v11.3.0/Basic-Statistical-Functions.html#index-center) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/center.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.center","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":[-2,-1,0,1,2]}
```

## octave.zscore

**Centrer et réduire un échantillon**

Soustrait la moyenne puis divise par l’écart-type de l’échantillon. Une série constante donne des zéros.

GNU Octave 11.3.0 · [zscore](https://docs.octave.org/v11.3.0/Basic-Statistical-Functions.html#index-zscore) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/zscore.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.zscore","arguments":{"x":[1,2,3]}}
```

**Résultat** · `structuredContent`

```json
{"value":[-1,0,1]}
```

## octave.normalize

**Normaliser les valeurs et obtenir les facteurs**

Applique la transformation centrée réduite par défaut. Renvoie aussi le centre et le facteur d’échelle.

GNU Octave 11.3.0 · [normalize](https://docs.octave.org/v11.3.0/Basic-Statistical-Functions.html#index-normalize) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/normalize.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number [1..∞]`, `center number`, `scale number`

**Exemple** · `tools/call`

```json
{"name":"octave.normalize","arguments":{"x":[1,2,3]}}
```

**Résultat** · `structuredContent`

```json
{"value":[-1,0,1],"center":2,"scale":1}
```

## octave.rescale

**Ramener des valeurs à l’intervalle unité**

Applique une transformation affine du minimum vers 0 et du maximum vers 1. Une série constante donne des zéros.

GNU Octave 11.3.0 · [rescale](https://docs.octave.org/v11.3.0/Simple-File-I_002fO.html#index-rescale) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/rescale.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.rescale","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0,0.25,0.5,0.75,1]}
```

## octave.histc

**Compter les observations par intervalle**

Compte les valeurs par intervalle fermé à gauche et ouvert à droite. La dernière classe compte les valeurs égales à la dernière borne.

GNU Octave 11.3.0 · [histc](https://docs.octave.org/v11.3.0/Basic-Statistical-Functions.html#index-histc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/histc.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |
| `edges` | `number [2..256]` | Oui | Bornes croissantes des intervalles. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.histc","arguments":{"x":[-1,0,0.5,1,2,3],"edges":[0,1,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":[2,1,1]}
```

## octave.ranks

**Classer les observations**

Renvoie les rangs à partir de 1 dans l’ordre initial, en attribuant le rang moyen aux ex æquo.

GNU Octave 11.3.0 · [ranks](https://docs.octave.org/v11.3.0/Basic-Statistical-Functions.html#index-ranks) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/ranks.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ranks","arguments":{"x":[3,1,1,4,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":[4,1.5,1.5,5,3]}
```

## octave.run_count

**Compter les suites croissantes**

Compte les suites croissantes de longueurs 1 à n - 1. La dernière classe regroupe celles de longueur au moins n.

GNU Octave 11.3.0 · [run_count](https://docs.octave.org/v11.3.0/Basic-Statistical-Functions.html#index-run_005fcount) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/run_count.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |
| `n` | `integer [1..256]` | Oui | Nombre de classes de longueur. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.run_count","arguments":{"x":[1,2,3,2,4,0],"n":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,1,1]}
```

## octave.runlength

**Coder les répétitions consécutives**

Renvoie la longueur et la valeur de chaque groupe d’observations consécutives identiques.

GNU Octave 11.3.0 · [runlength](https://docs.octave.org/v11.3.0/Basic-Statistical-Functions.html#index-runlength) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/runlength.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `length number [1..∞]`, `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.runlength","arguments":{"x":[2,2,0,3,3,3]}}
```

**Résultat** · `structuredContent`

```json
{"length":[2,1,3],"value":[2,0,3]}
```

## octave.rmse

**Calculer la racine de l’erreur quadratique moyenne**

Compare les prévisions F aux observations A par la moyenne quadratique des écarts.

GNU Octave 11.3.0 · [rmse](https://docs.octave.org/v11.3.0/Forecasting-Metrics.html#index-rmse) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/rmse.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `F` | `number [1..1024]` | Oui | Prévisions dans l’ordre des observations. |
| `A` | `number [1..1024]` | Oui | Observations appariées aux prévisions. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.rmse","arguments":{"F":[11,18],"A":[10,20]}}
```

**Résultat** · `structuredContent`

```json
{"value":1.5811388300841895}
```

## octave.mape

**Calculer l’erreur absolue moyenne en pourcentage**

Calcule la moyenne des erreurs relatives absolues de prévision, multipliée par 100. Les observations doivent être non nulles.

GNU Octave 11.3.0 · [mape](https://docs.octave.org/v11.3.0/Forecasting-Metrics.html#index-mape) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/mape.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `F` | `number [1..1024]` | Oui | Prévisions dans l’ordre des observations. |
| `A` | `number [1..1024]` | Oui | Observations non nulles appariées aux prévisions. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.mape","arguments":{"F":[11,18],"A":[10,20]}}
```

**Résultat** · `structuredContent`

```json
{"value":10}
```
