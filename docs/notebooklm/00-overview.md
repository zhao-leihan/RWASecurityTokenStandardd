# 00 - Ringkasan Eksekutif & Checksum Hasil

- **Tanggal eksekusi**: 2026-12-13
- **Commit referensi data (`t4-security`)**: `2b58d82`
- **Tujuan**: Dokumentasi mandiri hasil benchmark tiga standar token sekuritas RWA (**ERC-3643**, **ERC-1400**, **ERC-7943**) dan dua baseline ERC-20 (**Baseline-ERC20A**, **Baseline-ERC20B**) pada skenario obligasi korporasi.

> Catatan netralitas: Dokumen ini menyajikan data faktual tanpa menyatakan satu standar lebih baik dari lainnya, dan bukan merupakan klaim "aman" atau "memenuhi POJK".

## Ringkasan Tahap

| Tahap | Tag | Status | Ringkasan Output |
|---|---|---|---|
| Tahap 1 | `t1-setup` | Selesai | Setup Hardhat 3, 4 submodule terpin, kompilasi profil `benchmark` (`solc 0.8.17` & `0.8.29`), `results/bytecode-size.csv` (23 kontrak) |
| Tahap 2 | `t2-functional` | Selesai | 3 adapter TypeScript, uji kepatuhan fungsional 3/3 PASS, `results/functional/functional-matrix.csv` (36 baris), `docs/scenario.md` |
| Tahap 3 | `t3-gas` | Selesai | Benchmark gas 10 repetisi/kombinasi, `results/gas/gas-raw.csv` (360 baris), `results/gas/gas-summary.csv` (36 kelompok, 0 non-deterministik), cross-check `--gas-stats-json` |
| Tahap 4 | `t4-security` | Selesai | Status Slither, 4 Solidity fuzz tests (256 runs/tes) + 12 baris seeded property fuzz, `results/privileged-inventory.csv`, `results/audit-references.md`, `results/compliance/compliance-matrix.csv` |
| Tahap 5 | `t5-export` | Selesai | Ekspor dokumen mandiri awal di `docs/notebooklm/` + SHA256 checksum otomatis |
| Sesi 6A | `t6a-gas` | Selesai | Pelengkap data gas (`results/supplement/gas-raw-supplement.csv`, 930 baris: `N=1,10,100`, `B=1,10,50,100`, `K=1,3`, `M=0,1,3`, `P=1,3`, kontrol toolchain T2, percobaan revert `A4`), `docs/measurement-definitions.md`, `results/supplement/bytecode-size-supplement.csv` |
| Sesi 6B | `t6-supplement` | Selesai | Property fuzz lintas 3 standar 256 runs (`property-fuzz-256.csv`), Slither Scope 2 (`250` temuan pada jalur kepatuhan inti), ekspor ulang 11 dokumen NotebookLM |

## Perubahan sejak `t5-export`
- **Tidak ada** file hasil lama (21 file pra-6A di `results/`) yang diubah atau dihapus (terverifikasi via `results/supplement/checksums-before.txt`: 0 berubah).
- Seluruh data baru ditambahkan di `results/supplement/`:
  - `results/supplement/gas-raw-supplement.csv` (930 baris) & `gas-summary-supplement.csv` (93 kelompok, 0 non-deterministik)
  - `results/supplement/bytecode-size-supplement.csv` (3 kontrak tambahan: `SupplyLimitModule`, `BaselineERC20A_T2`, `BaselineERC20B_T2`)
  - `results/supplement/property-fuzz-256.csv` (12 baris, 256 runs per invarian, `seed=20261213`)
  - `results/supplement/slither/slither-scope2-summary.md` & `slither-scope2-classification.csv` (250 temuan)
  - `results/supplement/commit-diff.txt` (verifikasi 3-arah commit `946b7b8`, `fa74b02`, `ece51b7`, `692f912`)

## Daftar Ukuran Bytecode Tambahan (`results/supplement/bytecode-size-supplement.csv`, commit `2b58d82`)

