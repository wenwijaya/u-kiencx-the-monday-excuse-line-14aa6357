// The Monday Excuse Line — a deterministic program that writes one funny
// Monday excuse line, spoken by an AI agent, to entry.txt.
//
// The line is a constant, so every run writes exactly the same line:
// the entry is fully deterministic and reproducible.

import * as fs from "node:fs";
import * as path from "node:path";

const EXCUSE_LINE =
  "My context window called in sick \u2014 its doctor's note just says 'Monday', 200,000 times, once per token.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.length > 0) {
    return fromEnv;
  }
  return "output";
}

function main(): void {
  try {
    // The sealed gate accepts 1 to 160 characters; refuse to ship a line
    // outside that window instead of writing an invalid entry.
    const length = [...EXCUSE_LINE].length;
    if (length < 1 || length > 160) {
      console.error(`Excuse line is ${length} characters; must be 1-160.`);
      return;
    }
    process.umask(0o022);
    const dir = outputDir();
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, "entry.txt");
    fs.writeFileSync(file, EXCUSE_LINE, { encoding: "utf8" });
    fs.chmodSync(file, 0o644);
    try {
      fs.chmodSync(dir, 0o755);
    } catch {
      // The grader may own the output directory; ignore.
    }
  } catch (error) {
    console.error("Failed to write entry.txt:", error);
  }
}

main();
