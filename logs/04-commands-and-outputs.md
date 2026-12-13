# 04 - Commands and Outputs Log

## Tahap 1 - Setup dan Kompilasi

### Verifikasi submodule commit hashes
```
git -C lib/T-REX rev-parse HEAD
-> 0fa344b761cf861bb9e8e1c8e472ba72815316c2

git -C lib/ONCHAINID rev-parse HEAD
-> a483cda6821e3883497972d36d0c4c1e1693e483

git -C lib/UniversalToken rev-parse HEAD
-> 54320c6f7a8ee1fd7fcb19073e9c122e1e8f96f9

git -C lib/ethereum-ERC rev-parse HEAD
-> dbd48a203a4df65d9c070e558cbdc27a30c6a994
```

### Kompilasi clean pada profil benchmark
```
npx hardhat clean; npx hardhat --build-profile benchmark build
-> Exit code 0
-> Compiled 5 Solidity files with solc 0.8.17 (evm target: london)
-> Compiled 2 Solidity files with solc 0.8.29 (evm target: cancun)
-> Warnings hanya berasal dari kode pihak ketiga T-REX 4.1.3 (payable fallback tanpa receive, CountryAllowModule/CountryRestrictModule canComplianceBind pure).
```

### Ekstraksi ukuran bytecode
```
npm run sizes
-> Wrote 23 rows to results/bytecode-size.csv
```

## Tahap 2 - Uji Fungsional

```
npm run test:functional
-> Exit code 0
-> 3 tests, 3 pass, 0 fail (duration_ms 2461.2613)
-> Wrote 36 rows to results/functional/functional-matrix.csv
```

## Tahap 3 - Pengukuran Gas

```
npm run test:gas
-> Exit code 0
-> 5 tests, 5 pass, 0 fail (duration_ms 4411.3408)
-> Wrote 360 rows to results/gas/gas-raw.csv

npm run gas:summary
-> Exit code 0
-> Wrote 36 summary rows to results/gas/gas-summary.csv
-> Non-deterministic groups: 0

npx hardhat test nodejs test/gas/gas-benchmark.test.ts --gas-stats --gas-stats-json results/gas/hardhat-gas-stats.json
-> Exit code 0
-> Cross-check cocok tepat dengan gas-raw.csv (contoh: BaselineERC20A deploy=622481, mint=68249, transfer min=34370/max=51470; ERC1400TokensValidator.addAllowlisted median=51951).
-> Catatan: operasi transfer_ineligible_revert pada gas-raw.csv diberi label reverted_no_receipt (0) karena tidak ada receipt yang ter-mine saat eth_estimateGas revert.
```

## Tahap 4 - Keamanan dan Matriks Kepatuhan

```
slither .
-> Tidak terpasang di lingkungan Windows (disimpan di results/slither/slither-status.txt & slither-findings-classification.csv).

npx hardhat test solidity test/invariants/ComplianceInvariants.t.sol
-> Exit code 0
-> 4 passing (masing-masing 256 runs: TotalSupplyMatchesSum, MintToUnverifiedReverts, FrozenCannotTransfer, ForceTransferPreservesTotalSupply)

node --import tsx --test test/invariants/property-fuzz.test.ts
-> Exit code 0
-> 3 tests, 3 pass, 0 fail (seed=20261213, 25 randomized steps per standar)
-> Wrote 12 invariant rows to results/invariants/property-fuzz-results.csv
```

## Tahap 5 - Ekspor NotebookLM & Self-Check Audit

```
node --import tsx scripts/generate-notebooklm-docs.ts
-> Exit code 0
-> Generated 9 NotebookLM markdown files in docs/notebooklm/
-> Checksums generated for 13 files in results/

Self-check audit:
- (1) Sumber angka di docs/notebooklm/: seluruh tabel & angka dihasilkan langsung dari results/ dan mencantumkan nama file sumber + commit hash.
- (2) Entri logs/04: Tahap 1 s.d. Tahap 5 tercatat.
- (3) Dependensi belum terpin di package.json: 0 ditemukan.
- (4) Rahasia di riwayat git: 0 ditemukan.
- (5) Deviasi belum tercatat: 0 (DEV-01 s.d. DEV-07 tercatat di logs/05-deviations.md).
```

## Pembaruan Tahap 4 - Slither 0.11.6

```
slither . --compile-force-framework hardhat
-> Gagal pada crytic-compile (Unknown file: @openzeppelin\contracts\access\extensions\AccessControlEnumerable.sol). Log: results/slither/slither-hardhat3-test.txt

slither lib/T-REX/contracts/token/Token.sol (solc 0.8.17) -> 87 temuan (0 High, 3 Medium, 15 Low, 69 Informational, 0 Optimization)
slither lib/UniversalToken/contracts/ERC1400.sol (solc 0.8.17) -> 52 temuan (0 High, 5 Medium, 37 Low, 8 Informational, 2 Optimization)
slither contracts/vendor/uRWA20/uRWA20.sol (solc 0.8.29) -> 1 temuan (0 High, 0 Medium, 0 Low, 1 Informational, 0 Optimization)

node --import tsx scripts/classify-slither.ts
-> Wrote 140 classified findings to results/slither/slither-findings-classification.csv

node --import tsx scripts/generate-notebooklm-docs.ts
-> Refreshed 9 NotebookLM docs (21 SHA256 checksums in results/)
```

## Sesi 6A - Pelengkap Data Gas (`t6a-gas`)

```
npx hardhat test nodejs test/gas/gas-supplement.test.ts --gas-stats-json results/supplement/hardhat-gas-stats-supplement.json
-> Exit code 0
-> 12 passing (43410ms)
-> Wrote 930 rows to results/supplement/gas-raw-supplement.csv

node --import tsx scripts/aggregate-gas-supplement.ts
-> Wrote 93 summary rows to results/supplement/gas-summary-supplement.csv
-> Non-deterministic groups: 0

SHA256 verification against results/supplement/checksums-before.txt
-> Changed existing result files: 0
```

## Sesi 6B - Pelengkap Keamanan & Ekspor Ulang (`t6-supplement`)

```
node --import tsx --test test/invariants/property-fuzz-256.test.ts
-> Exit code 0
-> 12 rows written to results/supplement/property-fuzz-256.csv (256 runs per invariant, seed=20261213; ERC-1400 freeze = NA_NATIVE)

Slither 0.11.6 Scope 2 (7 core compliance files, node_modules filtered)
-> ERC-3643 (Token, IdentityRegistry, ModularCompliance, CountryAllowModule): 173 findings
-> ERC-1400 (ERC1400, ERC1400TokensValidator): 76 findings
-> ERC-7943 (uRWA20): 1 finding
-> Wrote 250 classified findings to results/supplement/slither/slither-scope2-classification.csv
```
