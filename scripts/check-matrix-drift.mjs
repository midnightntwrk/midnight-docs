// This file is part of midnight-docs.
// Copyright (C) Midnight Foundation
// SPDX-License-Identifier: Apache-2.0
//
// Compares the docs support matrix with the versions midnight-examples pins
// and tests in CI.
//
// midnight-examples keeps every pin in one file, toolchain.json, and its CI
// fails when any example drifts from it. That makes it the machine-readable
// record of which versions are tested together. The support matrix in
// docs/relnotes/support-matrix.json describes what runs on each network, so
// the two can disagree for good reasons (the examples move first, or a network
// lags). This script doesn't decide which side is right. It reports every
// difference so a person can.
//
// The examples only target Preview and Preprod, so Mainnet isn't compared.
//
// When there's drift, the script keeps one open issue (title below) up to
// date with the current table. When the drift clears, it closes that issue.
//
// Usage:
//   GITHUB_TOKEN=... node scripts/check-matrix-drift.mjs           # check + update the issue
//   GITHUB_TOKEN=... DRY_RUN=1 node scripts/check-matrix-drift.mjs # check only
//
// Runs weekly via .github/workflows/matrix-drift.yml.

import { readFileSync, existsSync, appendFileSync, realpathSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const DOCS_REPO = process.env.GITHUB_REPOSITORY ?? 'midnightntwrk/midnight-docs';
const EXAMPLES_REPO = 'midnightntwrk/midnight-examples';
const TOKEN = process.env.GITHUB_TOKEN;
const DRY_RUN = process.env.DRY_RUN === '1';
const MATRIX = 'docs/relnotes/support-matrix.json';
const NETWORKS = ['preview', 'preprod'];
const ISSUE_TITLE = 'Support matrix drift: midnight-examples pins differ';

// Matrix component name -> path into midnight-examples toolchain.json.
const MAP = [
  ['Node (Midnight)', ['images', 'midnightntwrk/midnight-node']],
  ['Compact devtools', ['compact', 'cli']],
  ['Compact toolchain', ['compact', 'compiler']],
  ['On-chain runtime', ['overrides', '@midnightntwrk/onchain-runtime-v4']],
  ['Wallet SDK', ['npm', 'wallet-sdk']],
  ['Midnight.js', ['npm', 'midnight-js']],
  ['testkit-js', ['npm', 'testkit-js']],
  ['DApp Connector API', ['npm', 'dapp-connector-api']],
  ['Midnight Indexer', ['images', 'midnightntwrk/indexer-standalone']],
  ['Proof server', ['images', 'midnightntwrk/proof-server']],
];

async function gh(path, init = {}) {
  const res = await fetch(`https://api.github.com${path}`, {
    ...init,
    headers: {
      Accept: 'application/vnd.github+json',
      ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
    },
  });
  if (!res.ok) throw new Error(`${init.method ?? 'GET'} ${path}: ${res.status} ${await res.text()}`);
  return res.status === 204 ? null : res.json();
}

async function loadToolchain() {
  const file = await gh(`/repos/${EXAMPLES_REPO}/contents/toolchain.json`);
  return JSON.parse(Buffer.from(file.content, 'base64').toString('utf8'));
}

const dig = (obj, keys) => keys.reduce((o, k) => (o == null ? undefined : o[k]), obj);

export function findDrift(matrix, pins) {
  const rows = [];
  for (const [component, path] of MAP) {
    const entry = matrix.components.find((c) => c.component === component);
    const pinned = dig(pins, path);
    if (!entry || pinned == null) {
      rows.push({ component, network: '-', docs: entry ? 'present' : 'missing', examples: pinned ?? 'missing', note: 'not compared' });
      continue;
    }
    for (const network of NETWORKS) {
      const docs = entry.versions?.[network]?.version;
      if (docs !== pinned) rows.push({ component, network, docs: docs ?? 'none', examples: pinned });
    }
  }
  return rows;
}

function table(rows) {
  const lines = ['| Component | Network | Docs matrix | midnight-examples |', '| --- | --- | --- | --- |'];
  for (const r of rows) lines.push(`| ${r.component} | ${r.network} | ${r.docs} | ${r.examples}${r.note ? ` (${r.note})` : ''} |`);
  return lines.join('\n');
}

async function main() {
  if (!TOKEN && !DRY_RUN) {
    console.error('GITHUB_TOKEN is required unless DRY_RUN=1');
    process.exit(1);
  }
  const matrix = JSON.parse(readFileSync(MATRIX, 'utf8'));
  const pins = await loadToolchain();
  const rows = findDrift(matrix, pins);
  const source = `https://github.com/${EXAMPLES_REPO}/blob/main/toolchain.json`;

  const summary = rows.length
    ? `${rows.length} difference(s) between [${MATRIX}](https://github.com/${DOCS_REPO}/blob/main/${MATRIX}) and [midnight-examples toolchain.json](${source}):\n\n${table(rows)}`
    : 'The support matrix matches the midnight-examples pins for Preview and Preprod.';
  console.log(summary);
  if (process.env.GITHUB_STEP_SUMMARY && existsSync(process.env.GITHUB_STEP_SUMMARY)) {
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Support matrix drift\n\n${summary}\n`);
  }
  if (DRY_RUN) return;

  const open = (await gh(`/repos/${DOCS_REPO}/issues?state=open&per_page=100&creator=github-actions%5Bbot%5D`))
    .find((i) => i.title === ISSUE_TITLE && !i.pull_request);

  if (!rows.length) {
    if (open) {
      await gh(`/repos/${DOCS_REPO}/issues/${open.number}/comments`, { method: 'POST', body: JSON.stringify({ body: 'The support matrix matches the midnight-examples pins again, so this is closed.' }) });
      await gh(`/repos/${DOCS_REPO}/issues/${open.number}`, { method: 'PATCH', body: JSON.stringify({ state: 'closed', state_reason: 'completed' }) });
      console.log(`Closed #${open.number}`);
    }
    return;
  }

  const body = [
    'midnight-examples pins the versions it tests together in `toolchain.json`. These rows differ from the docs support matrix.',
    '',
    table(rows),
    '',
    'Either side can be right: the examples may have moved ahead of the networks, or the matrix may be stale. Update whichever is wrong. This issue updates itself each week and closes when the two match.',
  ].join('\n');

  if (open) {
    if (open.body?.trim() !== body.trim()) {
      await gh(`/repos/${DOCS_REPO}/issues/${open.number}`, { method: 'PATCH', body: JSON.stringify({ body }) });
      console.log(`Updated #${open.number}`);
    }
  } else {
    const issue = await gh(`/repos/${DOCS_REPO}/issues`, { method: 'POST', body: JSON.stringify({ title: ISSUE_TITLE, body }) });
    console.log(`Opened #${issue.number}`);
  }
}

// Run only when this file is the entry script. import.meta.url is the real,
// percent-encoded path, so compare it with the entry path resolved the same way.
// A plain string compare misses paths with a space or a symlink (macOS /tmp).
const entry = process.argv[1];
if (entry && import.meta.url === pathToFileURL(realpathSync(entry)).href) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
