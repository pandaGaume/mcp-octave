# Numeric type conversion

[Index](README.md) · [Français](../fr/numeric-type-conversion.md)

[`double`](#octavedouble) · [`single`](#octavesingle) · [`logical`](#octavelogical) · [`int8`](#octaveint8) · [`uint8`](#octaveuint8) · [`int16`](#octaveint16) · [`uint16`](#octaveuint16) · [`int32`](#octaveint32) · [`uint32`](#octaveuint32) · [`int64`](#octaveint64) · [`uint64`](#octaveuint64)

## octave.double

**Double precision**

Return the input converted to double precision.

GNU Octave 11.3.0 · [double](https://docs.octave.org/v11.3.0/Numeric-Data-Types.html#index-double) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real input. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.double","arguments":{"x":1.75}}
```

**Result** · `structuredContent`

```json
{"value":1.75}
```

## octave.single

**Single precision**

Round to single precision and return the resulting number.

GNU Octave 11.3.0 · [single](https://docs.octave.org/v11.3.0/Single-Precision-Data-Types.html#index-single) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real input. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.single","arguments":{"x":1.25}}
```

**Result** · `structuredContent`

```json
{"value":1.25}
```

## octave.logical

**Convert to logical**

Convert zero to false and nonzero values to true.

GNU Octave 11.3.0 · [logical](https://docs.octave.org/v11.3.0/Logical-Values.html#index-logical) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov-bool-mat.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real input. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.logical","arguments":{"x":-2}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.int8

**Signed 8-bit integer**

Round and clamp x to the int8 range.

GNU Octave 11.3.0 · [int8](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-int8) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real input. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.int8","arguments":{"x":-3.6}}
```

**Result** · `structuredContent`

```json
{"value":-4}
```

## octave.uint8

**Unsigned 8-bit integer**

Round and clamp x to the uint8 range.

GNU Octave 11.3.0 · [uint8](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-uint8) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real input. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.uint8","arguments":{"x":3.6}}
```

**Result** · `structuredContent`

```json
{"value":4}
```

## octave.int16

**Signed 16-bit integer**

Round and clamp x to the int16 range.

GNU Octave 11.3.0 · [int16](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-int16) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real input. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.int16","arguments":{"x":-3.6}}
```

**Result** · `structuredContent`

```json
{"value":-4}
```

## octave.uint16

**Unsigned 16-bit integer**

Round and clamp x to the uint16 range.

GNU Octave 11.3.0 · [uint16](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-uint16) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real input. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.uint16","arguments":{"x":3.6}}
```

**Result** · `structuredContent`

```json
{"value":4}
```

## octave.int32

**Signed 32-bit integer**

Round and clamp x to the int32 range.

GNU Octave 11.3.0 · [int32](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-int32) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real input. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.int32","arguments":{"x":-3.6}}
```

**Result** · `structuredContent`

```json
{"value":-4}
```

## octave.uint32

**Unsigned 32-bit integer**

Round and clamp x to the uint32 range.

GNU Octave 11.3.0 · [uint32](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-uint32) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real input. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.uint32","arguments":{"x":3.6}}
```

**Result** · `structuredContent`

```json
{"value":4}
```

## octave.int64

**Signed 64-bit integer**

Round and clamp x to the int64 range. JSON may round large integers.

GNU Octave 11.3.0 · [int64](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-int64) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real input. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.int64","arguments":{"x":-3.6}}
```

**Result** · `structuredContent`

```json
{"value":-4}
```

## octave.uint64

**Unsigned 64-bit integer**

Round and clamp x to the uint64 range. JSON may round large integers.

GNU Octave 11.3.0 · [uint64](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-uint64) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/octave-value/ov.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Real input. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.uint64","arguments":{"x":3.6}}
```

**Result** · `structuredContent`

```json
{"value":4}
```
