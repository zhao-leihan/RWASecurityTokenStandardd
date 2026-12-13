# 06 - Hasil Analisis Keamanan & Inventaris Kekuasaan

> Penafian: Hasil ini **bukan** klaim bahwa salah satu standar "aman" atau "memenuhi POJK".

Sumber: `results/slither/`, `results/invariants/`, `results/privileged-inventory.csv`, `results/audit-references.md` (commit `692f912`).

## A. Hasil Analisis Statis Slither (`results/slither/slither-summary.md`)

# Ringkasan Temuan Slither 0.11.6

- **Metode**: `slither . --compile-force-framework hardhat` gagal pada `crytic-compile` (lihat `results/slither/slither-hardhat3-test.txt` — `Unknown file: @openzeppelin\contracts\access\extensions\AccessControlEnumerable.sol` akibat alias OZ v5 di Hardhat 3).
- **Fallback yang berhasil**: Slither dijalankan langsung pada kontrak utama tiap standar dengan `solc` yang dipin (`0.8.17` untuk `Token.sol` & `ERC1400.sol`; `0.8.29` untuk `uRWA20.sol`) dan `--solc-remaps` tanpa mengubah kode pihak ketiga.

## Jumlah Temuan per Standar & Impact

| Standar | File Target | solc | Total | High | Medium | Low | Informational | Optimization |
|---|---|---|---:|---:|---:|---:|---:|---:|
| ERC-3643 | `lib/T-REX/contracts/token/Token.sol` | `0.8.17` | 87 | 0 | 3 | 15 | 69 | 0 |
| ERC-1400 | `lib/UniversalToken/contracts/ERC1400.sol` | `0.8.17` | 52 | 0 | 5 | 37 | 8 | 2 |
| ERC-7943 | `contracts/vendor/uRWA20/uRWA20.sol` | `0.8.29` | 1 | 0 | 0 | 0 | 1 | 0 |

### Klasifikasi Lengkap 140 Temuan (`results/slither/slither-findings-classification.csv`)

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

## B. Hasil Pengujian Properti & Invarian

### 1. Solidity Fuzz Tests — Khusus `uRWA20` / ERC-7943 (`results/invariants/solidity-fuzz-output.txt`)
> Catatan cakupan: `test/invariants/ComplianceInvariants.t.sol` (`solc 0.8.29`) **hanya menguji kontrak `uRWA20` (ERC-7943)**, bukan ketiga standar.
```text
Compiled 1 Solidity file with solc 0.8.29 (evm target: cancun)

Running Solidity tests

  test/invariants/ComplianceInvariants.t.sol:ComplianceInvariantsTest
    ✔ testFuzz_TotalSupplyMatchesSum(uint96,uint96) (runs: 256)
    ✔ testFuzz_MintToUnverifiedReverts(uint96) (runs: 256)
    ✔ testFuzz_FrozenCannotTransfer(uint96,uint96) (runs: 256)
    ✔ testFuzz_ForceTransferPreservesTotalSupply(uint96,uint96) (runs: 256)


  4 passing
```

### 2. Cross-Standard Seeded Property Fuzz — Lintas 3 Standar (`results/invariants/property-fuzz-results.csv`, 25 steps)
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

### 3. Perluasan Cross-Standard Seeded Property Fuzz — 256 Runs per Invarian (`results/supplement/property-fuzz-256.csv`, Sesi 6B)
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

## B2. Slither Cakupan 2 — Jalur Kepatuhan Inti (`results/supplement/slither/slither-scope2-summary.md`, Sesi 6B)

# Ringkasan Temuan Slither 0.11.6 — Cakupan 2 (Jalur Kepatuhan Inti)

- **Metode**: fallback langsung pada masing-masing berkas sumber dengan `solc` terpin dan `--solc-remaps`, menyaring path `node_modules` (OpenZeppelin / dependensi pustaka).
- **Peringatan validitas**: jumlah temuan **tetap bergantung pada ukuran, jumlah berkas, dan kompleksitas kode** yang dianalisis. Angka di bawah ini **tidak boleh dibandingkan langsung** sebagai ukuran bahwa satu standar "lebih aman" daripada standar lainnya.

## Ringkasan per Standar

| Standar | Kumpulan Berkas | Total | High | Medium | Low | Informational | Optimization |
|---|---|---:|---:|---:|---:|---:|---:|
| ERC-3643 | `Token.sol`, `IdentityRegistry.sol`, `ModularCompliance.sol`, `CountryAllowModule.sol` | 173 | 0 | 6 | 30 | 137 | 0 |
| ERC-1400 | `ERC1400.sol`, `ERC1400TokensValidator.sol` | 76 | 0 | 8 | 45 | 21 | 2 |
| ERC-7943 | `uRWA20.sol` | 1 | 0 | 0 | 0 | 1 | 0 |

## Rincian per Berkas

| Standar | Berkas | solc | Total | High | Medium | Low | Informational | Optimization |
|---|---|---|---:|---:|---:|---:|---:|---:|
| ERC-3643 | `lib/T-REX/contracts/token/Token.sol` | `0.8.17` | 87 | 0 | 3 | 15 | 69 | 0 |
| ERC-3643 | `lib/T-REX/contracts/registry/implementation/IdentityRegistry.sol` | `0.8.17` | 34 | 0 | 1 | 8 | 25 | 0 |
| ERC-3643 | `lib/T-REX/contracts/compliance/modular/ModularCompliance.sol` | `0.8.17` | 33 | 0 | 2 | 7 | 24 | 0 |
| ERC-3643 | `lib/T-REX/contracts/compliance/modular/modules/CountryAllowModule.sol` | `0.8.17` | 19 | 0 | 0 | 0 | 19 | 0 |
| ERC-1400 | `lib/UniversalToken/contracts/ERC1400.sol` | `0.8.17` | 52 | 0 | 5 | 37 | 8 | 2 |
| ERC-1400 | `lib/UniversalToken/contracts/extensions/tokenExtensions/ERC1400TokensValidator.sol` | `0.8.17` | 24 | 0 | 3 | 8 | 13 | 0 |
| ERC-7943 | `contracts/vendor/uRWA20/uRWA20.sol` | `0.8.29` | 1 | 0 | 0 | 0 | 1 | 0 |

## C. Inventaris Kekuasaan (`results/privileged-inventory.csv`)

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

## D. Rujukan Audit Publik (`results/audit-references.md`)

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

