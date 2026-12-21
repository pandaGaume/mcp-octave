# Iterative linear solvers

[Index](README.md) · [Français](../fr/iterative-linear-solvers.md)

[`bicg`](#octavebicg) · [`bicgstab`](#octavebicgstab) · [`cgs`](#octavecgs) · [`gmres`](#octavegmres) · [`qmr`](#octaveqmr) · [`tfqmr`](#octavetfqmr) · [`pcg`](#octavepcg) · [`pcr`](#octavepcr)

## octave.bicg

**Biconjugate gradients**

Solve A x = b iteratively for square A with Octave defaults. Check flag = 0 and the relative residual before using x.

GNU Octave 11.3.0 · [bicg](https://docs.octave.org/v11.3.0/Specialized-Solvers.html#index-bicg) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/bicg.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `b` | `number [1..64]` | Yes | Right-hand side, one entry per row. |

**Output** · `x number [1..∞]`, `flag number`, `relres number`

**Example** · `tools/call`

```json
{"name":"octave.bicg","arguments":{"A":[[4,1],[1,3]],"b":[1,2]}}
```

**Result** · `structuredContent`

```json
{"x":[0.09090909090909091,0.6363636363636364],"flag":0,"relres":0}
```

## octave.bicgstab

**Stabilized biconjugate gradients**

Solve A x = b iteratively for square A with Octave defaults. Check flag = 0 and the relative residual before using x.

GNU Octave 11.3.0 · [bicgstab](https://docs.octave.org/v11.3.0/Specialized-Solvers.html#index-bicgstab) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/bicgstab.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `b` | `number [1..64]` | Yes | Right-hand side, one entry per row. |

**Output** · `x number [1..∞]`, `flag number`, `relres number`

**Example** · `tools/call`

```json
{"name":"octave.bicgstab","arguments":{"A":[[4,1],[1,3]],"b":[1,2]}}
```

**Result** · `structuredContent`

```json
{"x":[0.09090909090909093,0.6363636363636362],"flag":0,"relres":1.3877787807814457e-17}
```

## octave.cgs

**Conjugate gradients squared**

Solve A x = b iteratively for square A with Octave defaults. Check flag = 0 and the relative residual before using x.

GNU Octave 11.3.0 · [cgs](https://docs.octave.org/v11.3.0/Specialized-Solvers.html#index-cgs) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/cgs.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `b` | `number [1..64]` | Yes | Right-hand side, one entry per row. |

**Output** · `x number [1..∞]`, `flag number`, `relres number`

**Example** · `tools/call`

```json
{"name":"octave.cgs","arguments":{"A":[[4,1],[1,3]],"b":[1,2]}}
```

**Result** · `structuredContent`

```json
{"x":[0.09090909090909091,0.6363636363636364],"flag":0,"relres":0}
```

## octave.gmres

**Generalized minimal residual**

Solve A x = b iteratively for square A with Octave defaults. Check flag = 0 and the relative residual before using x.

GNU Octave 11.3.0 · [gmres](https://docs.octave.org/v11.3.0/Specialized-Solvers.html#index-gmres) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/gmres.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `b` | `number [1..64]` | Yes | Right-hand side, one entry per row. |

**Output** · `x number [1..∞]`, `flag number`, `relres number`

**Example** · `tools/call`

```json
{"name":"octave.gmres","arguments":{"A":[[4,1],[1,3]],"b":[1,2]}}
```

**Result** · `structuredContent`

```json
{"x":[0.09090909090909097,0.6363636363636365],"flag":0,"relres":2.096320179959463e-16}
```

## octave.qmr

**Quasi-minimal residual**

Solve A x = b iteratively for square A with Octave defaults. Check flag = 0 and the relative residual before using x.

GNU Octave 11.3.0 · [qmr](https://docs.octave.org/v11.3.0/Specialized-Solvers.html#index-qmr) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/qmr.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `b` | `number [1..64]` | Yes | Right-hand side, one entry per row. |

**Output** · `x number [1..∞]`, `flag number`, `relres number`

**Example** · `tools/call`

```json
{"name":"octave.qmr","arguments":{"A":[[4,1],[1,3]],"b":[1,2]}}
```

**Result** · `structuredContent`

```json
{"x":[0.09090909090909094,0.6363636363636364],"flag":0,"relres":1.1102230246251565e-16}
```

## octave.tfqmr

**Transpose-free quasi-minimal residual**

Solve A x = b iteratively for square A with Octave defaults. Check flag = 0 and the relative residual before using x.

GNU Octave 11.3.0 · [tfqmr](https://docs.octave.org/v11.3.0/Specialized-Solvers.html#index-tfqmr) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/tfqmr.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `b` | `number [1..64]` | Yes | Right-hand side, one entry per row. |

**Output** · `x number [1..∞]`, `flag number`, `relres number`

**Example** · `tools/call`

```json
{"name":"octave.tfqmr","arguments":{"A":[[4,1],[1,3]],"b":[1,2]}}
```

**Result** · `structuredContent`

```json
{"x":[0.09090909090909091,0.6363636363636364],"flag":0,"relres":3.510833468576701e-17}
```

## octave.pcg

**Preconditioned conjugate gradients**

Solve A x = b iteratively for symmetric positive definite A with Octave defaults. Check flag = 0 and the relative residual before using x.

GNU Octave 11.3.0 · [pcg](https://docs.octave.org/v11.3.0/Iterative-Techniques.html#index-pcg) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/pcg.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `b` | `number [1..64]` | Yes | Right-hand side, one entry per row. |

**Output** · `x number [1..∞]`, `flag number`, `relres number`

**Example** · `tools/call`

```json
{"name":"octave.pcg","arguments":{"A":[[4,1],[1,3]],"b":[1,2]}}
```

**Result** · `structuredContent`

```json
{"x":[0.09090909090909091,0.6363636363636364],"flag":0,"relres":0}
```

## octave.pcr

**Preconditioned conjugate residual**

Solve A x = b iteratively for symmetric A with Octave defaults. Check flag = 0 and the relative residual before using x.

GNU Octave 11.3.0 · [pcr](https://docs.octave.org/v11.3.0/Iterative-Techniques.html#index-pcr) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/pcr.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |
| `b` | `number [1..64]` | Yes | Right-hand side, one entry per row. |

**Output** · `x number [1..∞]`, `flag number`, `relres number`

**Example** · `tools/call`

```json
{"name":"octave.pcr","arguments":{"A":[[4,1],[1,3]],"b":[1,2]}}
```

**Result** · `structuredContent`

```json
{"x":[0.09090909090909094,0.6363636363636365],"flag":0,"relres":3.510833468576701e-17}
```
