# Factorisations et mises à jour

[Index](README.md) · [English](../en-US/factorizations-and-updates.md)

[`chol`](#octavechol) · [`cholinv`](#octavecholinv) · [`chol2inv`](#octavechol2inv) · [`cholupdate`](#octavecholupdate) · [`cholinsert`](#octavecholinsert) · [`choldelete`](#octavecholdelete) · [`cholshift`](#octavecholshift) · [`hess`](#octavehess) · [`lu`](#octavelu) · [`luupdate`](#octaveluupdate) · [`qr`](#octaveqr) · [`qrupdate`](#octaveqrupdate) · [`qrinsert`](#octaveqrinsert) · [`qrdelete`](#octaveqrdelete) · [`qrshift`](#octaveqrshift) · [`qz`](#octaveqz) · [`qzhess`](#octaveqzhess) · [`schur`](#octaveschur) · [`rsf2csf`](#octaversf2csf) · [`ordschur`](#octaveordschur) · [`ordqz`](#octaveordqz) · [`ordeig`](#octaveordeig) · [`subspace`](#octavesubspace) · [`svd`](#octavesvd) · [`housh`](#octavehoush) · [`krylov`](#octavekrylov)

## octave.chol

**Facteur de Cholesky**

Renvoie R triangulaire supérieur tel que transpose(R) R = A pour A symétrique définie positive.

GNU Octave 11.3.0 · [chol](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-chol) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/chol.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `R number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.chol","arguments":{"A":[[4,2],[2,5]]}}
```

**Résultat** · `structuredContent`

```json
{"R":[[2,1],[0,2]]}
```

## octave.cholinv

**Inverse par Cholesky**

Inverse une matrice symétrique définie positive par factorisation de Cholesky.

GNU Octave 11.3.0 · [cholinv](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-cholinv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/chol.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.cholinv","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0.4999999999999999,0],[0,0.3333333333333334]]}
```

## octave.chol2inv

**Inverse à partir du facteur**

Calcule l’inverse de transpose(U) U à partir du facteur triangulaire supérieur non singulier.

GNU Octave 11.3.0 · [chol2inv](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-chol2inv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/chol.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `U` | `number [1..64] [1..64]` | Oui | Facteur de Cholesky triangulaire supérieur. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.chol2inv","arguments":{"U":[[2,1],[0,2]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0.3125,-0.125],[-0.125,0.25]]}
```

## octave.cholupdate

**Mise à jour de Cholesky**

Ajoute (+) ou retranche (-) le produit de u par sa transposée à la matrice factorisée. Le résultat doit rester défini positif.

GNU Octave 11.3.0 · [cholupdate](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-cholupdate) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/chol.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `U` | `number [1..64] [1..64]` | Oui | Facteur de Cholesky triangulaire supérieur. |
| `u` | `number [1..64]` | Oui | Vecteur de mise à jour gauche. |
| `operation` | `string` | Oui | Choisir + pour ajouter ou - pour retrancher. `+`, `-` |

**Sortie** · `R number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.cholupdate","arguments":{"U":[[2,1],[0,2]],"u":[1,1],"operation":"+"}}
```

**Résultat** · `structuredContent`

```json
{"R":[[2.23606797749979,1.3416407864998738],[0,2.04939015319192]]}
```

## octave.cholinsert

**Insertion de Cholesky**

Insère x à la ligne et à la colonne p de la matrice initiale. Fournir une composante de plus que l’ordre de U en conservant la positivité définie.

GNU Octave 11.3.0 · [cholinsert](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-cholinsert) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/chol.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `U` | `number [1..64] [1..64]` | Oui | Facteur de Cholesky triangulaire supérieur. |
| `p` | `integer [1..64]` | Oui | Indice de colonne. |
| `x` | `number [1..64]` | Oui | Vecteur d’entrée. |

**Sortie** · `R number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.cholinsert","arguments":{"U":[[2,1],[0,2]],"p":1,"x":[1,0,0]}}
```

**Résultat** · `structuredContent`

```json
{"R":[[1,0,0],[0,-2,-1],[0,0,-2]]}
```

## octave.choldelete

