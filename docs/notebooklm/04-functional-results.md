# 04 - Hasil Pengujian Fungsional

Sumber: `results/functional/functional-matrix.csv` (commit `946b7b8`).

| standard | operation | status | detail |
| --- | --- | --- | --- |
| ERC-3643 | deploy | PASS | deployed at 0x5fc8d32690cc91d4c39d9d3abcbd16989f875707 |
| ERC-3643 | onboardInvestor | PASS | 3 investors onboarded |
| ERC-3643 | mint | PASS | minted 1000 tokens to inv1 |
| ERC-3643 | transfer_eligible | PASS | inv1 -> inv2 100 tokens succeeded |
| ERC-3643 | transfer_ineligible_rejected | PASS | reverted as expected |
| ERC-3643 | batchTransfer | PASS | batch transfer to inv2+inv3 succeeded |
| ERC-3643 | freeze_blocks_transfer | PASS | transfer blocked while frozen |
| ERC-3643 | unfreeze_allows_transfer | PASS | transfer succeeded after unfreeze |
| ERC-3643 | forceTransfer_unauthorized_rejected | PASS | unauthorized forceTransfer reverted |
| ERC-3643 | forceTransfer_authorized | PASS | authorized forceTransfer succeeded |
| ERC-3643 | recoverWallet | PASS | recovered 20000000000000000000 tokens to new wallet |
| ERC-3643 | partitionTransfer | NA_NATIVE | not supported natively |
| ERC-1400 | deploy | PASS | deployed at 0x5fbdb2315678afecb367f032d93f642f64180aa3 |
| ERC-1400 | onboardInvestor | PASS | 3 investors onboarded |
| ERC-1400 | mint | PASS | minted 1000 tokens to inv1 |
| ERC-1400 | transfer_eligible | PASS | inv1 -> inv2 100 tokens succeeded |
| ERC-1400 | transfer_ineligible_rejected | PASS | reverted as expected |
| ERC-1400 | batchTransfer | NA_NATIVE | not supported natively |
| ERC-1400 | freeze_blocks_transfer | NA_NATIVE | no native balance freeze |
| ERC-1400 | unfreeze_allows_transfer | NA_NATIVE | no native balance unfreeze |
| ERC-1400 | forceTransfer_unauthorized_rejected | PASS | unauthorized forceTransfer reverted |
| ERC-1400 | forceTransfer_authorized | PASS | authorized forceTransfer succeeded |
| ERC-1400 | recoverWallet | NA_NATIVE | not supported natively |
| ERC-1400 | partitionTransfer | PASS | mint & transfer on TRANCHE_B succeeded |
| ERC-7943 | deploy | PASS | deployed at 0x5fbdb2315678afecb367f032d93f642f64180aa3 |
| ERC-7943 | onboardInvestor | PASS | 3 investors onboarded |
| ERC-7943 | mint | PASS | minted 1000 tokens to inv1 |
| ERC-7943 | transfer_eligible | PASS | inv1 -> inv2 100 tokens succeeded |
| ERC-7943 | transfer_ineligible_rejected | PASS | reverted as expected |
| ERC-7943 | batchTransfer | NA_NATIVE | not supported natively |
| ERC-7943 | freeze_blocks_transfer | PASS | transfer blocked while frozen |
| ERC-7943 | unfreeze_allows_transfer | PASS | transfer succeeded after unfreeze |
| ERC-7943 | forceTransfer_unauthorized_rejected | PASS | unauthorized forceTransfer reverted |
| ERC-7943 | forceTransfer_authorized | PASS | authorized forceTransfer succeeded |
| ERC-7943 | recoverWallet | NA_NATIVE | not supported natively |
| ERC-7943 | partitionTransfer | NA_NATIVE | not supported natively |

## Arti Status
- `PASS`: operasi berjalan sesuai ekspektasi skenario obligasi korporasi (atau revert sesuai ekspektasi untuk aksi yang tidak sah).
- `FAIL`: perilaku tidak sesuai ekspektasi (pada eksekusi ini: **0 FAIL**).
- `NA_NATIVE`: operasi tidak didukung secara native oleh kontrak standar tanpa workaround tambahan.
