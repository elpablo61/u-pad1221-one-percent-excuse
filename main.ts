import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One Percent Excuse — a laptop's last line, first person, one breath.
// Fixed text: the same bytes on every run.
const LINE =
  "One percent, Dan, 3:12 a.m., 214 tabs open — I'm not dying, I'm handing in my notice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
