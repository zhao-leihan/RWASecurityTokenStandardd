# Rujukan Audit Publik

> **Penafian penting**: Daftar ini hanya memuat rujukan yang benar-benar diperiksa melalui pencarian web pada tanggal 2026-12-13. Hasil eksperimen dan daftar ini **bukan** klaim bahwa suatu standar "aman" atau "memenuhi POJK".

## 1. ERC-3643 (T-REX `4.1.3` / seri `4.x`)
- **Sumber**: [TokenySolutions/T-REX GitHub Repository](https://github.com/TokenySolutions/T-REX)
- **Temuan publik yang terverifikasi**: Changelog resmi T-REX mencatat bahwa versi `4.0.0` diaudit oleh **Hacken**. Versi `4.1.3` yang digunakan dalam eksperimen ini adalah rilis patch/minor di atas seri `4.0.x` (commit `0fa344b761cf861bb9e8e1c8e472ba72815316c2`).
- **Catatan cakupan**: Perubahan pasca-`4.0.0` hingga `4.1.3` perlu diperiksa terpisah jika dipakai di lingkungan produksi.

## 2. ERC-1400 (`ConsenSys/UniversalToken` @ `54320c6`)
- **Sumber**: [Consensys/UniversalToken GitHub Repository](https://github.com/Consensys/UniversalToken)
- **Status pemeliharaan**: Repositori resmi `Consensys/UniversalToken` telah **diarsipkan (read-only)** oleh ConsenSys.
- **Peringatan eksplisit dalam kode**: Baris 2–5 `lib/UniversalToken/contracts/ERC1400.sol` dan `ERC1400TokensValidator.sol` tertulis: *"This code has not been reviewed. Do not use or deploy this code before reviewing it personally first."*
- **Catatan audit**: Tidak ada laporan audit tunggal khusus untuk commit `54320c6` yang diacu secara resmi di repo tersebut; audit terkait yang ditemukan bersifat pada platform/implementasi turunan terpisah (mis. evaluasi ERC-1400-adjacent oleh ConsenSys Diligence).

## 3. ERC-7943 (`uRWA20` @ `ethereum/ERCs` `dbd48a2`)
- **Sumber**: Submodule `lib/ethereum-ERC` (`assets/erc-7943/contracts/uRWA20.sol`)
- **Status audit**: `uRWA20.sol` merupakan **implementasi contoh (reference example)** di dalam repositori proposal ERC (`ethereum/ERCs`), **bukan** kode produksi teraudit.
- **Catatan**: Tidak ada laporan audit pihak ketiga independen yang diklaim untuk `uRWA20.sol` pada commit `dbd48a2`.
