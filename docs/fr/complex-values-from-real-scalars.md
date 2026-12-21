# Nombres complexes à partir de réels

[Index](README.md) · [English](../en-US/complex-values-from-real-scalars.md)

[`complex`](#octavecomplex) · [`real`](#octavereal) · [`imag`](#octaveimag) · [`conj`](#octaveconj) · [`cplxpair`](#octavecplxpair)

## octave.complex

**Former un nombre complexe**

Combiner les parties réelle et imaginaire et renvoyer une valeur dans chaque vecteur de composantes.

GNU Octave 11.3.0 · [complex](https://docs.octave.org/v11.3.0/Numeric-Data-Types.html#index-complex) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `real` | `number` | Oui | Partie réelle. |
| `imag` | `number` | Oui | Partie imaginaire. |

**Sortie** · `value { real number [1..∞], imag number [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.complex","arguments":{"real":3,"imag":4}}
```

**Résultat** · `structuredContent`

```json
{"value":{"real":[3],"imag":[4]}}
```

## octave.real

**Partie réelle**

Extraire la partie réelle, égale à x pour une entrée réelle.

GNU Octave 11.3.0 · [real](https://docs.octave.org/v11.3.0/Complex-Arithmetic.html#index-real) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.real","arguments":{"x":-2}}
```

**Résultat** · `structuredContent`

```json
{"value":-2}
```

## octave.imag

**Partie imaginaire**

Extraire la partie imaginaire, nulle pour une entrée réelle.

GNU Octave 11.3.0 · [imag](https://docs.octave.org/v11.3.0/Complex-Arithmetic.html#index-imag) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.imag","arguments":{"x":-2}}
```

**Résultat** · `structuredContent`

```json
{"value":0}
```

## octave.conj

**Conjugué complexe**

Calculer le conjugué, identique à x pour une entrée réelle.

GNU Octave 11.3.0 · [conj](https://docs.octave.org/v11.3.0/Complex-Arithmetic.html#index-conj) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.conj","arguments":{"x":-2}}
```

**Résultat** · `structuredContent`

```json
{"value":-2}
```

## octave.cplxpair

**Tri par cplxpair**

Appliquer cplxpair à un vecteur réel. Les éléments réels sont renvoyés dans l’ordre croissant.

GNU Octave 11.3.0 · [cplxpair](https://docs.octave.org/v11.3.0/Complex-Arithmetic.html#index-cplxpair) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/cplxpair.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..128]` | Oui | Vecteur réel de 128 éléments au maximum. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.cplxpair","arguments":{"x":[4,2,3]}}
```

**Résultat** · `structuredContent`

```json
{"value":[2,3,4]}
```
