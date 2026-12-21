# Interfaces de calcul

[Index](README.md) · [English](../en-US/solver-interfaces.md)

[`solve_linear`](#octavesolve_linear) · [`det`](#octavedet) · [`matrix_decompose`](#octavematrix_decompose) · [`eigenvalues`](#octaveeigenvalues) · [`polynomial_roots`](#octavepolynomial_roots) · [`fft`](#octavefft) · [`interpolate`](#octaveinterpolate) · [`find_root`](#octavefind_root) · [`solve_nonlinear`](#octavesolve_nonlinear) · [`minimize`](#octaveminimize) · [`integrate`](#octaveintegrate) · [`solve_ode`](#octavesolve_ode) · [`info`](#octaveinfo)

## octave.solve_linear

**Résoudre un système linéaire**

Résout A*x = b pour une matrice réelle carrée inversible. Renvoie le vecteur x en JSON.

GNU Octave 11.3.0 · [linsolve](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-linsolve) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/linear-algebra/linsolve.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..∞] [1..∞]` | Oui | Matrice carrée, un tableau par ligne. |
| `b` | `number [1..∞]` | Oui | Second membre, une valeur par ligne. |

**Sortie** · `x number [1..∞]`

La réponse textuelle historique conserve le vecteur solution à plat.

**Exemple** · `tools/call`

```json
{"name":"octave.solve_linear","arguments":{"A":[[3,1],[2,4]],"b":[9,16]}}
```

**Résultat** · `structuredContent`

```json
{"x":[2,3]}
```

## octave.det

**Calculer un déterminant**

Calcule le déterminant d’une matrice réelle carrée. Le champ value contient le résultat.

GNU Octave 11.3.0 · [det](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-det) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/det.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..∞] [1..∞]` | Oui | Tableau non vide de lignes de nombres réels finis. Chaque ligne doit contenir autant de valeurs que la matrice a de lignes. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.det","arguments":{"A":[[4,1],[1,3]]}}
```

**Résultat** · `structuredContent`

```json
{"value":11}
```

## octave.matrix_decompose

**Décomposer une matrice**

Décompose une matrice réelle. SVD renvoie U,S,V avec A=U*S*V'. QR renvoie Q,R avec A=Q*R. LU renvoie L,U,P avec P*A=L*U.

GNU Octave 11.3.0 · [svd](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-svd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/svd.cc)) · [qr](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-qr) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/qr.cc)) · [lu](https://docs.octave.org/v11.3.0/Matrix-Factorizations.html#index-lu) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/lu.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..128] [1..128]` | Oui | Tableau de lignes réelles de même longueur. |
| `method` | `string` | Oui | Choisir svd, qr ou lu. `svd`, `qr`, `lu` |

**Sortie** · `U number [1..∞] [1..∞]`, `S number [1..∞] [1..∞]`, `V number [1..∞] [1..∞]` ou `Q number [1..∞] [1..∞]`, `R number [1..∞] [1..∞]` ou `L number [1..∞] [1..∞]`, `U number [1..∞] [1..∞]`, `P number [1..∞] [1..∞]`

SVD → U, S, V · QR → Q, R · LU → L, U, P

**Exemple** · `tools/call`

```json
{"name":"octave.matrix_decompose","arguments":{"A":[[1,2],[4,3]],"method":"svd"}}
```

**Résultat** · `structuredContent`

```json
{"U":[[-0.38268343236509,-0.923879532511287],[-0.923879532511287,0.38268343236508984]],"S":[[5.39834563766817,0],[0,0.92620968266859]],"V":[[-0.7554539549957063,0.655201741360129],[-0.655201741360129,-0.7554539549957063]]}
```

## octave.eigenvalues

**Calculer les valeurs et vecteurs propres**

Renvoie les valeurs propres dans values et les colonnes correspondantes dans vectors. Chaque objet sépare real et imag. L’ordre est libre.