**Suppression de Cholesky**

Supprime la ligne et la colonne p de la matrice initiale et renvoie le facteur actualisé.

GNU Octave 11.3.0 · [choldelete](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-choldelete) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/chol.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `U` | `number [2..64] [2..64]` | Oui | Facteur de Cholesky triangulaire supérieur. |
| `p` | `integer [1..64]` | Oui | Indice de colonne. |

**Sortie** · `R number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.choldelete","arguments":{"U":[[2,1],[0,2]],"p":1}}
```

**Résultat** · `structuredContent`

```json
{"R":[[2.23606797749979]]}
```

## octave.cholshift

**Décalage de Cholesky**

Déplace la ligne et la colonne p de la matrice initiale vers q et actualise le facteur de Cholesky.

GNU Octave 11.3.0 · [cholshift](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-cholshift) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/chol.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `U` | `number [1..64] [1..64]` | Oui | Facteur de Cholesky triangulaire supérieur. |
| `p` | `integer [1..64]` | Oui | Indice de colonne. |
| `q` | `integer [1..64]` | Oui | Indice de colonne de destination. |

**Sortie** · `R number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.cholshift","arguments":{"U":[[2,1],[0,2]],"p":1,"q":2}}
```

**Résultat** · `structuredContent`

```json
{"R":[[2.23606797749979,0.8944271909999159],[0,-1.7888543819998317]]}
```

## octave.hess

**Réduction de Hessenberg**

Renvoie P orthogonale et H de Hessenberg supérieure avec A = P H transpose(P) pour A carrée.

GNU Octave 11.3.0 · [hess](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-hess) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/hess.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `P number [1..∞] [1..∞]`, `H number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.hess","arguments":{"A":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"P":[[1,0],[0,1]],"H":[[1,2],[3,4]]}
```

## octave.lu

**Factorisation LU pivotée**

Renvoie les facteurs de P A = L U. P représente la permutation des lignes.

GNU Octave 11.3.0 · [lu](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-lu) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/lu.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `L number [1..∞] [1..∞]`, `U number [1..∞] [1..∞]`, `P number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.lu","arguments":{"A":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"L":[[1,0],[0.3333333333333333,1]],"U":[[3,4],[0,0.6666666666666667]],"P":[[0,1],[1,0]]}
```

## octave.luupdate

**Actualiser les facteurs LU**

Renvoie les facteurs de L U + u transpose(v) sans pivotement. Utiliser une mise à jour bien conditionnée.

GNU Octave 11.3.0 · [luupdate](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-luupdate) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/lu.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `L` | `number [1..32] [1..32]` | Oui | Facteur triangulaire inférieur. |
| `U` | `number [1..32] [1..32]` | Oui | Facteur triangulaire supérieur. |
| `u` | `number [1..32]` | Oui | Vecteur de mise à jour gauche. |
| `v` | `number [1..32]` | Oui | Vecteur de mise à jour droit. |

**Sortie** · `L number [1..∞] [1..∞]`, `U number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.luupdate","arguments":{"L":[[1,0],[1,1]],"U":[[2,1],[0,2]],"u":[1,1],"v":[1,2]}}
```

**Résultat** · `structuredContent`

```json
{"L":[[1,0],[1,1]],"U":[[3,3],[0,2]]}
```

## octave.qr

**Factorisation QR**

Renvoie Q orthogonale et R trapézoïdale supérieure telles que A = Q R.

GNU Octave 11.3.0 · [qr](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-qr) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/qr.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `Q number [1..∞] [1..∞]`, `R number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.qr","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"Q":[[1,0],[0,1]],"R":[[2,0],[0,3]]}
```

## octave.qrupdate

**Actualiser les facteurs QR**

Calcule les facteurs QR de Q R + u transpose(v).

GNU Octave 11.3.0 · [qrupdate](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-qrupdate) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/qr.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `Q` | `number [1..32] [1..32]` | Oui | Facteur orthogonal. |
| `R` | `number [1..32] [1..32]` | Oui | Facteur triangulaire ou trapézoïdal supérieur. |
| `u` | `number [1..32]` | Oui | Vecteur de mise à jour gauche. |
| `v` | `number [1..32]` | Oui | Vecteur de mise à jour droit. |

