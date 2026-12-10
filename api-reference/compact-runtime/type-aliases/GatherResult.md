[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / GatherResult

# Type Alias: GatherResult

```ts
type GatherResult = 
  | {
  content: AlignedValue;
  tag: "read";
}
  | {
  content: {
     data: EncodedStateValue;
     eventType: LogEventType;
     version: number;
  };
  tag: "log";
};
```

An individual result of observing the results of a non-verifying VM program
execution
