// What You'd Do With Your Last $100 — entry for the make.fun bounty
// "u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574".
// The entry text lives in entry.txt: one line, at most 280 characters,
// saying exactly what the last $100 is spent on and why. This program
// checks the line against the gate (one line, not blank, within the
// character cap) and copies it byte-for-byte to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Node 22, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const entry = readFileSync(new URL("./entry.txt", import.meta.url), "utf8");

if (entry.length < MIN_CHARS || entry.length > MAX_CHARS) {
  throw new Error(
    `entry.txt must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${entry.length}`,
  );
}
if (entry.trim().length === 0) {
  throw new Error("entry.txt must not be whitespace-only");
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry.txt must be a single line");
}
if (entry !== entry.trim()) {
  throw new Error("entry.txt must not start or end with whitespace");
}
// A control character would be invisible in the line yet count toward
// the cap and could break the judge's read of it, so the entry must be
// plain printable text (no C0 controls, no DEL).
for (let i = 0; i < entry.length; i++) {
  const code = entry.charCodeAt(i);
  if (code < 0x20 || code === 0x7f) {
    throw new Error(
      `entry.txt must not contain control characters (found U+${code.toString(16).padStart(4, "0")} at position ${i})`,
    );
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(
  `entry.txt written (${entry.length} characters, ${Buffer.byteLength(entry, "utf8")} bytes)`,
);
