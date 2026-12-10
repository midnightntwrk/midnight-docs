[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / CompactTypeMerkleTreePath

# Class: CompactTypeMerkleTreePath\<A\>

Runtime type of [MerkleTreePath](../interfaces/MerkleTreePath.md)

## Type Parameters

### A

`A`

## Implements

- [`CompactType`](../interfaces/CompactType.md)\<[`MerkleTreePath`](../interfaces/MerkleTreePath.md)\<`A`\>\>

## Constructors

### Constructor

```ts
new CompactTypeMerkleTreePath<A>(n, leaf): CompactTypeMerkleTreePath<A>;
```

#### Parameters

##### n

`number`

##### leaf

[`CompactType`](../interfaces/CompactType.md)\<`A`\>

#### Returns

`CompactTypeMerkleTreePath`\<`A`\>

## Properties

### leaf

```ts
readonly leaf: CompactType<A>;
```

***

### path

```ts
readonly path: CompactTypeVector<MerkleTreePathEntry>;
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
deserializeRaw(buffer, offset): MerkleTreePath<A>;
```

Reads a raw serialized representation from `buffer` starting at `offset`.
Fails on an invalid encoding.

#### Parameters

##### buffer

`Uint8Array`

##### offset

`number`

#### Returns

[`MerkleTreePath`](../interfaces/MerkleTreePath.md)\<`A`\>

#### Implementation of

[`CompactType`](../interfaces/CompactType.md).[`deserializeRaw`](../interfaces/CompactType.md#deserializeraw)

***

### fromValue()

```ts
fromValue(value): MerkleTreePath<A>;
```

Converts this type's field-aligned binary representation to its TypeScript
representation destructively; (partially) consuming the input, and
ignoring superflous data for chaining.

#### Parameters

##### value

[`Value`](../type-aliases/Value.md)

#### Returns

[`MerkleTreePath`](../interfaces/MerkleTreePath.md)\<`A`\>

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

[`MerkleTreePath`](../interfaces/MerkleTreePath.md)\<`A`\>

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

[`MerkleTreePath`](../interfaces/MerkleTreePath.md)\<`A`\>

#### Returns

[`Value`](../type-aliases/Value.md)

#### Implementation of

[`CompactType`](../interfaces/CompactType.md).[`toValue`](../interfaces/CompactType.md#tovalue)
