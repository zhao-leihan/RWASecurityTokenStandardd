# Ringkasan Temuan Slither 0.11.6

- **Metode**: `slither . --compile-force-framework hardhat` gagal pada `crytic-compile` (lihat `results/slither/slither-hardhat3-test.txt` — `Unknown file: @openzeppelin\contracts\access\extensions\AccessControlEnumerable.sol` akibat alias OZ v5 di Hardhat 3).
- **Fallback yang berhasil**: Slither dijalankan langsung pada kontrak utama tiap standar dengan `solc` yang dipin (`0.8.17` untuk `Token.sol` & `ERC1400.sol`; `0.8.29` untuk `uRWA20.sol`) dan `--solc-remaps` tanpa mengubah kode pihak ketiga.

## Jumlah Temuan per Standar & Impact

| Standar | File Target | solc | Total | High | Medium | Low | Informational | Optimization |
|---|---|---|---:|---:|---:|---:|---:|---:|
| ERC-3643 | `lib/T-REX/contracts/token/Token.sol` | `0.8.17` | 87 | 0 | 3 | 15 | 69 | 0 |
| ERC-1400 | `lib/UniversalToken/contracts/ERC1400.sol` | `0.8.17` | 52 | 0 | 5 | 37 | 8 | 2 |
| ERC-7943 | `contracts/vendor/uRWA20/uRWA20.sol` | `0.8.29` | 1 | 0 | 0 | 0 | 1 | 0 |
