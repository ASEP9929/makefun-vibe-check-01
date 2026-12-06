// Vibe Check — u-pucuys-vibe-check-d15fe71b
// Writes one original line naming the vibe this codebase gives off to
// /output/entry.txt, then verifies the gate (1-199 UTF-8 chars, non-blank).
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const ENTRY =
  "My codebase gives off the vibe of a main.ts that writes one sentence, counts its characters twice, and calls that a product.";

const OUT = "/output/entry.txt";

function charCount(s: string): number {
  return [...s].length;
}

function main(): void {
  const chars = charCount(ENTRY);
  if (chars < 1 || chars > 199) {
    throw new Error(`entry is ${chars} chars, must be 1-199`);
  }
  if (!ENTRY.trim()) {
    throw new Error("entry is only whitespace");
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be exactly one line");
  }
  // Exactly one sentence: one sentence-ending full stop (a "." followed by
  // whitespace or end of string, so the dot in "main.ts" does not count).
  const stops = (ENTRY.match(/\.(?=\s|$)/g) || []).length;
  if (stops !== 1 || !ENTRY.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a full stop");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT, ENTRY, "utf8");
  const back = readFileSync(OUT, "utf8");
  if (back !== ENTRY) {
    throw new Error("round-trip mismatch: file differs from entry");
  }
  const bytes = Buffer.byteLength(back, "utf8");
  const sha = createHash("sha256").update(back, "utf8").digest("hex");
  console.log(`chars=${chars} bytes=${bytes} sha256=${sha}`);
  console.log("entry OK");
}

main();
