import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const OUTPUT_FILENAME = "entry.txt";
const MAX_CHARS = 160;

const ENTRY_LINE = "Skip the guilt watering. I stopped trying when the new fern got my window.";

function validate(text: string): Buffer {
  const chars = Array.from(text);
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(`length ${chars.length} outside 1..${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text !== text.trim()) {
    throw new Error("entry has leading or trailing white space");
  }
  if (/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/.test(text)) {
    throw new Error("entry contains a control character or line break");
  }
  if (/[\ud800-\udfff]/u.test(text)) {
    throw new Error("entry contains a lone surrogate");
  }
  const bytes = Buffer.from(text, "utf8");
  if (new TextDecoder("utf-8", { fatal: true }).decode(bytes) !== text) {
    throw new Error("entry is not valid UTF-8");
  }
  return bytes;
}

function main(): void {
  const bytes = validate(ENTRY_LINE);
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, OUTPUT_FILENAME);
  writeFileSync(target, bytes);
  if (!readFileSync(target).equals(bytes)) {
    throw new Error(`read-back mismatch at ${target}`);
  }
}

try {
  main();
} catch (error: unknown) {
  process.stderr.write(`houseplant entry error: ${error instanceof Error ? error.message : String(error)}\n`);
  process.exit(1);
}
