# Arrondis, signes et parties scalaires

[Index](README.md) · [English](../en-US/rounding-signs-and-scalar-parts.md)

[`ceil`](#octaveceil) · [`floor`](#octavefloor) · [`fix`](#octavefix) · [`round`](#octaveround) · [`roundb`](#octaveroundb) · [`sign`](#octavesign) · [`signbit`](#octavesignbit) · [`abs`](#octaveabs) · [`arg`](#octavearg) · [`angle`](#octaveangle) · [`hypot`](#octavehypot)

## octave.ceil

**Arrondi par excès**

Renvoyer le plus petit entier supérieur ou égal à x.

GNU Octave 11.3.0 · [ceil](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-ceil) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.ceil","arguments":{"x":-2.3}}
```

**Résultat** · `structuredContent`

```json
{"value":-2}
```

## octave.floor

**Arrondi par défaut**

Renvoyer le plus grand entier inférieur ou égal à x.

GNU Octave 11.3.0 · [floor](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-floor) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.floor","arguments":{"x":-2.3}}
```

**Résultat** · `structuredContent`

```json
{"value":-3}
```

## octave.fix

**Troncature vers zéro**

Supprimer la partie fractionnaire de x.

GNU Octave 11.3.0 · [fix](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-fix) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.fix","arguments":{"x":-2.9}}
```

**Résultat** · `structuredContent`

```json
{"value":-2}
```

## octave.round

**Arrondi au plus proche**

Arrondir à l’entier le plus proche, en s’éloignant de zéro en cas d’égalité.

GNU Octave 11.3.0 · [round](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-round) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.round","arguments":{"x":-2.5}}
```

**Résultat** · `structuredContent`

```json
{"value":-3}
```

## octave.roundb

**Arrondi au pair**

Arrondir à l’entier le plus proche, en choisissant le nombre pair en cas d’égalité.

GNU Octave 11.3.0 · [roundb](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-roundb) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.roundb","arguments":{"x":2.5}}
```

**Résultat** · `structuredContent`

```json
{"value":2}
```

## octave.sign

**Signe d’un nombre**

Renvoyer -1, 0 ou 1 selon le signe de x.

GNU Octave 11.3.0 · [sign](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-sign) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.sign","arguments":{"x":-7}}
```

**Résultat** · `structuredContent`

```json
{"value":-1}
```

## octave.signbit

**Tester le bit de signe**

Indiquer si le bit de signe du nombre flottant est actif.

GNU Octave 11.3.0 · [signbit](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-signbit) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.signbit","arguments":{"x":-7}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.abs

**Valeur absolue**

Calculer la valeur absolue d’un réel.

GNU Octave 11.3.0 · [abs](https://docs.octave.org/v11.3.0/Complex-Arithmetic.html#index-abs) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.abs","arguments":{"x":-7}}
```

**Résultat** · `structuredContent`

```json
{"value":7}
```

## octave.arg

**Argument principal**

Renvoyer l’argument principal en radians d’une valeur réelle.

GNU Octave 11.3.0 · [arg](https://docs.octave.org/v11.3.0/Complex-Arithmetic.html#index-arg) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.arg","arguments":{"x":-3}}
```

**Résultat** · `structuredContent`

```json
{"value":3.141592653589793}
```

## octave.angle

**Angle de phase**

Calculer l’angle de phase d’une entrée réelle en radians.

GNU Octave 11.3.0 · [angle](https://docs.octave.org/v11.3.0/Complex-Arithmetic.html#index-angle) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Nombre réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.angle","arguments":{"x":-3}}
```

**Résultat** · `structuredContent`

```json
{"value":3.141592653589793}
```

## octave.hypot

**Hypoténuse**

Calculer la norme euclidienne d’un couple en évitant les débordements intermédiaires.

GNU Octave 11.3.0 · [hypot](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-hypot) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Première composante. |
| `y` | `number` | Oui | Seconde composante. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.hypot","arguments":{"x":3,"y":4}}
```

**Résultat** · `structuredContent`

```json
{"value":5}
```
