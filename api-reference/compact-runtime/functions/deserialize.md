[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / deserialize

# Function: deserialize()

```ts
function deserialize<A>(
   rtType, 
   buffer, 
   major, 
   minor
): A;
```

Deserializes a value from the start of `buffer`, ignoring any bytes beyond
the serialized size.

`major`.`minor` is the serialization version of the type.  Deserialization
will fail if there is a version mismatch.  This is the implementation of the
standard library's `deserialize` circuit for type `rtType`.

## Type Parameters

### A

`A`

## Parameters

### rtType

[`CompactType`](../interfaces/CompactType.md)\<`A`\>

### buffer

`Uint8Array`

### major

`number`

### minor

`number`

## Returns

`A`
