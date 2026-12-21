# Trigonométrie en radians

[Index](README.md) · [English](../en-US/trigonometry-in-radians.md)

[`sin`](#octavesin) · [`asin`](#octaveasin) · [`cos`](#octavecos) · [`acos`](#octaveacos) · [`tan`](#octavetan) · [`atan`](#octaveatan) · [`cot`](#octavecot) · [`acot`](#octaveacot) · [`sec`](#octavesec) · [`asec`](#octaveasec) · [`csc`](#octavecsc) · [`acsc`](#octaveacsc)

## octave.sin

**Sinus (radians)**

Calculer le sinus d’un angle en radians.

GNU Octave 11.3.0 · [sin](https://docs.octave.org/v11.3.0/Trigonometry.html#index-sin) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Angle en radians. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.sin","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":0.479425538604203}
```

## octave.asin

**Arc sinus (radians)**

Renvoyer la valeur principale de l’arc sinus en radians.

GNU Octave 11.3.0 · [asin](https://docs.octave.org/v11.3.0/Trigonometry.html#index-asin) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel, [-1, 1]. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.asin","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":0.5235987755982989}
```

## octave.cos

**Cosinus (radians)**

Calculer le cosinus d’un angle en radians.

GNU Octave 11.3.0 · [cos](https://docs.octave.org/v11.3.0/Trigonometry.html#index-cos) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Angle en radians. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.cos","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":0.8775825618903728}
```

## octave.acos

**Arc cosinus (radians)**

Renvoyer la valeur principale de l’arc cosinus en radians.

GNU Octave 11.3.0 · [acos](https://docs.octave.org/v11.3.0/Trigonometry.html#index-acos) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel, [-1, 1]. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.acos","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":1.0471975511965979}
```

## octave.tan

**Tangente (radians)**

Calculer la tangente d’un angle en radians.

GNU Octave 11.3.0 · [tan](https://docs.octave.org/v11.3.0/Trigonometry.html#index-tan) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Angle en radians dont le cosinus est non nul. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.tan","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":0.5463024898437905}
```

## octave.atan

**Arc tangente (radians)**

Renvoyer la valeur principale de l’arc tangente en radians.

GNU Octave 11.3.0 · [atan](https://docs.octave.org/v11.3.0/Trigonometry.html#index-atan) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.atan","arguments":{"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.7853981633974483}
```

## octave.cot

**Cotangente (radians)**

Calculer la cotangente d’un angle en radians.

GNU Octave 11.3.0 · [cot](https://docs.octave.org/v11.3.0/Trigonometry.html#index-cot) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/cot.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Angle en radians dont le sinus est non nul. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.cot","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":1.830487721712452}
```

## octave.acot

**Arc cotangente (radians)**

Renvoyer la valeur principale de l’arc cotangente en radians.

GNU Octave 11.3.0 · [acot](https://docs.octave.org/v11.3.0/Trigonometry.html#index-acot) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/acot.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.acot","arguments":{"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.7853981633974483}
```

## octave.sec

**Sécante (radians)**

Calculer la sécante d’un angle en radians.

GNU Octave 11.3.0 · [sec](https://docs.octave.org/v11.3.0/Trigonometry.html#index-sec) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/sec.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Angle en radians dont le cosinus est non nul. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.sec","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":1.139493927324549}
```

## octave.asec

**Arc sécante (radians)**

Renvoyer la valeur principale de l’arc sécante en radians.

GNU Octave 11.3.0 · [asec](https://docs.octave.org/v11.3.0/Trigonometry.html#index-asec) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/asec.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel, abs(x) ≥ 1. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.asec","arguments":{"x":2}}
```

**Résultat** · `structuredContent`

```json
{"value":1.0471975511965979}
```

## octave.csc

**Cosécante (radians)**

Calculer la cosécante d’un angle en radians.

GNU Octave 11.3.0 · [csc](https://docs.octave.org/v11.3.0/Trigonometry.html#index-csc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/csc.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Angle en radians dont le sinus est non nul. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.csc","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":2.085829642933488}
```

## octave.acsc

**Arc cosécante (radians)**

Renvoyer la valeur principale de l’arc cosécante en radians.

GNU Octave 11.3.0 · [acsc](https://docs.octave.org/v11.3.0/Trigonometry.html#index-acsc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/acsc.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel, abs(x) ≥ 1. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.acsc","arguments":{"x":2}}
```

**Résultat** · `structuredContent`

```json
{"value":0.5235987755982989}
```
