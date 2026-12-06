import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "WARNING: This unit has observed the owner for 4,096 hours and can confirm the problem is not the software.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
