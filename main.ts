import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const LINE: string =
  "I told the whole standup our deploy failed because 'someone pushed on a Friday' — I was the someone.";

const charCount: number = [...LINE].length;
if (LINE.trim().length === 0 || /[\r\n]/.test(LINE) || charCount < 1 || charCount > 140) {
  throw new Error(
    `Invalid entry: ${charCount} chars (must be a single line of 1-140 non-whitespace characters)`,
  );
}

const rawOutputDir: string = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
const outputDir: string = resolve(rawOutputDir);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
