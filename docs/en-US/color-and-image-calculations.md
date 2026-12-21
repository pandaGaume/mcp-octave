# Color and image calculations

[Index](README.md) · [Français](../fr/color-and-image-calculations.md)

[`autumn`](#octaveautumn) · [`bone`](#octavebone) · [`colorcube`](#octavecolorcube) · [`cool`](#octavecool) · [`copper`](#octavecopper) · [`cubehelix`](#octavecubehelix) · [`flag`](#octaveflag) · [`gray`](#octavegray) · [`hot`](#octavehot) · [`hsv`](#octavehsv) · [`jet`](#octavejet) · [`lines`](#octavelines) · [`ocean`](#octaveocean) · [`pink`](#octavepink) · [`prism`](#octaveprism) · [`rainbow`](#octaverainbow) · [`spring`](#octavespring) · [`summer`](#octavesummer) · [`turbo`](#octaveturbo) · [`viridis`](#octaveviridis) · [`white`](#octavewhite) · [`winter`](#octavewinter) · [`iscolormap`](#octaveiscolormap) · [`im2double`](#octaveim2double) · [`gray2ind`](#octavegray2ind) · [`ind2gray`](#octaveind2gray) · [`rgb2hsv`](#octavergb2hsv) · [`hsv2rgb`](#octavehsv2rgb) · [`rgb2gray`](#octavergb2gray) · [`contrast`](#octavecontrast) · [`brighten`](#octavebrighten) · [`ind2rgb`](#octaveind2rgb) · [`rgb2ind`](#octavergb2ind) · [`cmunique`](#octavecmunique) · [`cmpermute`](#octavecmpermute)

## octave.autumn

**Generate the autumn RGB color map**

GNU Octave 11.3.0 · [autumn](https://docs.octave.org/v11.3.0/Representing-Images.html#index-autumn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/autumn.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.autumn","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0,0],[1,0.3333333333333333,0],[1,0.6666666666666666,0],[1,1,0]]}
```

## octave.bone

**Generate the bone RGB color map**

GNU Octave 11.3.0 · [bone](https://docs.octave.org/v11.3.0/Representing-Images.html#index-bone) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/bone.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.bone","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[0,0,0.125],[0.29166666666666663,0.41666666666666663,0.41666666666666663],[0.6458333333333333,0.7083333333333333,0.7083333333333333],[1,1,1]]}
```

## octave.colorcube

**Generate the colorcube RGB color map**

GNU Octave 11.3.0 · [colorcube](https://docs.octave.org/v11.3.0/Representing-Images.html#index-colorcube) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/colorcube.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.colorcube","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[0,0,0],[0.3333333333333333,0.3333333333333333,0.3333333333333333],[0.6666666666666666,0.6666666666666666,0.6666666666666666],[1,1,1]]}
```

## octave.cool

**Generate the cool RGB color map**

GNU Octave 11.3.0 · [cool](https://docs.octave.org/v11.3.0/Representing-Images.html#index-cool) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/cool.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.cool","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[0,1,1],[0.3333333333333333,0.6666666666666667,1],[0.6666666666666666,0.33333333333333337,1],[1,0,1]]}
```

## octave.copper

**Generate the copper RGB color map**

GNU Octave 11.3.0 · [copper](https://docs.octave.org/v11.3.0/Representing-Images.html#index-copper) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/copper.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.copper","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[0,0,0],[0.41666666666666663,0.26039999999999996,0.16583333333333333],[0.8333333333333333,0.5207999999999999,0.33166666666666667],[1,0.7812,0.4975]]}
```

## octave.cubehelix

**Generate the cubehelix RGB color map**

GNU Octave 11.3.0 · [cubehelix](https://docs.octave.org/v11.3.0/Representing-Images.html#index-cubehelix) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/cubehelix.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.cubehelix","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[0,0,0],[0.17004232121057952,0.43679759647517286,0.22372555555555562],[0.8299576787894204,0.5632024035248271,0.7762744444444444],[1,1,1]]}
```

## octave.flag

**Generate the flag RGB color map**

GNU Octave 11.3.0 · [flag](https://docs.octave.org/v11.3.0/Representing-Images.html#index-flag) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/flag.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.flag","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0,0],[1,1,1],[0,0,1],[0,0,0]]}
```

## octave.gray

**Generate the gray RGB color map**

GNU Octave 11.3.0 · [gray](https://docs.octave.org/v11.3.0/Representing-Images.html#index-gray) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/gray.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.gray","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[0,0,0],[0.3333333333333333,0.3333333333333333,0.3333333333333333],[0.6666666666666666,0.6666666666666666,0.6666666666666666],[1,1,1]]}
```

## octave.hot

**Generate the hot RGB color map**

GNU Octave 11.3.0 · [hot](https://docs.octave.org/v11.3.0/Representing-Images.html#index-hot) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/hot.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.hot","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0,0],[1,1,0],[1,1,0.5],[1,1,1]]}
```

## octave.hsv

**Generate the hsv RGB color map**

GNU Octave 11.3.0 · [hsv](https://docs.octave.org/v11.3.0/Representing-Images.html#index-hsv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/hsv.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.hsv","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0,0],[0.5,1,0],[0,1,1],[0.5000000000000002,0,1]]}
```

## octave.jet

**Generate the jet RGB color map**

GNU Octave 11.3.0 · [jet](https://docs.octave.org/v11.3.0/Representing-Images.html#index-jet) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/jet.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.jet","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[0,0,1],[0,1,1],[1,1,0],[1,0,0]]}
```

## octave.lines

**Generate the lines RGB color map**

GNU Octave 11.3.0 · [lines](https://docs.octave.org/v11.3.0/Representing-Images.html#index-lines) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/lines.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.lines","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[0,0.447,0.741],[0.85,0.325,0.098],[0.929,0.694,0.125],[0.494,0.184,0.556]]}
```

## octave.ocean

**Generate the ocean RGB color map**

GNU Octave 11.3.0 · [ocean](https://docs.octave.org/v11.3.0/Representing-Images.html#index-ocean) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/ocean.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ocean","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[0,0,0],[0,0,0.3333333333333333],[0,0.5,0.6666666666666666],[1,1,1]]}
```

## octave.pink

**Generate the pink RGB color map**

GNU Octave 11.3.0 · [pink](https://docs.octave.org/v11.3.0/Representing-Images.html#index-pink) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/pink.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.pink","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[0.5773502691896257,0,0],[0.7453559924999299,0.7453559924999299,0.4714045207910317],[0.8819171036881968,0.8819171036881968,0.7817359599705717],[1,1,1]]}
```

## octave.prism

**Generate the prism RGB color map**

GNU Octave 11.3.0 · [prism](https://docs.octave.org/v11.3.0/Representing-Images.html#index-prism) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/prism.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.prism","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0,0],[1,0.5,0],[1,1,0],[0,1,0]]}
```

## octave.rainbow

**Generate the rainbow RGB color map**

GNU Octave 11.3.0 · [rainbow](https://docs.octave.org/v11.3.0/Representing-Images.html#index-rainbow) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/rainbow.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.rainbow","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0,0],[1,0.8333333333333333,0],[0,0.666666666666667,0.33333333333333304],[0.666666666666667,0,1]]}
```

## octave.spring

**Generate the spring RGB color map**

GNU Octave 11.3.0 · [spring](https://docs.octave.org/v11.3.0/Representing-Images.html#index-spring) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/spring.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.spring","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0,1],[1,0.3333333333333333,0.6666666666666667],[1,0.6666666666666666,0.33333333333333337],[1,1,0]]}
```

## octave.summer

**Generate the summer RGB color map**

GNU Octave 11.3.0 · [summer](https://docs.octave.org/v11.3.0/Representing-Images.html#index-summer) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/summer.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.summer","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[0,0.5,0.4],[0.3333333333333333,0.6666666666666666,0.4],[0.6666666666666666,0.8333333333333333,0.4],[1,1,0.4]]}
```

## octave.turbo

**Generate the turbo RGB color map**

GNU Octave 11.3.0 · [turbo](https://docs.octave.org/v11.3.0/Representing-Images.html#index-turbo) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/turbo.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.turbo","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[0.18995,0.07176,0.23217],[0.10342,0.896,0.715],[0.98,0.73,0.22161],[0.4796,0.01583,0.01055]]}
```

## octave.viridis

**Generate the viridis RGB color map**

GNU Octave 11.3.0 · [viridis](https://docs.octave.org/v11.3.0/Representing-Images.html#index-viridis) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/viridis.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.viridis","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[0.26700401,0.00487433,0.32941519],[0.19063135,0.40706148,0.55608907],[0.20803045,0.71870095,0.4728733],[0.99324789,0.90615657,0.1439362]]}
```

## octave.white

**Generate the white RGB color map**

GNU Octave 11.3.0 · [white](https://docs.octave.org/v11.3.0/Representing-Images.html#index-white) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/white.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.white","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[1,1,1],[1,1,1],[1,1,1],[1,1,1]]}
```

## octave.winter

**Generate the winter RGB color map**

GNU Octave 11.3.0 · [winter](https://docs.octave.org/v11.3.0/Representing-Images.html#index-winter) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/winter.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.winter","arguments":{"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[0,0,1],[0,0.3333333333333333,0.8333333333333334],[0,0.6666666666666666,0.6666666666666667],[0,1,0.5]]}
```

## octave.iscolormap

**Check an RGB color map**

GNU Octave 11.3.0 · [iscolormap](https://docs.octave.org/v11.3.0/Representing-Images.html#index-iscolormap) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/iscolormap.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `map` | `number [1..64] [1..64]` | Yes | One RGB triple per row in the range [0,1]. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.iscolormap","arguments":{"map":[[0,0,0],[1,0,0],[0,0,1]]}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.im2double

**Convert a grayscale image to double precision**

GNU Octave 11.3.0 · [im2double](https://docs.octave.org/v11.3.0/Representing-Images.html#index-im2double) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/im2double.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.im2double","arguments":{"A":[[0,1],[1,0]]}}
```

**Result** · `structuredContent`

```json
{"value":[[0,1],[1,0]]}
```

## octave.gray2ind

**Convert a grayscale image to indexed colors**

Convert a grayscale image to indexed colors. Integer output indices start at zero.

GNU Octave 11.3.0 · [gray2ind](https://docs.octave.org/v11.3.0/Representing-Images.html#index-gray2ind) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/gray2ind.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input matrix. |
| `n` | `integer [2..256]` | Yes | Number of colors. |

**Output** · `indices number [1..∞] [1..∞]`, `map number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.gray2ind","arguments":{"A":[[0,1],[1,0]],"n":4}}
```

**Result** · `structuredContent`

```json
{"indices":[[0,3],[3,0]],"map":[[0,0,0],[0.3333333333333333,0.3333333333333333,0.3333333333333333],[0.6666666666666666,0.6666666666666666,0.6666666666666666],[1,1,1]]}
```

## octave.ind2gray

**Convert a one-based indexed image to grayscale**

GNU Octave 11.3.0 · [ind2gray](https://docs.octave.org/v11.3.0/Representing-Images.html#index-ind2gray) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/ind2gray.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `indices` | `number [1..64] [1..64]` | Yes | One-based indices. |
| `map` | `number [1..64] [1..64]` | Yes | One RGB triple per row in the range [0,1]. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ind2gray","arguments":{"indices":[[1,2],[3,1]],"map":[[0,0,0],[1,0,0],[0,0,1]]}}
```

**Result** · `structuredContent`

```json
{"value":[[0,0.29894],[0.11402,0]]}
```

## octave.rgb2hsv

**Convert RGB values to HSV coordinates**

GNU Octave 11.3.0 · [rgb2hsv](https://docs.octave.org/v11.3.0/Color-Conversion.html#index-rgb2hsv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/rgb2hsv.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `map` | `number [1..64] [1..64]` | Yes | One RGB triple per row in the range [0,1]. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.rgb2hsv","arguments":{"map":[[0,0,0],[1,0,0],[0,0,1]]}}
```

**Result** · `structuredContent`

```json
{"value":[[0,0,0],[0,1,1],[0.6666666666666666,1,1]]}
```

## octave.hsv2rgb

**Convert HSV coordinates to RGB values**

GNU Octave 11.3.0 · [hsv2rgb](https://docs.octave.org/v11.3.0/Color-Conversion.html#index-hsv2rgb) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/hsv2rgb.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `map` | `number [1..64] [1..64]` | Yes | HSV triples in rows. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.hsv2rgb","arguments":{"map":[[0,0,0],[1,0,0],[0,0,1]]}}
```

**Result** · `structuredContent`

```json
{"value":[[0,0,0],[0,0,0],[1,1,1]]}
```

## octave.rgb2gray

**Convert RGB colors to luminance**

GNU Octave 11.3.0 · [rgb2gray](https://docs.octave.org/v11.3.0/Color-Conversion.html#index-rgb2gray) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/rgb2gray.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `map` | `number [1..64] [1..64]` | Yes | One RGB triple per row in the range [0,1]. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.rgb2gray","arguments":{"map":[[0,0,0],[1,0,0],[0,0,1]]}}
```

**Result** · `structuredContent`

```json
{"value":[0,0.298936,0.114021]}
```

## octave.contrast

**Calculate a contrast-enhancing grayscale map**

GNU Octave 11.3.0 · [contrast](https://docs.octave.org/v11.3.0/Representing-Images.html#index-contrast) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/contrast.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input matrix. |
| `n` | `integer [2..256]` | Yes | Number of colors. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.contrast","arguments":{"A":[[0,1],[1,0]],"n":4}}
```

**Result** · `structuredContent`

```json
{"value":[[0,0,0],[0.3333333333333333,0.3333333333333333,0.3333333333333333],[0.6666666666666666,0.6666666666666666,0.6666666666666666],[1,1,1]]}
```

## octave.brighten

**Adjust the brightness of a supplied color map**

GNU Octave 11.3.0 · [brighten](https://docs.octave.org/v11.3.0/Representing-Images.html#index-brighten) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/brighten.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `map` | `number [1..64] [1..64]` | Yes | One RGB triple per row in the range [0,1]. |
| `beta` | `number` | Yes | Brightness adjustment between -1 and 1. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.brighten","arguments":{"map":[[0,0,0],[1,0,0],[0,0,1]],"beta":0.25}}
```

**Result** · `structuredContent`

```json
{"value":[[0,0,0],[1,0,0],[0,0,1]]}
```

## octave.ind2rgb

**Convert one-based color indices to three RGB channels**

GNU Octave 11.3.0 · [ind2rgb](https://docs.octave.org/v11.3.0/Representing-Images.html#index-ind2rgb) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/ind2rgb.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `indices` | `number [1..64] [1..64]` | Yes | One-based indices. |
| `map` | `number [1..64] [1..64]` | Yes | One RGB triple per row in the range [0,1]. |

**Output** · `red number [1..∞] [1..∞]`, `green number [1..∞] [1..∞]`, `blue number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ind2rgb","arguments":{"indices":[[1,2],[3,1]],"map":[[0,0,0],[1,0,0],[0,0,1]]}}
```

**Result** · `structuredContent`

```json
{"red":[[0,1],[0,0]],"green":[[0,0],[0,0]],"blue":[[0,0],[1,0]]}
```

## octave.rgb2ind

**Convert separate RGB channels to indexed colors**

Convert separate RGB channels to indexed colors. Integer output indices start at zero.

GNU Octave 11.3.0 · [rgb2ind](https://docs.octave.org/v11.3.0/Representing-Images.html#index-rgb2ind) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/rgb2ind.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `red` | `number [1..64] [1..64]` | Yes | Red channel. |
| `green` | `number [1..64] [1..64]` | Yes | Green channel. |
| `blue` | `number [1..64] [1..64]` | Yes | Blue channel. |

**Output** · `indices number [1..∞] [1..∞]`, `map number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.rgb2ind","arguments":{"red":[[0,1],[1,0]],"green":[[1,0],[0,1]],"blue":[[0,1],[1,0]]}}
```

**Result** · `structuredContent`

```json
{"indices":[[0,1],[1,0]],"map":[[0,1,0],[1,0,1]]}
```

## octave.cmunique

**Remove duplicate colors from an indexed image**

GNU Octave 11.3.0 · [cmunique](https://docs.octave.org/v11.3.0/Representing-Images.html#index-cmunique) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/cmunique.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `indices` | `number [1..64] [1..64]` | Yes | One-based indices. |
| `map` | `number [1..64] [1..64]` | Yes | One RGB triple per row in the range [0,1]. |

**Output** · `indices number [1..∞] [1..∞]`, `map number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.cmunique","arguments":{"indices":[[1,2],[3,1]],"map":[[0,0,0],[1,0,0],[0,0,1]]}}
```

**Result** · `structuredContent`

```json
{"indices":[[0,2],[1,0]],"map":[[0,0,0],[0,0,1],[1,0,0]]}
```

## octave.cmpermute

**Reorder an indexed palette with a supplied permutation**

GNU Octave 11.3.0 · [cmpermute](https://docs.octave.org/v11.3.0/Representing-Images.html#index-cmpermute) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/image/cmpermute.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `indices` | `number [1..64] [1..64]` | Yes | One-based indices. |
| `map` | `number [1..64] [1..64]` | Yes | One RGB triple per row in the range [0,1]. |
| `order` | `number [1..256]` | Yes | One-based permutation of palette rows. |

**Output** · `indices number [1..∞] [1..∞]`, `map number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.cmpermute","arguments":{"indices":[[1,2],[3,1]],"map":[[0,0,0],[1,0,0],[0,0,1]],"order":[3,1,2]}}
```

**Result** · `structuredContent`

```json
{"indices":[[2,3],[1,2]],"map":[[0,0,1],[0,0,0],[1,0,0]]}
```
