[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / ModuleThunk

# Type Alias: ModuleThunk

```ts
type ModuleThunk = () => Promise<Module>;
```

A deferred load of a generated contract module: evaluated only when a call resolves to it.

## Returns

`Promise`\<[`Module`](Module.md)\>
