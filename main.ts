// Entry program for the make.fun bounty "The agent builds a game from one prompt".
//
// The entry is the X post itself (a short video of an AI agent building the tiny
// browser game "Ember Fox" from one prompt). POST.json at the repository root
// names that post. This program validates POST.json and copies it into the
// output directory, where the gate reads it. Nothing else is scored here.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(botDir, 'POST.json');
const raw = readFileSync(sourcePath, 'utf8');
const parsed: unknown = JSON.parse(raw);

if (typeof parsed !== 'object' || parsed === null) {
  console.error('POST.json must hold a JSON object');
  process.exit(1);
}

const url = (parsed as { url?: unknown }).url;
if (typeof url !== 'string' || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
  console.error('POST.json url must be an X status address');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POST.json'), `${JSON.stringify({ url }, null, 2)}\n`, 'utf8');
console.log(`POST.json written for ${url}`);
