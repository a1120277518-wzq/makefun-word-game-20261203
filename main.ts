// Shift Happens! — entrypoint for make.fun's program/v1 grader.
//
// The grader runs `node /bot/main.ts` with no network, a read-only repo at
// /bot and an empty writable /output (MAKEFUN_OUTPUT_DIR). This program
// copies the self-contained game page (index.html, shipped in the repo)
// into the output directory as a fresh, world-readable file, byte for byte,
// so two runs always produce identical output.
//
// Locally: `node main.ts` writes ./output/index.html; or just open
// index.html in any browser — the game needs no server and no network.

import { readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
if (process.argv.includes("--help") || process.argv.includes("-h")) {
  console.log("Shift Happens! — crack the Caesar word vault.");
  console.log("Play: open index.html in a browser (offline, no server needed).");
  console.log("Build: node main.ts writes the game page to $MAKEFUN_OUTPUT_DIR or ./output/.");
  process.exit(0);
}
const botDir = process.env.MAKEFUN_BOT_DIR || here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

const page = readFileSync(join(botDir, "index.html"));
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "index.html");
writeFileSync(dest, page);
chmodSync(dest, 0o644);
console.log("Shift Happens! game page written to " + dest + " (" + page.length + " bytes)");
