# RWA Security Token Standards Benchmark (Obligasi Korporasi)

**Penulis / Pemilik Repositori:** Rayhan *(silakan lengkapi nama lengkap & NIM bila diperlukan untuk publikasi TA)*  
**Tanggal Eksekusi Eksperimen:** 2026-12-13  
**Metodologi:** *Design Science Research Methodology* (DSRM — Peffers et al., 2007)

---

## Ringkasan Proyek

Repositori ini berisi artefak *testbed* eksperimental komparatif untuk mengevaluasi tiga standar token sekuritas *Real World Assets* (RWA) pada skenario obligasi korporasi, dibandingkan terhadap dua baseline ERC-20 minimal:

| Standar | Implementasi yang Dipin | Commit / Tag | Compiler |
|---|---|---|---|
| **ERC-3643** | `TokenySolutions/T-REX` + `onchain-id/solidity` | `4.1.3` (`0fa344b`) / `2.2.1` (`a483cda`) | `solc 0.8.17` |
| **ERC-1400** | `ConsenSys/UniversalToken` (+ `ERC1400TokensValidator`) | `54320c6` | `solc 0.8.17` |
| **ERC-7943** | `uRWA20` (vendored dari `ethereum/ERCs`) | `dbd48a2` | `solc 0.8.29` |
| **Baseline-ERC20A** | ERC-20 minimal tanpa access control pada `mint` | lokal | `solc 0.8.17` |
| **Baseline-ERC20B** | ERC-20 minimal dengan `Ownable` pada `mint` | lokal | `solc 0.8.17` |

> **Penafian:** Hasil eksperimen ini **bukan** klaim bahwa suatu standar "aman" atau "memenuhi POJK", dan tidak memberikan skor atau menyatakan satu standar lebih baik dari lainnya.

---

## Status Tahap & Git Tag

| Tahap | Tag | Fase DSRM | Isi Utama |
|---|---|---|---|
| **Tahap 1** | `t1-setup` | Design & Development | Setup Hardhat `3.25.0`, pin 4 submodule, vendoring `uRWA20`, kompilasi profil `benchmark`, `results/bytecode-size.csv` (23 kontrak) |
| **Tahap 2** | `t2-functional` | Demonstration | 3 adapter TypeScript, uji kepatuhan fungsional (0 `FAIL`), `results/functional/functional-matrix.csv` (36 baris), `docs/scenario.md` |
| **Tahap 3** | `t3-gas` | Evaluation | Benchmark gas 10 repetisi/kombinasi (`results/gas/gas-raw.csv` 360 baris, `gas-summary.csv` 36 kelompok, **0 non-deterministik**), cross-check `--gas-stats-json` |
| **Tahap 4** | `t4-security` | Evaluation | Slither `0.11.6` (140 temuan terklasifikasi), Solidity fuzz (4 × 256 runs) & seeded property fuzz (12 baris), `privileged-inventory.csv`, `audit-references.md`, `compliance-matrix.csv` |
| **Tahap 5** | `t5-export` | Communication | 9 dokumen mandiri di `docs/notebooklm/` lengkap dengan checksum SHA256 untuk 21 file di `results/` |

---

## Prasyarat

- **Node.js** `>= 22.13` (teruji pada `v22.22.1`)
- **npm** `>= 10` (teruji pada `10.9.4`)
- **Git** `>= 2.40`
- *(Opsional untuk analisis statis ulang)* **Python `3.12+`**, `slither-analyzer 0.11.6`, dan `solc-select 1.2.0` (`solc 0.8.17` & `0.8.29`)

---

## Cara Menjalankan Ulang dari Nol

```bash
git clone --recurse-submodules <repo-url>
cd <repo-dir>
npm ci
npx hardhat --build-profile benchmark build
npm run sizes
```

### Pengujian Fungsional & Gas

```bash
npm run test:functional
npm run test:gas
npm run gas:summary
npx hardhat test nodejs test/gas/gas-benchmark.test.ts --gas-stats --gas-stats-json results/gas/hardhat-gas-stats.json
```

### Pengujian Invarian & Fuzzing

```bash
npx hardhat test solidity test/invariants/ComplianceInvariants.t.sol
node --import tsx --test test/invariants/property-fuzz.test.ts
```

### Analisis Statis Slither (PowerShell)

```powershell
$SLITHER = "$env:APPDATA\Python\Python312\Scripts\slither.exe"
$SOLCSEL = "$env:APPDATA\Python\Python312\Scripts\solc-select.exe"
$SOLC = "$env:APPDATA\Python\Python312\Scripts\solc.exe"

& $SOLCSEL use 0.8.17
& $SLITHER lib/T-REX/contracts/token/Token.sol --solc $SOLC --solc-remaps "@openzeppelin/=node_modules/@openzeppelin/ @onchain-id/=node_modules/@onchain-id/" --filter-paths "node_modules|lib/ONCHAINID" --json results/slither/erc3643.json
& $SLITHER lib/UniversalToken/contracts/ERC1400.sol --solc $SOLC --solc-remaps "@openzeppelin/=node_modules/@openzeppelin/" --filter-paths "node_modules" --json results/slither/erc1400.json

& $SOLCSEL use 0.8.29
& $SLITHER contracts/vendor/uRWA20/uRWA20.sol --solc $SOLC --solc-remaps "@openzeppelin-v5/=node_modules/@openzeppelin-v5/" --filter-paths "node_modules" --json results/slither/erc7943.json

node --import tsx scripts/classify-slither.ts
```

### Regenerasi Dokumen NotebookLM

```bash
node --import tsx scripts/generate-notebooklm-docs.ts
```

---

## Struktur Folder

- `contracts/benchmark/` — baseline ERC-20 A/B dan `MockERC1820Registry` (khusus simulasi lokal)
- `contracts/pinned/` — re-export kontrak dari submodule `lib/`
- `contracts/vendor/uRWA20/` — salinan vendored `uRWA20.sol` & `IERC7943.sol` dengan alias `@openzeppelin-v5/contracts/`
- `lib/` — 4 git submodule yang dipin ke commit/tag eksak
- `scripts/` — skrip ekstraksi ukuran bytecode, agregasi gas, klasifikasi Slither, dan ekspor NotebookLM
- `test/functional/` — adapter TypeScript & uji kepatuhan fungsional
- `test/gas/` — benchmark gas 10 repetisi
- `test/invariants/` — Solidity fuzz tests & seeded property-fuzz runner
- `results/` — seluruh output mentah & ringkasan (CSV, JSON, TXT, MD)
- `logs/` — decision log (`01`), lisensi (`02`), lingkungan (`03`), command log (`04`), deviasi (`05`)
- `docs/scenario.md` — pemetaan skenario obligasi korporasi ke fungsi tiap standar
- `docs/notebooklm/` — **9 file sumber mandiri siap unggah ke NotebookLM** untuk penulisan Bab 5 & 6
