// DealHunt entrypoint — hands the site in for the Black Friday bounty.
//
// Copies app/ and screenshots/ from this repository into the output
// directory and writes /output/dossier.json with buildDossier from the
// kit's vendor library. All paths resolve from this file's location, never
// from the working directory: the grader runs `node /bot/main.ts` from an
// unknown directory. The output directory itself is never deleted — the
// grader mounts it, so only its contents are emptied.

import { buildDossier } from "./vendor/makefun-frontend.ts";
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function emptyDirContents(dir) {
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

emptyDirContents(outDir);
cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });
cpSync(join(repoRoot, "screenshots"), join(outDir, "screenshots"), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
});
if (dossier.length > 1572864) {
  throw new Error("dossier.json is " + dossier.length + " bytes, over the 1.5 MiB limit");
}
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log("dossier.json written: " + dossier.length + " bytes");
