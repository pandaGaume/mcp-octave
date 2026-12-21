# Échantillonnage reproductible

[Index](README.md) · [English](../en-US/reproducible-sampling.md)

[`rand`](#octaverand) · [`randn`](#octaverandn) · [`rande`](#octaverande) · [`randi`](#octaverandi) · [`randperm`](#octaverandperm) · [`randg`](#octaverandg) · [`randp`](#octaverandp) · [`sprand`](#octavesprand) · [`sprandn`](#octavesprandn) · [`sprandsym`](#octavesprandsym) · [`discrete_rnd`](#octavediscrete_rnd) · [`empirical_rnd`](#octaveempirical_rnd) · [`arch_rnd`](#octavearch_rnd) · [`arma_rnd`](#octavearma_rnd)

## octave.rand

**Produire des valeurs uniformes avec une graine explicite**

GNU Octave 11.3.0 · [rand](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-rand) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/rand.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre d’échantillons. |
| `seed` | `integer [0..2147483647]` | Oui | Graine entière explicite pour des échantillons reproductibles. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.rand","arguments":{"n":4,"seed":42}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.6394267984578837,0.025010755222666936,0.27502931836911926,0.22321073814882275]}
```

## octave.randn

**Produire des valeurs normales centrées réduites avec une graine explicite**

GNU Octave 11.3.0 · [randn](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-randn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/rand.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre d’échantillons. |
| `seed` | `integer [0..2147483647]` | Oui | Graine entière explicite pour des échantillons reproductibles. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.randn","arguments":{"n":4,"seed":42}}
```

**Résultat** · `structuredContent`

```json
{"value":[-0.006545920389467027,-0.47788141818317387,-0.7136510428612115,1.260321146904706]}
```

## octave.rande

**Produire des valeurs exponentielles de moyenne unitaire avec une graine explicite**

GNU Octave 11.3.0 · [rande](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-rande) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/rand.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre d’échantillons. |
| `seed` | `integer [0..2147483647]` | Oui | Graine entière explicite pour des échantillons reproductibles. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.rande","arguments":{"n":4,"seed":42}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.012484501998502618,2.160282973630054,0.6444950515413338,2.731302246902581]}
```

## octave.randi

**Tirer des entiers uniformément de 1 à imax**

GNU Octave 11.3.0 · [randi](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-randi) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/rand.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `imax` | `integer [1..65536]` | Oui | Entier maximal du tirage. |
| `n` | `integer [1..256]` | Oui | Nombre d’échantillons. |
| `seed` | `integer [0..2147483647]` | Oui | Graine entière explicite pour des échantillons reproductibles. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.randi","arguments":{"imax":8,"n":4,"seed":42}}
```

**Résultat** · `structuredContent`

```json
{"value":[6,1,3,2]}
```

## octave.randperm

**Permuter les entiers de 1 à n**

GNU Octave 11.3.0 · [randperm](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-randperm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/rand.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..256]` | Oui | Nombre d’échantillons. |
| `seed` | `integer [0..2147483647]` | Oui | Graine entière explicite pour des échantillons reproductibles. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.randperm","arguments":{"n":4,"seed":42}}
```

**Résultat** · `structuredContent`

```json
{"value":[3,2,1,4]}
```

## octave.randg

**Échantillonner une loi gamma d’échelle unitaire**

GNU Octave 11.3.0 · [randg](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-randg) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/rand.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `shape` | `number` | Oui | Paramètre de forme positif au plus égal à 1000000. |
| `n` | `integer [1..256]` | Oui | Nombre d’échantillons. |
| `seed` | `integer [0..2147483647]` | Oui | Graine entière explicite pour des échantillons reproductibles. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.randg","arguments":{"shape":2,"n":4,"seed":42}}
```

**Résultat** · `structuredContent`

```json
{"value":[1.658230194759765,0.9046858240524707,0.5582836951170408,2.983917489719851]}
```

## octave.randp

**Échantillonner la loi de Poisson**

GNU Octave 11.3.0 · [randp](https://docs.octave.org/v11.3.0/Special-Utility-Matrices.html#index-randp) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/rand.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `lambda` | `number` | Oui | Intensité de 0 à 1000000. |
| `n` | `integer [1..256]` | Oui | Nombre d’échantillons. |
| `seed` | `integer [0..2147483647]` | Oui | Graine entière explicite pour des échantillons reproductibles. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.randp","arguments":{"lambda":3,"n":4,"seed":42}}
```

**Résultat** · `structuredContent`

```json
{"value":[2,2,0,3]}
```

## octave.sprand

**Générer une matrice carrée creuse (loi uniforme)**

GNU Octave 11.3.0 · [sprand](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-sprand) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/sprand.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..32]` | Oui | Ordre de la matrice carrée. |
| `density` | `number` | Oui | Densité entre 0 et 1. |
| `seed` | `integer [0..2147483647]` | Oui | Graine entière explicite pour des échantillons reproductibles. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.sprand","arguments":{"n":3,"density":0.4,"seed":42}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,0.8921795677048454,0],[0.6766994874229113,0.08693883262941615,0],[0,0.7364712141640124,0]]}
```

