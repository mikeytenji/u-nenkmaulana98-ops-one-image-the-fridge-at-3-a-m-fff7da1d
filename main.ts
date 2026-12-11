import { chmodSync, copyFileSync, mkdirSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR || here;
const outEnv = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outDir = isAbsolute(outEnv) ? outEnv : resolve(outEnv);

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "entry.png"), join(outDir, "entry.png"));
chmodSync(join(outDir, "entry.png"), 0o644);
