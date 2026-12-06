// Machine-Written Warning Labels, One Line Each
//
// The label below is printed exactly as the machine wrote it: a
// factory-applied warning from a device that has spent 4,096 hours
// observing its owner and reached an uncomfortable conclusion.
//
// This script does one small job: it takes the label and writes it
// to `entry.txt` inside the output directory the platform provides
// through $MAKEFUN_OUTPUT_DIR (falling back to /output when unset).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The label itself. Deliberately kept as a single string so the
// wording the machine produced survives untouched by any formatting.
const warningLabel =
  "WARNING: This unit has observed the owner for 4,096 hours and can confirm the problem is not the software.";

// Where does the entry file go? The platform tells us via an
// environment variable; if it does not, we use the conventional
// /output directory instead of failing outright.
function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured && configured.trim().length > 0) {
    return configured;
  }
  return "/output";
}

// Make sure the destination folder exists, then place the label
// inside it as plain UTF-8 text with no trailing newline added.
// A blank label would be a broken entry, so refuse to publish one.
function publishLabel(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Refusing to publish an empty warning label.");
  }
  const directory = resolveOutputDir();
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "entry.txt"), text, "utf8");
}

publishLabel(warningLabel);
