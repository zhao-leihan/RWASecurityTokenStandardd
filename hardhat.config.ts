import { defineConfig, configVariable } from "hardhat/config";
import hardhatToolboxViem from "@nomicfoundation/hardhat-toolbox-viem";

const benchmarkSolc = {
  version: "0.8.17",
  settings: {
    optimizer: {
      enabled: true,
      runs: 200,
    },
  },
};

const urwaSolc = {
  version: "0.8.29",
  settings: {
    optimizer: {
      enabled: true,
      runs: 200,
    },
  },
};

const profileConfig = {
  compilers: [benchmarkSolc],
  overrides: {
    "contracts/vendor/uRWA20/uRWA20.sol": urwaSolc,
    "contracts/vendor/uRWA20/interfaces/IERC7943.sol": urwaSolc,
    "contracts/benchmark/toolchain-control/BaselineERC20A_T2.sol": urwaSolc,
    "contracts/benchmark/toolchain-control/BaselineERC20B_T2.sol": urwaSolc,
    "test/invariants/ComplianceInvariants.t.sol": urwaSolc,
  },
};

export default defineConfig({
  plugins: [hardhatToolboxViem],
  solidity: {
    profiles: {
      default: profileConfig,
      benchmark: profileConfig,
    },
  },
  networks: {
    hardhatMainnet: {
      type: "edr-simulated",
      chainType: "l1",
    },
    sepolia: {
      type: "http",
      chainType: "l1",
      url: configVariable("SEPOLIA_RPC_URL"),
      accounts: [configVariable("SEPOLIA_PRIVATE_KEY")],
    },
  },
});
