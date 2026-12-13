# 02 - Lingkungan Eksekusi & Versi Alat

Sumber: `logs/03-environment.md` (commit `fa74b02`).

# 03 - Environment Log

Dicatat pada: 2026-12-13

- **OS**: Microsoft Windows 11 Home Single Language (Build 10.0.26300)
- **Shell**: PowerShell
- **Node.js**: `v22.22.1` (>= 22.13 terpenuhi)
- **npm**: `10.9.4`
- **Git**: `2.47.0.windows.2` (`core.autocrlf=false`, `core.longpaths=true`)
- **Python**: `3.12.7`
- **Hardhat**: `3.25.0`
- **Plugin Hardhat**: `@nomicfoundation/hardhat-toolbox-viem@5.0.7` (termasuk `hardhat-viem`, `hardhat-node-test-runner`, `hardhat-network-helpers`, `hardhat-viem-assertions`, `hardhat-ignition`, `hardhat-verify`, `hardhat-keystore`)
- **Solc terunduh/dipakai**:
  - `0.8.17` (evm target: `london`, optimizer: `true`, runs: `200`)
  - `0.8.29` (evm target: `cancun`, optimizer: `true`, runs: `200`)
- **Slither**: Belum terpasang saat Tahap 1 (`CommandNotFoundException`)
- **Echidna**: Belum terpasang saat Tahap 1 (`CommandNotFoundException`)
- **solc standalone CLI**: Tidak terpasang (menggunakan solc yang dikelola Hardhat)

### Pembaruan Slither (dijalankan pada sesi lanjutan)
- **Slither**: `0.11.6` (terpasang di `C:\Users\Rayhan\AppData\Roaming\Python\Python312\Scripts\slither.exe`, tidak berada di `PATH` default)
- **solc-select**: `1.2.0` (`0.8.17` dan `0.8.29` terpasang)

