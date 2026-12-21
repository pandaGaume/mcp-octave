# Conversions numériques

[Index](README.md) · [English](../en-US/numeric-type-conversion.md)

[`double`](#octavedouble) · [`single`](#octavesingle) · [`logical`](#octavelogical) · [`int8`](#octaveint8) · [`uint8`](#octaveuint8) · [`int16`](#octaveint16) · [`uint16`](#octaveuint16) · [`int32`](#octaveint32) · [`uint32`](#octaveuint32) · [`int64`](#octaveint64) · [`uint64`](#octaveuint64)

## octave.double

**Double précision**

Renvoyer la valeur convertie en double précision.

GNU Octave 11.3.0 · [double](https://docs.octave.org/v11.3.0/Numeric-Data-Types.html#index-double) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Entrée réelle. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.double","arguments":{"x":1.75}}
```

**Résultat** · `structuredContent`

```json
{"value":1.75}
```

## octave.single

**Simple précision**

Arrondir à la simple précision et renvoyer le nombre obtenu.

GNU Octave 11.3.0 · [single](https://docs.octave.org/v11.3.0/Single-Precision-Data-Types.html#index-single) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Entrée réelle. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.single","arguments":{"x":1.25}}
```

**Résultat** · `structuredContent`

```json
{"value":1.25}
```

## octave.logical

**Conversion logique**

Convertir zéro en faux et toute valeur non nulle en vrai.

GNU Octave 11.3.0 · [logical](https://docs.octave.org/v11.3.0/Logical-Values.html#index-logical) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov-bool-mat.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Entrée réelle. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.logical","arguments":{"x":-2}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.int8

**Entier signé sur 8 bits**

Arrondir x puis saturer aux bornes de int8.

GNU Octave 11.3.0 · [int8](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-int8) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Entrée réelle. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.int8","arguments":{"x":-3.6}}
```

**Résultat** · `structuredContent`

```json
{"value":-4}
```

## octave.uint8

**Entier non signé sur 8 bits**

Arrondir x puis saturer aux bornes de uint8.

GNU Octave 11.3.0 · [uint8](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-uint8) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Entrée réelle. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.uint8","arguments":{"x":3.6}}
```

**Résultat** · `structuredContent`

```json
{"value":4}
```

## octave.int16

**Entier signé sur 16 bits**

Arrondir x puis saturer aux bornes de int16.

GNU Octave 11.3.0 · [int16](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-int16) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Entrée réelle. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.int16","arguments":{"x":-3.6}}
```

**Résultat** · `structuredContent`

```json
{"value":-4}
```

## octave.uint16

**Entier non signé sur 16 bits**

Arrondir x puis saturer aux bornes de uint16.

GNU Octave 11.3.0 · [uint16](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-uint16) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Entrée réelle. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.uint16","arguments":{"x":3.6}}
```

**Résultat** · `structuredContent`

```json
{"value":4}
```

## octave.int32

**Entier signé sur 32 bits**

Arrondir x puis saturer aux bornes de int32.

GNU Octave 11.3.0 · [int32](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-int32) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Entrée réelle. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.int32","arguments":{"x":-3.6}}
```

**Résultat** · `structuredContent`

```json
{"value":-4}
```

## octave.uint32

**Entier non signé sur 32 bits**

Arrondir x puis saturer aux bornes de uint32.

GNU Octave 11.3.0 · [uint32](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-uint32) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Entrée réelle. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.uint32","arguments":{"x":3.6}}
```

**Résultat** · `structuredContent`

```json
{"value":4}
```

## octave.int64

**Entier signé sur 64 bits**

Arrondir x puis saturer aux bornes de int64. JSON peut arrondir les grands entiers.

GNU Octave 11.3.0 · [int64](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-int64) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Entrée réelle. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.int64","arguments":{"x":-3.6}}
```

**Résultat** · `structuredContent`

```json
{"value":-4}
```

## octave.uint64

**Entier non signé sur 64 bits**

Arrondir x puis saturer aux bornes de uint64. JSON peut arrondir les grands entiers.

GNU Octave 11.3.0 · [uint64](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-uint64) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Entrée réelle. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.uint64","arguments":{"x":3.6}}
```

**Résultat** · `structuredContent`

```json
{"value":4}
```