**Sortie** · `Q number [1..∞] [1..∞]`, `R number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.qrupdate","arguments":{"Q":[[1,0],[0,1]],"R":[[2,1],[0,3]],"u":[1,1],"v":[1,2]}}
```

**Résultat** · `structuredContent`

```json
{"Q":[[0.9486832980505137,-0.3162277660168379],[0.3162277660168379,0.9486832980505137]],"R":[[3.162277660168379,4.42718872423573],[0,3.7947331922020546]]}
```

## octave.qrinsert

**Insérer une colonne dans QR**

Insère le vecteur x à la colonne p de Q R et renvoie les facteurs actualisés.

GNU Octave 11.3.0 · [qrinsert](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-qrinsert) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/qr.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `Q` | `number [1..32] [1..32]` | Oui | Facteur orthogonal. |
| `R` | `number [1..32] [1..32]` | Oui | Facteur triangulaire ou trapézoïdal supérieur. |
| `p` | `integer [1..33]` | Oui | Indice de colonne. |
| `x` | `number [1..32]` | Oui | Vecteur d’entrée. |

**Sortie** · `Q number [1..∞] [1..∞]`, `R number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.qrinsert","arguments":{"Q":[[1,0],[0,1]],"R":[[2,1],[0,3]],"p":1,"x":[1,2]}}
```

**Résultat** · `structuredContent`

```json
{"Q":[[0.4472135954999579,-0.8944271909999159],[0.8944271909999159,0.4472135954999579]],"R":[[2.23606797749979,0.8944271909999159,3.1304951684997055],[0,-1.7888543819998317,0.447213595499958]]}
```

## octave.qrdelete

**Supprimer une colonne dans QR**

Retire la colonne p de Q R et renvoie les facteurs actualisés.

GNU Octave 11.3.0 · [qrdelete](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-qrdelete) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/qr.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `Q` | `number [1..32] [1..32]` | Oui | Facteur orthogonal. |
| `R` | `number [2..32] [2..32]` | Oui | Facteur triangulaire ou trapézoïdal supérieur. |
| `p` | `integer [1..32]` | Oui | Indice de colonne. |

**Sortie** · `Q number [1..∞] [1..∞]`, `R number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.qrdelete","arguments":{"Q":[[1,0],[0,1]],"R":[[2,1],[0,3]],"p":1}}
```

**Résultat** · `structuredContent`

```json
{"Q":[[0.31622776601683794,-0.9486832980505138],[0.9486832980505138,0.31622776601683794]],"R":[[3.1622776601683795],[0]]}
```

## octave.qrshift

**Décaler une colonne dans QR**

Déplace la colonne p de Q R vers q et actualise les facteurs.

GNU Octave 11.3.0 · [qrshift](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-qrshift) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/qr.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `Q` | `number [1..32] [1..32]` | Oui | Facteur orthogonal. |
| `R` | `number [1..32] [1..32]` | Oui | Facteur triangulaire ou trapézoïdal supérieur. |
| `p` | `integer [1..32]` | Oui | Indice de colonne. |
| `q` | `integer [1..32]` | Oui | Indice de colonne de destination. |

**Sortie** · `Q number [1..∞] [1..∞]`, `R number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.qrshift","arguments":{"Q":[[1,0],[0,1]],"R":[[2,1],[0,3]],"p":1,"q":2}}
```

**Résultat** · `structuredContent`

```json
{"Q":[[0.31622776601683794,-0.9486832980505138],[0.9486832980505138,0.31622776601683794]],"R":[[3.1622776601683795,0.6324555320336759],[0,-1.8973665961010275]]}
```

## octave.qz

**Décomposition de Schur généralisée**

Pour deux matrices carrées de même ordre renvoie les facteurs complexes AA = Q A Z et BB = Q B Z.

