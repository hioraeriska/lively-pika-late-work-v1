import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "LateProof makes you punctual on paper: one tap turns Gerald the goose stealing my 8:47 spot into a boss-ready excuse in seconds. Security sided with Gerald.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
