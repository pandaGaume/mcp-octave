# Scalar comparisons

[Index](README.md) · [Français](../fr/scalar-comparisons.md)

[`eq`](#octaveeq) · [`ne`](#octavene) · [`ge`](#octavege) · [`le`](#octavele) · [`gt`](#octavegt) · [`lt`](#octavelt) · [`isequal`](#octaveisequal) · [`isequaln`](#octaveisequaln)

## octave.eq

**Equal**

Test x = y for two finite real scalars.

GNU Octave 11.3.0 · [eq](https://docs.octave.org/v11.3.0/Comparison-Ops.html#index-eq) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | First real number. |
| `y` | `number` | Yes | Second real number. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.eq","arguments":{"x":3,"y":3}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.ne

**Unequal**

Test x ≠ y for two finite real scalars.

GNU Octave 11.3.0 · [ne](https://docs.octave.org/v11.3.0/Comparison-Ops.html#index-ne) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | First real number. |
| `y` | `number` | Yes | Second real number. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.ne","arguments":{"x":3,"y":2}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.ge

**Greater than or equal**

Test x ≥ y for two finite real scalars.

GNU Octave 11.3.0 · [ge](https://docs.octave.org/v11.3.0/Comparison-Ops.html#index-ge) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | First real number. |
| `y` | `number` | Yes | Second real number. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.ge","arguments":{"x":3,"y":2}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.le

**Less than or equal**

Test x ≤ y for two finite real scalars.

GNU Octave 11.3.0 · [le](https://docs.octave.org/v11.3.0/Comparison-Ops.html#index-le) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | First real number. |
| `y` | `number` | Yes | Second real number. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.le","arguments":{"x":3,"y":2}}
```

**Result** · `structuredContent`

```json
{"value":false}
```

## octave.gt

**Greater than**

Test x > y for two finite real scalars.

GNU Octave 11.3.0 · [gt](https://docs.octave.org/v11.3.0/Comparison-Ops.html#index-gt) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | First real number. |
| `y` | `number` | Yes | Second real number. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.gt","arguments":{"x":3,"y":2}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.lt

**Less than**

Test x < y for two finite real scalars.

GNU Octave 11.3.0 · [lt](https://docs.octave.org/v11.3.0/Comparison-Ops.html#index-lt) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | First real number. |
| `y` | `number` | Yes | Second real number. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.lt","arguments":{"x":3,"y":2}}
```

**Result** · `structuredContent`

```json
{"value":false}
```

## octave.isequal

**Exact equality**

Test x = y for two finite real scalars.

GNU Octave 11.3.0 · [isequal](https://docs.octave.org/v11.3.0/Comparison-Ops.html#index-isequal) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/isequal.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | First real number. |
| `y` | `number` | Yes | Second real number. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isequal","arguments":{"x":3,"y":3}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.isequaln

**Equality with NaN handling**

Test x = y for two finite real scalars.

GNU Octave 11.3.0 · [isequaln](https://docs.octave.org/v11.3.0/Comparison-Ops.html#index-isequaln) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/isequaln.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | First real number. |
| `y` | `number` | Yes | Second real number. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isequaln","arguments":{"x":3,"y":3}}
```

**Result** · `structuredContent`

```json
{"value":true}
```
