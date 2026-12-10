[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / secp256k1Mul

# Function: secp256k1Mul()

```ts
function secp256k1Mul(a, b): Secp256k1Point;
```

**`Internal`**

The Compact builtin `ecMul` function for secp256k1 points.

The point is assumed to be valid, points passed from compiler-generated code
are always valid ones.

## Parameters

### a

[`Secp256k1Point`](../interfaces/Secp256k1Point.md)

### b

`bigint`

## Returns

[`Secp256k1Point`](../interfaces/Secp256k1Point.md)
