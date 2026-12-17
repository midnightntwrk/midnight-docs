[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / secp256r1ScalarNeg

# Function: secp256r1ScalarNeg()

```ts
function secp256r1ScalarNeg(x): bigint;
```

Secp256r1 scalar field negation

This function returns the negation of x in the secp256r1 scalar field.  That
is, a value y such that x + y = 0 (modulo SECP256R1_SCALAR_MODULUS).  x is
assumed to be in the range [0, SECP256R1_SCALAR_MODULUS).

## Parameters

### x

`bigint`

## Returns

`bigint`
