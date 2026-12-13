# 09 - Laporan Lengkap Hasil CSV (`results/`)

Dokumen mandiri ini menghimpun seluruh isi file CSV di dalam folder `results/` pada commit `2b58d82` agar mudah diunggah dan dianalisis di NotebookLM tanpa harus mengunggah file mentah CSV satu per satu.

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

---

## 8. `results/supplement/gas-summary-supplement.csv` (93 baris, agregat dari 930 baris `gas-raw-supplement.csv`)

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

---

## 9. `results/supplement/property-fuzz-256.csv` (12 baris)

| standard | invariant | runs | seed | status | note |
| --- | --- | --- | --- | --- | --- |
| ERC-3643 | totalSupply == sum(balances) | 256 | 20261213 | PASS | verified after each of 256 randomized mint/transfer steps |
| ERC-3643 | transfer_to_unverified_never_succeeds | 256 | 20261213 | PASS | 256 randomized transfer attempts to unverified reverted; balance=0 |
| ERC-3643 | only_authorized_role_can_forceTransfer | 256 | 20261213 | PASS | 256 randomized unauthorized forceTransfer attempts reverted |
| ERC-3643 | frozen_balance_cannot_be_transferred | 256 | 20261213 | PASS | 256 randomized transfer attempts while full balance frozen reverted |
| ERC-1400 | totalSupply == sum(balances) | 256 | 20261213 | PASS | verified after each of 256 randomized mint/transfer steps |
| ERC-1400 | transfer_to_unverified_never_succeeds | 256 | 20261213 | PASS | 256 randomized transfer attempts to unverified reverted; balance=0 |
| ERC-1400 | only_authorized_role_can_forceTransfer | 256 | 20261213 | PASS | 256 randomized unauthorized forceTransfer attempts reverted |
| ERC-1400 | frozen_balance_cannot_be_transferred | 0 | 20261213 | NA_NATIVE | ERC-1400 core does not expose native balance freeze |
| ERC-7943 | totalSupply == sum(balances) | 256 | 20261213 | PASS | verified after each of 256 randomized mint/transfer steps |
| ERC-7943 | transfer_to_unverified_never_succeeds | 256 | 20261213 | PASS | 256 randomized transfer attempts to unverified reverted; balance=0 |
| ERC-7943 | only_authorized_role_can_forceTransfer | 256 | 20261213 | PASS | 256 randomized unauthorized forceTransfer attempts reverted |
| ERC-7943 | frozen_balance_cannot_be_transferred | 256 | 20261213 | PASS | 256 randomized transfer attempts while full balance frozen reverted |

---

## 10. `results/supplement/slither/slither-scope2-classification.csv` (250 baris)

