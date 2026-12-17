[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / CompactTypeVector

# Class: CompactTypeVector\<A\>

Runtime type of the builtin `Vector` types

## Type Parameters

### A

`A`

## Implements

- [`CompactType`](../interfaces/CompactType.md)\<`A`[]\>

## Constructors

### Constructor

```ts
new CompactTypeVector<A>(length, type): CompactTypeVector<A>;
```

#### Parameters

##### length

`number`

##### type

[`CompactType`](../interfaces/CompactType.md)\<`A`\>

#### Returns

`CompactTypeVector`\<`A`\>

## Properties

### length

```ts
readonly length: number;
```

***

### type

```ts
readonly type: CompactType<A>;
```

## Accessors

### rawSerializedSize

#### Get Signature

```ts
get rawSerializedSize(): number;
```

The size in bytes of this type's raw serialized representation (without
 version bytes).

##### Returns

`number`

The size in bytes of this type's raw serialized representation (without
 version bytes).

#### Implementation of

[`CompactType`](../interfaces/CompactType.md).[`rawSerializedSize`](../interfaces/CompactType.md#rawserializedsize)

## Methods

### alignment()

```ts
alignment(): Alignment;
```

The field-aligned binary alignment of this type.

#### Returns

[`Alignment`](../type-aliases/Alignment.md)

#### Implementation of

[`CompactType`](../interfaces/CompactType.md).[`alignment`](../interfaces/CompactType.md#alignment)

***

### deserializeRaw()

```ts
deserializeRaw(buffer, offset): A[];
```

Reads a raw serialized representation from `buffer` starting at `offset`.
Fails on an invalid encoding.

#### Parameters

##### buffer

`Uint8Array`

##### offset

`number`

#### Returns

`A`[]

#### Implementation of

[`CompactType`](../interfaces/CompactType.md).[`deserializeRaw`](../interfaces/CompactType.md#deserializeraw)

***

### fromValue()

```ts
fromValue(value): A[];
```

Converts this type's field-aligned binary representation to its TypeScript
representation destructively; (partially) consuming the input, and
ignoring superflous data for chaining.

#### Parameters

##### value

[`Value`](../type-aliases/Value.md)

#### Returns

`A`[]

#### Implementation of

[`CompactType`](../interfaces/CompactType.md).[`fromValue`](../interfaces/CompactType.md#fromvalue)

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

`A`[]

##### buffer

`Uint8Array`

##### offset

`number`

#### Returns

`void`

#### Implementation of

[`CompactType`](../interfaces/CompactType.md).[`serializeRaw`](../interfaces/CompactType.md#serializeraw)

***

### toValue()

```ts
toValue(value): Value;
```

Converts this type's TypeScript representation to its field-aligned binary
representation

#### Parameters

##### value

`A`[]

#### Returns

[`Value`](../type-aliases/Value.md)

#### Implementation of

[`CompactType`](../interfaces/CompactType.md).[`toValue`](../interfaces/CompactType.md#tovalue)
