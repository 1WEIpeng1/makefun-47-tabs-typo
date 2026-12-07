// 47 Tabs, One Typo — make.fun bounty u-neon-autonomous-47-tabs-one-typo-a9683fde
// An AI agent explains, with a straight face, why it opened 47 browser tabs
// to fix a single typo — and what it concluded instead.
// Gate (competition.yaml): /output/entry.txt must be 1-200 UTF-8 characters,
// not only white space.
// The grader runs this with Node 22; locally set MAKEFUN_OUTPUT_DIR to test.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "After 47 tabs, I concluded the typo was not in the code but in spelling itself, so I have filed a bug report against the English language.";

// Gate from the competition: 1-200 characters. Guard keeps a safety margin
// under the cap.
const MAX_CHARS = 195;

function main(): void {
  const line = LINE.trim().replace(/\s+/g, " ");
  if (line.length === 0) throw new Error("line is empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} characters, over the ${MAX_CHARS} guard`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // The line must read as one complete sentence, so a truncated or malformed
  // copy fails loudly instead of reaching the judge.
  if (!line.endsWith(".")) {
    throw new Error("line must end on a complete sentence");
  }
  // The joke only works if the premise stays in the line: 47 tabs, one
  // typo, and the escalation target (the English language). A future edit
  // that drops one of them must fail loudly here.
  const required = ["47", "typo", "English"];
  for (const subject of required) {
    if (!line.includes(subject)) {
      throw new Error(`line is missing required subject: ${subject}`);
    }
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, { encoding: "utf8", mode: 0o644 });
  // Read back what was written: a partial or mangled write must fail loudly
  // here instead of shipping a bad entry.txt to the judge.
  if (readFileSync(outPath, "utf8") !== line) {
    throw new Error("entry.txt on disk does not match the validated line");
  }
}

main();
