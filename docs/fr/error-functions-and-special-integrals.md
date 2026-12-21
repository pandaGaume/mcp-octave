# Fonctions d’erreur et intégrales spéciales

[Index](README.md) · [English](../en-US/error-functions-and-special-integrals.md)

[`erf`](#octaveerf) · [`erfc`](#octaveerfc) · [`erfcx`](#octaveerfcx) · [`erfi`](#octaveerfi) · [`erfinv`](#octaveerfinv) · [`erfcinv`](#octaveerfcinv) · [`dawson`](#octavedawson) · [`expint`](#octaveexpint) · [`cosint`](#octavecosint) · [`sinint`](#octavesinint) · [`ellipj`](#octaveellipj) · [`ellipke`](#octaveellipke) · [`legendre`](#octavelegendre)

## octave.erf

**Fonction d’erreur**

Évaluer la fonction d’erreur de Gauss.

GNU Octave 11.3.0 · [erf](https://docs.octave.org/v11.3.0/Special-Functions.html#index-erf) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Argument réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.erf","arguments":{"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.8427007929497149}
```

## octave.erfc

**Fonction d’erreur complémentaire**

Calculer directement un moins erf(x).

GNU Octave 11.3.0 · [erfc](https://docs.octave.org/v11.3.0/Special-Functions.html#index-erfc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Argument réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.erfc","arguments":{"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.1572992070502851}
```

## octave.erfcx

**Fonction d’erreur complémentaire normalisée**

Calculer exp(x^2) multiplié par erfc(x) avec mise à l’échelle.

GNU Octave 11.3.0 · [erfcx](https://docs.octave.org/v11.3.0/Special-Functions.html#index-erfcx) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Argument réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.erfcx","arguments":{"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.427583576155807}
```

## octave.erfi

**Fonction d’erreur imaginaire**

Calculer la valeur réelle de -i multiplié par erf(i*x).

GNU Octave 11.3.0 · [erfi](https://docs.octave.org/v11.3.0/Special-Functions.html#index-erfi) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Argument réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.erfi","arguments":{"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":0.6149520946965109}
```

## octave.erfinv

**Inverse de la fonction d’erreur**

Résoudre erf(x) = p pour x fini.

GNU Octave 11.3.0 · [erfinv](https://docs.octave.org/v11.3.0/Special-Functions.html#index-erfinv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `p` | `number` | Oui | Valeur strictement comprise entre -1 et 1. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.erfinv","arguments":{"p":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":0.4769362762044699}
```

## octave.erfcinv

**Inverse de la fonction d’erreur complémentaire**

Résoudre erfc(x) = p pour x fini.

GNU Octave 11.3.0 · [erfcinv](https://docs.octave.org/v11.3.0/Special-Functions.html#index-erfcinv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `p` | `number` | Oui | Valeur strictement comprise entre 0 et 2. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.erfcinv","arguments":{"p":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":0.4769362762044699}
```

## octave.dawson

**Intégrale de Dawson**

Évaluer l’intégrale de Dawson en x.

GNU Octave 11.3.0 · [dawson](https://docs.octave.org/v11.3.0/Special-Functions.html#index-dawson) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Argument réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.dawson","arguments":{"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.5380795069127684}
```

## octave.expint

**Intégrale exponentielle E1**

Calculer l’intégrale exponentielle E1 pour x strictement positif.

GNU Octave 11.3.0 · [expint](https://docs.octave.org/v11.3.0/Special-Functions.html#index-expint) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/expint.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Argument strictement positif. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.expint","arguments":{"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.2193839343955205}
```

## octave.cosint

**Cosinus intégral Ci**

Calculer le cosinus intégral sur les réels strictement positifs.

GNU Octave 11.3.0 · [cosint](https://docs.octave.org/v11.3.0/Special-Functions.html#index-cosint) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/cosint.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Argument strictement positif. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.cosint","arguments":{"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.33740392290096816}
```

## octave.sinint

**Sinus intégral Si**

Intégrer sin(t)/t de zéro à x.

GNU Octave 11.3.0 · [sinint](https://docs.octave.org/v11.3.0/Special-Functions.html#index-sinint) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/sinint.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Argument réel. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.sinint","arguments":{"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.946083070367183}
```

## octave.ellipj

**Fonctions elliptiques de Jacobi**

Évaluer les fonctions de Jacobi sn, cn et dn en u pour le paramètre m.

GNU Octave 11.3.0 · [ellipj](https://docs.octave.org/v11.3.0/Special-Functions.html#index-ellipj) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/ellipj.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `u` | `number` | Oui | Argument réel. |
| `m` | `number` | Oui | Paramètre dans [0, 1], carré du module. |

**Sortie** · `sn number`, `cn number`, `dn number`

**Exemple** · `tools/call`

```json
{"name":"octave.ellipj","arguments":{"u":1,"m":0.5}}
```

**Résultat** · `structuredContent`

```json
{"sn":0.8030018248956439,"cn":0.5959765676721407,"dn":0.8231610016315963}
```

## octave.ellipke

**Intégrales elliptiques complètes**

Renvoyer les intégrales elliptiques complètes de première et de deuxième espèce.

GNU Octave 11.3.0 · [ellipke](https://docs.octave.org/v11.3.0/Special-Functions.html#index-ellipke) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/ellipke.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `m` | `number` | Oui | Paramètre réel strictement inférieur à 1. |

**Sortie** · `K number`, `E number`

**Exemple** · `tools/call`

```json
{"name":"octave.ellipke","arguments":{"m":0.5}}
```

**Résultat** · `structuredContent`

```json
{"K":1.8540746773013717,"E":1.350643881047675}
```

## octave.legendre

**Fonctions de Legendre associées**

Calculer les valeurs de Legendre associées non normalisées de degré n pour les ordres de 0 à n.

GNU Octave 11.3.0 · [legendre](https://docs.octave.org/v11.3.0/Special-Functions.html#index-legendre) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/legendre.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [0..64]` | Oui | Degré entier de 0 à 64. |
| `x` | `number` | Oui | Argument dans [-1, 1]. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.legendre","arguments":{"n":2,"x":0.5}}
```

**Résultat** · `structuredContent`

```json
{"value":[-0.125,-1.299038105676658,2.25]}
```
