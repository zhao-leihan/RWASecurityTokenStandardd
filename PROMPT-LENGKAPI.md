# PROMPT-LENGKAPI.md: Melengkapi Kekurangan Hasil Penelitian

Kondisi awal: repo sudah bertag `t5-export`. Dua sesi tambahan ini menghasilkan tag `t6a-gas` dan `t6-supplement`.

## Cara pakai (untuk pemilik)

1. Pastikan `AGENTS.md` versi terbaru ada di root repo. Saat eksekusi sebelumnya file itu tidak ada (DEV-01).
2. Kirim ke agent, satu sesi per kali:
   > Baca AGENTS.md. Kerjakan Sesi 6A di PROMPT-LENGKAPI.md.
   Setelah laporannya kamu terima dan cek, kirim sesi 6B dengan cara yang sama.
3. Balas laporan agent dengan `setuju`, atau salin laporannya ke chat dengan Claude jika ada yang tidak kamu pahami.

## Ringkasan kekurangan yang ditutup

| # | Kekurangan di hasil t5-export | Ditutup di |
|---|---|---|
| 1 | Variasi parameter (investor, batch, claim topic, modul compliance, partisi) tidak dijalankan | 6A |
| 2 | Efek perbedaan kompilator (0.8.17/london vs 0.8.29/cancun) belum terukur | 6A |
| 3 | Biaya transfer ke pihak tidak eligible tercatat 0 (tanpa receipt) | 6A |
| 4 | `state_size`, dua commit rujukan, dan deviasi di atas belum terdokumentasi | 6A |
| 5 | Target tes fuzz Solidity tidak jelas; jumlah run fuzz rendah | 6B |
| 6 | Cakupan Slither tidak setara antar-standar | 6B |
| 7 | Dokumen ekspor belum mencerminkan semua di atas | 6B |

---

## SESI 6A: Pelengkap data gas dan dokumentasi

