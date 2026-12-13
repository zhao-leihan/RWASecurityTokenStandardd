# 05 - Ringkasan Pengukuran Gas

Sumber: `results/gas/gas-summary.csv` (agregasi dari `results/gas/gas-raw.csv`, 360 baris, 10 pengulangan/kombinasi; cross-check `results/gas/hardhat-gas-stats.json`; commit `fa74b02`).

## Tabel Ringkasan Gas

| standard | operation | state_size | param_variant | cold_or_warm | solc_version | runs | median_gas | min_gas | max_gas | stddev_gas | deterministic | repo_commit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Baseline-ERC20A | deploy | 0 | single_contract | cold | 0.8.17 | 10 | 622481 | 622481 | 622481 | 0.00 | YES | 946b7b8 |
| Baseline-ERC20A | mint | 0 | 1000_tokens | cold | 0.8.17 | 10 | 68249 | 68249 | 68249 | 0.00 | YES | 946b7b8 |
| Baseline-ERC20A | transfer_eligible | 0 | cold_recipient | cold | 0.8.17 | 10 | 51470 | 51470 | 51470 | 0.00 | YES | 946b7b8 |
| Baseline-ERC20A | transfer_eligible | 0 | warm_recipient | warm | 0.8.17 | 10 | 34370 | 34370 | 34370 | 0.00 | YES | 946b7b8 |
| Baseline-ERC20B | deploy | 0 | single_contract | cold | 0.8.17 | 10 | 743291 | 743291 | 743291 | 0.00 | YES | 946b7b8 |
| Baseline-ERC20B | mint | 0 | 1000_tokens | cold | 0.8.17 | 10 | 70502 | 70502 | 70502 | 0.00 | YES | 946b7b8 |
| Baseline-ERC20B | transfer_eligible | 0 | cold_recipient | cold | 0.8.17 | 10 | 51426 | 51426 | 51426 | 0.00 | YES | 946b7b8 |
| Baseline-ERC20B | transfer_eligible | 0 | warm_recipient | warm | 0.8.17 | 10 | 34326 | 34326 | 34326 | 0.00 | YES | 946b7b8 |
| ERC-3643 | deploy | 0 | full_system | cold | 0.8.17 | 10 | 12652997 | 12652997 | 12652997 | 0.00 | YES | 946b7b8 |
| ERC-3643 | onboardInvestor | 0 | single_investor | cold | 0.8.17 | 10 | 2743962 | 2743962 | 2743962 | 0.00 | YES | 946b7b8 |
| ERC-3643 | mint | 5 | 1000_tokens | cold | 0.8.17 | 10 | 170414 | 170414 | 170414 | 0.00 | YES | 946b7b8 |
| ERC-3643 | transfer_eligible | 5 | cold_recipient | cold | 0.8.17 | 10 | 158468 | 158468 | 158468 | 0.00 | YES | 946b7b8 |
| ERC-3643 | transfer_eligible | 5 | warm_recipient | warm | 0.8.17 | 10 | 141368 | 141368 | 141368 | 0.00 | YES | 946b7b8 |
| ERC-3643 | transfer_ineligible_revert | 5 | reverted_no_receipt | cold | 0.8.17 | 10 | 0 | 0 | 0 | 0.00 | YES | 946b7b8 |
| ERC-3643 | batchTransfer | 5 | 3_recipients | cold | 0.8.17 | 10 | 322991 | 322991 | 322991 | 0.00 | YES | 946b7b8 |
| ERC-3643 | freeze | 5 | partial_100 | cold | 0.8.17 | 10 | 50731 | 50731 | 50731 | 0.00 | YES | 946b7b8 |
| ERC-3643 | unfreeze | 5 | partial_100 | warm | 0.8.17 | 10 | 26522 | 26522 | 26522 | 0.00 | YES | 946b7b8 |
| ERC-3643 | forceTransfer | 5 | authorized_warm | warm | 0.8.17 | 10 | 138604 | 138604 | 138604 | 0.00 | YES | 946b7b8 |
| ERC-3643 | recoverWallet | 5 | with_onchainid_addkey | cold | 0.8.17 | 10 | 357870 | 357870 | 357870 | 0.00 | YES | 946b7b8 |
| ERC-1400 | deploy | 0 | full_system | cold | 0.8.17 | 10 | 9331775 | 9331775 | 9331775 | 0.00 | YES | 946b7b8 |
| ERC-1400 | onboardInvestor | 0 | single_investor | cold | 0.8.17 | 10 | 51951 | 51951 | 51951 | 0.00 | YES | 946b7b8 |
| ERC-1400 | mint | 5 | 1000_tokens | cold | 0.8.17 | 10 | 297086 | 297086 | 297086 | 0.00 | YES | 946b7b8 |
| ERC-1400 | transfer_eligible | 5 | cold_recipient | cold | 0.8.17 | 10 | 204249 | 204249 | 204249 | 0.00 | YES | 946b7b8 |
| ERC-1400 | transfer_eligible | 5 | warm_recipient | warm | 0.8.17 | 10 | 105440 | 105440 | 105440 | 0.00 | YES | 946b7b8 |
| ERC-1400 | transfer_ineligible_revert | 5 | reverted_no_receipt | cold | 0.8.17 | 10 | 0 | 0 | 0 | 0.00 | YES | 946b7b8 |
| ERC-1400 | forceTransfer | 5 | authorized_warm | warm | 0.8.17 | 10 | 114057 | 114057 | 114057 | 0.00 | YES | 946b7b8 |
| ERC-1400 | partitionTransfer | 5 | tranche_b_cold | cold | 0.8.17 | 10 | 204249 | 204249 | 204249 | 0.00 | YES | 946b7b8 |
| ERC-7943 | deploy | 0 | full_system | cold | 0.8.29 | 10 | 2037080 | 2037080 | 2037080 | 0.00 | YES | 946b7b8 |
| ERC-7943 | onboardInvestor | 0 | single_investor | cold | 0.8.29 | 10 | 96161 | 96161 | 96161 | 0.00 | YES | 946b7b8 |
| ERC-7943 | mint | 5 | 1000_tokens | cold | 0.8.29 | 10 | 73222 | 73222 | 73222 | 0.00 | YES | 946b7b8 |
| ERC-7943 | transfer_eligible | 5 | cold_recipient | cold | 0.8.29 | 10 | 59320 | 59320 | 59320 | 0.00 | YES | 946b7b8 |
| ERC-7943 | transfer_eligible | 5 | warm_recipient | warm | 0.8.29 | 10 | 42220 | 42220 | 42220 | 0.00 | YES | 946b7b8 |
| ERC-7943 | transfer_ineligible_revert | 5 | reverted_no_receipt | cold | 0.8.29 | 10 | 0 | 0 | 0 | 0.00 | YES | 946b7b8 |
| ERC-7943 | freeze | 5 | partial_100 | cold | 0.8.29 | 10 | 48169 | 48169 | 48169 | 0.00 | YES | 946b7b8 |
| ERC-7943 | unfreeze | 5 | partial_100 | warm | 0.8.29 | 10 | 26185 | 26185 | 26185 | 0.00 | YES | 946b7b8 |
| ERC-7943 | forceTransfer | 5 | authorized_warm | warm | 0.8.29 | 10 | 44305 | 44305 | 44305 | 0.00 | YES | 946b7b8 |

## Metodologi & Determinisme
- Setiap repetisi (`run` 1–10) dijalankan pada koneksi jaringan simulasi Hardhat 3 EDR yang baru dan bersih.
- Jumlah kelompok non-deterministik (`min != max`): **0**.
- Cross-check `npx hardhat test nodejs test/gas/gas-benchmark.test.ts --gas-stats --gas-stats-json results/gas/hardhat-gas-stats.json` menghasilkan angka yang cocok tepat dengan `gas-raw.csv`.
- Operasi `transfer_ineligible_revert` dicatat sebagai `0` dengan label `reverted_no_receipt` karena `eth_estimateGas` revert dan tidak menghasilkan receipt yang ter-mine.
- Perhatikan kolom `solc_version`: `ERC-7943` dikompilasi dengan `0.8.29` (`evm=cancun`), sedangkan standar lain dan baseline dengan `0.8.17` (`evm=london`).
