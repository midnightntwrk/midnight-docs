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
    version: '2.1.300',
    status: 'LATEST',
    date: '15 December 2026',
    summary: 'Security and stability release on the 2.1 line: a node binary plus runtime 2.1.300 (`spec_version` 2001300). Run it on Mainnet and Preprod, which have enacted the runtime, so a node on v2.1.101 stops importing blocks there. Preview has not enacted it yet, and its nodes run the v2.2.0-rc.1 pre-release.',
    details: [
      'Mainnet and Preprod: upgrade every node directly from v2.1.101 to v2.1.300. A v2.1.101 node stops at the block that enacted the runtime, with `runtime requires function imports which are not present on the host`. No reset or resync: a v2.1.101 database, archive nodes included, upgrades in place.',
      'Networks that have not enacted the runtime: run the v2.1.300 binary or later on every node first. Governance then enacts the runtime through a federated-authority motion, and a v2.1.101 node stops at that block.',
      'Raised the transaction node limit (`MaxTransactionNodes`) from 1,024 to 8,192. It is now a storage value that Root can change with `set_max_transaction_nodes`, so the metadata constant of the same name is gone.',
      'Fixed a chain split on the first block after a runtime upgrade, a host panic on an absent ledger root that stopped block authoring, and bridge data prefetch, which a seconds-for-milliseconds error had turned off.',
      'Breaking: governance address setters accept only a Bech32 enterprise script address, D-Parameter seat counts must be between 1 and `MaxCommitteeSize`, and `TxPause` can no longer pause inherents.',
      'Breaking: ledger 8 runtime calls that take a transaction, made at blocks before the ledger 9 upgrade, now return an error. Block import, sync from genesis, and reads of historical state are unchanged.',
      'Breaking: the node rejects ledger 9 transactions in which a guaranteed input spends a NIGHT output that an earlier intent of the same transaction creates and registers for DUST.',
      'Ships ledger 9.1.0.2 for ledger 9 blocks and ledger 8.1.3 for earlier blocks. Updates tokio and rustls in the node and zstd in the toolkit for security advisories. `transaction_version` stays 4.',
    ],
    artifacts: [
      { name: 'Midnight node', url: 'https://hub.docker.com/r/midnightntwrk/midnight-node' },
      { name: 'Node toolkit', url: 'https://hub.docker.com/r/midnightntwrk/midnight-node-toolkit' },
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/midnight-node/releases/tag/node-2.1.300' },
    ],
    link: '/relnotes/node/node-2-1-300',
  },
  {
    version: '2.1.101',
    status: 'UNSUPPORTED',
    date: '6 November 2026',
    summary: 'Node release for the ledger 9 network upgrade on Mainnet. Every Mainnet validator and RPC node must run it before the governance upgrade. Preview relaunched on 7 November 2026 as a new ledger 9 chain that runs it, and Preprod moved to it on 9 November 2026.',
    details: [
      'Superseded by v2.1.300 on Mainnet and Preprod, and by the v2.2.0-rc.1 pre-release on Preview. A v2.1.101 node stops at the block that enacts runtime 2.1.300, and Mainnet and Preprod have enacted it.',
      'Upgrade every Mainnet validator and RPC node from v1.0.400 or v2.1.100 directly to v2.1.101 before the governance upgrade on 6 November 2026, with block producers upgrading together. The v2.1.0 release candidates are not a supported upgrade step. A node on v1.0.400 stops at the upgrade block.',
      'Binary first, then runtime: the chain keeps running ledger 8 until a governance action applies the runtime upgrade and moves Mainnet to ledger 9.1.0.1. The binary upgrade is one-way, so snapshot the data directory first. The node runs the 2.1.100 runtime (`spec_version` 2001100), which the governance upgrade enacts.',
      'Known issue: a maintenance transaction that removes a verifier key (`VerifierKeyRemove`) is rejected with `BalanceCheckOverspend` when client packages use ledger 9.1.0.0. Inserting a verifier key and replacing the maintenance authority work, so most contracts are unaffected. Update clients to ledger 9.1.0.1 when it is published; until then, redeploy a cross-contract caller that needs the 0.36.0 fix.',
      'Known issue: keep the default `separate` storage layout. Setting `storage_separation=unified` on an existing v1.0.400 data directory silently stops block import. To move to `unified`, stop the node, delete `chains/` and `ledger_storage/`, and resync.',
      'Added the `SafeMode` and `C2MBridge` pallets. The bridge pallet ships turned off and stays off until governance enables it, with a rollout announced separately.',
      'Removed the `smart-contracts`, `sign-address-association`, and `sign-block-producer-metadata` subcommands. The node connects to Cardano db-sync over TLS only.',
      'After the upgrade, ledger 8 transactions do not decode on Mainnet. DApps and wallets need wallet SDK 2.0.0, Midnight.js 5.0.0, and indexer 4.4.101, and indexers re-index from genesis. See the ledger 9 upgrade page at /relnotes/ledger-9.',
      'DUST resets once at the upgrade and every Mainnet registration is replayed to its full cap, so Mainnet users do not need to do anything. Transactions submitted during the replay wait in the transaction pool and are included once it ends.',
      'Preview relaunched on 7 November 2026 as a new chain that runs ledger 9, with no history from the old chain. Start a Preview node on v2.1.101 with a fresh data directory. Preprod moved to node v2.1.101 and ledger 9 in place on 9 November 2026, so upgrade Preprod nodes the same way as Mainnet nodes.',
    ],
    artifacts: [
      { name: 'Midnight node', url: 'https://hub.docker.com/r/midnightntwrk/midnight-node' },
      { name: 'Node toolkit', url: 'https://hub.docker.com/r/midnightntwrk/midnight-node-toolkit' },
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/midnight-node/releases/tag/node-2.1.101' },
    ],
    link: '/relnotes/node/node-2-1-101',
  },
  {
    version: '1.0.400',
    status: 'UNSUPPORTED',
    date: '6 October 2026',
    summary: 'Security patch that moves the node to ledger 8.1.3 for the critical advisory GHSA-wr7g-rr4v-jmj8 and lets a node that syncs Mainnet from genesis get past block 1788979. The runtime stays at 1.0.300.',
    details: [
      'Superseded on every public network: Mainnet, Preview, and Preprod run ledger 9, so use v2.1.300. The upgrade from v1.0.400 straight to v2.1.300 is untested, and the node may need a sync from genesis.',
      'Security fix: moved the ledger 8 dependency from 8.1.2 to 8.1.3, which fixes the critical advisory GHSA-wr7g-rr4v-jmj8. A v1.0.400 node rejects contract calls whose transcripts contain non-canonical values or operations.',
      'Upgrade every node, starting with block producers. A v1.0.300 node accepts some contract calls that a v1.0.400 node rejects, so block producers on different versions can disagree about which blocks are valid.',
      'Binary-only upgrade: the runtime stays at 1.0.300 (`spec_version` `1_000_300`), so there is no runtime upgrade, governance action, reset, or resync. No RPC methods, configuration settings, or chain specifications change.',
      'A node that syncs Mainnet from genesis now gets past block 1788979, where v1.0.300 stopped with `Intent TTL has expired`.',
      'Toolkit 1.0.400 ships with the node on the same ledger 8.1.3 crates. The toolkit image no longer includes the `shx` and `shelljs` npm packages.',
      'DApp developers do not need to change how they build transactions. If you maintain a smart contract that guards payouts, withdrawals, or mints with sets or maps whose keys contain a `Field`, read the advisory GHSA-wr7g-rr4v-jmj8 and inspect the contract state.',
    ],
    artifacts: [
      { name: 'Midnight node', url: 'https://hub.docker.com/r/midnightntwrk/midnight-node' },
      { name: 'Node toolkit', url: 'https://hub.docker.com/r/midnightntwrk/midnight-node-toolkit' },
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/midnight-node/releases/tag/node-1.0.400' },
      { name: 'Security advisory', url: 'https://github.com/midnightntwrk/midnight-ledger/security/advisories/GHSA-wr7g-rr4v-jmj8' },
    ],
    link: '/relnotes/node/node-1-0-400',
  },
  {
    version: '1.0.300',
    status: 'UNSUPPORTED',
    date: '22 September 2026',
    summary: 'Required node upgrade for runtime 1.0.300, now live on Preview, Preprod, and Mainnet, with a block timestamp correction for historical blocks.',
    details: [
      'Superseded by v1.0.400. Node v1.0.300 runs ledger 8.1.2, which the critical advisory GHSA-wr7g-rr4v-jmj8 affects, so upgrade every node to v1.0.400, starting with block producers.',
      'Runtime 1.0.300 (`spec_version` `1_000_300`, `system_version` `3`) runs on Preview, Preprod, and Mainnet. `transaction_version` stays at `3`.',
      'Node v1.0.2 and earlier cannot load the new runtime and stop importing blocks after the upgrade, so upgrade every full, RPC, boot, and validator node.',
      'Added a block timestamp (`tblock`) correction that applies only when replaying blocks produced before the runtime upgrade. There are no configuration settings for it.',
      'Toolkit v1.0.300 can fetch and process blocks produced by runtime 1.0.300. Earlier toolkit versions reject them.',
      'Removed `gdb` from the `midnight-node` and `midnight-node-toolkit` Docker images.',
      'Known issue: a node that syncs Mainnet from genesis with v1.0.300 stops at block 1788979. Node v1.0.400 includes a fix.',
      'DApp developers do not need to take any action.',
    ],
    artifacts: [
      { name: 'Midnight node', url: 'https://hub.docker.com/r/midnightntwrk/midnight-node' },
      { name: 'Node toolkit', url: 'https://hub.docker.com/r/midnightntwrk/midnight-node-toolkit' },
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/midnight-node/releases/tag/node-1.0.300' },
    ],
    link: '/relnotes/node/node-1-0-300',
  },
  {
    version: '1.0.2',
    status: 'UNSUPPORTED',
    date: '18 September 2026',
    summary: 'Binary-only security patch on the 1.0.x line that picks up ledger 8.1.2, clears toolkit npm advisories, and fixes a toolkit-js stack overflow on Node.js 24.15 and later.',
    details: [
      'Superseded on Preview, Preprod, and Mainnet: runtime 1.0.300 imports host functions that node 1.0.2 lacks, and toolkit 1.0.0 fails on its blocks, so run node and toolkit 1.0.300 or later there. The latest is 1.0.400.',
      'Moved the ledger 8 dependency from 8.1.1 to 8.1.2, a security release that rejects non-canonical encodings and values that violate their type invariants.',
      'Picked up the ledger 8.1.2 crate set, including the direct dependencies `midnight-zswap` 8.1.2, `midnight-onchain-runtime` 3.1.1, `midnight-storage` 2.0.3, `midnight-storage-core` 1.2.1, and `midnight-serialize` 1.1.1.',
      'Cleared `npm audit` findings in the toolkit image JavaScript dependencies: `toml` 4.3.0 through an override, `nanoid` 3.3.19, `turbo` 2.9.14, and `vitest` 4.1.11.',
      'Rebuilt the `midnight-node-toolkit:1.0.0` image from this release. The toolkit version number is unchanged.',
      'Fixed a `toolkit-js` stack overflow on Node.js 24.15 and later, where the module resolve hook re-entered itself.',
      'No pallet or runtime code changes. Runtime stays at 1.0.0, so no runtime upgrade is required.',
    ],
    artifacts: [
      { name: 'Midnight node', url: 'https://hub.docker.com/r/midnightntwrk/midnight-node' },
      { name: 'Node toolkit', url: 'https://hub.docker.com/r/midnightntwrk/midnight-node-toolkit' },
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/midnight-node/releases/tag/node-1.0.2' },
    ],
    link: '/relnotes/node/node-1-0-2',
  },
  {
    version: '1.0.1',
    status: 'UNSUPPORTED',
    date: '14 July 2026',
    summary: 'Patch release on the 1.0.0 GA line with a default for unsafe_allow_symlinks and regenerated Preview network configuration.',
    details: [
      '`unsafe_allow_symlinks` now has a default value, so nodes without a TOML configuration file boot without the missing-field error from v1.0.0.',
      'Regenerated the Preview network genesis and chain spec.',
      'Removed the incorrect `NIGHT` asset name from the Preview reserve configuration.',
      'Backported the ledger version bump and updated dependencies to fix the release build.',
      'Ships with `toolkit-1.0.0` and `runtime-1.0.0`; no runtime upgrade is required.',
    ],
    artifacts: [
      { name: 'Midnight node', url: 'https://hub.docker.com/r/midnightntwrk/midnight-node' },
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/midnight-node/releases/tag/node-1.0.1' },
    ],
    link: '/relnotes/node/node-1-0-1',
  },
  {
    version: '1.0.0',
    status: 'UNSUPPORTED',
    date: '20 May 2026',
    summary: 'Mainnet GA release: runtime 1.0.0 with TransactionExtension, throttle limits, bridge handler plumbing, rpc.discover, and ledger 8.1.0.',
    details: [
      'Runtime upgrade required: `spec_version` 1_000_000 and `transaction_version` 3, with `SignedExtension` replaced by `TransactionExtension`.',
      'Cardano-to-Midnight bridge handler hooks land in the runtime; the bridge itself is not enabled in this release.',
      'New `rpc.discover` endpoint serves an OpenRPC v1.4 spec covering 16 custom and 52 Substrate methods.',
      'Throttle pallet adds a per-account transaction-count limit with an `AccountUsage` storage migration.',
      'Toolkit is now independently versioned and adds `show-block`, `batch-single-tx`, file-based caches, and structured logging.',
      'Picks up `midnight-ledger` 8.1.0 and numerous audit-driven hardenings.',
    ],
    artifacts: [
      { name: 'Midnight node', url: 'https://hub.docker.com/r/midnightntwrk/midnight-node' },
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/midnight-node/releases/tag/node-1.0.0' },
    ],
    link: '/relnotes/node/node-1-0-0',
  },
  {
    version: '0.22.5',
    status: 'UNSUPPORTED',
    date: '24 April 2026',
    summary: 'Summary of Release 0.22.5',
    details: [
      'Node-only patch release with no runtime upgrade.',
      'Added transaction pool gas cost filtering via `--max-tx-gas-cost` CLI argument and `MAX_TX_GAS_COST` environment variable.',
      'Added primary-key range bounding for cNIGHT observation queries to allow PostgreSQL to prune rows before running expensive joins.',
      'Reset devnet bundled chain spec to runtime version 0.22.0 to match Mainnet.',
    ],
    artifacts: [
      { name: 'Midnight node', url: 'https://hub.docker.com/r/midnightntwrk/midnight-node:0.22.5' },
    ],
    link: '/relnotes/node/node-0-22-5',
  },
  {
    version: '0.22.3',
    status: 'UNSUPPORTED',
    date: '25 March 2026',
    summary: 'Summary of Release 0.22.3',
    details: [
      'Config-only patch release for Preview',
      'Regenerated Preview network genesis state and chain specifications for 0.22.3',
      'Preserved existing cNightObservation data',
    ],
    artifacts: [
      { name: 'Midnight node', url: 'https://hub.docker.com/r/midnightntwrk/midnight-node:0.22.3' }
    ],
    link: '/relnotes/node/node-0-22-3',
  },
  {
    version: '0.22.2',
    status: 'UNSUPPORTED',
    date: 'March 2026',
    summary: 'Summary of Release 0.22.2',
    details: [
      'Minor release with a config-only change for Preprod.',
      'No other environments are affected.',
    ],
    artifacts: [
      { name: 'Midnight node', url: 'https://hub.docker.com/r/midnightntwrk/midnight-node:0.22.2' }
    ],
  },
  {
    version: '0.22.1',
    status: 'UNSUPPORTED',
    date: '19 March 2026',
    summary: 'Summary of Release 0.22.1',
    details: [
      'Security patch release for yamux networking vulnerability.',
      'Restricted peer info RPC methods to unsafe-only access.',
      'Node-only upgrade with no runtime changes.',
      'Backward compatible with 0.22.0.',
    ],
    artifacts: [
      { name: 'Midnight node', url: 'https://hub.docker.com/r/midnightntwrk/midnight-node:0.22.1' }
    ],
    link: '/relnotes/node/node-0-22-1',
  },
  {
    version: '0.22.0',
    status: 'UNSUPPORTED',
    date: '16 March 2026',
    summary: 'Summary of Release 0.22.0',
    details: [
      'Upgraded runtime ledger integration from v7 to v8.0.2.',
      'Added per-account signed transaction throttling for governance members.',
      'Added governance system-transaction gating for safer privileged operations.',
      'Added `--filter-deploy-txs` to filter `Op::Deploy` and `Op::Maintain` transactions.',
      'Enabled ledger storage layout v2 for improved write-cost behavior.',
    ],
    artifacts: [
      { name: 'Midnight node', url: 'https://hub.docker.com/r/midnightntwrk/midnight-node:0.22.0' }
    ],
    link: '/relnotes/node/node-0-22-0',
  },
  {
    version: '0.20.0',
    status: 'UNSUPPORTED',
    date: '28 January 2026',
    summary: 'Summary of Release 0.20.0',
    details: [
      'Removed `pallet_sudo` from runtime and introduced governance-based root-call workflows.',
      'Migrated permissioned candidates contracts to Aiken-based versions with updated policy IDs.',
      'Added `systemParameters_getAriadneParameters` and deprecated `sidechain_getAriadneParameters`.',
      'Added Prometheus Remote Write support for push-based metrics collection.',
      'Reduced maximum block size from 5 MB to 1 MB for network stability.',
    ],
    artifacts: [
      { name: 'Midnight node', url: 'https://hub.docker.com/r/midnightntwrk/midnight-node:0.20.0' }
    ],
    link: '/relnotes/node/node-0-20-0',
  },
  {
    version: '0.18.0',
    status: 'UNSUPPORTED',
    date: '15 December 2025',
    summary: 'Summary of Release 0.18.0',
    details: [
      'Introduce unshielded transactions alongside existing shielded transactions.',
      'Implement new DUST fee mechanism generated from the NIGHT token.',
      'Upgrade to Partner Chains v1.8.0.',
      'Add Federated Authority Observation capabilities.',
      'Reduce session length from 2 hours to 30 minutes (1200 slots → 300 slots) for improved stability.',
      'Implement state forking for ephemeral environments.',
      'Enhance security with non-root Docker container users.',
      'Multiple critical bug fixes for DUST generation and registration.', 
    ],
    artifacts: [
      { name: 'Midnight node', url: 'https://hub.docker.com/r/midnightntwrk/midnight-node:0.18.0' }
    ],
    link: '/relnotes/node/node-0-18-0',
  },
  {
    version: '0.12.1',
    status: 'UNSUPPORTED',
    date: '11 June 2025',
    summary: 'Summary of Release 0.12.1',
    details: [
      'Fix mock Ariadne for testnet-02 network.',
      'Use files for node secrets (backwards compatible).',
      'Rename chain spec files.',
      'Fix midnight-docs to refer to tree command.',
      'Remove unused `ss58` field in authority keys config.',
    ],
    
    artifacts: [
      { name: 'Midnight node', url: 'https://hub.docker.com/r/midnightnetwork/midnight-node' }
    ],
    link: '/relnotes/node/node-0-12-1',
  },
  {
    version: '0.12.0',
    status: 'DEPRECATED',
    date: '12 May 2025',
    summary: 'Summary of Release 0.12.0',
    details: [
      'Add missing index removed by DB Sync.',
      'Add more debugging tools as standard to images.',
      'Tx Generator replaced by `mn-node-toolkit`.',
      'Added new Node Ledger Prometheus Metrics.',
      'Add support for external proof servers in the transaction generator.',
      'Adds `addresses.json` and chain specification for `testnet-02` deployment.',
      'Adds native token management pallet and main chain follower.',
      'Adds support for testnet networks to the tx generator.',
      'Adds a new `midnight_zswapStateRoot` RPC method.',
      'Chain-specs are now generated declaratively (DRY-er and less error-prone).',
      'Improve CLI errors for subcommands.',
      'Add genesis values for cNIGHT related pallets.',
      'Fixed enum clash in runtime model Events.',
      'Fix crash on startup if `BASE_PATH` directory does not exist.',
      'Replace calls to Partner-Chains from-env with our own config.',
      'Updates Partnerchains dependencies to 1.4.0.',
      'Improve send mechanism of transaction generator.',
      'Switch to new storage model.',
      'Updates Partnerchains dependencies to 1.3.1.',
      'Remove old ledger versions (no backwards compatibility).',
      'Fix partnerchains-dev image to work in detached mode with no TTY.',
      'Switch node base image from debian unstable to debian bookworm.',
      'Transaction validation and processing fix.',
      'Ship debug info with builds.',
      'Removed unused `CFG_PRESET=testnet-preview`.',
      'Manually dispatch CI.',
      'Split token management crates.',
      'Switch field/curves from Pluto-Eris to BLS12-381.',
    ],
    
    artifacts: [
      { name: 'Midnight node', url: 'https://hub.docker.com/r/midnightnetwork/midnight-node' }
    ],
    link: '/relnotes/node/node-0-12',
  },
  {
    version: '0.8.0',
    status: 'DEPRECATED',
    date: '24 January 2025',
    summary: 'Summary of Release 0.8.0',
    details: [
      'Added prometheus metrics for core ledger.',
      'Block computation accuracy - added basic runtime benchmarks for core Midnight pallet.',
      'Improved governance keys management.',
      'Added a new release notes generator.',
      'Added release configuration artifacts in preparation for testnet-02.',
      'Upgraded from ledger 3.0.2 to ledger 3.0.5, then 3.0.6.',
      'Bug fixes to transaction generator.',
      'Updated key derivation mechanism in upcoming networks.',
      'Updated Rust compiler to `1.83`.',
      'Added default for storage caching configuration.',
      'Updated defaults for storage shutdown.',
      'Transaction generator refactors for usability.',
    ],
    artifacts: [
      { name: 'Docker Hub Image', url: 'https://hub.docker.com/layers/midnightnetwork/midnight-node/0.8.0/images/sha256-378ff022759b1e76656617607892258759d088cd621468512c05159a22431186' },
    ],
    link: '/relnotes/node/node-0-8-0',
  },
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

// Set latest version as default if releases exist
const latestVersion = sortedVersions.length > 0 ? sortedVersions[0] : 'All';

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
    link: release.link ? `${versionPrefix}${release.link}` : null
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
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 'bold' }}>
            {release.link ? (
              <Link to={release.link} className="hyperlink">
                Release {release.version}
              </Link>
            ) : (
              <span>Release {release.version}</span>
            )}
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
