# Ringkasan Temuan Slither 0.11.6 — Cakupan 2 (Jalur Kepatuhan Inti)

- **Metode**: fallback langsung pada masing-masing berkas sumber dengan `solc` terpin dan `--solc-remaps`, menyaring path `node_modules` (OpenZeppelin / dependensi pustaka).
- **Peringatan validitas**: jumlah temuan **tetap bergantung pada ukuran, jumlah berkas, dan kompleksitas kode** yang dianalisis. Angka di bawah ini **tidak boleh dibandingkan langsung** sebagai ukuran bahwa satu standar "lebih aman" daripada standar lainnya.

## Ringkasan per Standar

| Standar | Kumpulan Berkas | Total | High | Medium | Low | Informational | Optimization |
|---|---|---:|---:|---:|---:|---:|---:|
| ERC-3643 | `Token.sol`, `IdentityRegistry.sol`, `ModularCompliance.sol`, `CountryAllowModule.sol` | 173 | 0 | 6 | 30 | 137 | 0 |
| ERC-1400 | `ERC1400.sol`, `ERC1400TokensValidator.sol` | 76 | 0 | 8 | 45 | 21 | 2 |
| ERC-7943 | `uRWA20.sol` | 1 | 0 | 0 | 0 | 1 | 0 |

## Rincian per Berkas

| Standar | Berkas | solc | Total | High | Medium | Low | Informational | Optimization |
|---|---|---|---:|---:|---:|---:|---:|---:|
| ERC-3643 | `lib/T-REX/contracts/token/Token.sol` | `0.8.17` | 87 | 0 | 3 | 15 | 69 | 0 |
| ERC-3643 | `lib/T-REX/contracts/registry/implementation/IdentityRegistry.sol` | `0.8.17` | 34 | 0 | 1 | 8 | 25 | 0 |
| ERC-3643 | `lib/T-REX/contracts/compliance/modular/ModularCompliance.sol` | `0.8.17` | 33 | 0 | 2 | 7 | 24 | 0 |
| ERC-3643 | `lib/T-REX/contracts/compliance/modular/modules/CountryAllowModule.sol` | `0.8.17` | 19 | 0 | 0 | 0 | 19 | 0 |
| ERC-1400 | `lib/UniversalToken/contracts/ERC1400.sol` | `0.8.17` | 52 | 0 | 5 | 37 | 8 | 2 |
| ERC-1400 | `lib/UniversalToken/contracts/extensions/tokenExtensions/ERC1400TokensValidator.sol` | `0.8.17` | 24 | 0 | 3 | 8 | 13 | 0 |
| ERC-7943 | `contracts/vendor/uRWA20/uRWA20.sol` | `0.8.29` | 1 | 0 | 0 | 0 | 1 | 0 |
