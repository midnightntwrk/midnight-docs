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
    version: '6.1.0',
    status: 'LATEST',
    date: '2026-12-03',
    summary: 'Moves to the final Platform JS 4.0.0. Midnight.js 6.0.0 uses this release.',
    details: [
      'Depends on `@midnightntwrk/platform-js` 4.0.0 instead of the release candidate in 6.0.0.',
      'No other change in Compact.js; ledger 9 contracts stay on Compact toolchain 0.37.0 and Compact runtime 0.22.0.',
      'Platform JS 4.0.0 moves to the `@midnightntwrk` scope, publishes as ESM only, and changes the keys of its `Configuration` services.',
      'Move every package in your project to Platform JS 4.0.0 together.',
      'From 3.0.2, also read the breaking changes in 4.0.0, 5.0.0, and 6.0.0.',
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/package/@midnightntwrk/compact-js/v/6.1.0' },
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/compact-js/releases/tag/@midnightntwrk/compact-js@6.1.0' },
    ],
    link: '/relnotes/compact-js/compact-js-6-1-0',
  },
  {
    version: '6.0.0',
    status: 'UNSUPPORTED',
    date: '2026-12-02',
    summary: 'Moves ledger 9 contracts to Compact toolchain 0.37.0 and Compact runtime 0.22.0, and fixes verifier key removal. Use 6.1.0.',
    details: [
      'Ledger 9 contracts need a recompile with Compact toolchain 0.37.0 (breaking).',
      'A recompile can change verifier keys; a deployed contract then needs its keys replaced.',
      'Contract addresses in call results, events, and `gasCosts` are lowercase (breaking).',
      '`removeContractOperation` removes the key at the version where the contract holds it, which fixes the failure in 5.0.0.',
      'The CLI accepts a `null` private state in `--input-ps` when that is the contract\'s initial private state.',
      'Adds `Ledger.contractOperationVersionOf`.',
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/package/@midnightntwrk/compact-js/v/6.0.0' },
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/compact-js/releases/tag/@midnightntwrk/compact-js@6.0.0' },
    ],
    link: '/relnotes/compact-js/compact-js-6-0-0',
  },
  {
    version: '5.0.0',
    status: 'UNSUPPORTED',
    date: '2026-12-01',
    summary: 'Moves to the new Platform JS package and adds checked functions that build transactions. Verifier key removal fails on ledger 9, so use 6.1.0.',
    details: [
      'Depends on `@midnightntwrk/platform-js` 4.0.0-rc.0 instead of `@midnight-ntwrk/platform-js` 3.0.0 (breaking).',
      'Adds seven `Ledger` functions, such as `transactionFromParts` and `setIntentDustActions`, that report a part the ledger dropped.',
      '`removeContractOperation` fails with `ContractConfigurationError` when the contract has no key for the circuit (breaking).',
      'Known issue: on ledger 9, `removeContractOperation` fails for a contract that holds one key for the circuit, and the key stays. Fixed in 6.0.0.',
      'No recompile: ledger 9 contracts stay on Compact toolchain 0.36 and Compact runtime 0.21.0.',
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/package/@midnightntwrk/compact-js/v/5.0.0' },
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/compact-js/releases/tag/@midnightntwrk/compact-js@5.0.0' },
    ],
    link: '/relnotes/compact-js/compact-js-5-0-0',
  },
  {
    version: '4.0.0',
    status: 'UNSUPPORTED',
    date: '2026-11-24',
    summary: 'Moves the packages to the `@midnightntwrk` npm scope and removes `CompactRuntime.sampleSigningKey`. Use 6.1.0.',
    details: [
      'The library, Node.js, and CLI packages move to the `@midnightntwrk` scope (breaking).',
      'The `@midnight-ntwrk/compact-js` packages stop at 3.0.2.',
      'Removes `CompactRuntime.sampleSigningKey`; use `CompactRuntime.makeSampleSigningKey` (breaking).',
      'The CLI adds `--signing-kind` and `--new-signing-kind` to set the signature scheme of a key.',
      'The error for a signing key that Compact.js can\'t use no longer includes the key.',
      'No recompile: ledger 9 contracts stay on Compact toolchain 0.36 and Compact runtime 0.21.0.',
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/package/@midnightntwrk/compact-js/v/4.0.0' },
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/compact-js/releases/tag/@midnightntwrk/compact-js@4.0.0' },
    ],
    link: '/relnotes/compact-js/compact-js-4-0-0',
  },
  {
    version: '3.0.2',
    status: 'SUPPORTED',
    date: '2026-11-17',
    summary: 'Patch release in the 1.1 patch: builds the ledger 9 era against the final ledger 9.1.0.2 packages, used by Midnight.js 5.0.1.',
    details: [
      'Declares `@midnightntwrk/ledger-v9` `^1.0.2` and `@midnightntwrk/onchain-runtime-v4` `^4.0.2`.',
      'No source changes; Compact runtime stays at 0.21.0 and the ledger 8 era is unchanged.',
      'Compact.js 3.0.1, released the same day against release candidates, is superseded; use 3.0.2.',
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/package/@midnight-ntwrk/compact-js/v/3.0.2' },
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/compact-js/releases/tag/compact-js-v3.0.2' },
    ],
    link: '/relnotes/compact-js/compact-js-3-0-2',
  },
  {
    version: '3.0.0',
    status: 'UNSUPPORTED',
    date: '2026-11-05',
    summary: 'Major release for the ledger 9 network upgrade on Mainnet, used by Midnight.js 5.',
    details: [
      'Runs contracts on Mainnet after the ledger 9 network upgrade, and on Preview.',
      'Built against compact-runtime 0.21.0 and on-chain runtime 4.0.0.',
      'Requires Compact toolchain 0.36.0 for ledger 9 contracts; recompiling changes a deployed contract\'s verifier keys (breaking).',
      'Adds `/v8` and `/v9` entry points so you pick the ledger era at import.',
      'Publishes as ESM only (breaking).',
      'Type surfaces are aware of the ledger era; select the era explicitly (breaking).',
      'Preprod moved to ledger 9 on 9 November 2026 and uses 3.0.0 too.',
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/package/@midnight-ntwrk/compact-js/v/3.0.0' },
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/compact-js/releases/tag/compact-js-v3.0.0' },
    ],
    link: '/relnotes/compact-js/compact-js-3-0-0',
  },
  {
    version: '2.5.3',
    status: 'UNSUPPORTED',
    date: '9 July 2026',
    summary: 'Maintenance release from the migrated midnight-sdk repository with a CommonJS exports fix.',
    details: [
      'Fixed the CommonJS exports configuration of the package.',
      'Security update: bumped the `tar` dependency to 7.5.16.',
      'Updated development dependencies and release automation.',
      'First version published to npm from the migrated `midnightntwrk/midnight-sdk` repository; supersedes the 2.5.1 and 2.5.2 alignment versions.',
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/package/@midnight-ntwrk/compact-js/v/2.5.3' },
      { name: 'GitHub release', url: 'https://github.com/midnightntwrk/midnight-sdk/releases/tag/compact-js-v2.5.3' },
    ],
    link: '/relnotes/compact-js/compact-js-2-5-3',
  },
  {
    version: '2.5.0',
    status: 'UNSUPPORTED',
    date: '20 March 2026',
    summary: 'Compatibility and tooling update for Compact.js.',
    details: [
      'Adds `--input-ledger-params` support to the `circuit` command in `@midnight-ntwrk/compact-js-command`.',
      'Defaults to initial ledger parameters when `--input-ledger-params` is not provided.',
      'Built against `@midnight-ntwrk/compact-runtime` `0.15.0` and requires `compact-compiler` `0.30.0`.',
      'Contracts must be recompiled against the updated dependencies.'
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/package/@midnight-ntwrk/compact-js/v/2.5.0' },
    ],
    link: '/relnotes/compact-js/compact-js-2-5-0',
  },
  {
    version: '2.4.0',
    status: 'UNSUPPORTED',
    date: '28 January 2026',
    summary: 'Initial release of Compact.js used by Midnight.js and Node Toolkit.',
    details: [
      'Provides a Typescript-based execution environment for smart contracts compiled with the Compact language.',
      'Used internally by Midnight.js and the Node Toolkit.',
    ],
    artifacts: [
      { name: 'NPM Package', url: 'https://www.npmjs.com/package/@midnight-ntwrk/compact-js/v/2.4.0' },
    ],
    link: '/relnotes/compact-js/compact-js-2-4-0',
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