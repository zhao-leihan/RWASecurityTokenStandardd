# RWA Security Token Standards Benchmark (Corporate Bond Scenario)

**Author / Repository Owner:** Rayhan Aziel Abbrar (NIM 41254010011)*  
**Execution Date:** 2026-12-13  
**Methodology:** *Design Science Research Methodology* (DSRM — Peffers et al., 2007)

---

## Overview

This repository provides a reproducible experimental testbed comparing three Real World Asset (RWA) security token standards under a corporate bond scenario against two minimal ERC-20 baselines:

| Standard | Pinned Implementation | Tag / Commit | Compiler |
|---|---|---|---|
| **ERC-3643** | `TokenySolutions/T-REX` + `onchain-id/solidity` | `4.1.3` (`0fa344b`) / `2.2.1` (`a483cda`) | `solc 0.8.17` |
| **ERC-1400** | `ConsenSys/UniversalToken` (+ `ERC1400TokensValidator`) | `54320c6` | `solc 0.8.17` |
| **ERC-7943** | `uRWA20` (vendored from `ethereum/ERCs`) | `dbd48a2` | `solc 0.8.29` |
| **Baseline-ERC20A** | Minimal ERC-20 without access control on `mint` | local | `solc 0.8.17` |
| **Baseline-ERC20B** | Minimal ERC-20 with `Ownable` on `mint` | local | `solc 0.8.17` |

> **Disclaimer:** These results are **not** a claim that any standard is "secure" or "POJK-compliant." No scores or rankings are assigned, and no standard is declared "better" than another.

---

## Stages & Git Tags (DSRM Alignment)

| Stage | Git Tag | DSRM Phase | Summary |
|---|---|---|---|
| **Stage 1** | `t1-setup` | Design & Development | Hardhat `3.25.0`, 4 pinned submodules, vendored `uRWA20`, `benchmark` build profile, `results/bytecode-size.csv` (23 contracts) |
| **Stage 2** | `t2-functional` | Demonstration | 3 TypeScript adapters, functional compliance tests (0 `FAIL`), `results/functional/functional-matrix.csv` (36 rows), `docs/scenario.md` |
| **Stage 3** | `t3-gas` | Evaluation | Gas benchmarks (10 reps/combination, 360 raw rows, 36 summary groups, **0 non-deterministic**), cross-checked via `--gas-stats-json` |
| **Stage 4** | `t4-security` | Evaluation | Slither `0.11.6` (140 classified findings), Solidity fuzz (4 × 256 runs) & seeded property fuzz (12 rows), privileged inventory, audit refs, compliance matrix |
| **Stage 5** | `t5-export` | Communication | 9 standalone Markdown documents in `docs/notebooklm/` with SHA256 checksums for all 21 files in `results/` |

---

## Summary of Experimental Results

### 1. Contract Bytecode Size
*Source:* `results/bytecode-size.csv` (EIP-170 limit: `24,576` bytes)

| Contract | Standard | `solc` | Creation (B) | Deployed (B) | % of EIP-170 |
|---|---|---|---:|---:|---:|
| `BaselineERC20A` | Baseline A | `0.8.17` | 3,127 | 2,367 | 9.63% |
| `BaselineERC20B` | Baseline B | `0.8.17` | 3,679 | 2,807 | 11.42% |
| `Token` | ERC-3643 | `0.8.17` | 14,287 | 14,245 | 57.96% |
| `IdentityRegistry` | ERC-3643 | `0.8.17` | 6,942 | 6,910 | 28.12% |
| `ModularCompliance` | ERC-3643 | `0.8.17` | 5,651 | 5,619 | 22.86% |
| `Identity` (ONCHAINID) | ERC-3643 | `0.8.17` | 10,818 | 10,053 | 40.91% |
| `ClaimIssuer` (ONCHAINID) | ERC-3643 | `0.8.17` | 12,428 | 11,687 | 47.55% |
| `ERC1400` | ERC-1400 | `0.8.17` | 20,810 | 17,751 | 72.23% |
| `ERC1400TokensValidator` | ERC-1400 | `0.8.17` | 21,925 | 21,681 | 88.22% |
| `ERC1400TokensChecker` | ERC-1400 | `0.8.17` | 3,410 | 3,177 | 12.93% |
| `uRWA20` | ERC-7943 | `0.8.29` | 7,567 | 6,325 | 25.74% |

