# Fonctions d’Airy et de Bessel

[Index](README.md) · [English](../en-US/airy-and-bessel-functions.md)

[`airy`](#octaveairy) · [`besselj`](#octavebesselj) · [`bessely`](#octavebessely) · [`besseli`](#octavebesseli) · [`besselk`](#octavebesselk) · [`besselh`](#octavebesselh)

## octave.airy

**Fonction d’Airy ou dérivée**

Calculer la fonction d’Airy ou sa dérivée première en x sans mise à l’échelle.

GNU Octave 11.3.0 · [airy](https://docs.octave.org/v11.3.0/Special-Functions.html#index-airy) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/besselj.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `k` | `integer [0..3]` | Oui | 0 pour Ai, 1 pour Ai′, 2 pour Bi, 3 pour Bi′. |
| `x` | `number` | Oui | Argument réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.airy","arguments":{"k":0,"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.13529241631288147}
```

## octave.besselj

**Bessel J**

Calculer la fonction de Bessel de première espèce.

GNU Octave 11.3.0 · [besselj](https://docs.octave.org/v11.3.0/Special-Functions.html#index-besselj) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/besselj.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `alpha` | `number` | Oui | Ordre réel. |
| `x` | `number` | Oui | Argument réel donnant une valeur réelle finie. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.besselj","arguments":{"alpha":0,"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.7651976865579666}
```

## octave.bessely

**Bessel Y**

Calculer la fonction de Bessel de deuxième espèce.

GNU Octave 11.3.0 · [bessely](https://docs.octave.org/v11.3.0/Special-Functions.html#index-bessely) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/besselj.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `alpha` | `number` | Oui | Ordre réel. |
| `x` | `number` | Oui | Argument strictement positif. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.bessely","arguments":{"alpha":0,"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.088256964215677}
```

## octave.besseli

**Bessel modifiée I**

Calculer la fonction de Bessel modifiée de première espèce.

GNU Octave 11.3.0 · [besseli](https://docs.octave.org/v11.3.0/Special-Functions.html#index-besseli) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/besselj.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `alpha` | `number` | Oui | Ordre réel. |
| `x` | `number` | Oui | Argument réel donnant une valeur réelle finie. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.besseli","arguments":{"alpha":0,"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":1.2660658777520082}
```

## octave.besselk

**Bessel modifiée K**

Calculer la fonction de Bessel modifiée de deuxième espèce.

GNU Octave 11.3.0 · [besselk](https://docs.octave.org/v11.3.0/Special-Functions.html#index-besselk) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/besselj.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `alpha` | `number` | Oui | Ordre réel. |
| `x` | `number` | Oui | Argument strictement positif. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.besselk","arguments":{"alpha":0,"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.42102443824070834}
```

## octave.besselh

**Fonction de Hankel**

Calculer une fonction de Hankel et renvoyer ses parties réelle et imaginaire dans deux vecteurs à un élément.

GNU Octave 11.3.0 · [besselh](https://docs.octave.org/v11.3.0/Special-Functions.html#index-besselh) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/besselj.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `alpha` | `number` | Oui | Ordre réel. |
| `k` | `integer [1..2]` | Oui | Espèce 1 ou 2. |
| `x` | `number` | Oui | Argument strictement positif. |

**Sortie** · `value { real number [1..∞], imag number [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.besselh","arguments":{"alpha":0,"k":1,"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":{"real":[0.7651976865579664],"imag":[0.088256964215677]}}
```
