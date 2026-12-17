[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / createConstructorContext

# Function: createConstructorContext()

```ts
function createConstructorContext<PS>(initialPrivateState, coinPublicKey): ConstructorContext<PS>;
```

Creates a new [ConstructorContext](../interfaces/ConstructorContext.md) with the given initial private state and an empty Zswap local state.

## Type Parameters

### PS

`PS`

## Parameters

### initialPrivateState

`PS`

The private state to use to execute the contract's constructor.

### coinPublicKey

  \| `string`
  \| [`EncodedCoinPublicKey`](../interfaces/EncodedCoinPublicKey.md)

The Zswap coin public key of the user executing the contract.

## Returns

[`ConstructorContext`](../interfaces/ConstructorContext.md)\<`PS`\>
