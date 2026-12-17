[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / ProvableCircuit

# Type Alias: ProvableCircuit

```ts
type ProvableCircuit = (context, ...args) => Promise<CircuitResults>;
```

A circuit that threads the circuit context and produces proof data.

`any[]` because parameters are contravariant: `unknown[]` accepts no real circuit and `never[]`
can't be called. The result is `any` to match.

## Parameters

### context

[`CircuitContext`](../interfaces/CircuitContext.md)

### args

...`any`[]

## Returns

`Promise`\<[`CircuitResults`](../interfaces/CircuitResults.md)\>
