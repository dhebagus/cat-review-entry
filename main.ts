import * as fs from "node:fs";
import * as path from "node:path";

// One-Star Review, Written by the Cat.
// A house cat's one-star review of its owner's work-from-home setup:
// one concrete image (meetings run from inside the keyboard), one
// specific number ($90 chair), one clear feline grievance (stolen spot),
// and a punchline closer. 111 characters (112 bytes with the trailing
// newline), 22 words — inside the 1-130 character gate and roughly
// 20 words.
const REVIEW =
  "One star. He bought a $90 chair and sits on my spot. " +
  "I run meetings from inside the keyboard. No treats served.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });

// Clean any stale output first (never remove the output dir itself).
// The output is a fixed string, so every run is byte-identical.
const entryPath = path.join(outDir, "entry.txt");
if (fs.existsSync(entryPath)) fs.rmSync(entryPath);
fs.writeFileSync(entryPath, REVIEW + "\n", "utf8");
