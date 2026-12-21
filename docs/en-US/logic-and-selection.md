# Logic and selection

[Index](README.md) · [Français](../fr/logic-and-selection.md)

[`and`](#octaveand) · [`or`](#octaveor) · [`xor`](#octavexor) · [`not`](#octavenot) · [`ifelse`](#octaveifelse) · [`merge`](#octavemerge)

## octave.and

**Logical AND**

Return true when both inputs are true.

GNU Octave 11.3.0 · [and](https://docs.octave.org/v11.3.0/Element_002dby_002delement-Boolean-Operators.html#index-and) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `boolean` | Yes | First Boolean. |
| `b` | `boolean` | Yes | Second Boolean. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.and","arguments":{"a":true,"b":false}}
```

**Result** · `structuredContent`

```json
{"value":false}
```

## octave.or

**Logical OR**

Return true when at least one input is true.

GNU Octave 11.3.0 · [or](https://docs.octave.org/v11.3.0/Element_002dby_002delement-Boolean-Operators.html#index-or) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `boolean` | Yes | First Boolean. |
| `b` | `boolean` | Yes | Second Boolean. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.or","arguments":{"a":true,"b":false}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.xor

**Exclusive OR**

Return true when exactly one input is true.

GNU Octave 11.3.0 · [xor](https://docs.octave.org/v11.3.0/Finding-Elements-and-Checking-Conditions.html#index-xor) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/general/xor.m))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `boolean` | Yes | First Boolean. |
| `b` | `boolean` | Yes | Second Boolean. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.xor","arguments":{"a":true,"b":false}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.not

**Logical NOT**

Invert a logical value.

GNU Octave 11.3.0 · [not](https://docs.octave.org/v11.3.0/Element_002dby_002delement-Boolean-Operators.html#index-not) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `a` | `boolean` | Yes | Boolean input. |

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.not","arguments":{"a":false}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.ifelse

**Conditional selection**

Return x when condition is true, otherwise y.

GNU Octave 11.3.0 · [ifelse](https://docs.octave.org/v11.3.0/Short_002dcircuit-Boolean-Operators.html#index-ifelse) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `condition` | `boolean` | Yes | Boolean selector. |
| `x` | `number` | Yes | Value when true. |
| `y` | `number` | Yes | Value when false. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.ifelse","arguments":{"condition":true,"x":3,"y":5}}
```

**Result** · `structuredContent`

```json
{"value":3}
```

## octave.merge

**Select between values**

Select x or y with a Boolean mask.

GNU Octave 11.3.0 · [merge](https://docs.octave.org/v11.3.0/Short_002dcircuit-Boolean-Operators.html#index-merge) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

| Argument | Type | Required | Meaning |
| --- | --- | --- | --- |
| `condition` | `boolean` | Yes | Logical mask. |
| `x` | `number` | Yes | Value when true. |
| `y` | `number` | Yes | Value when false. |

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.merge","arguments":{"condition":false,"x":3,"y":5}}
```

**Result** · `structuredContent`

```json
{"value":5}
```
