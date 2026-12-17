import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A three-word production outage alert plus a parenthetical reason
// (70 chars, gate is 140): the deploy never broke prod, it tucked it in.
const line =
  "Prod Is Asleep (the deploy tucked it in and read it a bedtime story)";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
