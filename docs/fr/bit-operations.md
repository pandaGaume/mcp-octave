# Opérations bit à bit

[Index](README.md) · [English](../en-US/bit-operations.md)

[`bitand`](#octavebitand) · [`bitor`](#octavebitor) · [`bitxor`](#octavebitxor) · [`bitget`](#octavebitget) · [`bitset`](#octavebitset) · [`bitcmp`](#octavebitcmp) · [`bitshift`](#octavebitshift)

## octave.bitand

**ET bit à bit**

Conserver les bits actifs dans les deux opérandes.

GNU Octave 11.3.0 · [bitand](https://docs.octave.org/v11.3.0/Bit-Manipulations.html#index-bitand) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/bitfcns.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `integer [0..2147483647]` | Oui | Premier entier positif ou nul. |
| `b` | `integer [0..2147483647]` | Oui | Second entier positif ou nul. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.bitand","arguments":{"a":10,"b":6}}
```

**Résultat** · `structuredContent`

```json
{"value":2}
```

## octave.bitor

**OU bit à bit**

Conserver les bits actifs dans au moins un opérande.

GNU Octave 11.3.0 · [bitor](https://docs.octave.org/v11.3.0/Bit-Manipulations.html#index-bitor) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/bitfcns.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `integer [0..2147483647]` | Oui | Premier entier positif ou nul. |
| `b` | `integer [0..2147483647]` | Oui | Second entier positif ou nul. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.bitor","arguments":{"a":10,"b":6}}
```

**Résultat** · `structuredContent`

```json
{"value":14}
```

## octave.bitxor

**OU exclusif bit à bit**

Conserver les bits actifs dans un seul des deux opérandes.

GNU Octave 11.3.0 · [bitxor](https://docs.octave.org/v11.3.0/Bit-Manipulations.html#index-bitxor) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/bitfcns.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `integer [0..2147483647]` | Oui | Premier entier positif ou nul. |
| `b` | `integer [0..2147483647]` | Oui | Second entier positif ou nul. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.bitxor","arguments":{"a":10,"b":6}}
```

**Résultat** · `structuredContent`

```json
{"value":12}
```

## octave.bitget

**Lire un bit**

Renvoyer le bit de rang n sous forme de booléen.

GNU Octave 11.3.0 · [bitget](https://docs.octave.org/v11.3.0/Bit-Manipulations.html#index-bitget) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/bitget.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `integer [0..2147483647]` | Oui | Entier positif ou nul. |
| `n` | `integer [1..31]` | Oui | Rang du bit, à partir de 1 pour le poids faible. |

**Sortie** · `value boolean`

**Exemple** · `tools/call`

```json
{"name":"octave.bitget","arguments":{"a":10,"n":2}}
```

**Résultat** · `structuredContent`

```json
{"value":true}
```

## octave.bitset

**Activer ou effacer un bit**

Remplacer le bit de rang n de a par la valeur logique fournie.

GNU Octave 11.3.0 · [bitset](https://docs.octave.org/v11.3.0/Bit-Manipulations.html#index-bitset) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/bitset.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `integer [0..2147483647]` | Oui | Entier positif ou nul. |
| `n` | `integer [1..31]` | Oui | Rang du bit, à partir de 1 pour le poids faible. |
| `bit` | `boolean` | Oui | Nouvelle valeur du bit. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.bitset","arguments":{"a":8,"n":2,"bit":true}}
```

**Résultat** · `structuredContent`

```json
{"value":10}
```

## octave.bitcmp

**Complément bit à bit**

Calculer le complément à un de a sur n bits.

GNU Octave 11.3.0 · [bitcmp](https://docs.octave.org/v11.3.0/Bit-Manipulations.html#index-bitcmp) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/bitcmp.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `integer [0..2147483647]` | Oui | Entier positif ou nul représentable sur n bits. |
| `n` | `integer [1..31]` | Oui | Largeur de 1 à 31 bits. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.bitcmp","arguments":{"a":10,"n":4}}
```

**Résultat** · `structuredContent`

```json
{"value":5}
```

## octave.bitshift

**Décalage binaire**

Décaler les bits à gauche si k est positif, à droite si k est négatif, avec la largeur par défaut d’Octave.

GNU Octave 11.3.0 · [bitshift](https://docs.octave.org/v11.3.0/Bit-Manipulations.html#index-bitshift) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/bitfcns.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `a` | `integer [0..2147483647]` | Oui | Entier positif ou nul. |
| `k` | `integer [-256..256]` | Oui | Nombre de positions signé. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.bitshift","arguments":{"a":12,"k":-1}}
```

**Résultat** · `structuredContent`

```json
{"value":6}
```
