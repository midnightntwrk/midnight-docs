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
// Every network is compared, in support-matrix.json and in the three tables in
// support-matrix.mdx, the page people read. midnight-examples' sync-docs-matrix
// workflow writes the client pins into all three columns of both files, so a
// hand edit or a failed sync in either one shows up here. The node and indexer
// aren't compared: toolchain.json pins the images for the examples' local
// devnet, not what each network runs.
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
const PAGE = 'docs/relnotes/support-matrix.mdx';
const NETWORKS = ['preview', 'preprod', 'mainnet'];
const ISSUE_TITLE = 'Support matrix drift: midnight-examples pins differ';

// Matrix component name -> how to read its pin from midnight-examples toolchain.json.
const at = (...keys) => (pins) => keys.reduce((o, k) => (o == null ? undefined : o[k]), pins);

// The on-chain runtime override carries its major version in the package name
// (@midnightntwrk/onchain-runtime-v4), so look up whichever one is there.
const onchainRuntime = (pins) => {
  const key = Object.keys(pins.overrides ?? {}).find((k) => /^@midnightntwrk\/onchain-runtime-v\d+$/.test(k));
  return key ? pins.overrides[key] : undefined;
};

const MAP = [
  ['Compact devtools', at('compact', 'cli')],
  ['Compact toolchain', at('compact', 'compiler')],
  ['Compact runtime', at('npm', 'compact-runtime')],
  ['On-chain runtime', onchainRuntime],
  ['Wallet SDK', at('npm', 'wallet-sdk')],
  ['Midnight.js', at('npm', 'midnight-js')],
  ['testkit-js', at('npm', 'testkit-js')],
  ['DApp Connector API', at('npm', 'dapp-connector-api')],
  ['Proof server', at('images', 'midnightntwrk/proof-server')],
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

// The page has one table per network, under "## Preview support matrix" and so
// on. Returns each row's Version cell: { preview: { 'Compact runtime': '0.22.0' } }.
export function readTables(mdx) {
  const tables = {};
  let network;
  for (const line of mdx.split('\n')) {
    if (line.startsWith('## ')) network = /^## (\w+) support matrix\s*$/.exec(line)?.[1].toLowerCase();
    if (!network || !line.startsWith('|')) continue;
    const [, , component, version] = line.split('|').map((cell) => cell.trim());
    // "Compact devtools (`compact`)" is the "Compact devtools" row.
    if (component && version) (tables[network] ??= {})[component.replace(/ \(`[^`]*`\)$/, '')] = version;
  }
  return tables;
}

export function findDrift(matrix, pins, tables) {
  const rows = [];
  for (const [component, read] of MAP) {
    const entry = matrix.components.find((c) => c.component === component);
    const pinned = read(pins);
    if (!entry || pinned == null) {
      const onPage = NETWORKS.some((network) => tables[network]?.[component]);
      rows.push({ component, network: '-', json: entry ? 'present' : 'missing', mdx: onPage ? 'present' : 'missing', examples: pinned ?? 'missing', note: 'not compared' });
      continue;
    }
    for (const network of NETWORKS) {
      const json = entry.versions?.[network]?.version;
      const mdx = tables[network]?.[component];
      if (json !== pinned || mdx !== pinned) rows.push({ component, network, json: json ?? 'none', mdx: mdx ?? 'none', examples: pinned });
    }
  }
  return rows;
}

function table(rows) {
  const lines = ['| Component | Network | support-matrix.json | support-matrix.mdx | midnight-examples |', '| --- | --- | --- | --- | --- |'];
  for (const r of rows) lines.push(`| ${r.component} | ${r.network} | ${r.json} | ${r.mdx} | ${r.examples}${r.note ? ` (${r.note})` : ''} |`);
  return lines.join('\n');
}

async function main() {
  if (!TOKEN && !DRY_RUN) {
    console.error('GITHUB_TOKEN is required unless DRY_RUN=1');
    process.exit(1);
  }
  const matrix = JSON.parse(readFileSync(MATRIX, 'utf8'));
  const tables = readTables(readFileSync(PAGE, 'utf8'));
  const pins = await loadToolchain();
  const rows = findDrift(matrix, pins, tables);
  const source = `https://github.com/${EXAMPLES_REPO}/blob/main/toolchain.json`;
  const link = (file) => `[${file}](https://github.com/${DOCS_REPO}/blob/main/${file})`;

  const summary = rows.length
    ? `${rows.length} difference(s) between the support matrix (${link(MATRIX)}, ${link(PAGE)}) and [midnight-examples toolchain.json](${source}):\n\n${table(rows)}`
    : 'The support matrix matches the midnight-examples pins on Preview, Preprod, and Mainnet.';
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
    'midnight-examples pins the versions it tests together in `toolchain.json`. These rows differ from the docs support matrix, in `support-matrix.json`, in the tables in `support-matrix.mdx`, or in both.',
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
