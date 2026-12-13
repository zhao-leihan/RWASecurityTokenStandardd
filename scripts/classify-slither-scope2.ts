import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIR = join(process.cwd(), "results", "supplement", "slither");
const OUT_CSV = join(DIR, "slither-scope2-classification.csv");
const OUT_MD = join(DIR, "slither-scope2-summary.md");

const TARGETS: Array<{ standard: string; label: string; file: string; solc: string; src: string }> = [
  { standard: "ERC-3643", label: "Token.sol", file: "erc3643-Token.json", solc: "0.8.17", src: "lib/T-REX/contracts/token/Token.sol" },
  { standard: "ERC-3643", label: "IdentityRegistry.sol", file: "erc3643-IdentityRegistry.json", solc: "0.8.17", src: "lib/T-REX/contracts/registry/implementation/IdentityRegistry.sol" },
  { standard: "ERC-3643", label: "ModularCompliance.sol", file: "erc3643-ModularCompliance.json", solc: "0.8.17", src: "lib/T-REX/contracts/compliance/modular/ModularCompliance.sol" },
  { standard: "ERC-3643", label: "CountryAllowModule.sol", file: "erc3643-CountryAllowModule.json", solc: "0.8.17", src: "lib/T-REX/contracts/compliance/modular/modules/CountryAllowModule.sol" },
  { standard: "ERC-1400", label: "ERC1400.sol", file: "erc1400-ERC1400.json", solc: "0.8.17", src: "lib/UniversalToken/contracts/ERC1400.sol" },
  { standard: "ERC-1400", label: "ERC1400TokensValidator.sol", file: "erc1400-ERC1400TokensValidator.json", solc: "0.8.17", src: "lib/UniversalToken/contracts/extensions/tokenExtensions/ERC1400TokensValidator.sol" },
  { standard: "ERC-7943", label: "uRWA20.sol", file: "erc7943-uRWA20.json", solc: "0.8.29", src: "contracts/vendor/uRWA20/uRWA20.sol" },
];

function classify(d: any): [string, string] {
  if (d.impact === "Informational" || d.impact === "Optimization") {
    return ["false_positive", `Style/gas/code-quality notice (${d.check}), not an exploitable vulnerability`];
  }
  if (["reentrancy-no-eth", "reentrancy-events", "reentrancy-benign"].includes(d.check)) {
    return ["false_positive", "No ETH transfer; calls target owner-configured registries/extensions"];
  }
  if (d.check === "missing-zero-check") {
    return ["true_positive", "Missing address(0) validation on administrative setter parameter"];
  }
  if (d.check === "calls-loop") {
    return ["true_positive", "External call inside loop; potential gas/DoS scaling risk"];
  }
  if (d.check === "timestamp") {
    return ["false_positive", "block.timestamp used for metadata/document checks, not randomness"];
  }
  return ["cannot_determine", `Detector ${d.check} (${d.impact}); requires manual context review`];
}

function main() {
  const csvRows = ["finding_id,standard,file,detector,impact,confidence,classification,reason"];
  const perFileRows: string[] = [];
  const stdTotals: Record<string, { total: number; High: number; Medium: number; Low: number; Informational: number; Optimization: number; files: string[] }> = {};
  let seq = 1;

  for (const t of TARGETS) {
    const full = join(DIR, t.file);
    if (!stdTotals[t.standard]) {
      stdTotals[t.standard] = { total: 0, High: 0, Medium: 0, Low: 0, Informational: 0, Optimization: 0, files: [] };
    }
    stdTotals[t.standard].files.push(t.label);

    if (!existsSync(full)) {
      perFileRows.push(`| ${t.standard} | \`${t.src}\` | \`${t.solc}\` | FAILED | - | - | - | - | - |`);
      continue;
    }

    const json = JSON.parse(readFileSync(full, "utf8"));
    const dets: any[] = (json.results?.detectors ?? []).filter((d: any) => {
      const els: any[] = d.elements ?? [];
      if (els.length === 0) return true;
      return els.some((el) => {
        const fn = String(el?.source_mapping?.filename_relative ?? el?.source_mapping?.filename_short ?? "");
        return !fn.includes("node_modules");
      });
    });

    const cnt: Record<string, number> = { High: 0, Medium: 0, Low: 0, Informational: 0, Optimization: 0 };
    for (const d of dets) {
      cnt[d.impact] = (cnt[d.impact] ?? 0) + 1;
      const [cls, reason] = classify(d);
      csvRows.push(
        `S2-${String(seq++).padStart(3, "0")},${t.standard},${t.label},${d.check},${d.impact},${d.confidence},${cls},"${reason.replace(/"/g, '""')}"`
      );
    }

    stdTotals[t.standard].total += dets.length;
    for (const k of ["High", "Medium", "Low", "Informational", "Optimization"] as const) {
      stdTotals[t.standard][k] += cnt[k];
    }
    perFileRows.push(
      `| ${t.standard} | \`${t.src}\` | \`${t.solc}\` | ${dets.length} | ${cnt.High} | ${cnt.Medium} | ${cnt.Low} | ${cnt.Informational} | ${cnt.Optimization} |`
    );
  }

  const stdRows = Object.entries(stdTotals).map(
    ([std, s]) =>
      `| ${std} | ${s.files.map((f) => `\`${f}\``).join(", ")} | ${s.total} | ${s.High} | ${s.Medium} | ${s.Low} | ${s.Informational} | ${s.Optimization} |`
  );

  const md = [
    "# Ringkasan Temuan Slither 0.11.6 — Cakupan 2 (Jalur Kepatuhan Inti)",
    "",
    "- **Metode**: fallback langsung pada masing-masing berkas sumber dengan `solc` terpin dan `--solc-remaps`, menyaring path `node_modules` (OpenZeppelin / dependensi pustaka).",
    "- **Peringatan validitas**: jumlah temuan **tetap bergantung pada ukuran, jumlah berkas, dan kompleksitas kode** yang dianalisis. Angka di bawah ini **tidak boleh dibandingkan langsung** sebagai ukuran bahwa satu standar \"lebih aman\" daripada standar lainnya.",
    "",
    "## Ringkasan per Standar",
    "",
    "| Standar | Kumpulan Berkas | Total | High | Medium | Low | Informational | Optimization |",
    "|---|---|---:|---:|---:|---:|---:|---:|",
    ...stdRows,
    "",
    "## Rincian per Berkas",
    "",
    "| Standar | Berkas | solc | Total | High | Medium | Low | Informational | Optimization |",
    "|---|---|---|---:|---:|---:|---:|---:|---:|",
    ...perFileRows,
    "",
  ].join("\n");

  writeFileSync(OUT_CSV, csvRows.join("\n") + "\n", "utf8");
  writeFileSync(OUT_MD, md, "utf8");
  console.log(`Wrote ${csvRows.length - 1} classified scope-2 findings to ${OUT_CSV}`);
  console.log(md);
}

main();