| contract_name | source_name | solc_version | creation_bytecode_bytes | deployed_bytecode_bytes | eip170_limit_bytes | pct_of_limit |
| --- | --- | --- | --- | --- | --- | --- |
| SupplyLimitModule | project/lib/T-REX/contracts/compliance/modular/modules/SupplyLimitModule.sol | 0.8.17 | 2234 | 2202 | 24576 | 8.96 |
| BaselineERC20A_T2 | project/contracts/benchmark/toolchain-control/BaselineERC20A_T2.sol | 0.8.29 | 2534 | 1862 | 24576 | 7.58 |
| BaselineERC20B_T2 | project/contracts/benchmark/toolchain-control/BaselineERC20B_T2.sol | 0.8.29 | 2987 | 2178 | 24576 | 8.86 |

## Daftar Ukuran Bytecode (`results/bytecode-size.csv`, commit `2b58d82`)

| contract_name | source_name | solc_version | creation_bytecode_bytes | deployed_bytecode_bytes | eip170_limit_bytes | pct_of_limit |
| --- | --- | --- | --- | --- | --- | --- |
| BaselineERC20A | project/contracts/benchmark/BaselineERC20A.sol | 0.8.17 | 3127 | 2367 | 24576 | 9.63 |
| BaselineERC20B | project/contracts/benchmark/BaselineERC20B.sol | 0.8.17 | 3679 | 2807 | 24576 | 11.42 |
| Token | project/lib/T-REX/contracts/token/Token.sol | 0.8.17 | 14287 | 14245 | 24576 | 57.96 |
| IdentityRegistry | project/lib/T-REX/contracts/registry/implementation/IdentityRegistry.sol | 0.8.17 | 6942 | 6910 | 24576 | 28.12 |
| IdentityRegistryStorage | project/lib/T-REX/contracts/registry/implementation/IdentityRegistryStorage.sol | 0.8.17 | 4566 | 4534 | 24576 | 18.45 |
| ClaimTopicsRegistry | project/lib/T-REX/contracts/registry/implementation/ClaimTopicsRegistry.sol | 0.8.17 | 2019 | 1987 | 24576 | 8.09 |
| TrustedIssuersRegistry | project/lib/T-REX/contracts/registry/implementation/TrustedIssuersRegistry.sol | 0.8.17 | 5233 | 5201 | 24576 | 21.16 |
| ModularCompliance | project/lib/T-REX/contracts/compliance/modular/ModularCompliance.sol | 0.8.17 | 5651 | 5619 | 24576 | 22.86 |
| CountryAllowModule | project/lib/T-REX/contracts/compliance/modular/modules/CountryAllowModule.sol | 0.8.17 | 3520 | 3488 | 24576 | 14.19 |
| CountryRestrictModule | project/lib/T-REX/contracts/compliance/modular/modules/CountryRestrictModule.sol | 0.8.17 | 4093 | 4061 | 24576 | 16.52 |
| TokenProxy | project/lib/T-REX/contracts/proxy/TokenProxy.sol | 0.8.17 | 3333 | 1604 | 24576 | 6.53 |
| IdentityRegistryProxy | project/lib/T-REX/contracts/proxy/IdentityRegistryProxy.sol | 0.8.17 | 2495 | 1604 | 24576 | 6.53 |
| IdentityRegistryStorageProxy | project/lib/T-REX/contracts/proxy/IdentityRegistryStorageProxy.sol | 0.8.17 | 2300 | 1604 | 24576 | 6.53 |
| ClaimTopicsRegistryProxy | project/lib/T-REX/contracts/proxy/ClaimTopicsRegistryProxy.sol | 0.8.17 | 2300 | 1604 | 24576 | 6.53 |
| TrustedIssuersRegistryProxy | project/lib/T-REX/contracts/proxy/TrustedIssuersRegistryProxy.sol | 0.8.17 | 2300 | 1604 | 24576 | 6.53 |
| ModularComplianceProxy | project/lib/T-REX/contracts/proxy/ModularComplianceProxy.sol | 0.8.17 | 2300 | 1604 | 24576 | 6.53 |
| TREXImplementationAuthority | project/lib/T-REX/contracts/proxy/authority/TREXImplementationAuthority.sol | 0.8.17 | 9462 | 8995 | 24576 | 36.60 |
| Identity | project/lib/ONCHAINID/contracts/Identity.sol | 0.8.17 | 10818 | 10053 | 24576 | 40.91 |
| ClaimIssuer | project/lib/ONCHAINID/contracts/ClaimIssuer.sol | 0.8.17 | 12428 | 11687 | 24576 | 47.55 |
| ERC1400 | project/lib/UniversalToken/contracts/ERC1400.sol | 0.8.17 | 20810 | 17751 | 24576 | 72.23 |
| ERC1400TokensValidator | project/lib/UniversalToken/contracts/extensions/tokenExtensions/ERC1400TokensValidator.sol | 0.8.17 | 21925 | 21681 | 24576 | 88.22 |
| ERC1400TokensChecker | project/lib/UniversalToken/contracts/extensions/tokenExtensions/ERC1400TokensChecker.sol | 0.8.17 | 3410 | 3177 | 24576 | 12.93 |
| uRWA20 | project/contracts/vendor/uRWA20/uRWA20.sol | 0.8.29 | 7567 | 6325 | 24576 | 25.74 |

