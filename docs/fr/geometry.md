# Géométrie

[Index](README.md) · [English](../en-US/geometry.md)

[`polyarea`](#octavepolyarea) · [`rectint`](#octaverectint) · [`inpolygon`](#octaveinpolygon) · [`convhull`](#octaveconvhull) · [`delaunay`](#octavedelaunay) · [`delaunayn`](#octavedelaunayn) · [`convhulln`](#octaveconvhulln) · [`tsearch`](#octavetsearch) · [`tsearchn`](#octavetsearchn) · [`dsearchn`](#octavedsearchn) · [`voronoi`](#octavevoronoi) · [`voronoin`](#octavevoronoin) · [`griddata`](#octavegriddata) · [`griddata3`](#octavegriddata3) · [`griddatan`](#octavegriddatan) · [`rotx`](#octaverotx) · [`roty`](#octaveroty) · [`rotz`](#octaverotz)

## octave.polyarea

**Calculer l’aire d’un polygone plan**

GNU Octave 11.3.0 · [polyarea](https://docs.octave.org/v11.3.0/Voronoi-Diagrams.html#index-polyarea) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/polyarea.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..512]` | Oui | Abscisses des sommets. |
| `y` | `number [1..512]` | Oui | Ordonnées des sommets. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.polyarea","arguments":{"x":[0,1,0],"y":[0,0,1]}}
```

**Résultat** · `structuredContent`

```json
{"value":0.5}
```

## octave.rectint

**Calculer les aires d’intersection des rectangles deux à deux**

GNU Octave 11.3.0 · [rectint](https://docs.octave.org/v11.3.0/Voronoi-Diagrams.html#index-rectint) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/rectint.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Un rectangle par ligne sous forme x, y, largeur, hauteur. |
| `B` | `number [1..64] [1..64]` | Oui | Un rectangle par ligne sous forme x, y, largeur, hauteur. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.rectint","arguments":{"A":[[0,0,2,2]],"B":[[1,1,2,2]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1]]}
```

## octave.inpolygon

**Repérer les points intérieurs ou situés sur le bord d’un polygone**

GNU Octave 11.3.0 · [inpolygon](https://docs.octave.org/v11.3.0/Voronoi-Diagrams.html#index-inpolygon) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/inpolygon.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `xq` | `number [1..256]` | Oui | Abscisses à évaluer. |
| `yq` | `number [1..256]` | Oui | Ordonnées associées aux abscisses xq. |
| `x` | `number [1..256]` | Oui | Abscisses des sommets. |
| `y` | `number [1..256]` | Oui | Ordonnées des sommets. |

**Sortie** · `inside number [1..∞]`, `boundary number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.inpolygon","arguments":{"xq":[0.2],"yq":[0.3],"x":[0,1,0],"y":[0,0,1]}}
```

**Résultat** · `structuredContent`

```json
{"inside":[1],"boundary":[0]}
```

## octave.convhull

**Calculer le contour et l’aire d’une enveloppe convexe plane**

GNU Octave 11.3.0 · [convhull](https://docs.octave.org/v11.3.0/Convex-Hull.html#index-convhull) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/convhull.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Abscisses des sommets. |
| `y` | `number [1..256]` | Oui | Ordonnées des sommets. |

**Sortie** · `indices number [1..∞]`, `area number`

**Exemple** · `tools/call`

```json
{"name":"octave.convhull","arguments":{"x":[0,1,0],"y":[0,0,1]}}
```

**Résultat** · `structuredContent`

```json
{"indices":[1,2,3,1],"area":0.5}
```

## octave.delaunay

**Trianguler des points du plan par la méthode de Delaunay**

GNU Octave 11.3.0 · [delaunay](https://docs.octave.org/v11.3.0/Delaunay-Triangulation.html#index-delaunay) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/delaunay.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Abscisses des sommets. |
| `y` | `number [1..256]` | Oui | Ordonnées des sommets. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.delaunay","arguments":{"x":[0,1,0],"y":[0,0,1]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,2,3]]}
```

## octave.delaunayn

**Calculer une tessellation de Delaunay**

GNU Octave 11.3.0 · [delaunayn](https://docs.octave.org/v11.3.0/Delaunay-Triangulation.html#index-delaunayn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/delaunayn.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `points` | `number [1..64] [1..64]` | Oui | Un point par ligne en deux ou trois dimensions. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.delaunayn","arguments":{"points":[[0,0],[1,0],[0,1],[0.2,0.2]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[4,1,2],[4,3,1],[4,2,3]]}
```

## octave.convhulln

**Calculer les facettes d’une enveloppe convexe**

GNU Octave 11.3.0 · [convhulln](https://docs.octave.org/v11.3.0/Convex-Hull.html#index-convhulln) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/dldfcn/convhulln.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `points` | `number [1..64] [1..64]` | Oui | Un point par ligne en deux ou trois dimensions. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.convhulln","arguments":{"points":[[0,0],[1,0],[0,1],[0.2,0.2]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,2],[3,1],[2,3]]}
```

## octave.tsearch

**Localiser des points dans un maillage triangulaire**

GNU Octave 11.3.0 · [tsearch](https://docs.octave.org/v11.3.0/Identifying-Points-in-Triangulation.html#index-tsearch) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/tsearch.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Abscisses des sommets. |
| `y` | `number [1..256]` | Oui | Ordonnées des sommets. |
| `triangles` | `number [1..64] [1..64]` | Oui | Indices des sommets à partir de 1, un simplexe par ligne. |
| `xq` | `number [1..256]` | Oui | Abscisses à évaluer. |
| `yq` | `number [1..256]` | Oui | Ordonnées associées aux abscisses xq. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.tsearch","arguments":{"x":[0,1,0],"y":[0,0,1],"triangles":[[1,2,3]],"xq":[0.2],"yq":[0.3]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1]}
```

## octave.tsearchn

**Trouver le simplexe contenant chaque point**

GNU Octave 11.3.0 · [tsearchn](https://docs.octave.org/v11.3.0/Identifying-Points-in-Triangulation.html#index-tsearchn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/tsearchn.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `points` | `number [1..64] [1..64]` | Oui | Un point par ligne. |
| `triangles` | `number [1..64] [1..64]` | Oui | Indices des sommets à partir de 1, un simplexe par ligne. |
| `query` | `number [1..64] [1..64]` | Oui | Un point à évaluer par ligne. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.tsearchn","arguments":{"points":[[0,0],[1,0],[0,1]],"triangles":[[1,2,3]],"query":[[0.2,0.3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1]}
```

## octave.dsearchn

**Localiser les échantillons les plus proches et leurs distances**

GNU Octave 11.3.0 · [dsearchn](https://docs.octave.org/v11.3.0/Identifying-Points-in-Triangulation.html#index-dsearchn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/dsearchn.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `points` | `number [1..64] [1..64]` | Oui | Un point par ligne. |
| `query` | `number [1..64] [1..64]` | Oui | Un point à évaluer par ligne. |

**Sortie** · `indices number [1..∞]`, `distances number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.dsearchn","arguments":{"points":[[0,0],[1,0],[0,1],[0.2,0.2]],"query":[[0.2,0.3]]}}
```

**Résultat** · `structuredContent`

```json
{"indices":[4],"distances":[0.09999999999999998]}
```

## octave.voronoi

**Calculer les segments d’un diagramme de Voronoï plan**

GNU Octave 11.3.0 · [voronoi](https://docs.octave.org/v11.3.0/Voronoi-Diagrams.html#index-voronoi) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/voronoi.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Abscisses des sommets. |
| `y` | `number [1..256]` | Oui | Ordonnées des sommets. |

**Sortie** · `x number [1..∞] [1..∞]`, `y number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.voronoi","arguments":{"x":[0,1,0],"y":[0,0,1]}}
```

**Résultat** · `structuredContent`

```json
{"x":[[-2.5,0.5,0.5],[0.5,1.7000000000000002,0.5]],"y":[[0.5,0.5,0.5],[0.5,1.7000000000000002,-2.5]]}
```

## octave.voronoin

**Renvoyer les sommets finis et les cellules de Voronoï avec l’indice zéro à l’infini**

GNU Octave 11.3.0 · [voronoin](https://docs.octave.org/v11.3.0/Voronoi-Diagrams.html#index-voronoin) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/voronoin.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `points` | `number [1..64] [1..64]` | Oui | Un point par ligne en deux ou trois dimensions. |

**Sortie** · `vertices number [1..∞] [1..∞]`, `cells number[][]`

**Exemple** · `tools/call`

```json
{"name":"octave.voronoin","arguments":{"points":[[0,0],[1,0],[0,1],[0.2,0.2]]}}
```

**Résultat** · `structuredContent`

```json
{"vertices":[[-0.3000000000000001,0.5],[0.7666666666666668,0.7666666666666668],[0.5,-0.3000000000000001]],"cells":[[3,1,0],[3,2,0],[1,2,0],[1,2,3]]}
```

## octave.griddata

**Interpoler des données dispersées dans le plan**

GNU Octave 11.3.0 · [griddata](https://docs.octave.org/v11.3.0/Interpolation-on-Scattered-Data.html#index-griddata) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/griddata.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Abscisses des sommets. |
| `y` | `number [1..256]` | Oui | Ordonnées des sommets. |
| `z` | `number [1..256]` | Oui | Valeurs aux points de la grille. |
| `xq` | `number [1..256]` | Oui | Abscisses à évaluer. |
| `yq` | `number [1..256]` | Oui | Ordonnées associées aux abscisses xq. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.griddata","arguments":{"x":[0,1,0],"y":[0,0,1],"z":[0,1,2],"xq":[0.2],"yq":[0.3]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.7999999999999999]}
```

## octave.griddata3

**Interpoler des échantillons dispersés en trois dimensions**

GNU Octave 11.3.0 · [griddata3](https://docs.octave.org/v11.3.0/Interpolation-on-Scattered-Data.html#index-griddata3) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/griddata3.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Abscisses des sommets. |
| `y` | `number [1..256]` | Oui | Ordonnées des sommets. |
| `z` | `number [1..256]` | Oui | Valeurs aux points de la grille. |
| `values` | `number [1..256]` | Oui | Valeurs d’entrée. |
| `xq` | `number [1..256]` | Oui | Abscisses à évaluer. |
| `yq` | `number [1..256]` | Oui | Ordonnées associées aux abscisses xq. |
| `zq` | `number [1..256]` | Oui | Profondeurs associées à xq et yq. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.griddata3","arguments":{"x":[0,1,0,0,0.7],"y":[0,0,1,0,1],"z":[0,0,0,1,1],"values":[0,1,2,3,5.7],"xq":[0.2],"yq":[0.3],"zq":[0.1]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1.1]}
```

## octave.griddatan

**Interpoler sur un nuage de points**

GNU Octave 11.3.0 · [griddatan](https://docs.octave.org/v11.3.0/Interpolation-on-Scattered-Data.html#index-griddatan) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/griddatan.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `points` | `number [1..64] [1..64]` | Oui | Un point par ligne en deux ou trois dimensions. |
| `values` | `number [1..256]` | Oui | Valeurs d’entrée. |
| `query` | `number [1..64] [1..64]` | Oui | Un point à évaluer par ligne. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.griddatan","arguments":{"points":[[0,0],[1,0],[0,1],[0.2,0.2]],"values":[0,1,2,0.6],"query":[[0.2,0.3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.8000000000000002]}
```

## octave.rotx

**Construire la matrice de rotation en degrés autour de l’axe x**

GNU Octave 11.3.0 · [rotx](https://docs.octave.org/v11.3.0/Vector-Rotation-Matrices.html#index-rotx) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/rotx.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `angle` | `number` | Oui | Angle de rotation en degrés. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.rotx","arguments":{"angle":90}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0,0],[0,6.123233995736766e-17,-1],[0,1,6.123233995736766e-17]]}
```

## octave.roty

**Construire la matrice de rotation en degrés autour de l’axe y**

GNU Octave 11.3.0 · [roty](https://docs.octave.org/v11.3.0/Vector-Rotation-Matrices.html#index-roty) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/roty.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `angle` | `number` | Oui | Angle de rotation en degrés. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.roty","arguments":{"angle":90}}
```

**Résultat** · `structuredContent`

```json
{"value":[[6.123233995736766e-17,0,1],[0,1,0],[-1,0,6.123233995736766e-17]]}
```

## octave.rotz

**Construire la matrice de rotation en degrés autour de l’axe z**

GNU Octave 11.3.0 · [rotz](https://docs.octave.org/v11.3.0/Vector-Rotation-Matrices.html#index-rotz) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/geometry/rotz.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `angle` | `number` | Oui | Angle de rotation en degrés. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.rotz","arguments":{"angle":90}}
```

**Résultat** · `structuredContent`

```json
{"value":[[6.123233995736766e-17,-1,0],[1,6.123233995736766e-17,0],[0,0,1]]}
```
