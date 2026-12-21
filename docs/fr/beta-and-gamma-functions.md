# Fonctions bêta et gamma

[Index](README.md) · [English](../en-US/beta-and-gamma-functions.md)

[`beta`](#octavebeta) · [`betainc`](#octavebetainc) · [`betaincinv`](#octavebetaincinv) · [`betaln`](#octavebetaln) · [`gamma`](#octavegamma) · [`gammainc`](#octavegammainc) · [`gammaincinv`](#octavegammaincinv) · [`lgamma`](#octavelgamma) · [`gammaln`](#octavegammaln) · [`psi`](#octavepsi)

## octave.beta

**Fonction bêta**

Calculer l’intégrale bêta d’Euler pour des paramètres strictement positifs.

GNU Octave 11.3.0 · [beta](https://docs.octave.org/v11.3.0/Special-Functions.html#index-beta) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/beta.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `number` | Oui | Premier paramètre strictement positif. |
| `b` | `number` | Oui | Second paramètre strictement positif. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.beta","arguments":{"a":2,"b":3}}
```

**Résultat** · `structuredContent`

```json
{"value":0.08333333333333333}
```

## octave.betainc

**Fonction bêta incomplète**

Calculer la fonction bêta incomplète inférieure régularisée.

GNU Octave 11.3.0 · [betainc](https://docs.octave.org/v11.3.0/Special-Functions.html#index-betainc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/betainc.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Borne supérieure d’intégration dans [0, 1]. |
| `a` | `number` | Oui | Premier paramètre de forme strictement positif. |
| `b` | `number` | Oui | Second paramètre de forme strictement positif. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.betainc","arguments":{"x":0.5,"a":2,"b":3}}
```

**Résultat** · `structuredContent`

```json
{"value":0.6874999999999999}
```

## octave.betaincinv

**Inverse de la fonction bêta incomplète**

Résoudre betainc(x,a,b) = p pour x.

GNU Octave 11.3.0 · [betaincinv](https://docs.octave.org/v11.3.0/Special-Functions.html#index-betaincinv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/betaincinv.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `p` | `number` | Oui | Probabilité dans [0, 1]. |
| `a` | `number` | Oui | Premier paramètre de forme strictement positif. |
| `b` | `number` | Oui | Second paramètre de forme strictement positif. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.betaincinv","arguments":{"p":0.6875,"a":2,"b":3}}
```

**Résultat** · `structuredContent`

```json
{"value":0.5000000000000001}
```

## octave.betaln

**Logarithme de la fonction bêta**

Calculer le logarithme naturel de la fonction bêta.

GNU Octave 11.3.0 · [betaln](https://docs.octave.org/v11.3.0/Special-Functions.html#index-betaln) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/betaln.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `number` | Oui | Premier paramètre strictement positif. |
| `b` | `number` | Oui | Second paramètre strictement positif. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.betaln","arguments":{"a":2,"b":3}}
```

**Résultat** · `structuredContent`

```json
{"value":-2.4849066497880004}
```

## octave.gamma

**Fonction gamma**

Calculer la fonction gamma d’Euler. Pour un entier strictement positif n la valeur est (n-1)!.

GNU Octave 11.3.0 · [gamma](https://docs.octave.org/v11.3.0/Special-Functions.html#index-gamma) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Argument réel hors zéro et entiers négatifs. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.gamma","arguments":{"x":5}}
```

**Résultat** · `structuredContent`

```json
{"value":24}
```

## octave.gammainc

**Fonction gamma incomplète**

Calculer la fonction gamma incomplète inférieure régularisée.

GNU Octave 11.3.0 · [gammainc](https://docs.octave.org/v11.3.0/Special-Functions.html#index-gammainc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/gammainc.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Borne supérieure d’intégration positive ou nulle. |
| `a` | `number` | Oui | Paramètre de forme strictement positif. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.gammainc","arguments":{"x":1,"a":2}}
```

**Résultat** · `structuredContent`

```json
{"value":0.26424111765711533}
```

## octave.gammaincinv

**Inverse de la fonction gamma incomplète**

Résoudre gammainc(x,a) = p pour x fini.

GNU Octave 11.3.0 · [gammaincinv](https://docs.octave.org/v11.3.0/Special-Functions.html#index-gammaincinv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/gammaincinv.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `p` | `number` | Oui | Probabilité entre 0 inclus et 1 exclu. |
| `a` | `number` | Oui | Paramètre de forme strictement positif. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.gammaincinv","arguments":{"p":0.5,"a":1}}
```

**Résultat** · `structuredContent`

```json
{"value":0.6931471805599453}
```

## octave.lgamma

**Logarithme de la fonction gamma**

Calculer le logarithme naturel de gamma(x) pour x strictement positif.

GNU Octave 11.3.0 · [lgamma](https://docs.octave.org/v11.3.0/Special-Functions.html#index-lgamma) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Argument strictement positif. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.lgamma","arguments":{"x":5}}
```

**Résultat** · `structuredContent`

```json
{"value":3.1780538303479458}
```

## octave.gammaln

**Logarithme de gamma (gammaln)**

Évaluer le logarithme de gamma(x) avec l’alias gammaln.

GNU Octave 11.3.0 · [gammaln](https://docs.octave.org/v11.3.0/Special-Functions.html#index-gammaln) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Argument strictement positif. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.gammaln","arguments":{"x":4}}
```

**Résultat** · `structuredContent`

```json
{"value":1.791759469228055}
```

## octave.psi

**Fonction digamma**

Calculer la dérivée logarithmique de gamma en x.

GNU Octave 11.3.0 · [psi](https://docs.octave.org/v11.3.0/Special-Functions.html#index-psi) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/psi.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number` | Oui | Réel hors zéro et entiers négatifs. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.psi","arguments":{"x":1}}
```

**Résultat** · `structuredContent`

```json
{"value":-0.5772156649015329}
```
