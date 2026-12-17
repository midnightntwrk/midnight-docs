[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / EncodedZswapLocalState

# Interface: EncodedZswapLocalState

Tracks the coins consumed and produced throughout circuit execution.

## Properties

### coinPublicKey

```ts
coinPublicKey: EncodedCoinPublicKey;
```

The Zswap coin public key of the user executing the circuit.

***

### currentIndex

```ts
currentIndex: bigint;
```

The Merkle tree index of the next coin produced.

***

### inputs

```ts
inputs: EncodedQualifiedShieldedCoinInfo[];
```

The coins consumed as inputs to the circuit.

***

### outputs

```ts
outputs: {
  coinInfo: EncodedShieldedCoinInfo;
  recipient: EncodedRecipient;
}[];
```

The coins produced as outputs from the circuit.

#### coinInfo

```ts
coinInfo: EncodedShieldedCoinInfo;
```

#### recipient

```ts
recipient: EncodedRecipient;
```
