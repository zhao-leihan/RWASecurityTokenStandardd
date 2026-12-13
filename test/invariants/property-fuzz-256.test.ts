import test, { after } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import hre from "hardhat";
import { parseEther } from "viem";
import { getCompiledContract } from "../../scripts/lib/artifacts.js";
import { ALL_ADAPTERS, PARTITION_TRANCHE_A } from "../functional/adapters.js";

const SEED = 20261213;
const RUNS = 256;

function mulberry32(seed: number) {
  let a = seed;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface InvRow {
  standard: string;
  invariant: string;
  runs: number;
  seed: number;
  status: string;
  note: string;
}

const results: InvRow[] = [];

for (const adapter of ALL_ADAPTERS) {
  test(`Property fuzz 256 runs (seed=${SEED}): ${adapter.id}`, async () => {
    const conn = await hre.network.connect();
    try {
      const publicClient = await conn.viem.getPublicClient();
      const wallets = await conn.viem.getWalletClients();
      const testClient = await conn.viem.getTestClient();
      const rand = mulberry32(SEED);
      const holders = [
        wallets[1].account.address,
        wallets[2].account.address,
        wallets[3].account.address,
      ];
      const unverified = wallets[4].account.address;

      const deployed = await adapter.deploy(publicClient, wallets, testClient);
      for (const h of holders) {
        await adapter.onboardInvestor(publicClient, wallets, deployed, h);
      }

      const abiName =
        adapter.id === "ERC-3643" ? "Token" : adapter.id === "ERC-1400" ? "ERC1400" : "uRWA20";
      const c = getCompiledContract(abiName);

      // Invariant 1: totalSupply == sum(balances) across 256 randomized mint/transfer steps
      let expectedSupply = 0n;
      let supplyOk = true;
      for (let i = 0; i < RUNS; i++) {
        const op = rand() < 0.5 ? 0 : 1;
        const amt = BigInt(1 + Math.floor(rand() * 25)) * parseEther("1");
        const fromIdx = 1 + Math.floor(rand() * 3);
        const toIdx = 1 + Math.floor(rand() * 3);
        if (op === 0) {
          await adapter.mint(publicClient, wallets, deployed, holders[toIdx - 1], amt, PARTITION_TRANCHE_A);
          expectedSupply += amt;
        } else {
          const bal = await adapter.balanceOf(publicClient, deployed, holders[fromIdx - 1]);
          if (bal >= amt) {
            await adapter.transfer(publicClient, wallets, deployed, fromIdx, holders[toIdx - 1], amt, PARTITION_TRANCHE_A);
          }
        }
        const totalSupply = (await publicClient.readContract({
          address: deployed.tokenAddress,
          abi: c.abi,
          functionName: "totalSupply",
        })) as bigint;
        let sum = 0n;
        for (const h of holders) sum += await adapter.balanceOf(publicClient, deployed, h);
        if (totalSupply !== expectedSupply || sum !== totalSupply) supplyOk = false;
      }
      assert.equal(supplyOk, true, `${adapter.id}: totalSupply == sum(balances)`);
      results.push({
        standard: adapter.id,
        invariant: "totalSupply == sum(balances)",
        runs: RUNS,
        seed: SEED,
        status: supplyOk ? "PASS" : "FAIL",
        note: "verified after each of 256 randomized mint/transfer steps",
      });

      // Invariant 2: transfer to unverified never succeeds (256 attempts)
      let unvOk = true;
      for (let i = 0; i < RUNS; i++) {
        const amt = BigInt(1 + Math.floor(rand() * 10)) * parseEther("1");
        const fromIdx = 1 + Math.floor(rand() * 3);
        try {
          await adapter.transfer(publicClient, wallets, deployed, fromIdx, unverified, amt, PARTITION_TRANCHE_A);
          unvOk = false;
        } catch {
          // expected revert
        }
      }
      const unvBal = await adapter.balanceOf(publicClient, deployed, unverified);
      if (unvBal !== 0n) unvOk = false;
      assert.equal(unvOk, true, `${adapter.id}: transfer_to_unverified_never_succeeds`);
      results.push({
        standard: adapter.id,
        invariant: "transfer_to_unverified_never_succeeds",
        runs: RUNS,
        seed: SEED,
        status: unvOk ? "PASS" : "FAIL",
        note: "256 randomized transfer attempts to unverified reverted; balance=0",
      });

      // Invariant 3: only authorized role can forceTransfer (256 attempts)
      let ftOk = true;
      for (let i = 0; i < RUNS; i++) {
        const amt = BigInt(1 + Math.floor(rand() * 10)) * parseEther("1");
        const fromIdx = 1 + Math.floor(rand() * 3);
        const toIdx = 1 + Math.floor(rand() * 3);
        try {
          await adapter.forceTransfer(publicClient, wallets, deployed, 4, holders[fromIdx - 1], holders[toIdx - 1], amt, PARTITION_TRANCHE_A);
          ftOk = false;
        } catch {
          // expected revert
        }
      }
      assert.equal(ftOk, true, `${adapter.id}: only_authorized_role_can_forceTransfer`);
      results.push({
        standard: adapter.id,
        invariant: "only_authorized_role_can_forceTransfer",
        runs: RUNS,
        seed: SEED,
        status: ftOk ? "PASS" : "FAIL",
        note: "256 randomized unauthorized forceTransfer attempts reverted",
      });

      // Invariant 4: frozen balance cannot be transferred (256 attempts where native)
      const h0Bal = await adapter.balanceOf(publicClient, deployed, holders[0]);
      if (h0Bal === 0n) {
        await adapter.mint(publicClient, wallets, deployed, holders[0], parseEther("10"), PARTITION_TRANCHE_A);
      }
      const freezeAmt = await adapter.balanceOf(publicClient, deployed, holders[0]);
      const freezeRes = await adapter.freeze(publicClient, wallets, deployed, holders[0], freezeAmt);
      if (freezeRes === "NA_NATIVE") {
        results.push({
          standard: adapter.id,
          invariant: "frozen_balance_cannot_be_transferred",
          runs: 0,
          seed: SEED,
          status: "NA_NATIVE",
          note: "ERC-1400 core does not expose native balance freeze",
        });
      } else {
        let frozenOk = true;
        for (let i = 0; i < RUNS; i++) {
          const amt = BigInt(1 + Math.floor(rand() * 50)) * parseEther("1");
          const toIdx = 1 + Math.floor(rand() * 2);
          try {
            await adapter.transfer(publicClient, wallets, deployed, 1, holders[toIdx], amt);
            frozenOk = false;
          } catch {
            // expected revert
          }
        }
        assert.equal(frozenOk, true, `${adapter.id}: frozen_balance_cannot_be_transferred`);
        results.push({
          standard: adapter.id,
          invariant: "frozen_balance_cannot_be_transferred",
          runs: RUNS,
          seed: SEED,
          status: frozenOk ? "PASS" : "FAIL",
          note: "256 randomized transfer attempts while full balance frozen reverted",
        });
      }
    } finally {
      await conn.close();
    }
  });
}

after(() => {
  const outDir = join(process.cwd(), "results", "supplement");
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "property-fuzz-256.csv");
  const lines = ["standard,invariant,runs,seed,status,note"];
  for (const r of results) {
    lines.push(`${r.standard},${r.invariant},${r.runs},${r.seed},${r.status},"${r.note}"`);
  }
  writeFileSync(outFile, lines.join("\n") + "\n", "utf8");
  console.log(`\nWrote ${results.length} rows to ${outFile}`);
});
