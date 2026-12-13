import test, { after } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import hre from "hardhat";
import { parseEther } from "viem";
import {
  ALL_ADAPTERS,
  PARTITION_TRANCHE_A,
  PARTITION_TRANCHE_B,
  type SecurityTokenAdapter,
} from "./adapters.js";

type Status = "PASS" | "FAIL" | "NA_NATIVE";

interface MatrixRow {
  standard: string;
  operation: string;
  status: Status;
  detail: string;
}

const results: MatrixRow[] = [];

function record(standard: string, operation: string, status: Status, detail: string) {
  results.push({ standard, operation, status, detail });
}

async function expectRevert(fn: () => Promise<any>): Promise<boolean> {
  try {
    await fn();
    return false;
  } catch {
    return true;
  }
}

async function runSuiteForAdapter(adapter: SecurityTokenAdapter) {
  test(`Functional compliance suite: ${adapter.id}`, async () => {
    const conn = await hre.network.connect();
    try {
      const publicClient = await conn.viem.getPublicClient();
      const wallets = await conn.viem.getWalletClients();
      const testClient = await conn.viem.getTestClient();
      const inv1 = wallets[1].account.address;
      const inv2 = wallets[2].account.address;
      const inv3 = wallets[3].account.address;
      const unverified = wallets[4].account.address;
      const recoveryWallet = wallets[5].account.address;

      // 1. Deploy
      const deployed = await adapter.deploy(publicClient, wallets, testClient);
      assert.ok(deployed.tokenAddress, "tokenAddress must be set");
      record(adapter.id, "deploy", "PASS", `deployed at ${deployed.tokenAddress}`);

      // 2. Onboard eligible investors
      const onb1 = await adapter.onboardInvestor(publicClient, wallets, deployed, inv1);
      const onb2 = await adapter.onboardInvestor(publicClient, wallets, deployed, inv2);
      const onb3 = await adapter.onboardInvestor(publicClient, wallets, deployed, inv3);
      assert.ok(onb1.gasUsed > 0n && onb2.gasUsed > 0n && onb3.gasUsed > 0n);
      record(adapter.id, "onboardInvestor", "PASS", "3 investors onboarded");

      // 3. Mint
      const mintAmount = parseEther("1000");
      await adapter.mint(publicClient, wallets, deployed, inv1, mintAmount, PARTITION_TRANCHE_A);
      const bal1 = await adapter.balanceOf(publicClient, deployed, inv1);
      assert.equal(bal1, mintAmount);
      record(adapter.id, "mint", "PASS", "minted 1000 tokens to inv1");

      // 4. Transfer to eligible investor
      const xferAmt = parseEther("100");
      await adapter.transfer(publicClient, wallets, deployed, 1, inv2, xferAmt, PARTITION_TRANCHE_A);
      const bal2 = await adapter.balanceOf(publicClient, deployed, inv2);
      assert.equal(bal2, xferAmt);
      record(adapter.id, "transfer_eligible", "PASS", "inv1 -> inv2 100 tokens succeeded");

      // 5. Transfer to ineligible investor MUST revert
      const rejected = await expectRevert(() =>
        adapter.transfer(publicClient, wallets, deployed, 1, unverified, xferAmt, PARTITION_TRANCHE_A)
      );
      record(
        adapter.id,
        "transfer_ineligible_rejected",
        rejected ? "PASS" : "FAIL",
        rejected ? "reverted as expected" : "transfer to unverified succeeded unexpectedly"
      );
      assert.equal(rejected, true, `${adapter.id}: transfer to ineligible party must revert`);

      // 6. Batch transfer
      const batchRes = await adapter.batchTransfer(
        publicClient,
        wallets,
        deployed,
        1,
        [inv2, inv3],
        [parseEther("10"), parseEther("20")]
      );
      if (batchRes === "NA_NATIVE") {
        record(adapter.id, "batchTransfer", "NA_NATIVE", "not supported natively");
      } else {
        const b3 = await adapter.balanceOf(publicClient, deployed, inv3);
        assert.equal(b3, parseEther("20"));
        record(adapter.id, "batchTransfer", "PASS", "batch transfer to inv2+inv3 succeeded");
      }

      // 7. Freeze blocks transfer + 8. Unfreeze allows transfer
      const freezeRes = await adapter.freeze(
        publicClient,
        wallets,
        deployed,
        inv1,
        await adapter.balanceOf(publicClient, deployed, inv1)
      );
      if (freezeRes === "NA_NATIVE") {
        record(adapter.id, "freeze_blocks_transfer", "NA_NATIVE", "no native balance freeze");
        record(adapter.id, "unfreeze_allows_transfer", "NA_NATIVE", "no native balance unfreeze");
      } else {
        const blocked = await expectRevert(() =>
          adapter.transfer(publicClient, wallets, deployed, 1, inv2, parseEther("1"))
        );
        record(
          adapter.id,
          "freeze_blocks_transfer",
          blocked ? "PASS" : "FAIL",
          blocked ? "transfer blocked while frozen" : "transfer succeeded while frozen"
        );
        assert.equal(blocked, true, `${adapter.id}: freeze must block transfer`);

        await adapter.unfreeze(
          publicClient,
          wallets,
          deployed,
          inv1,
          await adapter.balanceOf(publicClient, deployed, inv1)
        );
        await adapter.transfer(publicClient, wallets, deployed, 1, inv2, parseEther("1"));
        record(adapter.id, "unfreeze_allows_transfer", "PASS", "transfer succeeded after unfreeze");
      }

      // 9. Forced transfer by unauthorized caller MUST revert
      const unauthForced = await expectRevert(() =>
        adapter.forceTransfer(
          publicClient,
          wallets,
          deployed,
          4, // unauthorized wallet
          inv1,
          inv2,
          parseEther("5"),
          PARTITION_TRANCHE_A
        )
      );
      record(
        adapter.id,
        "forceTransfer_unauthorized_rejected",
        unauthForced ? "PASS" : "FAIL",
        unauthForced ? "unauthorized forceTransfer reverted" : "unauthorized forceTransfer succeeded"
      );
      assert.equal(unauthForced, true, `${adapter.id}: unauthorized forceTransfer must revert`);

      // 10. Forced transfer by authorized role
      const inv2Before = await adapter.balanceOf(publicClient, deployed, inv2);
      await adapter.forceTransfer(
        publicClient,
        wallets,
        deployed,
        0, // admin/agent/controller
        inv1,
        inv2,
        parseEther("5"),
        PARTITION_TRANCHE_A
      );
      const inv2After = await adapter.balanceOf(publicClient, deployed, inv2);
      assert.equal(inv2After - inv2Before, parseEther("5"));
      record(adapter.id, "forceTransfer_authorized", "PASS", "authorized forceTransfer succeeded");

      // 11. Wallet recovery
      const recRes = await adapter.recoverWallet(
        publicClient,
        wallets,
        deployed,
        inv3,
        recoveryWallet,
        onb3.investorIdentity
      );
      if (recRes === "NA_NATIVE") {
        record(adapter.id, "recoverWallet", "NA_NATIVE", "not supported natively");
      } else {
        const recBal = await adapter.balanceOf(publicClient, deployed, recoveryWallet);
        const oldBal = await adapter.balanceOf(publicClient, deployed, inv3);
        assert.equal(oldBal, 0n);
        assert.ok(recBal > 0n);
        record(adapter.id, "recoverWallet", "PASS", `recovered ${recBal} tokens to new wallet`);
      }

      // 12. Partition transfer
      if (!adapter.supportsPartition) {
        record(adapter.id, "partitionTransfer", "NA_NATIVE", "not supported natively");
      } else {
        // Mint into TRANCHE_B first then transfer within TRANCHE_B
        await adapter.mint(publicClient, wallets, deployed, inv1, parseEther("50"), PARTITION_TRANCHE_B);
        await adapter.partitionTransfer(
          publicClient,
          wallets,
          deployed,
          1,
          inv2,
          parseEther("10"),
          PARTITION_TRANCHE_B
        );
        const bPartB = await adapter.balanceOf(publicClient, deployed, inv2, PARTITION_TRANCHE_B);
        assert.equal(bPartB, parseEther("10"));
        record(adapter.id, "partitionTransfer", "PASS", "mint & transfer on TRANCHE_B succeeded");
      }
    } finally {
      await conn.close();
    }
  });
}

for (const adapter of ALL_ADAPTERS) {
  runSuiteForAdapter(adapter);
}

after(() => {
  const outDir = join(process.cwd(), "results", "functional");
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "functional-matrix.csv");
  const lines = ["standard,operation,status,detail"];
  for (const r of results) {
    lines.push(`${r.standard},${r.operation},${r.status},"${r.detail.replace(/"/g, '""')}"`);
  }
  writeFileSync(outFile, lines.join("\n") + "\n", "utf8");
  console.log(`\nWrote ${results.length} rows to ${outFile}`);
});
