[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / isValidSecp256k1Point

# Function: isValidSecp256k1Point()

```ts
function isValidSecp256k1Point(p): p is Secp256k1Point;
```

Check whether a value is a valid `Secp256k1Point`: an object whose `x` and `y`
are bigints in the base field and whose `identity` is a boolean. A point that
is not the identity must also lie on the curve.

## Parameters

### p

`unknown`

## Returns

`p is Secp256k1Point`