| finding_id | standard | file | detector | impact | confidence | classification | reason |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S2-001 | ERC-3643 | Token.sol | reentrancy-no-eth | Medium | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-002 | ERC-3643 | Token.sol | reentrancy-no-eth | Medium | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-003 | ERC-3643 | Token.sol | tautology | Medium | High | cannot_determine | Detector tautology (Medium); requires manual context review |
| S2-004 | ERC-3643 | Token.sol | missing-zero-check | Low | Medium | true_positive | Missing address(0) validation on administrative setter parameter |
| S2-005 | ERC-3643 | Token.sol | missing-zero-check | Low | Medium | true_positive | Missing address(0) validation on administrative setter parameter |
| S2-006 | ERC-3643 | Token.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-007 | ERC-3643 | Token.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-008 | ERC-3643 | Token.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-009 | ERC-3643 | Token.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-010 | ERC-3643 | Token.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-011 | ERC-3643 | Token.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-012 | ERC-3643 | Token.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-013 | ERC-3643 | Token.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-014 | ERC-3643 | Token.sol | reentrancy-benign | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-015 | ERC-3643 | Token.sol | reentrancy-events | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-016 | ERC-3643 | Token.sol | reentrancy-events | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-017 | ERC-3643 | Token.sol | reentrancy-events | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-018 | ERC-3643 | Token.sol | reentrancy-events | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-019 | ERC-3643 | Token.sol | boolean-equal | Informational | High | false_positive | Style/gas/code-quality notice (boolean-equal), not an exploitable vulnerability |
| S2-020 | ERC-3643 | Token.sol | costly-loop | Informational | Medium | false_positive | Style/gas/code-quality notice (costly-loop), not an exploitable vulnerability |
| S2-021 | ERC-3643 | Token.sol | costly-loop | Informational | Medium | false_positive | Style/gas/code-quality notice (costly-loop), not an exploitable vulnerability |
| S2-022 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-023 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-024 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-025 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-026 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-027 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-028 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-029 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-030 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-031 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-032 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-033 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-034 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-035 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-036 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-037 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-038 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-039 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-040 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-041 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-042 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-043 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-044 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-045 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-046 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-047 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-048 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-049 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-050 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-051 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-052 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-053 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-054 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-055 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-056 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-057 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-058 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-059 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-060 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-061 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-062 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-063 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-064 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-065 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-066 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-067 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-068 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-069 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-070 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-071 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-072 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-073 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-074 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-075 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-076 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-077 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-078 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-079 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-080 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-081 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-082 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-083 | ERC-3643 | Token.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-084 | ERC-3643 | Token.sol | unindexed-event-address | Informational | High | false_positive | Style/gas/code-quality notice (unindexed-event-address), not an exploitable vulnerability |
| S2-085 | ERC-3643 | Token.sol | unindexed-event-address | Informational | High | false_positive | Style/gas/code-quality notice (unindexed-event-address), not an exploitable vulnerability |
| S2-086 | ERC-3643 | Token.sol | unindexed-event-address | Informational | High | false_positive | Style/gas/code-quality notice (unindexed-event-address), not an exploitable vulnerability |
| S2-087 | ERC-3643 | Token.sol | unindexed-event-address | Informational | High | false_positive | Style/gas/code-quality notice (unindexed-event-address), not an exploitable vulnerability |
| S2-088 | ERC-3643 | IdentityRegistry.sol | unused-return | Medium | Medium | cannot_determine | Detector unused-return (Medium); requires manual context review |
| S2-089 | ERC-3643 | IdentityRegistry.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-090 | ERC-3643 | IdentityRegistry.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-091 | ERC-3643 | IdentityRegistry.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-092 | ERC-3643 | IdentityRegistry.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-093 | ERC-3643 | IdentityRegistry.sol | reentrancy-events | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-094 | ERC-3643 | IdentityRegistry.sol | reentrancy-events | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-095 | ERC-3643 | IdentityRegistry.sol | reentrancy-events | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-096 | ERC-3643 | IdentityRegistry.sol | reentrancy-events | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-097 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-098 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-099 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-100 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-101 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-102 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-103 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-104 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-105 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-106 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-107 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-108 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-109 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-110 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-111 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-112 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-113 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-114 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-115 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-116 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-117 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-118 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-119 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-120 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-121 | ERC-3643 | IdentityRegistry.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-122 | ERC-3643 | ModularCompliance.sol | reentrancy-no-eth | Medium | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-123 | ERC-3643 | ModularCompliance.sol | reentrancy-no-eth | Medium | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-124 | ERC-3643 | ModularCompliance.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-125 | ERC-3643 | ModularCompliance.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-126 | ERC-3643 | ModularCompliance.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-127 | ERC-3643 | ModularCompliance.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-128 | ERC-3643 | ModularCompliance.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-129 | ERC-3643 | ModularCompliance.sol | reentrancy-events | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-130 | ERC-3643 | ModularCompliance.sol | reentrancy-events | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-131 | ERC-3643 | ModularCompliance.sol | assembly | Informational | High | false_positive | Style/gas/code-quality notice (assembly), not an exploitable vulnerability |
| S2-132 | ERC-3643 | ModularCompliance.sol | assembly | Informational | High | false_positive | Style/gas/code-quality notice (assembly), not an exploitable vulnerability |
| S2-133 | ERC-3643 | ModularCompliance.sol | costly-loop | Informational | Medium | false_positive | Style/gas/code-quality notice (costly-loop), not an exploitable vulnerability |
| S2-134 | ERC-3643 | ModularCompliance.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-135 | ERC-3643 | ModularCompliance.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-136 | ERC-3643 | ModularCompliance.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-137 | ERC-3643 | ModularCompliance.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-138 | ERC-3643 | ModularCompliance.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-139 | ERC-3643 | ModularCompliance.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-140 | ERC-3643 | ModularCompliance.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-141 | ERC-3643 | ModularCompliance.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-142 | ERC-3643 | ModularCompliance.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-143 | ERC-3643 | ModularCompliance.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-144 | ERC-3643 | ModularCompliance.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-145 | ERC-3643 | ModularCompliance.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-146 | ERC-3643 | ModularCompliance.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-147 | ERC-3643 | ModularCompliance.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-148 | ERC-3643 | ModularCompliance.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-149 | ERC-3643 | ModularCompliance.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-150 | ERC-3643 | ModularCompliance.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-151 | ERC-3643 | ModularCompliance.sol | unindexed-event-address | Informational | High | false_positive | Style/gas/code-quality notice (unindexed-event-address), not an exploitable vulnerability |
| S2-152 | ERC-3643 | ModularCompliance.sol | unindexed-event-address | Informational | High | false_positive | Style/gas/code-quality notice (unindexed-event-address), not an exploitable vulnerability |
| S2-153 | ERC-3643 | ModularCompliance.sol | unindexed-event-address | Informational | High | false_positive | Style/gas/code-quality notice (unindexed-event-address), not an exploitable vulnerability |
| S2-154 | ERC-3643 | ModularCompliance.sol | unindexed-event-address | Informational | High | false_positive | Style/gas/code-quality notice (unindexed-event-address), not an exploitable vulnerability |
| S2-155 | ERC-3643 | CountryAllowModule.sol | boolean-equal | Informational | High | false_positive | Style/gas/code-quality notice (boolean-equal), not an exploitable vulnerability |
| S2-156 | ERC-3643 | CountryAllowModule.sol | boolean-equal | Informational | High | false_positive | Style/gas/code-quality notice (boolean-equal), not an exploitable vulnerability |
| S2-157 | ERC-3643 | CountryAllowModule.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-158 | ERC-3643 | CountryAllowModule.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-159 | ERC-3643 | CountryAllowModule.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-160 | ERC-3643 | CountryAllowModule.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-161 | ERC-3643 | CountryAllowModule.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-162 | ERC-3643 | CountryAllowModule.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-163 | ERC-3643 | CountryAllowModule.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-164 | ERC-3643 | CountryAllowModule.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-165 | ERC-3643 | CountryAllowModule.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-166 | ERC-3643 | CountryAllowModule.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-167 | ERC-3643 | CountryAllowModule.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-168 | ERC-3643 | CountryAllowModule.sol | unindexed-event-address | Informational | High | false_positive | Style/gas/code-quality notice (unindexed-event-address), not an exploitable vulnerability |
| S2-169 | ERC-3643 | CountryAllowModule.sol | unindexed-event-address | Informational | High | false_positive | Style/gas/code-quality notice (unindexed-event-address), not an exploitable vulnerability |
| S2-170 | ERC-3643 | CountryAllowModule.sol | unindexed-event-address | Informational | High | false_positive | Style/gas/code-quality notice (unindexed-event-address), not an exploitable vulnerability |
| S2-171 | ERC-3643 | CountryAllowModule.sol | unindexed-event-address | Informational | High | false_positive | Style/gas/code-quality notice (unindexed-event-address), not an exploitable vulnerability |
| S2-172 | ERC-3643 | CountryAllowModule.sol | unindexed-event-address | Informational | High | false_positive | Style/gas/code-quality notice (unindexed-event-address), not an exploitable vulnerability |
| S2-173 | ERC-3643 | CountryAllowModule.sol | unindexed-event-address | Informational | High | false_positive | Style/gas/code-quality notice (unindexed-event-address), not an exploitable vulnerability |
| S2-174 | ERC-1400 | ERC1400.sol | divide-before-multiply | Medium | Medium | cannot_determine | Detector divide-before-multiply (Medium); requires manual context review |
| S2-175 | ERC-1400 | ERC1400.sol | reentrancy-no-eth | Medium | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-176 | ERC-1400 | ERC1400.sol | reentrancy-no-eth | Medium | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-177 | ERC-1400 | ERC1400.sol | reentrancy-no-eth | Medium | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-178 | ERC-1400 | ERC1400.sol | reentrancy-no-eth | Medium | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-179 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-180 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-181 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-182 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-183 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-184 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-185 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-186 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-187 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-188 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-189 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-190 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-191 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-192 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-193 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-194 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-195 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-196 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-197 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-198 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-199 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-200 | ERC-1400 | ERC1400.sol | calls-loop | Low | Medium | true_positive | External call inside loop; potential gas/DoS scaling risk |
| S2-201 | ERC-1400 | ERC1400.sol | reentrancy-benign | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-202 | ERC-1400 | ERC1400.sol | reentrancy-benign | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-203 | ERC-1400 | ERC1400.sol | reentrancy-benign | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-204 | ERC-1400 | ERC1400.sol | reentrancy-benign | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-205 | ERC-1400 | ERC1400.sol | reentrancy-benign | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-206 | ERC-1400 | ERC1400.sol | reentrancy-events | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-207 | ERC-1400 | ERC1400.sol | reentrancy-events | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-208 | ERC-1400 | ERC1400.sol | reentrancy-events | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-209 | ERC-1400 | ERC1400.sol | reentrancy-events | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-210 | ERC-1400 | ERC1400.sol | reentrancy-events | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-211 | ERC-1400 | ERC1400.sol | reentrancy-events | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-212 | ERC-1400 | ERC1400.sol | reentrancy-events | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-213 | ERC-1400 | ERC1400.sol | reentrancy-events | Low | Medium | false_positive | No ETH transfer; calls target owner-configured registries/extensions |
| S2-214 | ERC-1400 | ERC1400.sol | timestamp | Low | Medium | false_positive | block.timestamp used for metadata/document checks, not randomness |
| S2-215 | ERC-1400 | ERC1400.sol | timestamp | Low | Medium | false_positive | block.timestamp used for metadata/document checks, not randomness |
| S2-216 | ERC-1400 | ERC1400.sol | assembly | Informational | High | false_positive | Style/gas/code-quality notice (assembly), not an exploitable vulnerability |
| S2-217 | ERC-1400 | ERC1400.sol | assembly | Informational | High | false_positive | Style/gas/code-quality notice (assembly), not an exploitable vulnerability |
| S2-218 | ERC-1400 | ERC1400.sol | dead-code | Informational | Medium | false_positive | Style/gas/code-quality notice (dead-code), not an exploitable vulnerability |
| S2-219 | ERC-1400 | ERC1400.sol | dead-code | Informational | Medium | false_positive | Style/gas/code-quality notice (dead-code), not an exploitable vulnerability |
| S2-220 | ERC-1400 | ERC1400.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-221 | ERC-1400 | ERC1400.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-222 | ERC-1400 | ERC1400.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-223 | ERC-1400 | ERC1400.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-224 | ERC-1400 | ERC1400.sol | cache-array-length | Optimization | High | false_positive | Style/gas/code-quality notice (cache-array-length), not an exploitable vulnerability |
| S2-225 | ERC-1400 | ERC1400.sol | immutable-states | Optimization | High | false_positive | Style/gas/code-quality notice (immutable-states), not an exploitable vulnerability |
| S2-226 | ERC-1400 | ERC1400TokensValidator.sol | divide-before-multiply | Medium | Medium | cannot_determine | Detector divide-before-multiply (Medium); requires manual context review |
| S2-227 | ERC-1400 | ERC1400TokensValidator.sol | uninitialized-local | Medium | Medium | cannot_determine | Detector uninitialized-local (Medium); requires manual context review |
| S2-228 | ERC-1400 | ERC1400TokensValidator.sol | unused-return | Medium | Medium | cannot_determine | Detector unused-return (Medium); requires manual context review |
| S2-229 | ERC-1400 | ERC1400TokensValidator.sol | timestamp | Low | Medium | false_positive | block.timestamp used for metadata/document checks, not randomness |
| S2-230 | ERC-1400 | ERC1400TokensValidator.sol | timestamp | Low | Medium | false_positive | block.timestamp used for metadata/document checks, not randomness |
| S2-231 | ERC-1400 | ERC1400TokensValidator.sol | timestamp | Low | Medium | false_positive | block.timestamp used for metadata/document checks, not randomness |
| S2-232 | ERC-1400 | ERC1400TokensValidator.sol | timestamp | Low | Medium | false_positive | block.timestamp used for metadata/document checks, not randomness |
| S2-233 | ERC-1400 | ERC1400TokensValidator.sol | timestamp | Low | Medium | false_positive | block.timestamp used for metadata/document checks, not randomness |
| S2-234 | ERC-1400 | ERC1400TokensValidator.sol | timestamp | Low | Medium | false_positive | block.timestamp used for metadata/document checks, not randomness |
| S2-235 | ERC-1400 | ERC1400TokensValidator.sol | timestamp | Low | Medium | false_positive | block.timestamp used for metadata/document checks, not randomness |
| S2-236 | ERC-1400 | ERC1400TokensValidator.sol | timestamp | Low | Medium | false_positive | block.timestamp used for metadata/document checks, not randomness |
| S2-237 | ERC-1400 | ERC1400TokensValidator.sol | assembly | Informational | High | false_positive | Style/gas/code-quality notice (assembly), not an exploitable vulnerability |
| S2-238 | ERC-1400 | ERC1400TokensValidator.sol | assembly | Informational | High | false_positive | Style/gas/code-quality notice (assembly), not an exploitable vulnerability |
| S2-239 | ERC-1400 | ERC1400TokensValidator.sol | assembly | Informational | High | false_positive | Style/gas/code-quality notice (assembly), not an exploitable vulnerability |
| S2-240 | ERC-1400 | ERC1400TokensValidator.sol | dead-code | Informational | Medium | false_positive | Style/gas/code-quality notice (dead-code), not an exploitable vulnerability |
| S2-241 | ERC-1400 | ERC1400TokensValidator.sol | dead-code | Informational | Medium | false_positive | Style/gas/code-quality notice (dead-code), not an exploitable vulnerability |
| S2-242 | ERC-1400 | ERC1400TokensValidator.sol | dead-code | Informational | Medium | false_positive | Style/gas/code-quality notice (dead-code), not an exploitable vulnerability |
| S2-243 | ERC-1400 | ERC1400TokensValidator.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-244 | ERC-1400 | ERC1400TokensValidator.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-245 | ERC-1400 | ERC1400TokensValidator.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-246 | ERC-1400 | ERC1400TokensValidator.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |
| S2-247 | ERC-1400 | ERC1400TokensValidator.sol | too-many-digits | Informational | Medium | false_positive | Style/gas/code-quality notice (too-many-digits), not an exploitable vulnerability |
| S2-248 | ERC-1400 | ERC1400TokensValidator.sol | unimplemented-functions | Informational | High | false_positive | Style/gas/code-quality notice (unimplemented-functions), not an exploitable vulnerability |
| S2-249 | ERC-1400 | ERC1400TokensValidator.sol | unused-state | Informational | High | false_positive | Style/gas/code-quality notice (unused-state), not an exploitable vulnerability |
| S2-250 | ERC-7943 | uRWA20.sol | naming-convention | Informational | High | false_positive | Style/gas/code-quality notice (naming-convention), not an exploitable vulnerability |

---

## 11. `results/supplement/bytecode-size-supplement.csv` (3 baris)

| contract_name | source_name | solc_version | creation_bytecode_bytes | deployed_bytecode_bytes | eip170_limit_bytes | pct_of_limit |
| --- | --- | --- | --- | --- | --- | --- |
| SupplyLimitModule | project/lib/T-REX/contracts/compliance/modular/modules/SupplyLimitModule.sol | 0.8.17 | 2234 | 2202 | 24576 | 8.96 |
| BaselineERC20A_T2 | project/contracts/benchmark/toolchain-control/BaselineERC20A_T2.sol | 0.8.29 | 2534 | 1862 | 24576 | 7.58 |
| BaselineERC20B_T2 | project/contracts/benchmark/toolchain-control/BaselineERC20B_T2.sol | 0.8.29 | 2987 | 2178 | 24576 | 8.86 |
