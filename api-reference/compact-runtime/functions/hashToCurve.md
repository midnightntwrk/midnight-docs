[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / hashToCurve

# Function: hashToCurve()

```ts
function hashToCurve<A>(rtType, x): JubjubPoint;
```

The Compact builtin `hashToCurve` function

This function maps arbitrary values representable in Compact to elliptic
curve points in the proof system's embedded curve.

Outputs are guaranteed to have unknown discrete logarithm with respect to
the group base, and any other output, but are not guaranteed to be unique (a
given input can be proven correct for multiple outputs).

Inputs of different types may have the same output, if they have the same
field-aligned binary representation.

## Type Parameters

### A

`A`

## Parameters

### rtType

[`CompactType`](../interfaces/CompactType.md)\<`A`\>

### x

`A`

## Returns

[`JubjubPoint`](../interfaces/JubjubPoint.md)
