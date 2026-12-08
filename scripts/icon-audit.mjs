import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

function walk(dir, acc = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else if (/\.(tsx?|jsx?)$/.test(entry.name)) acc.push(full);
  }
  return acc;
}

const names = new Set();
for (const file of walk("src")) {
  const source = readFileSync(file, "utf8");
  for (const match of source.matchAll(
    /(?:icon|name)\s*[:=]\s*["']([a-z][a-z0-9_]+)["']/g,
  )) {
    names.add(match[1]);
  }
}

const subsetSource = readFileSync("scripts/subset-icons.mjs", "utf8");
const listed = new Set(
  [...subsetSource.matchAll(/^\s+"([a-z0-9_]+)",$/gm)].map((m) => m[1]),
);

const tokens = [...names].sort();
console.log("source tokens:", tokens.join(", "));
console.log(
  "missing from subset:",
  tokens.filter((token) => !listed.has(token)).join(", ") || "(none)",
);
console.log(
  "listed but unused:",
  [...listed].filter((token) => !names.has(token)).join(", ") || "(none)",
);
