# 05 - Ringkasan Pengukuran Gas

Sumber: `results/gas/gas-summary.csv` (agregasi dari `results/gas/gas-raw.csv`, 360 baris, 10 pengulangan/kombinasi; cross-check `results/gas/hardhat-gas-stats.json`; commit `2b58d82`).

## Tabel Ringkasan Gas Utama (`t3-gas`)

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

---

## Data Gas Pelengkap Sesi 6A (`results/supplement/gas-summary-supplement.csv`, agregat dari 930 baris `gas-raw-supplement.csv`, commit `2b58d82`)

Mencakup variasi jumlah investor (`N=1,10,100`), ukuran batch (`B=1,10,50,100`), jumlah claim topic (`K=1,3`), jumlah modul compliance (`M=0,1,3`), jumlah partisi (`P=1,3`), kontrol toolchain (`Baseline-ERC20A-T2` & `B-T2` pada `solc 0.8.29 / cancun / OZ 5.2.0`), dan percobaan pengukuran gas revert eksplisit (`A4`).

| supplement_id | standard | operation | state_size | param_variant | cold_or_warm | solc_version | runs | median_gas | min_gas | max_gas | stddev_gas | deterministic | repo_commit | note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A2a-investors | ERC-3643 | onboardInvestor | 1 | investors=1 | cold | 0.8.17 | 10 | 2743950 | 2743950 | 2743950 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | mint | 1 | investors=1 | cold | 0.8.17 | 10 | 170414 | 170414 | 170414 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | transfer_eligible | 1 | investors=1 | cold | 0.8.17 | 10 | 158468 | 158468 | 158468 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | transfer_eligible | 1 | investors=1 | warm | 0.8.17 | 10 | 141368 | 141368 | 141368 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | freeze | 1 | investors=1 | cold | 0.8.17 | 10 | 50731 | 50731 | 50731 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | unfreeze | 1 | investors=1 | warm | 0.8.17 | 10 | 26522 | 26522 | 26522 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | forceTransfer | 1 | investors=1 | warm | 0.8.17 | 10 | 138604 | 138604 | 138604 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | onboardInvestor | 10 | investors=10 | cold | 0.8.17 | 10 | 2743746 | 2743746 | 2743746 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | mint | 10 | investors=10 | cold | 0.8.17 | 10 | 170414 | 170414 | 170414 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | transfer_eligible | 10 | investors=10 | cold | 0.8.17 | 10 | 158468 | 158468 | 158468 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | transfer_eligible | 10 | investors=10 | warm | 0.8.17 | 10 | 141368 | 141368 | 141368 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | freeze | 10 | investors=10 | cold | 0.8.17 | 10 | 50731 | 50731 | 50731 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | unfreeze | 10 | investors=10 | warm | 0.8.17 | 10 | 26522 | 26522 | 26522 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | forceTransfer | 10 | investors=10 | warm | 0.8.17 | 10 | 138604 | 138604 | 138604 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | onboardInvestor | 100 | investors=100 | cold | 0.8.17 | 10 | 2743734 | 2743734 | 2743734 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | mint | 100 | investors=100 | cold | 0.8.17 | 10 | 170414 | 170414 | 170414 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | transfer_eligible | 100 | investors=100 | cold | 0.8.17 | 10 | 158468 | 158468 | 158468 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | transfer_eligible | 100 | investors=100 | warm | 0.8.17 | 10 | 141368 | 141368 | 141368 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | freeze | 100 | investors=100 | cold | 0.8.17 | 10 | 50731 | 50731 | 50731 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | unfreeze | 100 | investors=100 | warm | 0.8.17 | 10 | 26522 | 26522 | 26522 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-3643 | forceTransfer | 100 | investors=100 | warm | 0.8.17 | 10 | 138604 | 138604 | 138604 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-1400 | onboardInvestor | 1 | investors=1 | cold | 0.8.17 | 10 | 51939 | 51939 | 51939 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-1400 | mint | 1 | investors=1 | cold | 0.8.17 | 10 | 297086 | 297086 | 297086 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-1400 | transfer_eligible | 1 | investors=1 | cold | 0.8.17 | 10 | 204249 | 204249 | 204249 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-1400 | transfer_eligible | 1 | investors=1 | warm | 0.8.17 | 10 | 105440 | 105440 | 105440 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-1400 | forceTransfer | 1 | investors=1 | warm | 0.8.17 | 10 | 114057 | 114057 | 114057 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-1400 | onboardInvestor | 10 | investors=10 | cold | 0.8.17 | 10 | 51735 | 51735 | 51735 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-1400 | mint | 10 | investors=10 | cold | 0.8.17 | 10 | 297086 | 297086 | 297086 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-1400 | transfer_eligible | 10 | investors=10 | cold | 0.8.17 | 10 | 204249 | 204249 | 204249 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-1400 | transfer_eligible | 10 | investors=10 | warm | 0.8.17 | 10 | 105440 | 105440 | 105440 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-1400 | forceTransfer | 10 | investors=10 | warm | 0.8.17 | 10 | 114057 | 114057 | 114057 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-1400 | onboardInvestor | 100 | investors=100 | cold | 0.8.17 | 10 | 51735 | 51735 | 51735 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-1400 | mint | 100 | investors=100 | cold | 0.8.17 | 10 | 297086 | 297086 | 297086 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-1400 | transfer_eligible | 100 | investors=100 | cold | 0.8.17 | 10 | 204249 | 204249 | 204249 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-1400 | transfer_eligible | 100 | investors=100 | warm | 0.8.17 | 10 | 105440 | 105440 | 105440 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-1400 | forceTransfer | 100 | investors=100 | warm | 0.8.17 | 10 | 114057 | 114057 | 114057 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | onboardInvestor | 1 | investors=1 | cold | 0.8.29 | 10 | 96137 | 96137 | 96137 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | mint | 1 | investors=1 | cold | 0.8.29 | 10 | 73222 | 73222 | 73222 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | transfer_eligible | 1 | investors=1 | cold | 0.8.29 | 10 | 59320 | 59320 | 59320 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | transfer_eligible | 1 | investors=1 | warm | 0.8.29 | 10 | 42220 | 42220 | 42220 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | freeze | 1 | investors=1 | cold | 0.8.29 | 10 | 48169 | 48169 | 48169 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | unfreeze | 1 | investors=1 | warm | 0.8.29 | 10 | 26185 | 26185 | 26185 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | forceTransfer | 1 | investors=1 | warm | 0.8.29 | 10 | 44305 | 44305 | 44305 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | onboardInvestor | 10 | investors=10 | cold | 0.8.29 | 10 | 95729 | 95729 | 95729 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | mint | 10 | investors=10 | cold | 0.8.29 | 10 | 73222 | 73222 | 73222 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | transfer_eligible | 10 | investors=10 | cold | 0.8.29 | 10 | 59320 | 59320 | 59320 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | transfer_eligible | 10 | investors=10 | warm | 0.8.29 | 10 | 42220 | 42220 | 42220 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | freeze | 10 | investors=10 | cold | 0.8.29 | 10 | 48169 | 48169 | 48169 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | unfreeze | 10 | investors=10 | warm | 0.8.29 | 10 | 26185 | 26185 | 26185 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | forceTransfer | 10 | investors=10 | warm | 0.8.29 | 10 | 44305 | 44305 | 44305 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | onboardInvestor | 100 | investors=100 | cold | 0.8.29 | 10 | 95729 | 95729 | 95729 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | mint | 100 | investors=100 | cold | 0.8.29 | 10 | 73222 | 73222 | 73222 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | transfer_eligible | 100 | investors=100 | cold | 0.8.29 | 10 | 59320 | 59320 | 59320 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | transfer_eligible | 100 | investors=100 | warm | 0.8.29 | 10 | 42220 | 42220 | 42220 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | freeze | 100 | investors=100 | cold | 0.8.29 | 10 | 48169 | 48169 | 48169 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | unfreeze | 100 | investors=100 | warm | 0.8.29 | 10 | 26185 | 26185 | 26185 | 0.00 | YES | ece51b7 | "" |
| A2a-investors | ERC-7943 | forceTransfer | 100 | investors=100 | warm | 0.8.29 | 10 | 44305 | 44305 | 44305 | 0.00 | YES | ece51b7 | "" |
| A2b-batch | ERC-3643 | batchTransfer | 1 | batch=1 | cold | 0.8.17 | 10 | 159645 | 159645 | 159645 | 0.00 | YES | ece51b7 | "" |
| A2b-batch | ERC-3643 | batchTransfer | 10 | batch=10 | cold | 0.8.17 | 10 | 891961 | 891961 | 891961 | 0.00 | YES | ece51b7 | "" |
| A2b-batch | ERC-3643 | batchTransfer | 50 | batch=50 | cold | 0.8.17 | 10 | 4146650 | 4146650 | 4146650 | 0.00 | YES | ece51b7 | "" |
| A2b-batch | ERC-3643 | batchTransfer | 100 | batch=100 | cold | 0.8.17 | 10 | 8215062 | 8215062 | 8215062 | 0.00 | YES | ece51b7 | "" |
| A2c-topics | ERC-3643 | onboardInvestor | 0 | claim_topics=1 | cold | 0.8.17 | 10 | 2743950 | 2743950 | 2743950 | 0.00 | YES | ece51b7 | "" |
| A2c-topics | ERC-3643 | mint | 2 | claim_topics=1 | cold | 0.8.17 | 10 | 170414 | 170414 | 170414 | 0.00 | YES | ece51b7 | "" |
| A2c-topics | ERC-3643 | transfer_eligible | 2 | claim_topics=1 | cold | 0.8.17 | 10 | 158468 | 158468 | 158468 | 0.00 | YES | ece51b7 | "" |
| A2c-topics | ERC-3643 | onboardInvestor | 0 | claim_topics=3 | cold | 0.8.17 | 10 | 3327350 | 3327350 | 3327350 | 0.00 | YES | ece51b7 | "" |
| A2c-topics | ERC-3643 | mint | 2 | claim_topics=3 | cold | 0.8.17 | 10 | 265482 | 265482 | 265482 | 0.00 | YES | ece51b7 | "" |
| A2c-topics | ERC-3643 | transfer_eligible | 2 | claim_topics=3 | cold | 0.8.17 | 10 | 253536 | 253536 | 253536 | 0.00 | YES | ece51b7 | "" |
| A2d-modules | ERC-3643 | mint | 5 | compliance_modules=0 | cold | 0.8.17 | 10 | 170414 | 170414 | 170414 | 0.00 | YES | ece51b7 | "" |
| A2d-modules | ERC-3643 | transfer_eligible | 5 | compliance_modules=0 | cold | 0.8.17 | 10 | 158468 | 158468 | 158468 | 0.00 | YES | ece51b7 | "" |
| A2d-modules | ERC-3643 | batchTransfer | 5 | compliance_modules=0 | cold | 0.8.17 | 10 | 322991 | 322991 | 322991 | 0.00 | YES | ece51b7 | "" |
| A2d-modules | ERC-3643 | mint | 5 | compliance_modules=1 | cold | 0.8.17 | 10 | 185884 | 185884 | 185884 | 0.00 | YES | ece51b7 | "" |
| A2d-modules | ERC-3643 | transfer_eligible | 5 | compliance_modules=1 | cold | 0.8.17 | 10 | 174020 | 174020 | 174020 | 0.00 | YES | ece51b7 | "" |
| A2d-modules | ERC-3643 | batchTransfer | 5 | compliance_modules=1 | cold | 0.8.17 | 10 | 352647 | 352647 | 352647 | 0.00 | YES | ece51b7 | "" |
| A2d-modules | ERC-3643 | mint | 5 | compliance_modules=3 | cold | 0.8.17 | 10 | 214525 | 214525 | 214525 | 0.00 | YES | ece51b7 | "" |
| A2d-modules | ERC-3643 | transfer_eligible | 5 | compliance_modules=3 | cold | 0.8.17 | 10 | 199105 | 199105 | 199105 | 0.00 | YES | ece51b7 | "" |
| A2d-modules | ERC-3643 | batchTransfer | 5 | compliance_modules=3 | cold | 0.8.17 | 10 | 397902 | 397902 | 397902 | 0.00 | YES | ece51b7 | "" |
| A2e-partitions | ERC-1400 | issueByPartition | 2 | partitions=1 | cold | 0.8.17 | 10 | 297086 | 297086 | 297086 | 0.00 | YES | ece51b7 | "" |
| A2e-partitions | ERC-1400 | transferByPartition | 2 | partitions=1 | cold | 0.8.17 | 10 | 204249 | 204249 | 204249 | 0.00 | YES | ece51b7 | "" |
| A2e-partitions | ERC-1400 | transferByPartition | 2 | partitions=1 | warm | 0.8.17 | 10 | 105440 | 105440 | 105440 | 0.00 | YES | ece51b7 | "" |
| A2e-partitions | ERC-1400 | issueByPartition | 2 | partitions=3 | cold | 0.8.17 | 10 | 228686 | 228686 | 228686 | 0.00 | YES | ece51b7 | "" |
| A2e-partitions | ERC-1400 | transferByPartition | 2 | partitions=3 | cold | 0.8.17 | 10 | 204249 | 204249 | 204249 | 0.00 | YES | ece51b7 | "" |
| A2e-partitions | ERC-1400 | transferByPartition | 2 | partitions=3 | warm | 0.8.17 | 10 | 105440 | 105440 | 105440 | 0.00 | YES | ece51b7 | "" |
| toolchain-control | Baseline-ERC20A-T2 | deploy | 0 | solc_0.8.29_cancun_oz5 | cold | 0.8.29 | 10 | 512977 | 512977 | 512977 | 0.00 | YES | ece51b7 | "" |
| toolchain-control | Baseline-ERC20A-T2 | mint | 0 | solc_0.8.29_cancun_oz5 | cold | 0.8.29 | 10 | 68427 | 68427 | 68427 | 0.00 | YES | ece51b7 | "" |
| toolchain-control | Baseline-ERC20A-T2 | transfer_eligible | 0 | solc_0.8.29_cancun_oz5 | cold | 0.8.29 | 10 | 51613 | 51613 | 51613 | 0.00 | YES | ece51b7 | "" |
| toolchain-control | Baseline-ERC20A-T2 | transfer_eligible | 0 | solc_0.8.29_cancun_oz5 | warm | 0.8.29 | 10 | 34513 | 34513 | 34513 | 0.00 | YES | ece51b7 | "" |
| toolchain-control | Baseline-ERC20B-T2 | deploy | 0 | solc_0.8.29_cancun_oz5 | cold | 0.8.29 | 10 | 607359 | 607359 | 607359 | 0.00 | YES | ece51b7 | "" |
| toolchain-control | Baseline-ERC20B-T2 | mint | 0 | solc_0.8.29_cancun_oz5 | cold | 0.8.29 | 10 | 70702 | 70702 | 70702 | 0.00 | YES | ece51b7 | "" |
| toolchain-control | Baseline-ERC20B-T2 | transfer_eligible | 0 | solc_0.8.29_cancun_oz5 | cold | 0.8.29 | 10 | 51591 | 51591 | 51591 | 0.00 | YES | ece51b7 | "" |
| toolchain-control | Baseline-ERC20B-T2 | transfer_eligible | 0 | solc_0.8.29_cancun_oz5 | warm | 0.8.29 | 10 | 34491 | 34491 | 34491 | 0.00 | YES | ece51b7 | "" |
| A4-revert-gas | ERC-3643 | transfer_ineligible_revert | 1 | revert_fixed_gaslimit | cold | 0.8.17 | 10 | 0 | 0 | 0 | 0.00 | YES | ece51b7 | NO_RECEIPT: An unknown RPC error occurred. |
| A4-revert-gas | ERC-1400 | transfer_ineligible_revert | 1 | revert_fixed_gaslimit | cold | 0.8.17 | 10 | 0 | 0 | 0 | 0.00 | YES | ece51b7 | NO_RECEIPT: An unknown RPC error occurred. |
| A4-revert-gas | ERC-7943 | transfer_ineligible_revert | 1 | revert_fixed_gaslimit | cold | 0.8.29 | 10 | 0 | 0 | 0 | 0.00 | YES | ece51b7 | NO_RECEIPT: An unknown RPC error occurred. |
