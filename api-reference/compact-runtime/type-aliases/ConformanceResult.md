[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / ConformanceResult

# Type Alias: ConformanceResult

```ts
type ConformanceResult = 
  | {
  outcome: "Conformant";
}
  | {
  outcome: "Violation";
} & ConformanceViolation
  | {
  outcome: "Unreadable";
} & UnreadableSignature;
```

The outcome of checking a module against a contract type. Tagged, so a call site has to handle
 all three.
