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
    version: '0.6.0',
    status: 'LATEST',
    date: '23 December 2026',
    summary: 'Installs toolchains from LFDT-Minokawa/compact, lists and installs release candidates, and checks every toolchain archive before unpacking it.',
    details: [
      '`compact` now installs Compact toolchains from the releases of `LFDT-Minokawa/compact` instead of `midnightntwrk/compact`.',
      '`compact list --pre` lists release candidates beside the releases, and `compact update` installs one when you name its exact version, such as `compact update 0.36.0-rc.0`.',
      '`compact update` checks each toolchain archive against the size and SHA-256 that GitHub records for it, and downloads a damaged archive once more.',
      '`compact fixup --feature-ledger-10` fixes up programs written for ledger 10. It needs Compact toolchain 0.38.0 or later.',
      '`compact clean --keep-current` now keeps only the version in use.',
      '`compact format` and `compact fixup` process each file once, and write to the target of a symbolic link instead of replacing the link.',
      'Breaking change: `compact` no longer offers Compact toolchains before 0.29.0. Versions you already installed keep working.',
    ],
    artifacts: [
      { name: 'Compact developer tools', url: 'https://github.com/midnightntwrk/compact/releases/tag/compact-v0.6.0' }
    ],
    link: '/relnotes/compact-tools/compact-tools-0-6-0',
  },
  {
    version: '0.5.3',
    status: 'SUPPORTED',
    date: '29 September 2026',
    summary: 'Maintenance release: toolchain installs no longer need unzip, and running compact update again repairs a failed install.',
    details: [
      '`compact update` unpacks toolchain archives itself, so installing a toolchain no longer needs `unzip`.',
      'Running `compact update <version>` again after a failed install now reinstalls that version instead of reporting `already installed` and failing.',
      '`compact` no longer sets a missing compiler as the default, and commands that find a broken default now print the `compact update <version>` command that repairs it.',
      '`compact update` deletes an unreadable toolchain archive and downloads it once more instead of failing on every retry.',
      '`--help` output wraps to the width of your terminal.',
      'Known issue: with toolchain 0.22.0 or 0.23.0 installed by 0.5.3, `include "std";` fails to compile. Use `import CompactStandardLibrary;` instead.',
    ],
    artifacts: [
      { name: 'Compact developer tools', url: 'https://github.com/midnightntwrk/compact/releases/tag/compact-v0.5.3' }
    ],
    link: '/relnotes/compact-tools/compact-tools-0-5-3',
  },
  {
    version: '0.5.2',
    status: 'SUPPORTED',
    date: '18 August 2026',
    summary: 'Maintenance release: compact compile --help shows the full compiler help.',
    details: [
      '`compact compile --help` now forwards to the underlying `compactc`, so the help output lists every flag the selected compiler accepts, including `--feature-zkir-v3`.',
      'Update an existing installation with `compact self update`.',
    ],
    artifacts: [
      { name: 'Compact developer tools', url: 'https://github.com/midnightntwrk/compact/releases/tag/compact-v0.5.2' }
    ],
    link: '/relnotes/compact-tools/compact-tools-0-5-2',
  },
  {
    version: '0.5.1',
    status: 'SUPPORTED',
    date: '25 March 2026',
    summary: 'Adds native ARM64 Linux binaries, fixing the zkir SIGILL crash in ARM Docker environments.',
    details: [
      'Release artifacts now include an `aarch64-unknown-linux-musl` build, so ARM Docker environments no longer emulate the x64 binaries.',
      'Fixes the zkir `SIGILL` crash reported when running under emulation on ARM hosts.',
      'No functional changes to the CLI itself.',
    ],
    artifacts: [
      { name: 'Compact developer tools', url: 'https://github.com/midnightntwrk/compact/releases/tag/compact-v0.5.1' }
    ],
    link: '/relnotes/compact-tools/compact-tools-0-5-1',
  },
  {
    version: '0.5.0',
    status: 'SUPPORTED',
    date: '17 March 2026',
    summary: 'Usability release: subcommand abbreviations and partial version numbers for update.',
    details: [
      'Subcommands accept official aliases such as `fmt` for `format` and `fx` for `fixup`, plus any unambiguous prefix.',
      '`compact update` accepts partial version numbers, so `compact update 0.30` installs the latest 0.30.x toolchain.',
      'Known issue: no aarch64 Linux build, so zkir crashes with `SIGILL` in ARM Docker environments; fixed in 0.5.1.',
    ],
    artifacts: [
      { name: 'Compact developer tools', url: 'https://github.com/midnightntwrk/compact/releases/tag/compact-v0.5.0' }
    ],
    link: '/relnotes/compact-tools/compact-tools-0-5-0',
  },
  {
    version: '0.4.0',
    status: 'SUPPORTED',
    date: '21 January 2026',
    summary: 'Summary of Release 0.4.0',
    details: [
      'Fixup subcommand interface has changed',
      'New fixup `--check` mode',
      'Correctly report fixup and format `--version`',
      'Fixup and format now support `--language-version`'
    ],
    artifacts: [
      { name: 'Compact developer tools', url: 'https://github.com/midnightntwrk/compact/releases/tag/compact-v0.4.0' }
    ],
    link: '/relnotes/compact-tools/compact-tools-0-4-0',
  },
  {
    version: '0.3.0',
    status: 'UNSUPPORTED',
    date: '5 December 2025',
    summary: 'Summary of Release 0.3.0',
    details: [
      'Compact fixup subcommand',
    ],
    artifacts: [
      { name: 'Compact developer tools', url: 'https://github.com/midnightntwrk/compact/releases/tag/compact-v0.3.0' }
    ],
    link: '/relnotes/compact-tools/compact-tools-0-3-0',
  },
  {
    version: '0.2.0',
    status: 'UNSUPPORTED',
    date: '15 August 2025',
    summary: 'Summary of Release 0.2.0',
    details: [
      'Compact developer tools self update',
      'Format subcommand'
    ],
    artifacts: [
      { name: 'Compact developer tools', url: 'https://github.com/midnightntwrk/compact/releases/tag/compact-v0.2.0' }
    ],
    link: '/relnotes/compact-tools/compact-tools-0-2-0',
  },
  {
    version: '0.1.0',
    status: 'UNSUPPORTED',
    date: '31 July 2025',
    summary: 'Summary of Release 0.1.0',
    details: [
      'Initial release'
    ],
    artifacts: [
      { name: 'Compact developer tools', url: 'https://github.com/midnightntwrk/compact/releases/tag/compact-v0.1.0' }
    ],
    link: '/relnotes/compact-tools/compact-tools-0-1-0',
  },
];

releases.forEach((release, index) => {
  release.id = index + 1;
});

// Sort versions (latest first)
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
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 'bold' }}>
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
