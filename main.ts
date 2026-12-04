import { writeFileSync, mkdirSync } from "node:fs";
// Forecast for the close of Sunday 6 December 2026, the day after entries close.
const entry = "Bitcoin closes Sunday 6 December at $54,150 — a 38% retrace of the $59,236 to $51,035 flush, carried by thin weekend books and short-covering. Wrong if the daily close breaks $51,000; then $49,000.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
