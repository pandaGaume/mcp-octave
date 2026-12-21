# Fenêtres glissantes

[Index](README.md) · [English](../en-US/sliding-windows.md)

[`movmean`](#octavemovmean) · [`movmedian`](#octavemovmedian) · [`movmad`](#octavemovmad) · [`movmin`](#octavemovmin) · [`movmax`](#octavemovmax) · [`movprod`](#octavemovprod) · [`movsum`](#octavemovsum) · [`movstd`](#octavemovstd) · [`movvar`](#octavemovvar) · [`movslice`](#octavemovslice)

## octave.movmean

**Calculer la moyenne mobile**

Calcule la moyenne mobile sur des fenêtres de largeur wlen, réduites aux extrémités. Une largeur paire inclut une observation de plus vers le passé.

GNU Octave 11.3.0 · [movmean](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movmean) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/movmean.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Oui | Série dans l’ordre des observations. |
| `wlen` | `integer [2..128]` | Oui | Largeur de fenêtre, au plus égale au nombre d’observations. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.movmean","arguments":{"x":[1,2,3,4,5],"wlen":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[1.5,2,3,4,4.5]}
```

## octave.movmedian

**Calculer la médiane mobile**

Calcule la médiane mobile sur des fenêtres de largeur wlen, réduites aux extrémités. Une largeur paire inclut une observation de plus vers le passé.

GNU Octave 11.3.0 · [movmedian](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movmedian) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/movmedian.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Oui | Série dans l’ordre des observations. |
| `wlen` | `integer [2..128]` | Oui | Largeur de fenêtre, au plus égale au nombre d’observations. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.movmedian","arguments":{"x":[1,2,3,4,5],"wlen":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[1.5,2,3,4,4.5]}
```

## octave.movmad

**Calculer la médiane mobile des écarts absolus à la médiane**

Calcule la médiane mobile des écarts absolus à la médiane sur des fenêtres de largeur wlen, réduites aux extrémités. Une largeur paire inclut une observation de plus vers le passé.

GNU Octave 11.3.0 · [movmad](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movmad) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/movmad.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Oui | Série dans l’ordre des observations. |
| `wlen` | `integer [2..128]` | Oui | Largeur de fenêtre, au plus égale au nombre d’observations. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.movmad","arguments":{"x":[1,2,3,4,5],"wlen":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.5,1,1,1,0.5]}
```

## octave.movmin

**Calculer le minimum mobile**

Calcule le minimum mobile sur des fenêtres de largeur wlen, réduites aux extrémités. Une largeur paire inclut une observation de plus vers le passé.

GNU Octave 11.3.0 · [movmin](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movmin) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/movmin.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Oui | Série dans l’ordre des observations. |
| `wlen` | `integer [2..128]` | Oui | Largeur de fenêtre, au plus égale au nombre d’observations. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.movmin","arguments":{"x":[1,2,3,4,5],"wlen":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,1,2,3,4]}
```

## octave.movmax

**Calculer le maximum mobile**

Calcule le maximum mobile sur des fenêtres de largeur wlen, réduites aux extrémités. Une largeur paire inclut une observation de plus vers le passé.

GNU Octave 11.3.0 · [movmax](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movmax) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/movmax.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Oui | Série dans l’ordre des observations. |
| `wlen` | `integer [2..128]` | Oui | Largeur de fenêtre, au plus égale au nombre d’observations. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.movmax","arguments":{"x":[1,2,3,4,5],"wlen":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[2,3,4,5,5]}
```

## octave.movprod

**Calculer le produit mobile**

Calcule le produit mobile sur des fenêtres de largeur wlen, réduites aux extrémités. Une largeur paire inclut une observation de plus vers le passé.

GNU Octave 11.3.0 · [movprod](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movprod) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/movprod.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Oui | Série dans l’ordre des observations. |
| `wlen` | `integer [2..128]` | Oui | Largeur de fenêtre, au plus égale au nombre d’observations. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.movprod","arguments":{"x":[1,2,3,4,5],"wlen":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[2,6,24,60,20]}
```

## octave.movsum

**Calculer la somme mobile**

Calcule la somme mobile sur des fenêtres de largeur wlen, réduites aux extrémités. Une largeur paire inclut une observation de plus vers le passé.

GNU Octave 11.3.0 · [movsum](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movsum) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/movsum.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Oui | Série dans l’ordre des observations. |
| `wlen` | `integer [2..128]` | Oui | Largeur de fenêtre, au plus égale au nombre d’observations. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.movsum","arguments":{"x":[1,2,3,4,5],"wlen":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[3,6,9,12,9]}
```

## octave.movstd

**Calculer l’écart-type mobile de l’échantillon**

Calcule l’écart-type mobile de l’échantillon sur des fenêtres de largeur wlen, réduites aux extrémités. Une largeur paire inclut une observation de plus vers le passé.

GNU Octave 11.3.0 · [movstd](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movstd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/movstd.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Oui | Série dans l’ordre des observations. |
| `wlen` | `integer [2..128]` | Oui | Largeur de fenêtre, au plus égale au nombre d’observations. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.movstd","arguments":{"x":[1,2,3,4,5],"wlen":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.7071067811865476,1,1,1,0.7071067811865476]}
```

## octave.movvar

**Calculer la variance mobile de l’échantillon**

Calcule la variance mobile de l’échantillon sur des fenêtres de largeur wlen, réduites aux extrémités. Une largeur paire inclut une observation de plus vers le passé.

GNU Octave 11.3.0 · [movvar](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movvar) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/movvar.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [2..1024]` | Oui | Série dans l’ordre des observations. |
| `wlen` | `integer [2..128]` | Oui | Largeur de fenêtre, au plus égale au nombre d’observations. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.movvar","arguments":{"x":[1,2,3,4,5],"wlen":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.5,1,1,1,0.5]}
```

## octave.movslice

**Indexer les fenêtres mobiles complètes**

Renvoie une colonne d’indices à partir de 1 par fenêtre complète de largeur wlen sur n observations.

GNU Octave 11.3.0 · [movslice](https://docs.octave.org/v11.3.0/Statistics-on-Sliding-Windows-of-Data.html#index-movslice) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/movslice.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [2..64]` | Oui | Nombre d’observations. |
| `wlen` | `integer [2..64]` | Oui | Largeur de fenêtre, au plus égale à n. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.movslice","arguments":{"n":5,"wlen":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,2,3],[2,3,4],[3,4,5]]}
```
