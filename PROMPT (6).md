# PROMPT.md (versi ulang, 5 tahap)

## Cara pakai (untuk pemilik)

1. Buat folder repo BARU (kosong). Taruh `AGENTS.md` dan `PROMPT.md` di root.
2. Kirim ke agent, satu tahap per sesi:
   > Baca AGENTS.md. Kerjakan Tahap N di PROMPT.md. Ikuti aturan melapor di AGENTS.md bagian 5.
3. Setelah agent melapor, balas salah satu:
   - `setuju` (untuk memakai rekomendasinya)
   - `jelaskan lebih sederhana`
   - `apa risikonya kalau saya tolak?`
4. Kalau laporan masih membingungkan, salin laporannya ke chat dengan Claude untuk diterjemahkan.

Tidak ada tahap yang butuh kamu memahami kode. Tugasmu: setuju atau menolak, dan menjalankan perintah cek.

Ringkasan tahap:

| Tahap | Isi | Hasil |
|---|---|---|
| 1 | Setup + semua standar berhasil dikompilasi | tag `t1-setup` |
| 2 | Uji fungsional (apakah fitur kepatuhan bekerja) | tag `t2-functional` |
| 3 | Ukur gas | tag `t3-gas` |
| 4 | Keamanan + matriks kepatuhan | tag `t4-security` |
| 5 | Ekspor dokumen untuk NotebookLM | tag `t5-export` |

---

## TAHAP 1: Setup dan kompilasi semua standar

```
Baca AGENTS.md. Kerjakan Tahap 1. Mulai dari repo kosong.

TUJUAN: ketiga standar plus dua baseline berhasil dikompilasi pada satu build profile "benchmark", semua dependensi terpin, dan ukuran bytecode tercatat.

LANGKAH
1. Prasyarat: pastikan Node.js >= 22.13. Kalau tidak terpenuhi, laporkan (jangan memaksa instal).
2. Inisialisasi Hardhat 3 dengan template node-test-runner-viem. Gunakan perintah resmi; kalau flag berbeda, cek `npx hardhat --help`. Hapus contoh bawaan (Counter dan sejenisnya).
3. Buat struktur folder sesuai AGENTS.md bagian 8, dan lima file log di logs/.
4. Buat profil kompilasi "benchmark" sesuai bagian 3 AGENTS.md. Konfigurasi jaringan: simulasi lokal untuk benchmark; Sepolia dengan configVariable tanpa nilai (jangan isi kunci). Tidak ada konfigurasi mainnet.
5. Pasang dependensi sebagai git submodule di lib/, masing-masing dipin ke commit/tag yang diputuskan:
   - T-REX 4.1.3
   - ONCHAINID 2.2.1
   - UniversalToken pada commit 54320c6
   - ethereum/ERC (untuk uRWA20)
   Catat commit hash persis (`git -C lib/<nama> rev-parse HEAD`) dan lisensinya di logs/01 dan logs/02.
6. VERIFIKASI ERC-1400: di commit 54320c6, pastikan ada implementasi ERC-1410, 1594, 1643, dan 1644. Kalau tidak lengkap, berhenti dan laporkan dengan rekomendasi.
7. OpenZeppelin: pasang versi yang dibutuhkan tiap dependensi sebagai alias npm versi eksak. Cek package.json/lockfile T-REX untuk versi OpenZeppelin yang ditetapkan; ikuti itu bila ada.
8. Masalah remapping Hardhat 3: Hardhat memakai remappings.txt milik dependensi dan mengabaikan remapping di root. Untuk uRWA20 gunakan prosedur vendoring (AGENTS.md bagian 6). Untuk dependensi lain, selesaikan sendiri dengan cara yang tidak mengubah kode pihak ketiga; catat caranya.
9. Buat dua baseline ERC-20 di contracts/benchmark/: A (tanpa kontrol akses) dan B (dengan Ownable). Beri komentar jelas.
10. Kompilasi semuanya: `npx hardhat --build-profile benchmark build`. Untuk SETIAP standar, buktikan kompilasi memakai commit yang dipin (bukan HEAD lain): catat hash dari rev-parse di logs/04.
11. Kalau satu standar gagal dikompilasi: coba selesaikan dengan dua pendekatan berbeda yang tidak melanggar aturan emas. Hanya bertanya jika kedua gagal.
12. Buat scripts/ untuk menghasilkan results/bytecode-size.csv dari hasil kompilasi (jangan diketik manual).
13. Catat lingkungan (OS, Node, versi hardhat, plugin, solc yang terunduh) di logs/03. Cek apakah Slither dan Echidna terpasang; catat statusnya saja.
14. Tulis README: cara menjalankan ulang dari nol (`git clone --recurse-submodules`, `npm ci`, perintah build).
15. Commit dan beri tag t1-setup.

SELF-CHECK sebelum melapor: clone repo ke folder sementara, ikuti README apa adanya, pastikan build berhasil. Kalau gagal, perbaiki README atau repo, jangan melapor berhasil.
```

