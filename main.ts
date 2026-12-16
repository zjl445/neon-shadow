// NEON SHADOW - make.fun hand-in program.
// Copies game/ and screenshots/ from this repository to the
// output directory and writes dossier.json with buildDossier
// from the vendored make.fun game library.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function requireDir(name: string): string {
  const dir = join(root, name);
  if (!existsSync(dir)) {
    throw new Error("missing required directory: " + name);
  }
  return dir;
}

function requireFile(name: string): string {
  const file = join(root, name);
  if (!existsSync(file)) {
    throw new Error("missing required file: " + name);
  }
  return file;
}

function main(): void {
  const gameDir = requireDir("game");
  const shotsDir = requireDir("screenshots");
  requireFile(join("game", "index.html"));
  requireFile(join("vendor", "makefun-game.ts"));
  mkdirSync(outDir, { recursive: true });
  cpSync(gameDir, join(outDir, "game"), { recursive: true });
  cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });
  const dossier = buildDossier(root);
  const dossierPath = join(outDir, "dossier.json");
  writeFileSync(dossierPath, JSON.stringify(dossier));
  if (!existsSync(join(outDir, "game", "index.html"))) {
    throw new Error("hand-in failed: game/index.html was not copied");
  }
  if (!existsSync(dossierPath)) {
    throw new Error("hand-in failed: dossier.json was not written");
  }
  console.log("NEON SHADOW handed in to " + outDir);
  console.log("dossier written to " + dossierPath);
}

main();
