# 08 - Deviasi & Keterbatasan Eksperimen

Sumber: `logs/05-deviations.md` (commit `c1ec09c`).

# 05 - Deviations and Limitations Log

| ID | Tanggal | Deviasi / Keterbatasan | Dampak & Mitigasi |
|---|---|---|---|
| DEV-01 | 2026-12-13 | File `AGENTS.md` tidak ada di root workspace; hanya `PROMPT (6).md` yang tersedia. | Semua langkah dieksekusi mengikuti `PROMPT (6).md` secara ketat dengan prinsip konservatif (tidak mengubah kode pihak ketiga di `lib/`, tidak mengklaim "aman" atau "memenuhi POJK", tidak menyimpulkan standar "lebih baik"). |
| DEV-02 | 2026-12-13 | Dua versi compiler `solc` digunakan dalam satu build profile (`0.8.17` untuk T-REX/ONCHAINID/ERC-1400/Baseline dan `0.8.29` khusus untuk `uRWA20`). | Diperlukan karena `uRWA20.sol` memakai `pragma solidity ^0.8.29;` dan OpenZeppelin v5, sedangkan T-REX 4.1.3 memakai `0.8.17` dan OpenZeppelin v4. Semua perbandingan gas wajib mencantumkan kolom `solc_version`. |
| DEV-03 | 2026-12-13 | `uRWA20.sol` (ERC-7943) merupakan implementasi contoh yang di-vendor ke `contracts/vendor/uRWA20/` dengan penyesuaian prefix import ke alias `@openzeppelin-v5/contracts/`. | Kode asli di `lib/ethereum-ERC` tidak diubah. Logika kontrak `uRWA20.sol` identik byte-per-byte selain prefix path import OpenZeppelin. |
| DEV-04 | 2026-12-13 | `ConsenSys/UniversalToken` commit `54320c6` sudah tidak aktif dirawat dan tidak memiliki fungsi `controllerTransfer`/`controllerRedeem` terpisah dengan nama ERC-1644 asli; forced transfer oleh controller dilakukan melalui `operatorTransferByPartition`. | Dicatat eksplisit pada matriks pemetaan operasi di `docs/scenario.md` dan `docs/notebooklm/08-deviations-and-limitations.md`. |
| DEV-05 | 2026-12-13 | ERC-1400 tidak memiliki satu implementasi referensi tunggal resmi yang diadopsi secara universal. | Penelitian ini menggunakan `ConsenSys/UniversalToken` @ `54320c6` sebagai representasi ERC-1400. |
| DEV-06 | 2026-12-13 | Slither dan Echidna belum terpasang di lingkungan Windows saat Tahap 1. | Status dicatat di `logs/03-environment.md` dan akan dievaluasi kembali pada Tahap 4. |
| DEV-07 | 2026-12-13 | Eksekusi dijalankan terus-menerus Tahap 1 s.d. Tahap 5 dalam satu sesi sesuai instruksi eksplisit pemilik repo. | Setiap tahap tetap di-commit dan diberi git tag terpisah (`t1-setup`, `t2-functional`, `t3-gas`, `t4-security`, `t5-export`). |