---

## TAHAP 2: Uji fungsional

```
Baca AGENTS.md. Kerjakan Tahap 2. Tahap 1 harus sudah bertag t1-setup.

TUJUAN: membuktikan fitur kepatuhan benar-benar bekerja di tiap standar pada skenario obligasi korporasi, dengan hasil PASS / FAIL / NA_NATIVE.

LANGKAH
1. Rancang antarmuka uji umum di sisi TypeScript (bukan kontrak referensi) untuk operasi: deploy, onboardInvestor, mint, transfer, batchTransfer, freeze, unfreeze, forceTransfer, recoverWallet, partitionTransfer. Satu adapter per standar. Operasi yang tidak didukung native mengembalikan NA_NATIVE (tanpa workaround).
2. Tulis uji di test/functional/ (TypeScript + viem + Node test runner):
   - transfer ke investor eligible berhasil
   - transfer ke pihak tidak eligible ditolak
   - freeze menghalangi transfer
   - forced transfer hanya oleh peran berwenang
   - recovery (bila tersedia)
   - transfer antar partisi (hanya standar yang mendukung)
3. Hasil tiap uji ditulis ke results/functional/functional-matrix.csv oleh skrip.
4. Tulis docs/scenario.md: pemetaan tiap operasi ke fungsi di tiap standar, dengan rujukan ke spesifikasi atau dokumentasi. Tandai pemetaan yang meragukan dengan (?).
5. Jangan mengukur gas di tahap ini.
6. Catat perintah dan output di logs/04. Commit dan beri tag t2-functional.

LAPORAN: sertakan tabel matriks fungsional ringkas (standar x operasi). Jelaskan dalam bahasa awam arti setiap FAIL dan NA_NATIVE. Berikan rekomendasi untuk setiap pemetaan yang meragukan.
```

---

## TAHAP 3: Ukur gas

```
Baca AGENTS.md. Kerjakan Tahap 3. Tahap 2 harus sudah bertag t2-functional dan disetujui pemilik.

TUJUAN: data gas yang seragam, bisa diulang, dan dicek silang.

LANGKAH
1. Tulis uji gas di test/gas/ (TypeScript + viem). Untuk SETIAP pengukuran: mulai dari state bersih yang identik antar-standar, kirim transaksi, tunggu receipt, catat gasUsed.
2. Operasi: deploy sistem, onboarding investor, mint, transfer eligible, transfer ke pihak tidak eligible (biaya revert; jika tidak ada receipt, jelaskan metode estimasi dan beri label), batch transfer, freeze/unfreeze, forced transfer, recovery, partisi (bila ada). Sertakan baseline A dan B untuk transfer dan mint.
3. Variasi parameter sesuai bagian 3 AGENTS.md. Pengulangan 10 kali per kombinasi. Jika 1000 investor tidak diminta, tidak perlu dijalankan.
4. Data mentah ke results/gas/gas-raw.csv dengan kolom: standard, operation, state_size, param_variant, run, gas_used, cold_or_warm, solc_version, repo_commit, timestamp.
5. Skrip agregasi di scripts/ menghitung median, min, max, simpangan baku ke results/gas/gas-summary.csv. Dilarang menghitung manual.
6. Pemeriksaan silang: jalankan tes dengan statistik gas bawaan Hardhat 3 (`--gas-stats` dan `--gas-stats-json`; cek nama flag di `--help`), bandingkan dengan gas-raw.csv, catat setiap selisih dan penyebabnya. Selisih yang tidak bisa dijelaskan dilaporkan apa adanya.
7. Periksa determinisme: untuk state identik, hasil 10 pengulangan harus sama. Jika tidak, laporkan sebagai anomali penting.
8. Catat semua run di logs/04. Commit dan beri tag t3-gas.

LAPORAN: tabel median gas per operasi per standar (angka dari gas-summary.csv). Jelaskan dalam bahasa awam pola yang terlihat tanpa menyimpulkan mana "lebih baik". Sebutkan anomali.
```

---

## TAHAP 4: Keamanan dan matriks kepatuhan

