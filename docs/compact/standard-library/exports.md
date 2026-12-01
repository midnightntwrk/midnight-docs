# Detailed API reference

## Top-level exports and native types and functions

Exporting a type or circuit from the top level of a contract makes its
definition visible and usable from the contract's TypeScript API.  Exporting a
circuit from the top level of a contract additionally makes it one of the
contract's endpoints for on-chain transactions.

Many of the the types and functions defined in the standard library are
**native** types and functions.  These are ones that have special handling of
some kind in the Compact compiler.  As a consequence of this special handling,
they cannot currently be exported from the top level of a contract.

It is a compiler error to try to export these types and functions.

You can, however, export type aliases for native types and export circuits that
wrap native functions.  For example:

```compact
import { JubjubPoint as nativeJubjubPoint, ecAdd as nativeEcAdd } from CompactStandardLibrary;

export type JubjubPoint = nativeJubjubPoint;

export pure circuit ecAdd(a: JubjubPoint, b: JubjubPoint): JubjubPoint {
  return nativeEcAdd(a, b);
}
```

The generated TypeScript API will include definitions for `JubjubPoint` and
`ecAdd`.  Note that the standard library's `ecAdd` is polymorphic (it works with
other curve types besides Jubjub) but the exported version only works for
`JubjubPoint`.

## Structure types

### `Maybe`

Encapsulates an optionally present value. If `is_some` is `false`, `value`
should be `default<T>` by convention.

```compact
struct Maybe<T> {
  is_some: Boolean;
  value: T;
}
```

### `Either`

Disjoint union of `A` and `B`. Iff `is_left` is `true`, `left` should be
populated, otherwise `right`. The other should be `default< >` by convention.

```compact
struct Either<A, B> {
  is_left: Boolean;
  left: A;
  right: B;
}
```

### `JubjubSchnorrSignature`

