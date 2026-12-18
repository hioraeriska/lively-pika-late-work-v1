import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Champion one-liner: LateProof turns Gerald the goose into a boss-ready excuse.
const excuseLine =
  "LateProof makes you punctual on paper: one tap turns Gerald the goose stealing my 8:47 spot into a boss-ready excuse in seconds. Security sided with Gerald.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuseLine, "utf8");
