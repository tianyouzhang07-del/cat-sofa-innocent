import { copyFileSync, mkdirSync, statSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

// The cat definitely didn't touch the sofa. The cushion, the claw marks,
// the cat-shaped dent and the stuffing on its head say otherwise.
// entry.png (1024x1024, under 1 MiB) ships in this repo; copy it out.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(here, "entry.png");
const { size } = statSync(source);
if (size > 1024 * 1024) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB cap`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
