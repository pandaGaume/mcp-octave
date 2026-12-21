# Real constants and limits

[Index](README.md) · [Français](../fr/real-constants-and-limits.md)

[`e`](#octavee) · [`pi`](#octavepi) · [`eps`](#octaveeps) · [`realmax`](#octaverealmax) · [`realmin`](#octaverealmin) · [`flintmax`](#octaveflintmax) · [`intmax`](#octaveintmax) · [`intmin`](#octaveintmin) · [`true`](#octavetrue) · [`false`](#octavefalse)

## octave.e

**Euler’s number**

Return the base of natural logarithms.

GNU Octave 11.3.0 · [e](https://docs.octave.org/v11.3.0/Mathematical-Constants.html#index-e) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

No arguments.

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.e","arguments":{}}
```

**Result** · `structuredContent`

```json
{"value":2.718281828459045}
```

## octave.pi

**Pi**

Return the ratio of a circle’s circumference to its diameter.

GNU Octave 11.3.0 · [pi](https://docs.octave.org/v11.3.0/Mathematical-Constants.html#index-pi) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

No arguments.

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.pi","arguments":{}}
```

**Result** · `structuredContent`

```json
{"value":3.141592653589793}
```

## octave.eps

**Machine epsilon**

Return the gap between 1 and the next larger double.

GNU Octave 11.3.0 · [eps](https://docs.octave.org/v11.3.0/Mathematical-Constants.html#index-eps) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

No arguments.

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.eps","arguments":{}}
```

**Result** · `structuredContent`

```json
{"value":2.220446049250313e-16}
```

## octave.realmax

**Largest finite double**

Return the largest finite positive double.

GNU Octave 11.3.0 · [realmax](https://docs.octave.org/v11.3.0/Mathematical-Constants.html#index-realmax) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

No arguments.

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.realmax","arguments":{}}
```

**Result** · `structuredContent`

```json
{"value":1.7976931348623157e+308}
```

## octave.realmin

**Smallest positive normal double**

Return the smallest positive normalized double.

GNU Octave 11.3.0 · [realmin](https://docs.octave.org/v11.3.0/Mathematical-Constants.html#index-realmin) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

No arguments.

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.realmin","arguments":{}}
```

**Result** · `structuredContent`

```json
{"value":2.2250738585072014e-308}
```

## octave.flintmax

**Consecutive integer limit**

Return the largest integer up to which all positive integers are exactly representable in double precision.

GNU Octave 11.3.0 · [flintmax](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-flintmax) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/bitfcns.cc))

No arguments.

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.flintmax","arguments":{}}
```

**Result** · `structuredContent`

```json
{"value":9007199254740992}
```

## octave.intmax

**Maximum signed 32-bit integer**

Return Octave’s default integer upper limit for int32.

GNU Octave 11.3.0 · [intmax](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-intmax) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/bitfcns.cc))

No arguments.

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.intmax","arguments":{}}
```

**Result** · `structuredContent`

```json
{"value":2147483647}
```

## octave.intmin

**Minimum signed 32-bit integer**

Return Octave’s default integer lower limit for int32.

GNU Octave 11.3.0 · [intmin](https://docs.octave.org/v11.3.0/Integer-Data-Types.html#index-intmin) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/bitfcns.cc))

No arguments.

**Output** · `value number`

**Example** · `tools/call`

```json
{"name":"octave.intmin","arguments":{}}
```

**Result** · `structuredContent`

```json
{"value":-2147483648}
```

## octave.true

**Logical true**

Return the logical constant true.

GNU Octave 11.3.0 · [true](https://docs.octave.org/v11.3.0/Logical-Values.html#index-true) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

No arguments.

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.true","arguments":{}}
```

**Result** · `structuredContent`

```json
{"value":true}
```

## octave.false

**Logical false**

Return the logical constant false.

GNU Octave 11.3.0 · [false](https://docs.octave.org/v11.3.0/Logical-Values.html#index-false) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/data.cc))

No arguments.

**Output** · `value boolean`

**Example** · `tools/call`

```json
{"name":"octave.false","arguments":{}}
```

**Result** · `structuredContent`

```json
{"value":false}
```
