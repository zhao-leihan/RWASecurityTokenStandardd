# 01 - Decision Log & Lisensi Dependensi

Sumber: `logs/01-decisions.md`, `logs/02-licenses.md` (commit `ece51b7`).

# 01 - Decision Log

## Tanggal: 2026-12-13

| ID | Keputusan | Pilihan | Alasan | Revisi |
|---|---|---|---|---|
| D-01 | Framework & Test Runner | Hardhat 3.25.0 + `@nomicfoundation/hardhat-toolbox-viem` 5.0.7 + Node.js native test runner | Sesuai Tahap 1 PROMPT (6).md; template TypeScript + viem + node-test-runner. | Tidak |
| D-02 | Submodule `lib/T-REX` | Tag `4.1.3` (`0fa344b761cf861bb9e8e1c8e472ba72815316c2`) | Dipin eksak sesuai spesifikasi prompt. | Tidak |
| D-03 | Submodule `lib/ONCHAINID` | Tag `2.2.1` (`a483cda6821e3883497972d36d0c4c1e1693e483`) | Dipin eksak sesuai spesifikasi prompt. | Tidak |
| D-04 | Submodule `lib/UniversalToken` | Commit `54320c6f7a8ee1fd7fcb19073e9c122e1e8f96f9` | Dipin eksak sesuai spesifikasi prompt. Mengimplementasikan ERC-1410, ERC-1594, ERC-1643, dan subset ERC-1644 (forced transfer via `operatorTransferByPartition` untuk controller). | Tidak |
| D-05 | Submodule `lib/ethereum-ERC` | Commit `dbd48a203a4df65d9c070e558cbdc27a30c6a994` (`--depth 1`) | Sumber `assets/erc-7943/contracts/uRWA20.sol`. | Tidak |
| D-06 | Versi OpenZeppelin | `@openzeppelin/contracts@4.8.3`, `@openzeppelin/contracts-upgradeable@4.8.3`, `@onchain-id/solidity@2.2.1`, alias `@openzeppelin-v5/contracts` -> `@openzeppelin/contracts@5.2.0` | Mengikuti `package.json` T-REX 4.1.3 (`^4.8.3`) untuk OZ v4; OZ v5 alias khusus untuk uRWA20 yang membutuhkan `AccessControlEnumerable` di `access/extensions/`. | Tidak |
| D-07 | Strategi Kompilasi Ganda | `solc 0.8.17` (optimizer=true, runs=200, evm=london) untuk T-REX, ONCHAINID, ERC-1400, Baseline A/B; override `solc 0.8.29` (optimizer=true, runs=200, evm=cancun) untuk `contracts/vendor/uRWA20/` | T-REX 4.1.3 memakai `0.8.17` di `hardhat.config.ts` resminya. `uRWA20.sol` memakai `pragma solidity ^0.8.29;`. | Revisi dari array 2 compiler (yang membuat Hardhat memilih 0.8.29 untuk semua `^0.8.17`) menjadi 1 default compiler `0.8.17` + override `0.8.29` khusus uRWA20. |
| D-08 | Vendoring uRWA20 | Salin `uRWA20.sol` dan `IERC7943.sol` ke `contracts/vendor/uRWA20/`, ubah prefix import `@openzeppelin/contracts/` ke `@openzeppelin-v5/contracts/` | Menghindari perubahan pada submodule pihak ketiga `lib/ethereum-ERC` serta mengatasi konflik versi OZ v4 vs OZ v5 di Hardhat 3. | Tidak |
| D-09 | Pemuatan Kontrak dari `lib/` | Re-export via `contracts/pinned/*.sol` + loader `scripts/lib/artifacts.ts` yang membaca `artifacts/build-info/*.output.json` | Hardhat 3 tidak menulis artifact individual untuk file di luar `contracts/`, tetapi menghasilkan bytecode dan ABI lengkap tanpa modifikasi di `artifacts/build-info/`. | Tidak |
| D-10 | Baseline ERC-20 | `BaselineERC20A.sol` (tanpa access control pada `mint`) dan `BaselineERC20B.sol` (`Ownable` pada `mint`) | Pembanding gas dan ukuran bytecode minimal pada `solc 0.8.17` + OZ `4.8.3`. | Tidak |
| D-11 | Ketidakhadiran `AGENTS.md` | Mengikuti instruksi di `PROMPT (6).md` secara langsung dan mencatat deviasi ini di `logs/05-deviations.md` | File `AGENTS.md` tidak ada di root workspace saat eksekusi dimulai. | Tidak |


---

# 02 - Licenses & Pinned Dependencies

| Dependensi | Sumber | Tag / Commit | Lisensi | Catatan |
|---|---|---|---|---|
| `lib/T-REX` | https://github.com/TokenySolutions/T-REX.git | `4.1.3` (`0fa344b761cf861bb9e8e1c8e472ba72815316c2`) | GPL-3.0 | Terbaca langsung dari `lib/T-REX/LICENSE.md` |
| `lib/ONCHAINID` | https://github.com/onchain-id/solidity.git | `2.2.1` (`a483cda6821e3883497972d36d0c4c1e1693e483`) | ISC | Terbaca dari `lib/ONCHAINID/package.json` |
| `lib/UniversalToken` | https://github.com/Consensys/UniversalToken.git | `54320c6f7a8ee1fd7fcb19073e9c122e1e8f96f9` | Apache-2.0 | Terbaca dari `package.json` (`Apache`) & SPDX header `ERC1400.sol` (`Apache-2.0`) |
| `lib/ethereum-ERC` | https://github.com/ethereum/ERCs.git | `dbd48a203a4df65d9c070e558cbdc27a30c6a994` | MIT (uRWA20.sol) / CC0-1.0 (ERC specs) | Terbaca dari SPDX header `uRWA20.sol` (`MIT`) |
| `@openzeppelin/contracts` | npm | `4.8.3` | MIT | Eksak di `package.json` |
| `@openzeppelin/contracts-upgradeable` | npm | `4.8.3` | MIT | Eksak di `package.json` |
| `@onchain-id/solidity` | npm | `2.2.1` | ISC | Eksak di `package.json` |
| `@openzeppelin-v5/contracts` | npm alias (`@openzeppelin/contracts`) | `5.2.0` | MIT | Khusus `contracts/vendor/uRWA20/` |
| `hardhat` | npm | `3.25.0` | MIT | Eksak di `package.json` |
| `@nomicfoundation/hardhat-toolbox-viem` | npm | `5.0.7` | MIT | Eksak di `package.json` |
| `viem` | npm | `2.47.6` | MIT | Eksak di `package.json` |

