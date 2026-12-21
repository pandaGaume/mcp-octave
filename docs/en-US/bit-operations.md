# Bit operations

[Index](README.md) · [Français](../fr/bit-operations.md)

[`bitand`](#octavebitand) · [`bitor`](#octavebitor) · [`bitxor`](#octavebitxor) · [`bitget`](#octavebitget) · [`bitset`](#octavebitset) · [`bitcmp`](#octavebitcmp) · [`bitshift`](#octavebitshift)

## octave.bitand

**Bitwise AND**

Keep the bits set in both operands.

GNU Octave 11.3.0 · [bitand](https://docs.octave.org/v11.3.0/Bit-Manipulations.html#index-bitand) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/bitfcns.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `integer [0..2147483647]` | Yes | First nonnegative integer. |
| `b` | `integer [0..2147483647]` | Yes | Second nonnegative integer. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.bitand","arguments":{"a":10,"b":6}}
```

**Result** · `structuredContent`

```json
{"value":2}
```

## octave.bitor

**Bitwise OR**

Keep the bits set in at least one operand.

GNU Octave 11.3.0 · [bitor](https://docs.octave.org/v11.3.0/Bit-Manipulations.html#index-bitor) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/bitfcns.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `integer [0..2147483647]` | Yes | First nonnegative integer. |
| `b` | `integer [0..2147483647]` | Yes | Second nonnegative integer. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.bitor","arguments":{"a":10,"b":6}}
```

**Result** · `structuredContent`

```json
{"value":14}
```

## octave.bitxor

**Bitwise exclusive OR**

Keep the bits set in exactly one operand.

GNU Octave 11.3.0 · [bitxor](https://docs.octave.org/v11.3.0/Bit-Manipulations.html#index-bitxor) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/bitfcns.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `integer [0..2147483647]` | Yes | First nonnegative integer. |
| `b` | `integer [0..2147483647]` | Yes | Second nonnegative integer. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.bitxor","arguments":{"a":10,"b":6}}
```

**Result** · `structuredContent`

```json
{"value":12}
```

## octave.bitget

**Read a bit**

Return the bit at position n as a logical value.

GNU Octave 11.3.0 · [bitget](https://docs.octave.org/v11.3.0/Bit-Manipulations.html#index-bitget) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/bitget.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `integer [0..2147483647]` | Yes | Nonnegative integer. |
| `n` | `integer [1..31]` | Yes | Bit index, starting at 1 for the least significant bit. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.bitget","arguments":{"a":10,"n":2}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.bitset

**Set or clear a bit**

Replace bit n in a with the supplied logical value.

GNU Octave 11.3.0 · [bitset](https://docs.octave.org/v11.3.0/Bit-Manipulations.html#index-bitset) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/bitset.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `integer [0..2147483647]` | Yes | Nonnegative integer. |
| `n` | `integer [1..31]` | Yes | Bit index, starting at 1 for the least significant bit. |
| `bit` | `boolean` | Yes | New bit value. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.bitset","arguments":{"a":8,"n":2,"bit":true}}
```

**Result** · `structuredContent`

```json
{"value":10}
```

## octave.bitcmp

**Bitwise complement**

Compute the ones’ complement of a over n bits.

GNU Octave 11.3.0 · [bitcmp](https://docs.octave.org/v11.3.0/Bit-Manipulations.html#index-bitcmp) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/bitcmp.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `integer [0..2147483647]` | Yes | Nonnegative integer that fits in n bits. |
| `n` | `integer [1..31]` | Yes | Bit width from 1 to 31. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.bitcmp","arguments":{"a":10,"n":4}}
```

**Result** · `structuredContent`

```json
{"value":5}
```

## octave.bitshift

**Bit shift**

Shift bits left for positive k and right for negative k using Octave’s default width.

GNU Octave 11.3.0 · [bitshift](https://docs.octave.org/v11.3.0/Bit-Manipulations.html#index-bitshift) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/bitfcns.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `integer [0..2147483647]` | Yes | Nonnegative integer. |
| `k` | `integer [-256..256]` | Yes | Signed shift count. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.bitshift","arguments":{"a":12,"k":-1}}
```

**Result** · `structuredContent`

```json
{"value":6}
```
