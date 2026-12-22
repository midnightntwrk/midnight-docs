# Compact toolchain 0.38.0

- **Date:** 2026-12-11
- **Language version:** 0.30.0
- **Compact runtime versions:** `@midnightntwrk/compact-runtime-v1` 0.23.0 (ledger 9) and `@midnightntwrk/compact-runtime-v2` 0.23.0 (ledger 10)
- **Environment:** This release works with a Midnight ledger 9 or ledger 10 blockchain (see below).  For the full compatibility matrix, see the [release notes compatibility matrix](https://docs.midnight.network/relnotes/support-matrix).

## High-level summary

Version 0.38.0 of the Compact toolchain is a major release.

It is the first release of the Compact toolchain that supports more than one major version of the Midnight ledger.  It compiles contracts for ledger 9 by default, and for ledger 10 with the new feature flag `--feature-ledger-10`.  Features behind a feature flag are **experimental**: they are not covered by the usual compatibility guarantees, and they may change incompatibly, or even be removed, in any release.  At the time of this release, there is no public Midnight ledger 10 environment, so ledger 10 support is for developers who want to try it on a private dev network.

This release introduces a new `NumberedSet` ledger ADT, and new operations on the `Counter` ADT.  It changes the format of serialized values produced by the standard library's `serialize` circuit, by adding a serialization version number.  It also renames the Compact runtime package to `@midnightntwrk/compact-runtime-v1`.  For ledger 10 this release adds in-circuit proof verification and improves the way contracts work with shielded coins.  Ledger 10 features require using the `--feature-ledger-10` flag, and are considered experimental.

This release also contains fixes that are not described in these release notes.  We strongly recommend that all users update to 0.38.0.

You can update to version 0.38.0 using the Compact devtools.  `compact update` will update to the latest released version, and `compact update 0.38` will specifically update to the latest patch release of toolchain 0.38.

## Audience

These release notes are intended for Compact smart-contract developers and for DApp developers who use the Compact runtime.

## New features

The following new features are available whether you compile for ledger 9 or ledger 10. They are backward compatible unless their description says otherwise; any features that are not backward compatible are also listed under Breaking changes.

### New `Counter` operations

The `Counter` ledger ADT has two new operations.  `raiseTo(n)` increases the counter's value to `n` unless it is already `n` or greater, and `lowerTo(n)` decreases the counter's value to `n` unless it is already `n` or less.  Proofs of `raiseTo` and `lowerTo` operations do not commit to the counter's current value.  This makes them **non-contentive**: other transactions may update the counter between the time a transaction using `raiseTo` or `lowerTo` is proved and the time it is executed on-chain, and it still succeeds, with the comparison made against the counter's value when it is executed on-chain.

### The `NumberedSet` ledger ADT

A `NumberedSet<T>` is a set that numbers its elements with the value of an embedded counter.  The counter's value is the number that the next inserted element will receive.  `lookup(x)` returns the number of element `x`.  A `NumberedSet` supports two patterns of use:

- **Recording the order of arrival.** `insert` gives a new element the counter's current value and then advances the counter, so elements receive increasing numbers in the order in which their insertion transactions are executed on-chain, as long as nothing lowers the counter.  Because `insert` is non-contentive, the numbers reflect the order of on-chain execution, not the order in which transactions were proved.
- **Grouping elements into rounds.** `insertWithoutAdvancing` gives a new element the counter's current value and leaves the counter unchanged, so all the elements inserted in the same round of a protocol receive the same number.  Advancing the counter, for example with `increment`, starts the next round.

Inserting an element that is already in the set changes neither its number nor the counter.

A `NumberedSet` also supports all the operations of `Set`, and all the operations of `Counter`.  In particular, the `Counter` shorthand syntax works on a `NumberedSet` too: a bare reference to a `NumberedSet` field reads its counter, so `s == 5` compares `s`'s counter with 5, and `s += n` and `s -= n` increment and decrement `s`'s counter.

Operations that change a `NumberedSet` are non-contentive: a transaction's proof doesn't depend on the set's on-chain contents, so other transactions can change the set between the time a transaction is proved and the time it executes, and the transaction still succeeds.  (`decrement` can fail if it would take the counter below zero.)  Operations that read the set, such as `member` or `lookup`, are contentive, because the proof commits to the value read.

In TypeScript, a `NumberedSet` field is an object with a `read()` method that returns the counter's value, rather than a getter as for `Counter`.  Iterating over a `NumberedSet` value yields `[element, number]` pairs.

### Versioned serialization

`serialize` and `deserialize` now produce and accept **versioned** serialized values.  A serialized value starts with two version bytes, the major and minor version.  Compact language 0.30 produces serialized values with version 0.0, the bytes `[0x0, 0x0]`.  The version bytes are followed by the raw serialized representation of the value, which is unchanged from previous releases.  `deserialize` fails if the version bytes are not those of the type being deserialized, so data written in a future format is rejected by a compiled contract rather than misread.  Format 0.0 will not change.  See the breaking changes below for the effect on existing programs.

Event payloads are unchanged: they remain the raw serialized representation, without version bytes.

### Serialization in the Compact runtime

The Compact runtime's type descriptors, which represent Compact types, now implement serialization and deserialization, through three new members of the `CompactType` interface: a read-only `rawSerializedSize` property and the methods `serializeRaw` and `deserializeRaw`.  The runtime also exports `serialize`, `deserialize`, and `serializeRaw` functions built on them.  Generated JavaScript uses these, and a DApp can use them to do the same thing that Compact's `serialize` and `deserialize` would do: `serialize` and `deserialize` take the format version as their last two arguments (`0, 0` for format 0.0).  To decode an event payload, which has no version bytes, use the type descriptor's `deserializeRaw` method.

Generated code for serialization (including `emit`) and deserialization is also smaller: generated JavaScript serializes compound values with loops rather than unrolled code, and the generated ZKIR for `deserialize` is smaller.

The new `CompactType` members are a breaking change for code that implements `CompactType` by hand; see Breaking changes.

### Versions in the contract manifest

`contract-manifest.json` now records the version of the on-chain runtime that a contract was compiled for, and the version of the ZKIR implementation used to process its circuits, as `onchain-runtime-version` and `zkir-version`.

## Experimental features

The following features are available only when compiling for Midnight ledger 10 with the `--feature-ledger-10` flag.  Like all Compact features behind a feature flag, they are **experimental**: they are not covered by the usual compatibility guarantees, and they may change incompatibly, or be removed, in any release.

### Compiling for Midnight ledger 10

The new compiler flag `--feature-ledger-10` compiles a contract for Midnight ledger 10 rather than ledger 9.  Ledger 9 remains the default.  With the flag, the generated JavaScript imports the new runtime package `@midnightntwrk/compact-runtime-v2`, the circuits are written as ZKIR 4.0 rather than ZKIR 3.1, and the prover and verifier keys are generated by `zkir-v4`, which is included in the release beside `zkir-v3`.  With the flag, `--ledger-version` and `--runtime-version` print the ledger 10 versions.

**Contracts compiled with `--feature-ledger-10` need a ledger 10 network and its proof server.**  No public Midnight environment (Mainnet, Preprod, or Preview) runs ledger 10 yet, so for now that means a network you run yourself.  To find out which ledger version a Midnight environment runs, see the [release notes compatibility matrix](https://docs.midnight.network/relnotes/support-matrix).

The `compact fixup` tool also accepts the `--feature-ledger-10` flag, and treats the program as one written for ledger 10, using ledger 10's standard library, ledger operations, and available fixups.  `compact format` needs no flag: it formats ledger 9 and ledger 10 code the same way.

### Shielded coins on ledger 10

When compiling for ledger 10, contracts hold and spend shielded coins as `ShieldedCoinInfo` rather than `QualifiedShieldedCoinInfo`, so coins can be treated like any other Compact values, and a contract can send and receive coins in essentially any pattern, whether they were created by the current transaction or by an earlier one.  `sendShielded`, `mergeCoin`, and `createZswapInput` take `ShieldedCoinInfo`, and a coin passed to them may have been created by an earlier transaction or by the current one.

The following are removed when compiling for ledger 10: `QualifiedShieldedCoinInfo`, `sendImmediateShielded`, `mergeCoinImmediate`, and the ledger operations `writeCoin` (`Cell`), `insertCoin` (`Set`, `NumberedSet`, and `Map`), and `pushFrontCoin` (`List`).  To move a contract to ledger 10, hold its coins as `ShieldedCoinInfo`, use `sendShielded` instead of `sendImmediateShielded` and `mergeCoin` instead of `mergeCoinImmediate`, and use `write`, `insert`, and `pushFront`, without the recipient argument, instead of the `*Coin` operations.  Compiling for ledger 9 is unchanged.

In `@midnightntwrk/compact-runtime-v2`, `createZswapInput` takes an `EncodedShieldedCoinInfo`, and `ZswapLocalState.inputs` holds `ShieldedCoinInfo`s.  These changes need a version of `midnight-js` that finds a contract's settled coins by their commitment.

### In-circuit proof verification

Circuits compiled for ledger 10 can verify other proofs.  Ledger 10's standard library has a new type `Accumulator` and new circuits `verifyProof`, `prepareVerification`, `accumulate`, and `verifyAccumulator`.  Ledger 9's standard library does not have them, so without `--feature-ledger-10` these names are not defined.

`verifyProof(vk, publicInputs, proof)` verifies one inner proof.

To verify several proofs with one accumulator, `prepareVerification(vk, publicInputs, proof)` partially verifies an inner proof against a verifier key read from a file at compile time, and returns an `Accumulator` holding its final check.  `accumulate` combines accumulators, and `verifyAccumulator` exposes one to be checked with the transaction's own proof.

An inner proof that itself carries an accumulator is verified by passing that accumulator, from a witness or an argument of the exported circuit, in its public inputs.

The compiler enforces rules on the use of these circuits: for example, each accumulator is used exactly once, a constructor cannot call `prepareVerification`, and public inputs and proofs derived from witness data must be wrapped in `disclose`.  Accumulators cannot be serialized.  The [standard library documentation](https://docs.midnight.network/compact/standard-library/exports) gives the full rules.

`@midnightntwrk/compact-runtime-v2` records the inner proofs a circuit verifies in a new `innerProofs` field of `PartialProofData`, and checks each one when the circuit runs.  Pass `innerProofs` as the last argument of `proofDataIntoSerializedPreimage`: the parameter is optional, so leaving it out type-checks, but proving then fails.

**Proving a circuit that verifies proofs needs version 10.0.0-rc.1 or later of the proof server**, available on Docker Hub as `midnightntwrk/proof-server`.

A contract that imports `CompactStandardLibrary` and defines one of these new names at its top level no longer compiles with `--feature-ledger-10`.  To fix it, rename the contract's own definition, or change the import so that the standard library's name is not brought into scope under that name: import only the names the contract uses (`import { persistentHash } from CompactStandardLibrary;`), rename the standard library's binding (`import { Accumulator as StdAccumulator, persistentHash } from CompactStandardLibrary;`), or import the standard library with a prefix (`import CompactStandardLibrary prefix Std$;`).

## Breaking changes

This release has the following breaking changes that developers need to be aware of.

### Versioned serialization

Every serialized value now starts with two version bytes.  As a result:

- Serialized values are two bytes longer.  `N` in `serialize<T, N>` and `deserialize<T, N>` must be at least the serialized size of `T`, so calls whose `N` was within two bytes of the old serialized size — including every call that used exactly that size — are now rejected at compile time, and their `N` needs to grow by 2.  Calls with a larger `N` still compile, but the serialized bytes now start with the two version bytes, so code that reads serialized bytes at fixed offsets, or that hashes or compares them, sees different bytes.
- Event payloads are the raw serialized representation, without version bytes.  To deserialize an event payload of type `ShieldedSpend` from a byte vector `x` of type `Bytes<32>`, write `deserialize<ShieldedSpend, 34>(Bytes [0x0, 0x0, ...x])`.
- Values serialized by contracts compiled with earlier releases do not carry version bytes, and contracts compiled with this release cannot reliably deserialize them.  `deserialize` treats the first two bytes of the old representation as a version, so the result may be a version-mismatch error, a failure to decode the remaining bytes, or, if those bytes happen to decode, a different value from the one that was serialized.
- Circuits that serialize or deserialize will have new verifier keys, so contracts using them have to be redeployed or their keys updated.

### Serialization in the Compact runtime

The new members of `CompactType` (`rawSerializedSize`, `serializeRaw`, and `deserializeRaw`) are required.  The runtime implements them for its built-in type descriptors, and the compiler generates them for the type descriptors it generates, so most DApps are not affected.  A DApp that defines its own type descriptors implementing `CompactType` needs to provide implementations of these members; until it does, TypeScript reports those descriptors as not implementing the interface.

### Compact runtime package renamed

The Compact runtime package `@midnight-ntwrk/compact-runtime` is renamed `@midnightntwrk/compact-runtime-v1`: the scope loses its hyphen, and the name gains `-v1`.  Generated code imports the new name, so a DApp must depend on `@midnightntwrk/compact-runtime-v1` and import from it.  This release of it is version 0.23.0, the successor of `@midnight-ntwrk/compact-runtime` 0.22.0, and it is still the runtime for ledger 9; its other changes in this release are described under Serialization in the Compact runtime.  The runtime for ledger 10 is the new package `@midnightntwrk/compact-runtime-v2` which is also at version 0.23.0.

## Links and references

- The [Compact documentation portal](https://docs.midnight.network/compact),
  including the [language reference](https://docs.midnight.network/compact/reference/compact-reference),
  the [standard library documentation](https://docs.midnight.network/compact/standard-library),
  and the [ledger ADT documentation](https://docs.midnight.network/compact/data-types/ledger-adt)
- The [Compact runtime TypeScript API](https://docs.midnight.network/api-reference/compact-runtime) for DApps
- [Compact compiler usage](https://docs.midnight.network/compact/reference/tools/compiler-usage)
- The [open-source project](https://github.com/LFDT-Minokawa/compact) on GitHub for bug reports and feature requests
