# Couleurs et traitement d’images

[Index](README.md) · [English](../en-US/color-and-image-calculations.md)

[`autumn`](#octaveautumn) · [`bone`](#octavebone) · [`colorcube`](#octavecolorcube) · [`cool`](#octavecool) · [`copper`](#octavecopper) · [`cubehelix`](#octavecubehelix) · [`flag`](#octaveflag) · [`gray`](#octavegray) · [`hot`](#octavehot) · [`hsv`](#octavehsv) · [`jet`](#octavejet) · [`lines`](#octavelines) · [`ocean`](#octaveocean) · [`pink`](#octavepink) · [`prism`](#octaveprism) · [`rainbow`](#octaverainbow) · [`spring`](#octavespring) · [`summer`](#octavesummer) · [`turbo`](#octaveturbo) · [`viridis`](#octaveviridis) · [`white`](#octavewhite) · [`winter`](#octavewinter) · [`iscolormap`](#octaveiscolormap) · [`im2double`](#octaveim2double) · [`gray2ind`](#octavegray2ind) · [`ind2gray`](#octaveind2gray) · [`rgb2hsv`](#octavergb2hsv) · [`hsv2rgb`](#octavehsv2rgb) · [`rgb2gray`](#octavergb2gray) · [`contrast`](#octavecontrast) · [`brighten`](#octavebrighten) · [`ind2rgb`](#octaveind2rgb) · [`rgb2ind`](#octavergb2ind) · [`cmunique`](#octavecmunique) · [`cmpermute`](#octavecmpermute)

## octave.autumn

**Calculer la palette RVB autumn**

GNU Octave 11.3.0 · [autumn](https://docs.octave.org/v11.3.0/Representing-Images.html#index-autumn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/autumn.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.autumn","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0,0],[1,0.3333333333333333,0],[1,0.6666666666666666,0],[1,1,0]]}
```

## octave.bone

**Calculer la palette RVB bone**

GNU Octave 11.3.0 · [bone](https://docs.octave.org/v11.3.0/Representing-Images.html#index-bone) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/bone.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.bone","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,0,0.125],[0.29166666666666663,0.41666666666666663,0.41666666666666663],[0.6458333333333333,0.7083333333333333,0.7083333333333333],[1,1,1]]}
```

## octave.colorcube

**Calculer la palette RVB colorcube**

GNU Octave 11.3.0 · [colorcube](https://docs.octave.org/v11.3.0/Representing-Images.html#index-colorcube) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/colorcube.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.colorcube","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,0,0],[0.3333333333333333,0.3333333333333333,0.3333333333333333],[0.6666666666666666,0.6666666666666666,0.6666666666666666],[1,1,1]]}
```

## octave.cool

**Calculer la palette RVB cool**

GNU Octave 11.3.0 · [cool](https://docs.octave.org/v11.3.0/Representing-Images.html#index-cool) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/cool.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.cool","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,1,1],[0.3333333333333333,0.6666666666666667,1],[0.6666666666666666,0.33333333333333337,1],[1,0,1]]}
```

## octave.copper

**Calculer la palette RVB copper**

GNU Octave 11.3.0 · [copper](https://docs.octave.org/v11.3.0/Representing-Images.html#index-copper) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/copper.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.copper","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,0,0],[0.41666666666666663,0.26039999999999996,0.16583333333333333],[0.8333333333333333,0.5207999999999999,0.33166666666666667],[1,0.7812,0.4975]]}
```

## octave.cubehelix

**Calculer la palette RVB cubehelix**

GNU Octave 11.3.0 · [cubehelix](https://docs.octave.org/v11.3.0/Representing-Images.html#index-cubehelix) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/cubehelix.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.cubehelix","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,0,0],[0.17004232121057952,0.43679759647517286,0.22372555555555562],[0.8299576787894204,0.5632024035248271,0.7762744444444444],[1,1,1]]}
```

## octave.flag

**Calculer la palette RVB flag**

GNU Octave 11.3.0 · [flag](https://docs.octave.org/v11.3.0/Representing-Images.html#index-flag) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/flag.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.flag","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0,0],[1,1,1],[0,0,1],[0,0,0]]}
```

## octave.gray

**Calculer la palette RVB gray**

GNU Octave 11.3.0 · [gray](https://docs.octave.org/v11.3.0/Representing-Images.html#index-gray) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/gray.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.gray","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,0,0],[0.3333333333333333,0.3333333333333333,0.3333333333333333],[0.6666666666666666,0.6666666666666666,0.6666666666666666],[1,1,1]]}
```

## octave.hot

**Calculer la palette RVB hot**

GNU Octave 11.3.0 · [hot](https://docs.octave.org/v11.3.0/Representing-Images.html#index-hot) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/hot.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.hot","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0,0],[1,1,0],[1,1,0.5],[1,1,1]]}
```

## octave.hsv

**Calculer la palette RVB hsv**

GNU Octave 11.3.0 · [hsv](https://docs.octave.org/v11.3.0/Representing-Images.html#index-hsv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/hsv.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.hsv","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0,0],[0.5,1,0],[0,1,1],[0.5000000000000002,0,1]]}
```

## octave.jet

**Calculer la palette RVB jet**

GNU Octave 11.3.0 · [jet](https://docs.octave.org/v11.3.0/Representing-Images.html#index-jet) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/jet.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.jet","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,0,1],[0,1,1],[1,1,0],[1,0,0]]}
```

## octave.lines

**Calculer la palette RVB lines**

GNU Octave 11.3.0 · [lines](https://docs.octave.org/v11.3.0/Representing-Images.html#index-lines) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/lines.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.lines","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,0.447,0.741],[0.85,0.325,0.098],[0.929,0.694,0.125],[0.494,0.184,0.556]]}
```

## octave.ocean

**Calculer la palette RVB ocean**

GNU Octave 11.3.0 · [ocean](https://docs.octave.org/v11.3.0/Representing-Images.html#index-ocean) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/ocean.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ocean","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,0,0],[0,0,0.3333333333333333],[0,0.5,0.6666666666666666],[1,1,1]]}
```

## octave.pink

**Calculer la palette RVB pink**

GNU Octave 11.3.0 · [pink](https://docs.octave.org/v11.3.0/Representing-Images.html#index-pink) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/pink.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.pink","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0.5773502691896257,0,0],[0.7453559924999299,0.7453559924999299,0.4714045207910317],[0.8819171036881968,0.8819171036881968,0.7817359599705717],[1,1,1]]}
```

## octave.prism

**Calculer la palette RVB prism**

GNU Octave 11.3.0 · [prism](https://docs.octave.org/v11.3.0/Representing-Images.html#index-prism) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/prism.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.prism","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0,0],[1,0.5,0],[1,1,0],[0,1,0]]}
```

## octave.rainbow

**Calculer la palette RVB rainbow**

GNU Octave 11.3.0 · [rainbow](https://docs.octave.org/v11.3.0/Representing-Images.html#index-rainbow) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/rainbow.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.rainbow","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0,0],[1,0.8333333333333333,0],[0,0.666666666666667,0.33333333333333304],[0.666666666666667,0,1]]}
```

## octave.spring

**Calculer la palette RVB spring**

GNU Octave 11.3.0 · [spring](https://docs.octave.org/v11.3.0/Representing-Images.html#index-spring) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/spring.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.spring","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0,1],[1,0.3333333333333333,0.6666666666666667],[1,0.6666666666666666,0.33333333333333337],[1,1,0]]}
```

## octave.summer

**Calculer la palette RVB summer**

GNU Octave 11.3.0 · [summer](https://docs.octave.org/v11.3.0/Representing-Images.html#index-summer) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/summer.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.summer","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,0.5,0.4],[0.3333333333333333,0.6666666666666666,0.4],[0.6666666666666666,0.8333333333333333,0.4],[1,1,0.4]]}
```

## octave.turbo

**Calculer la palette RVB turbo**

GNU Octave 11.3.0 · [turbo](https://docs.octave.org/v11.3.0/Representing-Images.html#index-turbo) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/turbo.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.turbo","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0.18995,0.07176,0.23217],[0.10342,0.896,0.715],[0.98,0.73,0.22161],[0.4796,0.01583,0.01055]]}
```

## octave.viridis

**Calculer la palette RVB viridis**

GNU Octave 11.3.0 · [viridis](https://docs.octave.org/v11.3.0/Representing-Images.html#index-viridis) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/viridis.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.viridis","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0.26700401,0.00487433,0.32941519],[0.19063135,0.40706148,0.55608907],[0.20803045,0.71870095,0.4728733],[0.99324789,0.90615657,0.1439362]]}
```

## octave.white

**Calculer la palette RVB white**

GNU Octave 11.3.0 · [white](https://docs.octave.org/v11.3.0/Representing-Images.html#index-white) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/white.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.white","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,1,1],[1,1,1],[1,1,1],[1,1,1]]}
```

## octave.winter

**Calculer la palette RVB winter**

GNU Octave 11.3.0 · [winter](https://docs.octave.org/v11.3.0/Representing-Images.html#index-winter) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/winter.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.winter","arguments":{"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,0,1],[0,0.3333333333333333,0.8333333333333334],[0,0.6666666666666666,0.6666666666666667],[0,1,0.5]]}
```

## octave.iscolormap

**Vérifier une palette RVB**

GNU Octave 11.3.0 · [iscolormap](https://docs.octave.org/v11.3.0/Representing-Images.html#index-iscolormap) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/iscolormap.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `map` | `number [1..64] [1..64]` | Oui | Un triplet RVB par ligne dans [0,1]. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.iscolormap","arguments":{"map":[[0,0,0],[1,0,0],[0,0,1]]}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.im2double

**Convertir une image en niveaux de gris en double précision**

GNU Octave 11.3.0 · [im2double](https://docs.octave.org/v11.3.0/Representing-Images.html#index-im2double) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/im2double.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.im2double","arguments":{"A":[[0,1],[1,0]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,1],[1,0]]}
```

## octave.gray2ind

**Convertir des niveaux de gris en couleurs indexées**

Convertir des niveaux de gris en couleurs indexées. Les indices entiers de sortie commencent à 0.

GNU Octave 11.3.0 · [gray2ind](https://docs.octave.org/v11.3.0/Representing-Images.html#index-gray2ind) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/gray2ind.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice d’entrée. |
| `n` | `integer [2..256]` | Oui | Nombre de couleurs. |

**Sortie** · `indices number [1..∞] [1..∞]`, `map number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.gray2ind","arguments":{"A":[[0,1],[1,0]],"n":4}}
```

**Résultat** · `structuredContent`

```json
{"indices":[[0,3],[3,0]],"map":[[0,0,0],[0.3333333333333333,0.3333333333333333,0.3333333333333333],[0.6666666666666666,0.6666666666666666,0.6666666666666666],[1,1,1]]}
```

## octave.ind2gray

**Convertir une image indexée à partir de 1 en niveaux de gris**

GNU Octave 11.3.0 · [ind2gray](https://docs.octave.org/v11.3.0/Representing-Images.html#index-ind2gray) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/ind2gray.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `indices` | `number [1..64] [1..64]` | Oui | Indices à partir de 1. |
| `map` | `number [1..64] [1..64]` | Oui | Un triplet RVB par ligne dans [0,1]. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ind2gray","arguments":{"indices":[[1,2],[3,1]],"map":[[0,0,0],[1,0,0],[0,0,1]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,0.29894],[0.11402,0]]}
```

## octave.rgb2hsv

**Convertir les valeurs RVB en coordonnées TSV**

GNU Octave 11.3.0 · [rgb2hsv](https://docs.octave.org/v11.3.0/Color-Conversion.html#index-rgb2hsv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/rgb2hsv.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `map` | `number [1..64] [1..64]` | Oui | Un triplet RVB par ligne dans [0,1]. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.rgb2hsv","arguments":{"map":[[0,0,0],[1,0,0],[0,0,1]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,0,0],[0,1,1],[0.6666666666666666,1,1]]}
```

## octave.hsv2rgb

**Convertir les coordonnées TSV en valeurs RVB**

GNU Octave 11.3.0 · [hsv2rgb](https://docs.octave.org/v11.3.0/Color-Conversion.html#index-hsv2rgb) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/hsv2rgb.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `map` | `number [1..64] [1..64]` | Oui | Triplets TSV en lignes. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.hsv2rgb","arguments":{"map":[[0,0,0],[1,0,0],[0,0,1]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,0,0],[0,0,0],[1,1,1]]}
```

## octave.rgb2gray

**Convertir des couleurs RVB en luminance**

GNU Octave 11.3.0 · [rgb2gray](https://docs.octave.org/v11.3.0/Color-Conversion.html#index-rgb2gray) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/rgb2gray.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `map` | `number [1..64] [1..64]` | Oui | Un triplet RVB par ligne dans [0,1]. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.rgb2gray","arguments":{"map":[[0,0,0],[1,0,0],[0,0,1]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0,0.298936,0.114021]}
```

## octave.contrast

**Calculer une palette de gris améliorant le contraste**

GNU Octave 11.3.0 · [contrast](https://docs.octave.org/v11.3.0/Representing-Images.html#index-contrast) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/contrast.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice d’entrée. |
| `n` | `integer [2..256]` | Oui | Nombre de couleurs. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.contrast","arguments":{"A":[[0,1],[1,0]],"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,0,0],[0.3333333333333333,0.3333333333333333,0.3333333333333333],[0.6666666666666666,0.6666666666666666,0.6666666666666666],[1,1,1]]}
```

## octave.brighten

**Ajuster la luminosité d’une palette fournie**

GNU Octave 11.3.0 · [brighten](https://docs.octave.org/v11.3.0/Representing-Images.html#index-brighten) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/brighten.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `map` | `number [1..64] [1..64]` | Oui | Un triplet RVB par ligne dans [0,1]. |
| `beta` | `number` | Oui | Ajustement de luminosité entre -1 et 1. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.brighten","arguments":{"map":[[0,0,0],[1,0,0],[0,0,1]],"beta":0.25}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,0,0],[1,0,0],[0,0,1]]}
```

## octave.ind2rgb

**Convertir les indices de couleur à partir de 1 en trois canaux RVB**

GNU Octave 11.3.0 · [ind2rgb](https://docs.octave.org/v11.3.0/Representing-Images.html#index-ind2rgb) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/ind2rgb.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `indices` | `number [1..64] [1..64]` | Oui | Indices à partir de 1. |
| `map` | `number [1..64] [1..64]` | Oui | Un triplet RVB par ligne dans [0,1]. |

**Sortie** · `red number [1..∞] [1..∞]`, `green number [1..∞] [1..∞]`, `blue number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ind2rgb","arguments":{"indices":[[1,2],[3,1]],"map":[[0,0,0],[1,0,0],[0,0,1]]}}
```

**Résultat** · `structuredContent`

```json
{"red":[[0,1],[0,0]],"green":[[0,0],[0,0]],"blue":[[0,0],[1,0]]}
```

## octave.rgb2ind

**Convertir trois canaux RVB en couleurs indexées**

Convertir trois canaux RVB en couleurs indexées. Les indices entiers de sortie commencent à 0.

GNU Octave 11.3.0 · [rgb2ind](https://docs.octave.org/v11.3.0/Representing-Images.html#index-rgb2ind) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/rgb2ind.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `red` | `number [1..64] [1..64]` | Oui | Canal rouge. |
| `green` | `number [1..64] [1..64]` | Oui | Canal vert. |
| `blue` | `number [1..64] [1..64]` | Oui | Canal bleu. |

**Sortie** · `indices number [1..∞] [1..∞]`, `map number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.rgb2ind","arguments":{"red":[[0,1],[1,0]],"green":[[1,0],[0,1]],"blue":[[0,1],[1,0]]}}
```

**Résultat** · `structuredContent`

```json
{"indices":[[0,1],[1,0]],"map":[[0,1,0],[1,0,1]]}
```

## octave.cmunique

**Supprimer les couleurs en double d’une image indexée**

GNU Octave 11.3.0 · [cmunique](https://docs.octave.org/v11.3.0/Representing-Images.html#index-cmunique) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/cmunique.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `indices` | `number [1..64] [1..64]` | Oui | Indices à partir de 1. |
| `map` | `number [1..64] [1..64]` | Oui | Un triplet RVB par ligne dans [0,1]. |

**Sortie** · `indices number [1..∞] [1..∞]`, `map number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.cmunique","arguments":{"indices":[[1,2],[3,1]],"map":[[0,0,0],[1,0,0],[0,0,1]]}}
```

**Résultat** · `structuredContent`

```json
{"indices":[[0,2],[1,0]],"map":[[0,0,0],[0,0,1],[1,0,0]]}
```

## octave.cmpermute

**Réordonner une palette avec une permutation fournie**

GNU Octave 11.3.0 · [cmpermute](https://docs.octave.org/v11.3.0/Representing-Images.html#index-cmpermute) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/cmpermute.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `indices` | `number [1..64] [1..64]` | Oui | Indices à partir de 1. |
| `map` | `number [1..64] [1..64]` | Oui | Un triplet RVB par ligne dans [0,1]. |
| `order` | `number [1..256]` | Oui | Permutation des lignes de la palette à partir de 1. |

**Sortie** · `indices number [1..∞] [1..∞]`, `map number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.cmpermute","arguments":{"indices":[[1,2],[3,1]],"map":[[0,0,0],[1,0,0],[0,0,1]],"order":[3,1,2]}}
```

**Résultat** · `structuredContent`

```json
{"indices":[[2,3],[1,2]],"map":[[0,0,1],[0,0,0],[1,0,0]]}
```
