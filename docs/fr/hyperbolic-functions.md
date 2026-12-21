# Fonctions hyperboliques

[Index](README.md) · [English](../en-US/hyperbolic-functions.md)

[`sinh`](#octavesinh) · [`asinh`](#octaveasinh) · [`cosh`](#octavecosh) · [`acosh`](#octaveacosh) · [`tanh`](#octavetanh) · [`atanh`](#octaveatanh) · [`coth`](#octavecoth) · [`acoth`](#octaveacoth) · [`sech`](#octavesech) · [`asech`](#octaveasech) · [`csch`](#octavecsch) · [`acsch`](#octaveacsch)

## octave.sinh

**Sinus hyperbolique**

Calculer le sinus hyperbolique.

GNU Octave 11.3.0 · [sinh](https://docs.octave.org/v11.3.0/Trigonometry.html#index-sinh) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.sinh","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":0.5210953054937474}
```

## octave.asinh

**Sinus hyperbolique réciproque**

Calculer la fonction réciproque de la fonction sinus hyperbolique.

GNU Octave 11.3.0 · [asinh](https://docs.octave.org/v11.3.0/Trigonometry.html#index-asinh) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.asinh","arguments":{"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.881373587019543}
```

## octave.cosh

**Cosinus hyperbolique**

Calculer le cosinus hyperbolique.

GNU Octave 11.3.0 · [cosh](https://docs.octave.org/v11.3.0/Trigonometry.html#index-cosh) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.cosh","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":1.1276259652063807}
```

## octave.acosh

**Cosinus hyperbolique réciproque**

Calculer la fonction réciproque de la fonction cosinus hyperbolique.

GNU Octave 11.3.0 · [acosh](https://docs.octave.org/v11.3.0/Trigonometry.html#index-acosh) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel, [1, +∞). |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.acosh","arguments":{"x":2}}
```

**Résultat** · `structuredContent`

```json
{"value":1.3169578969248166}
```

## octave.tanh

**Tangente hyperbolique**

Calculer la tangente hyperbolique.

GNU Octave 11.3.0 · [tanh](https://docs.octave.org/v11.3.0/Trigonometry.html#index-tanh) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.tanh","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":0.46211715726000974}
```

## octave.atanh

**Tangente hyperbolique réciproque**

Calculer la fonction réciproque de la tangente hyperbolique.

GNU Octave 11.3.0 · [atanh](https://docs.octave.org/v11.3.0/Trigonometry.html#index-atanh) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel, (-1, 1). |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.atanh","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":0.5493061443340549}
```

## octave.coth

**Cotangente hyperbolique**

Calculer la cotangente hyperbolique.

GNU Octave 11.3.0 · [coth](https://docs.octave.org/v11.3.0/Trigonometry.html#index-coth) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/coth.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Réel non nul. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.coth","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":2.163953413738653}
```

## octave.acoth

**Cotangente hyperbolique réciproque**

Calculer la fonction réciproque de la cotangente hyperbolique.

GNU Octave 11.3.0 · [acoth](https://docs.octave.org/v11.3.0/Trigonometry.html#index-acoth) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/acoth.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel, abs(x) > 1. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.acoth","arguments":{"x":2}}
```

**Résultat** · `structuredContent`

```json
{"value":0.5493061443340549}
```

## octave.sech

**Sécante hyperbolique**

Calculer la sécante hyperbolique.

GNU Octave 11.3.0 · [sech](https://docs.octave.org/v11.3.0/Trigonometry.html#index-sech) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/sech.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.sech","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":0.886818883970074}
```

## octave.asech

**Sécante hyperbolique réciproque**

Calculer la fonction réciproque de la sécante hyperbolique.

GNU Octave 11.3.0 · [asech](https://docs.octave.org/v11.3.0/Trigonometry.html#index-asech) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/asech.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel, (0, 1]. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.asech","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":1.3169578969248166}
```

## octave.csch

**Cosécante hyperbolique**

Calculer la cosécante hyperbolique.

GNU Octave 11.3.0 · [csch](https://docs.octave.org/v11.3.0/Trigonometry.html#index-csch) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/csch.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Réel non nul. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.csch","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":1.9190347513349437}
```

## octave.acsch

**Cosécante hyperbolique réciproque**

Calculer la fonction réciproque de la cosécante hyperbolique.

GNU Octave 11.3.0 · [acsch](https://docs.octave.org/v11.3.0/Trigonometry.html#index-acsch) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/acsch.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel, x ≠ 0. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.acsch","arguments":{"x":2}}
```

**Résultat** · `structuredContent`

```json
{"value":0.48121182505960347}
```
