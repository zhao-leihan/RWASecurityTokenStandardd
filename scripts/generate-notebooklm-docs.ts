import { createHash } from "node:crypto";
import { execSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const RESULTS_DIR = join(ROOT, "results");
const OUT_DIR = join(ROOT, "docs", "notebooklm");

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out.sort();
}

function sha256(filePath: string): string {
  return createHash("sha256").update(readFileSync(filePath)).digest("hex");
}

function csvToMarkdownTable(csvContent: string): string {
  const lines = csvContent.trim().split(/\r?\n/).filter(Boolean);
  if (lines.length === 0) return "";
  const parseLine = (line: string) => {
    const cells: string[] = [];
    let cur = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = !inQuotes;
      } else if (ch === "," && !inQuotes) {
        cells.push(cur);
        cur = "";
      } else {
        cur += ch;
      }
    }
    cells.push(cur);
    return cells;
  };
  const header = parseLine(lines[0]);
  const sep = header.map(() => "---");
  const rows = lines.slice(1).map((l) => `| ${parseLine(l).join(" | ")} |`);
  return [`| ${header.join(" | ")} |`, `| ${sep.join(" | ")} |`, ...rows].join("\n");
}

function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  const headCommit = execSync("git rev-parse --short HEAD", { encoding: "utf8" }).trim();
  const dateStr = "2026-12-13";

  // Checksums for every file in results/
  const resultFiles = walk(RESULTS_DIR);
  const checksumRows = resultFiles.map((f) => {
    const rel = relative(ROOT, f).replace(/\\/g, "/");
    return `| \`${rel}\` | \`${sha256(f)}\` |`;
  });

  // Read sources
  const decisions = readFileSync(join(ROOT, "logs", "01-decisions.md"), "utf8");
  const licenses = readFileSync(join(ROOT, "logs", "02-licenses.md"), "utf8");
  const env = readFileSync(join(ROOT, "logs", "03-environment.md"), "utf8");
  const deviations = readFileSync(join(ROOT, "logs", "05-deviations.md"), "utf8");
  const scenario = readFileSync(join(ROOT, "docs", "scenario.md"), "utf8");
  const bytecodeCsv = readFileSync(join(RESULTS_DIR, "bytecode-size.csv"), "utf8");
  const funcCsv = readFileSync(join(RESULTS_DIR, "functional", "functional-matrix.csv"), "utf8");
  const gasSummaryCsv = readFileSync(join(RESULTS_DIR, "gas", "gas-summary.csv"), "utf8");
  const slitherStatus = readFileSync(join(RESULTS_DIR, "slither", "slither-status.txt"), "utf8").replace(/\0/g, "");
  const slitherSummary = readFileSync(join(RESULTS_DIR, "slither", "slither-summary.md"), "utf8").replace(/\0/g, "");
  const slitherClassCsv = readFileSync(
    join(RESULTS_DIR, "slither", "slither-findings-classification.csv"),
    "utf8"
  );
  const invCsv = readFileSync(join(RESULTS_DIR, "invariants", "property-fuzz-results.csv"), "utf8");
  const solFuzz = readFileSync(join(RESULTS_DIR, "invariants", "solidity-fuzz-output.txt"), "utf8").replace(/\0/g, "");
  const privCsv = readFileSync(join(RESULTS_DIR, "privileged-inventory.csv"), "utf8");
  const auditRefs = readFileSync(join(RESULTS_DIR, "audit-references.md"), "utf8");
  const complianceCsv = readFileSync(join(RESULTS_DIR, "compliance", "compliance-matrix.csv"), "utf8");
  const gasRawLines = readFileSync(join(RESULTS_DIR, "gas", "gas-raw.csv"), "utf8").trim().split(/\r?\n/);
  const measDefs = readFileSync(join(ROOT, "docs", "measurement-definitions.md"), "utf8");
  const suppGasSummary = readFileSync(join(RESULTS_DIR, "supplement", "gas-summary-supplement.csv"), "utf8");
  const suppFuzz256 = readFileSync(join(RESULTS_DIR, "supplement", "property-fuzz-256.csv"), "utf8");
  const suppSlitherSummary = readFileSync(join(RESULTS_DIR, "supplement", "slither", "slither-scope2-summary.md"), "utf8");
  const suppSlitherCsv = readFileSync(join(RESULTS_DIR, "supplement", "slither", "slither-scope2-classification.csv"), "utf8");
  const suppGasRawLines = readFileSync(join(RESULTS_DIR, "supplement", "gas-raw-supplement.csv"), "utf8").trim().split(/\r?\n/);
  const suppBytecodeCsv = readFileSync(join(RESULTS_DIR, "supplement", "bytecode-size-supplement.csv"), "utf8");

  // 00-overview.md
  writeFileSync(
    join(OUT_DIR, "00-overview.md"),
    `# 00 - Ringkasan Eksekutif & Checksum Hasil

- **Tanggal eksekusi**: ${dateStr}
- **Commit referensi data (` + "`t4-security`" + `)**: \`${headCommit}\`
- **Tujuan**: Dokumentasi mandiri hasil benchmark tiga standar token sekuritas RWA (**ERC-3643**, **ERC-1400**, **ERC-7943**) dan dua baseline ERC-20 (**Baseline-ERC20A**, **Baseline-ERC20B**) pada skenario obligasi korporasi.

> Catatan netralitas: Dokumen ini menyajikan data faktual tanpa menyatakan satu standar lebih baik dari lainnya, dan bukan merupakan klaim "aman" atau "memenuhi POJK".

## Ringkasan Tahap

| Tahap | Tag | Status | Ringkasan Output |
|---|---|---|---|
| Tahap 1 | \`t1-setup\` | Selesai | Setup Hardhat 3, 4 submodule terpin, kompilasi profil \`benchmark\` (\`solc 0.8.17\` & \`0.8.29\`), \`results/bytecode-size.csv\` (23 kontrak) |
| Tahap 2 | \`t2-functional\` | Selesai | 3 adapter TypeScript, uji kepatuhan fungsional 3/3 PASS, \`results/functional/functional-matrix.csv\` (36 baris), \`docs/scenario.md\` |
| Tahap 3 | \`t3-gas\` | Selesai | Benchmark gas 10 repetisi/kombinasi, \`results/gas/gas-raw.csv\` (360 baris), \`results/gas/gas-summary.csv\` (36 kelompok, 0 non-deterministik), cross-check \`--gas-stats-json\` |
| Tahap 4 | \`t4-security\` | Selesai | Status Slither, 4 Solidity fuzz tests (256 runs/tes) + 12 baris seeded property fuzz, \`results/privileged-inventory.csv\`, \`results/audit-references.md\`, \`results/compliance/compliance-matrix.csv\` |
| Tahap 5 | \`t5-export\` | Selesai | Ekspor dokumen mandiri awal di \`docs/notebooklm/\` + SHA256 checksum otomatis |
| Sesi 6A | \`t6a-gas\` | Selesai | Pelengkap data gas (\`results/supplement/gas-raw-supplement.csv\`, 930 baris: \`N=1,10,100\`, \`B=1,10,50,100\`, \`K=1,3\`, \`M=0,1,3\`, \`P=1,3\`, kontrol toolchain T2, percobaan revert \`A4\`), \`docs/measurement-definitions.md\`, \`results/supplement/bytecode-size-supplement.csv\` |
| Sesi 6B | \`t6-supplement\` | Selesai | Property fuzz lintas 3 standar 256 runs (\`property-fuzz-256.csv\`), Slither Scope 2 (\`250\` temuan pada jalur kepatuhan inti), ekspor ulang 11 dokumen NotebookLM |

## Perubahan sejak \`t5-export\`
- **Tidak ada** file hasil lama (21 file pra-6A di \`results/\`) yang diubah atau dihapus (terverifikasi via \`results/supplement/checksums-before.txt\`: 0 berubah).
- Seluruh data baru ditambahkan di \`results/supplement/\`:
  - \`results/supplement/gas-raw-supplement.csv\` (930 baris) & \`gas-summary-supplement.csv\` (93 kelompok, 0 non-deterministik)
  - \`results/supplement/bytecode-size-supplement.csv\` (3 kontrak tambahan: \`SupplyLimitModule\`, \`BaselineERC20A_T2\`, \`BaselineERC20B_T2\`)
  - \`results/supplement/property-fuzz-256.csv\` (12 baris, 256 runs per invarian, \`seed=20261213\`)
  - \`results/supplement/slither/slither-scope2-summary.md\` & \`slither-scope2-classification.csv\` (250 temuan)
  - \`results/supplement/commit-diff.txt\` (verifikasi 3-arah commit \`946b7b8\`, \`fa74b02\`, \`ece51b7\`, \`692f912\`)

## Daftar Ukuran Bytecode Tambahan (\`results/supplement/bytecode-size-supplement.csv\`, commit \`${headCommit}\`)

${csvToMarkdownTable(suppBytecodeCsv)}

## Daftar Ukuran Bytecode (\`results/bytecode-size.csv\`, commit \`${headCommit}\`)

${csvToMarkdownTable(bytecodeCsv)}

## Checksum SHA256 Seluruh File di \`results/\`

| File | SHA256 |
|---|---|
${checksumRows.join("\n")}
`,
    "utf8"
  );

  // 01-decisions.md
  writeFileSync(
    join(OUT_DIR, "01-decisions.md"),
    `# 01 - Decision Log & Lisensi Dependensi

Sumber: \`logs/01-decisions.md\`, \`logs/02-licenses.md\` (commit \`${headCommit}\`).

${decisions}

---

${licenses}
`,
    "utf8"
  );

  // 02-environment.md
  writeFileSync(
    join(OUT_DIR, "02-environment.md"),
    `# 02 - Lingkungan Eksekusi & Versi Alat

Sumber: \`logs/03-environment.md\` (commit \`${headCommit}\`).

${env}
`,
    "utf8"
  );

  // 03-scenario-and-adapters.md
  writeFileSync(
    join(OUT_DIR, "03-scenario-and-adapters.md"),
    `# 03 - Skenario Obligasi Korporasi & Pemetaan Adapter

Sumber: \`docs/scenario.md\`, \`test/functional/adapters.ts\` (commit \`${headCommit}\`).

${scenario}
`,
    "utf8"
  );

  // 04-functional-results.md
  writeFileSync(
    join(OUT_DIR, "04-functional-results.md"),
    `# 04 - Hasil Pengujian Fungsional

Sumber: \`results/functional/functional-matrix.csv\` (commit \`${headCommit}\`).

${csvToMarkdownTable(funcCsv)}

## Arti Status
- \`PASS\`: operasi berjalan sesuai ekspektasi skenario obligasi korporasi (atau revert sesuai ekspektasi untuk aksi yang tidak sah).
- \`FAIL\`: perilaku tidak sesuai ekspektasi (pada eksekusi ini: **0 FAIL**).
- \`NA_NATIVE\`: operasi tidak didukung secara native oleh kontrak standar tanpa workaround tambahan.
`,
    "utf8"
  );

  // 05-gas-results.md
  writeFileSync(
    join(OUT_DIR, "05-gas-results.md"),
    `# 05 - Ringkasan Pengukuran Gas

Sumber: \`results/gas/gas-summary.csv\` (agregasi dari \`results/gas/gas-raw.csv\`, 360 baris, 10 pengulangan/kombinasi; cross-check \`results/gas/hardhat-gas-stats.json\`; commit \`${headCommit}\`).

## Tabel Ringkasan Gas Utama (\`t3-gas\`)

${csvToMarkdownTable(gasSummaryCsv)}

## Metodologi & Determinisme
- Setiap repetisi (\`run\` 1–10) dijalankan pada koneksi jaringan simulasi Hardhat 3 EDR yang baru dan bersih.
- Jumlah kelompok non-deterministik (\`min != max\`): **0**.
- Cross-check \`npx hardhat test nodejs test/gas/gas-benchmark.test.ts --gas-stats --gas-stats-json results/gas/hardhat-gas-stats.json\` menghasilkan angka yang cocok tepat dengan \`gas-raw.csv\`.
- Operasi \`transfer_ineligible_revert\` dicatat sebagai \`0\` dengan label \`reverted_no_receipt\` karena \`eth_estimateGas\` revert dan tidak menghasilkan receipt yang ter-mine.
- Perhatikan kolom \`solc_version\`: \`ERC-7943\` dikompilasi dengan \`0.8.29\` (\`evm=cancun\`), sedangkan standar lain dan baseline dengan \`0.8.17\` (\`evm=london\`).

---

## Data Gas Pelengkap Sesi 6A (\`results/supplement/gas-summary-supplement.csv\`, agregat dari ${suppGasRawLines.length - 1} baris \`gas-raw-supplement.csv\`, commit \`${headCommit}\`)

Mencakup variasi jumlah investor (\`N=1,10,100\`), ukuran batch (\`B=1,10,50,100\`), jumlah claim topic (\`K=1,3\`), jumlah modul compliance (\`M=0,1,3\`), jumlah partisi (\`P=1,3\`), kontrol toolchain (\`Baseline-ERC20A-T2\` & \`B-T2\` pada \`solc 0.8.29 / cancun / OZ 5.2.0\`), dan percobaan pengukuran gas revert eksplisit (\`A4\`).

${csvToMarkdownTable(suppGasSummary)}
`,
    "utf8"
  );

  // 06-security-results.md
  writeFileSync(
    join(OUT_DIR, "06-security-results.md"),
    `# 06 - Hasil Analisis Keamanan & Inventaris Kekuasaan

> Penafian: Hasil ini **bukan** klaim bahwa salah satu standar "aman" atau "memenuhi POJK".

Sumber: \`results/slither/\`, \`results/invariants/\`, \`results/privileged-inventory.csv\`, \`results/audit-references.md\` (commit \`${headCommit}\`).

## A. Hasil Analisis Statis Slither (\`results/slither/slither-summary.md\`)

${slitherSummary.trim()}

### Klasifikasi Lengkap 140 Temuan (\`results/slither/slither-findings-classification.csv\`)

${csvToMarkdownTable(slitherClassCsv)}

## B. Hasil Pengujian Properti & Invarian

### 1. Solidity Fuzz Tests — Khusus \`uRWA20\` / ERC-7943 (\`results/invariants/solidity-fuzz-output.txt\`)
> Catatan cakupan: \`test/invariants/ComplianceInvariants.t.sol\` (\`solc 0.8.29\`) **hanya menguji kontrak \`uRWA20\` (ERC-7943)**, bukan ketiga standar.
\`\`\`text
${solFuzz.trim()}
\`\`\`

### 2. Cross-Standard Seeded Property Fuzz — Lintas 3 Standar (\`results/invariants/property-fuzz-results.csv\`, 25 steps)
${csvToMarkdownTable(invCsv)}

### 3. Perluasan Cross-Standard Seeded Property Fuzz — 256 Runs per Invarian (\`results/supplement/property-fuzz-256.csv\`, Sesi 6B)
${csvToMarkdownTable(suppFuzz256)}

## B2. Slither Cakupan 2 — Jalur Kepatuhan Inti (\`results/supplement/slither/slither-scope2-summary.md\`, Sesi 6B)

${suppSlitherSummary.trim()}

## C. Inventaris Kekuasaan (\`results/privileged-inventory.csv\`)

${csvToMarkdownTable(privCsv)}

## D. Rujukan Audit Publik (\`results/audit-references.md\`)

${auditRefs}
`,
    "utf8"
  );

  // 07-compliance-matrix.md
  writeFileSync(
    join(OUT_DIR, "07-compliance-matrix.md"),
    `# 07 - Matriks Kemampuan Kepatuhan

Sumber: \`results/compliance/compliance-matrix.csv\` (commit \`${headCommit}\`).

> Penafian: Matriks ini tidak memberikan skor, tidak menyatakan satu standar lebih baik, dan bukan klaim memenuhi POJK.

${csvToMarkdownTable(complianceCsv)}
`,
    "utf8"
  );

  // 08-deviations-and-limitations.md
  writeFileSync(
    join(OUT_DIR, "08-deviations-and-limitations.md"),
    `# 08 - Deviasi & Keterbatasan Eksperimen

Sumber: \`logs/05-deviations.md\` (commit \`${headCommit}\`).

${deviations}
`,
    "utf8"
  );

  // 09-csv-results-report.md
  writeFileSync(
    join(OUT_DIR, "09-csv-results-report.md"),
    `# 09 - Laporan Lengkap Hasil CSV (\`results/\`)

Dokumen mandiri ini menghimpun seluruh isi file CSV di dalam folder \`results/\` pada commit \`${headCommit}\` agar mudah diunggah dan dianalisis di NotebookLM tanpa harus mengunggah file mentah CSV satu per satu.

> Catatan: \`results/gas/gas-raw.csv\` berisi **${gasRawLines.length - 1} baris** pengukuran mentah (10 repetisi × 36 kelompok). Seluruh statistik agregat (\`median\`, \`min\`, \`max\`, \`stddev\`, \`deterministic\`) ditampilkan lengkap melalui \`gas-summary.csv\` di bawah.

---

## 1. \`results/bytecode-size.csv\` (23 baris)

${csvToMarkdownTable(bytecodeCsv)}

---

## 2. \`results/functional/functional-matrix.csv\` (36 baris)

${csvToMarkdownTable(funcCsv)}

---

## 3. \`results/gas/gas-summary.csv\` (36 baris, agregat dari ${gasRawLines.length - 1} baris \`gas-raw.csv\`)

${csvToMarkdownTable(gasSummaryCsv)}

---

## 4. \`results/invariants/property-fuzz-results.csv\` (12 baris)

${csvToMarkdownTable(invCsv)}

---

## 5. \`results/slither/slither-findings-classification.csv\` (140 baris)

${csvToMarkdownTable(slitherClassCsv)}

---

## 6. \`results/privileged-inventory.csv\` (15 baris)

${csvToMarkdownTable(privCsv)}

---

## 7. \`results/compliance/compliance-matrix.csv\` (10 baris)

${csvToMarkdownTable(complianceCsv)}

---

## 8. \`results/supplement/gas-summary-supplement.csv\` (93 baris, agregat dari ${suppGasRawLines.length - 1} baris \`gas-raw-supplement.csv\`)

${csvToMarkdownTable(suppGasSummary)}

---

## 9. \`results/supplement/property-fuzz-256.csv\` (12 baris)

${csvToMarkdownTable(suppFuzz256)}

---

## 10. \`results/supplement/slither/slither-scope2-classification.csv\` (250 baris)

${csvToMarkdownTable(suppSlitherCsv)}

---

## 11. \`results/supplement/bytecode-size-supplement.csv\` (3 baris)

${csvToMarkdownTable(suppBytecodeCsv)}
`,
    "utf8"
  );

  // 10-measurement-definitions.md
  writeFileSync(
    join(OUT_DIR, "10-measurement-definitions.md"),
    `# 10 - Definisi Pengukuran, Kontrol Toolchain & Klarifikasi Ruang Lingkup

Sumber: \`docs/measurement-definitions.md\` (commit \`${headCommit}\`).

${measDefs}
`,
    "utf8"
  );

  void slitherStatus;
  console.log(`Generated 11 NotebookLM markdown files in ${OUT_DIR}`);
  console.log(`Checksums generated for ${resultFiles.length} files in results/`);
}

main();
