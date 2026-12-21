# Matrices creuses et structure des éléments non nuls

[Index](README.md) · [English](../en-US/sparse-matrices-and-sparsity-patterns.md)

[`spdiags`](#octavespdiags) · [`speye`](#octavespeye) · [`spones`](#octavespones) · [`full`](#octavefull) · [`spalloc`](#octavespalloc) · [`sparse`](#octavesparse) · [`issparse`](#octaveissparse) · [`nnz`](#octavennz) · [`nonzeros`](#octavenonzeros) · [`nzmax`](#octavenzmax) · [`spstats`](#octavespstats) · [`etree`](#octaveetree) · [`amd`](#octaveamd) · [`ccolamd`](#octaveccolamd) · [`colamd`](#octavecolamd) · [`colperm`](#octavecolperm) · [`csymamd`](#octavecsymamd) · [`dmperm`](#octavedmperm) · [`symamd`](#octavesymamd) · [`symrcm`](#octavesymrcm) · [`sprank`](#octavesprank) · [`symbfact`](#octavesymbfact) · [`spaugment`](#octavespaugment) · [`ichol`](#octaveichol) · [`ilu`](#octaveilu)

## octave.spdiags

**Extraire les diagonales creuses**

Renvoie les diagonales non nulles en colonnes et leurs décalages par rapport à la diagonale principale.

GNU Octave 11.3.0 · [spdiags](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-spdiags) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/spdiags.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..32] [1..32]` | Oui | Matrice fournie par lignes et convertie au format creux. |

**Sortie** · `diagonals number[][]`, `offsets number[]`

**Exemple** · `tools/call`

```json
{"name":"octave.spdiags","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Résultat** · `structuredContent`

```json
{"diagonals":[[1,0,4,0,0],[0,1,3,0,0],[0,0,5,1,1]],"offsets":[-2,-1,0,1,2]}
```

## octave.speye

**Identité creuse**

Construit une identité rectangulaire creuse et renvoie ses lignes en JSON.

GNU Octave 11.3.0 · [speye](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-speye) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/speye.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `r` | `integer [1..64]` | Oui | Nombre de lignes. |
| `c` | `integer [1..64]` | Oui | Nombre de colonnes. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.speye","arguments":{"r":2,"c":3}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0,0],[0,1,0]]}
```

## octave.spones

**Motif de la matrice creuse**

Remplace chaque entrée non nulle par un et conserve les zéros.

GNU Octave 11.3.0 · [spones](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-spones) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/spones.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Oui | Matrice fournie par lignes et convertie au format creux. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.spones","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0,1],[0,1,1],[1,1,1]]}
```

## octave.full

**Développer une matrice creuse**

Convertit la matrice stockée au format creux en lignes de matrice dense.

GNU Octave 11.3.0 · [full](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-full) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Oui | Matrice fournie par lignes et convertie au format creux. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.full","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[4,0,1],[0,3,1],[1,1,5]]}
```

## octave.spalloc

**Préallouer une matrice creuse**

Construit une matrice creuse vide avec capacité réservée. Seules les lignes de zéros sont renvoyées.

GNU Octave 11.3.0 · [spalloc](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-spalloc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/sparse.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `r` | `integer [1..64]` | Oui | Nombre de lignes. |
| `c` | `integer [1..64]` | Oui | Nombre de colonnes. |
| `capacity` | `integer [1..256]` | Oui | Nombre d’entrées non nulles réservées, au plus le nombre de cases. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.spalloc","arguments":{"r":2,"c":3,"capacity":2}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,0,0],[0,0,0]]}
```

## octave.sparse

**Convertir au format creux**

Convertit la matrice dense au format creux dans Octave. Le JSON contient toujours toutes les lignes.

