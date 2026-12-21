# Distributions discrètes et empiriques

[Index](README.md) · [English](../en-US/discrete-and-empirical-distributions.md)

[`discrete_pdf`](#octavediscrete_pdf) · [`discrete_cdf`](#octavediscrete_cdf) · [`discrete_inv`](#octavediscrete_inv) · [`empirical_pdf`](#octaveempirical_pdf) · [`empirical_cdf`](#octaveempirical_cdf) · [`empirical_inv`](#octaveempirical_inv)

## octave.discrete_pdf

**Calculer les masses d’une loi discrète**

Renvoie P(X = x) pour chaque requête. Les poids sont normalisés par leur somme.

GNU Octave 11.3.0 · [discrete_pdf](https://docs.octave.org/v11.3.0/Distributions.html#index-discrete_005fpdf) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/discrete_pdf.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Valeurs demandées. |
| `v` | `number [1..1024]` | Oui | Valeurs du support dans le même ordre que les poids. |
| `p` | `number [1..1024]` | Oui | Un poids positif ou nul par valeur, de somme strictement positive. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.discrete_pdf","arguments":{"x":[0,1,2,3],"v":[1,2,3],"p":[2,1,1]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0,0.5,0.25,0.25]}
```

## octave.discrete_cdf

**Évaluer une fonction de répartition discrète**

Renvoie P(X <= x) pour chaque requête. Les poids sont normalisés par leur somme.

GNU Octave 11.3.0 · [discrete_cdf](https://docs.octave.org/v11.3.0/Distributions.html#index-discrete_005fcdf) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/discrete_cdf.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Valeurs demandées. |
| `v` | `number [1..1024]` | Oui | Valeurs du support dans le même ordre que les poids. |
| `p` | `number [1..1024]` | Oui | Un poids positif ou nul par valeur, de somme strictement positive. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.discrete_cdf","arguments":{"x":[0,1,2,3],"v":[1,2,3],"p":[2,1,1]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0,0.5,0.75,1]}
```

## octave.discrete_inv

**Calculer les quantiles d’une loi discrète**

Renvoie l’inverse généralisé de la fonction de répartition pour chaque probabilité. Les poids sont normalisés par leur somme.

GNU Octave 11.3.0 · [discrete_inv](https://docs.octave.org/v11.3.0/Distributions.html#index-discrete_005finv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/discrete_inv.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Probabilités de 0 à 1. |
| `v` | `number [1..1024]` | Oui | Valeurs du support dans le même ordre que les poids. |
| `p` | `number [1..1024]` | Oui | Un poids positif ou nul par valeur, de somme strictement positive. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.discrete_inv","arguments":{"x":[0,0.5,0.75,1],"v":[1,2,3],"p":[2,1,1]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,1,2,3]}
```

## octave.empirical_pdf

**Calculer les masses d’une loi empirique**

Renvoie P(X = x) pour chaque requête. Chaque observation a le même poids.

GNU Octave 11.3.0 · [empirical_pdf](https://docs.octave.org/v11.3.0/Distributions.html#index-empirical_005fpdf) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/empirical_pdf.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Valeurs demandées. |
| `data` | `number [1..1024]` | Oui | Échantillon observé, répétitions comprises. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.empirical_pdf","arguments":{"x":[0,1,2,3],"data":[1,1,2,3]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0,0.5,0.25,0.25]}
```

## octave.empirical_cdf

**Évaluer une fonction de répartition empirique**

Renvoie P(X <= x) pour chaque requête. Chaque observation a le même poids.

GNU Octave 11.3.0 · [empirical_cdf](https://docs.octave.org/v11.3.0/Distributions.html#index-empirical_005fcdf) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/empirical_cdf.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Valeurs demandées. |
| `data` | `number [1..1024]` | Oui | Échantillon observé, répétitions comprises. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.empirical_cdf","arguments":{"x":[0,1,2,3],"data":[1,1,2,3]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0,0.5,0.75,1]}
```

## octave.empirical_inv

**Calculer les quantiles d’une loi empirique**

Renvoie l’inverse généralisé de la fonction de répartition pour chaque probabilité. Chaque observation a le même poids.

GNU Octave 11.3.0 · [empirical_inv](https://docs.octave.org/v11.3.0/Distributions.html#index-empirical_005finv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/empirical_inv.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Probabilités de 0 à 1. |
| `data` | `number [1..1024]` | Oui | Échantillon observé, répétitions comprises. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.empirical_inv","arguments":{"x":[0,0.5,0.75,1],"data":[1,1,2,3]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,1,2,3]}
```
