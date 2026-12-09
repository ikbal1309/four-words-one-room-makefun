import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "I told the whole standup our deploy failed because 'someone pushed on a Friday' — I was the someone.";

if (LINE.trim().length === 0 || LINE.length < 1 || LINE.length > 140) {
  throw new Error(
    `Invalid entry length: ${LINE.length} (must be 1-140 non-whitespace characters)`,
  );
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
