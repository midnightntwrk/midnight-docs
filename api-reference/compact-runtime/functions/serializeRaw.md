[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / serializeRaw

# Function: serializeRaw()

```ts
function serializeRaw<A>(rtType, value): Uint8Array;
```

Returns the raw serialized representation of `value`, without version bytes,
in a buffer of exactly its size.

This is the encoding of an event payload if `rtType` is the descriptor for an
event type.

## Type Parameters

### A

`A`

## Parameters

### rtType

[`CompactType`](../interfaces/CompactType.md)\<`A`\>

### value

`A`

## Returns

`Uint8Array`
