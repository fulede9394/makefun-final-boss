// Final Boss entry — "Name the Final Boss" (u-shino-name-the-final-boss-bba81f6d)
//
// A tiny program that writes one original final-boss name to /output/entry.txt.
// The name is the whole entry: three words, no sentence, no slogan.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Everything the entry needs lives in one place so the gate limits are
// checked in exactly one spot.
const ENTRY_CONFIG = {
  bossName: "The Unraveling King",
  outputDir: "/output",
  outputFile: "entry.txt",
  minChars: 1,
  maxChars: 60,
  minWords: 1,
  maxWords: 3,
};

// A boss name has to survive the sealed gate: 1–60 UTF-8 characters, not
// only whitespace, and the judge's brief wants one to three words.
function validateBossName(name: string): void {
  const trimmed = name.trim();
  if (trimmed.length < ENTRY_CONFIG.minChars) {
    throw new Error("boss name is empty");
  }
  if (name.length > ENTRY_CONFIG.maxChars) {
    throw new Error(`boss name is ${name.length} chars, over the ${ENTRY_CONFIG.maxChars} cap`);
  }
  if (trimmed.length === 0) {
    throw new Error("boss name is only whitespace");
  }
  const words = trimmed.split(/\s+/);
  if (/\r|\n/.test(name)) throw new Error("boss name must be a single line");
  if (words.length < ENTRY_CONFIG.minWords || words.length > ENTRY_CONFIG.maxWords) {
    throw new Error(`boss name has ${words.length} words, want ${ENTRY_CONFIG.minWords}–${ENTRY_CONFIG.maxWords}`);
  }
}

// Write the name exactly as configured, with no trailing newline — the
// entry file is the name and nothing else.
function emitEntry(): string {
  const name = ENTRY_CONFIG.bossName;
  validateBossName(name);
  mkdirSync(ENTRY_CONFIG.outputDir, { recursive: true });
  const target = join(ENTRY_CONFIG.outputDir, ENTRY_CONFIG.outputFile);
  writeFileSync(target, name, "utf8");
  return target;
}

const written = emitEntry();
console.log(`Wrote final boss name to ${written}`);