GNU Octave 11.3.0 · [eig](https://docs.octave.org/v11.3.0/Basic-Matrix-Functions.html#index-eig) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/eig.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..128] [1..128]` | Oui | Matrice réelle carrée, un tableau par ligne. |

**Sortie** · `values { real number [1..∞], imag number [1..∞] }`, `vectors { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.eigenvalues","arguments":{"A":[[2,1],[0,3]]}}
```

**Résultat** · `structuredContent`

```json
{"values":{"real":[2,3],"imag":[0,0]},"vectors":{"real":[[1,0.7071067811865475],[0,0.7071067811865475]],"imag":[[0,0],[0,0]]}}
```

## octave.polynomial_roots

**Calculer les racines d’un polynôme**

Renvoie toutes les racines dans roots.real et roots.imag, associées par indice. Leur ordre est libre.

GNU Octave 11.3.0 · [roots](https://docs.octave.org/v11.3.0/Finding-Roots.html#index-roots) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/polynomial/roots.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `coefficients` | `number [2..129]` | Oui | Puissances décroissantes, zéros compris. Le premier coefficient doit être non nul. |

**Sortie** · `roots { real number [1..∞], imag number [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.polynomial_roots","arguments":{"coefficients":[1,0,1]}}
```

**Résultat** · `structuredContent`

```json
{"roots":{"real":[0,0],"imag":[1,-1]}}
```

## octave.fft

**Calculer une transformée de Fourier**

Transforme un vecteur avec fft ou ifft. Renvoie real et imag dans l’ordre fréquentiel d’Octave.

GNU Octave 11.3.0 · [fft](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-fft) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/fft.cc)) · [ifft](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-ifft) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/fft.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `real` | `number [1..∞]` | Oui | Parties réelles du vecteur d’entrée. |
| `imag` | `number [1..∞]` | Non | Parties imaginaires de même longueur. Nulles par défaut. |
| `inverse` | `boolean` | Non | Appliquer la transformée inverse si vrai. |

**Sortie** · `real number [1..∞]`, `imag number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.fft","arguments":{"real":[1,2,3,4]}}
```

**Résultat** · `structuredContent`

```json
{"real":[10,-2,-2,-2],"imag":[0,2,0,-2]}
```

## octave.interpolate

**Interpoler des mesures**

Interpole des données 1D ou une grille 2D à l’intérieur du domaine échantillonné. Renvoie le tableau values.

