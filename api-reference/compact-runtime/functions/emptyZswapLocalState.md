[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / emptyZswapLocalState

# Function: emptyZswapLocalState()

```ts
function emptyZswapLocalState(coinPublicKey): EncodedZswapLocalState;
```

Constructs a new [EncodedZswapLocalState](../interfaces/EncodedZswapLocalState.md) with the given coin public key. The result can be used to create a
[ConstructorContext](../interfaces/ConstructorContext.md).

## Parameters

### coinPublicKey

  \| `string`
  \| [`EncodedCoinPublicKey`](../interfaces/EncodedCoinPublicKey.md)

The Zswap coin public key of the user executing the circuit.

## Returns

[`EncodedZswapLocalState`](../interfaces/EncodedZswapLocalState.md)
