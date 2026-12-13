# 03 - Skenario Obligasi Korporasi & Pemetaan Adapter

Sumber: `docs/scenario.md`, `test/functional/adapters.ts` (commit `946b7b8`).

# Pemetaan Skenario Obligasi Korporasi ke Operasi Standar

Dokumen ini memetakan setiap operasi pengujian kepatuhan fungsional pada skenario obligasi korporasi ke fungsi aktual pada tiga implementasi referensi yang dipin di repo ini.

## Tabel Pemetaan Operasi

| Operasi Adapter | ERC-3643 (T-REX `4.1.3` + ONCHAINID `2.2.1`) | ERC-1400 (`UniversalToken` @ `54320c6` + `ERC1400TokensValidator`) | ERC-7943 (`uRWA20` @ `ethereum/ERCs` `dbd48a2`) |
|---|---|---|---|
| `deploy` | Deploy & `init` `TrustedIssuersRegistry`, `ClaimTopicsRegistry`, `IdentityRegistryStorage`, `IdentityRegistry`, `ModularCompliance`, `Token`, `ClaimIssuer`; `bindIdentityRegistry`, `bindToken`, `addClaimTopic(1)`, `addTrustedIssuer`, `addKey` (purpose 3), `addAgent` (termasuk `Token` sebagai agent `IdentityRegistry`), `unpause` | Etch `MockERC1820Registry` di `0x1820...faD24` (khusus simulasi lokal); deploy `ERC1400` + `ERC1400TokensValidator`; `setTokenExtension`; `registerTokenSetup` (allowlist=true) | Deploy `uRWA20(name, symbol, initialAdmin)` (seluruh role awal diberikan ke `initialAdmin`) |
| `onboardInvestor` | Deploy `Identity` (ONCHAINID), tanda tangani klaim topic `1`, `Identity.addClaim`, `IdentityRegistry.registerIdentity` | `ERC1400TokensValidator.addAllowlisted(token, investor)` (?) — kontrol kelayakan berada di ekstensi validator, bukan kontrak inti `ERC1400.sol` | `changeSendWhitelist(investor, true)` + `changeReceiveWhitelist(investor, true)` |
| `mint` | `Token.mint(to, amount)` (`onlyAgent`) | `ERC1400.issueByPartition(partition, to, amount, "0x")` (`onlyMinter`) | `uRWA20.mint(to, amount)` (`onlyRole(MINTER_ROLE)`) |
| `transfer` | `Token.transfer(to, amount)` | `ERC1400.transferByPartition(partition, to, amount, "0x")` | `uRWA20.transfer(to, amount)` |
| `batchTransfer` | `Token.batchTransfer(toList, amounts)` | `NA_NATIVE` | `NA_NATIVE` |
| `freeze` | `Token.freezePartialTokens(target, amount)` | `NA_NATIVE` (tidak ada saldo beku native di `ERC1400.sol`; validator hanya memiliki blocklist/allowlist biner) | `uRWA20.setFrozenTokens(target, amount)` (`onlyRole(FREEZING_ROLE)`) |
| `unfreeze` | `Token.unfreezePartialTokens(target, amount)` | `NA_NATIVE` | `uRWA20.setFrozenTokens(target, 0)` (`onlyRole(FREEZING_ROLE)`) |
| `forceTransfer` | `Token.forcedTransfer(from, to, amount)` (`onlyAgent`) | `ERC1400.operatorTransferByPartition(partition, from, to, amount, "0x", "0x")` (?) — pada commit `54320c6` tidak ada fungsi bernama `controllerTransfer`; kontrol paksa dilakukan controller lewat `operatorTransferByPartition` | `uRWA20.forcedTransfer(from, to, amount)` (`onlyRole(FORCE_TRANSFER_ROLE)`) |
| `recoverWallet` | `Identity.addKey(keccak256(newWallet), 1, 1)` + `Token.recoveryAddress(lost, new, onchainId)` (`onlyAgent`) | `NA_NATIVE` | `NA_NATIVE` |
| `partitionTransfer` | `NA_NATIVE` | `ERC1400.transferByPartition(TRANCHE_B, to, amount, "0x")` | `NA_NATIVE` |

## Catatan Pemetaan yang Ditandai `(?)`

1. **`ERC-1400 onboardInvestor` (?)**: Di `ConsenSys/UniversalToken` @ `54320c6`, logika allowlist tidak tertanam di kontrak inti `ERC1400.sol`, melainkan di ekstensi `ERC1400TokensValidator.sol` yang terdaftar melalui ERC-1820. Jika ekstensi validator tidak dipasang, transfer tidak memeriksa daftar investor eligible.
2. **`ERC-1400 forceTransfer` (?)**: Spesifikasi ERC-1644 mendefinisikan `controllerTransfer` dan `controllerRedeem`. Pada `ConsenSys/UniversalToken` @ `54320c6`, fungsi forced transfer oleh controller diwujudkan melalui `operatorTransferByPartition` (dengan memeriksa status `_isControllable` dan daftar `_isController`).

## Rujukan Spesifikasi
- ERC-3643: `lib/T-REX` tag `4.1.3` (`0fa344b761cf861bb9e8e1c8e472ba72815316c2`) & `lib/ONCHAINID` tag `2.2.1` (`a483cda6821e3883497972d36d0c4c1e1693e483`)
- ERC-1400: `lib/UniversalToken` commit `54320c6f7a8ee1fd7fcb19073e9c122e1e8f96f9`
- ERC-7943: `lib/ethereum-ERC` commit `dbd48a203a4df65d9c070e558cbdc27a30c6a994` (`assets/erc-7943/contracts/uRWA20.sol`)

