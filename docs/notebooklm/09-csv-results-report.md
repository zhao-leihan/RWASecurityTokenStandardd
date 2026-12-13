# 09 - Laporan Lengkap Hasil CSV (`results/`)

Dokumen mandiri ini menghimpun seluruh isi file CSV di dalam folder `results/` pada commit `557725c` agar mudah diunggah dan dianalisis di NotebookLM tanpa harus mengunggah file mentah CSV satu per satu.

> Catatan: `results/gas/gas-raw.csv` berisi **360 baris** pengukuran mentah (10 repetisi × 36 kelompok). Seluruh statistik agregat (`median`, `min`, `max`, `stddev`, `deterministic`) ditampilkan lengkap melalui `gas-summary.csv` di bawah.

---

## 1. `results/bytecode-size.csv` (23 baris)

| contract_name | source_name | solc_version | creation_bytecode_bytes | deployed_bytecode_bytes | eip170_limit_bytes | pct_of_limit |
| --- | --- | --- | --- | --- | --- | --- |
| BaselineERC20A | project/contracts/benchmark/BaselineERC20A.sol | 0.8.17 | 3127 | 2367 | 24576 | 9.63 |
| BaselineERC20B | project/contracts/benchmark/BaselineERC20B.sol | 0.8.17 | 3679 | 2807 | 24576 | 11.42 |
| Token | project/lib/T-REX/contracts/token/Token.sol | 0.8.17 | 14287 | 14245 | 24576 | 57.96 |
| IdentityRegistry | project/lib/T-REX/contracts/registry/implementation/IdentityRegistry.sol | 0.8.17 | 6942 | 6910 | 24576 | 28.12 |
| IdentityRegistryStorage | project/lib/T-REX/contracts/registry/implementation/IdentityRegistryStorage.sol | 0.8.17 | 4566 | 4534 | 24576 | 18.45 |
| ClaimTopicsRegistry | project/lib/T-REX/contracts/registry/implementation/ClaimTopicsRegistry.sol | 0.8.17 | 2019 | 1987 | 24576 | 8.09 |
| TrustedIssuersRegistry | project/lib/T-REX/contracts/registry/implementation/TrustedIssuersRegistry.sol | 0.8.17 | 5233 | 5201 | 24576 | 21.16 |
| ModularCompliance | project/lib/T-REX/contracts/compliance/modular/ModularCompliance.sol | 0.8.17 | 5651 | 5619 | 24576 | 22.86 |
| CountryAllowModule | project/lib/T-REX/contracts/compliance/modular/modules/CountryAllowModule.sol | 0.8.17 | 3520 | 3488 | 24576 | 14.19 |
| CountryRestrictModule | project/lib/T-REX/contracts/compliance/modular/modules/CountryRestrictModule.sol | 0.8.17 | 4093 | 4061 | 24576 | 16.52 |
| TokenProxy | project/lib/T-REX/contracts/proxy/TokenProxy.sol | 0.8.17 | 3333 | 1604 | 24576 | 6.53 |
| IdentityRegistryProxy | project/lib/T-REX/contracts/proxy/IdentityRegistryProxy.sol | 0.8.17 | 2495 | 1604 | 24576 | 6.53 |
| IdentityRegistryStorageProxy | project/lib/T-REX/contracts/proxy/IdentityRegistryStorageProxy.sol | 0.8.17 | 2300 | 1604 | 24576 | 6.53 |
| ClaimTopicsRegistryProxy | project/lib/T-REX/contracts/proxy/ClaimTopicsRegistryProxy.sol | 0.8.17 | 2300 | 1604 | 24576 | 6.53 |
| TrustedIssuersRegistryProxy | project/lib/T-REX/contracts/proxy/TrustedIssuersRegistryProxy.sol | 0.8.17 | 2300 | 1604 | 24576 | 6.53 |
| ModularComplianceProxy | project/lib/T-REX/contracts/proxy/ModularComplianceProxy.sol | 0.8.17 | 2300 | 1604 | 24576 | 6.53 |
| TREXImplementationAuthority | project/lib/T-REX/contracts/proxy/authority/TREXImplementationAuthority.sol | 0.8.17 | 9462 | 8995 | 24576 | 36.60 |
| Identity | project/lib/ONCHAINID/contracts/Identity.sol | 0.8.17 | 10818 | 10053 | 24576 | 40.91 |
| ClaimIssuer | project/lib/ONCHAINID/contracts/ClaimIssuer.sol | 0.8.17 | 12428 | 11687 | 24576 | 47.55 |
| ERC1400 | project/lib/UniversalToken/contracts/ERC1400.sol | 0.8.17 | 20810 | 17751 | 24576 | 72.23 |
| ERC1400TokensValidator | project/lib/UniversalToken/contracts/extensions/tokenExtensions/ERC1400TokensValidator.sol | 0.8.17 | 21925 | 21681 | 24576 | 88.22 |
| ERC1400TokensChecker | project/lib/UniversalToken/contracts/extensions/tokenExtensions/ERC1400TokensChecker.sol | 0.8.17 | 3410 | 3177 | 24576 | 12.93 |
| uRWA20 | project/contracts/vendor/uRWA20/uRWA20.sol | 0.8.29 | 7567 | 6325 | 24576 | 25.74 |

