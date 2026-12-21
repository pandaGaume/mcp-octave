# Opérateurs arithmétiques

[Index](README.md) · [English](../en-US/arithmetic-operators.md)

[`plus`](#octaveplus) · [`minus`](#octaveminus) · [`times`](#octavetimes) · [`rdivide`](#octaverdivide) · [`ldivide`](#octaveldivide) · [`power`](#octavepower) · [`uplus`](#octaveuplus) · [`uminus`](#octaveuminus) · [`idivide`](#octaveidivide) · [`rem`](#octaverem) · [`mod`](#octavemod) · [`rat`](#octaverat)

## octave.plus

**Addition**

Additionner deux nombres réels.

GNU Octave 11.3.0 · [plus](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-plus) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Premier terme. |
| `y` | `number` | Oui | Second terme. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.plus","arguments":{"x":7,"y":2}}
```

**Résultat** · `structuredContent`

```json
{"value":9}
```

## octave.minus

**Soustraction**

Soustraire y de x.

GNU Octave 11.3.0 · [minus](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-minus) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre de départ. |
| `y` | `number` | Oui | Nombre à soustraire. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.minus","arguments":{"x":7,"y":2}}
```

**Résultat** · `structuredContent`

```json
{"value":5}
```

## octave.times

**Multiplication**

Multiplier deux nombres réels.

GNU Octave 11.3.0 · [times](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-times) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Premier facteur. |
| `y` | `number` | Oui | Second facteur. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.times","arguments":{"x":7,"y":2}}
```

**Résultat** · `structuredContent`

```json
{"value":14}
```

## octave.rdivide

**Division à droite**

Calculer x divisé par y.

GNU Octave 11.3.0 · [rdivide](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-rdivide) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Dividende. |
| `y` | `number` | Oui | Diviseur non nul. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.rdivide","arguments":{"x":6,"y":3}}
```

**Résultat** · `structuredContent`

```json
{"value":2}
```

## octave.ldivide

**Division à gauche**

Calculer y divisé par x.

GNU Octave 11.3.0 · [ldivide](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-ldivide) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Diviseur non nul. |
| `y` | `number` | Oui | Dividende. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.ldivide","arguments":{"x":3,"y":6}}
```

**Résultat** · `structuredContent`

```json
{"value":2}
```

## octave.power

**Élévation à une puissance**

Calculer x à la puissance y si le résultat est réel et fini.

GNU Octave 11.3.0 · [power](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-power) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Base réelle. |
| `y` | `number` | Oui | Exposant réel, entier si la base est négative. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.power","arguments":{"x":3,"y":4}}
```

**Résultat** · `structuredContent`

```json
{"value":81}
```

## octave.uplus

**Plus unaire**

Appliquer le plus unaire et conserver la valeur.

GNU Octave 11.3.0 · [uplus](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-uplus) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Entrée réelle. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.uplus","arguments":{"x":-4}}
```

**Résultat** · `structuredContent`

```json
{"value":-4}
```

## octave.uminus

**Moins unaire**

Renvoyer l’opposé de x.

GNU Octave 11.3.0 · [uminus](https://docs.octave.org/v11.3.0/Arithmetic-Ops.html#index-uminus) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Entrée réelle. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.uminus","arguments":{"x":-4}}
```

**Résultat** · `structuredContent`

```json
{"value":4}
```

## octave.idivide

**Division entière**

Diviser deux entiers positifs ou nuls et tronquer le quotient vers zéro.

GNU Octave 11.3.0 · [idivide](https://docs.octave.org/v11.3.0/Integer-Arithmetic.html#index-idivide) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/idivide.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `integer [0..256]` | Oui | Dividende entier de 0 à 256. |
| `b` | `integer [1..256]` | Oui | Diviseur entier de 1 à 256. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.idivide","arguments":{"a":7,"b":3}}
```

**Résultat** · `structuredContent`

```json
{"value":2}
```

## octave.rem

**Reste de division**

Calculer le reste avec le signe du dividende.

GNU Octave 11.3.0 · [rem](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-rem) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Dividende. |
| `y` | `number` | Oui | Diviseur non nul. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.rem","arguments":{"x":-7,"y":3}}
```

**Résultat** · `structuredContent`

```json
{"value":-1}
```

## octave.mod

**Modulo**

Calculer le reste avec le signe du diviseur. Un diviseur nul donne x.

GNU Octave 11.3.0 · [mod](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-mod) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Dividende. |
| `y` | `number` | Oui | Diviseur. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.mod","arguments":{"x":-7,"y":3}}
```

**Résultat** · `structuredContent`

```json
{"value":2}
```

## octave.rat

**Approximation rationnelle**

Approcher x par une fraction continue et renvoyer numérateur et dénominateur avec la tolérance par défaut d’Octave.

GNU Octave 11.3.0 · [rat](https://docs.octave.org/v11.3.0/Rational-Approximations.html#index-rat) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/rat.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `numerator number`, `denominator number`

**Exemple** · `tools/call`

```json
{"name":"octave.rat","arguments":{"x":0.625}}
```

**Résultat** · `structuredContent`

```json
{"numerator":5,"denominator":8}
```
