# Predicates on finite real doubles

[Index](README.md) · [Français](../fr/predicates-on-finite-real-doubles.md)

[`isfinite`](#octaveisfinite) · [`isinf`](#octaveisinf) · [`isnan`](#octaveisnan) · [`isna`](#octaveisna) · [`isreal`](#octaveisreal) · [`iscomplex`](#octaveiscomplex) · [`isinteger`](#octaveisinteger) · [`isnumeric`](#octaveisnumeric) · [`isfloat`](#octaveisfloat) · [`islogical`](#octaveislogical) · [`isbool`](#octaveisbool)

## octave.isfinite

**Finite value**

Test whether the supplied finite double is finite.

GNU Octave 11.3.0 · [isfinite](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-isfinite) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Finite number decoded as a double. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isfinite","arguments":{"x":2}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.isinf

**Infinite value**

Test whether the supplied finite double is infinite.

GNU Octave 11.3.0 · [isinf](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-isinf) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Finite number decoded as a double. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isinf","arguments":{"x":2}}
```

**Result** · `structuredContent`

```json
{"value":false}
```

## octave.isnan

**NaN test**

Test whether the supplied finite double is NaN.

GNU Octave 11.3.0 · [isnan](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-isnan) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Finite number decoded as a double. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isnan","arguments":{"x":2}}
```

**Result** · `structuredContent`

```json
{"value":false}
```

## octave.isna

**Missing-value test**

Test whether the supplied finite double is Octave’s NA value.

GNU Octave 11.3.0 · [isna](https://docs.octave.org/v11.3.0/Missing-Data.html#index-isna) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/mappers.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Finite number decoded as a double. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isna","arguments":{"x":2}}
```

**Result** · `structuredContent`

```json
{"value":false}
```

## octave.isreal

**Real value**

Test whether the supplied finite double is real.

GNU Octave 11.3.0 · [isreal](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isreal) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Finite number decoded as a double. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isreal","arguments":{"x":2}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.iscomplex

**Complex value**

Test whether the supplied finite double has complex storage.

GNU Octave 11.3.0 · [iscomplex](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-iscomplex) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Finite number decoded as a double. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.iscomplex","arguments":{"x":2}}
```

**Result** · `structuredContent`

```json
{"value":false}
```

## octave.isinteger

**Integer type**

Test whether the supplied finite double has an integer storage type.

GNU Octave 11.3.0 · [isinteger](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-isinteger) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Finite number decoded as a double. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isinteger","arguments":{"x":2}}
```

**Result** · `structuredContent`

```json
{"value":false}
```

## octave.isnumeric

**Numeric type**

Test whether the supplied finite double has a numeric type.

GNU Octave 11.3.0 · [isnumeric](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isnumeric) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Finite number decoded as a double. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isnumeric","arguments":{"x":2}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.isfloat

**Floating-point type**

Test whether the supplied finite double has a floating-point type.

GNU Octave 11.3.0 · [isfloat](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isfloat) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Finite number decoded as a double. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isfloat","arguments":{"x":2}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.islogical

**Logical type**

Test whether the supplied finite double has a logical type.

GNU Octave 11.3.0 · [islogical](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-islogical) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Finite number decoded as a double. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.islogical","arguments":{"x":2}}
```

**Result** · `structuredContent`

```json
{"value":false}
```

## octave.isbool

**Boolean type**

Test whether the supplied finite double has a Boolean type.

GNU Octave 11.3.0 · [isbool](https://docs.octave.org/v11.3.0/Predicates-for-Numeric-Objects.html#index-isbool) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Finite number decoded as a double. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.isbool","arguments":{"x":2}}
```

**Result** · `structuredContent`

```json
{"value":false}
```
