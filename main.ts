import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "In my defense, I thought it was the button that summons you with food, and you're standing here now, so the system works.";

if (line.length === 0 || line.length > 280 || /[\r\n]/.test(line)) {
  throw new Error("Output must be non-empty, at most 280 characters, and contain no line breaks.");
}

// Keep the entry byte-exact, with no trailing newline.
if (Buffer.byteLength(line, "utf8") !== 121) {
  throw new Error("Entry must be exactly 121 UTF-8 bytes.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
