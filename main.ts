import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SENTENCE } from "./sentence.ts";

export function validateEntry(text: string): string {
  const length = text.length;
  if (length < 1 || length > 199) {
    throw new Error("entry must be 1-199 characters, got " + length);
  }
  if (/\s$/.test(text)) {
    throw new Error("entry must not end with whitespace");
  }
  return text;
}

function main(): void {
  const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });

  const entry = validateEntry(SENTENCE);
  if (entry !== entry.trimEnd() || entry.length < 1 || entry.length > 199) {
    throw new Error("sentence must not end in whitespace and must be 1-199 characters");
  }
  writeFileSync(outPath, entry, "utf8");

  console.log(entry);
  console.log("length: " + entry.length);
}

main();