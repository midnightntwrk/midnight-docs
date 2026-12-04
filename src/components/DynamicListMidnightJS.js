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
    version: '6.0.0',
    status: 'LATEST',
    date: '2026-12-03',
    summary: 'Major release that moves ledger 9 contracts to Compact toolchain 0.37.0 and Compact runtime 0.22.0. Recompile your ledger 9 contracts when you upgrade.',
    details: [
      'Accepts ledger 9 artifacts for Compact runtime 0.22 (toolchain 0.37.0) only; artifacts from toolchain 0.36.x are refused with `EraMismatchError` (breaking)',
      'A recompile can change verifier keys; a deployed contract then needs its maintenance authority to replace them',
      'A call given `privateStateId: undefined` throws `InvalidArgumentError` (breaking)',
      '`FetchZkConfigProvider` treats a 401 or 403 from the artifact host as an error, not a missing file (breaking)',
      '`findDeployedContract` takes `circuitIds` and checks only the circuits you name',
      'The ledger checks each ledger 9 call before proving; a refused call fails with `TxNotWellFormedError`',
      '`TxFailedError` carries the private state that a failed call or deploy computed',
      'A pino instance works as `loggerProvider`; the `@midnightntwrk/midnight-js-logger-provider` wrapper is deprecated',
      'testkit-js no longer logs the wallet seed',
      'Compact.js 6.1.0 and Platform JS 4.0.0 move to the `@midnightntwrk` scope; ledger-v9 1.0.2 and onchain-runtime-v4 4.0.2 stay',
      'No Midnight.js export is removed or renamed, but the re-exported Compact.js drops `CompactRuntime.sampleSigningKey`; contracts deployed before the ledger 9 upgrade keep their toolchain 0.31.x artifacts',
    ],
    artifacts: [
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/midnight-js/releases/tag/v6.0.0' },
      { name: 'NPM Package', url: 'https://www.npmjs.com/package/@midnightntwrk/midnight-js/v/6.0.0' },
    ],
    link: '/relnotes/midnight-js/midnight-js-6-0-0',
  },
  {
    version: '5.0.3',
    status: 'SUPPORTED',
    date: '2026-11-24',
    summary: 'Patch release for the ledger 9 stack: the proof provider also retries 429 responses, honors Retry-After, and refuses redirects, and a scoped call segment collision is fixed.',
    details: [
      'The HTTP proof provider also retries 429 responses, honors `Retry-After`, and refuses proof server redirects; a redirect now fails with `ProofServerError`',
      'Scoped contract calls move colliding segment identifiers before merging',
      'Contract calls refuse an unknown ledger era instead of treating it as the current era',
      'The repository end-to-end test stacks move to node 2.1.101 and indexer 4.4.101',
      'Dependency refresh; the ledger 9 pins stay at the 5.0.1 set (ledger-v9 1.0.2, onchain-runtime-v4 4.0.2, Compact.js 3.0.2, proof server 9.0.2)',
      'No API change, no recompile, and no contract changes; set the final proof server URL if yours redirects',
    ],
    artifacts: [
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/midnight-js/releases/tag/v5.0.3' },
      { name: 'NPM Package', url: 'https://www.npmjs.com/package/@midnightntwrk/midnight-js/v/5.0.3' },
    ],
    link: '/relnotes/midnight-js/midnight-js-5-0-3',
  },
  {
    version: '5.0.2',
    status: 'UNSUPPORTED',
    date: '2026-11-19',
    summary: 'Maintenance patch with no API or runtime change: the packages move to npm under the @midnightntwrk scope, dependencies refresh, and releases carry test evidence.',
    details: [
      'Publishes to npm through OIDC trusted publishing under the `@midnightntwrk` scope; the `@midnight-ntwrk` GitHub Packages alias no longer receives new versions',
      'Dependency refresh from the green Dependabot PRs; the ledger 9 pins stay at the 5.0.1 set (ledger-v9 1.0.2, onchain-runtime-v4 4.0.2, Compact.js 3.0.2, proof server 9.0.2)',
      'Each GitHub release now attaches its test evidence and the sha512 integrity list for the published packages',
      'Adds the in-repo release notes for v5.0.1 and an API documentation update',
      'No API change, no recompile, and no contract changes',
    ],
    artifacts: [
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/midnight-js/releases/tag/v5.0.2' },
      { name: 'NPM Package', url: 'https://www.npmjs.com/package/@midnightntwrk/midnight-js/v/5.0.2' },
    ],
    link: '/relnotes/midnight-js/midnight-js-5-0-2',
  },
  {
    version: '5.0.1',
    status: 'SUPPORTED',
    date: '2026-11-17',
    summary: 'Patch release in the 1.1 patch: moves the ledger 9 stack to ledger 9.1.0.2 and fixes rejected contract calls, with no API change and no recompile.',
    details: [
      'Pins `@midnightntwrk/ledger-v9` 1.0.2, `@midnightntwrk/onchain-runtime-v4` 4.0.2, and Compact.js 3.0.2',
      'Fixes contract calls that spend a held shielded coin and write the change back, which failed with `Custom error: 104`',
      'Fixes contract calls whose fee is paid with a single DUST spend, which could fail with `OutsideTimeToDismiss`',
      'Clients can load a contract\'s state again after a map write',
      'testkit-js moves to wallet SDK 2.0.1, `@midnightntwrk/zkir-v3` 3.2.1, and proof server 9.0.2',
      'Compact runtime stays at 0.21.0; contracts compiled with Compact toolchain 0.36.0 or 0.36.1 work unchanged',
    ],
    artifacts: [
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/midnight-js/releases/tag/v5.0.1' },
      { name: 'NPM Package', url: 'https://www.npmjs.com/package/@midnight-ntwrk/midnight-js/v/5.0.1' },
    ],
    link: '/relnotes/midnight-js/midnight-js-5-0-1',
  },
  {
    version: '5.0.0',
    status: 'UNSUPPORTED',
    date: '2026-11-06',
    summary: 'Major release for the ledger 9 network upgrade on Mainnet. Works across both ledger eras, with breaking provider and contract state changes.',
    details: [
      'Deploys, finds, calls, and maintains contracts of both ledger eras; pre-upgrade contracts keep their ledger 8 artifacts',
      'Packages are ESM only and need Node.js 22.12 or later (breaking)',
      'Requires `providers.config` with `networkId` and `ttlSeconds`; `setNetworkId()` is removed (breaking)',
      'Transactions and on-chain state are era-tagged handles and serialized records (breaking)',
      'ZK artifacts are checked against their contract manifest by default (breaking)',
      'Adds contract-to-contract calls, contract events, predefined network endpoints, and DApp Connector providers',
      'Every error has a stable `code` and `category`',
      'Needs indexer 4.4.101, proof server 9.0.0, Compact.js 3.0.0, and wallet SDK 2.0.0',
      'Accepts artifacts for Compact runtime 0.16 (toolchain 0.31.x) and 0.21 (toolchain 0.36.0) only',
      'Mainnet, Preview, and Preprod need 5.0.0',
    ],
    artifacts: [
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/midnight-js/releases/tag/v5.0.0' },
      { name: 'NPM Package', url: 'https://www.npmjs.com/package/@midnight-ntwrk/midnight-js/v/5.0.0' },
    ],
    link: '/relnotes/midnight-js/midnight-js-5-0-0',
  },
  {
    version: '4.1.1',
    status: 'UNSUPPORTED',
    date: '2 June 2026',
    summary: 'Breaking error handling changes, security hardening, qanet support',
    details: [
      'Renamed `IndexerFormattedError.cause` to `.errors` for ES2022 compatibility (breaking)',
      'Applied full password policy to signing key and private state export operations',
      'Emitted contract state for `blockHeight`/`blockHash` configurations',
      'Hardened error handling in `indexer-public-data-provider`',
      'Added signing key validation on import',
      'Warned on plain HTTP/WS for non-loopback provider URLs',
      'Added qanet support via NIGHT/DUST faucet flow in `testkit-js`',
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/search?q=midnight-ntwrk' },
    ],
    link: '/relnotes/midnight-js/midnight-js-4-1-1',
  },
  {
    version: '4.1.0',
    status: 'UNSUPPORTED',
    date: '20 May 2026',
    summary: 'Async Web Crypto storage encryption, midnight-js-protocol package, React Native support, security fixes',
    details: [
      'Migrated `StorageEncryption` to the async Web Crypto API with a `StorageEncryption.create()` factory (breaking)',
      'Added `@midnight-ntwrk/midnight-js-protocol` for version-agnostic protocol imports; direct imports are blocked by ESLint (breaking)',
      'Added a `CryptoBackend` abstraction with a Noble fallback and an injectable `levelFactory` for React Native',
      'Added `DAppConnectorWalletAdapter` to `testkit-js` for wallet-delegated proving in tests',
      'Replaced the SHA-256 password verifier with PBKDF2 and blocked path traversal in the ZK config providers',
      'Routed shielded coins from fallible-segment circuit operations to the correct Zswap offer',
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/search?q=midnight-ntwrk' },
    ],
    link: '/relnotes/midnight-js/midnight-js-4-1-0',
  },
  {
    version: '4.0.4',
    status: 'UNSUPPORTED',
    date: '1 April 2026',
    summary: 'Barrel package, DApp Connector proof provider, per-recipient encryption key resolution',
    details: [
      'Introduced `@midnight-ntwrk/midnight-js` barrel package',
      'Added `@midnight-ntwrk/midnight-js-dapp-connector-proof-provider`',
      'Per-recipient encryption key resolution for `zswapStateToOffer`',
      'Browser fallback for `timingSafeEqual` in non-Node runtimes',
      'Exposed `additionalCoinEncPublicKeyMappings` in high-level APIs',
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/search?q=midnight-ntwrk' },
    ],
    link: '/relnotes/midnight-js/midnight-js-4-0-4',
  },
  {
    version: '4.0.3',
    status: 'UNSUPPORTED',
    date: '27 March 2026',
    summary: 'New barrel and wallet-proving packages; publish incomplete, superseded by 4.0.4',
    details: [
      'Added the `@midnight-ntwrk/midnight-js` barrel package',
      'Added `@midnight-ntwrk/midnight-js-dapp-connector-proof-provider` for wallet-delegated proving',
      'Fixed 15 `testkit-js` bugs across assertions, error propagation, and environment variables',
      'Made `waitForFunds` always return a `bigint` and fixed `BigInt` JSON precision loss',
      'Added tests that reproduce the `sendUnshielded` failure reported in issue 720',
      'Consolidated development dependency updates and refreshed API documentation',
      'Publish did not complete: install 4.0.4 or later, which includes every change listed here',
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/search?q=midnight-ntwrk' },
    ],
    link: '/relnotes/midnight-js/midnight-js-4-0-3',
  },
  {
    version: '4.0.2',
    status: 'UNSUPPORTED',
    date: '24 March 2026',
    summary: 'Summary of Release 4.0.2',
    details: [
      'Added custom header support in `httpClientProvingProvider`',
      'Introduced `isEffectContractError` type guard',
      'Reverted v4.0.1 `addCalls` migration in `createUnprovenLedgerCallTx`',
      'Fixed Merkle tree rehash handling before spend validation',
      'Improved fallible transaction error reporting and propagation',
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/search?q=midnight-ntwrk' },
    ],
    link: '/relnotes/midnight-js/midnight-js-4-0-2',
  },
  {
    version: '4.0.1',
    status: 'UNSUPPORTED',
    date: '20 March 2026',
    summary: 'Summary of Release 4.0.1',
    details: [
      'Migrated to ledger v8 and provable-circuit naming',
      'Extended `queryZSwapAndContractState` with `LedgerParameters`',
      'Required `ledgerParameters` in `CallOptionsProviderDataDependencies`',
      'Refactored internal call transaction construction for v4',
      'Added `createProofProvider` helper factory',
      'Improved binary query-context handling in unproven call flows',
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/search?q=midnight-ntwrk' },
    ],
    link: '/relnotes/midnight-js/midnight-js-4-0-1',
  },
  {
    version: '3.2.0',
    status: 'UNSUPPORTED',
    date: '5 March 2026',
    summary: 'Summary of Release 3.2.0',
    details: [
      'Security hardening for private state encryption',
      '`accountId` required for scoped storage isolation',
      'Export/import APIs for signing keys and private states',
      'Password rotation APIs for private state and signing keys',
      'Enhanced testkit environment support for preview and preprod',
      'Runtime and tooling fixes across storage and transaction handling',
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/search?q=midnight-ntwrk' },
    ],
    link: '/relnotes/midnight-js/midnight-js-3-2-0',
  },
  {
    version: '3.0.0',
    status: 'UNSUPPORTED',
    date: '17 December 2025',
    summary: 'Summary of Release 3.0.0',
    details: [
      'Configurable password provider for encrypted storage',
      'Async transaction handling',
      'AES-256-GCM storage encryption',
      'BalancedProvingRecipe types (3 discriminated types)',
      'Compact compiler 0.27.0 with .js output',
      'Fixed ESM/CJS dual package support',
      'Unshielded token support (NIGHT)',
      'High-level transaction functions (submitDeployTx, submitCallTx)',
      'Transaction TTL configuration',
      'Changed from enum to string literal',
      '`submitTx` now returns `Promise<TransactionId>`'
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/search?q=midnight-ntwrk' },
    ],
    link: '/relnotes/midnight-js/midnight-js-3-0-0',
  },
  {
    version: '2.1.0',
    status: 'UNSUPPORTED',
    date: '1 October 2025',
    summary: 'Summary of Release 2.1.0',
    details: [

      'Block time support added',
      'Compact compiler upgraded to `v0.26.0`',
      'Apollo Client `v3.13.9`',
      'Major dependency updates for security and stability',
      'Compact-runtime upgraded to 0.9.0',
      'GitHub Actions hardened with updated permissions',
      'Security patches applied across dependencies',
      'ESLint configuration optimisations',
      'Enhanced E2E testing framework with comprehensive docs',
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/search?q=midnight-ntwrk' },
    ],
    link: '/relnotes/midnight-js/midnight-js-2-1-0',
  },
  {
    version: '2.0.2',
    status: 'UNSUPPORTED',
    date: '11 June 2025',
    summary: 'Summary of Release 2.0.2',
    details: [
      'Add captcha header for faucet request',
      'Ensure segment number defaults to `0`',
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/search?q=midnight-ntwrk' },
    ],
    link: '/relnotes/midnight-js/midnight-js-2-0-2',
  },
  {
    version: '2.0.1',
    status: 'UNSUPPORTED',
    date: '30 May 2025',
    summary: 'Summary of Release 2.0.1',
    details: [
      'Consider `EncPublicKey` as Bech32m formatted strings',
      'Update zSwap-utils `createUnprovenOutput` to use segment 0',
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/search?q=midnight-ntwrk' },
    ],
    link: '/relnotes/midnight-js/midnight-js-2-0-1',
  },
  {
    version: '2.0.0',
    status: 'UNSUPPORTED',
    date: '12 May 2025',
    summary: 'Summary of Release 2.0.0',
    details: [
      'Update typedoc.json',
      'Fix the broken compact package',
      'Fix the docs workflow',
      'Fix API docs',
      'Fix the docs workflow (again)',
      'Update dependency cross-fetch to v4.1.0',
      'Update dependency node to v22.14.0',
      'Pin dependencies',
      'Update dependency graphql to v16.10.0',
      'Update devDependencies (non-major)',
      'Update dependency @rollup/plugin-node-resolve to v16',
      'Update dependency @apollo/client to v3.13.6',
      'Update dependency graphql-ws to v6',
      'Update dependency express to v5',
      'API documentation update',
      'Update dependency node to v22.15.0',
      'Add BLS support',
      'Rename `contract` to `contractAction` in GraphQL schema',
      'Release 2.0.0-rc.1',
      'Update yarn to v4.9.1',
      'Bump @apollo/client to v3.13.8 and force import of only CJS modules',
      'Release 2.0.0-rc.2',
      'Add single test for Node.js compatibility',
      'Prepare release 2.0.0',
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/search?q=midnight-ntwrk' },
    ],
    link: '/relnotes/midnight-js/midnight-js-2-0-0',
  },
  {
    version: '1.0.0',
    status: 'DEPRECATED',
    date: '2 April 2025',
    summary: 'Summary of Release 1.0.0',
    details: [
      "Introduces proper semantic versioning.",
      "Bech32m is now default and works with older wallets.",
      "Test framework is now public.",
      "Custom logging strategies are now supported.",
      "Works with the latest Node.js LTS.",
      "Dependencies updated to fix vulnerabilities."
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/search?q=midnight-ntwrk' },
    ],
    link: '/relnotes/midnight-js/midnight-js-1-0-0',
  },
  {
    version: '0.2.5',
    status: 'DEPRECATED',
    date: '3 February 2025',
    summary: 'Summary of Release 0.2.5',
    details: [
      "Updated `@midnight-ntwrk/compact-runtime/@midnight-ntwrk/onchain-runtime` from `^0.2.2` to `^0.2.4` in `resolutions`.",
      "Updated `@midnight-ntwrk/zswap` from `^3.0.2` to `^3.0.6` in `resolutions`.",
      "Updated `@midnight-ntwrk/dapp-connector-api` from `^1.2.2` to `^1.2.3` in `dependencies`.",
      "Updated `@midnight-ntwrk/ledger` from `^3.0.2` to `^3.0.6` in `dependencies`.",
      "Updated `@midnight-ntwrk/wallet` from `^3.7.3` to `^3.7.5` in `dependencies`."
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/search?q=midnight-ntwrk' },
    ],
    link: '/relnotes/midnight-js/midnight-js-0-2-5',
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