---

## 2. `results/functional/functional-matrix.csv` (36 baris)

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

---

## 3. `results/gas/gas-summary.csv` (36 baris, agregat dari 360 baris `gas-raw.csv`)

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

---

## 4. `results/invariants/property-fuzz-results.csv` (12 baris)

| standard | invariant | runs | seed | status | note |
| --- | --- | --- | --- | --- | --- |
| ERC-3643 | totalSupply == sum(balances) | 25 | 20261213 | PASS | verified after each randomized step |
| ERC-3643 | transfer_to_unverified_never_succeeds | 25 | 20261213 | PASS | unverified balance remained 0 across all steps |
| ERC-3643 | only_authorized_role_can_forceTransfer | 25 | 20261213 | PASS | unauthorized wallet reverted on all attempts |
| ERC-3643 | frozen_balance_cannot_be_transferred | 1 | 20261213 | PASS | transfer reverted when full balance frozen |
| ERC-1400 | totalSupply == sum(balances) | 25 | 20261213 | PASS | verified after each randomized step |
| ERC-1400 | transfer_to_unverified_never_succeeds | 25 | 20261213 | PASS | unverified balance remained 0 across all steps |
| ERC-1400 | only_authorized_role_can_forceTransfer | 25 | 20261213 | PASS | unauthorized wallet reverted on all attempts |
| ERC-1400 | frozen_balance_cannot_be_transferred | 0 | 20261213 | NA_NATIVE | ERC-1400 core does not expose native partial/address balance freeze |
| ERC-7943 | totalSupply == sum(balances) | 25 | 20261213 | PASS | verified after each randomized step |
| ERC-7943 | transfer_to_unverified_never_succeeds | 25 | 20261213 | PASS | unverified balance remained 0 across all steps |
| ERC-7943 | only_authorized_role_can_forceTransfer | 25 | 20261213 | PASS | unauthorized wallet reverted on all attempts |
| ERC-7943 | frozen_balance_cannot_be_transferred | 1 | 20261213 | PASS | transfer reverted when full balance frozen |

---

## 5. `results/slither/slither-findings-classification.csv` (140 baris)

