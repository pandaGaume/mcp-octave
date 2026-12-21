# Tri et recherche

[Index](README.md) · [English](../en-US/ordering-and-searches.md)

[`sort`](#octavesort) · [`sortrows`](#octavesortrows) · [`issorted`](#octaveissorted) · [`isuniform`](#octaveisuniform) · [`nth_element`](#octaventh_element) · [`lookup`](#octavelookup)

## octave.sort

**Trier un vecteur**

Renvoie les valeurs par ordre croissant et leurs indices d’origine à partir de 1.

GNU Octave 11.3.0 · [sort](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-sort) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value number [1..∞]`, `index number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.sort","arguments":{"x":[3,1,1,4,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,1,2,3,4],"index":[2,3,5,1,4]}
```

## octave.sortrows

**Trier les lignes par ordre lexicographique**

Trie les lignes selon la première colonne, puis les suivantes en cas d’égalité. Renvoie aussi les indices des lignes d’origine à partir de 1.

GNU Octave 11.3.0 · [sortrows](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-sortrows) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/sortrows.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Lignes à trier. |

**Sortie** · `value number [1..∞] [1..∞]`, `index number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.sortrows","arguments":{"A":[[2,1],[1,2],[1,1]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,1],[1,2],[2,1]],"index":[3,2,1]}
```

## octave.issorted

**Vérifier l’ordre croissant**

Vérifie que x est croissant au sens large. Les égalités sont autorisées.

GNU Octave 11.3.0 · [issorted](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-issorted) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.issorted","arguments":{"x":[1,1,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.isuniform

**Vérifier la régularité du pas**

Vérifie l’égalité des écarts consécutifs à la tolérance numérique d’Octave près.

GNU Octave 11.3.0 · [isuniform](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isuniform) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/isuniform.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.isuniform","arguments":{"x":[1,3,5]}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.nth_element

**Sélectionner une statistique d’ordre**

Renvoie la n-ième plus petite valeur sans imposer un tri complet.

GNU Octave 11.3.0 · [nth_element](https://docs.octave.org/v11.3.0/Rearranging-Matrices.html#index-nth_005felement) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..1024]` | Oui | Données dans l’ordre des observations. |
| `n` | `integer [1..1024]` | Oui | Rang à partir de 1, au plus égal à la taille de l’échantillon. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.nth_element","arguments":{"x":[3,1,1,4,2],"n":3}}
```

**Résultat** · `structuredContent`

```json
{"value":2}
```

## octave.lookup

**Localiser des intervalles dans une table triée**

Pour une table croissante, renvoie le dernier indice tel que table(i) <= x pour chaque requête, ou 0 en dessous du premier élément.

GNU Octave 11.3.0 · [lookup](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-lookup) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/lookup.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `table` | `number [1..1024]` | Oui | Points de coupure par ordre croissant. |
| `x` | `number [1..1024]` | Oui | Valeurs à localiser. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.lookup","arguments":{"table":[1,3,5],"x":[0,2,3,6]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0,1,2,3]}
```
