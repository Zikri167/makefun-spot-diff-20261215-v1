// Twin Harbor — spot the difference. Hand-in program (Node 22, standard library only).
// Copies this repo's game/ and screenshots/ into the output folder and writes
// dossier.json there with the vendored make.fun library. In the grader the output
// folder is /output; locally MAKEFUN_OUTPUT_DIR stands in for it:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// The scorer's caps for this bounty: dossier text 160 KiB, at most 4 screenshots
// of 256 KiB each, game/ at most 993 entries and 48 MiB, paths at most 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const dossierBytes = buildDossier(outputDir, caps);
if (dossierBytes.length === 0) throw new Error('twin-harbor: dossier came out empty, refusing to hand in');
writeFileSync(join(outputDir, 'dossier.json'), dossierBytes);
console.log('twin-harbor: game/, screenshots/ and dossier.json (' + dossierBytes.length + ' bytes) written to', outputDir);
