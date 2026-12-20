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
    version: '4.4.200',
    status: 'LATEST',
    note: 'Mainnet and Preprod, which run node 2.1.300. No re-index from 4.4.101, but a one-time backfill runs on first start.',
    date: '15 December 2026',
    summary: 'Node 2.1.300 support, two security fixes, and lower chain-indexer memory use. Upgrading from 4.4.101 needs no re-index.',
    details: [
      'Supports node 2.1.300 and its runtime; indexer 4.4.101 does not',
      'Fixed a deeply nested GraphQL document that could terminate indexer-api (GHSA-vrgp-256g-vfv9)',
      'Fixed a recreated unshielded UTXO identifier that could stop chain-indexer (GHSA-v4w8-8x89-q4wh)',
      'Checks the whole ledger state against the node\'s StateKey on every block, so the node no longer has to load historical ledger states',
      'Cuts chain-indexer memory growth and speeds up sync and garbage collection on long chains',
      'A one-time backfill on first start pins the stored contract state history; plan a maintenance window',
      'GraphQL schema unchanged since 4.4.101. Pairs with node 2.1.300 and ledger 9.1.0.2',
    ],
    artifacts: [
      { name: 'Chain Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/chain-indexer' },
      { name: 'Indexer API Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-api' },
      { name: 'Wallet Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/wallet-indexer' },
      { name: 'Indexer Standalone Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-standalone' },
      { name: 'SPO Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/spo-indexer' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-4-4-200',
  },
  {
    version: '4.4.101',
    status: 'SUPPORTED',
    note: 'Preview, which runs node 2.1.101. Doesn\'t support node 2.1.300, so Mainnet and Preprod need 4.4.200. Lacks the fixes for GHSA-vrgp-256g-vfv9 and GHSA-v4w8-8x89-q4wh.',
    date: '6 November 2026',
    summary: 'Indexer line for the ledger 9 network upgrade on Mainnet. Requires a full re-index from genesis.',
    details: [
      'Indexes the chain across the switch from ledger 8 to ledger 9 and follows the chain across the upgrade',
      'Requires a full re-index from genesis; wipe the indexer and ledger databases together',
      '4.3.800 to 4.4.101 is not an upgrade path',
      'Serves post-upgrade state for contracts untouched since the switch (breaking)',
      'A contract action subscription without an offset delivers only new actions; pass an offset such as height 0 to replay history (breaking)',
      'Reports DUST capacity correctly after the DUST reset; required by wallet SDK 2.0.0',
      'Pairs with node 2.1.101 and ledger 9.1.0.1',
    ],
    artifacts: [
      { name: 'Chain Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/chain-indexer' },
      { name: 'Indexer API Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-api' },
      { name: 'Wallet Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/wallet-indexer' },
      { name: 'Indexer Standalone Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-standalone' },
      { name: 'SPO Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/spo-indexer' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-4-4-101',
  },
  {
    version: '4.4.0',
    status: 'UNSUPPORTED',
    note: 'Superseded by 4.4.101. Pins release-candidate dependencies (node 2.1.0-rc.4, ledger 9.1.0.0-rc.5), and lacks the security fixes in 4.4.101, so deploy 4.4.200 on Mainnet and Preprod, or 4.4.101 on Preview, instead. Kept as the record of changes from 4.3.800.',
    date: '10 November 2026',
    summary: 'Ledger 9 and node 2.x support, indexing across a ledger 8 to 9 hard fork, and beta bridge and contract event APIs. Requires a re-index from genesis when upgrading from 4.3.',
    details: [
      'Indexes a ledger 8 to 9 hard fork and translates contract state at the fork block',
      'Stores contract state as ledger-arena keys; upgrading from any 4.3 release requires a re-index from genesis (breaking)',
      'Post-fork contract state can be newer than its transaction; decode `state` by `stateAt.protocolVersion`, and subscribe from height 0 for full history (breaking)',
      'Beta: Cardano-to-Midnight bridge events, public contract events, and contract-to-contract call queries',
      'Beta `dustGenerations` subscription now takes `blockHash` and `dtimeCutoffHeight` (breaking)',
      'New required config keys for chain-indexer and indexer-api, and OTLP endpoints need an `http://` scheme',
      'Fixes fee price drift that halted transactions, and records transactions refused at dispatch as failed',
    ],
    artifacts: [
      { name: 'Chain Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/chain-indexer' },
      { name: 'Indexer API Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-api' },
      { name: 'Wallet Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/wallet-indexer' },
      { name: 'Indexer Standalone Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-standalone' },
      { name: 'SPO Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/spo-indexer' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-4-4-0',
  },
  {
    version: '4.3.800',
    status: 'SUPPORTED',
    note: 'Ledger-v8 (4.3.x) line release. Upgrading from 4.3.800-rc.1 or earlier 4.3 releases requires a reindex from genesis and two config changes. Not an upgrade path from any 4.4 release.',
    date: '14 November 2026',
    summary: 'Two security fixes, node 1.0.400 support with ledger 8.1.3, and a required reindex from genesis for upgraders from 4.3.800-rc.1 or earlier.',
    details: [
      'Fixed a single permissionless transaction that could halt ingestion (GHSA-67mp-mh58-qx5h)',
      'Fixed an unbounded SPO epoch-range query that could exhaust indexer-api (GHSA-6746-qxvv-3hwg)',
      'Fixed two halts on the first regular transaction of a block and a ledger-DB crash loop',
      'Contract `unshieldedBalances` now populated from the indexer ledger state; databases indexed by earlier 4.3 releases keep empty balances until a reindex from genesis',
      'Supports node 1.0.400 with ledger 8.1.3; GraphQL schema unchanged since 4.3.800-rc.2',
      'Config changes required before upgrading: `ledger_db.cache_size` renamed to `cache_max_nodes`, and a required `infra.api.subscription.progress_cache` block',
      'Cleared seventeen RUSTSEC dependency advisories',
      'Five container images, also published to ghcr.io/midnightntwrk',
    ],
    artifacts: [
      { name: 'Chain Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/chain-indexer' },
      { name: 'Indexer API Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-api' },
      { name: 'Wallet Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/wallet-indexer' },
      { name: 'Indexer Standalone Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-standalone' },
      { name: 'SPO Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/spo-indexer' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-4-3-800',
  },
  {
    version: '4.3.7',
    status: 'SUPPORTED',
    note: 'Upstream pre-release, pending QA sign-off. A targeted Mainnet maintenance patch off v4.3.3-hotfix, not a roll-up of 4.3.4 or 4.3.5.',
    date: '18 August 2026',
    summary: 'Mainnet maintenance patch fixing the DUST validity window, with no schema or migration change.',
    details: [
      'Fixed `OutOfDustValidityWindow` and `IntentTtlExpired` on the first regular transaction of a block',
      'Chain indexer now reproduces the node mempool `tblock` bump off the parent block timestamp',
      'Seeds the block timestamp from the highest stored block on restart',
      'Consolidated the runtime-upgrade enactment-block tolerance in `get_contract_state` from `v4.3.3-hotfix`',
      'No GraphQL schema change and no new migrations relative to 4.3.3',
      'Drop-in upgrade from `v4.3.3-hotfix` or `v4.3.3`, no chain reset',
      'Excludes the 4.4.0-preview content carried by the `v4.3.4` and `v4.3.5` tags',
      'Pairs with Node 1.0.0 and Ledger 8.1.0',
    ],
    artifacts: [
      { name: 'Chain Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/chain-indexer' },
      { name: 'Indexer API Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-api' },
      { name: 'Wallet Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/wallet-indexer' },
      { name: 'Indexer Standalone Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-standalone' },
      { name: 'SPO Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/spo-indexer' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-4-3-7',
  },
  {
    version: '4.3.3',
    status: 'SUPPORTED',
    date: '4 June 2026',
    summary: 'Subscription quotas, @beta directive, per-tree end indexes, and dustGenerations fix.',
    details: [
      'Added per-connection and per-client subscription quotas to GraphQL WebSocket',
      'Introduced `@beta` GraphQL directive for in-flight API fields',
      'Added per-tree end indexes (`zswapEndIndex`, `dustCommitmentEndIndex`, `dustGenerationEndIndex`) to `Block`',
      'Added lazy `transaction` reference on nullifier event types',
      'Tightened shielded nullifier transactions input validation',
      'Renamed dust nullifier byte fields with `LeBytes` suffix (breaking, `@beta` only)',
      'Fixed `dustGenerations` subscription to deliver dtime updates on fresh subscriptions',
    ],
    artifacts: [
      { name: 'Chain Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/chain-indexer' },
      { name: 'Indexer API Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-api' },
      { name: 'Wallet Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/wallet-indexer' },
      { name: 'Indexer Standalone Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-standalone' },
      { name: 'SPO Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/spo-indexer' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-4-3-3',
  },
  {
    version: '4.3.2',
    status: 'SUPPORTED',
    date: '15 May 2026',
    summary: 'Kubernetes liveness endpoint and dustGenerations subscription fix',
    details: [
      'Added `/live` HTTP endpoint for kubernetes liveness probes in indexer-api',
      'Fixed `dustGenerations` subscription hang when `endIndex` misses wallet-owned generation index',
      'Termination signal moved from per-wallet cursor to chain progress for subscription reliability',
      'Added re-drain step to close race window between storage drain and chain-progress read',
      'Pairs with Node 1.0.0 and Ledger 8.1.0 (Midnight 1.1 bundle)',
    ],
    artifacts: [
      { name: 'Chain Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/chain-indexer' },
      { name: 'Indexer API Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-api' },
      { name: 'Wallet Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/wallet-indexer' },
      { name: 'Indexer Standalone Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-standalone' },
      { name: 'SPO Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/spo-indexer' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-4-3-2',
  },
  {
    version: '4.3.1',
    status: 'SUPPORTED',
    date: '11 May 2026',
    summary: 'transactionHash on nullifier subscription types and production panics replaced with error returns',
    details: [
      'Added `transactionHash` to `DustGenerationsItem`, `DustNullifierTransaction` and `ShieldedNullifierTransaction` (additive)',
      'Replaced remaining production panic paths with error returns',
      'Pairs with Node 1.0.0 and Ledger 8.1; drop-in upgrade from 4.3.0',
    ],
    artifacts: [
      { name: 'Chain Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/chain-indexer' },
      { name: 'Indexer API Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-api' },
      { name: 'Wallet Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/wallet-indexer' },
      { name: 'Indexer Standalone Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-standalone' },
      { name: 'SPO Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/spo-indexer' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-4-3-1',
  },
  {
    version: '4.3.0',
    status: 'SUPPORTED',
    date: '30 April 2026',
    summary: 'SPO indexer in standalone mode, --version without config, dtime updates in dustGenerations, three bug fixes',
    details: [
      'Added the SPO indexer to `indexer-standalone` (SQLite mode)',
      'Made `--version` work without a configuration file',
      'Emitted `DustGenerationDtimeUpdate` items in the `dustGenerations` subscription',
      'Kept standalone in-memory pub/sub drain tasks alive across lag events',
      'Tightened dust subscription input validation',
      'Fixed an infinite redirect loop on unknown `/api/v3` and `/api/v4` paths',
      'Indexer component of the Midnight 1.1 bundle; pairs with Node 1.0.0 and Ledger 8.1',
    ],
    artifacts: [
      { name: 'Chain Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/chain-indexer' },
      { name: 'Indexer API Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-api' },
      { name: 'Wallet Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/wallet-indexer' },
      { name: 'Indexer Standalone Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-standalone' },
      { name: 'SPO Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/spo-indexer' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-4-3-0',
  },
  {
    version: '4.2.1',
    status: 'SUPPORTED',
    date: '27 April 2026',
    summary: 'Dependency release: Node 1.0.0-rc.3 and storage-core 1.2.0-rc.3',
    details: [
      'Bumped to Node 1.0.0-rc.3 and `midnight-storage-core` 1.2.0-rc.3',
      'Added Preprod genesis and multi-transaction apply benchmarks',
      'No schema or behaviour changes for API consumers',
    ],
    artifacts: [
      { name: 'Chain Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/chain-indexer' },
      { name: 'Indexer API Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-api' },
      { name: 'Wallet Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/wallet-indexer' },
      { name: 'Indexer Standalone Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-standalone' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-4-2-1',
  },
  {
    version: '4.2.0',
    status: 'SUPPORTED',
    date: '23 April 2026',
    summary: 'dustGenerationMerkleTreeUpdate query, dust generation fields, block fullness fix, faster chain indexing',
    details: [
      'Added the `dustGenerationMerkleTreeUpdate` query',
      'Added dust generation fields and the generation tree index',
      'Clamped `block_fullness` on `post_block_update` to match the node',
      'Replaced backward traversal with forward iteration by block height in the chain indexer',
      'Pairs with Node 1.0.0 and Ledger 8.1',
    ],
    artifacts: [
      { name: 'Chain Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/chain-indexer' },
      { name: 'Indexer API Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-api' },
      { name: 'Wallet Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/wallet-indexer' },
      { name: 'Indexer Standalone Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-standalone' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-4-2-0',
  },
  {
    version: '4.1.0',
    status: 'SUPPORTED',
    date: '20 April 2026',
    summary: 'Node 1.0 and Ledger 8.1 support, Zswap collapsed update query, dust wallet sync endpoints, shieldedNullifierTransactions, fee field',
    details: [
      'Added the `zswapMerkleTreeCollapsedUpdate` query and the Zswap Merkle tree root on `Block`',
      'Added efficient dust wallet synchronisation endpoints with cursor pagination',
      'Added the `shieldedNullifierTransactions` subscription',
      'Added a `fee` field on transactions; deprecated `estimatedFees` and the `fees` wrapper',
      'Supported Node 1.0 and Ledger 8.1; removed support for Node 0.20 and 0.21 (breaking for those operators)',
      'Introduced DataLoader batching for block, transaction and contract-action lookups',
    ],
    artifacts: [
      { name: 'Chain Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/chain-indexer' },
      { name: 'Indexer API Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-api' },
      { name: 'Wallet Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/wallet-indexer' },
      { name: 'Indexer Standalone Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-standalone' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-4-1-0',
  },
  {
    version: '4.0.2',
    status: 'SUPPORTED',
    note: 'Maintenance line for Node 0.22.x',
    date: '23 April 2026',
    summary: 'Patch release correcting paidFees computation.',
    details: [
      'Corrected `paidFees` computation (backport of #1031 and #1061).',
    ],
    artifacts: [
      { name: 'Indexer API Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-api' },
      { name: 'Chain Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/chain-indexer' },
      { name: 'Wallet Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/wallet-indexer' },
      { name: 'Indexer Standalone Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-standalone' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-4-0-2',
  },
  {
    version: '4.0.1',
    status: 'SUPPORTED',
    note: 'Maintenance line for Node 0.22.x',
    date: '25 March 2026',
    summary: 'Patch release correcting timestamp unit mismatch in capacity calculation.',
    details: [
      'Corrected timestamp unit mismatch in `currentCapacity` calculation.',
    ],
    artifacts: [
      { name: 'Indexer API Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-api' },
      { name: 'Chain Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/chain-indexer' },
      { name: 'Wallet Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/wallet-indexer' },
      { name: 'Indexer Standalone Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-standalone' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-4-0-1',
  },
  {
    version: '4.0.0',
    status: 'SUPPORTED',
    date: '17 March 2026',
    summary: 'Indexer API v4 release with Node 0.22 and Ledger 8 support.',
    details: [
      'Upgraded Indexer API from v3 to v4.',
      'Added temporary `/api/v3` alias to `/api/v4` for migration support.',
      'Added support for Node 0.22 and Ledger 8.',
      'Replaced deterministic session IDs with random per-session tokens (`indexer-api`).',
      'Added lazy loading for ledger state deserialization to avoid recursion depth limits.'
    ],
    artifacts: [
      { name: 'Indexer API Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-api' },
      { name: 'Chain Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/chain-indexer' },
      { name: 'Wallet Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/wallet-indexer' },
      { name: 'Indexer Standalone Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-standalone' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-4-0-0',
  },
  {
    version: '3.1.0',
    status: 'UNSUPPORTED',
    date: '24 February 2026',
    summary: 'Node 0.21 support, SPO indexer integration, ledger storage for ledger state',
    details: [
      'Added support for Node 0.21',
      'Integrated the SPO indexer into midnight-indexer',
      'Used ledger storage for ledger state persistence',
      'Included ledger parameters in the block query',
      'Streamed only relevant transactions for active wallets',
    ],
    artifacts: [
      { name: 'Chain Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/chain-indexer' },
      { name: 'Indexer API Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-api' },
      { name: 'Wallet Indexer Docker image', url: 'https://hub.docker.com/r/midnightntwrk/wallet-indexer' },
      { name: 'Indexer Standalone Docker image', url: 'https://hub.docker.com/r/midnightntwrk/indexer-standalone' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-3-1-0',
  },
  {
    version: '3.0.0',
    status: 'UNSUPPORTED',
    date: '28 January 2026',
    summary: 'Indexer API v3 release with Ledger v7 and Node v0.20 support.',
    details: [
      'Updated Indexer API to v3 only',
      'Support for Ledger v7 and Node v0.20 only',
      'Support unshielded tokens',
    ],
    artifacts: [
      { name: 'Docker images', url: 'https://hub.docker.com/r/midnightntwrk/indexer-api' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-3-0-0',
  },
  {
    version: '2.1.4',
    status: 'UNSUPPORTED',
    date: '30 June 2025',
    summary: 'Summary of Release 2.1.4',
    details: [
      'Return highest relevant index more reliably.',
      'Handle standalone mode indexing.',
      'Ensure all relevant transactions are saved during sync.',
    ],
    artifacts: [
      { name: 'Docker images', url: 'https://hub.docker.com/r/midnightntwrk' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-2-1-4',
  },
  {
    version: '2.1.3',
    status: 'UNSUPPORTED',
    date: '11 June 2025',
    summary: 'Summary of Release 2.1.3',
    details: [
      'Extend PostgreSQL pool configuration.',
      'Minimize storage access.',
    ],
    artifacts: [
      { name: 'Docker images', url: 'https://hub.docker.com/r/midnightntwrk' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-2-1-3',
  },
  {
    version: '2.1.2',
    status: 'DEPRECATED',
    date: '27 May 2025',
    summary: 'Summary of Release 2.1.2',
    details: [
      'Make viewing update stream infinite.',
    ],
    artifacts: [
      { name: 'Docker images', url: 'https://hub.docker.com/r/midnightntwrk' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-2-1-2',
  },
  {
    version: '2.1.1',
    status: 'DEPRECATED',
    date: '19 May 2025',
    summary: 'Summary of Release 2.1.1',
    details: [
      'Queries return correct transactions and contract actions.','Easier, more idiomatic way to apply transactions.',
    ],
    artifacts: [
      { name: 'Docker images', url: 'https://hub.docker.com/r/midnightntwrk' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-2-1-1',
  },
  {
    version: '2.1.0',
    status: 'DEPRECATED',
    date: '9 May 2025',
    summary: 'Summary of Release 2.1.0',
    details: [
      'Added permissive CORS middleware.',
    ],
    artifacts: [
      { name: 'Chain Indexer (coming soon)', url: 'https://docs.midnight.network/' },
      { name: 'Wallet Indexer (coming soon)', url: 'https://docs.midnight.network/' },
      { name: 'Indexer API (coming soon)', url: 'https://docs.midnight.network/' },
      { name: 'Composite Indexer (coming soon)', url: 'https://docs.midnight.network/' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-2-1-0',
  },
  {
    version: '2.0.0',
    status: 'DEPRECATED',
    date: '9 May 2025',
    summary: 'Summary of Release 2.0.0',
    details: [
      'Redesign wallet subscription `ProgressUpdates` (indexer-api)',
      'Add tracing to API (indexer-api)',
      'Add counters for all GraphQL operations (indexer-api)',
      'Clean naming and inputs (indexer-api)',
      'Only support bech32m encoded keys/addresses',
      'Rename contract query and subscription `contract_action` (indexer-api)',
      'Add missing logging for wallet subscription (indexer-api)',
      'Skip collapsed update for failed transactions (indexer-api)',
      'Add transaction to `ContractCallOrDeploy` (indexer-api)',
      'Add `deploy` to `ContractCall` (indexer-api)',
      'Silence harmless database error in `active_wallets` (wallet-indexer)',
      'Use `log`, `logforth` and `fastrace` for telemetry',
      'Replace bytes attribute with byte newtypes',
      'Pass `SessionId` (Copy) by value',
      'Move `main/run` into `main.rs`',
      'Pass block and tx hashes (arrays) by value (indexer-api)',
      'Lazy resolving of transactions and contract actions (indexer-api)',
      'Apply consistent error handling (indexer-api)',
      'More debug logging (indexer-api)',
    ],
    artifacts: [
      { name: 'Chain Indexer (coming soon)', url: 'https://docs.midnight.network/' },
      { name: 'Wallet Indexer (coming soon)', url: 'https://docs.midnight.network/' },
      { name: 'Indexer API (coming soon)', url: 'https://docs.midnight.network/' },
      { name: 'Composite Indexer (coming soon)', url: 'https://docs.midnight.network/' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-2-0-0',
  },  
  {
    version: '1.0.1',
    status: 'DEPRECATED',
    date: '2 April 2025',
    summary: 'Summary of Release 1.0.1',
    details: ['Enhanced wallet session management by explicitly marking active wallets to prevent disconnections.', 'Ensured `ProgressUpdates` resume from the correct index instead of defaulting to zero.'],
    artifacts: [
      { name: 'Chain Indexer (coming soon)', url: 'https://docs.midnight.network/' },
      { name: 'Wallet Indexer (coming soon)', url: 'https://docs.midnight.network/' },
      { name: 'Indexer API (coming soon)', url: 'https://docs.midnight.network/' },
      { name: 'Composite Indexer (coming soon)', url: 'https://docs.midnight.network/' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-1-0-1',
  },
  {
    version: '1.0.0',
    status: 'DEPRECATED',
    date: '24 March 2025',
    summary: 'Summary of Release 1.0.0',
    details: ['Rust-based implementation of Midnight Indexer.', 'GraphQL interface with query, mutation, and subscription support.', 'Event-driven real-time subscription system.', 'Wallet-aware transaction indexing.', 'SQLite support for local dev/test.', 'PostgreSQL support for production/cloud deployments.'],
    artifacts: [
      { name: 'Chain Indexer (coming soon)', url: 'https://docs.midnight.network/' },
      { name: 'Wallet Indexer (coming soon)', url: 'https://docs.midnight.network/' },
      { name: 'Indexer API (coming soon)', url: 'https://docs.midnight.network/' },
      { name: 'Composite Indexer (coming soon)', url: 'https://docs.midnight.network/' },
    ],
    link: '/relnotes/midnight-indexer/midnight-indexer-1-0-0',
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
const STATUS_ORDER = ['LATEST', 'SUPPORTED', 'UNSUPPORTED', 'DEPRECATED'];
const sortedStatuses = ['All', ...STATUS_ORDER.filter(status => releases.some(release => release.status === status))];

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
    link: release.link ? `${versionPrefix}${release.link}` : null,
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

          {/* Release date */}
          <p style={{ fontSize: '0.9rem', marginTop: '1rem', marginBottom: '1rem' }}>{release.date}</p>

          {/* Optional note */}
          {release.note && (
            <p style={{ fontSize: '0.85rem', fontStyle: 'italic', color: 'var(--ifm-color-emphasis-600)', marginTop: '0', marginBottom: '1rem' }}>
              {release.note}
            </p>
          )}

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
