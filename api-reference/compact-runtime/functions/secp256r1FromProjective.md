[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / secp256r1FromProjective

# Function: secp256r1FromProjective()

```ts
function secp256r1FromProjective(p): Secp256r1Point;
```

Project a noble-curves point back down to the simple affine
`Secp256r1Point` representation.

## Parameters

### p

`WeierstrassPoint`\<`bigint`\>

## Returns

[`Secp256r1Point`](../interfaces/Secp256r1Point.md)
