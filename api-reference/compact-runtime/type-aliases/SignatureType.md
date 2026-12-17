[**@midnightntwrk/compact-runtime-v1 v0.23.0-rc.0**](../README.md)

***

[@midnightntwrk/compact-runtime-v1](../globals.md) / SignatureType

# Type Alias: SignatureType

```ts
type SignatureType = 
  | {
  tag: "Boolean";
}
  | {
  tag: "Field";
}
  | {
  tag: "JubjubScalar";
}
  | {
  tag: "JubjubPoint";
}
  | {
  tag: "Secp256k1Base";
}
  | {
  tag: "Secp256k1Scalar";
}
  | {
  tag: "Secp256k1Point";
}
  | {
  tag: "Secp256r1Base";
}
  | {
  tag: "Secp256r1Scalar";
}
  | {
  tag: "Secp256r1Point";
}
  | {
  tag: "Curve25519Base";
}
  | {
  tag: "Curve25519Scalar";
}
  | {
  tag: "Curve25519Point";
}
  | {
  maxval: string;
  tag: "Uint";
}
  | {
  length: number;
  tag: "Bytes";
}
  | {
  tag: "Opaque";
  tsType: string;
}
  | {
  length: number;
  tag: "Vector";
  type: SignatureType;
}
  | {
  tag: "Tuple";
  types: readonly SignatureType[];
}
  | {
  elements: readonly string[];
  name: string;
  tag: "Enum";
}
  | {
  elements: readonly NamedSignatureType[];
  name: string;
  tag: "Struct";
}
  | {
  name: string;
  tag: "Alias";
  type: SignatureType;
}
  | {
  circuits: InterfaceDescriptor;
  name: string;
  tag: "Contract";
};
```

A Compact type as it appears in a circuit signature: a static description, compared structurally.
`CompactType` in compact-types.ts is the codec for a *value* of one of these.

## Union Members

### Type Literal

```ts
{
  tag: "Boolean";
}
```

***

### Type Literal

```ts
{
  tag: "Field";
}
```

***

### Type Literal

```ts
{
  tag: "JubjubScalar";
}
```

***

### Type Literal

```ts
{
  tag: "JubjubPoint";
}
```

***

### Type Literal

```ts
{
  tag: "Secp256k1Base";
}
```

***

### Type Literal

```ts
{
  tag: "Secp256k1Scalar";
}
```

***

### Type Literal

```ts
{
  tag: "Secp256k1Point";
}
```

***

### Type Literal

```ts
{
  tag: "Secp256r1Base";
}
```

***

### Type Literal

```ts
{
  tag: "Secp256r1Scalar";
}
```

***

### Type Literal

```ts
{
  tag: "Secp256r1Point";
}
```

***

### Type Literal

```ts
{
  tag: "Curve25519Base";
}
```

***

### Type Literal

```ts
{
  tag: "Curve25519Scalar";
}
```

***

### Type Literal

```ts
{
  tag: "Curve25519Point";
}
```

***

### Type Literal

```ts
{
  maxval: string;
  tag: "Uint";
}
```

`maxval` is the maximum representable value as a decimal string, not a
 width. `Uint<128>` carries 2**128-1, which is not exactly representable
 as a JavaScript number.

***

### Type Literal

```ts
{
  length: number;
  tag: "Bytes";
}
```

***

### Type Literal

```ts
{
  tag: "Opaque";
  tsType: string;
}
```

***

### Type Literal

```ts
{
  length: number;
  tag: "Vector";
  type: SignatureType;
}
```

***

### Type Literal

```ts
{
  tag: "Tuple";
  types: readonly SignatureType[];
}
```

***

### Type Literal

```ts
{
  elements: readonly string[];
  name: string;
  tag: "Enum";
}
```

***

### Type Literal

```ts
{
  elements: readonly NamedSignatureType[];
  name: string;
  tag: "Struct";
}
```

***

### Type Literal

```ts
{
  name: string;
  tag: "Alias";
  type: SignatureType;
}
```

Only a `new type` declaration produces this; a transparent alias is
 erased at emission, since it is not a distinct type.

***

### Type Literal

```ts
{
  circuits: InterfaceDescriptor;
  name: string;
  tag: "Contract";
}
```