| finding_id | standard | detector | impact | confidence | classification | reason |
| --- | --- | --- | --- | --- | --- | --- |
| ERC3643-001 | ERC-3643 | reentrancy-no-eth | Medium | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC3643-002 | ERC-3643 | reentrancy-no-eth | Medium | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC3643-003 | ERC-3643 | tautology | Medium | High | cannot_determine | Detector tautology flagged (Medium); requires manual context review |
| ERC3643-004 | ERC-3643 | missing-zero-check | Low | Medium | true_positive | Missing address(0) check on administrative setter parameter |
| ERC3643-005 | ERC-3643 | missing-zero-check | Low | Medium | true_positive | Missing address(0) check on administrative setter parameter |
| ERC3643-006 | ERC-3643 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC3643-007 | ERC-3643 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC3643-008 | ERC-3643 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC3643-009 | ERC-3643 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC3643-010 | ERC-3643 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC3643-011 | ERC-3643 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC3643-012 | ERC-3643 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC3643-013 | ERC-3643 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC3643-014 | ERC-3643 | reentrancy-benign | Low | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC3643-015 | ERC-3643 | reentrancy-events | Low | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC3643-016 | ERC-3643 | reentrancy-events | Low | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC3643-017 | ERC-3643 | reentrancy-events | Low | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC3643-018 | ERC-3643 | reentrancy-events | Low | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC3643-019 | ERC-3643 | boolean-equal | Informational | High | false_positive | Style/gas/code-quality notice (boolean-equal), not an exploitable vulnerability |
| ERC3643-020 | ERC-3643 | costly-loop | Informational | Medium | false_positive | Style/gas/code-quality notice (costly-loop), not an exploitable vulnerability |
| ERC3643-021 | ERC-3643 | costly-loop | Informational | Medium | false_positive | Style/gas/code-quality notice (costly-loop), not an exploitable vulnerability |
| ERC3643-022 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-023 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-024 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-025 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-026 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-027 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-028 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-029 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-030 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-031 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-032 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-033 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-034 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-035 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-036 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-037 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-038 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-039 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-040 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-041 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-042 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-043 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-044 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-045 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-046 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-047 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-048 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-049 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-050 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-051 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-052 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-053 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-054 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-055 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-056 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-057 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-058 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-059 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-060 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-061 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-062 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-063 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-064 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-065 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-066 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-067 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-068 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-069 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-070 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-071 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-072 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-073 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-074 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-075 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-076 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-077 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-078 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-079 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-080 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-081 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-082 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-083 | ERC-3643 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC3643-084 | ERC-3643 | unindexed-event-address | Informational | High | false_positive | Style/gas/code-quality notice (unindexed-event-address), not an exploitable vulnerability |
| ERC3643-085 | ERC-3643 | unindexed-event-address | Informational | High | false_positive | Style/gas/code-quality notice (unindexed-event-address), not an exploitable vulnerability |
| ERC3643-086 | ERC-3643 | unindexed-event-address | Informational | High | false_positive | Style/gas/code-quality notice (unindexed-event-address), not an exploitable vulnerability |
| ERC3643-087 | ERC-3643 | unindexed-event-address | Informational | High | false_positive | Style/gas/code-quality notice (unindexed-event-address), not an exploitable vulnerability |
| ERC1400-001 | ERC-1400 | divide-before-multiply | Medium | Medium | cannot_determine | Detector divide-before-multiply flagged (Medium); requires manual context review |
| ERC1400-002 | ERC-1400 | reentrancy-no-eth | Medium | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC1400-003 | ERC-1400 | reentrancy-no-eth | Medium | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC1400-004 | ERC-1400 | reentrancy-no-eth | Medium | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC1400-005 | ERC-1400 | reentrancy-no-eth | Medium | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC1400-006 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-007 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-008 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-009 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-010 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-011 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-012 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-013 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-014 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-015 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-016 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-017 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-018 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-019 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-020 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-021 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-022 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-023 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-024 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-025 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-026 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-027 | ERC-1400 | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk as list grows |
| ERC1400-028 | ERC-1400 | reentrancy-benign | Low | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC1400-029 | ERC-1400 | reentrancy-benign | Low | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC1400-030 | ERC-1400 | reentrancy-benign | Low | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC1400-031 | ERC-1400 | reentrancy-benign | Low | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC1400-032 | ERC-1400 | reentrancy-benign | Low | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC1400-033 | ERC-1400 | reentrancy-events | Low | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC1400-034 | ERC-1400 | reentrancy-events | Low | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC1400-035 | ERC-1400 | reentrancy-events | Low | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC1400-036 | ERC-1400 | reentrancy-events | Low | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC1400-037 | ERC-1400 | reentrancy-events | Low | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC1400-038 | ERC-1400 | reentrancy-events | Low | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC1400-039 | ERC-1400 | reentrancy-events | Low | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC1400-040 | ERC-1400 | reentrancy-events | Low | Medium | false_positive | No ETH transfer; external calls target owner-configured registries/extensions (review if untrusted extensions are allowed) |
| ERC1400-041 | ERC-1400 | timestamp | Low | Medium | false_positive | block.timestamp used for document metadata checks rather than randomness/short deadline |
| ERC1400-042 | ERC-1400 | timestamp | Low | Medium | false_positive | block.timestamp used for document metadata checks rather than randomness/short deadline |
| ERC1400-043 | ERC-1400 | assembly | Informational | High | false_positive | Style/gas/code-quality notice (assembly), not an exploitable vulnerability |
| ERC1400-044 | ERC-1400 | assembly | Informational | High | false_positive | Style/gas/code-quality notice (assembly), not an exploitable vulnerability |
| ERC1400-045 | ERC-1400 | dead-code | Informational | Medium | false_positive | Style/gas/code-quality notice (dead-code), not an exploitable vulnerability |
| ERC1400-046 | ERC-1400 | dead-code | Informational | Medium | false_positive | Style/gas/code-quality notice (dead-code), not an exploitable vulnerability |
| ERC1400-047 | ERC-1400 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC1400-048 | ERC-1400 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC1400-049 | ERC-1400 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC1400-050 | ERC-1400 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| ERC1400-051 | ERC-1400 | cache-array-length | Optimization | High | false_positive | Style/gas/code-quality notice (cache-array-length), not an exploitable vulnerability |
| ERC1400-052 | ERC-1400 | immutable-states | Optimization | High | false_positive | Style/gas/code-quality notice (immutable-states), not an exploitable vulnerability |
| ERC7943-001 | ERC-7943 | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |

