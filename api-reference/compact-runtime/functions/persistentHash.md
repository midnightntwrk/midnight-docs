[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / persistentHash

# Function: persistentHash()

```ts
function persistentHash<A>(rtType, value): Uint8Array;
```

The Compact builtin `persistentHash` function

This function is a non-circuit-optimised hash function for mostly arbitrary
data. It is guaranteed to persist between upgrades, with the exception of
devnet. It *should* be used to derive state data, and not for consistency
checks where avoidable.

Note that data containing `Opaque` elements *may* throw runtime errors, and
cannot be relied upon as a consistent representation.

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

## Throws

If `rtType` encodes a type containing Compact 'Opaque' types
