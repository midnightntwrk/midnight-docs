[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / upgradeFromTransient

# Function: upgradeFromTransient()

```ts
function upgradeFromTransient(x): Uint8Array;
```

The Compact builtin `upgradeFromTransient` function

This function "upgrades" the output of a [transientHash](transientHash.md) or
[transientCommit](transientCommit.md) to 256-bit byte string, which can then be used in
[persistentHash](persistentHash.md) or [persistentCommit](persistentCommit.md).

## Parameters

### x

`bigint`

## Returns

`Uint8Array`

## Throws

If `x` is not a valid field element
