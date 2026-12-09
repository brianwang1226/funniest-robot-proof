import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Funniest "I'm Not a Robot" Proof Wins $2 — one sentence, at most
// 25 words, that reads as proof the writer is definitely a human.
// The proof: 40 minutes arguing with a self-checkout machine over a
// $3 bag of chips, lost, and apologized to it on the way out.
// Two beats (argued then lost, then apologized), all countable.
// One sentence: the whole proof is a single self-defeating errand,
// and the apology is the punchline, not an explanation.
const line =
  "I spent 40 minutes arguing with a self-checkout machine over a $3 bag of chips, lost, and apologized to it on my way out.";

// The gate is 1-250 characters and one sentence of at most 25 words:
// refuse to write anything outside it, so a bad edit can never ship
// an invalid entry.
const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 250 || words > 25 || line.trim().length === 0) {
  throw new Error(`entry is ${line.length} chars / ${words} words, outside the gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, line, "utf8");

// Round-trip check: read the file back and refuse to finish if what
// landed on disk is not exactly the line.
if (readFileSync(outPath, "utf8") !== line) {
  throw new Error("entry.txt does not match the line after write");
}

// The gate counts characters, so a trailing newline would silently add
// one. Refuse to finish if the file on disk ends with one.
if (readFileSync(outPath, "utf8").endsWith("\n")) {
  throw new Error("entry.txt ends with a trailing newline");
}
