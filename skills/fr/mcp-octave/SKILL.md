---
name: mcp-octave
description: Utiliser le slot MCP mcp-octave pour résoudre numériquement des systèmes et des équations différentielles, analyser des matrices ou des signaux, interpoler, intégrer et minimiser une fonction avec GNU Octave.
---

# Calcul numérique avec GNU Octave

Utiliser le slot dédié `mcp-octave`. Vérifier les noms et schémas avec `tools/list`. Passer les objets JSON ci-dessous dans `arguments` de `tools/call`, avec le nom complet de l’outil dans `name`. Fournir des nombres réels finis, des vecteurs plats et des matrices par lignes.

En HTTP direct avec MCP `2026-07-28`, envoyer chaque requête en POST sur `/mcp-octave/mcp` sans session. Utiliser `server/discover` pour la découverte. Renseigner les en-têtes `MCP-Protocol-Version`, `Mcp-Method` et, pour un appel, `Mcp-Name`. Inclure dans `params._meta` la même version sous `io.modelcontextprotocol/protocolVersion`, le nom et la version du client sous `io.modelcontextprotocol/clientInfo` et ses capacités sous `io.modelcontextprotocol/clientCapabilities` (`{}` si aucune).

Avec un client classique, négocier la version avec `initialize`, conserver le `Mcp-Session-Id` reçu et envoyer `notifications/initialized`. Utiliser directement `tools/list` et `tools/call`. Le guide reste lisible par `resources/read` à l’URI `skill://mcp-octave/SKILL.md` sans extension Skills.

Vérifier l’absence d’erreur JSON-RPC et de `result.isError` avant d’interpréter un résultat. En juillet, vérifier aussi que `result.resultType` vaut `complete`. Lire `result.structuredContent` ou décoder le JSON de `result.content[0].text`. Pour les nombres complexes, associer les éléments de même indice dans `real` et `imag`.

## Choisir une fonction

Le slot publie 641 outils. Lire `tools/list` une fois et rechercher le nom exact de la méthode. Les noms natifs comme `octave.sin`, `octave.inv`, `octave.mean`, `octave.polyfit` et `octave.ode45` exposent des signatures précises. Reprendre les clés d’entrée et les champs de sortie annoncés. Seules les méthodes qui déclarent une expression ou une équation acceptent une formule.

Distinguer le scalaire, le vecteur plat et la matrice par lignes, même pour un seul élément. L’indexation ordinaire des tableaux commence à 1. Les schémas indiquent les bornes des entiers et des tableaux. Par exemple, `octave.mean` prend `{"x":[1,2,3]}` et renvoie `{"value":2}`. Utiliser `octave.solve_ode` pour l’interface commune ou le nom du solveur pour imposer un algorithme.

Pour les équations implicites à n états, x1 à xn représentent les états, les n variables suivantes leurs dérivées et la dernière le temps. Avec un état, `x1+x2` correspond à y + y′ = 0. Pour les intégrales multiples, utiliser x1, x2 et, en trois dimensions, x3.

Les tirages tels que `octave.randn` demandent une graine entière `seed`. Reprendre la même graine et les mêmes arguments pour reproduire une série avec cette version d’Octave. Les estimateurs matriciels isolent également leur initialisation. Le slot restaure l’état des générateurs après chaque appel.

## Matrices et polynômes

### `octave.solve_linear`

`{"A":[[3,1],[2,4]],"b":[9,16]}`

Résoudre `A*x = b` avec une matrice carrée inversible et une valeur de `b` par ligne. Pour ce système, `result.structuredContent` vaut `{"x":[2,3]}` et `result.content[0].text` contient le tableau JSON `[2,3]`. Vérifier la norme de `A*x - b`.

### `octave.det`

`{"A":[[4,1],[1,3]]}`

Fournir une matrice carrée non vide. Son déterminant vaut 11 dans cet exemple, donc l’outil renvoie `{"value":11}`.

### `octave.matrix_decompose`

`{"A":[[1,2],[4,3]],"method":"svd"}`

Choisir `svd` pour obtenir `A = U*S*Vᵀ`, `qr` pour `A = Q*R` ou `lu` pour `P*A = L*U`. Accepter les matrices rectangulaires jusqu’à 128 lignes et 128 colonnes. Les formes SVD et QR sont réduites.

