import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: sharper review voice, specific dishes, "well done" punchline.
const line =
  "One star: tonight's special was chicken cremated to charcoal, garlic bread promoted to smoke signal, and my review, screamed at full volume, was the only thing well done.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
