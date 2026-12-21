# Interpolation

[Index](README.md) · [English](../en-US/interpolation.md)

[`interp1`](#octaveinterp1) · [`interpft`](#octaveinterpft) · [`spline`](#octavespline) · [`pchip`](#octavepchip) · [`interp2`](#octaveinterp2) · [`interpn`](#octaveinterpn) · [`interp3`](#octaveinterp3)

## octave.interp1

**Interpoler linéairement dans une grille à une dimension**

GNU Octave 11.3.0 · [interp1](https://docs.octave.org/v11.3.0/One_002ddimensional-Interpolation.html#index-interp1) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/interp1.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Abscisses des échantillons. |
| `y` | `number [1..256]` | Oui | Valeurs observées. |
| `xq` | `number [1..256]` | Oui | Abscisses à évaluer. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.interp1","arguments":{"x":[0,1,2],"y":[0,1,4],"xq":[0.5,1.5]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.5,2.5]}
```

## octave.interpft

**Rééchantillonner un signal périodique dans le domaine de Fourier**

GNU Octave 11.3.0 · [interpft](https://docs.octave.org/v11.3.0/One_002ddimensional-Interpolation.html#index-interpft) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/interpft.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |
| `n` | `integer [1..1024]` | Oui | Nombre d’échantillons. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.interpft","arguments":{"x":[1,0,-1,0],"n":8}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,0.7071067811865476,0,-0.7071067811865476,-1,-0.7071067811865476,0,0.7071067811865476]}
```

## octave.spline

**Évaluer une interpolation par spline cubique**

GNU Octave 11.3.0 · [spline](https://docs.octave.org/v11.3.0/One_002ddimensional-Interpolation.html#index-spline) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/spline.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Abscisses des échantillons. |
| `y` | `number [1..256]` | Oui | Valeurs observées. |
| `xq` | `number [1..256]` | Oui | Abscisses à évaluer. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.spline","arguments":{"x":[0,1,2],"y":[0,1,4],"xq":[0.5,1.5]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.25,2.25]}
```

## octave.pchip

**Interpoler par polynômes cubiques d’Hermite préservant la forme**

GNU Octave 11.3.0 · [pchip](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-pchip) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/pchip.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Abscisses des échantillons. |
| `y` | `number [1..256]` | Oui | Valeurs observées. |
| `xq` | `number [1..256]` | Oui | Abscisses à évaluer. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.pchip","arguments":{"x":[0,1,2],"y":[0,1,4],"xq":[0.5,1.5]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.3125,2.1875]}
```

## octave.interp2

**Interpoler par bilinéarité aux couples de points d’une grille rectangulaire**

GNU Octave 11.3.0 · [interp2](https://docs.octave.org/v11.3.0/Multi_002ddimensional-Interpolation.html#index-interp2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/interp2.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |
| `y` | `number [1..256]` | Oui | Valeurs observées. |
| `z` | `number [1..64] [1..64]` | Oui | Valeurs aux points de la grille. |
| `xq` | `number [1..256]` | Oui | Abscisses à évaluer. |
| `yq` | `number [1..256]` | Oui | Ordonnées associées aux abscisses xq. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.interp2","arguments":{"x":[0,1],"y":[0,1],"z":[[0,1],[2,3]],"xq":[0.5,0.25],"yq":[0.5,0.75]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1.5,1.75]}
```

## octave.interpn

**Interpoler une matrice aux indices de ligne et de colonne à partir de 1**

GNU Octave 11.3.0 · [interpn](https://docs.octave.org/v11.3.0/Multi_002ddimensional-Interpolation.html#index-interpn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/interpn.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `values` | `number [1..64] [1..64]` | Oui | Valeurs d’entrée. |
| `rows` | `number [1..256]` | Oui | Positions de ligne à partir de 1. |
| `cols` | `number [1..256]` | Oui | Positions de colonne à partir de 1. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.interpn","arguments":{"values":[[0,1],[2,3]],"rows":[1.5,2],"cols":[1.5,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1.5,3]}
```

## octave.interp3

**Interpoler par trilinéarité un volume rangé par colonnes**

GNU Octave 11.3.0 · [interp3](https://docs.octave.org/v11.3.0/Multi_002ddimensional-Interpolation.html#index-interp3) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/interp3.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `dimensions` | `number [3..3]` | Oui | Dimensions dans l’ordre lignes, colonnes et profondeur éventuelle. |
| `values` | `number [1..4096]` | Oui | Valeurs d’entrée. |
| `xq` | `number [1..256]` | Oui | Abscisses à évaluer. |
| `yq` | `number [1..256]` | Oui | Ordonnées associées aux abscisses xq. |
| `zq` | `number [1..256]` | Oui | Profondeurs associées à xq et yq. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.interp3","arguments":{"dimensions":[2,2,2],"values":[0,1,2,3,4,5,6,7],"xq":[1.5],"yq":[1.5],"zq":[1.5]}}
```

**Résultat** · `structuredContent`

```json
{"value":[3.5]}
```
