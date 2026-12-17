[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / PartialProofData

# Interface: PartialProofData

Encapsulates the data required to produce a zero-knowledge proof except the circuit output

## Extended by

- [`ProofData`](ProofData.md)

## Properties

### input

```ts
input: AlignedValue;
```

The inputs to a circuit

***

### privateTranscriptOutputs

```ts
privateTranscriptOutputs: AlignedValue[];
```

The transcript of the witness call outputs

***

### publicTranscript

```ts
publicTranscript: Op<AlignedValue>[];
```

The public transcript of operations