*(Full 23-contract list available in [`results/bytecode-size.csv`](results/bytecode-size.csv).)*

### 2. Functional Compliance Matrix
*Source:* `results/functional/functional-matrix.csv` (36 test rows, 0 `FAIL`)

| Operation | ERC-3643 | ERC-1400 | ERC-7943 |
|---|---|---|---|
| `deploy` | `PASS` | `PASS` | `PASS` |
| `onboardInvestor` | `PASS` | `PASS` | `PASS` |
| `mint` | `PASS` | `PASS` | `PASS` |
| `transfer_eligible` | `PASS` | `PASS` | `PASS` |
| `transfer_ineligible_rejected` | `PASS` | `PASS` | `PASS` |
| `batchTransfer` | `PASS` | `NA_NATIVE` | `NA_NATIVE` |
| `freeze_blocks_transfer` | `PASS` | `NA_NATIVE` | `PASS` |
| `unfreeze_allows_transfer` | `PASS` | `NA_NATIVE` | `PASS` |
| `forceTransfer_unauthorized_rejected` | `PASS` | `PASS` | `PASS` |
| `forceTransfer_authorized` | `PASS` | `PASS` | `PASS` |
| `recoverWallet` | `PASS` | `NA_NATIVE` | `NA_NATIVE` |
| `partitionTransfer` | `NA_NATIVE` | `PASS` | `NA_NATIVE` |

### 3. Median Gas Usage (10 Repetitions per Combination)
*Source:* `results/gas/gas-summary.csv` (aggregated from `results/gas/gas-raw.csv`; **0 non-deterministic groups**, `stddev = 0.00` across all 36 groups; cross-checked with `results/gas/hardhat-gas-stats.json`)

| Operation | Variant / State | Baseline-ERC20A (`0.8.17`) | Baseline-ERC20B (`0.8.17`) | ERC-3643 (`0.8.17`) | ERC-1400 (`0.8.17`) | ERC-7943 (`0.8.29`) |
|---|---|---:|---:|---:|---:|---:|
| `deploy` | full system / cold | 622,481 | 743,291 | 12,652,997 | 9,331,775 | 2,037,080 |
| `onboardInvestor` | single / cold | — | — | 2,743,962 | 51,951 | 96,161 |
| `mint` | 1,000 tokens / cold | 68,249 | 70,502 | 170,414 | 297,086 | 73,222 |
| `transfer_eligible` | cold recipient | 51,470 | 51,426 | 158,468 | 204,249 | 59,320 |
| `transfer_eligible` | warm recipient | 34,370 | 34,326 | 141,368 | 105,440 | 42,220 |
| `batchTransfer` | 3 recipients / cold | — | — | 322,991 | — | — |
| `freeze` | partial 100 / cold | — | — | 50,731 | — | 48,169 |
| `unfreeze` | partial 100 / warm | — | — | 26,522 | — | 26,185 |
| `forceTransfer` | authorized / warm | — | — | 138,604 | 114,057 | 44,305 |
| `recoverWallet` | with ONCHAINID `addKey` | — | — | 357,870 | — | — |
| `partitionTransfer` | `TRANCHE_B` / cold | — | — | — | 204,249 | — |

> *Note:* `transfer_ineligible_revert` is recorded as `0` with label `reverted_no_receipt` in `gas-raw.csv` because `eth_estimateGas` reverts without a mined transaction receipt.

### 4. Static Analysis — Slither `0.11.6`
*Source:* `results/slither/slither-summary.md` & `results/slither/slither-findings-classification.csv`

