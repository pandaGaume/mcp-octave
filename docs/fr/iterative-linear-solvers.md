# Solveurs linéaires itératifs

[Index](README.md) · [English](../en-US/iterative-linear-solvers.md)

[`bicg`](#octavebicg) · [`bicgstab`](#octavebicgstab) · [`cgs`](#octavecgs) · [`gmres`](#octavegmres) · [`qmr`](#octaveqmr) · [`tfqmr`](#octavetfqmr) · [`pcg`](#octavepcg) · [`pcr`](#octavepcr)

## octave.bicg

**Gradients biconjugués**

Résout A x = b par itérations pour A carrée avec les réglages par défaut. Vérifier flag = 0 et le résidu relatif avant d’utiliser x.

GNU Octave 11.3.0 · [bicg](https://docs.octave.org/v11.3.0/Specialized-Solvers.html#index-bicg) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/bicg.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `b` | `number [1..64]` | Oui | Second membre avec une entrée par ligne. |

**Sortie** · `x number [1..∞]`, `flag number`, `relres number`

**Exemple** · `tools/call`

```json
{"name":"octave.bicg","arguments":{"A":[[4,1],[1,3]],"b":[1,2]}}
```

**Résultat** · `structuredContent`

```json
{"x":[0.09090909090909091,0.6363636363636364],"flag":0,"relres":0}
```

## octave.bicgstab

**Gradients biconjugués stabilisés**

Résout A x = b par itérations pour A carrée avec les réglages par défaut. Vérifier flag = 0 et le résidu relatif avant d’utiliser x.

GNU Octave 11.3.0 · [bicgstab](https://docs.octave.org/v11.3.0/Specialized-Solvers.html#index-bicgstab) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/bicgstab.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `b` | `number [1..64]` | Oui | Second membre avec une entrée par ligne. |

**Sortie** · `x number [1..∞]`, `flag number`, `relres number`

**Exemple** · `tools/call`

```json
{"name":"octave.bicgstab","arguments":{"A":[[4,1],[1,3]],"b":[1,2]}}
```

**Résultat** · `structuredContent`

```json
{"x":[0.09090909090909093,0.6363636363636362],"flag":0,"relres":1.3877787807814457e-17}
```

## octave.cgs

**Gradients conjugués au carré**

Résout A x = b par itérations pour A carrée avec les réglages par défaut. Vérifier flag = 0 et le résidu relatif avant d’utiliser x.

GNU Octave 11.3.0 · [cgs](https://docs.octave.org/v11.3.0/Specialized-Solvers.html#index-cgs) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/cgs.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `b` | `number [1..64]` | Oui | Second membre avec une entrée par ligne. |

**Sortie** · `x number [1..∞]`, `flag number`, `relres number`

**Exemple** · `tools/call`

```json
{"name":"octave.cgs","arguments":{"A":[[4,1],[1,3]],"b":[1,2]}}
```

**Résultat** · `structuredContent`

```json
{"x":[0.09090909090909091,0.6363636363636364],"flag":0,"relres":0}
```

## octave.gmres

**Résidu minimal généralisé**

Résout A x = b par itérations pour A carrée avec les réglages par défaut. Vérifier flag = 0 et le résidu relatif avant d’utiliser x.

GNU Octave 11.3.0 · [gmres](https://docs.octave.org/v11.3.0/Specialized-Solvers.html#index-gmres) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/gmres.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `b` | `number [1..64]` | Oui | Second membre avec une entrée par ligne. |

**Sortie** · `x number [1..∞]`, `flag number`, `relres number`

**Exemple** · `tools/call`

```json
{"name":"octave.gmres","arguments":{"A":[[4,1],[1,3]],"b":[1,2]}}
```

**Résultat** · `structuredContent`

```json
{"x":[0.09090909090909097,0.6363636363636365],"flag":0,"relres":2.096320179959463e-16}
```

## octave.qmr

**Résidu quasi minimal**

Résout A x = b par itérations pour A carrée avec les réglages par défaut. Vérifier flag = 0 et le résidu relatif avant d’utiliser x.

GNU Octave 11.3.0 · [qmr](https://docs.octave.org/v11.3.0/Specialized-Solvers.html#index-qmr) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/qmr.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `b` | `number [1..64]` | Oui | Second membre avec une entrée par ligne. |

**Sortie** · `x number [1..∞]`, `flag number`, `relres number`

**Exemple** · `tools/call`

```json
{"name":"octave.qmr","arguments":{"A":[[4,1],[1,3]],"b":[1,2]}}
```

**Résultat** · `structuredContent`

```json
{"x":[0.09090909090909094,0.6363636363636364],"flag":0,"relres":1.1102230246251565e-16}
```

## octave.tfqmr

**Résidu quasi minimal sans transposition**

Résout A x = b par itérations pour A carrée avec les réglages par défaut. Vérifier flag = 0 et le résidu relatif avant d’utiliser x.

GNU Octave 11.3.0 · [tfqmr](https://docs.octave.org/v11.3.0/Specialized-Solvers.html#index-tfqmr) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/tfqmr.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `b` | `number [1..64]` | Oui | Second membre avec une entrée par ligne. |

**Sortie** · `x number [1..∞]`, `flag number`, `relres number`

**Exemple** · `tools/call`

```json
{"name":"octave.tfqmr","arguments":{"A":[[4,1],[1,3]],"b":[1,2]}}
```

**Résultat** · `structuredContent`

```json
{"x":[0.09090909090909091,0.6363636363636364],"flag":0,"relres":3.510833468576701e-17}
```

## octave.pcg

**Gradients conjugués préconditionnés**

Résout A x = b par itérations pour A symétrique définie positive avec les réglages par défaut. Vérifier flag = 0 et le résidu relatif avant d’utiliser x.

GNU Octave 11.3.0 · [pcg](https://docs.octave.org/v11.3.0/Iterative-Techniques.html#index-pcg) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/pcg.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `b` | `number [1..64]` | Oui | Second membre avec une entrée par ligne. |

**Sortie** · `x number [1..∞]`, `flag number`, `relres number`

**Exemple** · `tools/call`

```json
{"name":"octave.pcg","arguments":{"A":[[4,1],[1,3]],"b":[1,2]}}
```

**Résultat** · `structuredContent`

```json
{"x":[0.09090909090909091,0.6363636363636364],"flag":0,"relres":0}
```

## octave.pcr

**Résidu conjugué préconditionné**

Résout A x = b par itérations pour A symétrique avec les réglages par défaut. Vérifier flag = 0 et le résidu relatif avant d’utiliser x.

GNU Octave 11.3.0 · [pcr](https://docs.octave.org/v11.3.0/Iterative-Techniques.html#index-pcr) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/pcr.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `b` | `number [1..64]` | Oui | Second membre avec une entrée par ligne. |

**Sortie** · `x number [1..∞]`, `flag number`, `relres number`

**Exemple** · `tools/call`

```json
{"name":"octave.pcr","arguments":{"A":[[4,1],[1,3]],"b":[1,2]}}
```

**Résultat** · `structuredContent`

```json
{"x":[0.09090909090909094,0.6363636363636365],"flag":0,"relres":3.510833468576701e-17}
```