```
Baca AGENTS.md. Kerjakan Sesi 6A. Repo berada di tag t5-export.

ATURAN KHUSUS SESI INI
1. File hasil lama di results/ TIDAK boleh diubah atau dihapus. Semua data baru ditulis ke results/supplement/. Simpan SHA256 file hasil lama sebelum mulai (results/supplement/checksums-before.txt) dan buktikan di akhir bahwa tidak ada yang berubah.
2. Pengukuran tambahan di bawah ini SUDAH DISETUJUI pemilik sebagai pelengkap. Metode utama (gasUsed dari receipt, 10 pengulangan, jaringan bersih per pengulangan, label cold/warm) tidak boleh diganti.
3. Jangan mengubah kode pihak ketiga. Jangan mengarang angka. Semua angka dari perintah yang dijalankan dan disimpan mentah. Jangan menyimpulkan standar mana yang lebih baik.
4. Jika satu tugas gagal setelah dua pendekatan berbeda, jangan berhenti total: catat di logs/05 (lanjutkan penomoran DEV-xx), lanjutkan tugas lain, dan laporkan.

TUGAS

A1. Dokumentasi definisi (kerjakan paling awal, tulis di docs/measurement-definitions.md)
- Baca kode tes gas dan tulis definisi PERSIS dari state_size (apa arti nilai 0 dan 5), param_variant, cold/warm, dan bagaimana kondisi awal direset per pengulangan. Jangan menebak: kutip nama fungsi/berkas yang menjadi dasar.
- Verifikasi dua commit rujukan: jalankan `git diff --stat 946b7b8 fa74b02 -- contracts test lib hardhat.config.ts package.json package-lock.json`. Simpan outputnya di results/supplement/commit-diff.txt dan tulis kesimpulan faktual: apakah ada perubahan yang dapat memengaruhi hasil pengukuran gas (ya/tidak, dan apa).
- Tambahkan ke logs/05 deviasi yang selama ini belum tercatat, masing-masing satu baris dengan dampak dan mitigasi: (a) variasi parameter yang direncanakan tidak dijalankan pada tahap 3, (b) transfer_ineligible_revert tercatat 0 karena tidak ada receipt, (c) state_size belum terdefinisi di dokumentasi, (d) data gas dan dokumen ekspor mengacu ke dua commit berbeda, (e) cakupan Slither berbeda antar-standar, (f) target tes fuzz Solidity tidak dinyatakan di dokumen.

A2. Variasi parameter (semua 10 pengulangan per kombinasi, jaringan bersih per pengulangan)
Gunakan skema CSV yang sama dengan results/gas/gas-raw.csv dan tambahkan kolom supplement_id. Tulis param_variant yang deskriptif (mis. "investors=100").

a) Jumlah investor terdaftar N = 1, 10, 100 (nilai 5 sudah ada, tidak perlu diulang). Berlaku untuk ketiga standar. Operasi: onboardInvestor (biaya menambah satu investor ketika N sudah terdaftar), mint, transfer_eligible (cold dan warm), freeze, unfreeze, forceTransfer (hanya pada standar yang mendukung). state_size = N.
b) Ukuran batch B = 1, 10, 50, 100 untuk batchTransfer. Hanya ERC-3643 (standar lain NA_NATIVE, jangan dipaksa). Gunakan state dengan investor terdaftar >= B. Jika B=100 melampaui batas gas blok jaringan simulasi, catat kegagalannya apa adanya dan jangan memodifikasi batas gas tanpa mencatatnya.
c) Claim topic wajib K = 1 dan 3 (ERC-3643 saja). Operasi: onboardInvestor, mint, transfer_eligible. Untuk K=3, setiap identitas investor mendapat tiga klaim bertanda tangan yang valid.
d) Modul compliance M = 0, 1, 3 (ERC-3643 saja). Operasi: mint, transfer_eligible, batchTransfer (3 penerima). Pilih modul dari yang tersedia pada T-REX 4.1.3 yang terpin dan dapat dikompilasi pada profil benchmark; konfigurasikan agar transfer uji tetap diizinkan. Catat modul yang dipilih dan konfigurasinya di docs/measurement-definitions.md. Jika kurang dari tiga modul dapat dipakai, laporkan jumlah yang bisa dan lanjutkan dengan itu.
e) Jumlah partisi P = 1 dan 3 (ERC-1400 saja). Operasi: issueByPartition, transferByPartition (cold dan warm) dengan holder yang memegang saldo di P partisi. Catat definisi persisnya.

Hasil: results/supplement/gas-raw-supplement.csv (dihasilkan tes), results/supplement/gas-summary-supplement.csv (dihasilkan skrip di scripts/; median, min, max, simpangan baku, kolom deterministic). Pemeriksaan silang: jalankan tes dengan statistik gas bawaan Hardhat 3 (--gas-stats dan --gas-stats-json, cek nama flag lewat --help), simpan ke results/supplement/hardhat-gas-stats-supplement.json, bandingkan, catat setiap selisih beserta penyebabnya.

A3. Kontrol toolchain (mengukur efek kompilator, bukan membandingkan standar)
- Buat dua baseline tambahan di contracts/benchmark/toolchain-control/: BaselineERC20A_T2 dan BaselineERC20B_T2. Logika sama dengan BaselineERC20A dan B, tetapi dikompilasi dengan solc 0.8.29 (EVM cancun, optimizer aktif, runs 200) dan OpenZeppelin 5.2.0 (alias yang sudah ada). Gunakan override kompilator per-berkas seperti pada uRWA20.
- Catat di docs/measurement-definitions.md semua perbedaan kode antara baseline T1 dan T2 (misalnya konstruktor Ownable di OpenZeppelin 5 membutuhkan alamat pemilik awal). Perbedaan harus minimal dan tidak mengubah logika.
- Ukur: deploy, mint, transfer (penerima cold dan warm), 10 pengulangan, ke berkas supplement yang sama dengan supplement_id "toolchain-control".
- Tujuan: memberi gambaran seberapa besar selisih gas yang berasal dari kombinasi kompilator, EVM, dan OpenZeppelin saja. Jangan menarik kesimpulan tentang ketiga standar dari data ini.

A4. Biaya transfer ke pihak tidak eligible
- Ukur dengan mengirim transaksi yang ditolak kontrak dengan batas gas eksplisit (tanpa estimasi gas otomatis) sehingga ia tercatat sebagai transaksi gagal yang memiliki receipt. Catat gasUsed dan status receipt, serta batas gas yang dipakai (pilih cukup besar agar kegagalan murni karena revert logika, bukan kehabisan gas; buktikan statusnya revert). Label baris: operation "transfer_ineligible_revert", param_variant "revert_fixed_gaslimit".
- Ketiga standar, 10 pengulangan, ke berkas supplement. Baris lama bernilai 0 tidak boleh dihapus; dokumentasikan perbedaannya.
- Jika node simulasi menolak pendekatan ini, coba satu pendekatan alternatif (misalnya trace transaksi), maksimal dua pendekatan. Jika keduanya gagal, catat dan lanjutkan.

A5. Penutupan sesi
- Verifikasi: sha256 file hasil lama sama dengan checksums-before.txt. Jika ada yang berbeda, itu kesalahan; perbaiki dan laporkan.
- Perbarui logs/02 (keputusan "diputuskan agent" untuk pilihan modul dan batas gas), logs/04 (perintah dan commit tiap run), logs/05.
- Commit dan beri tag t6a-gas.

SELF-CHECK sebelum melapor: clone repo ke folder sementara, ikuti README, jalankan satu pengukuran dari tiap kategori (a sampai e, A3, A4) dan pastikan hasilnya cocok dengan data tersimpan.

LAPORAN: ikuti format AGENTS.md bagian 5 (maksimal 25 baris, bahasa awam). Sertakan tabel kecil: kategori pengukuran, jumlah baris data, berhasil/gagal. Jelaskan dalam satu kalimat apa arti tiap kegagalan. Berikan rekomendasi untuk setiap keputusan dan berhenti.
```

