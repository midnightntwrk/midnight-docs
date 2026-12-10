[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / ModuleResolutionFailure

# Type Alias: ModuleResolutionFailure

```ts
type ModuleResolutionFailure = 
  | {
  kind: "ModuleProviderAbsent";
}
  | {
  kind: "OperationAbsent";
}
  | {
  kind: "UnsupportedImplementation";
}
  | {
  cause: unknown;
  kind: "ProviderThrew";
}
  | {
  kind: "NonconformantImplementation";
} & ConformanceViolation
  | {
  kind: "UnreadableModule";
} & UnreadableSignature
  | {
  circuitId: CircuitId;
  kind: "MalformedVerifierKeyHash";
  recorded: string;
}
  | {
  actual: VerifierKeyHash;
  circuitId: CircuitId;
  expected?: VerifierKeyHash;
  kind: "ImplementationMismatch";
}
  | {
  cause: unknown;
  kind: "ModuleLoadRejected";
}
  | {
  kind: "IncompleteModule";
  missing: readonly (keyof Module)[];
};
```

The reason a call could not be bound to an implementation. Raised by the runtime, never
constructed by an application. A payload rather than an error subclass, so it survives an
application re-throwing through its own error type.

## Union Members

### Type Literal

```ts
{
  kind: "ModuleProviderAbsent";
}
```

The circuit context carries no module provider.

***

### Type Literal

```ts
{
  kind: "OperationAbsent";
}
```

The contract deployed at the callee's address has no operation for this
 circuit, or its operation carries no verifier key.

***

### Type Literal

```ts
{
  kind: "UnsupportedImplementation";
}
```

The provider returned `undefined`: the application has no binding for this
 address.

***

### Type Literal

```ts
{
  cause: unknown;
  kind: "ProviderThrew";
}
```

`resolve` threw, or returned something that is neither a thunk nor
 `undefined`. A defect in the provider.

***

\{
  `kind`: `"NonconformantImplementation"`;
\} & [`ConformanceViolation`](ConformanceViolation.md)

The resolved module does not implement the caller's contract type.
 `check` names the rule that failed.

***

\{
  `kind`: `"UnreadableModule"`;
\} & [`UnreadableSignature`](UnreadableSignature.md)

The module's signatures use a type constructor this runtime doesn't know, so it can't be
 compared. See [UnreadableSignature](UnreadableSignature.md).

***

### Type Literal

```ts
{
  circuitId: CircuitId;
  kind: "MalformedVerifierKeyHash";
  recorded: string;
}
```

The module's recorded fingerprint for this circuit is not a verifier key hash. A defect in the
 module's build.

#### circuitId

```ts
readonly circuitId: CircuitId;
```

#### kind

```ts
readonly kind: "MalformedVerifierKeyHash";
```

#### recorded

```ts
readonly recorded: string;
```

What the module recorded, verbatim.

***

### Type Literal

```ts
{
  actual: VerifierKeyHash;
  circuitId: CircuitId;
  expected?: VerifierKeyHash;
  kind: "ImplementationMismatch";
}
```

The module's verifier key hash for this circuit disagrees with the deployed one. `expected` is
 absent when the module has no `expectedVk` entry for the circuit.

***

### Type Literal

```ts
{
  cause: unknown;
  kind: "ModuleLoadRejected";
}
```

Awaiting the thunk rejected; `cause` is what it rejected with.

***

### Type Literal

```ts
{
  kind: "IncompleteModule";
  missing: readonly (keyof Module)[];
}
```

The thunk resolved to something without the exports resolution reads. A module built before
 dynamic resolution has a `Contract` and none of the tables.
