[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / curve25519BaseNeg

# Function: curve25519BaseNeg()

```ts
function curve25519BaseNeg(x): bigint;
```

Curve25519 base field negation

This function returns the negation of x in the Curve25519 base field.  That
is, a value y such that x + y = 0 (modulo CURVE25519_BASE_MODULUS).  x is
assumed to be in the range [0, CURVE25519_BASE_MODULUS).

## Parameters

### x

`bigint`

## Returns

`bigint`
