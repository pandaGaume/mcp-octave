# Trigonométrie en degrés

[Index](README.md) · [English](../en-US/trigonometry-in-degrees.md)

[`sind`](#octavesind) · [`asind`](#octaveasind) · [`cosd`](#octavecosd) · [`acosd`](#octaveacosd) · [`tand`](#octavetand) · [`atand`](#octaveatand) · [`cotd`](#octavecotd) · [`acotd`](#octaveacotd) · [`secd`](#octavesecd) · [`asecd`](#octaveasecd) · [`cscd`](#octavecscd) · [`acscd`](#octaveacscd)

## octave.sind

**Sinus (degrés)**

Calculer le sinus d’un angle en degrés.

GNU Octave 11.3.0 · [sind](https://docs.octave.org/v11.3.0/Trigonometry.html#index-sind) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/sind.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Angle en degrés. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.sind","arguments":{"x":30}}
```

**Résultat** · `structuredContent`

```json
{"value":0.49999999999999994}
```

## octave.asind

**Arc sinus (degrés)**

Renvoyer la valeur principale de l’arc sinus en degrés.

GNU Octave 11.3.0 · [asind](https://docs.octave.org/v11.3.0/Trigonometry.html#index-asind) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/asind.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel, [-1, 1]. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.asind","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":30.000000000000004}
```

## octave.cosd

**Cosinus (degrés)**

Calculer le cosinus d’un angle en degrés.

GNU Octave 11.3.0 · [cosd](https://docs.octave.org/v11.3.0/Trigonometry.html#index-cosd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/cosd.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Angle en degrés. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.cosd","arguments":{"x":30}}
```

**Résultat** · `structuredContent`

```json
{"value":0.8660254037844387}
```

## octave.acosd

**Arc cosinus (degrés)**

Renvoyer la valeur principale de l’arc cosinus en degrés.

GNU Octave 11.3.0 · [acosd](https://docs.octave.org/v11.3.0/Trigonometry.html#index-acosd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/acosd.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel, [-1, 1]. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.acosd","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":60.00000000000001}
```

## octave.tand

**Tangente (degrés)**

Calculer la tangente d’un angle en degrés.

GNU Octave 11.3.0 · [tand](https://docs.octave.org/v11.3.0/Trigonometry.html#index-tand) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/tand.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Angle en degrés dont le cosinus est non nul. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.tand","arguments":{"x":30}}
```

**Résultat** · `structuredContent`

```json
{"value":0.5773502691896257}
```

## octave.atand

**Arc tangente (degrés)**

Renvoyer la valeur principale de l’arc tangente en degrés.

GNU Octave 11.3.0 · [atand](https://docs.octave.org/v11.3.0/Trigonometry.html#index-atand) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/atand.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.atand","arguments":{"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":45}
```

## octave.cotd

**Cotangente (degrés)**

Calculer la cotangente d’un angle en degrés.

GNU Octave 11.3.0 · [cotd](https://docs.octave.org/v11.3.0/Trigonometry.html#index-cotd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/cotd.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Angle en degrés dont le sinus est non nul. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.cotd","arguments":{"x":30}}
```

**Résultat** · `structuredContent`

```json
{"value":1.7320508075688774}
```

## octave.acotd

**Arc cotangente (degrés)**

Renvoyer la valeur principale de l’arc cotangente en degrés.

GNU Octave 11.3.0 · [acotd](https://docs.octave.org/v11.3.0/Trigonometry.html#index-acotd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/acotd.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.acotd","arguments":{"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":45}
```

## octave.secd

**Sécante (degrés)**

Calculer la sécante d’un angle en degrés.

GNU Octave 11.3.0 · [secd](https://docs.octave.org/v11.3.0/Trigonometry.html#index-secd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/secd.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Angle en degrés dont le cosinus est non nul. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.secd","arguments":{"x":30}}
```

**Résultat** · `structuredContent`

```json
{"value":1.1547005383792515}
```

## octave.asecd

**Arc sécante (degrés)**

Renvoyer la valeur principale de l’arc sécante en degrés.

GNU Octave 11.3.0 · [asecd](https://docs.octave.org/v11.3.0/Trigonometry.html#index-asecd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/asecd.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel, abs(x) ≥ 1. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.asecd","arguments":{"x":2}}
```

**Résultat** · `structuredContent`

```json
{"value":60.00000000000001}
```

## octave.cscd

**Cosécante (degrés)**

Calculer la cosécante d’un angle en degrés.

GNU Octave 11.3.0 · [cscd](https://docs.octave.org/v11.3.0/Trigonometry.html#index-cscd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/cscd.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Angle en degrés dont le sinus est non nul. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.cscd","arguments":{"x":30}}
```

**Résultat** · `structuredContent`

```json
{"value":2.0000000000000004}
```

## octave.acscd

**Arc cosécante (degrés)**

Renvoyer la valeur principale de l’arc cosécante en degrés.

GNU Octave 11.3.0 · [acscd](https://docs.octave.org/v11.3.0/Trigonometry.html#index-acscd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/acscd.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel, abs(x) ≥ 1. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.acscd","arguments":{"x":2}}
```

**Résultat** · `structuredContent`

```json
{"value":30.000000000000004}
```