| Standard | Target Contract | `solc` | Total | High | Medium | Low | Informational | Optimization |
|---|---|---|---:|---:|---:|---:|---:|---:|
| **ERC-3643** | `lib/T-REX/contracts/token/Token.sol` | `0.8.17` | **87** | 0 | 3 | 15 | 69 | 0 |
| **ERC-1400** | `lib/UniversalToken/contracts/ERC1400.sol` | `0.8.17` | **52** | 0 | 5 | 37 | 8 | 2 |
| **ERC-7943** | `contracts/vendor/uRWA20/uRWA20.sol` | `0.8.29` | **1** | 0 | 0 | 0 | 1 | 0 |

*(Note: `slither . --compile-force-framework hardhat` fails in `crytic-compile` due to the OZ v5 alias in Hardhat 3; see `results/slither/slither-hardhat3-test.txt`. Slither was executed directly on each standard's main source file with pinned `solc` and `--solc-remaps`.)*

### 5. Property & Invariant Tests
*Sources:* `results/invariants/solidity-fuzz-output.txt` & `results/invariants/property-fuzz-results.csv`

- **Hardhat 3 Solidity Fuzz (`ComplianceInvariants.t.sol`, `uRWA20`)**: **4/4 passing** (256 runs each = 1,024 executions): `TotalSupplyMatchesSum`, `MintToUnverifiedReverts`, `FrozenCannotTransfer`, `ForceTransferPreservesTotalSupply`.
- **Cross-Standard Seeded Property Fuzz (`seed = 20261213`, 25 randomized steps per standard)**:
  - `totalSupply == sum(balances)`: `PASS` across all 3 standards.
  - `transfer_to_unverified_never_succeeds`: `PASS` across all 3 standards.
  - `only_authorized_role_can_forceTransfer`: `PASS` across all 3 standards.
  - `frozen_balance_cannot_be_transferred`: `PASS` (ERC-3643, ERC-7943) / `NA_NATIVE` (ERC-1400).

### 6. Compliance Capabilities Matrix
*Source:* `results/compliance/compliance-matrix.csv` (no numeric scores)

| Criterion | ERC-3643 | ERC-1400 | ERC-7943 |
|---|---|---|---|
| Identity verification | `native` | `requires module` | `native` |
| Jurisdiction rules | `requires module` | `requires module` | `not supported` |
| Partitions / tranches | `not supported` | `native` | `not supported` |
| Document management | `not supported` | `native` | `not supported` |
| Time-based lock-up | `requires module` | `requires module` | `not supported` |
| Balance freeze | `native` | `not supported` | `native` |
| Forced transfer | `native` | `native` | `native` |
| Wallet recovery | `native` | `not supported` | `not supported` |
| Rule modularity | `native` | `native` | `not supported` |
| ERC-20 composability | `native` | `native` | `native` |

### 7. Supplement Results — Sessions 6A & 6B (`t6a-gas`, `t6-supplement`)
*All original `t5-export` files in `results/` remain untouched (verified via `results/supplement/checksums-before.txt`: 0 changed files).*

| Supplement | Source File | Key Results |
|---|---|---|
| **A2a Investor Scaling (`N=1,10,100`)** | `results/supplement/gas-summary-supplement.csv` | 3 standards × 10 reps, `stddev = 0.00` (0 non-deterministic groups across 930 rows) |
| **A2b Batch Scaling (`B=1,10,50,100`)** | `results/supplement/gas-summary-supplement.csv` | ERC-3643 `batchTransfer`: `159,645` / `891,961` / `4,146,650` / `8,215,062` gas |
| **A2c Claim Topics (`K=1,3`)** | `results/supplement/gas-summary-supplement.csv` | ERC-3643 onboard `2,743,950` vs `3,327,350`; transfer `158,468` vs `253,536` |
| **A2d Compliance Modules (`M=0,1,3`)** | `results/supplement/gas-summary-supplement.csv` | ERC-3643 transfer `158,468` → `174,020` → `199,105` (`CountryAllow`, `CountryRestrict`, `SupplyLimit`) |
| **A2e Partitions (`P=1,3`)** | `results/supplement/gas-summary-supplement.csv` | ERC-1400 issue `297,086` vs `228,686`; transfer cold/warm `204,249` / `105,440` |
| **A3 Toolchain Control (`T2`)** | `results/supplement/gas-summary-supplement.csv` | `solc 0.8.29 / cancun / OZ 5.2.0`: Baseline-A deploy `512,977` (vs `622,481` T1); Baseline-B deploy `607,359` (vs `743,291` T1) |
| **A4 Revert Gas (`gasLimit=500k`)** | `results/supplement/gas-summary-supplement.csv` | Rejected by Hardhat 3 EDR before receipt mining (`0`, `NO_RECEIPT`, logged as `DEV-13`) |
| **B2 Property Fuzz (256 runs)** | `results/supplement/property-fuzz-256.csv` | Seed `20261213`: 11 `PASS` + 1 `NA_NATIVE` (ERC-1400 freeze) |
| **B3 Slither Scope 2** | `results/supplement/slither/slither-scope2-summary.md` | 250 classified findings (`node_modules` filtered): ERC-3643 `173` (4 files), ERC-1400 `76` (2 files), ERC-7943 `1` (1 file) |

---

## Key Limitations & Deviations

- Two compiler versions (`solc 0.8.17` / `london` and `solc 0.8.29` / `cancun`) are used because `uRWA20.sol` requires `^0.8.29` and OpenZeppelin v5, whereas T-REX `4.1.3` uses `0.8.17` and OpenZeppelin v4.
- `ConsenSys/UniversalToken` (`54320c6`) is **archived** and carries an explicit header warning (*"This code has not been reviewed"*); controller forced transfer uses `operatorTransferByPartition` rather than the ERC-1644 `controllerTransfer` name.
- `uRWA20.sol` is a **reference example** contract vendored from `ethereum/ERCs` into `contracts/vendor/uRWA20/`.
- See full details in [`logs/05-deviations.md`](logs/05-deviations.md) and [`results/audit-references.md`](results/audit-references.md).

---

## Prerequisites & Reproduction

- **Node.js** `>= 22.13` (tested on `v22.22.1`), **npm** `>= 10`, **Git** `>= 2.40`
- *(Optional for re-running Slither)* **Python `3.12+`**, `slither-analyzer 0.11.6`, `solc-select 1.2.0` (`solc 0.8.17` & `0.8.29`)

```bash
git clone --recurse-submodules <repo-url>
cd <repo-dir>
npm ci
npx hardhat --build-profile benchmark build
npm run sizes

# Functional & gas benchmarks
npm run test:functional
npm run test:gas
npm run gas:summary
npx hardhat test nodejs test/gas/gas-benchmark.test.ts --gas-stats --gas-stats-json results/gas/hardhat-gas-stats.json

# Invariant & fuzz tests
npx hardhat test solidity test/invariants/ComplianceInvariants.t.sol
node --import tsx --test test/invariants/property-fuzz.test.ts

# Regenerate NotebookLM export docs + SHA256 checksums
node --import tsx scripts/generate-notebooklm-docs.ts
```

### Re-running Slither (PowerShell)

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

---

## Repository Structure

- `contracts/benchmark/` — ERC-20 baselines A/B and local `MockERC1820Registry`
- `contracts/pinned/` — re-exports of pinned contracts inside `lib/`
- `contracts/vendor/uRWA20/` — vendored `uRWA20.sol` & `IERC7943.sol` with `@openzeppelin-v5/contracts/` alias
- `lib/` — 4 pinned git submodules
- `scripts/` — bytecode extractor, gas aggregator, Slither classifier, NotebookLM exporter
- `test/functional/` — TypeScript adapters & compliance suite
- `test/gas/` — 10-repetition gas benchmark suite
- `test/invariants/` — Solidity fuzz tests & seeded cross-standard property fuzz runner
- `results/` — raw and summarized CSV, JSON, TXT, and MD outputs
- `logs/` — decision (`01`), license (`02`), environment (`03`), command (`04`), and deviation (`05`) logs
- `docs/scenario.md` — corporate bond operation mapping
- `docs/notebooklm/` — 9 standalone Markdown sources ready for NotebookLM upload
