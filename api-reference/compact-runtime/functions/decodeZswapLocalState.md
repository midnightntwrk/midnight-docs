[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / decodeZswapLocalState

# Function: decodeZswapLocalState()

```ts
function decodeZswapLocalState(state): ZswapLocalState;
```

Converts an [EncodedZswapLocalState](../interfaces/EncodedZswapLocalState.md) to a [ZswapLocalState](../interfaces/ZswapLocalState.md). Used when we need to use data from contract
execution to construct transactions.

## Parameters

### state

[`EncodedZswapLocalState`](../interfaces/EncodedZswapLocalState.md)

The encoded Zswap local state.

## Returns

[`ZswapLocalState`](../interfaces/ZswapLocalState.md)
