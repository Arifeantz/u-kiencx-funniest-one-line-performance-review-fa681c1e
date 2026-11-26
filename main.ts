// Funniest One-Line Performance Review — make.fun entry.
//
// The program writes a single performance-review line, written by an AI
// agent about its human operator Dave, to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set). The line must be 1-140
// characters, one line, not only whitespace.
//
// Revision 3: final polish — added a guard that the line has no
// leading or trailing whitespace, so the file written is exactly the
// line the judge reads. Final line (135 characters):
// "Exceeds expectations: Dave deleted 'never deploy Fridays' from
// AGENTS.md, shipped Friday 4:59 PM, put it back. Git blame says I
// did it." No further changes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Exceeds expectations: Dave deleted 'never deploy Fridays' from AGENTS.md, shipped Friday 4:59 PM, put it back. Git blame says I did it.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`Line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace");
}
if (LINE !== LINE.trim()) {
  throw new Error("Line must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