### `octave.eigenvalues`

`{"A":[[2,1],[0,3]]}`

Utiliser une matrice carrée d’ordre au plus 128. Associer chaque valeur de `values` à la colonne correspondante de `vectors`. Conserver cette correspondance lors du tri.

### `octave.polynomial_roots`

`{"coefficients":[1,0,1]}`

Fournir 2 à 129 coefficients par puissances décroissantes, terme dominant non nul. Conserver les zéros intermédiaires. Pour `x^2+1`, `roots` contient les deux racines imaginaires ±i, dans un ordre quelconque.

## Signaux et interpolation

### `octave.fft`

`{"real":[1,2,3,4]}`

Ajouter `imag` de même longueur pour un signal complexe. Pour reconstruire le signal, transmettre les tableaux `real` et `imag` du spectre avec `inverse` à `true`.

### `octave.interpolate`

`{"x":[0,1,2],"y":[0,1],"z":[[0,2,4],[3,5,7]],"xq":[0.25,1.5],"yq":[0.5,1],"method":"linear"}`

En 2D, prévoir une ligne de `z` par ordonnée et une colonne par abscisse. Les couples `(xq,yq)` donnent ici `values = [2,6]`. En 1D, fournir seulement `x`, les valeurs `y` de même longueur et `xq`. Chaque axe doit avoir au moins deux points strictement croissants. Rester dans la grille. Choisir `linear` par défaut, `nearest`, `pchip` ou `spline`.

## Expressions et solveurs

Limiter chaque expression à 512 caractères ASCII, 128 jetons et 32 niveaux de profondeur. La puissance est associative à droite et prioritaire sur le signe unaire. Écrire des nombres décimaux avec exposant facultatif (`1e-3`), les constantes `pi` et `e`, les opérateurs `+ - * / ^` et les parenthèses. Écrire explicitement les multiplications. Les fonctions admises sont `sin cos tan asin acos atan exp log log10 sqrt abs sinh cosh tanh`. Ne pas envoyer de code Octave libre, d’affectation ou de signe égal.

Employer `x` en dimension scalaire, `x1` à `xn` avec un vecteur initial `x0`, et `t`, `y1` à `yn` pour les équations différentielles. Les indices commencent à 1. Les systèmes acceptent de 1 à 64 variables. Pour les solveurs qui renvoient `info`, vérifier que ce code est positif.

### `octave.find_root`

`{"expression":"x^2-2","bracket":[0,2]}`

Encadrer une racine d’une fonction continue entre deux bornes croissantes où elle change de signe. Lire la racine `x` et vérifier que `fx` est proche de zéro.

### `octave.solve_nonlinear`

`{"equations":["x1^2+x2^2-5","x1-x2+1"],"x0":[0.9,1.9]}`

Écrire une expression à annuler par composante de `x0`. La solution `x` dépend du point initial. Ici elle est proche de `[1,2]`. Contrôler la norme des résidus `residual`.

### `octave.minimize`

`{"expression":"(x1-1)^2+(x2-2)^2","x0":[0,0]}`

Choisir soit `x0` pour une recherche locale sans contrainte, soit `bounds` avec deux bornes croissantes pour une fonction de `x`. Lire le point `x` et la valeur minimale trouvée `value`.

### `octave.integrate`

`{"expression":"sin(x)","a":0,"b":3.141592653589793}`

Passer les bornes sous forme numérique. Lire l’intégrale dans `value` et l’estimation de l’erreur absolue dans `error_estimate`. Ici la valeur attendue est 2.

### `octave.solve_ode`

`{"derivatives":["-y1"],"y0":[1],"times":[0,0.5,1],"method":"ode45"}`

Fournir une dérivée par état initial et au moins deux temps strictement croissants. Respecter `longueur(times) * (1 + longueur(y0)) <= 4096`. Utiliser `ode45` par défaut ou `ode15s` pour un système raide. Chaque ligne de `y` donne l’état au temps correspondant de `t`, même pour une composante unique.

## Environnement

### `octave.info`

`{}`

Consulter `version` et les champs `name` et `version` de chaque élément de `packages` pour connaître le moteur et les paquets installés.
