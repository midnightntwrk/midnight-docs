[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / ContractInstance

# Type Alias: ContractInstance

```ts
type ContractInstance = {
  provableCircuits: ProvableCircuits;
};
```

An instance of a generated module's `Contract` class. Only `provableCircuits` is reachable from a
cross-contract call.

## Properties

### provableCircuits

```ts
readonly provableCircuits: ProvableCircuits;
```
