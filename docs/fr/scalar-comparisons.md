# Comparaisons scalaires

[Index](README.md) · [English](../en-US/scalar-comparisons.md)

[`eq`](#octaveeq) · [`ne`](#octavene) · [`ge`](#octavege) · [`le`](#octavele) · [`gt`](#octavegt) · [`lt`](#octavelt) · [`isequal`](#octaveisequal) · [`isequaln`](#octaveisequaln)

## octave.eq

**Égalité**

Tester x = y pour deux scalaires réels finis.

GNU Octave 11.3.0 · [eq](https://docs.octave.org/v11.3.0/Comparison-Ops.html#index-eq) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Premier réel. |
| `y` | `number` | Oui | Second réel. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.eq","arguments":{"x":3,"y":3}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.ne

**Inégalité**

Tester x ≠ y pour deux scalaires réels finis.

GNU Octave 11.3.0 · [ne](https://docs.octave.org/v11.3.0/Comparison-Ops.html#index-ne) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Premier réel. |
| `y` | `number` | Oui | Second réel. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.ne","arguments":{"x":3,"y":2}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.ge

**Supérieur ou égal**

Tester x ≥ y pour deux scalaires réels finis.

GNU Octave 11.3.0 · [ge](https://docs.octave.org/v11.3.0/Comparison-Ops.html#index-ge) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Premier réel. |
| `y` | `number` | Oui | Second réel. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.ge","arguments":{"x":3,"y":2}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.le

**Inférieur ou égal**

Tester x ≤ y pour deux scalaires réels finis.

GNU Octave 11.3.0 · [le](https://docs.octave.org/v11.3.0/Comparison-Ops.html#index-le) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Premier réel. |
| `y` | `number` | Oui | Second réel. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.le","arguments":{"x":3,"y":2}}
```

**Résultat** · `structuredContent`

```json
{"value":false}
```

## octave.gt

**Supérieur strict**

Tester x > y pour deux scalaires réels finis.

GNU Octave 11.3.0 · [gt](https://docs.octave.org/v11.3.0/Comparison-Ops.html#index-gt) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Premier réel. |
| `y` | `number` | Oui | Second réel. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.gt","arguments":{"x":3,"y":2}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.lt

**Inférieur strict**

Tester x < y pour deux scalaires réels finis.

GNU Octave 11.3.0 · [lt](https://docs.octave.org/v11.3.0/Comparison-Ops.html#index-lt) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Premier réel. |
| `y` | `number` | Oui | Second réel. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.lt","arguments":{"x":3,"y":2}}
```

**Résultat** · `structuredContent`

```json
{"value":false}
```

## octave.isequal

**Égalité exacte**

Tester x = y pour deux scalaires réels finis.

GNU Octave 11.3.0 · [isequal](https://docs.octave.org/v11.3.0/Comparison-Ops.html#index-isequal) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/isequal.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Premier réel. |
| `y` | `number` | Oui | Second réel. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isequal","arguments":{"x":3,"y":3}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.isequaln

**Égalité avec gestion des NaN**

Tester x = y pour deux scalaires réels finis.

GNU Octave 11.3.0 · [isequaln](https://docs.octave.org/v11.3.0/Comparison-Ops.html#index-isequaln) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/isequaln.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Premier réel. |
| `y` | `number` | Oui | Second réel. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isequaln","arguments":{"x":3,"y":3}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```
