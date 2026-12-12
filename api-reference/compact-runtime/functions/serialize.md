[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / serialize

# Function: serialize()

```ts
function serialize<A>(
   rtType, 
   length, 
   value, 
   major, 
   minor
): Uint8Array;
```

Serializes `value` into a byte vector of length `length`, padded with zeros.

`major`.`minor` is the serialization version of the type.  This is the
implementation of the standard library's `serialize` circuit for type
`rtType`.

## Type Parameters

### A

`A`

## Parameters

### rtType

[`CompactType`](../interfaces/CompactType.md)\<`A`\>

### length

`number`

### value

`A`

### major

`number`

### minor

`number`

## Returns

`Uint8Array`
