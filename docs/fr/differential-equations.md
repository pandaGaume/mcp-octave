# Équations différentielles

[Index](README.md) · [English](../en-US/differential-equations.md)

[`ode45`](#octaveode45) · [`ode23`](#octaveode23) · [`ode23s`](#octaveode23s) · [`ode15s`](#octaveode15s) · [`lsode`](#octavelsode) · [`ode15i`](#octaveode15i) · [`dassl`](#octavedassl) · [`daspk`](#octavedaspk) · [`dasrt`](#octavedasrt) · [`decic`](#octavedecic)

## octave.ode45

**Résoudre un problème de Cauchy avec Dormand-Prince**

GNU Octave 11.3.0 · [ode45](https://docs.octave.org/v11.3.0/Matlab_002dcompatible-solvers.html#index-ode45) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/ode/ode45.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `derivatives` | `string [1..512] [1..64]` | Oui | Une expression par dérivée en t et y1, y2, etc.. |
| `times` | `number [2..2048]` | Oui | Temps strictement croissants. |
| `y0` | `number [1..64]` | Oui | Vecteur d’état initial. |

**Sortie** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ode45","arguments":{"derivatives":["-y1"],"times":[0,0.5,1],"y0":[1]}}
```

**Résultat** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.6065306601512218],[0.3678794421599676]]}
```

## octave.ode23

**Résoudre un problème de Cauchy avec Bogacki-Shampine**

GNU Octave 11.3.0 · [ode23](https://docs.octave.org/v11.3.0/Matlab_002dcompatible-solvers.html#index-ode23) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/ode/ode23.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `derivatives` | `string [1..512] [1..64]` | Oui | Une expression par dérivée en t et y1, y2, etc.. |
| `times` | `number [2..2048]` | Oui | Temps strictement croissants. |
| `y0` | `number [1..64]` | Oui | Vecteur d’état initial. |

**Sortie** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ode23","arguments":{"derivatives":["-y1"],"times":[0,0.5,1],"y0":[1]}}
```

**Résultat** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.6065306371730003],[0.36787941338675356]]}
```

## octave.ode23s

**Résoudre un problème de Cauchy avec Rosenbrock**

GNU Octave 11.3.0 · [ode23s](https://docs.octave.org/v11.3.0/Matlab_002dcompatible-solvers.html#index-ode23s) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/ode/ode23s.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `derivatives` | `string [1..512] [1..64]` | Oui | Une expression par dérivée en t et y1, y2, etc.. |
| `times` | `number [2..2048]` | Oui | Temps strictement croissants. |
| `y0` | `number [1..64]` | Oui | Vecteur d’état initial. |

**Sortie** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ode23s","arguments":{"derivatives":["-y1"],"times":[0,0.5,1],"y0":[1]}}
```

**Résultat** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.6065336800144754],[0.36787803151919574]]}
```

## octave.ode15s

**Résoudre un problème de Cauchy avec BDF**

GNU Octave 11.3.0 · [ode15s](https://docs.octave.org/v11.3.0/Matlab_002dcompatible-solvers.html#index-ode15s) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/ode/ode15s.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `derivatives` | `string [1..512] [1..64]` | Oui | Une expression par dérivée en t et y1, y2, etc.. |
| `times` | `number [2..2048]` | Oui | Temps strictement croissants. |
| `y0` | `number [1..64]` | Oui | Vecteur d’état initial. |

**Sortie** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ode15s","arguments":{"derivatives":["-y1"],"times":[0,0.5,1],"y0":[1]}}
```

**Résultat** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.6065306739797381],[0.3678795404204089]]}
```

## octave.lsode

**Résoudre un problème de Cauchy avec LSODE**

GNU Octave 11.3.0 · [lsode](https://docs.octave.org/v11.3.0/Ordinary-Differential-Equations.html#index-lsode) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/lsode.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `derivatives` | `string [1..512] [1..64]` | Oui | Une expression par dérivée en t et y1, y2, etc.. |
| `times` | `number [2..2048]` | Oui | Temps strictement croissants. |
| `y0` | `number [1..64]` | Oui | Vecteur d’état initial. |

**Sortie** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.lsode","arguments":{"derivatives":["-y1"],"times":[0,0.5,1],"y0":[1]}}
```

**Résultat** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.6065306216329703],[0.36787944170798453]]}
```

## octave.ode15i

**Résoudre des équations implicites F(y,y′,t) = 0 avec ode15i**

GNU Octave 11.3.0 · [ode15i](https://docs.octave.org/v11.3.0/Matlab_002dcompatible-solvers.html#index-ode15i) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/ode/ode15i.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `equations` | `string [1..512] [1..64]` | Oui | Un résidu par état. Pour n états, utiliser x1 à xn pour y, les n variables suivantes pour les pentes puis le temps. |
| `times` | `number [2..256]` | Oui | Temps strictement croissants. |
| `y0` | `number [1..16]` | Oui | Vecteur d’état initial. |
| `yp0` | `number [1..16]` | Oui | Dérivées initiales de l’état. |

**Sortie** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ode15i","arguments":{"equations":["x1+x2"],"times":[0,0.5,1],"y0":[1],"yp0":[-1]}}
```

**Résultat** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.6065306739797381],[0.3678795404204089]]}
```

## octave.dassl

**Résoudre des équations implicites F(y,y′,t) = 0 avec dassl**

GNU Octave 11.3.0 · [dassl](https://docs.octave.org/v11.3.0/Differential_002dAlgebraic-Equations.html#index-dassl) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/dassl.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `equations` | `string [1..512] [1..64]` | Oui | Un résidu par état. Pour n états, utiliser x1 à xn pour y, les n variables suivantes pour les pentes puis le temps. |
| `times` | `number [2..256]` | Oui | Temps strictement croissants. |
| `y0` | `number [1..16]` | Oui | Vecteur d’état initial. |
| `yp0` | `number [1..16]` | Oui | Dérivées initiales de l’état. |

**Sortie** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.dassl","arguments":{"equations":["x1+x2"],"times":[0,0.5,1],"y0":[1],"yp0":[-1]}}
```

**Résultat** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.606530639365881],[0.3678794587569736]]}
```

## octave.daspk

**Résoudre des équations implicites F(y,y′,t) = 0 avec daspk**

GNU Octave 11.3.0 · [daspk](https://docs.octave.org/v11.3.0/Differential_002dAlgebraic-Equations.html#index-daspk) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/daspk.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `equations` | `string [1..512] [1..64]` | Oui | Un résidu par état. Pour n états, utiliser x1 à xn pour y, les n variables suivantes pour les pentes puis le temps. |
| `times` | `number [2..256]` | Oui | Temps strictement croissants. |
| `y0` | `number [1..16]` | Oui | Vecteur d’état initial. |
| `yp0` | `number [1..16]` | Oui | Dérivées initiales de l’état. |

**Sortie** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.daspk","arguments":{"equations":["x1+x2"],"times":[0,0.5,1],"y0":[1],"yp0":[-1]}}
```

**Résultat** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.606530639365881],[0.3678794587569736]]}
```

## octave.dasrt

**Résoudre des équations implicites F(y,y′,t) = 0 avec dasrt**

GNU Octave 11.3.0 · [dasrt](https://docs.octave.org/v11.3.0/Differential_002dAlgebraic-Equations.html#index-dasrt) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/dasrt.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `equations` | `string [1..512] [1..64]` | Oui | Un résidu par état. Pour n états, utiliser x1 à xn pour y, les n variables suivantes pour les pentes puis le temps. |
| `times` | `number [2..256]` | Oui | Temps strictement croissants. |
| `y0` | `number [1..16]` | Oui | Vecteur d’état initial. |
| `yp0` | `number [1..16]` | Oui | Dérivées initiales de l’état. |

**Sortie** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.dasrt","arguments":{"equations":["x1+x2"],"times":[0,0.5,1],"y0":[1],"yp0":[-1]}}
```

**Résultat** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.606530639365881],[0.3678794587569736]]}
```

## octave.decic

**Calculer les pentes initiales cohérentes à état initial fixé**

GNU Octave 11.3.0 · [decic](https://docs.octave.org/v11.3.0/Matlab_002dcompatible-solvers.html#index-decic) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/ode/decic.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `equations` | `string [1..512] [1..64]` | Oui | Un résidu par état. Pour n états, utiliser x1 à xn pour y, les n variables suivantes pour les pentes puis le temps. |
| `t` | `number` | Oui | Temps initial. |
| `y0` | `number [1..16]` | Oui | Vecteur d’état initial. |
| `yp0` | `number [1..16]` | Oui | Dérivées initiales de l’état. |

**Sortie** · `y number [1..∞]`, `yp number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.decic","arguments":{"equations":["x1+x2"],"t":0,"y0":[1],"yp0":[0]}}
```

**Résultat** · `structuredContent`

```json
{"y":[1],"yp":[-1]}
```
