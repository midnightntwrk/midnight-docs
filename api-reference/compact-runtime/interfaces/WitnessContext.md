[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / WitnessContext

# Interface: WitnessContext\<L, PS\>

The external information accessible from within a Compact witness call

## Type Parameters

### L

`L` = `any`

### PS

`PS` = `any`

## Properties

### contractAddress

```ts
readonly contractAddress: string;
```

The address of the contract being called

***

### ledger

```ts
readonly ledger: L;
```

The projected ledger state, if the transaction were to run against the
ledger state as you locally see it currently

***

### privateState

```ts
readonly privateState: PS;
```

The current private state for the contract
