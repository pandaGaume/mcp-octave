# Sparse matrices and sparsity patterns

[Index](README.md) · [Français](../fr/sparse-matrices-and-sparsity-patterns.md)

[`spdiags`](#octavespdiags) · [`speye`](#octavespeye) · [`spones`](#octavespones) · [`full`](#octavefull) · [`spalloc`](#octavespalloc) · [`sparse`](#octavesparse) · [`issparse`](#octaveissparse) · [`nnz`](#octavennz) · [`nonzeros`](#octavenonzeros) · [`nzmax`](#octavenzmax) · [`spstats`](#octavespstats) · [`etree`](#octaveetree) · [`amd`](#octaveamd) · [`ccolamd`](#octaveccolamd) · [`colamd`](#octavecolamd) · [`colperm`](#octavecolperm) · [`csymamd`](#octavecsymamd) · [`dmperm`](#octavedmperm) · [`symamd`](#octavesymamd) · [`symrcm`](#octavesymrcm) · [`sprank`](#octavesprank) · [`symbfact`](#octavesymbfact) · [`spaugment`](#octavespaugment) · [`ichol`](#octaveichol) · [`ilu`](#octaveilu)

## octave.spdiags

**Extract sparse diagonals**

Return nonzero diagonals as columns and their offsets relative to the main diagonal.

GNU Octave 11.3.0 · [spdiags](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-spdiags) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/spdiags.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..32] [1..32]` | Yes | Matrix supplied as rows and converted to sparse storage. |

**Output** · `diagonals number[][]`, `offsets number[]`

**Example** · `tools/call`

```json
{"name":"octave.spdiags","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Result** · `structuredContent`

```json
{"diagonals":[[1,0,4,0,0],[0,1,3,0,0],[0,0,5,1,1]],"offsets":[-2,-1,0,1,2]}
```

## octave.speye

**Sparse identity**

Construct a sparse rectangular identity and return its rows as JSON.

GNU Octave 11.3.0 · [speye](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-speye) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/speye.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `r` | `integer [1..64]` | Yes | Number of rows. |
| `c` | `integer [1..64]` | Yes | Number of columns. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.speye","arguments":{"r":2,"c":3}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0,0],[0,1,0]]}
```

## octave.spones

**Sparsity mask**

Replace every nonzero entry by one and retain the zero entries.

GNU Octave 11.3.0 · [spones](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-spones) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/spones.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Yes | Matrix supplied as rows and converted to sparse storage. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.spones","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0,1],[0,1,1],[1,1,1]]}
```

## octave.full

**Expand sparse storage**

Convert the sparsely stored input back to dense matrix rows.

GNU Octave 11.3.0 · [full](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-full) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Yes | Matrix supplied as rows and converted to sparse storage. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.full","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Result** · `structuredContent`

```json
{"value":[[4,0,1],[0,3,1],[1,1,5]]}
```

## octave.spalloc

**Preallocate sparse storage**

Construct an empty sparse matrix with reserved capacity. Only its zero-valued rows are returned.

GNU Octave 11.3.0 · [spalloc](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-spalloc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/sparse.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `r` | `integer [1..64]` | Yes | Number of rows. |
| `c` | `integer [1..64]` | Yes | Number of columns. |
| `capacity` | `integer [1..256]` | Yes | Reserved nonzero entries, at most rows times columns. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.spalloc","arguments":{"r":2,"c":3,"capacity":2}}
```

**Result** · `structuredContent`

```json
{"value":[[0,0,0],[0,0,0]]}
```

## octave.sparse

**Convert to sparse storage**

Convert a dense matrix to sparse format inside Octave. JSON still returns every row.

GNU Octave 11.3.0 · [sparse](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-sparse) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/sparse.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.sparse","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":[[2,0],[0,3]]}
```

## octave.issparse

**Sparse storage test**

The provider converts input rows to a sparse matrix before checking storage, so this call returns true.

GNU Octave 11.3.0 · [issparse](https://docs.octave.org/v11.3.0/Information.html#index-issparse) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/sparse.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Yes | Matrix supplied as rows and converted to sparse storage. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.issparse","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.nnz

**Count nonzeros**

Return the number of entries unequal to zero.

GNU Octave 11.3.0 · [nnz](https://docs.octave.org/v11.3.0/Information.html#index-nnz) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.nnz","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":2}
```

## octave.nonzeros

**List nonzero values**

Collect nonzero values in column-major order, returning an empty vector for an all-zero matrix.

GNU Octave 11.3.0 · [nonzeros](https://docs.octave.org/v11.3.0/Information.html#index-nonzeros) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/nonzeros.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Yes | Input real matrix. |

**Output** · `value number[]`

**Example** · `tools/call`

```json
{"name":"octave.nonzeros","arguments":{"A":[[2,0],[0,3]]}}
```

**Result** · `structuredContent`

```json
{"value":[2,3]}
```

## octave.nzmax

**Sparse storage capacity**

Return the capacity for nonzero entries after conversion to sparse storage.

GNU Octave 11.3.0 · [nzmax](https://docs.octave.org/v11.3.0/Information.html#index-nzmax) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Yes | Matrix supplied as rows and converted to sparse storage. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.nzmax","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Result** · `structuredContent`

```json
{"value":7}
```

## octave.spstats

**Statistics of nonzero entries**

Compute counts, means and variances by column over nonzero entries. Use columns with at least two nonzero values.

GNU Octave 11.3.0 · [spstats](https://docs.octave.org/v11.3.0/Information.html#index-spstats) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/spstats.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Yes | Matrix supplied as rows and converted to sparse storage. |

**Output** · `count number [1..∞]`, `mean number [1..∞]`, `variance number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.spstats","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Result** · `structuredContent`

```json
{"count":[2,2,3],"mean":[2.5,2,2.3333333333333335],"variance":[4.5,2,5.333333333333334]}
```

## octave.etree

**Elimination tree**

Return parent indices and postorder for a symmetric sparsity pattern. Zero marks a root.

GNU Octave 11.3.0 · [etree](https://docs.octave.org/v11.3.0/Information.html#index-etree) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/colamd.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Yes | Matrix supplied as rows and converted to sparse storage. |

**Output** · `parent number [1..∞]`, `postorder number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.etree","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Result** · `structuredContent`

```json
{"parent":[3,3,0],"postorder":[1,2,3]}
```

## octave.amd

**Approximate minimum degree**

Compute a one-based permutation for a square sparsity pattern to reduce fill during factorization.

GNU Octave 11.3.0 · [amd](https://docs.octave.org/v11.3.0/Mathematical-Considerations.html#index-amd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/amd.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Yes | Matrix supplied as rows and converted to sparse storage. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.amd","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Result** · `structuredContent`

```json
{"value":[2,1,3]}
```

## octave.ccolamd

**Constrained column ordering**

Return the default constrained approximate minimum-degree column permutation with one-based indices.

GNU Octave 11.3.0 · [ccolamd](https://docs.octave.org/v11.3.0/Mathematical-Considerations.html#index-ccolamd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/ccolamd.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Yes | Matrix supplied as rows and converted to sparse storage. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ccolamd","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Result** · `structuredContent`

```json
{"value":[1,2,3]}
```

## octave.colamd

**Column minimum degree**

Return a one-based approximate minimum-degree ordering of the columns.

GNU Octave 11.3.0 · [colamd](https://docs.octave.org/v11.3.0/Mathematical-Considerations.html#index-colamd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/colamd.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Yes | Matrix supplied as rows and converted to sparse storage. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.colamd","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Result** · `structuredContent`

```json
{"value":[1,3,2]}
```

## octave.colperm

**Order columns by nonzeros**

Return one-based column indices in ascending order of nonzero count.

GNU Octave 11.3.0 · [colperm](https://docs.octave.org/v11.3.0/Mathematical-Considerations.html#index-colperm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/colperm.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Yes | Matrix supplied as rows and converted to sparse storage. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.colperm","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Result** · `structuredContent`

```json
{"value":[1,2,3]}
```

## octave.csymamd

**Constrained symmetric ordering**

Compute a constrained symmetric minimum-degree permutation with default settings for a square pattern.

GNU Octave 11.3.0 · [csymamd](https://docs.octave.org/v11.3.0/Mathematical-Considerations.html#index-csymamd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/ccolamd.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Yes | Matrix supplied as rows and converted to sparse storage. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.csymamd","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Result** · `structuredContent`

```json
{"value":[1,3,2]}
```

## octave.dmperm

**Dulmage-Mendelsohn decomposition**

Return one-based row and column permutations p,q and row and column block boundaries r,s.

GNU Octave 11.3.0 · [dmperm](https://docs.octave.org/v11.3.0/Mathematical-Considerations.html#index-dmperm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/dmperm.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Yes | Matrix supplied as rows and converted to sparse storage. |

**Output** · `p number [1..∞]`, `q number [1..∞]`, `r number [1..∞]`, `s number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.dmperm","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Result** · `structuredContent`

```json
{"p":[1,2,3],"q":[1,2,3],"r":[1,4],"s":[1,4]}
```

## octave.symamd

**Symmetric minimum degree**

Return a one-based fill-reducing permutation of a symmetric pattern.

GNU Octave 11.3.0 · [symamd](https://docs.octave.org/v11.3.0/Mathematical-Considerations.html#index-symamd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/colamd.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Yes | Matrix supplied as rows and converted to sparse storage. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.symamd","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Result** · `structuredContent`

```json
{"value":[1,3,2]}
```

## octave.symrcm

**Reverse Cuthill-McKee**

Return a one-based permutation to reduce the bandwidth of a square symmetric pattern.

GNU Octave 11.3.0 · [symrcm](https://docs.octave.org/v11.3.0/Mathematical-Considerations.html#index-symrcm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/symrcm.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Yes | Matrix supplied as rows and converted to sparse storage. |

**Output** · `value number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.symrcm","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Result** · `structuredContent`

```json
{"value":[2,3,1]}
```

## octave.sprank

**Structural rank**

Compute the maximum rank allowed by the positions of the nonzero entries.

GNU Octave 11.3.0 · [sprank](https://docs.octave.org/v11.3.0/Sparse-Linear-Algebra.html#index-sprank) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/dmperm.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Yes | Matrix supplied as rows and converted to sparse storage. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.sprank","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Result** · `structuredContent`

```json
{"value":3}
```

## octave.symbfact

**Symbolic Cholesky analysis**

Return factor counts, elimination tree height, parent indices and postorder for a symmetric pattern.

GNU Octave 11.3.0 · [symbfact](https://docs.octave.org/v11.3.0/Sparse-Linear-Algebra.html#index-symbfact) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/symbfact.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Yes | Matrix supplied as rows and converted to sparse storage. |

**Output** · `count number [1..∞]`, `height number`, `parent number [1..∞]`, `postorder number [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.symbfact","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Result** · `structuredContent`

```json
{"count":[2,2,1],"height":2,"parent":[3,3,0],"postorder":[1,2,3]}
```

## octave.spaugment

**Augmented sparse system**

Create the symmetric block system with scale times identity, S, transpose(S) and a zero block.

GNU Octave 11.3.0 · [spaugment](https://docs.octave.org/v11.3.0/Sparse-Linear-Algebra.html#index-spaugment) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/spaugment.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..32] [1..32]` | Yes | Matrix supplied as rows and converted to sparse storage. |
| `scale` | `number` | Yes | Positive diagonal scale. |

**Output** · `value number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.spaugment","arguments":{"S":[[1],[2]],"scale":1}}
```

**Result** · `structuredContent`

```json
{"value":[[1,0,1],[0,1,2],[1,2,0]]}
```

## octave.ichol

**Incomplete Cholesky factor**

Return the default lower incomplete Cholesky factor of a symmetric positive definite sparse matrix.

GNU Octave 11.3.0 · [ichol](https://docs.octave.org/v11.3.0/Iterative-Techniques.html#index-ichol) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/ichol.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Yes | Matrix supplied as rows and converted to sparse storage. |

**Output** · `L number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ichol","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Result** · `structuredContent`

```json
{"L":[[2,0,0],[0,1.7320508075688772,0],[0.5,0.5773502691896258,2.101586702153082]]}
```

## octave.ilu

**Incomplete LU decomposition**

Return default incomplete factors L,U for a square sparse matrix with nonzero pivots.

GNU Octave 11.3.0 · [ilu](https://docs.octave.org/v11.3.0/Iterative-Techniques.html#index-ilu) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/ilu.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `S` | `number [1..32] [1..32]` | Yes | Matrix supplied as rows and converted to sparse storage. |

**Output** · `L number [1..∞] [1..∞]`, `U number [1..∞] [1..∞]`

**Example** · `tools/call`

```json
{"name":"octave.ilu","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Result** · `structuredContent`

```json
{"L":[[1,0,0],[0,1,0],[0.25,0.3333333333333333,1]],"U":[[4,0,1],[0,3,1],[0,0,4.416666666666667]]}
```
