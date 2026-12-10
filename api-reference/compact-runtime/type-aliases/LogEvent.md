[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / LogEvent

# Type Alias: LogEvent

```ts
type LogEvent = Extract<GatherResult, {
  tag: "log";
}>["content"] & {
  address: ContractAddress;
};
```

A `GatherResult` narrowed to log emissions, tagged with the address of the contract
that emitted it; `content` is the encoded `VersionedLogItem` array.

## Type Declaration

### address

```ts
address: ContractAddress;
```
