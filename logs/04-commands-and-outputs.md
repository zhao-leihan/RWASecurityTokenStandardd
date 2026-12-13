# 04 - Commands and Outputs Log

## Tahap 1 - Setup dan Kompilasi

### Verifikasi submodule commit hashes
```
git -C lib/T-REX rev-parse HEAD
-> 0fa344b761cf861bb9e8e1c8e472ba72815316c2

git -C lib/ONCHAINID rev-parse HEAD
-> a483cda6821e3883497972d36d0c4c1e1693e483

git -C lib/UniversalToken rev-parse HEAD
-> 54320c6f7a8ee1fd7fcb19073e9c122e1e8f96f9

git -C lib/ethereum-ERC rev-parse HEAD
-> dbd48a203a4df65d9c070e558cbdc27a30c6a994
```

### Kompilasi clean pada profil benchmark
```
npx hardhat clean; npx hardhat --build-profile benchmark build
-> Exit code 0
-> Compiled 5 Solidity files with solc 0.8.17 (evm target: london)
-> Compiled 2 Solidity files with solc 0.8.29 (evm target: cancun)
-> Warnings hanya berasal dari kode pihak ketiga T-REX 4.1.3 (payable fallback tanpa receive, CountryAllowModule/CountryRestrictModule canComplianceBind pure).
```

### Ekstraksi ukuran bytecode
```
npm run sizes
-> Wrote 23 rows to results/bytecode-size.csv
```

## Tahap 2 - Uji Fungsional

```
npm run test:functional
-> Exit code 0
-> 3 tests, 3 pass, 0 fail (duration_ms 2461.2613)
-> Wrote 36 rows to results/functional/functional-matrix.csv
```
