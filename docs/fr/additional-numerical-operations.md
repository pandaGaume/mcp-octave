# Autres opérations numériques

[Index](README.md) · [English](../en-US/additional-numerical-operations.md)

[`list_primes`](#octavelist_primes) · [`rats`](#octaverats) · [`polyout`](#octavepolyout) · [`dither`](#octavedither)

## octave.list_primes

**Renvoyer les n premiers nombres premiers**

GNU Octave 11.3.0 · [list_primes](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-list_005fprimes) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/miscellaneous/list_primes.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..1024]` | Oui | Nombre de nombres premiers. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.list_primes","arguments":{"n":6}}
```

**Résultat** · `structuredContent`

```json
{"value":[2,3,5,7,11,13]}
```

## octave.rats

**Afficher une approximation rationnelle d’un scalaire**

GNU Octave 11.3.0 · [rats](https://docs.octave.org/v11.3.0/Rational-Approximations.html#index-rats) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/pr-output.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Scalaire réel. |

**Sortie** · `value string`

**Exemple** · `tools/call`

```json
{"name":"octave.rats","arguments":{"x":1.5}}
```

**Résultat** · `structuredContent`

```json
{"value":"          3/2"}
```

## octave.polyout

**Afficher un polynôme dans la variable s**

GNU Octave 11.3.0 · [polyout](https://docs.octave.org/v11.3.0/Miscellaneous-Functions.html#index-polyout) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/polyout.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `p` | `number [1..256]` | Oui | Coefficients par puissances décroissantes. |

**Sortie** · `value string`

**Exemple** · `tools/call`

```json
{"name":"octave.polyout","arguments":{"p":[1,-3,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":"1*s^2 - 3*s^1 + 2"}
```

## octave.dither

**Convertir des niveaux de gris en image binaire par tramage**

GNU Octave 11.3.0 · [dither](https://docs.octave.org/v11.3.0/Representing-Images.html#index-dither) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/dither.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Oui | Niveaux de gris entre 0 et 1. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.dither","arguments":{"A":[[0,1],[1,0]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,1],[1,0]]}
```
