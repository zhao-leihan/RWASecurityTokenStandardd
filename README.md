# RWA Security Token Standards Benchmark

Benchmark eksperimental komparatif untuk tiga standar token sekuritas RWA pada skenario obligasi korporasi:
- **ERC-3643 (T-REX 4.1.3 + ONCHAINID 2.2.1)**
- **ERC-1400 (ConsenSys UniversalToken @ `54320c6`)**
- **ERC-7943 (`uRWA20`, vendored dari `ethereum/ERCs`)**

Ditambah dua baseline ERC-20 (`BaselineERC20A` tanpa access control dan `BaselineERC20B` dengan `Ownable`).

## Prasyarat
- Node.js >= 22.13 (teruji pada `v22.22.1`)
- npm >= 10
- Git >= 2.40

## Menjalankan Ulang dari Nol
```bash
git clone --recurse-submodules <repo-url>
cd <repo-dir>
npm ci
npx hardhat --build-profile benchmark build
npm run sizes
```

## Perintah Pengujian
```bash
npm run test:functional
npm run test:gas
npm run gas:summary
```

## Struktur Folder
- `contracts/benchmark/` — baseline ERC-20 A dan B
- `contracts/pinned/` — re-export kontrak dari submodule `lib/`
- `contracts/vendor/uRWA20/` — salinan vendored `uRWA20.sol` & `IERC7943.sol` dengan alias OZ v5
- `lib/` — git submodules yang dipin ke commit/tag eksak
- `scripts/` — skrip ekstraksi ukuran bytecode, agregasi gas, dan audit
- `test/functional/` — uji kepatuhan fungsional + adapter per standar
- `test/gas/` — benchmark gas (10 pengulangan per kombinasi)
- `results/` — seluruh output CSV/JSON/teks hasil eksperimen
- `logs/` — decision log, lisensi, lingkungan, command log, deviasi
- `docs/notebooklm/` — ringkasan ekspor mandiri untuk NotebookLM
