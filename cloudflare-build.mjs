import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const dist = join(root, "dist");
const skip = new Set([".git", "dist", "node_modules"]);

if (existsSync(dist)) {
  rmSync(dist, { recursive: true, force: true });
}

mkdirSync(dist, { recursive: true });

for (const entry of readdirSync(root, { withFileTypes: true })) {
  if (skip.has(entry.name)) continue;
  cpSync(join(root, entry.name), join(dist, entry.name), { recursive: true });
}

console.log("Static site copied to dist.");