---

## SESI 6B: Pelengkap keamanan dan ekspor ulang

```
Baca AGENTS.md. Kerjakan Sesi 6B. Sesi 6A harus sudah bertag t6a-gas dan disetujui pemilik.

ATURAN KHUSUS: sama seperti Sesi 6A (file hasil lama tidak diubah, data baru di results/supplement/, jangan menarik kesimpulan "aman" atau "lebih baik", dua pendekatan sebelum menyerah). Simpan lagi checksum file hasil lama sebelum mulai.

TUGAS

B1. Klarifikasi tes fuzz Solidity
- Identifikasi dengan membaca kode: kontrak/standar apa yang menjadi target 4 tes fuzz Solidity (test/invariants/ComplianceInvariants.t.sol). Tulis jawaban pasti di docs/measurement-definitions.md beserta alasannya dan nama berkas/baris yang menjadi dasar.

B2. Perluasan property fuzz
- Jalankan ulang property fuzz TypeScript lintas standar dengan 256 run per invarian (termasuk invarian "frozen balance cannot be transferred" pada ERC-3643 dan ERC-7943 yang sebelumnya hanya 1 run), seed 20261213. Simpan ke results/supplement/property-fuzz-256.csv dan keluaran mentah ke results/supplement/property-fuzz-256-output.txt. ERC-1400 untuk invarian "frozen" tetap NA_NATIVE.
- Jika tes fuzz Solidity (B1) ternyata hanya mencakup satu standar, coba memperluasnya ke dua standar lain dengan maksimal dua pendekatan (misalnya memuat artefak dari build-info). Jika tidak layak, catat sebagai keterbatasan dan lanjutkan. Jangan memodifikasi kode pihak ketiga.

B3. Cakupan Slither kedua (lingkup jalur kepatuhan inti)
- Jalankan Slither dengan metode fallback yang sama (solc terpin dan --solc-remaps), detektor yang sama, pada kumpulan berkas berikut. Jika sebuah berkas tidak dapat dianalisis, catat alasannya.
  - ERC-3643: Token.sol, IdentityRegistry.sol, ModularCompliance.sol, dan satu modul compliance yang dipakai pada A2d.
  - ERC-1400: ERC1400.sol dan ERC1400TokensValidator.sol.
  - ERC-7943: uRWA20.sol.
- Hitung temuan per berkas dan per standar, per tingkat dampak, dan HANYA untuk berkas proyek (saring path dependensi pustaka seperti OpenZeppelin). Simpan keluaran di results/supplement/slither/ dan ringkasan di results/supplement/slither/slither-scope2-summary.md.
- Klasifikasikan temuan baru (true positive / false positive dengan alasan tertulis / belum dapat ditentukan) ke results/supplement/slither/slither-scope2-classification.csv. Dilarang membuang temuan tanpa alasan.
- Tulis di ringkasan: kumpulan berkas tiap standar, dan bahwa jumlah temuan masih bergantung pada ukuran dan kompleksitas kode yang dianalisis. Jangan membandingkan jumlah sebagai ukuran keamanan.

B4. Ekspor ulang dokumen NotebookLM
- Perbarui docs/notebooklm/: 00-overview (tambahkan bagian "Perubahan sejak t5-export" dan checksum SHA256 baru, tandai file lama tidak berubah), 01-decisions, 05-gas-results (tambahkan tabel hasil supplement: variasi parameter, kontrol toolchain, biaya revert; setiap angka dengan nama file sumber dan commit), 06-security-results (hasil B2 dan B3), 08-deviations-and-limitations (semua deviasi baru dan keterbatasan yang tersisa, termasuk apa yang masih tidak dilakukan), 09-csv-results-report.
- Tambahkan docs/notebooklm/10-measurement-definitions.md berisi isi docs/measurement-definitions.md.
- Setiap angka disertai nama file sumber dan commit hash. Tidak ada interpretasi "lebih baik". Checksum dihasilkan skrip.

B5. Penutupan
- Buktikan file hasil lama tidak berubah (bandingkan dengan checksum sebelum sesi).
- Jalankan audit: (1) angka di docs/notebooklm tanpa file sumber di results/, (2) hasil tanpa entri di logs/04, (3) dependensi yang belum terpin, (4) rahasia di riwayat git, (5) deviasi yang belum tercatat. Laporkan hasilnya.
- Commit dan beri tag t6-supplement.

LAPORAN: format AGENTS.md bagian 5. Sertakan daftar apa yang masih tidak dilakukan setelah sesi ini, dalam satu kalimat per butir.
```

---

## Kalau agent macet atau laporan membingungkan

```
Jelaskan situasimu dalam 10 baris bahasa awam: apa yang dicoba, apa yang gagal, kenapa gagal, dan apa rekomendasimu. Jangan menyodorkan pilihan tanpa rekomendasi.
```
