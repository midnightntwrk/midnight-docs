[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / Module

# Type Alias: Module

```ts
type Module = {
  circuitSignatures: CircuitSignatures;
  Contract: ContractCtor;
  declaredInterfaces: DeclaredInterfaces;
  expectedVk: Readonly<Record<CircuitId, string>>;
};
```

The exports of a generated `contract/index.js` that the runtime needs from a cross-contract
callee. A module missing the data exports predates dynamic resolution.

## Properties

### circuitSignatures

```ts
readonly circuitSignatures: CircuitSignatures;
```

What this module implements.

***

### Contract

```ts
readonly Contract: ContractCtor;
```

***

### declaredInterfaces

```ts
readonly declaredInterfaces: DeclaredInterfaces;
```

The contract types this module itself calls through.

***

### expectedVk

```ts
readonly expectedVk: Readonly<Record<CircuitId, string>>;
```

Verifier-key fingerprints by external circuit name, compared against what is deployed.
