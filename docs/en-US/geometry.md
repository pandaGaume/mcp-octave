# Geometry

[Index](README.md) · [Français](../fr/geometry.md)

[`polyarea`](#octavepolyarea) · [`rectint`](#octaverectint) · [`inpolygon`](#octaveinpolygon) · [`convhull`](#octaveconvhull) · [`delaunay`](#octavedelaunay) · [`delaunayn`](#octavedelaunayn) · [`convhulln`](#octaveconvhulln) · [`tsearch`](#octavetsearch) · [`tsearchn`](#octavetsearchn) · [`dsearchn`](#octavedsearchn) · [`voronoi`](#octavevoronoi) · [`voronoin`](#octavevoronoin) · [`griddata`](#octavegriddata) · [`griddata3`](#octavegriddata3) · [`griddatan`](#octavegriddatan) · [`rotx`](#octaverotx) · [`roty`](#octaveroty) · [`rotz`](#octaverotz)

## octave.polyarea

**Calculate the area of a planar polygon**

GNU Octave 11.3.0 · [polyarea](https://docs.octave.org/v11.3.0/Voronoi-Diagrams.html#index-polyarea) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/polyarea.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..512]` | Yes | Vertex abscissae. |
| `y` | `number [1..512]` | Yes | Vertex ordinates. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.polyarea","arguments":{"x":[0,1,0],"y":[0,0,1]}}
```

**Result** · `structuredContent`

```json
{"value":0.5}
```

## octave.rectint

**Compute pairwise rectangle intersection areas**

GNU Octave 11.3.0 · [rectint](https://docs.octave.org/v11.3.0/Voronoi-Diagrams.html#index-rectint) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/rectint.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | One rectangle per row as x, y, width, height. |
| `B` | `number [1..64] [1..64]` | Yes | One rectangle per row as x, y, width, height. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.rectint","arguments":{"A":[[0,0,2,2]],"B":[[1,1,2,2]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1]]}
```

## octave.inpolygon

**Classify points inside a polygon or on its boundary**

GNU Octave 11.3.0 · [inpolygon](https://docs.octave.org/v11.3.0/Voronoi-Diagrams.html#index-inpolygon) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/inpolygon.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `xq` | `number [1..256]` | Yes | Query abscissae. |
| `yq` | `number [1..256]` | Yes | Query ordinates paired with xq. |
| `x` | `number [1..256]` | Yes | Vertex abscissae. |
| `y` | `number [1..256]` | Yes | Vertex ordinates. |

**Output** · `inside number [1..∞]`, `boundary number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.inpolygon","arguments":{"xq":[0.2],"yq":[0.3],"x":[0,1,0],"y":[0,0,1]}}
```

**Result** · `structuredContent`

```json
{"inside":[1],"boundary":[0]}
```

## octave.convhull

**Find the boundary and area of a planar convex hull**

GNU Octave 11.3.0 · [convhull](https://docs.octave.org/v11.3.0/Convex-Hull.html#index-convhull) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/convhull.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Vertex abscissae. |
| `y` | `number [1..256]` | Yes | Vertex ordinates. |

**Output** · `indices number [1..∞]`, `area number`

**Example** · `tools/call`

```json
{"name":"octave.convhull","arguments":{"x":[0,1,0],"y":[0,0,1]}}
```

**Result** · `structuredContent`

```json
{"indices":[1,2,3,1],"area":0.5}
```

## octave.delaunay

**Triangulate planar points by Delaunay’s method**

GNU Octave 11.3.0 · [delaunay](https://docs.octave.org/v11.3.0/Delaunay-Triangulation.html#index-delaunay) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/delaunay.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Vertex abscissae. |
| `y` | `number [1..256]` | Yes | Vertex ordinates. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.delaunay","arguments":{"x":[0,1,0],"y":[0,0,1]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,2,3]]}
```

## octave.delaunayn

**Compute a Delaunay tessellation**

GNU Octave 11.3.0 · [delaunayn](https://docs.octave.org/v11.3.0/Delaunay-Triangulation.html#index-delaunayn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/delaunayn.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `points` | `number [1..64] [1..64]` | Yes | One point per row in two or three dimensions. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.delaunayn","arguments":{"points":[[0,0],[1,0],[0,1],[0.2,0.2]]}}
```

**Result** · `structuredContent`

```json
{"value":[[4,1,2],[4,3,1],[4,2,3]]}
```

## octave.convhulln

**Compute facets of a convex hull**

GNU Octave 11.3.0 · [convhulln](https://docs.octave.org/v11.3.0/Convex-Hull.html#index-convhulln) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/dldfcn/convhulln.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `points` | `number [1..64] [1..64]` | Yes | One point per row in two or three dimensions. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.convhulln","arguments":{"points":[[0,0],[1,0],[0,1],[0.2,0.2]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,2],[3,1],[2,3]]}
```

## octave.tsearch

**Locate query points in a triangular mesh**

GNU Octave 11.3.0 · [tsearch](https://docs.octave.org/v11.3.0/Identifying-Points-in-Triangulation.html#index-tsearch) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/tsearch.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Vertex abscissae. |
| `y` | `number [1..256]` | Yes | Vertex ordinates. |
| `triangles` | `number [1..64] [1..64]` | Yes | One-based vertex indices, one simplex per row. |
| `xq` | `number [1..256]` | Yes | Query abscissae. |
| `yq` | `number [1..256]` | Yes | Query ordinates paired with xq. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.tsearch","arguments":{"x":[0,1,0],"y":[0,0,1],"triangles":[[1,2,3]],"xq":[0.2],"yq":[0.3]}}
```

**Result** · `structuredContent`

```json
{"value":[1]}
```

## octave.tsearchn

**Find the simplex containing each query**

GNU Octave 11.3.0 · [tsearchn](https://docs.octave.org/v11.3.0/Identifying-Points-in-Triangulation.html#index-tsearchn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/tsearchn.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `points` | `number [1..64] [1..64]` | Yes | One point per row. |
| `triangles` | `number [1..64] [1..64]` | Yes | One-based vertex indices, one simplex per row. |
| `query` | `number [1..64] [1..64]` | Yes | One query point per row. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.tsearchn","arguments":{"points":[[0,0],[1,0],[0,1]],"triangles":[[1,2,3]],"query":[[0.2,0.3]]}}
```

**Result** · `structuredContent`

```json
{"value":[1]}
```

## octave.dsearchn

**Locate nearest samples and return their distances**

GNU Octave 11.3.0 · [dsearchn](https://docs.octave.org/v11.3.0/Identifying-Points-in-Triangulation.html#index-dsearchn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/dsearchn.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `points` | `number [1..64] [1..64]` | Yes | One point per row. |
| `query` | `number [1..64] [1..64]` | Yes | One query point per row. |

**Output** · `indices number [1..∞]`, `distances number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.dsearchn","arguments":{"points":[[0,0],[1,0],[0,1],[0.2,0.2]],"query":[[0.2,0.3]]}}
```

**Result** · `structuredContent`

```json
{"indices":[4],"distances":[0.09999999999999998]}
```

## octave.voronoi

**Compute line segments of a planar Voronoi diagram**

GNU Octave 11.3.0 · [voronoi](https://docs.octave.org/v11.3.0/Voronoi-Diagrams.html#index-voronoi) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/voronoi.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Vertex abscissae. |
| `y` | `number [1..256]` | Yes | Vertex ordinates. |

**Output** · `x number [1..∞] [1..∞]`, `y number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.voronoi","arguments":{"x":[0,1,0],"y":[0,0,1]}}
```

**Result** · `structuredContent`

```json
{"x":[[-2.5,0.5,0.5],[0.5,1.7000000000000002,0.5]],"y":[[0.5,0.5,0.5],[0.5,1.7000000000000002,-2.5]]}
```

## octave.voronoin

**Return finite Voronoi vertices and cells with index zero at infinity**

GNU Octave 11.3.0 · [voronoin](https://docs.octave.org/v11.3.0/Voronoi-Diagrams.html#index-voronoin) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/voronoin.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `points` | `number [1..64] [1..64]` | Yes | One point per row in two or three dimensions. |

**Output** · `vertices number [1..∞] [1..∞]`, `cells number[][]`

**Example** · `tools/call`

```json
{"name":"octave.voronoin","arguments":{"points":[[0,0],[1,0],[0,1],[0.2,0.2]]}}
```

**Result** · `structuredContent`

```json
{"vertices":[[-0.3000000000000001,0.5],[0.7666666666666668,0.7666666666666668],[0.5,-0.3000000000000001]],"cells":[[3,1,0],[3,2,0],[1,2,0],[1,2,3]]}
```

## octave.griddata

**Interpolate scattered data on the plane**

GNU Octave 11.3.0 · [griddata](https://docs.octave.org/v11.3.0/Interpolation-on-Scattered-Data.html#index-griddata) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/griddata.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Vertex abscissae. |
| `y` | `number [1..256]` | Yes | Vertex ordinates. |
| `z` | `number [1..256]` | Yes | Values at grid points. |
| `xq` | `number [1..256]` | Yes | Query abscissae. |
| `yq` | `number [1..256]` | Yes | Query ordinates paired with xq. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.griddata","arguments":{"x":[0,1,0],"y":[0,0,1],"z":[0,1,2],"xq":[0.2],"yq":[0.3]}}
```

**Result** · `structuredContent`

```json
{"value":[0.7999999999999999]}
```

## octave.griddata3

**Interpolate scattered samples in 3D**

GNU Octave 11.3.0 · [griddata3](https://docs.octave.org/v11.3.0/Interpolation-on-Scattered-Data.html#index-griddata3) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/griddata3.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Yes | Vertex abscissae. |
| `y` | `number [1..256]` | Yes | Vertex ordinates. |
| `z` | `number [1..256]` | Yes | Values at grid points. |
| `values` | `number [1..256]` | Yes | Input values. |
| `xq` | `number [1..256]` | Yes | Query abscissae. |
| `yq` | `number [1..256]` | Yes | Query ordinates paired with xq. |
| `zq` | `number [1..256]` | Yes | Query depths paired with xq and yq. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.griddata3","arguments":{"x":[0,1,0,0,0.7],"y":[0,0,1,0,1],"z":[0,0,0,1,1],"values":[0,1,2,3,5.7],"xq":[0.2],"yq":[0.3],"zq":[0.1]}}
```

**Result** · `structuredContent`

```json
{"value":[1.1]}
```

## octave.griddatan

**Interpolate at points in a scattered grid**

GNU Octave 11.3.0 · [griddatan](https://docs.octave.org/v11.3.0/Interpolation-on-Scattered-Data.html#index-griddatan) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/griddatan.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `points` | `number [1..64] [1..64]` | Yes | One point per row in two or three dimensions. |
| `values` | `number [1..256]` | Yes | Input values. |
| `query` | `number [1..64] [1..64]` | Yes | One query point per row. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.griddatan","arguments":{"points":[[0,0],[1,0],[0,1],[0.2,0.2]],"values":[0,1,2,0.6],"query":[[0.2,0.3]]}}
```

**Result** · `structuredContent`

```json
{"value":[0.8000000000000002]}
```

## octave.rotx

**Build the rotation matrix about the x axis in degrees**

GNU Octave 11.3.0 · [rotx](https://docs.octave.org/v11.3.0/Vector-Rotation-Matrices.html#index-rotx) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/rotx.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `angle` | `number` | Yes | Rotation angle in degrees. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.rotx","arguments":{"angle":90}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0,0],[0,6.123233995736766e-17,-1],[0,1,6.123233995736766e-17]]}
```

## octave.roty

**Build the rotation matrix about the y axis in degrees**

GNU Octave 11.3.0 · [roty](https://docs.octave.org/v11.3.0/Vector-Rotation-Matrices.html#index-roty) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/roty.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `angle` | `number` | Yes | Rotation angle in degrees. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.roty","arguments":{"angle":90}}
```

**Result** · `structuredContent`

```json
{"value":[[6.123233995736766e-17,0,1],[0,1,0],[-1,0,6.123233995736766e-17]]}
```

## octave.rotz

**Build the rotation matrix about the z axis in degrees**

GNU Octave 11.3.0 · [rotz](https://docs.octave.org/v11.3.0/Vector-Rotation-Matrices.html#index-rotz) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/rotz.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `angle` | `number` | Yes | Rotation angle in degrees. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.rotz","arguments":{"angle":90}}
```

**Result** · `structuredContent`

```json
{"value":[[6.123233995736766e-17,-1,0],[1,6.123233995736766e-17,0],[0,0,1]]}
```
