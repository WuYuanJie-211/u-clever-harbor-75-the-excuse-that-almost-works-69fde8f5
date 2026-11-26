import fs from "node:fs";

const line =
  "Boss, my boiler burst at 2am, plumber can't come till noon, and the water's reached my GTA 6 preorder box.";

const words = line.trim().split(/\s+/);
if (words.length > 20) {
  throw new Error(`gate: line is ${words.length} words, max 20`);
}
if (line.includes("\n")) {
  throw new Error("gate: line must be a single line");
}

const outPath = "/output/entry.txt";
fs.writeFileSync(outPath, line + "\n", "utf8");
fs.chmodSync(outPath, 0o644);
