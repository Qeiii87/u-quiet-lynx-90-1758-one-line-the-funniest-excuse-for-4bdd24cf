// One line: the funniest excuse for being late to work.
// A modern, sayable-to-a-manager excuse with a fresh twist:
// the house itself started treating its owner like a login attempt.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 140;

const entry: string =
  "Sorry I'm late — my smart lock updated overnight and now needs " +
  "two-factor authentication to let me leave my own house.";

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function outputPath(): string {
  // The grader provides /output; locally, fall back to output/ beside
  // this file, resolved via import.meta.url so cwd never matters.
  if (existsSync("/output")) {
    return "/output/entry.txt";
  }
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "output", "entry.txt");
}

function main(): void {
  validate(entry);
  const target = outputPath();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entry + "\n", "utf8");
  console.log(entry);
  console.log(`(${[...entry].length}/${MAX_CHARS} characters -> ${target})`);
}

main();
