# Systèmes de coordonnées

[Index](README.md) · [English](../en-US/geometric-coordinate-systems.md)

[`cart2pol`](#octavecart2pol) · [`pol2cart`](#octavepol2cart) · [`cart2sph`](#octavecart2sph) · [`sph2cart`](#octavesph2cart)

## octave.cart2pol

**Coordonnées cartésiennes en polaires**

Renvoyer l’angle en radians et la distance à l’origine.

GNU Octave 11.3.0 · [cart2pol](https://docs.octave.org/v11.3.0/Coordinate-Transformations.html#index-cart2pol) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/cart2pol.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Abscisse. |
| `y` | `number` | Oui | Ordonnée. |

**Sortie** · `theta number`, `radius number`

**Exemple** · `tools/call`

```json
{"name":"octave.cart2pol","arguments":{"x":3,"y":4}}
```

**Résultat** · `structuredContent`

```json
{"theta":0.9272952180016122,"radius":5}
```

## octave.pol2cart

**Coordonnées polaires en cartésiennes**

Renvoyer les coordonnées cartésiennes d’un point donné en polaires.

GNU Octave 11.3.0 · [pol2cart](https://docs.octave.org/v11.3.0/Coordinate-Transformations.html#index-pol2cart) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/pol2cart.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `theta` | `number` | Oui | Angle en radians. |
| `radius` | `number` | Oui | Distance à l’origine. |

**Sortie** · `x number`, `y number`

**Exemple** · `tools/call`

```json
{"name":"octave.pol2cart","arguments":{"theta":0.5,"radius":3}}
```

**Résultat** · `structuredContent`

```json
{"x":2.6327476856711183,"y":1.438276615812609}
```

## octave.cart2sph

**Coordonnées cartésiennes en sphériques**

Renvoyer l’azimut et l’élévation en radians ainsi que la distance radiale.

GNU Octave 11.3.0 · [cart2sph](https://docs.octave.org/v11.3.0/Coordinate-Transformations.html#index-cart2sph) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/cart2sph.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Coordonnée x. |
| `y` | `number` | Oui | Coordonnée y. |
| `z` | `number` | Oui | Coordonnée z. |

**Sortie** · `azimuth number`, `elevation number`, `radius number`

**Exemple** · `tools/call`

```json
{"name":"octave.cart2sph","arguments":{"x":3,"y":4,"z":12}}
```

**Résultat** · `structuredContent`

```json
{"azimuth":0.9272952180016122,"elevation":1.176005207095135,"radius":13}
```

## octave.sph2cart

**Coordonnées sphériques en cartésiennes**

Renvoyer les coordonnées cartésiennes d’un point donné en sphériques.

GNU Octave 11.3.0 · [sph2cart](https://docs.octave.org/v11.3.0/Coordinate-Transformations.html#index-sph2cart) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/sph2cart.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `azimuth` | `number` | Oui | Azimut depuis l’axe x positif en radians. |
| `elevation` | `number` | Oui | Élévation au-dessus du plan xy en radians. |
| `radius` | `number` | Oui | Distance à l’origine. |

**Sortie** · `x number`, `y number`, `z number`

**Exemple** · `tools/call`

```json
{"name":"octave.sph2cart","arguments":{"azimuth":0,"elevation":0.5,"radius":4}}
```

**Résultat** · `structuredContent`

```json
{"x":3.510330247561491,"y":0,"z":1.917702154416812}
```
