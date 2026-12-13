# 10 - Definisi Pengukuran, Kontrol Toolchain & Klarifikasi Ruang Lingkup

Sumber: `docs/measurement-definitions.md` (commit `2b58d82`).

# Definisi Pengukuran, Kontrol Toolchain, dan Klarifikasi Ruang Lingkup

Dokumen ini melengkapi `t5-export` sesuai **Sesi 6A (A1, A3)** dan **Sesi 6B (B1)** pada `PROMPT-LENGKAPI.md`.

---

## 1. Definisi Kolom & Reset State pada `results/gas/gas-raw.csv`

Dasar kode: `test/gas/gas-benchmark.test.ts`.

- **`state_size`**: jumlah investor terdaftar (`onboardInvestor`) **di dalam sistem token** sebelum operasi tersebut diukur.
  - `state_size = 0`:
    - Pada `Baseline-ERC20A` dan `Baseline-ERC20B`: tidak ada mekanisme pendaftaran investor (semua baris baseline memakai `state_size = 0`).
    - Pada `ERC-3643`, `ERC-1400`, dan `ERC-7943`: dipakai untuk baris `deploy` (sebelum ada investor terdaftar) dan baris `onboardInvestor` pertama (`inv1`, saat 0 investor terdaftar).
  - `state_size = 5`:
    - Setelah 5 investor (`wallets[1]` s.d. `wallets[5]`) didaftarkan lewat `adapter.onboardInvestor(...)`, seluruh operasi lanjutan (`mint`, `transfer_eligible`, `transfer_ineligible_revert`, `batchTransfer`, `freeze`, `unfreeze`, `forceTransfer`, `recoverWallet`, `partitionTransfer`) dicatat dengan `state_size = 5`.
- **`param_variant`**: penanda deskriptif skenario parameter (contoh pada `t3-gas`: `full_system`, `single_investor`, `1000_tokens`, `cold_recipient`, `warm_recipient`, `3_recipients`, `partial_100`, `authorized_warm`, `with_onchainid_addkey`, `tranche_b_cold`, `reverted_no_receipt`). Pada data pelengkap (`results/supplement/gas-raw-supplement.csv`), digunakan format eksplisit seperti `investors=10`, `batch=50`, `claim_topics=3`, `compliance_modules=3`, `partitions=3`, dan `revert_fixed_gaslimit`.
- **`cold_or_warm`**:
  - `cold`: transaksi pertama ke slot penyimpanan penerima/target yang masih bernilai nol (mis. `transfer_eligible` pertama `inv1 -> inv2`, `deploy`, `onboardInvestor` pertama, `mint` pertama, `freeze` pertama).
  - `warm`: transaksi berikutnya ke slot penyimpanan penerima/target yang sudah bernilai non-nol pada state yang sama (mis. `transfer_eligible` kedua `inv1 -> inv2`, `unfreeze` setelah `freeze`, `forceTransfer` pada saldo non-nol).
- **Reset kondisi awal per pengulangan**:
  - Di dalam loop `for (let run = 1; run <= REPS; run++)`, setiap iterasi memanggil `const conn = await hre.network.connect();` pada awal blok `try` dan `await conn.close();` pada blok `finally`.
  - Setiap pengulangan berjalan pada instance jaringan simulasi Hardhat 3 EDR yang **baru dan terisolasi**, sehingga state blok, saldo, slot storage, dan nonce selalu bersih dan identik antar-pengulangan.

---

## 2. Verifikasi Perbedaan Dua Commit (`946b7b8` vs `fa74b02`)

Perintah yang dijalankan:
```bash
git diff --stat 946b7b8 fa74b02 -- contracts test lib hardhat.config.ts package.json package-lock.json
```
Output tersimpan di: `results/supplement/commit-diff.txt` (**kosong / 0 baris**).

**Kesimpulan faktual:** **Tidak** ada perubahan apa pun pada `contracts/`, `test/`, `lib/`, `hardhat.config.ts`, `package.json`, maupun `package-lock.json` antara `946b7b8` dan `fa74b02`. Perbedaan keduanya hanya berupa penambahan dokumentasi (`README.md`, `docs/notebooklm/`) dan file `LICENSE`. Oleh karena itu, perbedaan `repo_commit` tersebut **tidak** memengaruhi hasil pengukuran gas.

---

## 3. Definisi Variasi Parameter Sesi 6A (`A2`)

- **A2a — Jumlah investor terdaftar (`N = 1, 10, 100`)**:
  - Berlaku untuk `ERC-3643`, `ERC-1400`, dan `ERC-7943` (nilai `N = 5` sudah ada di `results/gas/gas-raw.csv` dan tidak diulang).
  - Sebelum operasi diukur, `N` investor unik (alamat deterministik dari indeks `1..N`, menggunakan `impersonateAccount` atau alamat tujuan valid untuk `onboardInvestor`) didaftarkan terlebih dahulu sehingga `state_size = N`.
  - Khusus `onboardInvestor`: diukur saat menambahkan 1 investor baru (ke-`N+1`) ketika `N` investor sudah terdaftar.
  - Operasi yang diukur: `onboardInvestor`, `mint`, `transfer_eligible` (cold & warm), `freeze`/`unfreeze` (kecuali ERC-1400 `NA_NATIVE`), dan `forceTransfer`.
