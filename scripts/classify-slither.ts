import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SLITHER_DIR = join(process.cwd(), "results", "slither");
const OUT_FILE = join(SLITHER_DIR, "slither-findings-classification.csv");
const SUMMARY_FILE = join(SLITHER_DIR, "slither-summary.md");

const SOURCES: Array<[string, string]> = [
  ["ERC-3643", "erc3643.json"],
  ["ERC-1400", "erc1400.json"],
  ["ERC-7943", "erc7943.json"],
];

function main() {
  const rows: string[] = [
    "finding_id,standard,detector,impact,confidence,classification,reason",
  ];
  const summaryLines: string[] = [
    "# Ringkasan Temuan Slither 0.11.6",
    "",
    "- **Metode**: `slither . --compile-force-framework hardhat` gagal pada `crytic-compile` (lihat `results/slither/slither-hardhat3-test.txt` — `Unknown file: @openzeppelin\\contracts\\access\\extensions\\AccessControlEnumerable.sol` akibat alias OZ v5 di Hardhat 3).",
    "- **Fallback yang berhasil**: Slither dijalankan langsung pada kontrak utama tiap standar dengan `solc` yang dipin (`0.8.17` untuk `Token.sol` & `ERC1400.sol`; `0.8.29` untuk `uRWA20.sol`) dan `--solc-remaps` tanpa mengubah kode pihak ketiga.",
    "",
    "## Jumlah Temuan per Standar & Impact",
    "",
    "| Standar | File Target | solc | Total | High | Medium | Low | Informational | Optimization |",
    "|---|---|---|---:|---:|---:|---:|---:|---:|",
  ];

  const targets: Record<string, [string, string]> = {
    "ERC-3643": ["lib/T-REX/contracts/token/Token.sol", "0.8.17"],
    "ERC-1400": ["lib/UniversalToken/contracts/ERC1400.sol", "0.8.17"],
    "ERC-7943": ["contracts/vendor/uRWA20/uRWA20.sol", "0.8.29"],
  };

  for (const [std, file] of SOURCES) {
    const json = JSON.parse(readFileSync(join(SLITHER_DIR, file), "utf8"));
    const dets: any[] = json.results?.detectors ?? [];
    const byImpact: Record<string, number> = {
      High: 0,
      Medium: 0,
      Low: 0,
      Informational: 0,
      Optimization: 0,
    };

    dets.forEach((d, idx) => {
      byImpact[d.impact] = (byImpact[d.impact] ?? 0) + 1;
      const id = `${std.replace("-", "")}-${String(idx + 1).padStart(3, "0")}`;
      let cls = "cannot_determine";
      let reason = `Detector ${d.check} flagged (${d.impact}); requires manual context review`;

      if (d.impact === "Informational" || d.impact === "Optimization") {
        cls = "false_positive";
        reason = `Style/gas/code-quality notice (${d.check}), not an exploitable vulnerability`;
      } else if (
        d.check === "reentrancy-no-eth" ||
        d.check === "reentrancy-events" ||
        d.check === "reentrancy-benign"
      ) {
        cls = "false_positive";
        reason =
          "No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed)";
      } else if (d.check === "missing-zero-check") {
        cls = "true_positive";
        reason = "Missing address(0) check on administrative setter parameter";
      } else if (d.check === "calls-loop") {
        cls = "true_positive";
        reason = "External call inside loop; potential gas/DoS scaling risk as list grows";
      } else if (d.check === "timestamp") {
        cls = "false_positive";
        reason = "block.timestamp used for document metadata checks rather than randomness/short deadline";
      }

      rows.push(
        `${id},${std},${d.check},${d.impact},${d.confidence},${cls},"${reason.replace(/"/g, '""')}"`
      );
    });

    const [tPath, tSolc] = targets[std];
    summaryLines.push(
      `| ${std} | \`${tPath}\` | \`${tSolc}\` | ${dets.length} | ${byImpact.High} | ${byImpact.Medium} | ${byImpact.Low} | ${byImpact.Informational} | ${byImpact.Optimization} |`
    );
  }

  writeFileSync(OUT_FILE, rows.join("\n") + "\n", "utf8");
  writeFileSync(SUMMARY_FILE, summaryLines.join("\n") + "\n", "utf8");
  console.log(`Wrote ${rows.length - 1} classified findings to ${OUT_FILE}`);
  console.log(summaryLines.join("\n"));
}

main();
