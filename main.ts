// The Houseplant's Complaint, One Line — R1
// Writes one text message from a houseplant to its owner after a week
// without water to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Deterministic: fixed text, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I have counted every drop you gave the coffee machine. My soil is dust. I am keeping receipts.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Normalize before validating: collapse any accidental double spaces,
// tabs or newlines to single spaces, and drop leading/trailing space,
// so a stray formatting slip can never leak into the submitted line.
const normalized = ENTRY.replace(/\s+/g, " ").trim();
if (normalized.length === 0) {
  throw new Error("entry must not be blank or whitespace-only");
}
const words = normalized.split(" ").length;
if (normalized.length < 1 || normalized.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${normalized.length}`);
}
if (words > 20) {
  throw new Error(`entry must be at most 20 words, got ${words}`);
}
if (normalized.includes("\n")) {
  throw new Error("entry must be a single line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), normalized, "utf8");