## Checksum SHA256 Seluruh File di `results/`

| File | SHA256 |
|---|---|
| `results/audit-references.md` | `025103080ad02533adcb8189a3f341e2b4adbf5dd549a6c7c5a3c1993e7249de` |
| `results/bytecode-size.csv` | `2f03cbcb8c0ce9452d47529fb1391ba2e16cbf93729f1ea15eff70aa8dad44b0` |
| `results/compliance/compliance-matrix.csv` | `e441d71013d0205a6f3c055c3736ece24e2fdd90337a4436345c1672a410ddf3` |
| `results/functional/functional-matrix.csv` | `78f68cb20d285cbd550e2451a04abefb47a89144233df55f4e0b8586e91d3827` |
| `results/gas/gas-raw.csv` | `12cc911a5e143cda61f328bbff0e4be971e2498dc067345bc9767bc886492098` |
| `results/gas/gas-summary.csv` | `8e57dd02e9c4bb0ef36055e86165cb1e76dfa07a3346cb4464c30715e60d93d8` |
| `results/gas/hardhat-gas-stats.json` | `c6a0bb450ce0567673fbd733a50e1d0ffc883d2e2f87820b6a9b461a6c8d7851` |
| `results/invariants/property-fuzz-output.txt` | `1756f6b52aa95ed84aa21f38c9ac62b640edba1c5d71883d82df8d1c50c52996` |
| `results/invariants/property-fuzz-results.csv` | `d59212c455c50157a9796b1a5e487d9192d5f8f1490e0353bb78a9e01f4c920e` |
| `results/invariants/solidity-fuzz-output.txt` | `9f378ea07bba5d3ad629cdab854a94b877eaa9b80521c745cc040796e65dd920` |
| `results/privileged-inventory.csv` | `506f9ff693da964587a2fe6da5a881fc0d3fddb76335e0194edb82a615d9cc39` |
| `results/slither/erc1400.json` | `daaa3309d06ccc8d7262c357540dc041f7f90af4b61be31138619efda923c5b6` |
| `results/slither/erc1400.txt` | `13ecafa60f8f1b583340a2d64e49455ef3922254a1219548733f78f5722506fc` |
| `results/slither/erc3643.json` | `135bf8eb77c9d0c11d972c1c8bd6e2cfb8d7e1a55cb9172de6c216c9f857f85f` |
| `results/slither/erc3643.txt` | `48c576eff49dfa2f9d081313693d2cfde0bbd6283e86454643a5b5c23911743b` |
| `results/slither/erc7943.json` | `46c71475c6736c217cbccd824fc39c59e8decc10f60fac3e619b259c6a7faff4` |
| `results/slither/erc7943.txt` | `ab4a45338364ab575e9ae7acfba8cb58007ce2f873176bf1700d0d822617e507` |
| `results/slither/slither-findings-classification.csv` | `0d1103597e87b2592c47ce57f02c1153fb3d33519791a87fbd8ac3f946608835` |
| `results/slither/slither-hardhat3-test.txt` | `98899f93f6b56975abb56c96f1516691f084b2eb29a28f80dfe4d66202215b66` |
| `results/slither/slither-status.txt` | `65f790e17efd8dc9a96152d4850304d75f2bd1a5dd85978e069935eb2f87f36e` |
| `results/slither/slither-summary.md` | `2d4d1f5ea8f03c2e43498637a68e30d529c0606ae07fe059ca6fb7b97a12227b` |
| `results/supplement/bytecode-size-supplement.csv` | `e901d52a3b1e1bb2574d138966d87fab16dd1f8ff29382b9fe37fc19e981261a` |
| `results/supplement/checksums-before.txt` | `3a0a3300fb90b6d7b23151fc02d58c5abc2e6de9912811ce142f4b61657e7a97` |
| `results/supplement/commit-diff.txt` | `46fa191a8561b29b47e667bb20f3fb8239cb191295527669240bbe6cdcda2108` |
| `results/supplement/gas-raw-supplement.csv` | `fa7884dca6ec21de47c90587ed948f01c909a2aef119b4c4bb4ca6e04752c3a5` |
| `results/supplement/gas-summary-supplement.csv` | `2d5856c1aea0c65be0395b1608ac105c1d165250eb2133ad3bd48259ba66c3cf` |
| `results/supplement/hardhat-gas-stats-supplement.json` | `75dece59fd312c0c348741a1036d3f8c9f3fbdd4371dda416b8c234a3c017204` |
| `results/supplement/property-fuzz-256-output.txt` | `a8d53a6fb4d9c62688a9bf270ae17cca1b180f5c514e62968a38437a760964ad` |
| `results/supplement/property-fuzz-256.csv` | `5f402d865c49b44a5a3474fb5100afa66a87f535d53ef71463efb9430a9d0988` |
| `results/supplement/slither/erc1400-ERC1400.json` | `8e756e6a934168ddc4ffd90d70b70a816631c0104365c70b348375210263af1d` |
| `results/supplement/slither/erc1400-ERC1400.txt` | `669e6425ae9dcac4e90feb63ca4e8b221c9c47262dcfc8248984532e771438a2` |
| `results/supplement/slither/erc1400-ERC1400TokensValidator.json` | `e52cd1098d1288cce91e3250579a099a696a9f4e0e62b9db49ac054b73890323` |
| `results/supplement/slither/erc1400-ERC1400TokensValidator.txt` | `a1d70560297b3fa216f574b96a5451894e7d7a33bb4c462bd9754a25a62b554d` |
| `results/supplement/slither/erc3643-CountryAllowModule.json` | `8e44ffe96554decb7c9290cda14f7336b70518b86c48de36c725d857c0d330b9` |
| `results/supplement/slither/erc3643-CountryAllowModule.txt` | `3557198d6227b6d6f676c042c27f777a9aca1257d88f097a2f83f73e79e47ae0` |
| `results/supplement/slither/erc3643-IdentityRegistry.json` | `62e12e5b617010bcd392075e4cda8c05aaecf4ce92e027de9695da2b9ef44311` |
| `results/supplement/slither/erc3643-IdentityRegistry.txt` | `e4800ab39cf1f69b0be71dab6f65ca93af09475294bb0f48b45e2e3b4a00d3ee` |
| `results/supplement/slither/erc3643-ModularCompliance.json` | `7e1e3e0a483380f46f0a62ec808c8966741e97a025fe07fdbe409ad00c7bee3b` |
| `results/supplement/slither/erc3643-ModularCompliance.txt` | `1e617bf34fc7899ffa4444caa101fc3a8e7d9fea1cdad6ec9fa2e7de6a08d0f4` |
| `results/supplement/slither/erc3643-Token.json` | `135bf8eb77c9d0c11d972c1c8bd6e2cfb8d7e1a55cb9172de6c216c9f857f85f` |
| `results/supplement/slither/erc3643-Token.txt` | `119d928e9277b70979cb93a1fb7ff26c84561a2881659390dedf68f1aa31e438` |
| `results/supplement/slither/erc7943-uRWA20.json` | `46c71475c6736c217cbccd824fc39c59e8decc10f60fac3e619b259c6a7faff4` |
| `results/supplement/slither/erc7943-uRWA20.txt` | `9ccd4c0dec1af1d6c1554571b1a3e9c24d16c364456db96d76e1b2bfc4d3fde4` |
| `results/supplement/slither/slither-scope2-classification.csv` | `bad7188439a4b7e97e740cf619d82f971e17f9ae140c57236f86797ceb318672` |
| `results/supplement/slither/slither-scope2-summary.md` | `71d9e5c03af56cbbba7be868b138fed375664c8dc16f111e19fd1680b1606f34` |
