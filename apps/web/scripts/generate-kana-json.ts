import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { buildKanaDataset } from "../lib/kana/catalog";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputPath = join(__dirname, "../data/kana.json");

const dataset = buildKanaDataset();
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${JSON.stringify(dataset, null, 2)}\n`, "utf8");

console.log(
  `Wrote ${dataset.hiragana.length} hiragana + ${dataset.katakana.length} katakana entries to data/kana.json`,
);
