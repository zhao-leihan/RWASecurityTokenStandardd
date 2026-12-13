import test, { after } from "node:test";
import { execSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import hre from "hardhat";
import { parseEther } from "viem";
import { getCompiledContract } from "../../scripts/lib/artifacts.js";
import {
  ALL_ADAPTERS,
  PARTITION_TRANCHE_A,
  PARTITION_TRANCHE_B,
  deployBaseline,
  type SecurityTokenAdapter,
} from "../functional/adapters.js";

const REPS = 10;
const REPO_COMMIT = execSync("git rev-parse --short HEAD", { encoding: "utf8" }).trim();

interface GasRow {
  standard: string;
  operation: string;
  state_size: string;
  param_variant: string;
  run: number;
  gas_used: string;
  cold_or_warm: string;
  solc_version: string;
  repo_commit: string;
  timestamp: string;
}

const rawRows: GasRow[] = [];

function pushRow(
  standard: string,
  operation: string,
  state_size: string,
  param_variant: string,
  run: number,
  gas_used: bigint | string,
  cold_or_warm: string,
  solc_version: string
) {
  rawRows.push({
    standard,
    operation,
    state_size,
    param_variant,
    run,
    gas_used: gas_used.toString(),
    cold_or_warm,
    solc_version,
    repo_commit: REPO_COMMIT,
    timestamp: new Date().toISOString(),
  });
}

async function measureRevertGas(
  publicClient: any,
  from: `0x${string}`,
  to: `0x${string}`,
  data: `0x${string}`
): Promise<{ gasUsed: bigint; label: string }> {
  try {
    const est = await publicClient.estimateGas({ account: from, to, data });
    return { gasUsed: est, label: "estimated_no_revert" };
  } catch {
    // Hardhat/viem cannot return receipt gas on reverted eth_estimateGas;
    // execute with explicit gasLimit as raw tx (if accepted) or record 0 with explicit label.
    return { gasUsed: 0n, label: "reverted_no_receipt" };
  }
}

async function runBenchmarkForAdapter(adapter: SecurityTokenAdapter) {
  test(`Gas benchmark (10 reps): ${adapter.id}`, async () => {
    for (let run = 1; run <= REPS; run++) {
      const conn = await hre.network.connect();
      try {
        const publicClient = await conn.viem.getPublicClient();
        const wallets = await conn.viem.getWalletClients();
        const testClient = await conn.viem.getTestClient();
        const inv1 = wallets[1].account.address;
        const inv2 = wallets[2].account.address;
        const inv3 = wallets[3].account.address;
        const inv4 = wallets[4].account.address;
        const inv5 = wallets[5].account.address;
        const unverified = wallets[6].account.address;
        const recovery = wallets[7].account.address;

        // 1. Deploy system
        const deployed = await adapter.deploy(publicClient, wallets, testClient);
        pushRow(adapter.id, "deploy", "0", "full_system", run, deployed.deployGasTotal, "cold", adapter.solcVersion);

        // 2. Onboard investor (inv1 cold first)
        const onb1 = await adapter.onboardInvestor(publicClient, wallets, deployed, inv1);
        pushRow(adapter.id, "onboardInvestor", "0", "single_investor", run, onb1.gasUsed, "cold", adapter.solcVersion);

        const onb2 = await adapter.onboardInvestor(publicClient, wallets, deployed, inv2);
        const onb3 = await adapter.onboardInvestor(publicClient, wallets, deployed, inv3);
        await adapter.onboardInvestor(publicClient, wallets, deployed, inv4);
        await adapter.onboardInvestor(publicClient, wallets, deployed, inv5);

        // 3. Mint (cold slot write to inv1)
        const mintRes = await adapter.mint(publicClient, wallets, deployed, inv1, parseEther("1000"), PARTITION_TRANCHE_A);
        pushRow(adapter.id, "mint", "5", "1000_tokens", run, mintRes.gasUsed, "cold", adapter.solcVersion);

        // 4. Transfer eligible (inv1 -> inv2, cold recipient slot)
        const xferCold = await adapter.transfer(publicClient, wallets, deployed, 1, inv2, parseEther("100"), PARTITION_TRANCHE_A);
        pushRow(adapter.id, "transfer_eligible", "5", "cold_recipient", run, xferCold.gasUsed, "cold", adapter.solcVersion);

        // 5. Transfer eligible (inv1 -> inv2, warm recipient slot)
        const xferWarm = await adapter.transfer(publicClient, wallets, deployed, 1, inv2, parseEther("50"), PARTITION_TRANCHE_A);
        pushRow(adapter.id, "transfer_eligible", "5", "warm_recipient", run, xferWarm.gasUsed, "warm", adapter.solcVersion);

        // 6. Transfer ineligible (revert probe via raw sendTransaction with fixed gas limit to get actual receipt gasUsed!)
        const abiName =
          adapter.id === "ERC-3643" ? "Token" : adapter.id === "ERC-1400" ? "ERC1400" : "uRWA20";
        const c = getCompiledContract(abiName);
        const { encodeFunctionData } = await import("viem");
        const revertData =
          adapter.id === "ERC-1400"
            ? encodeFunctionData({
                abi: c.abi,
                functionName: "transferByPartition",
                args: [PARTITION_TRANCHE_A, unverified, parseEther("10"), "0x"],
              })
            : encodeFunctionData({
                abi: c.abi,
                functionName: "transfer",
                args: [unverified, parseEther("10")],
              });
        try {
          const revHash = await wallets[1].sendTransaction({
            to: deployed.tokenAddress,
            data: revertData,
            gas: 300_000n,
          });
          const revReceipt = await publicClient.waitForTransactionReceipt({ hash: revHash });
          pushRow(
            adapter.id,
            "transfer_ineligible_revert",
            "5",
            revReceipt.status === "reverted" ? "mined_revert_receipt" : "unexpected_success",
            run,
            revReceipt.gasUsed,
            "cold",
            adapter.solcVersion
          );
        } catch (err: any) {
          // If client refuses to broadcast reverting tx, try estimate fallback
          const est = await measureRevertGas(publicClient, inv1, deployed.tokenAddress, revertData);
          pushRow(
            adapter.id,
            "transfer_ineligible_revert",
            "5",
            est.label,
            run,
            est.gasUsed,
            "cold",
            adapter.solcVersion
          );
        }

        // 7. Batch transfer (3 recipients, where native)
        const batchRes = await adapter.batchTransfer(
          publicClient,
          wallets,
          deployed,
          1,
          [inv3, inv4, inv5],
          [parseEther("10"), parseEther("10"), parseEther("10")]
        );
        if (batchRes !== "NA_NATIVE") {
          pushRow(adapter.id, "batchTransfer", "5", "3_recipients", run, batchRes.gasUsed, "cold", adapter.solcVersion);
        }

        // 8. Freeze & Unfreeze (where native)
        const freezeRes = await adapter.freeze(publicClient, wallets, deployed, inv1, parseEther("100"));
        if (freezeRes !== "NA_NATIVE") {
          pushRow(adapter.id, "freeze", "5", "partial_100", run, freezeRes.gasUsed, "cold", adapter.solcVersion);
          const unfreezeRes = await adapter.unfreeze(publicClient, wallets, deployed, inv1, parseEther("100"));
          if (unfreezeRes !== "NA_NATIVE") {
            pushRow(adapter.id, "unfreeze", "5", "partial_100", run, unfreezeRes.gasUsed, "warm", adapter.solcVersion);
          }
        }

        // 9. Force transfer (authorized)
        const ftRes = await adapter.forceTransfer(
          publicClient,
          wallets,
          deployed,
          0,
          inv1,
          inv2,
          parseEther("10"),
          PARTITION_TRANCHE_A
        );
        pushRow(adapter.id, "forceTransfer", "5", "authorized_warm", run, ftRes.gasUsed, "warm", adapter.solcVersion);

        // 10. Recover wallet (where native)
        const recRes = await adapter.recoverWallet(
          publicClient,
          wallets,
          deployed,
          inv2,
          recovery,
          onb2.investorIdentity
        );
        if (recRes !== "NA_NATIVE") {
          pushRow(adapter.id, "recoverWallet", "5", "with_onchainid_addkey", run, recRes.gasUsed, "cold", adapter.solcVersion);
        }

        // 11. Partition transfer (where native)
        if (adapter.supportsPartition) {
          await adapter.mint(publicClient, wallets, deployed, inv1, parseEther("50"), PARTITION_TRANCHE_B);
          const partRes = await adapter.partitionTransfer(
            publicClient,
            wallets,
            deployed,
            1,
            inv3,
            parseEther("10"),
            PARTITION_TRANCHE_B
          );
          if (partRes !== "NA_NATIVE") {
            pushRow(adapter.id, "partitionTransfer", "5", "tranche_b_cold", run, partRes.gasUsed, "cold", adapter.solcVersion);
          }
        }
        // avoid unused var warnings
        void onb3;
      } finally {
        await conn.close();
      }
    }
  });
}

async function runBaselineBenchmark(which: "A" | "B") {
  const stdId = which === "A" ? "Baseline-ERC20A" : "Baseline-ERC20B";
  const contractName = which === "A" ? "BaselineERC20A" : "BaselineERC20B";
  const c = getCompiledContract(contractName);

  test(`Gas benchmark (10 reps): ${stdId}`, async () => {
    for (let run = 1; run <= REPS; run++) {
      const conn = await hre.network.connect();
      try {
        const publicClient = await conn.viem.getPublicClient();
        const wallets = await conn.viem.getWalletClients();
        const admin = wallets[0];
        const inv1 = wallets[1].account.address;
        const inv2 = wallets[2].account.address;

        const deployed = await deployBaseline(publicClient, admin, which);
        pushRow(stdId, "deploy", "0", "single_contract", run, deployed.gasUsed, "cold", "0.8.17");

        const mintHash = await admin.writeContract({
          address: deployed.address,
          abi: c.abi,
          functionName: "mint",
          args: [inv1, parseEther("1000")],
        });
        const mintRec = await publicClient.waitForTransactionReceipt({ hash: mintHash });
        pushRow(stdId, "mint", "0", "1000_tokens", run, mintRec.gasUsed, "cold", "0.8.17");

        const xferColdHash = await wallets[1].writeContract({
          address: deployed.address,
          abi: c.abi,
          functionName: "transfer",
          args: [inv2, parseEther("100")],
        });
        const xferColdRec = await publicClient.waitForTransactionReceipt({ hash: xferColdHash });
        pushRow(stdId, "transfer_eligible", "0", "cold_recipient", run, xferColdRec.gasUsed, "cold", "0.8.17");

        const xferWarmHash = await wallets[1].writeContract({
          address: deployed.address,
          abi: c.abi,
          functionName: "transfer",
          args: [inv2, parseEther("50")],
        });
        const xferWarmRec = await publicClient.waitForTransactionReceipt({ hash: xferWarmHash });
        pushRow(stdId, "transfer_eligible", "0", "warm_recipient", run, xferWarmRec.gasUsed, "warm", "0.8.17");
      } finally {
        await conn.close();
      }
    }
  });
}

runBaselineBenchmark("A");
runBaselineBenchmark("B");
for (const adapter of ALL_ADAPTERS) {
  runBenchmarkForAdapter(adapter);
}

after(() => {
  const outDir = join(process.cwd(), "results", "gas");
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "gas-raw.csv");
  const header =
    "standard,operation,state_size,param_variant,run,gas_used,cold_or_warm,solc_version,repo_commit,timestamp";
  const lines = [header];
  for (const r of rawRows) {
    lines.push(
      `${r.standard},${r.operation},${r.state_size},${r.param_variant},${r.run},${r.gas_used},${r.cold_or_warm},${r.solc_version},${r.repo_commit},${r.timestamp}`
    );
  }
  writeFileSync(outFile, lines.join("\n") + "\n", "utf8");
  console.log(`\nWrote ${rawRows.length} rows to ${outFile}`);
});
