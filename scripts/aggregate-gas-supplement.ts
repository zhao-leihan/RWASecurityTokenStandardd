import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RAW_FILE = join(process.cwd(), "results", "supplement", "gas-raw-supplement.csv");
const OUT_FILE = join(process.cwd(), "results", "supplement", "gas-summary-supplement.csv");

function median(sorted: number[]): number {
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function stddev(vals: number[]): number {
  if (vals.length <= 1) return 0;
  const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
  return Math.sqrt(vals.reduce((a, v) => a + (v - mean) ** 2, 0) / vals.length);
}

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = "";
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
    else if (ch === '"') inQ = !inQ;
    else if (ch === "," && !inQ) { out.push(cur); cur = ""; }
    else cur += ch;
  }
  out.push(cur);
  return out;
}

function main() {
  const lines = readFileSync(RAW_FILE, "utf8").trim().split(/\r?\n/);
  const groups = new Map<string, { meta: string[]; vals: number[]; notes: Set<string> }>();

  for (const line of lines.slice(1)) {
    const p = parseCsvLine(line);
    // supplement_id,standard,operation,state_size,param_variant,run,gas_used,cold_or_warm,solc_version,repo_commit,timestamp,note
    const key = [p[0], p[1], p[2], p[3], p[4], p[7], p[8], p[9]].join("|");
    if (!groups.has(key)) {
      groups.set(key, {
        meta: [p[0], p[1], p[2], p[3], p[4], p[7], p[8], p[9]],
        vals: [],
        notes: new Set(),
      });
    }
    const g = groups.get(key)!;
    g.vals.push(Number(p[6]));
    if (p[11]) g.notes.add(p[11]);
  }

  const out = [
    "supplement_id,standard,operation,state_size,param_variant,cold_or_warm,solc_version,runs,median_gas,min_gas,max_gas,stddev_gas,deterministic,repo_commit,note",
  ];
  let nonDet = 0;
  for (const g of groups.values()) {
    const sorted = [...g.vals].sort((a, b) => a - b);
    const min = sorted[0];
    const max = sorted[sorted.length - 1];
    const det = min === max ? "YES" : "NO";
    if (det === "NO") nonDet++;
    const note = [...g.notes].join(" | ").replace(/"/g, '""');
    out.push(
      `${g.meta[0]},${g.meta[1]},${g.meta[2]},${g.meta[3]},${g.meta[4]},${g.meta[5]},${g.meta[6]},${sorted.length},${median(sorted)},${min},${max},${stddev(sorted).toFixed(2)},${det},${g.meta[7]},"${note}"`
    );
  }
  writeFileSync(OUT_FILE, out.join("\n") + "\n", "utf8");
  console.log(`Wrote ${out.length - 1} summary rows to ${OUT_FILE}`);
  console.log(`Non-deterministic groups: ${nonDet}`);
}

main();
