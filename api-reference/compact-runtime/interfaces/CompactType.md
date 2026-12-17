[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / CompactType

# Interface: CompactType\<A\>

A runtime representation of a type in Compact

## Type Parameters

### A

`A`

## Properties

### rawSerializedSize

```ts
readonly rawSerializedSize: number;
```

The size in bytes of this type's raw serialized representation (without
 version bytes).

## Methods

### alignment()

```ts
alignment(): Alignment;
```

The field-aligned binary alignment of this type.

#### Returns

[`Alignment`](../type-aliases/Alignment.md)

***

### deserializeRaw()

```ts
deserializeRaw(buffer, offset): A;
```

Reads a raw serialized representation from `buffer` starting at `offset`.
Fails on an invalid encoding.

#### Parameters

##### buffer

`Uint8Array`

##### offset

`number`

#### Returns

`A`

***

### fromValue()

```ts
fromValue(value): A;
```

Converts this type's field-aligned binary representation to its TypeScript
representation destructively; (partially) consuming the input, and
ignoring superflous data for chaining.

#### Parameters

##### value

[`Value`](../type-aliases/Value.md)

#### Returns

`A`

***

### serializeRaw()

```ts
serializeRaw(
   value, 
   buffer, 
   offset
): void;
```

Writes the raw serialized representation of `value` into `buffer` starting
at `offset`.  Fails if there is not enough space in the buffer or if
`value` cannot be serialized.

#### Parameters

##### value

`A`

##### buffer

`Uint8Array`

##### offset

`number`

#### Returns

`void`

***

### toValue()

```ts
toValue(value): Value;
```

Converts this type's TypeScript representation to its field-aligned binary
representation

#### Parameters

##### value

`A`

#### Returns

[`Value`](../type-aliases/Value.md)
