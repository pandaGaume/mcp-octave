# Exponentielles, racines et logarithmes

[Index](README.md) · [English](../en-US/exponents-roots-and-logarithms.md)

[`exp`](#octaveexp) · [`expm1`](#octaveexpm1) · [`log`](#octavelog) · [`reallog`](#octavereallog) · [`log1p`](#octavelog1p) · [`log10`](#octavelog10) · [`log2`](#octavelog2) · [`pow2`](#octavepow2) · [`nextpow2`](#octavenextpow2) · [`realpow`](#octaverealpow) · [`sqrt`](#octavesqrt) · [`realsqrt`](#octaverealsqrt) · [`cbrt`](#octavecbrt) · [`nthroot`](#octaventhroot)

## octave.exp

**Exponentielle**

Calculer e à la puissance x.

GNU Octave 11.3.0 · [exp](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-exp) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Exposant réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.exp","arguments":{"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":2.718281828459045}
```

## octave.expm1

**Exponentielle moins un**

Calculer exp(x) moins un avec précision près de zéro.

GNU Octave 11.3.0 · [expm1](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-expm1) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Exposant réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.expm1","arguments":{"x":0.00001}}
```

**Résultat** · `structuredContent`

```json
{"value":0.000010000050000166668}
```

## octave.log

**Logarithme naturel**

Calculer le logarithme naturel d’un nombre positif.

GNU Octave 11.3.0 · [log](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-log) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Réel strictement positif. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.log","arguments":{"x":2}}
```

**Résultat** · `structuredContent`

```json
{"value":0.6931471805599453}
```

## octave.reallog

**Logarithme réel**

Calculer le logarithme naturel sur son domaine réel.

GNU Octave 11.3.0 · [reallog](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-reallog) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/reallog.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Réel strictement positif. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.reallog","arguments":{"x":10}}
```

**Résultat** · `structuredContent`

```json
{"value":2.302585092994046}
```

## octave.log1p

**Logarithme de un plus x**

Calculer log(1 + x) avec précision près de zéro.

GNU Octave 11.3.0 · [log1p](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-log1p) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Réel strictement supérieur à -1. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.log1p","arguments":{"x":0.00001}}
```

**Résultat** · `structuredContent`

```json
{"value":0.00000999995000033333}
```

## octave.log10

**Logarithme décimal**

Calculer le logarithme en base 10.

GNU Octave 11.3.0 · [log10](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-log10) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Réel strictement positif. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.log10","arguments":{"x":1000}}
```

**Résultat** · `structuredContent`

```json
{"value":3}
```

## octave.log2

**Logarithme binaire**

Calculer le logarithme en base 2.

GNU Octave 11.3.0 · [log2](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-log2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Réel strictement positif. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.log2","arguments":{"x":8}}
```

**Résultat** · `structuredContent`

```json
{"value":3}
```

## octave.pow2

**Puissance de deux**

Calculer 2 à la puissance x.

GNU Octave 11.3.0 · [pow2](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-pow2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/pow2.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Exposant réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.pow2","arguments":{"x":5}}
```

**Résultat** · `structuredContent`

```json
{"value":32}
```

## octave.nextpow2

**Exposant de la puissance de deux supérieure**

Trouver le plus petit entier n tel que 2^n soit au moins égal à abs(x). Pour zéro, renvoyer 0.

GNU Octave 11.3.0 · [nextpow2](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-nextpow2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/nextpow2.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.nextpow2","arguments":{"x":15}}
```

**Résultat** · `structuredContent`

```json
{"value":4}
```

## octave.realpow

**Puissance réelle**

Élever x à la puissance y sur le domaine réel.

GNU Octave 11.3.0 · [realpow](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-realpow) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/realpow.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Base réelle. |
| `y` | `number` | Oui | Exposant réel, entier si la base est négative. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.realpow","arguments":{"x":-2,"y":3}}
```

**Résultat** · `structuredContent`

```json
{"value":-8}
```

## octave.sqrt

**Racine carrée**

Calculer la racine carrée positive ou nulle.

GNU Octave 11.3.0 · [sqrt](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-sqrt) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre positif ou nul. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.sqrt","arguments":{"x":9}}
```

**Résultat** · `structuredContent`

```json
{"value":3}
```

## octave.realsqrt

**Racine carrée réelle**

Calculer la racine carrée sur son domaine réel.

GNU Octave 11.3.0 · [realsqrt](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-realsqrt) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/realsqrt.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre positif ou nul. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.realsqrt","arguments":{"x":25}}
```

**Résultat** · `structuredContent`

```json
{"value":5}
```

## octave.cbrt

**Racine cubique**

Calculer la racine cubique réelle, même pour les nombres négatifs.

GNU Octave 11.3.0 · [cbrt](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-cbrt) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Radicande réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.cbrt","arguments":{"x":-27}}
```

**Résultat** · `structuredContent`

```json
{"value":-3}
```

## octave.nthroot

**Racine nième réelle**

Calculer la racine nième réelle de x.

GNU Octave 11.3.0 · [nthroot](https://docs.octave.org/v11.3.0/Exponents-and-Logarithms.html#index-nthroot) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/nthroot.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Radicande réel. |
| `n` | `number` | Oui | Ordre non nul, entier impair si x est négatif. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.nthroot","arguments":{"x":-32,"n":5}}
```

**Résultat** · `structuredContent`

```json
{"value":-2}
```
