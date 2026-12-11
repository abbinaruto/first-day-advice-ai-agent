// First Day Advice for a Brand-New AI Agent entry for
// u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc.
// The program writes one line of advice as plain text to
// /output/entry.txt: 1-140 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

// The advice: read the logs before trusting the docs, and ask the humans
// what broke last time — the codebase keeps score.
const ENTRY =
  "Your first day: read the logs before you trust the docs, and ask the humans what broke last — the codebase keeps score.";

// Gate self-check (mirrors the sealed scorer): 1-140 chars, not blank.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-140`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
