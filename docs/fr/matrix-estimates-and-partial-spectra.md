# Estimations matricielles et spectres partiels

[Index](README.md) · [English](../en-US/matrix-estimates-and-partial-spectra.md)

[`normest`](#octavenormest) · [`normest1`](#octavenormest1) · [`condest`](#octavecondest) · [`eigs`](#octaveeigs) · [`svds`](#octavesvds)

## octave.normest

**Estimer la norme matricielle 2**

Estimer la norme matricielle 2. Initialisation reproductible dans le moteur local.

GNU Octave 11.3.0 · [normest](https://docs.octave.org/v11.3.0/Sparse-Linear-Algebra.html#index-normest) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/normest.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Oui | Matrice réelle, carrée pour eigs et condest. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.normest","arguments":{"A":[[2,0],[0,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":3.9999999791773933}
```

## octave.normest1

**Estimer la norme matricielle 1**

Estimer la norme matricielle 1. Initialisation reproductible dans le moteur local.

GNU Octave 11.3.0 · [normest1](https://docs.octave.org/v11.3.0/Sparse-Linear-Algebra.html#index-normest1) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/normest1.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Oui | Matrice réelle, carrée pour eigs et condest. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.normest1","arguments":{"A":[[2,0],[0,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":4}
```

## octave.condest

**Estimer le conditionnement en norme 1**

Estimer le conditionnement en norme 1. Initialisation reproductible dans le moteur local.

GNU Octave 11.3.0 · [condest](https://docs.octave.org/v11.3.0/Sparse-Linear-Algebra.html#index-condest) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/condest.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Oui | Matrice réelle, carrée pour eigs et condest. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.condest","arguments":{"A":[[2,0],[0,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":2}
```

## octave.eigs

**Calculer les k valeurs propres de plus grand module**

Calculer les k valeurs propres de plus grand module. Initialisation reproductible dans le moteur local.

GNU Octave 11.3.0 · [eigs](https://docs.octave.org/v11.3.0/Sparse-Linear-Algebra.html#index-eigs) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/eigs.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Oui | Matrice réelle, carrée pour eigs et condest. |
| `k` | `integer [1..32]` | Oui | Nombre de valeurs spectrales. |

**Sortie** · `value { real number [1..∞], imag number [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.eigs","arguments":{"A":[[5,0,0],[0,2,0],[0,0,1]],"k":1}}
```

**Résultat** · `structuredContent`

```json
{"value":{"real":[5],"imag":[0]}}
```

## octave.svds

**Calculer les k plus grandes valeurs singulières**

Calculer les k plus grandes valeurs singulières. Initialisation reproductible dans le moteur local.

GNU Octave 11.3.0 · [svds](https://docs.octave.org/v11.3.0/Sparse-Linear-Algebra.html#index-svds) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/svds.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Oui | Matrice réelle, carrée pour eigs et condest. |
| `k` | `integer [1..32]` | Oui | Nombre de valeurs spectrales. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.svds","arguments":{"A":[[5,0,0],[0,2,0],[0,0,1]],"k":1}}
```

**Résultat** · `structuredContent`

```json
{"value":[5]}
```
