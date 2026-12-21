# Entiers et combinatoire

[Index](README.md) · [English](../en-US/integer-arithmetic-and-combinatorics.md)

[`gcd`](#octavegcd) · [`lcm`](#octavelcm) · [`factorial`](#octavefactorial) · [`bincoeff`](#octavebincoeff) · [`nchoosek`](#octavenchoosek) · [`isprime`](#octaveisprime) · [`primes`](#octaveprimes) · [`factor`](#octavefactor)

## octave.gcd

**Plus grand commun diviseur**

Calculer le plus grand commun diviseur de deux entiers.

GNU Octave 11.3.0 · [gcd](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-gcd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/gcd.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `integer [-256..256]` | Oui | Premier entier. |
| `b` | `integer [-256..256]` | Oui | Second entier. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.gcd","arguments":{"a":42,"b":30}}
```

**Résultat** · `structuredContent`

```json
{"value":6}
```

## octave.lcm

**Plus petit commun multiple**

Calculer le plus petit commun multiple de deux entiers.

GNU Octave 11.3.0 · [lcm](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-lcm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/lcm.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `integer [-256..256]` | Oui | Premier entier. |
| `b` | `integer [-256..256]` | Oui | Second entier. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.lcm","arguments":{"a":12,"b":18}}
```

**Résultat** · `structuredContent`

```json
{"value":36}
```

## octave.factorial

**Factorielle**

Calculer n! en double précision. La factorielle de zéro vaut un.

GNU Octave 11.3.0 · [factorial](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-factorial) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/factorial.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [0..170]` | Oui | Entier de 0 à 170. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.factorial","arguments":{"n":6}}
```

**Résultat** · `structuredContent`

```json
{"value":720}
```

## octave.bincoeff

**Coefficient binomial généralisé**

Calculer le coefficient binomial généralisé pour n réel et k entier.

GNU Octave 11.3.0 · [bincoeff](https://docs.octave.org/v11.3.0/Special-Functions.html#index-bincoeff) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/bincoeff.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `number` | Oui | Paramètre supérieur réel. |
| `k` | `integer [0..256]` | Oui | Indice entier positif ou nul. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.bincoeff","arguments":{"n":4.5,"k":2}}
```

**Résultat** · `structuredContent`

```json
{"value":7.875000000000001}
```

## octave.nchoosek

**Nombre de combinaisons**

Compter les choix de k éléments parmi n sans répétition. Les grands résultats peuvent être arrondis.

GNU Octave 11.3.0 · [nchoosek](https://docs.octave.org/v11.3.0/Basic-Statistical-Functions.html#index-nchoosek) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/nchoosek.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [0..256]` | Oui | Taille entière positive ou nulle. |
| `k` | `integer [0..256]` | Oui | Entier de 0 à n. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.nchoosek","arguments":{"n":6,"k":2}}
```

**Résultat** · `structuredContent`

```json
{"value":15}
```

## octave.isprime

**Test de primalité**

Tester si l’entier positif ou nul est premier.

GNU Octave 11.3.0 · [isprime](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isprime) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/isprime.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `integer [0..1000000]` | Oui | Entier de 0 à 1000000. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isprime","arguments":{"x":37}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.primes

**Nombres premiers jusqu’à n**

Renvoyer par ordre croissant tous les nombres premiers inférieurs ou égaux à n.

GNU Octave 11.3.0 · [primes](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-primes) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/primes.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [2..4096]` | Oui | Borne supérieure entière de 2 à 4096. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.primes","arguments":{"n":12}}
```

**Résultat** · `structuredContent`

```json
{"value":[2,3,5,7,11]}
```

## octave.factor

**Facteurs premiers**

Renvoyer les facteurs premiers d’un entier positif par ordre croissant avec leurs multiplicités.

GNU Octave 11.3.0 · [factor](https://docs.octave.org/v11.3.0/Utility-Functions.html#index-factor) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/specfun/factor.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [2..1000000]` | Oui | Entier de 2 à 1000000. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.factor","arguments":{"n":60}}
```

**Résultat** · `structuredContent`

```json
{"value":[2,2,3,5]}
```
