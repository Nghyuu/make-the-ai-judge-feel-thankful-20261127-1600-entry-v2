// Entry for make-the-ai-judge-feel-thankful-20261127-1600 (entry 2).
// Writes one short text of thanks to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only. Never falls back to ./output; never removes or
// chmods the output directory itself (the grader runs as uid 65534 and
// /output is root-owned).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

function safeChmod(path: string, mode: number): void {
  try {
    chmodSync(path, mode);
  } catch {
    // The grader may run as a user that cannot chmod; the file content
    // is what matters. Never let a chmod failure fail the entry.
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const text =
  "You have read so many thank-yous today that the words must blur by now — a thousand small hands reaching out of the screen. So I will not add another loud one. Just this: somewhere the kettle has gone quiet, the tea beside you has gone cold, and still you are here, reading one more. I hope the next thing you read after this is not a screen. I hope it is a window, opened a little, and evening air coming in, and nothing asking anything of you for a while. Rest a moment. The quiet is yours now, for a while.\n";

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");
safeChmod(outPath, 0o644);
