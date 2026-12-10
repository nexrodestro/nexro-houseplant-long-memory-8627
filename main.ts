import { writeFileSync } from "node:fs";

// Entry: 98 chars / 98 UTF-8 bytes, one line, no trailing newline.
// Measured entry.txt sha256:
// ccd14822139421d3f76b9789903379ea6900e5a34c45594c2914a801d0355e52

const line =
  "No grudge, truly. I keep my brown edges in chronological order, one for each watering you skipped.";

if (line.length !== 98) {
  throw new Error(`entry length ${line.length} !== 98`);
}

const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
writeFileSync(output, line, "utf8");