- **A2b — Ukuran batch (`B = 1, 10, 50, 100`)**:
  - Hanya `ERC-3643` (`Token.batchTransfer`); standar lain tidak memiliki fungsi batch native (`NA_NATIVE`).
  - Sebelum pengukuran, sejumlah `>= B` investor telah terdaftar dan pengirim memegang saldo cukup.
  - Batas gas blok jaringan simulasi default Hardhat EDR **tidak diubah**.
- **A2c — Jumlah *claim topic* wajib (`K = 1, 3`)**:
  - Hanya `ERC-3643`. Untuk `K = 3`, topik `1`, `2`, dan `3` ditambahkan ke `ClaimTopicsRegistry` dan `TrustedIssuersRegistry`, dan setiap `Identity` investor diberi 3 klaim valid yang ditandatangani `ClaimIssuer`.
  - Operasi: `onboardInvestor`, `mint`, `transfer_eligible` (cold).
- **A2d — Jumlah modul compliance (`M = 0, 1, 3`)**:
  - Hanya `ERC-3643` (`ModularCompliance`).
  - Modul yang dipilih dari `lib/T-REX` (`4.1.3`) yang sudah dikompilasi pada profil `benchmark`:
    1. `CountryAllowModule` (dikonfigurasi mengizinkan negara `360` agar transfer uji lolos)
    2. `CountryRestrictModule` (dikonfigurasi tidak memblokir negara `360` agar transfer uji lolos)
    3. `SupplyLimitModule` (dikonfigurasi `setSupplyLimit(1_000_000_000 ether)` agar mint & transfer uji lolos)
  - Untuk `M = 0`: tanpa modul. `M = 1`: `CountryAllowModule`. `M = 3`: ketiga modul di atas.
  - Operasi: `mint`, `transfer_eligible` (cold), `batchTransfer` (3 penerima).
- **A2e — Jumlah partisi (`P = 1, 3`)**:
  - Hanya `ERC-1400` (`UniversalToken` @ `54320c6`).
  - Partisi yang digunakan: `TRANCHE_A` (untuk `P = 1`), dan `TRANCHE_A`, `TRANCHE_B`, `TRANCHE_C` (untuk `P = 3`).
  - Untuk `P = 3`, holder pengirim di-mint saldo pada ketiga partisi terlebih dahulu sehingga memegang saldo di `P` partisi sebelum `issueByPartition` dan `transferByPartition` (cold & warm) diukur.

---

## 4. Perbedaan Kode Baseline T1 vs Kontrol Toolchain T2 (`A3`)

Tujuan: mengisolasi pengaruh kombinasi **`solc 0.8.29` (EVM `cancun`, optimizer `true`, runs `200`) + OpenZeppelin `5.2.0`** dibandingkan **`solc 0.8.17` (EVM `london`, optimizer `true`, runs `200`) + OpenZeppelin `4.8.3`**. Data ini **bukan** pembanding antar-standar RWA.

| Aspek | Baseline T1 (`contracts/benchmark/`) | Baseline T2 (`contracts/benchmark/toolchain-control/`) |
|---|---|---|
| Compiler / EVM | `solc 0.8.17` / `london` | `solc 0.8.29` / `cancun` |
| OpenZeppelin | `@openzeppelin/contracts@4.8.3` | `@openzeppelin-v5/contracts` (`5.2.0`) |
| `BaselineERC20A` vs `BaselineERC20A_T2` | Identik secara logika (`mint` tanpa access control) | Hanya perubahan `pragma` (`^0.8.29`) dan prefix import `@openzeppelin-v5/contracts/` |
| `BaselineERC20B` vs `BaselineERC20B_T2` | `Ownable` OZ v4 (tanpa argumen konstruktor; default `msg.sender`) | `Ownable(msg.sender)` sesuai kewajiban konstruktor `Ownable` di OZ v5; logika `mint` (`onlyOwner`) identik |

---

## 5. Klarifikasi Target Tes Fuzz Solidity (`B1`)

Berdasarkan inspeksi langsung `test/invariants/ComplianceInvariants.t.sol`:
- Baris 4: `import {uRWA20} from "../../contracts/vendor/uRWA20/uRWA20.sol";`
- Baris 19 (`_setup()`): `token = new uRWA20("Obligasi ID", "OBID", address(this));`
- Keempat fungsi fuzz (`testFuzz_TotalSupplyMatchesSum`, `testFuzz_MintToUnverifiedReverts`, `testFuzz_FrozenCannotTransfer`, `testFuzz_ForceTransferPreservesTotalSupply`) **hanya menguji kontrak `uRWA20` (standar ERC-7943)**.
- Pengujian invarian lintas ketiga standar (`ERC-3643`, `ERC-1400`, `ERC-7943`) dijalankan secara terpisah oleh skrip TypeScript `test/invariants/property-fuzz.test.ts` (diperluas menjadi 256 run per invarian pada Sesi 6B / `results/supplement/property-fuzz-256.csv`).

