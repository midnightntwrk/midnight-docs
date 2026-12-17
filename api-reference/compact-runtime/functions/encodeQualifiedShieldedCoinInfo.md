[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / encodeQualifiedShieldedCoinInfo

# Function: encodeQualifiedShieldedCoinInfo()

```ts
function encodeQualifiedShieldedCoinInfo(coin): {
  color: Uint8Array;
  mt_index: bigint;
  nonce: Uint8Array;
  value: bigint;
};
```

Encode a [QualifiedShieldedCoinInfo](../type-aliases/QualifiedShieldedCoinInfo.md) into a Compact's `QualifiedShieldedCoinInfo`
TypeScript representation

## Parameters

### coin

[`QualifiedShieldedCoinInfo`](../type-aliases/QualifiedShieldedCoinInfo.md)

## Returns

```ts
{
  color: Uint8Array;
  mt_index: bigint;
  nonce: Uint8Array;
  value: bigint;
}
```

### color

```ts
color: Uint8Array;
```

### mt\_index

```ts
mt_index: bigint;
```

### nonce

```ts
nonce: Uint8Array;
```

### value

```ts
value: bigint;
```
