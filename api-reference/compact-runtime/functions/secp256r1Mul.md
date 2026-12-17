[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / secp256r1Mul

# Function: secp256r1Mul()

```ts
function secp256r1Mul(a, b): Secp256r1Point;
```

**`Internal`**

The Compact builtin `ecMul` function for secp256r1 points.

The point is assumed to be valid, points passed from compiler-generated code
are always valid ones.

## Parameters

### a

[`Secp256r1Point`](../interfaces/Secp256r1Point.md)

### b

`bigint`

## Returns

[`Secp256r1Point`](../interfaces/Secp256r1Point.md)