---

## 6. `results/privileged-inventory.csv` (15 baris)

| standard | contract | role | callable_functions | impact | access_control_mechanism |
| --- | --- | --- | --- | --- | --- |
| ERC-3643 | Token | Owner | addAgent, removeAgent, setName, setSymbol, setOnchainID, setIdentityRegistry, setCompliance | Full governance over registries, compliance binding, and agent appointment | OwnableUpgradeable (onlyOwner) |
| ERC-3643 | Token | Agent | mint, burn, forcedTransfer, freezePartialTokens, unfreezePartialTokens, setAddressFrozen, pause, unpause, recoveryAddress | Can mint/burn, freeze balances, force transfer, pause token, recover wallets | AgentRoleUpgradeable (onlyAgent) |
| ERC-3643 | IdentityRegistry | Owner | addAgent, removeAgent, setIdentityRegistryStorage, setClaimTopicsRegistry, setTrustedIssuersRegistry | Controls trust roots for KYC verification | OwnableUpgradeable (onlyOwner) |
| ERC-3643 | IdentityRegistry | Agent | registerIdentity, deleteIdentity, updateIdentity, updateCountry, batchRegisterIdentity | Controls who can hold/receive tokens | AgentRoleUpgradeable (onlyAgent) |
| ERC-3643 | TREXImplementationAuthority | Owner | addAndUseTREXVersion, useTREXVersion, changeImplementationAuthority | Can upgrade logic contracts behind all bound proxies | Ownable (onlyOwner) |
| ERC-1400 | ERC1400 | Owner | setControllers, setPartitionControllers, setTokenExtension, setDocument, removeDocument, renounceIssuance, renounceControl | Can appoint global/partition controllers, replace validator extensions, manage documents | Ownable (onlyOwner) |
| ERC-1400 | ERC1400 | Minter | issue, issueByPartition | Can mint tokens into any partition | MinterRole (onlyMinter) |
| ERC-1400 | ERC1400 | Controller | operatorTransferByPartition, operatorRedeemByPartition | Can force transfer or redeem tokens across holders while isControllable is true | Controller mapping (_isController / _isPartitionController) |
| ERC-1400 | ERC1400TokensValidator | AllowlistAdmin / BlocklistAdmin / Pauser | addAllowlisted, removeAllowlisted, addBlocklisted, removeBlocklisted, pause, unpause, registerTokenSetup | Controls investor eligibility lists and pausing via ERC-1820 hook | Per-token role mappings in ERC1400TokensValidator |
| ERC-7943 | uRWA20 | DEFAULT_ADMIN_ROLE | grantRole, revokeRole | Can grant or revoke all operational roles including mint/freeze/forceTransfer/whitelist | OpenZeppelin AccessControlEnumerable |
| ERC-7943 | uRWA20 | MINTER_ROLE | mint | Can mint tokens to any whitelisted address | AccessControlEnumerable (onlyRole) |
| ERC-7943 | uRWA20 | BURNER_ROLE | burn | Can burn tokens from caller's own balance | AccessControlEnumerable (onlyRole) |
| ERC-7943 | uRWA20 | FREEZING_ROLE | setFrozenTokens | Can freeze or unfreeze arbitrary token amounts per wallet | AccessControlEnumerable (onlyRole) |
| ERC-7943 | uRWA20 | WHITELIST_ROLE | changeSendWhitelist, changeReceiveWhitelist | Controls send/receive eligibility for all wallets | AccessControlEnumerable (onlyRole) |
| ERC-7943 | uRWA20 | FORCE_TRANSFER_ROLE | forcedTransfer | Can forcibly move tokens between wallets (auto-reduces excess frozen balance) | AccessControlEnumerable (onlyRole) |

---

## 7. `results/compliance/compliance-matrix.csv` (10 baris)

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