GNU Octave 11.3.0 · [interp1](https://docs.octave.org/v11.3.0/One_002ddimensional-Interpolation.html#index-interp1) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/interp1.m)) · [interp2](https://docs.octave.org/v11.3.0/Multi_002ddimensional-Interpolation.html#index-interp2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/interp2.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [2..∞]` | Oui | Abscisses strictement croissantes. |
| `y` | `number [2..∞]` | Oui | Valeurs en 1D ou ordonnées strictement croissantes de la grille 2D. |
| `z` | `number [1..∞] [1..∞]` | Non | En 2D, lignes selon y et colonnes selon x. Fournir également yq. |
| `xq` | `number [1..∞]` | Oui | Abscisses demandées dans le domaine. |
| `yq` | `number [1..∞]` | Non | En 2D, une ordonnée par valeur de xq. |
| `method` | `string` | Non | Méthode d’interpolation, linéaire par défaut. `linear`, `nearest`, `pchip`, `spline` |

Paramètres à fournir ensemble · `z`, `yq`.

**Sortie** · `values number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.interpolate","arguments":{"x":[0,1,2],"y":[0,1],"z":[[0,2,4],[3,5,7]],"xq":[0.25,1.5],"yq":[0.5,1],"method":"linear"}}
```

**Résultat** · `structuredContent`

```json
{"values":[2,6]}
```

## octave.find_root

**Chercher une racine réelle**

Cherche un zéro d’une fonction scalaire continue avec fzero. Renvoie x, fx et info.

GNU Octave 11.3.0 · [fzero](https://docs.octave.org/v11.3.0/Solvers.html#index-fzero) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/fzero.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Oui | Expression en x, par exemple x^2-2. |
| `bracket` | `number [2..2]` | Oui | Deux bornes croissantes où la fonction change de signe ou s’annule. |

**Sortie** · `x number`, `fx number`, `info integer`

**Exemple** · `tools/call`

```json
{"name":"octave.find_root","arguments":{"expression":"x^2-2","bracket":[0,2]}}
```

**Résultat** · `structuredContent`

```json
{"x":1.414213562373095,"fx":-4.440892098500626e-16,"info":1}
```

## octave.solve_nonlinear

**Résoudre un système non linéaire**

Résout F(x) = 0 avec fsolve à partir d’un point initial. Renvoie x, la norme du résidu et le code de sortie info.

GNU Octave 11.3.0 · [fsolve](https://docs.octave.org/v11.3.0/Solvers.html#index-fsolve) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/fsolve.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `equations` | `string [1..512] [1..64]` | Oui | Une expression par inconnue, chacune égale à zéro. Utiliser x1, x2, etc., par exemple x1^2+x2^2-5. |
| `x0` | `number [1..64]` | Oui | Valeurs initiales dans l’ordre des variables. |

**Sortie** · `x number [1..∞]`, `residual number`, `info integer`

**Exemple** · `tools/call`

```json
{"name":"octave.solve_nonlinear","arguments":{"equations":["x1^2+x2^2-5","x1-x2+1"],"x0":[0.9,1.9]}}
```

**Résultat** · `structuredContent`

```json
{"x":[1.000000000006033,2.000000000006033],"residual":3.6197711494878604e-11,"info":1}
```

## octave.minimize

**Minimiser une fonction**

Minimise une fonction scalaire avec fminbnd sur un intervalle ou fminunc depuis x0. Renvoie x, value et info. Le minimum peut être local.

GNU Octave 11.3.0 · [fminbnd](https://docs.octave.org/v11.3.0/Minimizers.html#index-fminbnd) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/fminbnd.m)) · [fminunc](https://docs.octave.org/v11.3.0/Minimizers.html#index-fminunc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/optimization/fminunc.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Oui | Utiliser x avec bounds ou x1, x2, etc., avec x0. |
| `bounds` | `number [2..2]` | Non | Deux bornes croissantes pour x. Omettre x0. |
| `x0` | `number [1..64]` | Non | Point de départ de la minimisation sans contrainte. Omettre bounds. |

Indiquer exactement un des paramètres `bounds`, `x0`.

**Sortie** · `x number / number [1..∞]`, `value number`, `info integer`

**Exemple** · `tools/call`

```json
{"name":"octave.minimize","arguments":{"expression":"(x1-1)^2+(x2-2)^2","x0":[0,0]}}
```

**Résultat** · `structuredContent`

```json
{"x":[1.000000003290429,1.9999999815083775],"value":3.5276702430577736e-16,"info":1}
```

## octave.integrate

**Intégrer une fonction**

Intègre une fonction réelle sur un intervalle fini avec quadgk. Renvoie value et error_estimate.

GNU Octave 11.3.0 · [quadgk](https://docs.octave.org/v11.3.0/Functions-of-One-Variable.html#index-quadgk) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/quadgk.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `expression` | `string [1..512]` | Oui | Fonction à intégrer en x, par exemple sin(x). |
| `a` | `number` | Oui | Borne inférieure. |
| `b` | `number` | Oui | Borne supérieure. |

**Sortie** · `value number`, `error_estimate number`

**Exemple** · `tools/call`

```json
{"name":"octave.integrate","arguments":{"expression":"sin(x)","a":0,"b":3.141592653589793}}
```

**Résultat** · `structuredContent`

```json
{"value":1.9999999999999998,"error_estimate":1.3991715772099234e-13}
```

## octave.solve_ode

**Résoudre une équation différentielle**

Résout y'=f(t,y). Renvoie t et y, une ligne par instant demandé. Le total des instants et des valeurs d’état est limité à 4 096.

GNU Octave 11.3.0 · [ode45](https://docs.octave.org/v11.3.0/Matlab_002dcompatible-solvers.html#index-ode45) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/ode/ode45.m)) · [ode15s](https://docs.octave.org/v11.3.0/Matlab_002dcompatible-solvers.html#index-ode15s) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/ode/ode15s.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `derivatives` | `string [1..512] [1..64]` | Oui | Un second membre par composante en t, y1, y2, etc. Pour un oscillateur utiliser ["y2","-y1"]. |
| `times` | `number [2..2048]` | Oui | Instants strictement croissants, en commençant par l’instant initial. |
| `y0` | `number [1..64]` | Oui | État initial dans l’ordre des dérivées. |
| `method` | `string` | Non | Choisir ode45 pour le cas général ou ode15s pour un problème raide. `ode45`, `ode15s` |

**Sortie** · `t number [1..∞]`, `y number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.solve_ode","arguments":{"derivatives":["-y1"],"y0":[1],"times":[0,0.5,1],"method":"ode45"}}
```

**Résultat** · `structuredContent`

```json
{"t":[0,0.5,1],"y":[[1],[0.6065306601512218],[0.3678794421599676]]}
```

## octave.info

**Identifier GNU Octave**

Renvoie la version d’Octave embarquée ainsi que le nom et la version des paquets locaux.

GNU Octave 11.3.0 · [version](https://docs.octave.org/v11.3.0/System-Information.html#index-version) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/miscellaneous/version.m)) · [pkg](https://docs.octave.org/v11.3.0/Packages.html#index-pkg) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/pkg/pkg.m))

Aucun paramètre.

**Sortie** · `version string`, `packages { name string, version string }[]`

**Exemple** · `tools/call`

```json
{"name":"octave.info","arguments":{}}
```

**Résultat** · `structuredContent`

```json
{"version":"11.3.0","packages":[{"name":"audio","version":"2.0.11"},{"name":"biosig","version":"3.9.5"},{"name":"cfitsio","version":"0.0.8"},{"name":"coder","version":"1.11.1"},{"name":"communications","version":"1.2.7"},{"name":"control","version":"4.2.1"},{"name":"data-smoothing","version":"1.3.0"},{"name":"database","version":"2.4.4"},{"name":"dataframe","version":"1.2.0"},{"name":"datatypes","version":"1.2.3"},{"name":"dicom","version":"0.7.2"},{"name":"financial","version":"0.5.4"},{"name":"fl-core","version":"1.0.2"},{"name":"fuzzy-logic-toolkit","version":"0.6.2"},{"name":"ga","version":"0.10.4"},{"name":"general","version":"2.1.4"},{"name":"generate_html","version":"0.3.3"},{"name":"geometry","version":"4.1.0"},{"name":"gsl","version":"2.1.1"},{"name":"image","version":"2.20.0"},{"name":"image-acquisition","version":"0.3.3"},{"name":"instrument-control","version":"0.10.1"},{"name":"interval","version":"3.2.2"},{"name":"io","version":"2.7.1"},{"name":"linear-algebra","version":"2.2.4"},{"name":"lssa","version":"0.1.4"},{"name":"ltfat","version":"2.6.0"},{"name":"mapping","version":"1.4.3"},{"name":"matgeom","version":"1.2.4"},{"name":"miscellaneous","version":"1.3.3"},{"name":"mqtt","version":"0.0.7"},{"name":"nan","version":"3.7.2"},{"name":"netcdf","version":"1.0.20"},{"name":"nurbs","version":"1.4.4"},{"name":"ocs","version":"0.1.5"},{"name":"octproj","version":"3.1.0"},{"name":"optim","version":"1.6.3"},{"name":"optiminterp","version":"0.3.7"},{"name":"parallel","version":"4.0.2"},{"name":"quaternion","version":"2.4.2"},{"name":"queueing","version":"1.2.8"},{"name":"signal","version":"1.4.7"},{"name":"sockets","version":"1.5.0"},{"name":"sparsersb","version":"1.0.9"},{"name":"splines","version":"1.3.5"},{"name":"statistics","version":"1.8.3"},{"name":"stk","version":"2.8.1"},{"name":"strings","version":"1.3.1"},{"name":"struct","version":"1.0.18"},{"name":"symbolic","version":"3.2.2"},{"name":"tablicious","version":"0.4.7"},{"name":"tsa","version":"4.6.3"},{"name":"video","version":"2.1.3"},{"name":"windows","version":"1.7.0"},{"name":"zeromq","version":"1.5.7"}]}
```
