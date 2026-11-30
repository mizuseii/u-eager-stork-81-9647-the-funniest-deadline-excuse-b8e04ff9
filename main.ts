// Entry program for make.fun — "The Funniest Deadline Excuse".
// Writes a single one-line excuse to /output/entry.txt.
// Deterministic: no network, no randomness, no secrets.
// The gate requires /output/entry.txt to be UTF-8, 1–120 chars,
// a single line, non-blank, with no trailing newline — so this
// program validates the line before writing it and fails loudly
// instead of writing an entry the gate would reject.

import { mkdir, writeFile } from "node:fs/promises";

const MAX_CHARS = 120;

const ENTRY =
  "I finished it on time — then the deadline saw my work and moved itself to next week out of respect.";

function validateEntry(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  const charCount = [...line].length;
  if (charCount < 1 || charCount > MAX_CHARS) {
    throw new Error(
      `entry must be 1–${MAX_CHARS} characters, got ${charCount}`,
    );
  }
}

async function main(): Promise<void> {
  validateEntry(ENTRY);
  await mkdir("/output", { recursive: true });
  await writeFile("/output/entry.txt", ENTRY, "utf8");
}

await main();
