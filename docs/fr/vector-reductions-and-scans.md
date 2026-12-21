# Réductions et cumuls

[Index](README.md) · [English](../en-US/vector-reductions-and-scans.md)

[`sum`](#octavesum) · [`prod`](#octaveprod) · [`sumsq`](#octavesumsq) · [`cumsum`](#octavecumsum) · [`cumprod`](#octavecumprod) · [`diff`](#octavediff) · [`min`](#octavemin) · [`max`](#octavemax) · [`cummin`](#octavecummin) · [`cummax`](#octavecummax) · [`any`](#octaveany) · [`all`](#octaveall)

## octave.sum

**Additionner les valeurs**

Calcule la somme des éléments de x.

GNU Octave 11.3.0 · [sum](https://docs.octave.org/v11.3.0/Sums-and-Products.html#index-sum) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.sum","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":15}
```

## octave.prod

**Multiplier les valeurs**

Calcule le produit des éléments de x.

GNU Octave 11.3.0 · [prod](https://docs.octave.org/v11.3.0/Sums-and-Products.html#index-prod) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.prod","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":120}
```

## octave.sumsq

**Sommer les carrés**

Calcule la somme des carrés des éléments réels de x.

GNU Octave 11.3.0 · [sumsq](https://docs.octave.org/v11.3.0/Sums-and-Products.html#index-sumsq) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.sumsq","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":55}
```

## octave.cumsum

**Calculer les sommes cumulées**

Renvoie la somme des valeurs depuis le début de la série jusqu’à chaque observation.

GNU Octave 11.3.0 · [cumsum](https://docs.octave.org/v11.3.0/Sums-and-Products.html#index-cumsum) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.cumsum","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,3,6,10,15]}
```

## octave.cumprod

**Calculer les produits cumulés**

Renvoie le produit des valeurs depuis le début de la série jusqu’à chaque observation.

GNU Octave 11.3.0 · [cumprod](https://docs.octave.org/v11.3.0/Sums-and-Products.html#index-cumprod) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.cumprod","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,2,6,24,120]}
```

## octave.diff

**Calculer les différences successives**

Soustrait chaque élément du suivant. La sortie contient un élément de moins que l’entrée.

GNU Octave 11.3.0 · [diff](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-diff) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number[]`

**Exemple** · `tools/call`

```json
{"name":"octave.diff","arguments":{"x":[1,2,3,4,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,1,1,1]}
```

## octave.min

**Trouver le minimum**

Renvoie la valeur la plus faible et son premier indice, à partir de 1.

GNU Octave 11.3.0 · [min](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-min) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/max.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number`, `index number`

**Exemple** · `tools/call`

```json
{"name":"octave.min","arguments":{"x":[3,1,1,4,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":1,"index":2}
```

## octave.max

**Trouver le maximum**

Renvoie la valeur la plus élevée et son premier indice, à partir de 1.

GNU Octave 11.3.0 · [max](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-max) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/max.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number`, `index number`

**Exemple** · `tools/call`

```json
{"name":"octave.max","arguments":{"x":[3,1,1,4,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":4,"index":4}
```

## octave.cummin

**Calculer les minimums cumulés**

Pour chaque préfixe, renvoie le minimum et son premier indice, à partir de 1.

GNU Octave 11.3.0 · [cummin](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-cummin) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/max.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number [1..∞]`, `index number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.cummin","arguments":{"x":[3,1,1,4,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":[3,1,1,1,1],"index":[1,2,2,2,2]}
```

## octave.cummax

**Calculer les maximums cumulés**

Pour chaque préfixe, renvoie le maximum et son premier indice, à partir de 1.

GNU Octave 11.3.0 · [cummax](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-cummax) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/max.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number [1..∞]`, `index number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.cummax","arguments":{"x":[3,1,1,4,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":[3,3,3,4,4],"index":[1,1,1,4,4]}
```

## octave.any

**Chercher une valeur non nulle**

Renvoie vrai si au moins une valeur est non nulle.

GNU Octave 11.3.0 · [any](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-any) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.any","arguments":{"x":[0,1,0]}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.all

**Vérifier que toutes les valeurs sont non nulles**

Renvoie vrai uniquement si toutes les valeurs sont non nulles.

GNU Octave 11.3.0 · [all](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-all) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.all","arguments":{"x":[1,0,1]}}
```

**Résultat** · `structuredContent`

```json
{"value":false}
```
