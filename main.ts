// NEON SHADOW — make.fun "best stealth game" entry hand-in (Node 22, standard
// library only, no install step). The playable game is the static files under
// game/ (game/index.html, self-contained, plays offline in a desktop browser).
// This program copies game/ and screenshots/ beside this file into the output
// directory and writes dossier.json there with buildDossier from the vendored
// make.fun library, exactly as the kit contract requires.
//
// In the grader the output directory is /output; locally, point
// MAKEFUN_OUTPUT_DIR at a folder instead:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally by opening game/index.html in a browser (no server needed).

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The bounty's scorer caps: dossier text budget, at most 4 screenshots of at
// most 256 KiB each, game/ at most 993 entries / 48 MiB / 1000-byte paths.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
console.log(`dossier.json written to ${out}`);
