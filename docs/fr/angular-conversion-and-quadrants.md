# Angles et quadrants

[Index](README.md) · [English](../en-US/angular-conversion-and-quadrants.md)

[`deg2rad`](#octavedeg2rad) · [`rad2deg`](#octaverad2deg) · [`atan2`](#octaveatan2) · [`atan2d`](#octaveatan2d) · [`sinpi`](#octavesinpi) · [`cospi`](#octavecospi)

## octave.deg2rad

**Degrés en radians**

Convertir des degrés en radians.

GNU Octave 11.3.0 · [deg2rad](https://docs.octave.org/v11.3.0/Trigonometry.html#index-deg2rad) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/deg2rad.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Angle en degrés. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.deg2rad","arguments":{"x":90}}
```

**Résultat** · `structuredContent`

```json
{"value":1.5707963267948966}
```

## octave.rad2deg

**Radians en degrés**

Convertir des radians en degrés.

GNU Octave 11.3.0 · [rad2deg](https://docs.octave.org/v11.3.0/Trigonometry.html#index-rad2deg) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/rad2deg.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Angle en radians. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.rad2deg","arguments":{"x":3.141592653589793}}
```

**Résultat** · `structuredContent`

```json
{"value":180}
```

## octave.atan2

**Angle sur quatre quadrants en radians**

Calculer l’angle du point (x,y) en radians en tenant compte des signes des deux coordonnées.

GNU Octave 11.3.0 · [atan2](https://docs.octave.org/v11.3.0/Trigonometry.html#index-atan2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `y` | `number` | Oui | Ordonnée. |
| `x` | `number` | Oui | Abscisse. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.atan2","arguments":{"y":1,"x":-1}}
```

**Résultat** · `structuredContent`

```json
{"value":2.356194490192345}
```

## octave.atan2d

**Angle sur quatre quadrants en degrés**

Calculer l’angle du point (x,y) en degrés en tenant compte des signes des deux coordonnées.

GNU Octave 11.3.0 · [atan2d](https://docs.octave.org/v11.3.0/Trigonometry.html#index-atan2d) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/atan2d.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `y` | `number` | Oui | Ordonnée. |
| `x` | `number` | Oui | Abscisse. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.atan2d","arguments":{"y":1,"x":-1}}
```

**Résultat** · `structuredContent`

```json
{"value":135}
```

## octave.sinpi

**Sinus de pi fois x**

Calculer sin(pi*x) avec des zéros exacts pour x entier.

GNU Octave 11.3.0 · [sinpi](https://docs.octave.org/v11.3.0/Trigonometry.html#index-sinpi) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/sinpi.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Multiple de pi. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.sinpi","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":1}
```

## octave.cospi

**Cosinus de pi fois x**

Calculer cos(pi*x) avec des zéros exacts pour les demi-entiers non entiers.

GNU Octave 11.3.0 · [cospi](https://docs.octave.org/v11.3.0/Trigonometry.html#index-cospi) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/elfun/cospi.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Multiple de pi. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.cospi","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":0}
```
