// The wallet speaks for itself, one line only, the day after
// payday did its disappearing act and left the receipt behind. The confession lives in entry.txt
// beside this file; this little program just checks it still fits
// the gate and copies it to the folder the grader mounts, so the
// loyalty stamp and that noodle receipt arrive exactly as written.
// Node.js 22 standard library only, no network and no randomness:
// run it twice and the wallet is just as curated both times.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 200;
const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "entry.txt"), "utf8").trim();

function bail(why: string): never {
  console.error(`wallet line refused: ${why}`);
  process.exit(1);
}

if (line.length === 0) bail("blank, and not in the funny way");
if (line.length > LIMIT) bail(`${line.length} characters, limit is ${LIMIT}`);
if (line.includes("\n") || line.includes("\r")) bail("more than one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wallet delivered ${line.length} characters to ${outDir}`);
