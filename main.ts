// News-image entry for Sunday 29 November 2026.
//
// The front page in this repository (entry.png) is the whole entry: six
// stories from the day's news, drawn as a newspaper front page. This
// program only places a copy of it where the grader looks for it.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const sourceImage = join(repoRoot, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (!existsSync(sourceImage)) {
  throw new Error(`entry image missing: ${sourceImage}`);
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourceImage, join(outputDir, "entry.png"));
console.log(`wrote ${join(outputDir, "entry.png")}`);
