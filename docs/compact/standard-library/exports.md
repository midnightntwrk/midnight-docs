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

When compiling for ledger 10 (using `--feature-ledger-10` flag), a contract also stores and spends its
coins as `ShieldedCoinInfo`, so it is used in [`sendShielded`](#sendshielded),
[`mergeCoin`](#mergecoin) and [`createZswapInput`](#createzswapinput) as well.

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

**This struct type and circuits referencing it are not available when compiling for ledger 10 (by using `--feature-ledger-10` flag).**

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
documented in [Ledger data types](../reference/ledger-adt.mdx).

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

```compact
struct ShieldedSpend {
  nullifier: Bytes<32> // indexed
}
```

### `ShieldedReceive`

A contract accepts an incoming shielded coin.

`contractAddress` set when received by a contract, absent for user recipients.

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

```compact
struct ShieldedBurn {
  nullifier: Bytes<32>, // indexed
  amount: Maybe<Uint<128>>
}
```

### `UnshieldedSpend`

Public token sent from a sender.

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

```compact
struct UnshieldedMint {
  domainSep: Bytes<32>, // indexed
  tokenType: Bytes<32>, // indexed
  amount: Uint<128>
}
```

### `UnshieldedBurn`

Unshielded coin sent to the burn address.

```compact
struct UnshieldedBurn {
  sender: Either<ZswapCoinPublicKey, ContractAddress>, // indexed
  tokenType: Bytes<32>, // indexed
  amount: Uint<128>
}
```

### `Paused`

Contract operations suspended.

```compact
struct Paused {}
```

### `Unpaused`

Contract operations resumed.

```compact
struct Unpaused {}
```

### `Misc`

Miscellaneous event type.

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

### `Accumulator`

**available only when compiling for ledger 10 (`--feature-ledger-10`)**

This is a native type.

An accumulator holds the deferred final check of one or more proofs verified
inside a circuit by [`prepareVerification`](#prepareverification).  Nothing is
verified until the accumulator reaches
[`verifyAccumulator`](#verifyaccumulator), which exposes it so that the check
happens when the transaction's own proof is verified.

Each accumulator must be used exactly once.  An accumulator is used by:
* binding it with `const`,
* passing it to a circuit, to [`accumulate`](#accumulate), or to
  [`verifyAccumulator`](#verifyaccumulator),
* returning it from a circuit that is not exported, or
* yielding it from a branch of an `if` or a conditional expression (`? :`).

A circuit computes both branches of an `if`, so a branch cannot use an
accumulator bound outside the `if`; it can only use, or yield, accumulators it
produces itself.  The code after a `return` inside an `if` counts as the other
branch, so it cannot use them either: use such an accumulator before the `if`.
When both branches of an `if` return, every accumulator bound before it must
already be used.

A witness may return an accumulator, and an exported circuit may take one as
an argument: the accumulator an inner proof carries
(see [`prepareVerification`](#prepareverification)).  Such an accumulator can
only be used as `prepareVerification`'s public inputs, either as an element of a
tuple literal written there or as the whole argument, which binds it to the
inner proof.  It can get there directly, through `const` bindings and anonymous
circuits called on the spot, or by being yielded from a branch of an `if`.  It
cannot be passed to
`accumulate`, `verifyAccumulator`, or another circuit, nor returned: on its own
it proves nothing, since a prover can always supply one that passes.
Otherwise an accumulator cannot be stored in a ledger field, passed to a
witness or to a circuit of another contract, returned from an exported circuit,
or placed in a tuple, vector, or structure.  It cannot
be compared, serialized, or deserialized, and it has no default value.
`disclose` passes an accumulator through unchanged.  An accumulator bound
outside a `for` loop, `map`, or `fold` cannot be used inside it.

### `verifyProof`

**available only when compiling for ledger 10 (`--feature-ledger-10`)**

This is a native circuit.

Verifies one inner proof.  It is called as `verifyProof(vk, publicInputs, proof)`
and returns nothing:

```compact
verifyProof("inner.verifier", [x, y], disclose(innerProof()));
```

It is short for
`verifyAccumulator(prepareVerification(vk, publicInputs, proof))`, so it takes
the arguments of [`prepareVerification`](#prepareverification) and follows all
of its rules, and the proof is checked when the transaction's own proof is
verified.  Use `prepareVerification` and [`accumulate`](#accumulate) instead
to verify several proofs with one accumulator, which is cheaper than verifying
each separately.

### `prepareVerification`

**available only when compiling for ledger 10 (`--feature-ledger-10`)**

This is a native circuit.

Partially verifies an inner proof in-circuit and returns an
[`Accumulator`](#accumulator) holding its deferred final check.  The proof is
verified only once that accumulator reaches
[`verifyAccumulator`](#verifyaccumulator), possibly combined with others by
[`accumulate`](#accumulate).

It is called as `prepareVerification(vk, publicInputs, proof)` and returns an
`Accumulator`:

* `vk` must be a string literal naming the inner proof's verifying key file,
  whose name ends in `.verifier`.  The compiler looks for a relative name first
  in the directory of the file containing the call, then along the compact path,
  reads the file at compile time, and embeds the key in the circuit.  The file
  must be a non-empty regular file, not a symbolic link, of at most 1 MiB.  It
  holds the key as midnight-zk-stdlib 3 writes it (`MidnightVK::write` with
  `SerdeFormat::Processed`), the form ZKIR 4 reads.  A key written for ZKIR 3 is
  in an older form, which is refused when the circuit's keys are generated: the
  inner circuit's key must be generated again.
* `publicInputs` are the inner proof's public inputs: any value made only of
  `Field`, `Uint`, and `Boolean` values, such as a tuple `[x, y]`, a
  `Vector<n, Field>`, or a structure.  Each `Field`, `Uint`, and `Boolean` is
  one field of the inner proof's instance, in order, with a structure's fields
  in the order it declares them.  `prepareVerification` takes no generic
  arguments.
* `proof` is the inner proof, an `Opaque<"Uint8Array">`, typically returned
  by a witness and so wrapped in `disclose` (see below).  It must be a proof as
  midnight-zk-stdlib 3 makes it with the Poseidon transcript.  The proofs
  Midnight's proof server makes for Compact circuits use a Blake2b transcript,
  so they are refused: a Compact circuit's own proof cannot be an inner proof.

```compact
const acc = prepareVerification("inner.verifier", [x, y], disclose(innerProof()));
```

An inner proof that verified proofs of its own, such as a step of an IVC
chain, carries an [`Accumulator`](#accumulator) in its instance.  That
accumulator may be an element of a tuple literal written as `publicInputs`, or
the whole of `publicInputs` when the instance holds nothing else.  It is
returned by a witness or passed as an argument of the exported circuit, and
either way is built in TypeScript with `Accumulator.fromPublicInputs`.  Its
encoding takes its place in the instance, binding it to the inner proof, and
it is accumulated into the result, so that its check happens too:

```compact
const acc = prepareVerification("ivc.verifier", [steps, disclose(carried())], disclose(ivcProof()));
```

The accumulator's position in `publicInputs` must match the inner circuit's
instance; the example above assumes an inner circuit that carries it last.

Pass a carried accumulator as an `Accumulator`, never as its fields.  The
same values passed as `Field`s still match the inner proof's instance, so the
proof verifies, but the accumulator is never accumulated and its check never
happens.  The compiler cannot catch this, since a verifying key does not
record whether its proof carries an accumulator.

A circuit that calls `prepareVerification`, directly or through another
circuit, is impure.  In a branch that is not taken, `prepareVerification`
consumes no proof and its accumulator is trivially valid.  A constructor cannot
call it, directly or through another circuit: a constructor is not proved on
chain, so the verification would never take effect.

When the circuit runs, `prepareVerification` checks the proof against the key
and the public inputs, final check included, and fails if the proof is
malformed, was made for another key, or does not hold for those public inputs.
So a bad inner proof is refused when the circuit is called, before anything is
sent to a proof server.  The check is skipped when an accumulator among the
public inputs was computed by the circuit rather than supplied to it, as
its value is not known until the circuit is proved; such a proof is still
refused when the circuit is proved.  Likewise, a carried accumulator's own final
check happens only when the circuit is proved: the check here confirms that the
inner proof carries it, not that it holds.

The circuit shows that some proof verifies against the key for these public
inputs.  It does not bind the value of `proof` to that proof: a prover can give
the circuit one value as `proof` and have a different valid proof verified.  So
a hash or a stored copy of `proof` does not identify the proof that was
verified.  Any claim the contract expects the inner proof to attest to must be
bound through the inner proof's public inputs.  To stop an action being
replayed, bind there an identifier that every valid proof of that action
shares, and have the contract reject identifiers it has already used.  One the
prover can choose afresh for each proof stops nothing.

Whether a `prepareVerification` runs can be observed, so calling it in a branch
whose condition depends on witness data discloses that condition.  The
accumulator `verifyAccumulator` exposes is a deterministic function of the
public inputs and the proof: verifying the same inner proof on its own in two
transactions exposes the same accumulator and makes them linkable, and combined
with other accumulators it may still be linkable.  So the public inputs,
including any accumulator among them, and the proof are treated as disclosed,
and ones derived from witness data must be wrapped in `disclose`.

For example, this circuit verifies two proofs of the same value against
different keys:

```compact
import CompactStandardLibrary;

witness proofA(): Opaque<"Uint8Array">;
witness proofB(): Opaque<"Uint8Array">;

export ledger attested: Field;

export circuit attest(x: Field): [] {
  attested = disclose(x);
  const a = prepareVerification("a.verifier", [attested], disclose(proofA()));
  const b = prepareVerification("b.verifier", [attested], disclose(proofB()));
  verifyAccumulator(accumulate(a, b));
}
```

### `accumulate`

**available only when compiling for ledger 10 (`--feature-ledger-10`)**

This is a native circuit.

Combines two or more [`Accumulator`](#accumulator)s into one, which is valid
if and only if all of them are.  It is called as `accumulate(a, b, ...)` with
any number of accumulators, at least two, and returns an `Accumulator`:

```compact
verifyAccumulator(accumulate(a, b, c));
```

### `verifyAccumulator`

**available only when compiling for ledger 10 (`--feature-ledger-10`)**

This is a native circuit.

Exposes an [`Accumulator`](#accumulator) so that the final check of every proof
it holds happens when the transaction's own proof is verified.  Each
`verifyAccumulator` exposes a separate accumulator, so combining accumulators
with [`accumulate`](#accumulate) and verifying the result once is cheaper than
verifying each separately.

```compact
circuit verifyAccumulator(acc: Accumulator): [];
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

#### When compiling for ledger 9

```compact
circuit sendShielded(input: QualifiedShieldedCoinInfo, recipient: Either<ZswapCoinPublicKey, ContractAddress>, value: Uint<128>): ShieldedSendResult;
```

#### When compiling for ledger 10

```compact
circuit sendShielded(input: ShieldedCoinInfo, recipient: Either<ZswapCoinPublicKey, ContractAddress>, value: Uint<128>): ShieldedSendResult;
```

The input is a coin the contract owns, whether an earlier transaction created it or this one does.

### `sendImmediateShielded`

Like [`sendShielded`](#sendshielded), but for coins created within this transaction

```compact
circuit sendImmediateShielded(input: ShieldedCoinInfo, target: Either<ZswapCoinPublicKey, ContractAddress>, value: Uint<128>): ShieldedSendResult;
```

**This circuit is not available when compiling for ledger 10 (`--feature-ledger-10`).**

### `mergeCoin`

Takes two coins stored on the ledger, and combines them into one.  The two
coins must be different: merging a coin with itself fails.

#### When compiling for ledger 9

```compact
circuit mergeCoin(
  a: QualifiedShieldedCoinInfo,
  b: QualifiedShieldedCoinInfo
): ShieldedCoinInfo;
```

#### When compiling for ledger 10

```compact
circuit mergeCoin(
  a: ShieldedCoinInfo,
  b: ShieldedCoinInfo
): ShieldedCoinInfo;
```

Either coin may be one an earlier transaction created or one this transaction creates.

### `mergeCoinImmediate`

Takes one coin stored on the ledger, and one created within this transaction,
and combines them into one

```compact
circuit mergeCoinImmediate(
  a: QualifiedShieldedCoinInfo,
  b: ShieldedCoinInfo
): ShieldedCoinInfo;
```

**This circuit is not available when compiling for ledger 10 (`--feature-ledger-10`).**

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

#### When compiling for ledger 9

```compact
witness createZswapInput(coin: QualifiedShieldedCoinInfo): [];
```

#### When compiling for ledger 10

```compact
witness createZswapInput(coin: ShieldedCoinInfo): [];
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

Returns a byte vector of length `N` holding the serialized value of `value`:
two version bytes (`[0x0, 0x0]` for serialization format 0.0),
then the raw serialized representation, then zeros.

The encoding is canonical: for each type `T` and length `N` that `serialize` accepts,
every value has exactly one encoding, and `serialize` always produces it.
Two values of such a type are equal if and only if their same-length encodings are equal.

`T` can be any type other than those containing contract types, `Opaque` types, curve point types,
or [`Accumulator`](#accumulator).
The serialized size of `T` is two version bytes plus the size of its raw serialized representation,
and is determined by `T` alone.
`N` must be at least the serialized size of `T`; otherwise the program is rejected at compile time.
If `N` is larger than the serialized size of `T`, the remaining bytes are zero.

The encoding is versioned.  Format 0.0 will not change; a later format will use different version bytes,
which `deserialize` in a program compiled for format 0.0 will reject rather than misreading.

An event's payload is the raw serialized representation, without version bytes or padding.

```compact
circuit serialize<T, #N> (value: T): Bytes<N>;
```

### `deserialize<T, #N>`

Reconstructs a value of type `T` from a byte vector of length `N` holding its serialized value
(two version bytes, then its raw serialized representation),
optionally followed by arbitrary bytes.

`T` and `N` are subject to the same requirements as for `serialize`.
If `N` is larger than the serialized size of `T`, the remaining bytes are ignored and need not be zero.
Deserialization fails at run time if the first two bytes are not the version bytes of `T`
(`[0x0, 0x0]` for serialization format 0.0),
or if the remaining bytes do not encode a value of type `T`:
for example, a `Boolean` encoded as a byte other than 0 or 1,
a `Field` or unsigned integer greater than the maximum value of its type,
or an enumeration index that is out of range.

For `JubjubScalar` and the foreign field types,
an encoded integer that is not less than the field's order is reduced modulo the order.
As a result, different byte vectors can deserialize to the same value.
Code that hashes, signs, or compares serialized bytes it has received
should use the deserialized value, or its canonical encoding produced by `serialize`,
rather than the bytes it received.

```compact
circuit deserialize<T, #N> (bytes: Bytes<N>): T;
```