GNU Octave 11.3.0 · [qz](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-qz) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/qz.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..24] [1..24]` | Oui | Matrice réelle d’entrée. |
| `B` | `number [1..24] [1..24]` | Oui | Deuxième matrice réelle. |

**Sortie** · `AA { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`, `BB { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`, `Q { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`, `Z { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.qz","arguments":{"A":[[2,0],[0,3]],"B":[[1,0],[0,1]]}}
```

**Résultat** · `structuredContent`

```json
{"AA":{"real":[[2,0],[0,3]],"imag":[[0,0],[0,0]]},"BB":{"real":[[1,0],[0,1]],"imag":[[0,0],[0,0]]},"Q":{"real":[[1,0],[0,1]],"imag":[[0,0],[0,0]]},"Z":{"real":[[1,0],[0,1]],"imag":[[0,0],[0,0]]}}
```

## octave.qzhess

**Réduction de Hessenberg généralisée**

Réduit deux matrices carrées de même taille aux formes de Hessenberg supérieure et triangulaire supérieure.

GNU Octave 11.3.0 · [qzhess](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-qzhess) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/qzhess.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..24] [1..24]` | Oui | Matrice réelle d’entrée. |
| `B` | `number [1..24] [1..24]` | Oui | Deuxième matrice réelle. |

**Sortie** · `AA number [1..∞] [1..∞]`, `BB number [1..∞] [1..∞]`, `Q number [1..∞] [1..∞]`, `Z number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.qzhess","arguments":{"A":[[2,0],[0,3]],"B":[[1,0],[0,1]]}}
```

**Résultat** · `structuredContent`

```json
{"AA":[[2,0],[0,3]],"BB":[[1,0],[0,1]],"Q":[[1,0],[0,1]],"Z":[[1,0],[0,1]]}
```

## octave.schur

**Décomposition de Schur réelle**

Renvoie U orthogonale et T quasi triangulaire telles que A = U T transpose(U).

GNU Octave 11.3.0 · [schur](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-schur) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/schur.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `U number [1..∞] [1..∞]`, `T number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.schur","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"U":[[1,0],[0,1]],"T":[[2,0],[0,3]]}
```

## octave.rsf2csf

**Conversion de Schur complexe**

Transforme la factorisation de Schur réelle Q,S en facteur unitaire complexe et forme triangulaire.

GNU Octave 11.3.0 · [rsf2csf](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-rsf2csf) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/schur.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `Q` | `number [1..24] [1..24]` | Oui | Facteur orthogonal. |
| `S` | `number [1..24] [1..24]` | Oui | Forme de Schur réelle quasi triangulaire. |

**Sortie** · `U { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`, `T { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.rsf2csf","arguments":{"Q":[[1,0],[0,1]],"S":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"U":{"real":[[1,0],[0,1]],"imag":[[0,0],[0,0]]},"T":{"real":[[2,0],[0,3]],"imag":[[0,0],[0,0]]}}
```

## octave.ordschur

**Réordonner les blocs de Schur**

Réordonne la forme de Schur réelle pour placer les valeurs propres sélectionnées en tête.

GNU Octave 11.3.0 · [ordschur](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-ordschur) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/ordschur.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `Q` | `number [1..32] [1..32]` | Oui | Facteur orthogonal. |
| `S` | `number [1..32] [1..32]` | Oui | Forme de Schur réelle quasi triangulaire. |
| `select` | `number [1..32]` | Oui | Un 0 ou 1 par valeur propre. Sélectionner les deux éléments de chaque paire conjuguée. |

**Sortie** · `U number [1..∞] [1..∞]`, `S number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ordschur","arguments":{"Q":[[1,0],[0,1]],"S":[[2,0],[0,3]],"select":[0,1]}}
```

**Résultat** · `structuredContent`

```json
{"U":[[0,-1],[1,0]],"S":[[3,0],[0,2]]}
```

## octave.ordqz

**Réordonner les blocs QZ**

Réordonne une factorisation de Schur généralisée réelle et place les valeurs propres sélectionnées dans le premier bloc.

GNU Octave 11.3.0 · [ordqz](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-ordqz) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/ordqz.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..24] [1..24]` | Oui | Premier facteur quasi triangulaire. |
| `B` | `number [1..24] [1..24]` | Oui | Second facteur triangulaire. |
| `Q` | `number [1..24] [1..24]` | Oui | Facteur orthogonal. |
| `Z` | `number [1..24] [1..24]` | Oui | Facteur orthogonal droit. |
| `select` | `number [1..24]` | Oui | Un 0 ou 1 par valeur propre. Sélectionner les deux éléments de chaque paire conjuguée. |

**Sortie** · `AA number [1..∞] [1..∞]`, `BB number [1..∞] [1..∞]`, `Q number [1..∞] [1..∞]`, `Z number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ordqz","arguments":{"A":[[2,0],[0,3]],"B":[[1,0],[0,1]],"Q":[[1,0],[0,1]],"Z":[[1,0],[0,1]],"select":[0,1]}}
```

**Résultat** · `structuredContent`

```json
{"AA":[[3,0],[0,2]],"BB":[[1,0],[0,1]],"Q":[[0,-1],[1,0]],"Z":[[0,1],[-1,0]]}
```

## octave.ordeig

**Valeurs propres en ordre de Schur**

Extrait les valeurs propres dans l’ordre des blocs d’une matrice de Schur réelle.

GNU Octave 11.3.0 · [ordeig](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-ordeig) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/ordeig.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `S` | `number [1..64] [1..64]` | Oui | Forme de Schur réelle quasi triangulaire. |

**Sortie** · `value { real number [1..∞], imag number [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.ordeig","arguments":{"S":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":{"real":[2,3],"imag":[0,0]}}
```

## octave.subspace

**Angle entre sous-espaces**

Renvoie en radians le plus grand angle principal entre deux espaces colonnes de même dimension ambiante.

GNU Octave 11.3.0 · [subspace](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-subspace) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/subspace.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |
| `B` | `number [1..64] [1..64]` | Oui | Deuxième matrice réelle. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.subspace","arguments":{"A":[[1],[0]],"B":[[0],[1]]}}
```

**Résultat** · `structuredContent`

```json
{"value":1.5707963267948966}
```

## octave.svd

**Valeurs singulières**

Renvoie les valeurs singulières par ordre décroissant. Utiliser matrix_decompose pour les matrices de la factorisation.

GNU Octave 11.3.0 · [svd](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-svd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/svd.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice réelle d’entrée. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.svd","arguments":{"A":[[2,0],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[2.9999999999999996,2.0000000000000004]}
```

## octave.housh

**Réflexion de Householder**

Renvoie le vecteur et le coefficient de réflexion vers la coordonnée p ainsi qu’un indicateur de vecteur nul.

GNU Octave 11.3.0 · [housh](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-housh) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/housh.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..64]` | Oui | Vecteur d’entrée. |
| `p` | `integer [1..64]` | Oui | Coordonnée cible à partir de 1. |
| `threshold` | `number` | Oui | Seuil de nullité positif ou nul, généralement 0. |

**Sortie** · `v number [1..∞]`, `beta number`, `zero boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.housh","arguments":{"x":[3,4],"p":1,"threshold":0}}
```

**Résultat** · `structuredContent`

```json
{"v":[2,1],"beta":0.4,"zero":false}
```

## octave.krylov

**Base de Krylov**

Construit une base U du sous-espace de Krylov de A carrée et du vecteur initial v. Renvoie le facteur de Hessenberg H et la dimension nu.

GNU Octave 11.3.0 · [krylov](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-krylov) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/krylov.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..32] [1..32]` | Oui | Matrice réelle d’entrée. |
| `v` | `number [1..32]` | Oui | Vecteur initial non nul. |
| `k` | `integer [1..32]` | Oui | Nombre maximal d’étapes. |

**Sortie** · `U number[][]`, `H number[][]`, `nu number`

**Exemple** · `tools/call`

```json
{"name":"octave.krylov","arguments":{"A":[[2,1],[1,2]],"v":[1,2],"k":2}}
```

**Résultat** · `structuredContent`

```json
{"U":[[-0.44721359549995787,0.8944271909999159],[-0.8944271909999159,-0.447213595499958]],"H":[[2.8,-0.5999999999999999],[-0.5999999999999996,1.1999999999999997]],"nu":2}
```
