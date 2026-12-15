// This file is part of midnight-docs.
// Copyright (C) Midnight Foundation
// SPDX-License-Identifier: Apache-2.0
// Licensed under the Apache License, Version 2.0 (the "License");
// You may not use this file except in compliance with the License.
// You may obtain a copy of the License at
// http://www.apache.org/licenses/LICENSE-2.0
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';

const releases = [
  {
    version: '9.1.0.2',
    status: 'LATEST',
    date: '16 November 2026',
    summary: 'Client-side patch on the ledger 9 line: fixes transcript partitioning and WASM contract state loading, with proof server 9.0.2',
    details: [
      'Client-side patch release that promotes 9.1.0.2-rc.0 after QA approval. It does not change transaction validation, state hashes, or anything a node computes, and the node needs no change.',
      'Transcript partitioning now sizes the guaranteed section against the predicted transaction time-to-dismiss allowance and rehearses each call with the widest commitment tree indices the chain could assign.',
      'New `TransactionShape` API: callers can pass the expected shape of the final transaction through `partition_transcripts_with_tx_shape`, `Transaction::add_calls_with_tx_shape`, and the optional WASM `expectedTxShape` argument.',
      'The WASM API now loads contract state that an ordinary map write can leave in a non-canonical trie shape, through the scoped `ALLOW_SHORT_EXTENSION_CHAINS` leniency in `midnight-storage` 3.1.0. Nodes and consensus code must never enable it.',
      'Proof server 9.0.2 moves to ZKIR v3 3.2.1, which fixes proving for Compact circuits whose chip requirements earlier versions missed, passes `docker run` arguments through to the server, and sets `MIDNIGHT_PP=/var/cache/midnight/zk-params`.',
      'No breaking changes, no deprecations, and no required configuration updates. The new WASM arguments are optional and the new Rust functions sit beside the existing ones.',
      'npm packages: `@midnightntwrk/ledger-v9` 1.0.2 and `@midnightntwrk/onchain-runtime-v4` 4.0.2, also published under the legacy `@midnight-ntwrk` scope. Crates: `midnight-ledger-v9` 1.0.2, `midnight-storage` 3.1.0, and `midnight-transient-crypto` 3.1.0.',
    ],
    artifacts: [
      { name: 'Ledger', url: 'https://www.npmjs.com/package/@midnightntwrk/ledger-v9' },
      { name: 'Onchain Runtime', url: 'https://www.npmjs.com/package/@midnightntwrk/onchain-runtime-v4' },
      { name: 'Proof Server', url: 'https://hub.docker.com/r/midnightntwrk/proof-server' },
      { name: 'Proof server GitHub release', url: 'https://github.com/midnightntwrk/midnight-ledger/releases/tag/proof-server-9.0.2' },
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/midnight-ledger/releases/tag/ledger-9.1.0.2' },
    ],
    link: '/relnotes/ledger/ledger-9-1-0-2',
  },
  {
    version: '9.1.0.1',
    status: 'SUPPORTED',
    date: '6 November 2026',
    summary: 'First ledger 9 release: Mainnet runs it after the ledger 9 network upgrade, with proof server 9.0.0. Builder packages carry ledger 9.1.0.0',
    details: [
      'Mainnet moved to ledger 9 at the ledger 9 network upgrade on 6 November 2026. On 7 November 2026, Preview relaunched as a new chain that runs ledger 9.1.0.1, and on 9 November 2026, Preprod moved to ledger 9.1.0.1 in place.',
      'Ledger 8 transactions do not decode on ledger 9. DApps need wallet SDK 2.0.0, Midnight.js 5.0.0, and indexer 4.4.101. Indexer operators must re-index from genesis.',
      'Every Mainnet validator and RPC node must upgrade from node 1.0.400 (or from 2.1.100) directly to node 2.1.101 before the governance upgrade. A node on 1.0.400 stops at the upgrade block.',
      'Adds contract-to-contract calls and event emission (first phase, unshielded data only), ECDSA signature verification, native Keccak hashing, native secp256k1, and ZKIR 3.2.0. Compile with Compact toolchain 0.36.0 (language version 0.28.0, Compact runtime 0.21.0).',
      'The tested upgrade rehearsal checks that a smart contract deployed before the upgrade can still be called. In an earlier devnet test, artifacts from toolchain 0.31.1 kept working with the ZK config provider set to `verify: \'require-if-present\'`, and Midnight.js 5.0.0 refuses artifacts from other toolchains, such as 0.30.0, with `EraMismatchError`.',
      'DUST state resets once at the upgrade and NIGHT balances do not change. On Mainnet, every registration is replayed automatically to its full cap, so Mainnet users do not need to do anything. Transactions submitted during the replay (about 48 blocks) wait in the transaction pool and are included once it ends.',
      'A fee floor, `min_block_price`, applies from the first block after the upgrade, so fees rise slightly. Update fee estimation before the upgrade.',
      'Contract action subscriptions opened without an offset now deliver only new actions. Pass an explicit offset, such as height `0`, to replay history. Midnight.js 5.0.0 does this.',
      'Proof server 9.0.0 is the proof server for ledger 9. Pin it by image digest. Its default job capacity is now 10 instead of 0 (no limit).',
      'npm packages: `@midnightntwrk/ledger-v9` 1.0.0 and `@midnightntwrk/onchain-runtime-v4` 4.0.0. The on-chain runtime major version is in the package name.',
    ],
    artifacts: [
      { name: 'Ledger', url: 'https://www.npmjs.com/package/@midnightntwrk/ledger-v9' },
      { name: 'Onchain Runtime', url: 'https://www.npmjs.com/package/@midnightntwrk/onchain-runtime-v4' },
      { name: 'Proof Server', url: 'https://hub.docker.com/r/midnightntwrk/proof-server' },
      { name: 'Proof server GitHub release', url: 'https://github.com/midnightntwrk/midnight-ledger/releases/tag/proof-server-9.0.0' },
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/midnight-ledger/releases/tag/ledger-9.1.0.0' },
    ],
    link: '/relnotes/ledger/ledger-9-1-0-1',
  },
  {
    version: '8.1.3',
    status: 'SUPPORTED',
    date: '2 October 2026',
    summary: 'Security patch for critical advisory GHSA-wr7g-rr4v-jmj8: stricter validity rules for contract call transcripts',
    details: [
      'Preprod ran ledger 8.1.3 until its ledger 9 upgrade on 9 November 2026. Mainnet and Preprod now run ledger 9.1.0.2 on node 2.1.300, and Preview runs ledger 9.1.0.1 on node 2.1.101.',
      'Before this release, an attacker could get past the one-time checks of a smart contract, for example to claim the same payout more than once.',
      'Contract call transcripts must use canonical field values in `push`, `pushs`, and `idx`-style path keys. A Merkle tree in `push` or `pushs` must be empty, and transcripts cannot contain `noop` with a count of 0.',
      'A node on 8.1.3 rejects some contract calls that a node on 8.1.2 accepts, so every block producer should run 8.1.3. Node 1.0.400 includes it.',
      'For transactions built with the Compact compiler and Midnight.js, nothing changes: the wire format, stored state, and TypeScript declarations match 8.1.2.',
      'Ledger 8.1.3 does not rewrite existing contract state. If your smart contract uses a `Set` or `Map` as a one-time guard with keys that contain a `Field`, such as `Set<Field>` or a struct key with a `Field` member, read the advisory and check the state of your contract.',
      'The proof server image `midnightntwrk/proof-server:8.1.3` is on Docker Hub, with a signed build manifest on the `proof-server-8.1.3` GitHub release. Docker Hub has no image for ledger 8.1.1 or 8.1.2.',
      'Rust API: in `onchain-vm`, `Key::Value` holds `AlignedValueChecked` and `Op::Push` holds `StateValue<D, AlignedValueChecked>`. Convert with `AlignedValueChecked::try_from` or `StateValue::try_into_checked`.',
    ],
    artifacts: [
      { name: 'Ledger', url: 'https://www.npmjs.com/package/@midnightntwrk/ledger-v8' },
      { name: 'Onchain Runtime', url: 'https://www.npmjs.com/package/@midnightntwrk/onchain-runtime-v3' },
      { name: 'Proof Server', url: 'https://hub.docker.com/r/midnightntwrk/proof-server' },
      { name: 'Proof server GitHub release', url: 'https://github.com/midnightntwrk/midnight-ledger/releases/tag/proof-server-8.1.3' },
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/midnight-ledger/releases/tag/ledger-8.1.3' },
      { name: 'Security advisory', url: 'https://github.com/midnightntwrk/midnight-ledger/security/advisories/GHSA-wr7g-rr4v-jmj8' },
    ],
    link: '/relnotes/ledger/ledger-8-1-3',
  },
  {
    version: '8.1.2',
    status: 'UNSUPPORTED',
    date: '24 August 2026',
    summary: 'Security patch hardening deserialization: non-canonical encodings and invariant-violating values are rejected',
    details: [
      'Affected by the critical advisory GHSA-wr7g-rr4v-jmj8, which ledger 8.1.3 fixes. Mainnet, Preview, and Preprod now run ledger 9.',
      'Hardens low-level deserialization across `serialize`, `base-crypto`, `storage`, `onchain-state`, `onchain-vm`, and `transient-crypto`: non-canonical encodings and values violating type invariants no longer decode.',
      'An 8.1.2 node rejects data an 8.1.1 node accepts; the change is breaking only for environments containing maliciously formed transactions.',
      'Delivered to mainnet nodes prior to the public release.',
      'Fixes several panic and overflow paths: `DustParameters::time_to_cap` zero-divide guard, saturating Dust `seq` increments and delta accumulation, and Zswap binding randomness extraction no longer panics.',
      'All bumps are patch-level with internal dependencies pinned exactly, so consumers cannot resolve past the fix.',
    ],
    artifacts: [
      { name: 'Ledger', url: 'https://www.npmjs.com/package/@midnightntwrk/ledger-v8' },
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/midnight-ledger/releases/tag/ledger-8.1.2' },
    ],
    link: '/relnotes/ledger/ledger-8-1-2',
  },
  {
    version: '8.1.1',
    status: 'UNSUPPORTED',
    date: '31 July 2026',
    summary: 'Patch release with array-handling test coverage and an npm scope change to `@midnightntwrk`',
    details: [
      'Affected by the critical advisory GHSA-wr7g-rr4v-jmj8, which ledger 8.1.3 fixes. Mainnet, Preview, and Preprod now run ledger 9.',
      'No protocol, serialization, or API behavior changes for well-formed transactions.',
      'Added test coverage for array handling.',
      'Clippy 1.97 lint cleanups across the workspace.',
      'npm packages now publish under the `@midnightntwrk` scope; update dependencies such as `@midnight-ntwrk/ledger-v8` to `@midnightntwrk/ledger-v8`.',
    ],
    artifacts: [
      { name: 'Ledger', url: 'https://www.npmjs.com/package/@midnightntwrk/ledger-v8' },
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/midnight-ledger/releases/tag/ledger-8.1.1' },
    ],
    link: '/relnotes/ledger/ledger-8-1-1',
  },
  {
    version: '8.1.0',
    status: 'UNSUPPORTED',
    date: '13 May 2026',
    summary: 'Storage layer improvements, deadlock fixes, and enhanced wallet WASM bindings',
    details: [
      'Affected by the critical advisory GHSA-wr7g-rr4v-jmj8, which ledger 8.1.3 fixes. Mainnet, Preview, and Preprod now run ledger 9.',
      'Added incremental garbage collector in `storage-core` with time-bounded execution',
      'Allowed ParityDB to use existing instance and share backends through generic `Deref`',
      'Fixed race condition in `force_as_arc` that could cause deadlocks',
      'Fixed panic in `Sp` serialization with mixed promoted/unpromoted keys',
      'Fixed memory leak from pending `Update` not removed before `cache_insert_new_key`',
      'Corrected `Sp::into_tracked` behavior',
      'Exposed finer-grained control and event contents for wallet in WASM bindings',
    ],
    artifacts: [
      { name: 'Ledger', url: 'https://www.npmjs.com/package/@midnight-ntwrk/ledger-v8' },
      { name: 'Onchain Runtime', url: 'https://www.npmjs.com/package/@midnight-ntwrk/onchain-runtime-v3' },
      { name: 'Proof Server', url: 'https://hub.docker.com/r/midnightntwrk/proof-server/' }
    ],
    link: '/relnotes/ledger/ledger-8-1-0',
  },
  {
    version: '8.0.3',
    status: 'UNSUPPORTED',
    date: '20 March 2026',
    summary: 'Summary of v8.0.3',
    details: [
      'Affected by the critical advisory GHSA-wr7g-rr4v-jmj8, which ledger 8.1.3 fixes. Mainnet, Preview, and Preprod now run ledger 9.',
      'Fixed transcript partitioning issues in transaction construction.',
      'Corrected accounting of unshielded inputs and outputs so they are not incorrectly treated as gas usage.',
      'Accounted for proof verification time in processing budget calculations.',
      'Used the smaller possible proof size as the budget baseline.',
      'Fixed malformed Zswap input/output construction in certain `addCalls` flows.',
      'No node or indexer-side processing changes.'
    ],
    artifacts: [
      { name: 'Ledger', url: 'https://www.npmjs.com/package/@midnight-ntwrk/ledger-v8' },
      { name: 'Onchain Runtime', url: 'https://www.npmjs.com/package/@midnight-ntwrk/onchain-runtime-v3' },
      { name: 'Proof Server', url: 'https://hub.docker.com/r/midnightntwrk/proof-server/' }
    ],
    link: '/relnotes/ledger/ledger-8-0-3',
  },
  {
    version: '8.0.2',
    status: 'UNSUPPORTED',
    date: '12 March 2026',
    summary: 'Summary of v8.0.2',
    details: [
      'Affected by the critical advisory GHSA-wr7g-rr4v-jmj8, which ledger 8.1.3 fixes. Mainnet, Preview, and Preprod now run ledger 9.',
      'Fixed DUST change computation for DUST spent during registration.',
      'Fixed Merkle tree canonicity behavior.',
      'Added last block time context variable.',
      'Added `LedgerState::with_genesis_settings` constructor for explicit genesis parameterization.',
      'Added native Arm proof server build support.',
      'Resolved sequencing-check iteration non-determinism and changed divide-by-zero in `dust.rs` from panic to error.'
    ],
    artifacts: [
      { name: 'Ledger', url: 'https://www.npmjs.com/package/@midnight-ntwrk/ledger-v8' },
      { name: 'Onchain Runtime', url: 'https://www.npmjs.com/package/@midnight-ntwrk/onchain-runtime-v3' },
      { name: 'Proof Server', url: 'https://hub.docker.com/r/midnightntwrk/proof-server/' }
    ],
    link: '/relnotes/ledger/ledger-8-0-2',
  },
  {
    version: '7.0.0',
    status: 'UNSUPPORTED',
    date: '27 January 2026',
    summary: 'Summary of v7.0.0',
    details: [
      'Switched to Midnight SRS and midnight-zk 1.0.',
      'Introduced `addCalls` endpoint for transcript partitioning with Zswap components.',
      'Changed pricing structure to use overall cost with dimension weightings.',
      'Completely disabled treasury access.',
      'Fixed multiple critical bugs including token type computation, contract balancing.',
      'Applied security audit fixes from Least Authority.',
    ],    
    artifacts: [
      { name: 'Ledger', url: 'https://www.npmjs.com/package/@midnight-ntwrk/ledger-v7' },
      { name: 'Onchain Runtime', url: 'https://www.npmjs.com/package/@midnight-ntwrk/onchain-runtime-v2' },
      { name: 'Proof Server', url: 'https://hub.docker.com/r/midnightntwrk/proof-server/' }
    ],
    link: '/relnotes/ledger/ledger-7-0-0',
  },
  {
    version: '4.0.0',
    status: 'DEPRECATED',
    date: '12 May 2025',
    summary: 'Summary of Release 4.0.0',
    details: [
      'Integrated with the new storage model, making required objects `Storable` to allow storing MPT leafs as `Sp`s.',
      'Added segment IDs to Zswap constructors. These should be set to `1` for fallible offers, and `0` for guaranteed offers.',
      'Renamed `ZswapLocalStateNoKeys` to `ZswapLocalState`, removing the existing (with keys) state.',
      'Switch from Pluto-Eris to BLS12-381.',
      'Switched to using data providers instead of direct prover keys and parameters.',
      'Add a data provider to fetch key material for Midnight. The source of this may be overridden with the `MIDNIGHT_PARAM_SOURCE` environment variable.',
    ],    
    artifacts: [
      { name: 'Ledger', url: 'https://www.npmjs.com/package/@midnight-ntwrk/ledger' },
      { name: 'Zswap', url: 'https://www.npmjs.com/package/@midnight-ntwrk/ledger?activeTab=versions' },
      { name: 'Onchain Runtime', url: 'https://www.npmjs.com/package/@midnight-ntwrk/onchain-runtime?activeTab=versions' },
    ],
    link: '/relnotes/ledger/ledger-4-0-0',
  },
  {
    version: '3.0.6',
    status: 'DEPRECATED',
    date: '22 January 2025',
    summary: 'Summary of Release 3.0.6',
    details: [
      "Introduced `coinCommitment` and `coinNullifier` functions.",
      "Introduced API separating keys from Zswap local state to Zswap packages.",
      "Catch breaking change in `midnight-storage-0.3`, where the serialization shape of `Map` changed. This required minor version bumps on all types with nested `Map` structures.",
      "Some data structures are no longer directly constructable due to added private fields: `Transaction` is no longer a public structured enum. Its components have been extracted into `StandardTransaction` and `ClaimMintTransaction`, which are now private.",
      "`ContractCall`, `ContractDeploy`, and `MaintenanceUpdate` are now private.",
      "Use the `transaction-construction` feature and its methods to construct transactions.",
      "Changes in `midnight-storage-0.3` affected serialization, requiring updates for types with nested `Map` structures.",
      "Fixed a security bug in Schnorr proofs using incorrect information in in-memory environments.",
      "Removed various instances of triggerable panics in the ledger.",
      "Removed vulnerability in balance checking (breaking change for a minority of transactions).",
      "Fixed Schnorr proofs not surviving serialization.",
      "Fixed a security-related issue with Schnorr proofs in in-memory environments.",
      "Fixed transaction re-serialization issues.",
      "Fixed WASM `checkProofData` endpoint.",
      "Fixed WASM API `fees` endpoint.",
      "Fixed maintenance update Schnorr proofs not persisting after serialization.",
      "Fixed debug logging removal from the proof server."
    ],
    artifacts: [
      { name: 'Ledger', url: 'https://www.npmjs.com/package/@midnight-ntwrk/ledger' },
      { name: 'Zswap', url: 'https://www.npmjs.com/package/@midnight-ntwrk/ledger?activeTab=versions' },
      { name: 'Onchain Runtime', url: 'https://www.npmjs.com/package/@midnight-ntwrk/onchain-runtime?activeTab=versions' },
    ],
    link: '/relnotes/ledger/ledger-3-0-6',
  }
];

