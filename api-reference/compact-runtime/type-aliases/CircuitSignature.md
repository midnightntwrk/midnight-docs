[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / CircuitSignature

# Type Alias: CircuitSignature

```ts
type CircuitSignature = InterfaceCircuitDeclaration & {
  provable: boolean;
  pure: boolean;
};
```

One circuit as *implemented*. `pure` is inferred purity; `provable` means a proof can be
 generated for it. Disjoint but not exhaustive: a circuit that only calls a witness is neither.

## Type Declaration

### provable

```ts
readonly provable: boolean;
```

### pure

```ts
readonly pure: boolean;
```