GNU Octave 11.3.0 · [sparse](https://docs.octave.org/v11.3.0/Creating-Sparse-Matrices.html#index-sparse) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/sparse.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.sparse","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[2,0],[0,3]]}
```

## octave.issparse

**Vérifier le stockage creux**

Le fournisseur convertit les lignes au format creux avant la vérification. Cet appel renvoie donc vrai.

GNU Octave 11.3.0 · [issparse](https://docs.octave.org/v11.3.0/Information.html#index-issparse) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/sparse.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Oui | Matrice fournie par lignes et convertie au format creux. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.issparse","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.nnz

**Nombre de coefficients non nuls**

Compte les entrées différentes de zéro.

GNU Octave 11.3.0 · [nnz](https://docs.octave.org/v11.3.0/Information.html#index-nnz) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.nnz","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":2}
```

## octave.nonzeros

**Valeurs non nulles**

Recueille les valeurs non nulles par colonnes. Une matrice nulle donne un vecteur vide.

GNU Octave 11.3.0 · [nonzeros](https://docs.octave.org/v11.3.0/Information.html#index-nonzeros) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/nonzeros.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number[]`

**Exemple** · `tools/call`

```json
{"name":"octave.nonzeros","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[2,3]}
```

## octave.nzmax

**Capacité du stockage creux**

Renvoie le nombre de places réservées aux valeurs non nulles après conversion au format creux.

GNU Octave 11.3.0 · [nzmax](https://docs.octave.org/v11.3.0/Information.html#index-nzmax) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Oui | Matrice fournie par lignes et convertie au format creux. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.nzmax","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Résultat** · `structuredContent`

```json
{"value":7}
```

## octave.spstats

**Statistiques des entrées non nulles**

Calcule les effectifs, moyennes et variances par colonne sur les valeurs non nulles. Fournir au moins deux valeurs non nulles par colonne.

GNU Octave 11.3.0 · [spstats](https://docs.octave.org/v11.3.0/Information.html#index-spstats) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/spstats.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Oui | Matrice fournie par lignes et convertie au format creux. |

**Sortie** · `count number [1..∞]`, `mean number [1..∞]`, `variance number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.spstats","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Résultat** · `structuredContent`

```json
{"count":[2,2,3],"mean":[2.5,2,2.3333333333333335],"variance":[4.5,2,5.333333333333334]}
```

## octave.etree

**Arbre d’élimination**

Renvoie les indices des parents et le postordre pour un motif symétrique. Zéro indique une racine.

GNU Octave 11.3.0 · [etree](https://docs.octave.org/v11.3.0/Information.html#index-etree) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/colamd.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Oui | Matrice fournie par lignes et convertie au format creux. |

**Sortie** · `parent number [1..∞]`, `postorder number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.etree","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Résultat** · `structuredContent`

```json
{"parent":[3,3,0],"postorder":[1,2,3]}
```

## octave.amd

**Degré minimum approché**

Calcule une permutation à partir de 1 pour limiter le remplissage lors de la factorisation d’une matrice carrée.

GNU Octave 11.3.0 · [amd](https://docs.octave.org/v11.3.0/Mathematical-Considerations.html#index-amd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/amd.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Oui | Matrice fournie par lignes et convertie au format creux. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.amd","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[2,1,3]}
```

## octave.ccolamd

**Ordonnancement contraint des colonnes**

Renvoie la permutation de colonnes par degré minimum approché contraint avec les options par défaut et des indices à partir de 1.

GNU Octave 11.3.0 · [ccolamd](https://docs.octave.org/v11.3.0/Mathematical-Considerations.html#index-ccolamd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/ccolamd.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Oui | Matrice fournie par lignes et convertie au format creux. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ccolamd","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,2,3]}
```

## octave.colamd

**Degré minimum des colonnes**

Renvoie un ordre des colonnes par degré minimum approché, avec indices à partir de 1.

GNU Octave 11.3.0 · [colamd](https://docs.octave.org/v11.3.0/Mathematical-Considerations.html#index-colamd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/colamd.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Oui | Matrice fournie par lignes et convertie au format creux. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.colamd","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,3,2]}
```

## octave.colperm

**Classer les colonnes par remplissage**

Renvoie les indices de colonnes à partir de 1 par nombre croissant de valeurs non nulles.

GNU Octave 11.3.0 · [colperm](https://docs.octave.org/v11.3.0/Mathematical-Considerations.html#index-colperm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/colperm.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Oui | Matrice fournie par lignes et convertie au format creux. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.colperm","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,2,3]}
```

## octave.csymamd

**Ordre symétrique contraint**

Calcule une permutation symétrique contrainte par degré minimum avec les options par défaut pour un motif carré.

GNU Octave 11.3.0 · [csymamd](https://docs.octave.org/v11.3.0/Mathematical-Considerations.html#index-csymamd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/ccolamd.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Oui | Matrice fournie par lignes et convertie au format creux. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.csymamd","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,3,2]}
```

## octave.dmperm

**Décomposition de Dulmage-Mendelsohn**

Renvoie les permutations de lignes et colonnes p,q et les limites de blocs r,s, avec indices à partir de 1.

GNU Octave 11.3.0 · [dmperm](https://docs.octave.org/v11.3.0/Mathematical-Considerations.html#index-dmperm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/dmperm.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Oui | Matrice fournie par lignes et convertie au format creux. |

**Sortie** · `p number [1..∞]`, `q number [1..∞]`, `r number [1..∞]`, `s number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.dmperm","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Résultat** · `structuredContent`

```json
{"p":[1,2,3],"q":[1,2,3],"r":[1,4],"s":[1,4]}
```

## octave.symamd

**Degré minimum symétrique**

Renvoie une permutation à partir de 1 pour réduire le remplissage d’un motif symétrique.

GNU Octave 11.3.0 · [symamd](https://docs.octave.org/v11.3.0/Mathematical-Considerations.html#index-symamd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/colamd.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Oui | Matrice fournie par lignes et convertie au format creux. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.symamd","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,3,2]}
```

## octave.symrcm

**Cuthill-McKee inversé**

Renvoie une permutation à partir de 1 pour réduire la largeur de bande d’un motif carré symétrique.

GNU Octave 11.3.0 · [symrcm](https://docs.octave.org/v11.3.0/Mathematical-Considerations.html#index-symrcm) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/symrcm.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Oui | Matrice fournie par lignes et convertie au format creux. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.symrcm","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[2,3,1]}
```

## octave.sprank

**Rang structurel**

Calcule le rang maximal permis par les positions des valeurs non nulles.

GNU Octave 11.3.0 · [sprank](https://docs.octave.org/v11.3.0/Sparse-Linear-Algebra.html#index-sprank) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/dmperm.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Oui | Matrice fournie par lignes et convertie au format creux. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.sprank","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Résultat** · `structuredContent`

```json
{"value":3}
```

## octave.symbfact

**Analyse symbolique de Cholesky**

Renvoie les effectifs du facteur, la hauteur de l’arbre d’élimination, les parents et le postordre pour un motif symétrique.

GNU Octave 11.3.0 · [symbfact](https://docs.octave.org/v11.3.0/Sparse-Linear-Algebra.html#index-symbfact) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/symbfact.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Oui | Matrice fournie par lignes et convertie au format creux. |

**Sortie** · `count number [1..∞]`, `height number`, `parent number [1..∞]`, `postorder number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.symbfact","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Résultat** · `structuredContent`

```json
{"count":[2,2,1],"height":2,"parent":[3,3,0],"postorder":[1,2,3]}
```

## octave.spaugment

**Système creux augmenté**

Construit le système symétrique par blocs composé de l’identité mise à l’échelle, de S, de sa transposée et d’un bloc nul.

GNU Octave 11.3.0 · [spaugment](https://docs.octave.org/v11.3.0/Sparse-Linear-Algebra.html#index-spaugment) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/spaugment.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..32] [1..32]` | Oui | Matrice fournie par lignes et convertie au format creux. |
| `scale` | `number` | Oui | Échelle diagonale strictement positive. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.spaugment","arguments":{"S":[[1],[2]],"scale":1}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0,1],[0,1,2],[1,2,0]]}
```

## octave.ichol

**Cholesky incomplet**

Renvoie le facteur inférieur de Cholesky incomplet par défaut d’une matrice creuse symétrique définie positive.

GNU Octave 11.3.0 · [ichol](https://docs.octave.org/v11.3.0/Iterative-Techniques.html#index-ichol) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/ichol.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Oui | Matrice fournie par lignes et convertie au format creux. |

**Sortie** · `L number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ichol","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Résultat** · `structuredContent`

```json
{"L":[[2,0,0],[0,1.7320508075688772,0],[0.5,0.5773502691896258,2.101586702153082]]}
```

## octave.ilu

**Décomposition LU incomplète**

Renvoie les facteurs incomplets L,U par défaut pour une matrice creuse carrée à pivots non nuls.

GNU Octave 11.3.0 · [ilu](https://docs.octave.org/v11.3.0/Iterative-Techniques.html#index-ilu) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/sparse/ilu.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..32] [1..32]` | Oui | Matrice fournie par lignes et convertie au format creux. |

**Sortie** · `L number [1..∞] [1..∞]`, `U number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ilu","arguments":{"S":[[4,0,1],[0,3,1],[1,1,5]]}}
```

**Résultat** · `structuredContent`

```json
{"L":[[1,0,0],[0,1,0],[0.25,0.3333333333333333,1]],"U":[[4,0,1],[0,3,1],[0,0,4.416666666666667]]}
```
