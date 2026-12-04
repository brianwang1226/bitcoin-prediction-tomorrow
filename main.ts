import { writeFileSync, mkdirSync } from "node:fs";
const entry = "Bitcoin closes Sunday 6 December at $54,150 — a 38% retrace of the $59,236 to $51,035 flush, carried by thin weekend books and short-covering. Wrong if the daily close breaks $51,000; then $49,000.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
