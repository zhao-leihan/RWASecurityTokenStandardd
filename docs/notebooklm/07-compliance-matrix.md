# 07 - Matriks Kemampuan Kepatuhan

Sumber: `results/compliance/compliance-matrix.csv` (commit `2b58d82`).

> Penafian: Matriks ini tidak memberikan skor, tidak menyatakan satu standar lebih baik, dan bukan klaim memenuhi POJK.

| kriteria | ERC-3643 | ERC-1400 | ERC-7943 | bukti_dan_catatan |
| --- | --- | --- | --- | --- |
| verifikasi_identitas | native | butuh modul tambahan | native | ERC-3643: IdentityRegistry + ONCHAINID (test transfer_eligible PASS); ERC-1400: via ERC1400TokensValidator allowlist (ERC1820 hook); ERC-7943: send/receive whitelist native di uRWA20 |
| aturan_per_yurisdiksi | butuh modul tambahan | butuh modul tambahan | tidak didukung | ERC-3643: country code di IdentityRegistry + CountryAllowModule/CountryRestrictModule; ERC-1400: logika kustom di ERC1400TokensValidator/certificate; ERC-7943: hanya whitelist biner send/receive tanpa field negara |
| partisi | tidak didukung | native | tidak didukung | ERC-1400: ERC-1410 balanceOfByPartition/transferByPartition (test partitionTransfer PASS); ERC-3643 & ERC-7943: NA_NATIVE |
| manajemen_dokumen | tidak didukung | native | tidak didukung | ERC-1400: ERC-1643 getDocument/setDocument/removeDocument/getAllDocuments; ERC-3643 & ERC-7943: tidak ada di kontrak inti |
| lock_up | butuh modul tambahan | butuh modul tambahan | tidak didukung | ERC-3643: via modul ModularCompliance (mis. TimeTransfersLimitsModule); ERC-1400: via partisi terkunci atau holds extension; ERC-7943: tidak ada lock-up berbasis waktu native (hanya freeze manual) |
| freeze | native | tidak didukung | native | ERC-3643: freezePartialTokens/setAddressFrozen (test freeze_blocks_transfer PASS); ERC-7943: setFrozenTokens (test freeze_blocks_transfer PASS); ERC-1400: NA_NATIVE di kontrak inti |
| forced_transfer | native | native | native | ERC-3643: forcedTransfer; ERC-1400: operatorTransferByPartition oleh controller saat isControllable=true (catatan: nama fungsi bukan controllerTransfer); ERC-7943: forcedTransfer (semua PASS) |
| recovery | native | tidak didukung | tidak didukung | ERC-3643: recoveryAddress + ONCHAINID key (test recoverWallet PASS); ERC-1400 & ERC-7943: NA_NATIVE |
| modularitas_aturan | native | native | tidak didukung | ERC-3643: arsitektur ModularCompliance + IModule; ERC-1400: ekstensi ERC-1820 (validator/checker); ERC-7943: logika tetap di _update uRWA20 |
| komposabilitas_dengan_token_dasar | native | native | native | Ketiga standar mengimplementasikan antarmuka ERC-20 dasar (totalSupply, balanceOf, transfer, dll.) |
