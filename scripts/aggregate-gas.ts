import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const RAW_FILE = join(process.cwd(), "results", "gas", "gas-raw.csv");
const SUMMARY_FILE = join(process.cwd(), "results", "gas", "gas-summary.csv");

interface GroupKey {
  standard: string;
  operation: string;
  state_size: string;
  param_variant: string;
  cold_or_warm: string;
  solc_version: string;
}

function median(sorted: number[]): number {
  const n = sorted.length;
  if (n === 0) return 0;
  const mid = Math.floor(n / 2);
  return n % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function stddev(values: number[]): number {
  if (values.length <= 1) return 0;
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance = values.reduce((acc, v) => acc + (v - mean) ** 2, 0) / values.length;
  return Math.sqrt(variance);
}

function main() {
  const lines = readFileSync(RAW_FILE, "utf8").trim().split(/\r?\n/);
  const rows = lines.slice(1).map((l) => {
    const parts = l.split(",");
    return {
      standard: parts[0],
      operation: parts[1],
      state_size: parts[2],
      param_variant: parts[3],
      run: Number(parts[4]),
      gas_used: Number(parts[5]),
      cold_or_warm: parts[6],
      solc_version: parts[7],
      repo_commit: parts[8],
    };
  });

  const groups = new Map<string, { meta: GroupKey; values: number[]; commit: string }>();
  for (const r of rows) {
    const key = [r.standard, r.operation, r.state_size, r.param_variant, r.cold_or_warm, r.solc_version].join("|");
    if (!groups.has(key)) {
      groups.set(key, {
        meta: {
          standard: r.standard,
          operation: r.operation,
          state_size: r.state_size,
          param_variant: r.param_variant,
          cold_or_warm: r.cold_or_warm,
          solc_version: r.solc_version,
        },
        values: [],
        commit: r.repo_commit,
      });
    }
    groups.get(key)!.values.push(r.gas_used);
  }

  mkdirSync(join(process.cwd(), "results", "gas"), { recursive: true });
  const out: string[] = [
    "standard,operation,state_size,param_variant,cold_or_warm,solc_version,runs,median_gas,min_gas,max_gas,stddev_gas,deterministic,repo_commit",
  ];

  let nonDeterministicCount = 0;
  for (const g of groups.values()) {
    const sorted = [...g.values].sort((a, b) => a - b);
    const med = median(sorted);
    const min = sorted[0];
    const max = sorted[sorted.length - 1];
    const sd = stddev(sorted);
    const det = min === max ? "YES" : "NO";
    if (det === "NO") nonDeterministicCount++;
    out.push(
      `${g.meta.standard},${g.meta.operation},${g.meta.state_size},${g.meta.param_variant},${g.meta.cold_or_warm},${g.meta.solc_version},${sorted.length},${med},${min},${max},${sd.toFixed(2)},${det},${g.commit}`
    );
  }

  writeFileSync(SUMMARY_FILE, out.join("\n") + "\n", "utf8");
  console.log(`Wrote ${out.length - 1} summary rows to ${SUMMARY_FILE}`);
  console.log(`Non-deterministic groups: ${nonDeterministicCount}`);
  for (const l of out) console.log(l);
}

main();
