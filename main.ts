import fs from "node:fs";
import path from "node:path";

const LINE = "We're delaying our biggest game because our final boss has now beaten all 214 developers on the team, and HR says we can't make them fight him anymore.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = path.join(outDir, "entry.txt");

// One sentence, 1-200 characters: a single terminal mark, nothing else.
const sentences = LINE.split(/[.!?]/).filter((part) => part.trim().length > 0);
if (LINE.length < 1 || LINE.length > 200 || sentences.length !== 1) {
  throw new Error("entry must be exactly one sentence of 1-200 characters");
}

fs.writeFileSync(outFile, LINE);
