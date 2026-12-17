[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / ZswapLocalState

# Interface: ZswapLocalState

Tracks the coins consumed and produced throughout circuit execution.

## Properties

### coinPublicKey

```ts
coinPublicKey: string;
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
inputs: QualifiedShieldedCoinInfo[];
```

The coins consumed as inputs to the circuit.

***

### outputs

```ts
outputs: {
  coinInfo: ShieldedCoinInfo;
  recipient: Recipient;
}[];
```

The coins produced as outputs from the circuit.

#### coinInfo

```ts
coinInfo: ShieldedCoinInfo;
```

#### recipient

```ts
recipient: Recipient;
```
