/* oxlint-disable no-console -- CLI check script: the console is the report and the exit code is the verdict. */

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

// Freshness check for the gameface skill's baked version timeline.
// The gameface skill's version-gating.md timeline is immutable history and only rots
// by omission: releases newer than its recorded ceilings are simply missing.
// Each changelog page has its own ceiling marker: the LTS page carries releases above a
// game's engine that the feature page never lists, backports of later features among them.
// This script fetches both pages and lists every release version above its page's ceiling.
// Exits nonzero when the timeline is stale. Network-dependent: run manually, not in CI.

interface ChangelogPage {
  readonly url: string;
  readonly marker: string;
}

const CHANGELOG_BASE = 'https://docs.coherent-labs.com/cpp-gameface/changelog';
const TIMELINE_PATH = 'plugins/coherent-gameface/skills/gameface/references/version-gating.md';

const changelogPages: readonly ChangelogPage[] = [
  { url: `${CHANGELOG_BASE}/feature/`, marker: 'timeline-ceiling' },
  { url: `${CHANGELOG_BASE}/lts/`, marker: 'lts-ceiling' }
];

const repoRoot = path.resolve(import.meta.dirname, '..');
const timeline = await readFile(path.join(repoRoot, TIMELINE_PATH), 'utf8');

let isStale = false;

for (const page of changelogPages) {
  const ceiling = readCeiling(page.marker);
  const liveVersions = await fetchLiveVersions(page.url);

  const newerVersions = liveVersions
    .filter(version => compareVersions(version, ceiling) > 0)
    .toSorted(compareVersions);

  if (newerVersions.length == 0) {
    console.log(`${page.marker} ${ceiling} is current: no newer release on ${page.url}.`);
    continue;
  }

  isStale = true;

  console.error(`${page.marker} ${ceiling} is STALE: ${page.url} has newer releases:`);

  for (const version of newerVersions) {
    console.error(`  - ${version}`);
  }
}

if (isStale) {
  console.error(
    `Run the gameface-update skill: its timeline step appends them to ${TIMELINE_PATH} ` +
      `and bumps the stale ceiling markers.`
  );
}

process.exitCode = isStale ? 1 : 0;

function readCeiling(marker: string): string {
  const match = timeline.match(new RegExp(`<!-- ${marker}: (?<ceiling>[\\d.]+) -->`, 'u'));
  const ceilingVersion = match?.groups?.ceiling;

  assert.ok(ceilingVersion, `${TIMELINE_PATH} must contain a "<!-- ${marker}: X.Y.Z -->" marker.`);

  return ceilingVersion;
}

async function fetchLiveVersions(url: string): Promise<string[]> {
  const response = await fetch(url);

  assert.ok(response.ok, `HTTP ${response.status} fetching ${url}.`);

  const html = await response.text();

  // Only the page content is of interest; everything outside <main> is navigation chrome.
  const mainStart = html.indexOf('<main');

  assert.ok(mainStart !== -1, `Expected a <main> element in the changelog page.`);

  const main = html.slice(mainStart, html.lastIndexOf('</main>'));

  // Headings only: the page's pagination links name the next page's newest release too.
  const versions = [...main.matchAll(/<h2[^>]*>\s*Version\s+(?<version>\d+(?:\.\d+){1,3})/gu)]
    .map(match => match.groups?.version)
    .filter((version): version is string => version != undefined);

  assert.ok(versions.length > 0, `Found no "Version X.Y.Z" headings in the changelog page.`);

  return [...new Set(versions)];
}

function compareVersions(a: string, b: string): number {
  const partsA = a.split('.').map(Number);
  const partsB = b.split('.').map(Number);

  for (let i = 0; i < Math.max(partsA.length, partsB.length); i++) {
    const delta = (partsA[i] ?? 0) - (partsB[i] ?? 0);

    if (delta != 0) {
      return delta;
    }
  }

  return 0;
}
