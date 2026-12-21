# Prédicats sur les réels finis

[Index](README.md) · [English](../en-US/predicates-on-finite-real-doubles.md)

[`isfinite`](#octaveisfinite) · [`isinf`](#octaveisinf) · [`isnan`](#octaveisnan) · [`isna`](#octaveisna) · [`isreal`](#octaveisreal) · [`iscomplex`](#octaveiscomplex) · [`isinteger`](#octaveisinteger) · [`isnumeric`](#octaveisnumeric) · [`isfloat`](#octaveisfloat) · [`islogical`](#octaveislogical) · [`isbool`](#octaveisbool)

## octave.isfinite

**Valeur finie**

Tester si la valeur finie en double précision est finie.

GNU Octave 11.3.0 · [isfinite](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-isfinite) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre fini décodé en double précision. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isfinite","arguments":{"x":2}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.isinf

**Valeur infinie**

Tester si la valeur finie en double précision est infinie.

GNU Octave 11.3.0 · [isinf](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-isinf) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre fini décodé en double précision. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isinf","arguments":{"x":2}}
```

**Résultat** · `structuredContent`

```json
{"value":false}
```

## octave.isnan

**Test de NaN**

Tester si la valeur finie en double précision est NaN.

GNU Octave 11.3.0 · [isnan](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-isnan) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre fini décodé en double précision. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isnan","arguments":{"x":2}}
```

**Résultat** · `structuredContent`

```json
{"value":false}
```

## octave.isna

**Test de valeur manquante**

Tester si la valeur finie en double précision est la valeur manquante NA d’Octave.

GNU Octave 11.3.0 · [isna](https://docs.octave.org/v11.3.0/Missing-Data.html#index-isna) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre fini décodé en double précision. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isna","arguments":{"x":2}}
```

**Résultat** · `structuredContent`

```json
{"value":false}
```

## octave.isreal

**Valeur réelle**

Tester si la valeur finie en double précision est réelle.

GNU Octave 11.3.0 · [isreal](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isreal) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre fini décodé en double précision. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isreal","arguments":{"x":2}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.iscomplex

**Valeur complexe**

Tester si la valeur finie en double précision est stockée avec un type complexe.

GNU Octave 11.3.0 · [iscomplex](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-iscomplex) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre fini décodé en double précision. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.iscomplex","arguments":{"x":2}}
```

**Résultat** · `structuredContent`

```json
{"value":false}
```

## octave.isinteger

**Type entier**

Tester si la valeur finie en double précision est de type entier.

GNU Octave 11.3.0 · [isinteger](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-isinteger) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre fini décodé en double précision. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isinteger","arguments":{"x":2}}
```

**Résultat** · `structuredContent`

```json
{"value":false}
```

## octave.isnumeric

**Type numérique**

Tester si la valeur finie en double précision est de type numérique.

GNU Octave 11.3.0 · [isnumeric](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isnumeric) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre fini décodé en double précision. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isnumeric","arguments":{"x":2}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.isfloat

**Type flottant**

Tester si la valeur finie en double précision est de type flottant.

GNU Octave 11.3.0 · [isfloat](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isfloat) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre fini décodé en double précision. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isfloat","arguments":{"x":2}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.islogical

**Type logique**

Tester si la valeur finie en double précision est de type logique.

GNU Octave 11.3.0 · [islogical](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-islogical) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre fini décodé en double précision. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.islogical","arguments":{"x":2}}
```

**Résultat** · `structuredContent`

```json
{"value":false}
```

## octave.isbool

**Type booléen**

Tester si la valeur finie en double précision est de type booléen.

GNU Octave 11.3.0 · [isbool](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isbool) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre fini décodé en double précision. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isbool","arguments":{"x":2}}
```

**Résultat** · `structuredContent`

```json
{"value":false}
```
