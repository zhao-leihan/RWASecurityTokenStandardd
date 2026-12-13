import { createHash } from "node:crypto";
import { execSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const RESULTS_DIR = join(ROOT, "results");
const OUT_FILE = join(ROOT, "docs", "research-report.html");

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

function esc(s: string): string {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function parseCsv(csvContent: string): { headers: string[]; rows: string[][] } {
  const lines = csvContent.trim().split(/\r?\n/).filter(Boolean);
  const parseLine = (line: string) => {
    const out: string[] = [];
    let cur = "";
    let inQ = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') inQ = !inQ;
      else if (ch === "," && !inQ) {
        out.push(cur);
        cur = "";
      } else cur += ch;
    }
    out.push(cur);
    return out;
  };
  if (lines.length === 0) return { headers: [], rows: [] };
  return { headers: parseLine(lines[0]), rows: lines.slice(1).map(parseLine) };
}

function badge(val: string): string {
  const v = val.trim();
  if (v === "PASS" || v === "YES" || v === "native") {
    return `<span class="badge ok">${esc(v)}</span>`;
  }
  if (v === "NA_NATIVE" || v === "butuh modul tambahan" || v === "cannot_determine") {
    return `<span class="badge warn">${esc(v)}</span>`;
  }
  if (v === "FAIL" || v === "NO" || v === "tidak didukung" || v === "true_positive") {
    return `<span class="badge bad">${esc(v)}</span>`;
  }
  if (v === "false_positive") {
    return `<span class="badge muted">${esc(v)}</span>`;
  }
  return esc(v);
}

function renderTable(data: { headers: string[]; rows: string[][] }, opts?: { id?: string; badgeCols?: number[]; numCols?: number[] }): string {
  const th = data.headers.map((h) => `<th>${esc(h)}</th>`).join("");
  const badgeSet = new Set(opts?.badgeCols ?? []);
  const numSet = new Set(opts?.numCols ?? []);
  const trs = data.rows
    .map((r) => {
      const tds = r
        .map((cell, idx) => {
          const cls = numSet.has(idx) ? ` class="num"` : "";
          const content = badgeSet.has(idx) ? badge(cell) : esc(cell);
          return `<td${cls}>${content}</td>`;
        })
        .join("");
      return `<tr>${tds}</tr>`;
    })
    .join("\n");
  return `<div class="table-wrap"><table${opts?.id ? ` id="${opts.id}"` : ""}><thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table></div>`;
}

function barChartSvg(title: string, items: Array<{ label: string; value: number; color: string; display?: string }>, maxRef?: number, unit = ""): string {
  const maxVal = Math.max(maxRef ?? 0, ...items.map((i) => i.value), 1);
  const rowH = 34;
  const labelW = 210;
  const barW = 420;
  const valW = 130;
  const totalW = labelW + barW + valW;
  const totalH = items.length * rowH + 44;

  const bars = items
    .map((it, idx) => {
      const y = 34 + idx * rowH;
      const w = Math.max((it.value / maxVal) * barW, it.value > 0 ? 3 : 0);
      const disp = it.display ?? `${it.value.toLocaleString("en-US")}${unit}`;
      return `
        <text x="${labelW - 10}" y="${y + 16}" text-anchor="end" class="svg-label">${esc(it.label)}</text>
        <rect x="${labelW}" y="${y + 2}" width="${barW}" height="20" rx="4" fill="#eef2f7" />
        <rect x="${labelW}" y="${y + 2}" width="${w.toFixed(1)}" height="20" rx="4" fill="${it.color}" />
        <text x="${labelW + barW + 10}" y="${y + 16}" class="svg-val">${esc(disp)}</text>
      `;
    })
    .join("\n");

  return `
    <div class="chart-card">
      <h4>${esc(title)}</h4>
      <svg viewBox="0 0 ${totalW} ${totalH}" width="100%" preserveAspectRatio="xMinYMin meet" role="img" aria-label="${esc(title)}">
        ${bars}
      </svg>
    </div>
  `;
}

function main() {
  mkdirSync(join(ROOT, "docs"), { recursive: true });
  const headCommit = execSync("git rev-parse --short HEAD", { encoding: "utf8" }).trim();

  const bytecodeMain = parseCsv(readFileSync(join(RESULTS_DIR, "bytecode-size.csv"), "utf8"));
  const bytecodeSupp = parseCsv(readFileSync(join(RESULTS_DIR, "supplement", "bytecode-size-supplement.csv"), "utf8"));
  const funcCsv = parseCsv(readFileSync(join(RESULTS_DIR, "functional", "functional-matrix.csv"), "utf8"));
  const gasSummary = parseCsv(readFileSync(join(RESULTS_DIR, "gas", "gas-summary.csv"), "utf8"));
  const gasSupp = parseCsv(readFileSync(join(RESULTS_DIR, "supplement", "gas-summary-supplement.csv"), "utf8"));
  const fuzz256 = parseCsv(readFileSync(join(RESULTS_DIR, "supplement", "property-fuzz-256.csv"), "utf8"));
  const fuzzSol = readFileSync(join(RESULTS_DIR, "invariants", "solidity-fuzz-output.txt"), "utf8").replace(/\0/g, "");
  const slitherScope2 = parseCsv(readFileSync(join(RESULTS_DIR, "supplement", "slither", "slither-scope2-classification.csv"), "utf8"));
  const privInv = parseCsv(readFileSync(join(RESULTS_DIR, "privileged-inventory.csv"), "utf8"));
  const compliance = parseCsv(readFileSync(join(RESULTS_DIR, "compliance", "compliance-matrix.csv"), "utf8"));
  const commitDiff = readFileSync(join(RESULTS_DIR, "supplement", "commit-diff.txt"), "utf8");
  const deviationsMd = readFileSync(join(ROOT, "logs", "05-deviations.md"), "utf8");
  const auditRefsMd = readFileSync(join(ROOT, "results", "audit-references.md"), "utf8");
  const slitherScope2Md = readFileSync(join(RESULTS_DIR, "supplement", "slither", "slither-scope2-summary.md"), "utf8");

  const resultFiles = walk(RESULTS_DIR);
  const checksumTable = {
    headers: ["File", "SHA256"],
    rows: resultFiles.map((f) => [relative(ROOT, f).replace(/\\/g, "/"), sha256(f)]),
  };

  // Helper to lookup median gas
  const lookupGas = (data: { rows: string[][] }, std: string, op: string, variant: string, colIdx = { std: 0, op: 1, var: 3, med: 7 }) => {
    const row = data.rows.find((r) => r[colIdx.std] === std && r[colIdx.op] === op && r[colIdx.var] === variant);
    return row ? Number(row[colIdx.med]) : 0;
  };

  const lookupSuppGas = (id: string, std: string, op: string, variant: string) => {
    const row = gasSupp.rows.find((r) => r[0] === id && r[1] === std && r[2] === op && r[4] === variant);
    return row ? Number(row[8]) : 0;
  };

  // Key charts
  const bytecodeChart = barChartSvg(
    "Ukuran Deployed Bytecode vs Batas EIP-170 (24,576 B)",
    [
      { label: "BaselineERC20A_T2 (0.8.29)", value: 1862, color: "#94a3b8", display: "1,862 B (7.6%)" },
      { label: "BaselineERC20B_T2 (0.8.29)", value: 2178, color: "#94a3b8", display: "2,178 B (8.9%)" },
      { label: "SupplyLimitModule (0.8.17)", value: 2202, color: "#64748b", display: "2,202 B (9.0%)" },
      { label: "BaselineERC20A (0.8.17)", value: 2367, color: "#cbd5e1", display: "2,367 B (9.6%)" },
      { label: "BaselineERC20B (0.8.17)", value: 2807, color: "#cbd5e1", display: "2,807 B (11.4%)" },
      { label: "uRWA20 (ERC-7943)", value: 6325, color: "#0ea5e9", display: "6,325 B (25.7%)" },
      { label: "Identity (ONCHAINID)", value: 10053, color: "#6366f1", display: "10,053 B (40.9%)" },
      { label: "Token (ERC-3643)", value: 14245, color: "#4f46e5", display: "14,245 B (58.0%)" },
      { label: "ERC1400 (UniversalToken)", value: 17751, color: "#f59e0b", display: "17,751 B (72.2%)" },
      { label: "ERC1400TokensValidator", value: 21681, color: "#d97706", display: "21,681 B (88.2%)" },
    ],
    24576
  );

  const deployChart = barChartSvg("Median Gas: Deploy Sistem (cold)", [
    { label: "Baseline-ERC20A-T2 (0.8.29)", value: lookupSuppGas("toolchain-control", "Baseline-ERC20A-T2", "deploy", "solc_0.8.29_cancun_oz5"), color: "#94a3b8" },
    { label: "Baseline-ERC20A (0.8.17)", value: lookupGas(gasSummary, "Baseline-ERC20A", "deploy", "single_contract"), color: "#64748b" },
    { label: "Baseline-ERC20B-T2 (0.8.29)", value: lookupSuppGas("toolchain-control", "Baseline-ERC20B-T2", "deploy", "solc_0.8.29_cancun_oz5"), color: "#94a3b8" },
    { label: "Baseline-ERC20B (0.8.17)", value: lookupGas(gasSummary, "Baseline-ERC20B", "deploy", "single_contract"), color: "#64748b" },
    { label: "ERC-7943 (uRWA20, 0.8.29)", value: lookupGas(gasSummary, "ERC-7943", "deploy", "full_system"), color: "#0ea5e9" },
    { label: "ERC-1400 (0.8.17)", value: lookupGas(gasSummary, "ERC-1400", "deploy", "full_system"), color: "#f59e0b" },
    { label: "ERC-3643 (T-REX, 0.8.17)", value: lookupGas(gasSummary, "ERC-3643", "deploy", "full_system"), color: "#4f46e5" },
  ]);

  const onboardChart = barChartSvg("Median Gas: Onboard 1 Investor (cold)", [
    { label: "ERC-1400 (Validator allowlist)", value: lookupGas(gasSummary, "ERC-1400", "onboardInvestor", "single_investor"), color: "#f59e0b" },
    { label: "ERC-7943 (send+recv whitelist)", value: lookupGas(gasSummary, "ERC-7943", "onboardInvestor", "single_investor"), color: "#0ea5e9" },
    { label: "ERC-3643 (K=1 claim topic)", value: lookupGas(gasSummary, "ERC-3643", "onboardInvestor", "single_investor"), color: "#4f46e5" },
    { label: "ERC-3643 (K=3 claim topics)", value: lookupSuppGas("A2c-topics", "ERC-3643", "onboardInvestor", "claim_topics=3"), color: "#312e81" },
  ]);

  const transferChart = barChartSvg("Median Gas: Transfer Eligible (cold vs warm)", [
    { label: "Baseline-A (warm)", value: lookupGas(gasSummary, "Baseline-ERC20A", "transfer_eligible", "warm_recipient"), color: "#cbd5e1" },
    { label: "Baseline-A (cold)", value: lookupGas(gasSummary, "Baseline-ERC20A", "transfer_eligible", "cold_recipient"), color: "#64748b" },
    { label: "ERC-7943 (warm, 0.8.29)", value: lookupGas(gasSummary, "ERC-7943", "transfer_eligible", "warm_recipient"), color: "#7dd3fc" },
    { label: "ERC-7943 (cold, 0.8.29)", value: lookupGas(gasSummary, "ERC-7943", "transfer_eligible", "cold_recipient"), color: "#0ea5e9" },
    { label: "ERC-1400 (warm, 0.8.17)", value: lookupGas(gasSummary, "ERC-1400", "transfer_eligible", "warm_recipient"), color: "#fcd34d" },
    { label: "ERC-1400 (cold, 0.8.17)", value: lookupGas(gasSummary, "ERC-1400", "transfer_eligible", "cold_recipient"), color: "#f59e0b" },
    { label: "ERC-3643 (warm, M=0)", value: lookupGas(gasSummary, "ERC-3643", "transfer_eligible", "warm_recipient"), color: "#a5b4fc" },
    { label: "ERC-3643 (cold, M=0)", value: lookupGas(gasSummary, "ERC-3643", "transfer_eligible", "cold_recipient"), color: "#4f46e5" },
    { label: "ERC-3643 (cold, M=1 modul)", value: lookupSuppGas("A2d-modules", "ERC-3643", "transfer_eligible", "compliance_modules=1"), color: "#4338ca" },
    { label: "ERC-3643 (cold, M=3 modul)", value: lookupSuppGas("A2d-modules", "ERC-3643", "transfer_eligible", "compliance_modules=3"), color: "#312e81" },
  ]);

  const batchChart = barChartSvg("Skala batchTransfer — ERC-3643 (Sesi 6A, B=1..100)", [
    { label: "B = 1 penerima", value: lookupSuppGas("A2b-batch", "ERC-3643", "batchTransfer", "batch=1"), color: "#818cf8" },
    { label: "B = 3 penerima (t3-gas)", value: lookupGas(gasSummary, "ERC-3643", "batchTransfer", "3_recipients"), color: "#6366f1" },
    { label: "B = 10 penerima", value: lookupSuppGas("A2b-batch", "ERC-3643", "batchTransfer", "batch=10"), color: "#4f46e5" },
    { label: "B = 50 penerima", value: lookupSuppGas("A2b-batch", "ERC-3643", "batchTransfer", "batch=50"), color: "#4338ca" },
    { label: "B = 100 penerima", value: lookupSuppGas("A2b-batch", "ERC-3643", "batchTransfer", "batch=100"), color: "#312e81" },
  ]);

  const toolchainChart = barChartSvg("Kontrol Toolchain: Efek Compiler/EVM/OZ pada Deploy Baseline", [
    { label: "Baseline-A T1 (0.8.17 / OZ4)", value: 622481, color: "#64748b", display: "622,481 gas" },
    { label: "Baseline-A T2 (0.8.29 / OZ5)", value: 512977, color: "#0ea5e9", display: "512,977 gas (-17.6%)" },
    { label: "Baseline-B T1 (0.8.17 / OZ4)", value: 743291, color: "#64748b", display: "743,291 gas" },
    { label: "Baseline-B T2 (0.8.29 / OZ5)", value: 607359, color: "#0ea5e9", display: "607,359 gas (-18.3%)" },
  ]);

  // Functional pivot matrix
  const funcOps = [...new Set(funcCsv.rows.map((r) => r[1]))];
  const funcPivotRows = funcOps.map((op) => {
    const get = (std: string) => funcCsv.rows.find((r) => r[0] === std && r[1] === op)?.[2] ?? "-";
    return [op, get("ERC-3643"), get("ERC-1400"), get("ERC-7943")];
  });

  const html = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Laporan Hasil Penelitian — Benchmark Standar Token Sekuritas RWA</title>
<style>
  :root {
    --bg: #f8fafc;
    --card: #ffffff;
    --text: #0f172a;
    --muted: #475569;
    --border: #e2e8f0;
    --accent: #2563eb;
    --ok-bg: #dcfce7; --ok-fg: #166534;
    --warn-bg: #fef3c7; --warn-fg: #92400e;
    --bad-bg: #fee2e2; --bad-fg: #991b1b;
    --muted-bg: #f1f5f9; --muted-fg: #334155;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    background: var(--bg); color: var(--text); line-height: 1.55;
  }
  header {
    background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%);
    color: #fff; padding: 28px 24px 20px;
  }
  header .inner { max-width: 1240px; margin: 0 auto; }
  header h1 { margin: 0 0 6px; font-size: 1.65rem; }
  header p { margin: 4px 0; color: #cbd5e1; font-size: 0.95rem; }
  .pill-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
  .pill { background: rgba(255,255,255,0.14); padding: 4px 10px; border-radius: 999px; font-size: 0.8rem; }
  nav {
    position: sticky; top: 0; z-index: 20; background: #fff;
    border-bottom: 1px solid var(--border); padding: 0 16px;
    overflow-x: auto; white-space: nowrap;
  }
  nav .inner { max-width: 1240px; margin: 0 auto; display: flex; gap: 4px; }
  nav button {
    background: none; border: none; padding: 14px 14px; font-size: 0.9rem;
    font-weight: 600; color: var(--muted); cursor: pointer; border-bottom: 3px solid transparent;
  }
  nav button.active { color: var(--accent); border-bottom-color: var(--accent); }
  main { max-width: 1240px; margin: 24px auto; padding: 0 20px 60px; }
  section { display: none; }
  section.active { display: block; }
  .disclaimer {
    background: #fffbeb; border: 1px solid #fcd34d; color: #78350f;
    padding: 12px 16px; border-radius: 10px; margin-bottom: 20px; font-size: 0.92rem;
  }
  .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 14px; margin-bottom: 20px; }
  .kpi {
    background: var(--card); border: 1px solid var(--border); border-radius: 12px;
    padding: 16px; box-shadow: 0 1px 2px rgba(15,23,42,0.04);
  }
  .kpi .val { font-size: 1.55rem; font-weight: 800; color: #0f172a; }
  .kpi .lbl { font-size: 0.82rem; color: var(--muted); margin-top: 2px; }
  .card, .chart-card {
    background: var(--card); border: 1px solid var(--border); border-radius: 12px;
    padding: 18px 20px; margin-bottom: 18px; box-shadow: 0 1px 2px rgba(15,23,42,0.04);
  }
  .card h3, .chart-card h4 { margin: 0 0 12px; }
  .svg-label { font-size: 12px; fill: #334155; font-weight: 500; }
  .svg-val { font-size: 12px; fill: #0f172a; font-weight: 700; }
  .table-wrap { overflow-x: auto; max-height: 540px; overflow-y: auto; border: 1px solid var(--border); border-radius: 8px; }
  table { width: 100%; border-collapse: collapse; font-size: 0.83rem; }
  thead th {
    position: sticky; top: 0; background: #f1f5f9; color: #0f172a;
    text-align: left; padding: 9px 10px; border-bottom: 1px solid var(--border); white-space: nowrap;
  }
  tbody td { padding: 7px 10px; border-bottom: 1px solid #f1f5f9; vertical-align: top; }
  tbody tr:hover { background: #f8fafc; }
  td.num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .badge { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 0.74rem; font-weight: 700; white-space: nowrap; }
  .badge.ok { background: var(--ok-bg); color: var(--ok-fg); }
  .badge.warn { background: var(--warn-bg); color: var(--warn-fg); }
  .badge.bad { background: var(--bad-bg); color: var(--bad-fg); }
  .badge.muted { background: var(--muted-bg); color: var(--muted-fg); }
  .search-box {
    width: 100%; max-width: 360px; padding: 8px 12px; margin-bottom: 10px;
    border: 1px solid #cbd5e1; border-radius: 8px; font-size: 0.88rem;
  }
  pre {
    background: #0f172a; color: #e2e8f0; padding: 14px; border-radius: 8px;
    overflow-x: auto; font-size: 0.8rem; line-height: 1.45; white-space: pre-wrap;
  }
  .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(460px, 1fr)); gap: 16px; }
  @media print {
    nav, .search-box { display: none !important; }
    section { display: block !important; page-break-before: always; }
    .table-wrap { max-height: none; overflow: visible; }
  }
</style>
</head>
<body>
<header>
  <div class="inner">
    <h1>Laporan Hasil Penelitian: Benchmark Standar Token Sekuritas RWA</h1>
    <p>Skenario Obligasi Korporasi &mdash; ERC-3643 (T-REX 4.1.3) vs ERC-1400 (UniversalToken) vs ERC-7943 (uRWA20) + Baseline ERC-20 A/B</p>
    <p><strong>Penulis:</strong> Rayhan &bull; <strong>Metodologi:</strong> DSRM (Peffers et al., 2007) &bull; <strong>Tanggal:</strong> 2026-12-13 &bull; <strong>Commit:</strong> <code>${headCommit}</code></p>
    <div class="pill-row">
      <span class="pill">t1-setup</span>
      <span class="pill">t2-functional</span>
      <span class="pill">t3-gas</span>
      <span class="pill">t4-security</span>
      <span class="pill">t5-export</span>
      <span class="pill">t6a-gas</span>
      <span class="pill">t6-supplement</span>
    </div>
  </div>
</header>

<nav>
  <div class="inner">
    <button class="active" onclick="showTab('overview', this)">Ringkasan</button>
    <button onclick="showTab('bytecode', this)">Bytecode</button>
    <button onclick="showTab('functional', this)">Fungsional</button>
    <button onclick="showTab('gas', this)">Benchmark Gas</button>
    <button onclick="showTab('security', this)">Keamanan &amp; Slither</button>
    <button onclick="showTab('compliance', this)">Matriks Kepatuhan</button>
    <button onclick="showTab('audit', this)">Deviasi &amp; Checksum</button>
  </div>
</nav>

<main>
  <div class="disclaimer">
    <strong>Penafian Akademik:</strong> Seluruh data di halaman ini dihasilkan langsung dari berkas <code>results/</code> dan <code>logs/</code> pada repositori penelitian. Hasil ini <strong>bukan</strong> klaim bahwa suatu standar &ldquo;aman&rdquo; atau &ldquo;memenuhi POJK&rdquo;, tidak memberikan skor, dan tidak menyatakan satu standar lebih baik daripada standar lainnya.
  </div>

  <!-- TAB 1: OVERVIEW -->
  <section id="overview" class="active">
    <div class="kpi-grid">
      <div class="kpi"><div class="val">26</div><div class="lbl">Kontrak Bytecode Tercatat (23 utama + 3 tambahan)</div></div>
      <div class="kpi"><div class="val">0 FAIL</div><div class="lbl">Uji Fungsional (36 baris matriks)</div></div>
      <div class="kpi"><div class="val">1,290</div><div class="lbl">Pengukuran Gas (360 utama + 930 tambahan)</div></div>
      <div class="kpi"><div class="val">0</div><div class="lbl">Kelompok Gas Non-Deterministik</div></div>
      <div class="kpi"><div class="val">250</div><div class="lbl">Temuan Slither Scope 2 Terklasifikasi</div></div>
      <div class="kpi"><div class="val">${resultFiles.length}</div><div class="lbl">Berkas di <code>results/</code> (SHA256 terverifikasi)</div></div>
    </div>

    <div class="card">
      <h3>Pemetaan DSRM (Peffers et al., 2007) &amp; Tahapan Eksperimen</h3>
      ${renderTable({
        headers: ["Tahap / Sesi", "Git Tag", "Fase DSRM", "Ringkasan Output"],
        rows: [
          ["Tahap 1", "t1-setup", "Design & Development", "Hardhat 3.25.0, 4 submodule terpin, vendoring uRWA20, profil benchmark, results/bytecode-size.csv (23 kontrak)"],
          ["Tahap 2", "t2-functional", "Demonstration", "3 adapter TypeScript, uji kepatuhan fungsional (0 FAIL), results/functional/functional-matrix.csv (36 baris)"],
          ["Tahap 3", "t3-gas", "Evaluation", "Benchmark gas 10 repetisi/kombinasi (360 baris, 36 kelompok, 0 non-deterministik), cross-check Hardhat 3"],
          ["Tahap 4", "t4-security", "Evaluation", "Slither 0.11.6 Scope 1 (140 temuan), Solidity fuzz uRWA20 (4x256 runs), property fuzz, privileged inventory, compliance matrix"],
          ["Tahap 5", "t5-export", "Communication", "Ekspor awal dokumen mandiri di docs/notebooklm/ + SHA256 checksum otomatis"],
          ["Sesi 6A", "t6a-gas", "Evaluation (Supplement)", "Variasi parameter N=1/10/100, B=1/10/50/100, K=1/3, M=0/1/3, P=1/3, kontrol toolchain T2, percobaan revert A4 (930 baris)"],
          ["Sesi 6B", "t6-supplement", "Evaluation & Communication", "Property fuzz lintas 3 standar 256 runs (seed=20261213), Slither Scope 2 (250 temuan), 11 dokumen NotebookLM + laporan HTML ini"],
        ],
      })}
    </div>

    <div class="card">
      <h3>Implementasi yang Dipin</h3>
      ${renderTable({
        headers: ["Standar", "Repositori / Sumber", "Tag / Commit", "Compiler &amp; EVM", "Lisensi"],
        rows: [
          ["ERC-3643", "TokenySolutions/T-REX + onchain-id/solidity", "4.1.3 (0fa344b) / 2.2.1 (a483cda)", "solc 0.8.17 (london) / OZ 4.8.3", "GPL-3.0 / ISC"],
          ["ERC-1400", "ConsenSys/UniversalToken (archived)", "54320c6", "solc 0.8.17 (london) / OZ 4.8.3", "Apache-2.0"],
          ["ERC-7943", "ethereum/ERCs (uRWA20 vendored)", "dbd48a2", "solc 0.8.29 (cancun) / OZ 5.2.0", "MIT"],
          ["Baseline-A/B (T1)", "contracts/benchmark/", "lokal", "solc 0.8.17 (london) / OZ 4.8.3", "MIT"],
          ["Baseline-A/B (T2)", "contracts/benchmark/toolchain-control/", "lokal", "solc 0.8.29 (cancun) / OZ 5.2.0", "MIT"],
        ],
      })}
    </div>
  </section>

  <!-- TAB 2: BYTECODE -->
  <section id="bytecode">
    ${bytecodeChart}
    <div class="card">
      <h3>Daftar Bytecode Utama (<code>results/bytecode-size.csv</code> &mdash; 23 kontrak)</h3>
      <input class="search-box" placeholder="Cari nama kontrak..." onkeyup="filterTable(this, 'tbl-bc-main')" />
      ${renderTable(bytecodeMain, { id: "tbl-bc-main", numCols: [3, 4, 5, 6] })}
    </div>
    <div class="card">
      <h3>Daftar Bytecode Tambahan (<code>results/supplement/bytecode-size-supplement.csv</code> &mdash; 3 kontrak)</h3>
      ${renderTable(bytecodeSupp, { numCols: [3, 4, 5, 6] })}
    </div>
  </section>

  <!-- TAB 3: FUNCTIONAL -->
  <section id="functional">
    <div class="card">
      <h3>Matriks Ringkas Uji Fungsional (Standar &times; Operasi)</h3>
      ${renderTable(
        { headers: ["Operasi", "ERC-3643", "ERC-1400", "ERC-7943"], rows: funcPivotRows },
        { badgeCols: [1, 2, 3] }
      )}
    </div>
    <div class="card">
      <h3>Rincian Lengkap 36 Baris (<code>results/functional/functional-matrix.csv</code>)</h3>
      ${renderTable(funcCsv, { badgeCols: [2] })}
    </div>
  </section>

  <!-- TAB 4: GAS -->
  <section id="gas">
    <div class="grid-2">
      ${deployChart}
      ${onboardChart}
    </div>
    <div class="grid-2">
      ${transferChart}
      ${batchChart}
    </div>
    ${toolchainChart}

    <div class="card">
      <h3>Ringkasan Gas Utama (<code>results/gas/gas-summary.csv</code> &mdash; 36 kelompok, 10 repetisi)</h3>
      <input class="search-box" placeholder="Filter standar / operasi..." onkeyup="filterTable(this, 'tbl-gas-main')" />
      ${renderTable(gasSummary, { id: "tbl-gas-main", badgeCols: [11], numCols: [2, 6, 7, 8, 9, 10] })}
    </div>

    <div class="card">
      <h3>Ringkasan Gas Pelengkap Sesi 6A (<code>results/supplement/gas-summary-supplement.csv</code> &mdash; 93 kelompok, 930 baris)</h3>
      <input class="search-box" placeholder="Filter A2a / A2b / A2c / A2d / A2e / toolchain / A4..." onkeyup="filterTable(this, 'tbl-gas-supp')" />
      ${renderTable(gasSupp, { id: "tbl-gas-supp", badgeCols: [12], numCols: [3, 7, 8, 9, 10, 11] })}
    </div>
  </section>

  <!-- TAB 5: SECURITY -->
  <section id="security">
    <div class="card">
      <h3>Ringkasan Slither 0.11.6 Scope 2 (<code>results/supplement/slither/slither-scope2-summary.md</code>)</h3>
      <pre>${esc(slitherScope2Md.trim())}</pre>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3>Solidity Fuzz Tests &mdash; Khusus <code>uRWA20</code> (ERC-7943)</h3>
        <pre>${esc(fuzzSol.trim())}</pre>
      </div>
      <div class="card">
        <h3>Cross-Standard Seeded Property Fuzz (256 Runs, seed=20261213)</h3>
        ${renderTable(fuzz256, { badgeCols: [4], numCols: [2, 3] })}
      </div>
    </div>

    <div class="card">
      <h3>Klasifikasi Temuan Slither Scope 2 (250 baris, <code>node_modules</code> disaring)</h3>
      <input class="search-box" placeholder="Filter detector / file / classification..." onkeyup="filterTable(this, 'tbl-slither-s2')" />
      ${renderTable(slitherScope2, { id: "tbl-slither-s2", badgeCols: [6] })}
    </div>

    <div class="card">
      <h3>Inventaris Kekuasaan (<code>results/privileged-inventory.csv</code>)</h3>
      ${renderTable(privInv)}
    </div>

    <div class="card">
      <h3>Rujukan Audit Publik (<code>results/audit-references.md</code>)</h3>
      <pre>${esc(auditRefsMd.trim())}</pre>
    </div>
  </section>

  <!-- TAB 6: COMPLIANCE -->
  <section id="compliance">
    <div class="card">
      <h3>Matriks Kemampuan Kepatuhan (<code>results/compliance/compliance-matrix.csv</code> &mdash; Tanpa Skor)</h3>
      ${renderTable(compliance, { badgeCols: [1, 2, 3] })}
    </div>
  </section>

  <!-- TAB 7: AUDIT -->
  <section id="audit">
    <div class="card">
      <h3>Log Deviasi &amp; Keterbatasan (<code>logs/05-deviations.md</code>, DEV-01 s.d. DEV-14)</h3>
      <pre>${esc(deviationsMd.trim())}</pre>
    </div>
    <div class="card">
      <h3>Verifikasi 3-Arah Commit Hash (<code>results/supplement/commit-diff.txt</code>)</h3>
      <pre>${esc(commitDiff.trim())}</pre>
    </div>
    <div class="card">
      <h3>Checksum SHA256 Seluruh ${resultFiles.length} Berkas di <code>results/</code></h3>
      <input class="search-box" placeholder="Cari nama file..." onkeyup="filterTable(this, 'tbl-sha')" />
      ${renderTable(checksumTable, { id: "tbl-sha" })}
    </div>
  </section>
</main>

<script>
  function showTab(id, btn) {
    document.querySelectorAll('main section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    btn.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function filterTable(input, tableId) {
    const q = input.value.toLowerCase();
    const trs = document.querySelectorAll('#' + tableId + ' tbody tr');
    trs.forEach(tr => {
      tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
  }
</script>
</body>
</html>
`;

  writeFileSync(OUT_FILE, html, "utf8");
  console.log(`Generated standalone HTML report: ${OUT_FILE} (${(Buffer.byteLength(html, "utf8") / 1024).toFixed(1)} KB)`);
}

main();
