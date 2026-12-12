[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / degradeToTransient

# Function: degradeToTransient()

```ts
function degradeToTransient(x): bigint;
```

The Compact builtin `degradeToTransient` function

This function "degrades" the output of a [persistentHash](persistentHash.md) or
[persistentCommit](persistentCommit.md) to a field element, which can then be used in
[transientHash](transientHash.md) or [transientCommit](transientCommit.md).

## Parameters

### x

`Uint8Array`

## Returns

`bigint`

## Throws

If `x` is not 32 bytes long
