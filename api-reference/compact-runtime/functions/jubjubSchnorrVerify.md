[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / jubjubSchnorrVerify

# Function: jubjubSchnorrVerify()

```ts
function jubjubSchnorrVerify<A>(
   rtType, 
   msg, 
   verifyingKey, 
   sig
): boolean;
```

Verifies a Schnorr signature over the JubJub curve.

- `rtType` / `msg`: the message as a typed Compact value
- `pk`: verifying key (a JubJubPoint / EmbeddedGroupAffine)
- `sig`: signature as returned by [jubjubSchnorrSign](jubjubSchnorrSign.md)

Returns `true` if the signature is valid (i.e. `s·G == R + c·pk`). As in the
standard library's `jubjubSchnorrVerify`, the identity point is not a valid
verifying key: any signature would verify under it.

Throws a `CompactError` if the coordinates of `pk` are not `bigint`s.

## Type Parameters

### A

`A`

## Parameters

### rtType

[`CompactType`](../interfaces/CompactType.md)\<`A`\>

### msg

`A`

### verifyingKey

[`JubjubPoint`](../interfaces/JubjubPoint.md)

### sig

[`JubjubSchnorrSignature`](../interfaces/JubjubSchnorrSignature.md)

## Returns

`boolean`
