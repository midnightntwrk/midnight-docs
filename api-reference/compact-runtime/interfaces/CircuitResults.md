[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / CircuitResults

# Interface: CircuitResults\<PS, R\>

The results of the call to a Compact circuit

## Type Parameters

### PS

`PS` = `any`

### R

`R` = `any`

## Properties

### context

```ts
context: CircuitContext<PS>;
```

The updated context after the circuit execution, that can be used to
inform further runs

***

### gasCost

```ts
gasCost: RunningCost;
```

The gas consumption of the circuit execution

***

### result

```ts
result: R;
```

The primary result, as returned from Compact