releases.forEach((release, index) => {
  release.id = index + 1;
});

// Ensure versions are sorted with the latest at the top
const sortedVersions = releases
  .map(release => release.version)
  .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));

const versions = ['All', ...sortedVersions];

// Extract unique statuses and keep "All" at the top
const sortedStatuses = ['All', ...new Set(releases.map(release => release.status))];

// Open on the release marked LATEST. Without one, open on the highest version.
const latestRelease = releases.find(release => release.status === 'LATEST');
const latestVersion = latestRelease?.version ?? (sortedVersions.length > 0 ? sortedVersions[0] : 'All');

// Helper to determine version prefix from pathname
function getVersionPrefix(pathname) {
  const versionMatch = pathname.match(/^\/(next|\d+\.\d+\.\d+)(\/|$)/);
  if (versionMatch) {
    return versionMatch[1];
  }
  return 'current';
}

const DynamicListWithDropdownFilters = () => {
  const location = useLocation();
  const docsVersion = getVersionPrefix(location.pathname);
  
  // Determine version prefix for links
  const versionPrefix = docsVersion && docsVersion !== 'current' ? `/${docsVersion}` : '';
  
  // Add version prefix to all release links
  const versionedReleases = releases.map(release => ({
    ...release,
    link: `${versionPrefix}${release.link}`
  }));

  const [selectedVersion, setSelectedVersion] = useState(latestVersion);
  const [selectedStatus, setSelectedStatus] = useState('All');

  const filteredReleases = versionedReleases.filter(
    (release) =>
      (selectedVersion === 'All' || release.version === selectedVersion) &&
      (selectedStatus === 'All' || release.status === selectedStatus)
  );

  return (
    <div>
      {/* Dropdown Filters */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ flex: 1 }}>
          <label htmlFor="version-select" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            Version
          </label>
          <select
            id="version-select"
            value={selectedVersion}
            onChange={(e) => setSelectedVersion(e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #ccc',
              borderRadius: '4px',
            }}
          >
            {versions.map((version) => (
              <option key={version} value={version}>
                {version}
              </option>
            ))}
          </select>
        </div>
        <div style={{ flex: 1 }}>
          <label htmlFor="status-select" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            Status
          </label>
          <select
            id="status-select"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #ccc',
              borderRadius: '4px',
            }}
          >
            {sortedStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Filtered List */}
      {filteredReleases.map((release) => (
        <div key={release.id} style={{ marginBottom: '2rem', borderBottom: '1px solid #ddd', paddingBottom: '1rem' }}>
          {/* Header with flex alignment */}
          <h3
            style={{
              marginBottom: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              fontWeight: 'bold',
            }}
          >
            <Link to={release.link} className="hyperlink">
              Release {release.version}
            </Link>
            <span style={{
              display: 'inline-block',
              padding: '0.2rem 0.6rem',
              border: '1px solid currentColor',
              borderRadius: '15px',
              backgroundColor: '#7aa7ff',
              fontSize: '0.8rem',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              marginLeft: '1rem',
            }}>
              {release.status}
            </span>
          </h3>

          {/* Release date */}
          <p style={{ fontSize: '0.9rem', marginTop: '1rem', marginBottom: '1rem' }}>{release.date}</p>

          {/* Artifacts Section */}
          {release.artifacts.length > 0 && (
            <>
              <h4 style={{ marginTop: '1rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Artifacts</h4>
              <ul>
                {release.artifacts.map((artifact, index) => (
                  <li key={index}>
                    <a href={artifact.url} target="_blank" rel="noopener noreferrer">
                      {artifact.name}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}

          {/* Summary */}
          <h4 style={{ marginBottom: '0.5rem', fontWeight: 'bold' }}>Summary</h4>
          {/* One-line summary. Placeholders such as "Summary of Release 1.0.0" stay hidden. */}
          {release.summary && !/^Summary of (Release |v)?\d/.test(release.summary) && (
            <p>
              {release.summary.split(/(`[^`]+`)/g).map((part, i) =>
                part.startsWith('`') && part.endsWith('`') ? (
                  <code
                    key={i}
                    style={{
                      background: 'var(--ifm-code-background)',
                      color: 'var(--ifm-code-color)',
                      padding: '0.2rem 0.4rem',
                      borderRadius: '4px',
                    }}
                  >
                    {part.slice(1, -1)}
                  </code>
                ) : (
                  part
                )
              )}
            </p>
          )}
          <ul>
            {release.details.map((detail, index) => {
              const parts = detail.split(/(`[^`]+`)/g);

              return (
                <li key={index} style={{ marginBottom: '0.5rem' }}>
                  {parts.map((part, i) =>
                    part.startsWith('`') && part.endsWith('`') ? (
                      <code
                        key={i}
                        style={{
                          background: 'var(--ifm-code-background)',
                          color: 'var(--ifm-code-color)',
                          padding: '0.2rem 0.4rem',
                          borderRadius: '4px',
                        }}
                      >
                        {part.slice(1, -1)}
                      </code>
                    ) : (
                      part
                    )
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default DynamicListWithDropdownFilters;
