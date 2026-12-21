# Geometric coordinate systems

[Index](README.md) · [Français](../fr/geometric-coordinate-systems.md)

[`cart2pol`](#octavecart2pol) · [`pol2cart`](#octavepol2cart) · [`cart2sph`](#octavecart2sph) · [`sph2cart`](#octavesph2cart)

## octave.cart2pol

**Cartesian to polar**

Return the angle in radians and the distance from the origin.

GNU Octave 11.3.0 · [cart2pol](https://docs.octave.org/v11.3.0/Coordinate-Transformations.html#index-cart2pol) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/cart2pol.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Horizontal coordinate. |
| `y` | `number` | Yes | Vertical coordinate. |

**Output** · `theta number`, `radius number`

**Example** · `tools/call`

```json
{"name":"octave.cart2pol","arguments":{"x":3,"y":4}}
```

**Result** · `structuredContent`

```json
{"theta":0.9272952180016122,"radius":5}
```

## octave.pol2cart

**Polar to Cartesian**

Return Cartesian coordinates for a polar point.

GNU Octave 11.3.0 · [pol2cart](https://docs.octave.org/v11.3.0/Coordinate-Transformations.html#index-pol2cart) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/pol2cart.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `theta` | `number` | Yes | Angle in radians. |
| `radius` | `number` | Yes | Distance from the origin. |

**Output** · `x number`, `y number`

**Example** · `tools/call`

```json
{"name":"octave.pol2cart","arguments":{"theta":0.5,"radius":3}}
```

**Result** · `structuredContent`

```json
{"x":2.6327476856711183,"y":1.438276615812609}
```

## octave.cart2sph

**Cartesian to spherical**

Return the azimuth and elevation in radians and the radial distance.

GNU Octave 11.3.0 · [cart2sph](https://docs.octave.org/v11.3.0/Coordinate-Transformations.html#index-cart2sph) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/cart2sph.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | X coordinate. |
| `y` | `number` | Yes | Y coordinate. |
| `z` | `number` | Yes | Z coordinate. |

**Output** · `azimuth number`, `elevation number`, `radius number`

**Example** · `tools/call`

```json
{"name":"octave.cart2sph","arguments":{"x":3,"y":4,"z":12}}
```

**Result** · `structuredContent`

```json
{"azimuth":0.9272952180016122,"elevation":1.176005207095135,"radius":13}
```

## octave.sph2cart

**Spherical to Cartesian**

Return Cartesian coordinates for a spherical point.

GNU Octave 11.3.0 · [sph2cart](https://docs.octave.org/v11.3.0/Coordinate-Transformations.html#index-sph2cart) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/sph2cart.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `azimuth` | `number` | Yes | Azimuth from the positive x-axis in radians. |
| `elevation` | `number` | Yes | Elevation above the xy plane in radians. |
| `radius` | `number` | Yes | Distance from the origin. |

**Output** · `x number`, `y number`, `z number`

**Example** · `tools/call`

```json
{"name":"octave.sph2cart","arguments":{"azimuth":0,"elevation":0.5,"radius":4}}
```

**Result** · `structuredContent`

```json
{"x":3.510330247561491,"y":0,"z":1.917702154416812}
```
