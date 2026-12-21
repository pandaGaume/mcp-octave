# Ensembles et permutations

[Index](README.md) · [English](../en-US/set-operations-and-permutations.md)

[`unique`](#octaveunique) · [`uniquetol`](#octaveuniquetol) · [`union`](#octaveunion) · [`intersect`](#octaveintersect) · [`setdiff`](#octavesetdiff) · [`setxor`](#octavesetxor) · [`ismember`](#octaveismember) · [`ismembertol`](#octaveismembertol) · [`powerset`](#octavepowerset) · [`perms`](#octaveperms)

## octave.unique

**Lister les valeurs distinctes**

Supprime les doublons et renvoie les valeurs par ordre croissant.

GNU Octave 11.3.0 · [unique](https://docs.octave.org/v11.3.0/Sets.html#index-unique) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/set/unique.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.unique","arguments":{"x":[3,1,1,4,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,2,3,4]}
```

## octave.uniquetol

**Distinguer les valeurs à une tolérance près**

Regroupe les valeurs proches avec une tolérance multipliée par la plus grande valeur absolue de l’entrée.

GNU Octave 11.3.0 · [uniquetol](https://docs.octave.org/v11.3.0/Sets.html#index-uniquetol) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/set/uniquetol.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |
| `tol` | `number` | Oui | Tolérance relative positive ou nulle. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.uniquetol","arguments":{"x":[1,1.0001,2],"tol":0.001}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,2]}
```

## octave.union

**Calculer la réunion**

Renvoie par ordre croissant les valeurs distinctes présentes dans au moins un ensemble.

GNU Octave 11.3.0 · [union](https://docs.octave.org/v11.3.0/Set-Operations.html#index-union) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/set/union.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `number [1..1024]` | Oui | Éléments du premier ensemble. |
| `b` | `number [1..1024]` | Oui | Éléments du second ensemble. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.union","arguments":{"a":[2,1,1],"b":[2,3]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,2,3]}
```

## octave.intersect

**Calculer l’intersection**

Renvoie les valeurs communes triées sans doublons, ou un vecteur vide si les ensembles sont disjoints.

GNU Octave 11.3.0 · [intersect](https://docs.octave.org/v11.3.0/Set-Operations.html#index-intersect) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/set/intersect.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `number [1..1024]` | Oui | Éléments du premier ensemble. |
| `b` | `number [1..1024]` | Oui | Éléments du second ensemble. |

**Sortie** · `value number[]`

**Exemple** · `tools/call`

```json
{"name":"octave.intersect","arguments":{"a":[2,1,1],"b":[2,3]}}
```

**Résultat** · `structuredContent`

```json
{"value":[2]}
```

## octave.setdiff

**Calculer la différence ensembliste**

Renvoie par ordre croissant les valeurs distinctes de a absentes de b.

GNU Octave 11.3.0 · [setdiff](https://docs.octave.org/v11.3.0/Set-Operations.html#index-setdiff) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/set/setdiff.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `number [1..1024]` | Oui | Éléments du premier ensemble. |
| `b` | `number [1..1024]` | Oui | Éléments du second ensemble. |

**Sortie** · `value number[]`

**Exemple** · `tools/call`

```json
{"name":"octave.setdiff","arguments":{"a":[2,1,1],"b":[2,3]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1]}
```

## octave.setxor

**Calculer la différence symétrique**

Renvoie les valeurs distinctes triées présentes dans un seul ensemble.

GNU Octave 11.3.0 · [setxor](https://docs.octave.org/v11.3.0/Set-Operations.html#index-setxor) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/set/setxor.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `number [1..1024]` | Oui | Éléments du premier ensemble. |
| `b` | `number [1..1024]` | Oui | Éléments du second ensemble. |

**Sortie** · `value number[]`

**Exemple** · `tools/call`

```json
{"name":"octave.setxor","arguments":{"a":[2,1,1],"b":[2,3]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,3]}
```

## octave.ismember

**Tester l’appartenance à un ensemble**

Renvoie un masque numérique valant 1 pour chaque élément de a présent dans b et 0 sinon.

GNU Octave 11.3.0 · [ismember](https://docs.octave.org/v11.3.0/Set-Operations.html#index-ismember) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/set/ismember.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `number [1..1024]` | Oui | Éléments du premier ensemble. |
| `b` | `number [1..1024]` | Oui | Éléments du second ensemble. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ismember","arguments":{"a":[1,2,3],"b":[1,3]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,0,1]}
```

## octave.ismembertol

**Tester l’appartenance à une tolérance près**

Renvoie un masque d’appartenance 0/1 avec une tolérance multipliée par la plus grande valeur absolue des deux entrées.

GNU Octave 11.3.0 · [ismembertol](https://docs.octave.org/v11.3.0/Set-Operations.html#index-ismembertol) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/set/ismembertol.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `number [1..512]` | Oui | Éléments du premier ensemble. |
| `b` | `number [1..512]` | Oui | Éléments du second ensemble. |
| `tol` | `number` | Oui | Tolérance relative strictement positive. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ismembertol","arguments":{"a":[1,2,3],"b":[1.0001,3],"tol":0.001}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,0,1]}
```

## octave.powerset

**Énumérer tous les sous-ensembles**

Supprime les doublons puis énumère tous les sous-ensembles, y compris le vecteur vide. Les lignes peuvent avoir des longueurs différentes.

GNU Octave 11.3.0 · [powerset](https://docs.octave.org/v11.3.0/Set-Operations.html#index-powerset) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/set/powerset.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `number [1..8]` | Oui | Au plus huit valeurs définissant l’ensemble. |

**Sortie** · `value number[][]`

**Exemple** · `tools/call`

```json
{"name":"octave.powerset","arguments":{"a":[1,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[],[1],[2],[1,2]]}
```

## octave.perms

**Énumérer les permutations**

Renvoie une ligne par permutation. Les valeurs répétées peuvent produire des lignes identiques.

GNU Octave 11.3.0 · [perms](https://docs.octave.org/v11.3.0/Basic-Statistical-Functions.html#index-perms) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/perms.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..5]` | Oui | Au plus cinq valeurs à permuter. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.perms","arguments":{"x":[1,2,3]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[3,2,1],[3,1,2],[2,3,1],[2,1,3],[1,3,2],[1,2,3]]}
```
