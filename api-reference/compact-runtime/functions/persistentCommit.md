[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / persistentCommit

# Function: persistentCommit()

```ts
function persistentCommit<A>(
   rtType, 
   value, 
   opening
): Uint8Array;
```

The Compact builtin `persistentCommit` function

This function is a non-circuit-optimised commitment function from arbitrary
values representable in Compact, and a 256-bit bytestring opening, to a
256-bit bytestring. It is guaranteed to persist between upgrades. It
*should* be used to derive state data, and not for consistency checks where
avoidable.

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

### opening

`Uint8Array`

## Returns

`Uint8Array`

## Throws

If `rtType` encodes a type containing Compact 'Opaque' types, or
`opening` is not 32 bytes long
