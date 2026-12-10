[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / transientHash

# Function: transientHash()

```ts
function transientHash<A>(rtType, value): bigint;
```

The Compact builtin `transientHash` function

This function is a circuit-efficient compression function from arbitrary
data to field elements, which is not guaranteed to persist between upgrades.
It should not be used to derive state data, but can be used for consistency
checks.

## Type Parameters

### A

`A`

## Parameters

### rtType

[`CompactType`](../interfaces/CompactType.md)\<`A`\>

### value

`A`

## Returns

`bigint`
