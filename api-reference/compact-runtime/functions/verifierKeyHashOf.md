[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / verifierKeyHashOf

# Function: verifierKeyHashOf()

```ts
function verifierKeyHashOf(verifierKey): VerifierKeyHash;
```

Fingerprints a deployed operation's verifier key, by the same computation the compiler applies to
`keys/<circuit>.verifier`. Throws on an empty key: that is `OperationAbsent`, for the caller to
raise.

## Parameters

### verifierKey

`Uint8Array`

## Returns

[`VerifierKeyHash`](../type-aliases/VerifierKeyHash.md)