```
Baca AGENTS.md. Kerjakan Tahap 4. Tahap 3 harus sudah bertag t3-gas.

TUJUAN: temuan keamanan yang jujur dan matriks kemampuan kepatuhan berbasis bukti.

BAGIAN A: ANALISIS STATIS
1. Uji dulu apakah Slither dapat menganalisis proyek Hardhat 3 ini. Catat hasil persisnya. Jika tidak bisa, jalankan Slither langsung pada berkas sumber dengan solc terpin (tanpa mengubah kode referensi) dan catat metodenya.
2. Cakupan: kontrak implementasi utama masing-masing standar, bukan seluruh pustaka. Simpan output (teks dan JSON) di results/slither/.
3. Klasifikasikan tiap temuan: true positive / false positive (dengan alasan tertulis) / belum dapat ditentukan. Dilarang membuang temuan tanpa alasan.

BAGIAN B: PENGUJIAN PROPERTI
4. Tulis invarian yang setara untuk ketiga standar sebagai tes Solidity Hardhat 3 (fuzz dan invariant), misalnya: total supply = jumlah saldo; transfer ke pihak tidak eligible tidak pernah berhasil; saldo beku tidak bisa dipindah pemiliknya; hanya peran berwenang yang bisa forced transfer. Simpan konfigurasi, seed, jumlah run, hasil di results/invariants/. Jika invarian tak berlaku pada suatu standar, catat alasannya.

BAGIAN C: INVENTARIS KEKUASAAN
5. Untuk tiap standar, buat tabel peran, fungsi yang bisa dipanggil, dampaknya (freeze, forced transfer, mint, burn, pause, upgrade), dan cara kontrol aksesnya. Simpan ke results/privileged-inventory.csv.

BAGIAN D: RUJUKAN AUDIT
6. Kumpulkan tautan dan ringkasan temuan yang tertulis di laporan audit publik untuk versi yang dipakai (sebut versi dan cakupan audit). Hanya yang benar-benar dibuka dan dibaca.

BAGIAN E: MATRIKS KEPATUHAN
7. Susun results/compliance/compliance-matrix.csv: kriteria (verifikasi identitas, aturan per yurisdiksi, partisi, manajemen dokumen, lock-up, freeze, forced transfer, recovery, modularitas aturan, komposabilitas dengan token dasar) x standar. Isi: native / butuh modul tambahan / tidak didukung, plus bukti (nama tes atau bagian spesifikasi). Jangan memberi skor.

8. Tegaskan di laporan: hasil ini bukan klaim "aman" atau "memenuhi POJK". Commit dan beri tag t4-security.

LAPORAN: ringkasan temuan Slither (jumlah per kategori dari output), hasil invarian, 3 temuan kekuasaan paling menonjol, dan matriks kepatuhan ringkas. Bahasa awam.
```

---

## TAHAP 5: Ekspor untuk NotebookLM

```
Baca AGENTS.md. Kerjakan Tahap 5. Tahap 4 harus sudah bertag t4-security.

TUJUAN: dokumen ringkas yang bisa diunggah ke NotebookLM sebagai sumber penulisan Bab 5 dan 6.

Buat docs/notebooklm/ berisi Markdown berikut (masing-masing mandiri, maksimal sekitar 5.000 kata):
00-overview.md      tujuan, struktur, ringkasan tiap tahap + tanggal, daftar SHA256 file di results/
01-decisions.md     isi decision log (versi, commit, alasan, keputusan yang direvisi)
02-environment.md   lingkungan dan versi alat
03-scenario-and-adapters.md   skenario, pemetaan operasi per standar, potongan penting adapter
04-functional-results.md      matriks fungsional (tabel)
05-gas-results.md             ringkasan gas, metode, pemeriksaan silang, nama file mentah
06-security-results.md        Slither, invarian, inventaris kekuasaan, rujukan audit
07-compliance-matrix.md       matriks kepatuhan
08-deviations-and-limitations.md   seluruh deviation log + keterbatasan (termasuk: UniversalToken tidak aktif dirawat, uRWA20 adalah implementasi contoh dan vendored, ERC-1400 tanpa implementasi referensi tunggal, dua versi solc)

Aturan:
- Setiap angka disertai nama file sumber di results/ dan commit hash.
- Jangan menambah interpretasi atau menyatakan satu standar lebih baik.
- Jangan menyalin kode referensi pihak ketiga secara utuh.
- Checksum dihasilkan skrip.

Commit dan beri tag t5-export.

SELF-CHECK: jalankan audit: (1) angka di docs/ tanpa file sumber di results/, (2) hasil tanpa entri di logs/04, (3) dependensi yang belum terpin, (4) rahasia di riwayat git, (5) deviasi yang belum tercatat. Laporkan hasilnya.
```

---

## Prompt cadangan

**Kalau agent macet atau laporannya membingungkan:**
```
Jelaskan situasimu dalam 10 baris bahasa awam: apa yang kamu coba, apa yang gagal, kenapa gagal, dan apa rekomendasimu. Jangan menyodorkan pilihan tanpa rekomendasi.
```

**Kalau mau verifikasi independen:**
```
Clone repo ke folder baru, ikuti README apa adanya, jalankan ulang build dan uji. Bandingkan hasil dengan results/ yang tersimpan. Laporkan selisih. Jangan mengubah README untuk menutupi langkah yang hilang.
```
