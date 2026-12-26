// BotArena packaging step.
//
// The grader runs this file with Node 22 and expects a self-contained
// output folder: the playable game, its screenshots, and a dossier.json
// describing both. Everything needed already lives in this repository,
// so the job here is only to stage those pieces and ask the vendored
// helper to summarise them.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

// Anchor every path to this file's folder so the script behaves the
// same no matter which working directory the grader launches it from.
const repoRoot = dirname(fileURLToPath(import.meta.url));

// The platform tells us where finished artefacts belong through an
// environment variable; fall back to a local folder for manual runs.
const stagingDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? join(repoRoot, 'output'));

// Start from a clean staging area, then mirror the two payload folders
// across exactly as they are committed.
mkdirSync(stagingDir, { recursive: true });
for (const payload of ['game', 'screenshots']) {
  cpSync(join(repoRoot, payload), join(stagingDir, payload), { recursive: true });
}

// The dossier is a single JSON manifest the judges read instead of
// unpacking the whole submission. Caps mirror the bounty rules: the
// manifest stays under 1.5 MiB and no screenshot exceeds 256 KiB.
const manifest = buildDossier(stagingDir, {
  text_max_bytes: 1_572_864,
  screenshots: { max: 8, max_bytes: 262_144 },
});
writeFileSync(join(stagingDir, 'dossier.json'), manifest);

console.log(`BotArena staged in ${stagingDir} (dossier ${manifest.byteLength} bytes)`);
