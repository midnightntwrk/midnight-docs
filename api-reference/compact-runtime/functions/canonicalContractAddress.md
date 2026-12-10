[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / canonicalContractAddress

# Function: canonicalContractAddress()

```ts
function canonicalContractAddress(x): string;
```

Returns the lowercase spelling of a contract address, the one `decodeContractAddress` produces. Every
spelling names the same contract, but per-contract state and the re-entrancy guard are keyed by the
string, so an address must reach them in one spelling.

## Parameters

### x

`unknown`

## Returns

`string`