## octave.sprandn

**Générer une matrice carrée creuse (loi normale)**

GNU Octave 11.3.0 · [sprandn](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-sprandn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/sprandn.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..32]` | Oui | Ordre de la matrice carrée. |
| `density` | `number` | Oui | Densité entre 0 et 1. |
| `seed` | `integer [0..2147483647]` | Oui | Graine entière explicite pour des échantillons reproductibles. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.sprandn","arguments":{"n":3,"density":0.4,"seed":42}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,-0.7136510428612115,0],[-0.47788141818317387,1.260321146904706,0],[0,-0.006545920389467027,0]]}
```

## octave.sprandsym

**Générer une matrice carrée creuse (symétrique)**

GNU Octave 11.3.0 · [sprandsym](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-sprandsym) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/sprandsym.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..32]` | Oui | Ordre de la matrice carrée. |
| `density` | `number` | Oui | Densité entre 0 et 1. |
| `seed` | `integer [0..2147483647]` | Oui | Graine entière explicite pour des échantillons reproductibles. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.sprandsym","arguments":{"n":3,"density":0.4,"seed":42}}
```

**Résultat** · `structuredContent`

```json
{"value":[[-0.006545920389467027,-0.7136510428612115,0],[-0.7136510428612115,-0.47788141818317387,0],[0,0,0]]}
```

## octave.discrete_rnd

**Tirer des valeurs selon une loi discrète pondérée**

GNU Octave 11.3.0 · [discrete_rnd](https://docs.octave.org/v11.3.0/Random-Number-Generation.html#index-discrete_005frnd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/discrete_rnd.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `v` | `number [1..256]` | Oui | Valeurs du support discret. |
| `weights` | `number [1..256]` | Oui | Poids positifs ou nuls de somme finie strictement positive. |
| `n` | `integer [1..256]` | Oui | Nombre d’échantillons. |
| `seed` | `integer [0..2147483647]` | Oui | Graine entière explicite pour des échantillons reproductibles. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.discrete_rnd","arguments":{"v":[1,2],"weights":[1,2],"n":4,"seed":42}}
```

**Résultat** · `structuredContent`

```json
{"value":[2,1,1,1]}
```

## octave.empirical_rnd

**Rééchantillonner des observations avec remise**

GNU Octave 11.3.0 · [empirical_rnd](https://docs.octave.org/v11.3.0/Random-Number-Generation.html#index-empirical_005frnd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/statistics/empirical_rnd.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |
| `n` | `integer [1..256]` | Oui | Nombre d’échantillons. |
| `seed` | `integer [0..2147483647]` | Oui | Graine entière explicite pour des échantillons reproductibles. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.empirical_rnd","arguments":{"x":[1,4,9],"n":4,"seed":42}}
```

**Résultat** · `structuredContent`

```json
{"value":[4,1,1,1]}
```

## octave.arch_rnd

**Simuler une série ARCH avec une graine explicite**

GNU Octave 11.3.0 · [arch_rnd](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-arch_005frnd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/arch_rnd.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `number [1..16]` | Oui | Paramètres de l’équation de variance. |
| `b` | `number [1..16]` | Oui | Paramètres de l’équation de moyenne. |
| `n` | `integer [1..256]` | Oui | Nombre d’échantillons. |
| `seed` | `integer [0..2147483647]` | Oui | Graine entière explicite pour des échantillons reproductibles. |

**Sortie** · `value number [1..∞]`

Dans GNU Octave 11.3.0, arch_rnd réutilise la longueur demandée comme indice de boucle. L’[adaptateur du slot](../../c/cpp/octave/mcp_octave_adapter.m) applique la récurrence du manuel avec le générateur normal d’Octave et la graine fournie. Les premiers éléments de a et b sont les constantes de variance et de moyenne. Les coefficients suivants commencent au retard un. La sortie contient toujours n échantillons.

**Exemple** · `tools/call`

```json
{"name":"octave.arch_rnd","arguments":{"a":[1,0.2],"b":[0.5,0.25],"n":4,"seed":42}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.49345407961053295,0.14548005404623354,-0.1933968977259346,1.777393576245072]}
```

## octave.arma_rnd

**Simuler une série ARMA avec une graine explicite**

GNU Octave 11.3.0 · [arma_rnd](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-arma_005frnd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/arma_rnd.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `number [1..16]` | Oui | Coefficients autorégressifs. |
| `b` | `number [1..16]` | Oui | Coefficients de moyenne mobile. |
| `variance` | `number` | Oui | Variance positive ou nulle des innovations. |
| `n` | `integer [1..256]` | Oui | Nombre d’échantillons. |
| `seed` | `integer [0..2147483647]` | Oui | Graine entière explicite pour des échantillons reproductibles. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.arma_rnd","arguments":{"a":[0.2],"b":[0.1],"variance":1,"n":4,"seed":42}}
```

**Résultat** · `structuredContent`

```json
{"value":[-0.8574082235395317,1.0174743979106784,-0.8536912096752349,-1.1484315626703736]}
```
