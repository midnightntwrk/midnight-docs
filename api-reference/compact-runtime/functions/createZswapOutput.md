[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / createZswapOutput

# Function: createZswapOutput()

```ts
function createZswapOutput(
   circuitContext, 
   coinInfo, 
   recipient
): [];
```

Adds a coin to the list of outputs produced by the circuit.

## Parameters

### circuitContext

[`CircuitContext`](../interfaces/CircuitContext.md)\<`unknown`\>

The current circuit context.

### coinInfo

[`EncodedShieldedCoinInfo`](../interfaces/EncodedShieldedCoinInfo.md)

The coin to produce.

### recipient

[`EncodedRecipient`](../interfaces/EncodedRecipient.md)

The coin recipient - either a coin public key representing an end user or a contract address
                 representing a contract.

## Returns

\[\]