A Schnorr signature over the JubJub embedded curve. Contains an announcement
point and a scalar response, used with [`jubjubSchnorrVerify`](#jubjubschnorrverify).

```compact
struct JubjubSchnorrSignature {
  announcement: JubjubPoint;
  response: Field;
}
```

### `Secp256k1EcdsaSignature`

An ECDSA signature over the secp256k1 curve, used with
[`secp256k1EcdsaVerify`](#secp256k1ecdsaverify). The `r` and `s` components are
`Secp256k1Scalar`s.

```compact
struct Secp256k1EcdsaSignature {
  r: Secp256k1Scalar;
  s: Secp256k1Scalar;
}
```

### `Secp256r1EcdsaSignature`

An ECDSA signature over the secp256r1 (also known as P256) curve, used with
[`secp256r1EcdsaVerify`](#secp256r1ecdsaverify). The `r` and `s` components are
`Secp256r1Scalar`s.

```compact
struct Secp256r1EcdsaSignature {
  r: Secp256r1Scalar;
  s: Secp256r1Scalar;
}
```

### `Ed25519Signature`

An Ed25519 signature, used with [`ed25519Verify`](#ed25519verify): the
commitment point `r` (a [`Curve25519Point`](#curve25519point)) and the response
scalar `s` (a [`Curve25519Scalar`](#curve25519scalar)).

A standard 64-byte Ed25519 signature is the 32-byte encoding of `r` followed by
`s` as a 32-byte little-endian integer (RFC 8032 section 5.1.6).

A public key is decoded the same way as `r`, from its 32 bytes.

```compact
struct Ed25519Signature {
  r: Curve25519Point;
  s: Curve25519Scalar;
}
```

### `MerkleTreeDigest`

The root hash of a Merkle tree, represented by a single `Field`.

```compact
struct MerkleTreeDigest { field: Field; }
```

### `MerkleTreePathEntry`

An entry in a Merkle tree path, indicating if the path leads left or right, and
the root of the sibling node. Primarily used in [`MerkleTreePath`](#merkletreepath)

```compact
struct MerkleTreePathEntry {
  sibling: MerkleTreeDigest;
  goes_left: Boolean;
}
```

### `MerkleTreePath`

A path in a depth `n` Merkle tree, leading to a leaf of type `T`.
Primarily used for [`merkleTreePathRoot`](#merkletreepathroot).

This can be constructed from `witness`es that use the compiler output's
`findPathForLeaf` and `pathForLeaf` functions.

```compact
struct MerkleTreePath<#n, T> {
  leaf: T;
  path: Vector<n, MerkleTreePathEntry>;
}
```

### `ContractAddress`

The address of a contract, used as a recipient in [`sendShielded`](#sendshielded),
[`sendImmediateShielded`](#sendimmediateshielded),
[`createZswapOutput`](#createzswapoutput), and [`mintShieldedToken`](#mintshieldedtoken).

```compact
struct ContractAddress { bytes: Bytes<32>; }
```

### `ShieldedCoinInfo`

The description of a newly created shielded coin, used in outputting shielded coins, or
spending/receiving shielded coins that originate in the current transaction.

`nonce` can be deterministically derived with [`evolveNonce`](#evolvenonce).

Used in:
- [`receiveShielded`](#receiveshielded)
- [`sendImmediateShielded`](#sendimmediateshielded)
- [`mergeCoin`](#mergecoin)
- [`mergeCoinImmediate`](#mergecoinimmediate)
- [`createZswapOutput`](#createzswapoutput)

```compact
struct ShieldedCoinInfo {
  nonce: Bytes<32>;
  color: Bytes<32>;
  value: Uint<128>;
}
```

### `QualifiedShieldedCoinInfo`

The description of an existing shielded coin in the ledger, ready to be spent.

Used in:
- [`sendShielded`](#sendshielded)
- [`mergeCoin`](#mergecoin)
- [`mergeCoinImmediate`](#mergecoinimmediate)
- [`createZswapInput`](#createzswapinput)

```compact
struct QualifiedShieldedCoinInfo {
  nonce: Bytes<32>;
  color: Bytes<32>;
  value: Uint<128>;
  mt_index: Uint<64>;
}
```

### `ZswapCoinPublicKey`

The public key used to output a [`ShieldedCoinInfo`](#shieldedcoininfo) to a user, used as a
recipient in [`sendShielded`](#sendshielded), [`sendImmediateShielded`](#sendimmediateshielded), and
[`createZswapOutput`](#createzswapoutput).

```compact
struct ZswapCoinPublicKey { bytes: Bytes<32>; }
```

### `ShieldedSendResult`

The output of [`sendShielded`](#sendshielded) and [`sendImmediateShielded`](#sendimmediateshielded),
detailing the created shielded coin, and the change from spending the input, if
applicable.

```compact
struct ShieldedSendResult {
  change: Maybe<ShieldedCoinInfo>;
  sent: ShieldedCoinInfo;
}
```

### `UserAddress`

The public key of a user, used as a recipient in [`sendUnshielded`](#sendunshielded)
and [`mintUnshieldedToken`](#mintunshieldedtoken).

```compact
struct UserAddress { bytes: Bytes<32>; }
```

## Type aliases

### `PublicAddress`

Either a contract's address or a user's address.  This is the recipient type
used by the unshielded token operations.

```compact
type PublicAddress = Either<ContractAddress, UserAddress>;
```

## Ledger fields

### `kernel`

The standard library exports a single ledger field, `kernel`, of the built-in
`Kernel` ledger ADT.  It provides the contract's view of the chain: its own
address, its caller, its unshielded balances, the current block time, and the
operations that claim Zswap and unshielded effects.  Its operations are
documented in [Ledger data types](../../ledger-adt.mdx).

```compact
export ledger kernel: Kernel;
```

Several circuits below are defined in terms of it, for example
`right<ZswapCoinPublicKey, ContractAddress>(kernel.self())` to name the current
contract as a recipient.

## Events

Events are struct types that can be emitted using an `emit` operation.

### `ShieldedSpend`

Shielded coin consumed, new coin created for a user recipient.

Serialized size is 32.

```compact
struct ShieldedSpend {
  nullifier: Bytes<32> // indexed
}
```

### `ShieldedReceive`

A contract accepts an incoming shielded coin.

`contractAddress` set when received by a contract, absent for user recipients.

 Serialized size is 578.

```compact
struct ShieldedReceive {
  commitment: Bytes<32>, // indexed
  ciphertext: Maybe<Bytes<512>>,
  contractAddress: Maybe<Bytes<32>>
}
```

### `ShieldedMint`

New shielded tokens created.

`tokenType` derived by the consumer from `domainSep` + `ContractLog.address`.

 Serialized size is 81.
 
```compact
struct ShieldedMint {
  commitment: Bytes<32>, // indexed
  domainSep: Bytes<32>, // indexed
  amount: Maybe<Uint<128>>
}
```

### `ShieldedBurn`

Shielded coin sent to the burn address.

Supply tracking — tokens permanently removed from circulation.

Serialized size is 49.
 
```compact
struct ShieldedBurn {
  nullifier: Bytes<32>, // indexed
  amount: Maybe<Uint<128>>
}
```

### `UnshieldedSpend`

Public token sent from a sender.

Serialized size is 145.

```compact
struct UnshieldedSpend {
  sender: Either<ZswapCoinPublicKey, ContractAddress>, // indexed
  domainSep: Bytes<32>, // indexed
  tokenType: Bytes<32>, // indexed
  amount: Uint<128>
}
```

### `UnshieldedReceive`

Public token sent to a recipient.

Serialized size is 145.

```compact
struct UnshieldedReceive {
  recipient: Either<ZswapCoinPublicKey, ContractAddress>, // indexed
  domainSep: Bytes<32>, // indexed
  tokenType: Bytes<32>, // indexed
  amount: Uint<128>
}
```

### `UnshieldedMint`

New unshielded tokens created.

Serialized size is 80.

```compact
struct UnshieldedMint {
  domainSep: Bytes<32>, // indexed
  tokenType: Bytes<32>, // indexed
  amount: Uint<128>
}
```

### `UnshieldedBurn`

Unshielded coin sent to the burn address.

Serialized size is 113.

```compact
struct UnshieldedBurn {
  sender: Either<ZswapCoinPublicKey, ContractAddress>, // indexed
  tokenType: Bytes<32>, // indexed
  amount: Uint<128>
}
```

### `Paused`

Contract operations suspended.

Serialized size is 0.

```compact
struct Paused {}
```

### `Unpaused`

Contract operations resumed.

Serialized size is 0.

```compact
struct Unpaused {}
```

### `Misc`

Miscellaneous event type.

Serialized size is 288.

```compact
struct Misc {
  name: Bytes<32>,
  payload: Bytes<256>
}
```

## Circuits and native types

### `some`

Constructs a [`Maybe<T>`](#maybe) containing an element of type `T`

```compact
circuit some<T>(value: T): Maybe<T>;
```

### `none`

Constructs a [`Maybe<T>`](#maybe) containing nothing

```compact
circuit none<T>(): Maybe<T>;
```

### `left`

Construct an [`Either<A, B>`](#either) containing the `A` item of the disjoint
union

```compact
circuit left<A, B>(value: A): Either<A, B>;
```

### `right`

Constructs an [`Either<A, B>`](#either) containing the `B` item of the disjoint
union

```compact
circuit right<A, B>(value: B): Either<A, B>;
```

### `transientHash`

This is a native circuit.

Builtin transient hash compression function

This function is a circuit-efficient compression function from arbitrary values
to field elements, which is not guaranteed to persist between upgrades. It
should not be used to derive state data, but can be used for consistency
checks.

Although this function returns a hash of its inputs, it is not considered sufficient
to protect its input from disclosure.
If its input contains any value returned from a witness, the program must acknowledge
disclosure (via a `disclose` wrapper) if the result can be stored in the public ledger,
returned from an exported circuit, or passed to another contract via a cross-contract call.

```compact
circuit transientHash<T>(value: T): Field;
```

### `transientCommit`

This is a native circuit.

Builtin transient commitment function

This function is a circuit-efficient commitment function over arbitrary
types, and a field element commitment opening, to field elements, which is not
guaranteed to persist between upgrades. It should not be used to derive state
data, but can be used for consistency checks.

Unlike `transientHash`, this function is considered sufficient to protect
its input from disclosure, under the assumption that the `rand` argument is
sufficiently random.
Thus, even if its input contains a value or values returned from one or more
witnesses, the program need not acknowledge disclosure (via a `disclose` wrapper) if
the result can be stored in the public ledger, returned from an exported circuit, or
passed to another contract via a cross-contract call.

```compact
circuit transientCommit<T>(value: T, rand: Field): Field;
```

### `persistentHash`

This is a native circuit.

Builtin persistent hash compression function

This function is a non-circuit-optimised compression function from arbitrary values
to a 256-bit bytestring. It is guaranteed to persist between
upgrades, and to consistently use the SHA-256 compression algorithm. It
*should* be used to derive state data, and not for consistency checks where
avoidable.

The note about disclosing under `transientHash` also applies to this function.

```compact
circuit persistentHash<T>(value: T): Bytes<32>;
```

### `persistentCommit`

This is a native circuit.

Builtin persistent commitment function

This function is a non-circuit-optimised commitment function from arbitrary
values representable in Compact, and a 256-bit bytestring opening, to a 256-bit
bytestring. It is guaranteed to persist between upgrades, and use the SHA-256
compression algorithm. It *should* be used to derive state data, and not for
consistency checks where avoidable.

The note about disclosing under `transientCommit` also applies to this function.

```compact
circuit persistentCommit<T>(value: T, rand: Bytes<32>): Bytes<32>;
```

### `degradeToTransient`

This is a native circuit.

This function "degrades" the output of a [`persistentHash`](#persistenthash)
or [`persistentCommit`](#persistentcommit) to a field element, which can then
be used in [`transientHash`](#transienthash) or
[`transientCommit`](#transientcommit).

```compact
circuit degradeToTransient(x: Bytes<32>) : Field;
```

### `upgradeFromTransient`

This is a native circuit.

This function "upgrades" a field element to the output of a
[`persistentHash`](#persistenthash) or [`persistentCommit`](#persistentcommit).

```compact
circuit upgradeFromTransient(x: Field): Bytes<32>;

```

### `keccak256`

This is a native circuit.

This function hashes its input using the Keccak-256 algorithm.  It returns the
32-byte digest.

```compact
circuit keccak256<T>(value: T): Bytes<32>;
```

### `sha512`

This is a native circuit.

This function hashes its input using the SHA-512 algorithm.  It returns the
64-byte digest.

```compact
circuit sha512<T>(value: T): Bytes<64>;
```

### `JubjubPoint`

This is a native type.

The type of points on the embedded elliptic curve.  It represents a pair of
affine x- and y-coordinates.  The coordinates are native `Field` (BLS12-381)
values.

### `JubjubScalar`

This is a native type.

The type of numeric values between 0 (inclusive) and the order of the
prime-order subgroup of the Jubjub embedded elliptic curve (exclusive).  It is
the type of the scalars used to multiply Jubjub curve points.

The maximum value (one less that the field order) is (decimal)
6554484396890773809930967563523245729705921265872317281365359162392183254198
and (hexadecimal)
0xe7db4ea6533afa906673b0101343b00a6682093ccc81082d0970e5ed6f72cb6.

### `constructJubjubPoint`

This is a native circuit.

This function constructs a [`JubjubPoint`](#jubjubpoint) from its x- and
y-coordinates.  Neither the standard library nor the Compact JavaScript runtime
package will actually verify that a constructed point actually lies on the
Jubjub curve.  The behavior of constructing or operating on an invalid Jubjub
curve point is undefined.  You will not normally be able to construct proofs
involving invalid Jubjub curve points.

```compact
circuit constructJubjubPoint(x: Field, y: Field): JubjubPoint;
```

### `jubjubPointX`

This is a native circuit.

This function extracts the x-coordinate from a [`JubjubPoint`](#jubjubpoint).

```compact
circuit jubjubPointX(pt: JubjubPoint): Field;
```

### `jubjubPointY`

This is a native circuit.

This function extracts the y-coordinate from a [`JubjubPoint`](#jubjubpoint).

```compact
circuit jubjubPointY(pt: JubjubPoint): Field;
```

### `Secp256k1Point`

This is a native type.

The type of points on the secp256k1 elliptic curve.  It represents a pair of
affine x- and y-coordinates.  The coordinates are `Secp256k1Base` values.
Secp256k1 points cannot be created in Compact, but they can be passed as circuit
arguments and returned from witness functions.  The behavior of operating on an
invalid secp256k1 curve point is undefined.  You will not normally be able to
construct proofs involving invalid secp256k1 curve points.

The (additive) identity point does not have a representation as a pair of
coordinates.  It is represented in Compact as `default<Secp256k1Point>`.

### `Secp256k1Base`

This is a native type.

The type of values between 0 (inclusive) and the order of the base field of the
secp256k1 elliptic curve (exclusive).  It is the type of the affine coordinates
of a point on that curve.

The maximum value (one less than the field order) is (decimal)
115792089237316195423570985008687907853269984665640564039457584007908834671662
and (hexadecimal)
0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2e.

### `Secp256k1Scalar`

This is a native type.

The type of numeric values betwen 0 (inclusive) and the order of the secp256k1
group (exclusive).  This is the type of the scalars used to multiply secp256k1
curve points.

The maximum value (one less than the field order) is (decimal)
115792089237316195423570985008687907852837564279074904382605163141518161494336
and (hexadecimal)
0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364140.

### `secp256k1PointX`

This is a native circuit.

This function extracts the affine x-coordinate from a
[`Secp256k1Point`](#secp256k1point).

```compact
circuit secp256k1PointX(pt: Secp256k1Point): Secp256k1Base;
```

### `secp256k1PointY`

This is a native circuit.

This function extracts the affine y-coordinate from a
[`Secp256k1Point`](#secp256k1point).

```compact
circuit secp256k1PointY(pt: Secp256k1Point): Secp256k1Base;
```

### `Secp256r1Point`

This is a native type.

The type of points on the secp256r1 elliptic curve.  It represents a pair of
affine x- and y-coordinates.  The coordinates are `Secp256r1Base` values.
Secp256r1 points cannot be created in Compact, but they can be passed as circuit
arguments and returned from witness functions.  The behavior of operating on an
invalid secp256r1 curve point is undefined.  You will not normally be able to
construct proofs involving invalid secp256r1 curve points.

The (additive) identity point does not have a representation as a pair of
coordinates.  It is represented in Compact as `default<Secp256r1Point>`.

### `Secp256r1Base`

This is a native type.

The type of values between 0 (inclusive) and the order of the base field of the
secp256r1 elliptic curve (exclusive).  It is the type of the affine coordinates
of a point on that curve.

The maximum value (one less than the field order) is (decimal)
115792089210356248762697446949407573530086143415290314195533631308867097853950
and (hexadecimal)
0xffffffff00000001000000000000000000000000fffffffffffffffffffffffe.

### `Secp256r1Scalar`

This is a native type.

The type of numeric values betwen 0 (inclusive) and the order of the secp256r1
group (exclusive).  This is the type of the scalars used to multiply secp256r1
curve points.

The maximum value (one less than the field order) is (decimal)
115792089210356248762697446949407573529996955224135760342422259061068512044368
and (hexadecimal)
0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632550.

### `secp256r1PointX`

This is a native circuit.

This function extracts the affine x-coordinate from a
[`Secp256r1Point`](#secp256r1point).

```compact
circuit secp256r1PointX(pt: Secp256r1Point): Secp256r1Base;
```

### `secp256r1PointY`

This is a native circuit.

This function extracts the affine y-coordinate from a
[`Secp256r1Point`](#secp256r1point).

```compact
circuit secp256r1PointY(pt: Secp256r1Point): Secp256r1Base;
```

### `Curve25519Point`

This is a native type.

The type of points on Curve25519 in its twisted Edwards form (the curve of
Ed25519).  It represents a pair of affine x- and y-coordinates.  The coordinates
are `Curve25519Base` values.  Curve25519 points cannot be created in Compact,
but they can be passed as circuit arguments and returned from witness functions.
The behavior of operating on an invalid Curve25519 point is undefined.  You will
not normally be able to construct proofs involving invalid Curve25519 points,
nor points outside the prime-order subgroup.

The (additive) identity point is `(0, 1)`.

### `Curve25519Base`

This is a native type.

The type of values between 0 (inclusive) and the order of the base field of
Curve25519, 2^255 - 19 (exclusive).  It is the type of the affine coordinates
of a point on that curve.

The maximum value (one less than the field order) is (decimal)
57896044618658097711785492504343953926634992332820282019728792003956564819948
and (hexadecimal)
0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffec.

### `Curve25519Scalar`

This is a native type.

The type of numeric values between 0 (inclusive) and the order of the
prime-order subgroup of Curve25519 (exclusive).  This is the type of the scalars
used to multiply Curve25519 points.

The maximum value (one less than the subgroup order) is (decimal)
7237005577332262213973186563042994240857116359379907606001950938285454250988
and (hexadecimal)
0x1000000000000000000000000000000014def9dea2f79cd65812631a5cf5d3ec.

### `curve25519PointX`

This is a native circuit.

This function extracts the affine x-coordinate from a
[`Curve25519Point`](#curve25519point).

```compact
circuit curve25519PointX(pt: Curve25519Point): Curve25519Base;
```

### `curve25519PointY`

This is a native circuit.

This function extracts the affine y-coordinate from a
[`Curve25519Point`](#curve25519point).

```compact
circuit curve25519PointY(pt: Curve25519Point): Curve25519Base;
```

### `ecAdd`

This is a native circuit.

This function adds two elliptic curve points. It is polymorphic for the
following types:
* [`JubjubPoint`](#jubjubpoint)s
* [`Secp256k1Point`](#secp256k1point)s.
* [`Secp256r1Point`](#secp256r1point)s.
* [`Curve25519Point`](#curve25519point)s.

```compact
circuit ecAdd(a: JubjubPoint, b: JubjubPoint): JubjubPoint;
circuit ecAdd(a: Secp256k1Point, b: Secp256k1Point): Secp256k1Point;
circuit ecAdd(a: Secp256r1Point, b: Secp256r1Point): Secp256r1Point;
circuit ecAdd(a: Curve25519Point, b: Curve25519Point): Curve25519Point;
```

### `ecNeg`

This is a native circuit.

This function negates an elliptic [`JubjubPoint`](#jubjubpoint). On the JubJub
twisted Edwards curve, the negation of `(x, y)` is `(-x, y)`.

```compact
circuit ecNeg(a: JubjubPoint): JubjubPoint;
```

### `ecMul`

This is a native circuit.

This function multiplies an elliptic curve point by a scalar. It is polymorphic for the
following types:
* [`JubjubPoint`](#jubjubpoint)s
* [`Secp256k1Point`](#secp256k1point)s.
* [`Secp256r1Point`](#secp256r1point)s.
* [`Curve25519Point`](#curve25519point)s.

```compact
circuit ecMul(a: JubjubPoint, b: JubjubScalar): JubjubPoint;
circuit ecMul(a: Secp256k1Point, b: Secp256k1Scalar): Secp256k1Point;
circuit ecMul(a: Secp256r1Point, b: Secp256r1Scalar): Secp256r1Point;
circuit ecMul(a: Curve25519Point, b: Curve25519Scalar): Curve25519Point;
```

### `ecMulGenerator`

This is a native circuit.

This function multiplies the primary group generator of a curve by a
scalar. It is polymorphic for the following types:
* [`JubjubPoint`](#jubjubpoint)s
* [`Secp256k1Point`](#secp256k1point)s.
* [`Secp256r1Point`](#secp256r1point)s.
* [`Curve25519Point`](#curve25519point)s.

```compact
circuit ecMulGenerator(b: JubjubScalar): JubjubPoint;
circuit ecMulGenerator(b: Secp256k1Scalar): Secp256k1Point;
circuit ecMulGenerator(b: Secp256r1Scalar): Secp256r1Point;
circuit ecMulGenerator(b: Curve25519Scalar): Curve25519Point;
```

### `neg`

This is a native circuit.

Negates a field element, i.e. returns the value `y` such that
`add(x, y)` is `0` in the field. Polymorphic function
that works over types: 
* `Secp256k1Base`
* `Secp256k1Scalar`
* `Secp256r1Base`
* `Secp256r1Scalar`
* `Curve25519Base`
* `Curve25519Scalar`

```compact
circuit neg(s: Secp256k1Base): Secp256k1Base;
circuit neg(s: Secp256k1Scalar): Secp256k1Scalar;
circuit neg(s: Secp256r1Base): Secp256r1Base;
circuit neg(s: Secp256r1Scalar): Secp256r1Scalar;
circuit neg(s: Curve25519Base): Curve25519Base;
circuit neg(s: Curve25519Scalar): Curve25519Scalar;
```

### `inv`

This is a native circuit.

Returns the multiplicative inverse of a field element, i.e. the value
`y` such that `mul(x, y)` is `1` in the field. Polymorphic function
that works over types: 
* `Secp256k1Base`
* `Secp256k1Scalar`
* `Secp256r1Base`
* `Secp256r1Scalar`
* `Curve25519Base`
* `Curve25519Scalar`

```compact
circuit inv(s: Secp256k1Base): Secp256k1Base;
circuit inv(s: Secp256k1Scalar): Secp256k1Scalar;
circuit inv(s: Secp256r1Base): Secp256r1Base;
circuit inv(s: Secp256r1Scalar): Secp256r1Scalar;
circuit inv(s: Curve25519Base): Curve25519Base;
circuit inv(s: Curve25519Scalar): Curve25519Scalar;
```

### `hashToCurve`

This is a native circuit.

This function maps arbitrary types to [`JubjubPoint`](#jubjubpoint)s.

Outputs are guaranteed to have unknown discrete logarithm with respect to
the group base, and any other output, but are not guaranteed to be unique (a
given input can be proven correct for multiple outputs).

Inputs of different types `T` may have the same output, if they have the same
field-aligned binary representation.

```compact
circuit hashToCurve<T>(value: T): JubjubPoint;
```

### `jubjubSchnorrVerify`

Verifies a Schnorr signature over the JubJub embedded curve. Takes a message
as a vector of `N` field elements, a [`JubjubSchnorrSignature`](#jubjubschnorrsignature),
and a verification key (a [`JubjubPoint`](#jubjubpoint) on the embedded curve).
Asserts that the verification key is not the identity (default) JubjubPoint, which is not permitted because it would make verification independent of the message.
Returns true if the signature is valid; false otherwise.

To actually enforce that a signature is valid in a Compact circuit, use an
`assert` that the result is true.

```compact
circuit jubjubSchnorrVerify<#N>(
          msg: Vector<N, Field>,
          signature: JubjubSchnorrSignature,
          pk: JubjubPoint
          ): Boolean;
```

### `secp256k1EcdsaVerify`

Verifies an ECDSA signature over the secp256k1 curve. Takes a 32-byte message
hash, a [`Secp256k1EcdsaSignature`](#secp256k1ecdsasignature), and a public key
(a [`Secp256k1Point`](#secp256k1point)).
Asserts that the verification key is not the identity (default) Secp256k1Point, which is not permitted because it would make verification independent of the message hash.
Returns true if the signature is valid; false otherwise.

The circuit takes `msgHash` as given and does not constrain it to any message.
The caller is expected to bind it to the actual message by hashing that message
in-circuit (e.g. with [`keccak256`](#keccak256) for Ethereum-style signatures or
[`persistentHash`](#persistenthash) for Bitcoin-style ones).

A wider digest (SHA-512, SHA3-512, ...) is verified by passing its leading 32
bytes, `slice<32>(digest, 0)`, which is the truncation FIPS 186-5 section 6.4.2
prescribes for a digest wider than the group order and therefore what signers
use.

To actually enforce that a signature is valid in a Compact circuit, use an
`assert` that the result is true.

```compact
circuit secp256k1EcdsaVerify(msgHash: Bytes<32>, sig: Secp256k1EcdsaSignature, pk: Secp256k1Point): Boolean;
```

### `secp256k1EthereumAddress`

Derives the 20-byte Ethereum-style address of a secp256k1 public key, i.e. the
low 20 bytes of the Keccak-256 hash of the [`Secp256k1Point`](#secp256k1point).

```compact
circuit secp256k1EthereumAddress(pk: Secp256k1Point): Bytes<20>;
```

### `secp256r1EcdsaVerify`

Verifies an ECDSA signature over the secp256r1 (also known as P256) curve. Takes
a 32-byte message hash, a [`Secp256r1EcdsaSignature`](#secp256r1ecdsasignature),
and a public key (a [`Secp256r1Point`](#secp256r1point)).
Asserts that the verification key is not the identity (default) Secp256r1Point.
Returns true if the signature is valid; false otherwise.

As for [`secp256k1EcdsaVerify`](#secp256k1ecdsaverify), the circuit takes
`msgHash` as given and does not constrain it to any message, and a wider digest
is verified by passing its leading 32 bytes.

To actually enforce that a signature is valid in a Compact circuit, use an
`assert` that the result is true.

```compact
circuit secp256r1EcdsaVerify(msgHash: Bytes<32>, sig: Secp256r1EcdsaSignature, pk: Secp256r1Point): Boolean;
```

### `ed25519Verify`

Verifies an Ed25519 signature (RFC 8032) over a message of `n` bytes. Takes the
message, an [`Ed25519Signature`](#ed25519signature), and a public key (a
[`Curve25519Point`](#curve25519point)). The message is hashed in-circuit with
SHA-512, as the standard prescribes.
This is plain Ed25519 only: signatures made with the Ed25519ctx or Ed25519ph
(pre-hashed) variants of RFC 8032 do not verify.
Asserts that the verification key is not the identity Curve25519Point.
Returns true if the signature is valid; false otherwise.

To actually enforce that a signature is valid in a Compact circuit, use an
`assert` that the result is true.

```compact
circuit ed25519Verify<#n>(msg: Bytes<n>, sig: Ed25519Signature, pk: Curve25519Point): Boolean;
```

### `merkleTreePathRoot`

Derives the Merkle tree root of a [`MerkleTreePath`](#merkletreepath), which
should match the root of the tree that this path originated from.

```compact
circuit merkleTreePathRoot<#n, T>(path: MerkleTreePath<n, T>): MerkleTreeDigest;
```

### `merkleTreePathRootNoLeafHash`

Derives the Merkle tree root of a [`MerkleTreePath`](#merkletreepath), which
should match the root of the tree that this path originated from. As opposed to
[`merkleTreePathRoot`](#merkletreepathroot), this variant assumes that
the tree leaves have already been hashed externally.

```compact
circuit merkleTreePathRootNoLeafHash<#n>(path: MerkleTreePath<n, Bytes<32>>): MerkleTreeDigest;
```

### `nativeToken`

Returns the token type of the native token

```compact
circuit nativeToken(): Bytes<32>;
```

### `tokenType`

Transforms a domain separator for the given contract into a globally namespaced
token type. A contract can issue tokens for its domain separators, which lets
it create new tokens, but due to collision resistance, it cannot mint tokens
for another contract's token type. This is used as the `color` field in 
[`ShieldedCoinInfo`](#shieldedcoininfo) and as arguments to functions like 
[`sendUnshielded`](#sendunshielded) and [`receiveUnshielded`](#receiveunshielded).

```compact
circuit tokenType(
  domain_sep: Bytes<32>,
  contractAddress: ContractAddress
): Bytes<32>;
```

### `mintShieldedToken`

Creates a new shielded coin, minted by this contract, and sends it to the given
recipient. Returns the corresponding [`ShieldedCoinInfo`](#shieldedcoininfo). This requires
inputting a unique nonce to function securely, it is left to the user how to
produce this. To mint a shielded token to the current contract, pass
`right<ZswapCoinPublicKey, ContractAddress>(kernel.self())` as the `recipient`.
A coin minted to the current contract is received by this circuit, so
[`receiveShielded`](#receiveshielded) must not be called on it.

```compact
circuit mintShieldedToken(
  domain_sep: Bytes<32>,
  value: Uint<64>,
  nonce: Bytes<32>,
  recipient: Either<ZswapCoinPublicKey, ContractAddress>
): ShieldedCoinInfo;
```

### `evolveNonce`

Deterministically derives a [`ShieldedCoinInfo`](#shieldedcoininfo) nonce from a counter index,
and a prior nonce.

```compact
circuit evolveNonce(
  index: Uint<128>,
  nonce: Bytes<32>
): Bytes<32>;
```

### `shieldedBurnAddress`

Returns a payment address that guarantees any shielded coins sent to it are burned.

```compact
circuit shieldedBurnAddress(): Either<ZswapCoinPublicKey, ContractAddress>;
```

### `receiveShielded`

Receives a shielded coin, adding a validation condition requiring this coin to be
present as an output addressed to this contract, and not received by another
call.  A call can receive a given coin once: receiving it a second time fails.
A coin that [`sendShielded`](#sendshielded),
[`sendImmediateShielded`](#sendimmediateshielded) or
[`mintShieldedToken`](#mintshieldedtoken) sends to this contract is already
received.

```compact
circuit receiveShielded(coin: ShieldedCoinInfo): [];
```

### `sendShielded`

Sends given value from a shielded coin owned by the contract to a recipient. Any change
is returned and should be managed by the contract.

Note that this does not currently create coin ciphertexts, so sending to a user
public key except for the current user will not lead to this user being
informed of the coin they've been sent. To send a shielded token to the current contract, pass
`right<ZswapCoinPublicKey, ContractAddress>(kernel.self())` as the `recipient`.
The coin sent to the current contract, and any change, are received by this
circuit, so [`receiveShielded`](#receiveshielded) must not be called on them.
A call can spend a given coin once: spending it a second time fails.

```compact
circuit sendShielded(input: QualifiedShieldedCoinInfo, recipient: Either<ZswapCoinPublicKey, ContractAddress>, value: Uint<128>): ShieldedSendResult;
```

### `sendImmediateShielded`

Like [`sendShielded`](#sendshielded), but for coins created within this transaction

```compact
circuit sendImmediateShielded(input: ShieldedCoinInfo, target: Either<ZswapCoinPublicKey, ContractAddress>, value: Uint<128>): ShieldedSendResult;
```

### `mergeCoin`

Takes two coins stored on the ledger, and combines them into one.  The two
coins must be different: merging a coin with itself fails.

```compact
circuit mergeCoin(
  a: QualifiedShieldedCoinInfo,
  b: QualifiedShieldedCoinInfo
): ShieldedCoinInfo;
```

### `mergeCoinImmediate`

Takes one coin stored on the ledger, and one created within this transaction,
and combines them into one

```compact
circuit mergeCoinImmediate(
  a: QualifiedShieldedCoinInfo,
  b: ShieldedCoinInfo
): ShieldedCoinInfo;
```

### `ownPublicKey`

This is a native witness.

Returns the [`ZswapCoinPublicKey`](#zswapcoinpublickey) of the end-user
creating this transaction.

```compact
witness ownPublicKey(): ZswapCoinPublicKey;
```

### `createZswapInput`

This is a native witness. It cannot be called in a contract's constructor.

Notifies the context to create a new Zswap input originating from this call.
Should typically not be called manually, prefer [`sendShielded`](#sendshielded) and
[`sendImmediateShielded`](#sendimmediateshielded) instead.

Like `transientCommit`, this function does not itself disclose its argument, so
passing witness-derived data to it does not require a `disclose` wrapper.

```compact
witness createZswapInput(coin: QualifiedShieldedCoinInfo): [];
```

### `createZswapOutput`

This is a native witness. It cannot be called in a contract's constructor.

Notifies the context to create a new Zswap output originating from this call.
Should typically not be called manually, prefer [`sendShielded`](#sendshielded) and
[`sendImmediateShielded`](#sendimmediateshielded), and [`receiveShielded`](#receiveshielded) instead.

Like `transientCommit`, this function does not itself disclose its argument, so
passing witness-derived data to it does not require a `disclose` wrapper.

```compact
witness createZswapOutput(coin: ShieldedCoinInfo, recipient: Either<ZswapCoinPublicKey, ContractAddress>): [];
```

### `mintUnshieldedToken`

Creates a new unshielded coin, minted by this contract, and sends it to the given
recipient. Returns the corresponding coin color. To mint an unshielded token to the current contract, pass
`left<ContractAddress, UserAddress>(kernel.self())` as the `recipient`.

```compact
circuit mintUnshieldedToken(
  domainSep: Bytes<32>,
  amount: Uint<64>,
  recipient: Either<ContractAddress, UserAddress>
): Bytes<32>;
```

### `sendUnshielded`

Sends the given amount of the given unshielded token (identified by the color) to the given recipient. No change is 
returned from this function. To send an unshielded token to the current contract, pass
`left<ContractAddress, UserAddress>(kernel.self())` as the `recipient`.

```compact
circuit sendUnshielded(color: Bytes<32>, amount: Uint<128>, recipient: Either<ContractAddress, UserAddress>): [];
```

### `receiveUnshielded`

Receives the given amount of the unshielded token identified by the color.

```compact
circuit receiveUnshielded(color: Bytes<32>, amount: Uint<128>): [];
```

### `unshieldedBalance`

Returns the contract's balance of the unshielded token of the given type. Note that this balance is not updated
during contract execution as a result of unshielded sends and receives. It is always fixed to the value provided
at the start of execution. Also note that using this function means transaction application will fail unless the
token balance at the time of transaction construction is exactly the same as the balance at the time of transaction
application. Unless you want to require that, prefer to use the balance comparison functions [`unshieldedBalanceLt`](#unshieldedbalancelt), 
[`unshieldedBalanceGte`](#unshieldedbalancegte), [`unshieldedBalanceGt`](#unshieldedbalancegt), and 
[`unshieldedBalanceLte`](#unshieldedbalancelte).

```compact
circuit unshieldedBalance(color: Bytes<32>): Uint<128>;
```

### `unshieldedBalanceLt`

Returns true if the unshielded balance of the contract for the given token type is less than the given value.

```compact
circuit unshieldedBalanceLt(color: Bytes<32>, amount: Uint<128>): Boolean;
```

### `unshieldedBalanceGte`

Returns true if the unshielded balance of the contract for the given token type is greater than or equal to the given value.

```compact
circuit unshieldedBalanceGte(color: Bytes<32>, amount: Uint<128>): Boolean;
```

### `unshieldedBalanceGt`

Returns true if the unshielded balance of the contract for the given token type is greater than the given value.

```compact
circuit unshieldedBalanceGt(color: Bytes<32>, amount: Uint<128>): Boolean;
```

### `unshieldedBalanceLte`

Returns true if the unshielded balance of the contract for the given token type is less than or equal to the given value.

```compact
circuit unshieldedBalanceLte(color: Bytes<32>, amount: Uint<128>): Boolean;
```


### `blockTimeLt`

Returns true if the current block time is less than the given value.

```compact
circuit blockTimeLt(time: Uint<64>): Boolean;
```

### `blockTimeGte`

Returns true if the current block time is greater than or equal to the given value.

```compact
circuit blockTimeGte(time: Uint<64>): Boolean;
```

### `blockTimeGt`

Returns true if the current block time is greater than the given value.

```compact
circuit blockTimeGt(time: Uint<64>): Boolean;
```

### `blockTimeLte`

Returns true if the current block time is less than or equal to the given value.

```compact
circuit blockTimeLte(time: Uint<64>): Boolean;
```

### `serialize<T, #N>`

Returns a byte vector of length `N` holding the byte encoding of a value of type `T`,
optionally followed by zeros.

The encoding is canonical: for each type `T` and length `N` that `serialize` accepts,
every value has exactly one encoding, and `serialize` always produces it.
Two values of such a type are equal if and only if their same-length encodings are equal.

`T` can be any type other than those containing contract types, `Opaque` types, or curve point types.
`N` must be at least the serialized size of `T`, which is determined by `T` alone;
otherwise the program is rejected at compile time.
If `N` is larger than the serialized size of `T`, the remaining bytes are zero.
The serialized size of each standard library event type is given in its description.

This is the same encoding that `emit` uses for event payloads, without any padding.
The encoding is not versioned and may change between Compact releases,
so bytes produced by `serialize` may not be accepted by `deserialize`
in a program compiled with a different compiler version.

```compact
circuit serialize<T, #N> (value: T): Bytes<N>;
```

### `deserialize<T, #N>`

Reconstructs a value of type `T` from a byte vector of length `N` holding its byte encoding,
optionally followed by arbitrary bytes.

`T` and `N` are subject to the same requirements as for `serialize`.
If `N` is larger than the serialized size of `T`, the remaining bytes are ignored and need not be zero.
Deserialization fails at run time if the bytes do not encode a value of type `T`:
for example, a `Boolean` encoded as a byte other than 0 or 1,
a `Field` or unsigned integer greater than the maximum value of its type,
or an enumeration index that is out of range.

For the foreign field types, an encoded integer that is not less than the field's order
is reduced modulo the order.
As a result, different byte vectors can deserialize to the same value.
Code that hashes, signs, or compares serialized bytes it has received
should use the deserialized value, or its canonical encoding produced by `serialize`,
rather than the bytes it received.

```compact
circuit deserialize<T, #N> (bytes: Bytes<N>): T;
```
