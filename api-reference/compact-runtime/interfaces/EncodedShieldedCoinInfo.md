[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / EncodedShieldedCoinInfo

# Interface: EncodedShieldedCoinInfo

A [ShieldedCoinInfo](../type-aliases/ShieldedCoinInfo.md) with its fields encoded as byte strings. This representation is used internally by
the contract executable.

## Extended by

- [`EncodedQualifiedShieldedCoinInfo`](EncodedQualifiedShieldedCoinInfo.md)

## Properties

### color

```ts
readonly color: Uint8Array;
```

The coin's type, identifying the currency it represents.

***

### nonce

```ts
readonly nonce: Uint8Array;
```

The coin's randomness, preventing it from colliding with other coins.

***

### value

```ts
readonly value: bigint;
```

The coin's value, in atomic units dependent on the currency. Bounded to be a non-negative 128-bit integer.
