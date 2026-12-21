# Logique et sélection

[Index](README.md) · [English](../en-US/logic-and-selection.md)

[`and`](#octaveand) · [`or`](#octaveor) · [`xor`](#octavexor) · [`not`](#octavenot) · [`ifelse`](#octaveifelse) · [`merge`](#octavemerge)

## octave.and

**ET logique**

Renvoyer vrai si les deux entrées sont vraies.

GNU Octave 11.3.0 · [and](https://docs.octave.org/v11.3.0/Element_002dby_002delement-Boolean-Operators.html#index-and) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `boolean` | Oui | Premier booléen. |
| `b` | `boolean` | Oui | Second booléen. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.and","arguments":{"a":true,"b":false}}
```

**Résultat** · `structuredContent`

```json
{"value":false}
```

## octave.or

**OU logique**

Renvoyer vrai si au moins une entrée est vraie.

GNU Octave 11.3.0 · [or](https://docs.octave.org/v11.3.0/Element_002dby_002delement-Boolean-Operators.html#index-or) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `boolean` | Oui | Premier booléen. |
| `b` | `boolean` | Oui | Second booléen. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.or","arguments":{"a":true,"b":false}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.xor

**OU exclusif**

Renvoyer vrai si une seule des entrées est vraie.

GNU Octave 11.3.0 · [xor](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-xor) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/xor.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `boolean` | Oui | Premier booléen. |
| `b` | `boolean` | Oui | Second booléen. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.xor","arguments":{"a":true,"b":false}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.not

**Négation logique**

Inverser une valeur logique.

GNU Octave 11.3.0 · [not](https://docs.octave.org/v11.3.0/Element_002dby_002delement-Boolean-Operators.html#index-not) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `boolean` | Oui | Booléen en entrée. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.not","arguments":{"a":false}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.ifelse

**Choix conditionnel**

Renvoyer x si la condition est vraie, sinon y.

GNU Octave 11.3.0 · [ifelse](https://docs.octave.org/v11.3.0/Short_002dcircuit-Boolean-Operators.html#index-ifelse) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `condition` | `boolean` | Oui | Sélecteur booléen. |
| `x` | `number` | Oui | Valeur si vrai. |
| `y` | `number` | Oui | Valeur si faux. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.ifelse","arguments":{"condition":true,"x":3,"y":5}}
```

**Résultat** · `structuredContent`

```json
{"value":3}
```

## octave.merge

**Sélection entre deux valeurs**

Sélectionner x ou y selon un masque booléen.

GNU Octave 11.3.0 · [merge](https://docs.octave.org/v11.3.0/Short_002dcircuit-Boolean-Operators.html#index-merge) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `condition` | `boolean` | Oui | Masque logique. |
| `x` | `number` | Oui | Valeur si vrai. |
| `y` | `number` | Oui | Valeur si faux. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.merge","arguments":{"condition":false,"x":3,"y":5}}
```

**Résultat** · `structuredContent`

```json
{"value":5}
```
