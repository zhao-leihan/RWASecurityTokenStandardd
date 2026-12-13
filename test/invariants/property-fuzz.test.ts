import test, { after } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import hre from "hardhat";
import { parseEther } from "viem";
import { getCompiledContract } from "../../scripts/lib/artifacts.js";
import { ALL_ADAPTERS, PARTITION_TRANCHE_A } from "../functional/adapters.js";

// Deterministic PRNG (Mulberry32) so invariant runs are reproducible
const SEED = 20261213;
function mulberry32(seed: number) {
  let a = seed;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface InvResult {
  standard: string;
  invariant: string;
  runs: number;
  seed: number;
  status: string;
  note: string;
}

const invResults: InvResult[] = [];

for (const adapter of ALL_ADAPTERS) {
  test(`Property/Invariant check (seeded): ${adapter.id}`, async () => {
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

      // Run 25 randomized state transitions and check invariants after every step
      const STEPS = 25;
      let expectedSupply = 0n;
      let supplyOk = true;
      let unverifiedZeroOk = true;
      let unauthForcedBlockedOk = true;

      for (let i = 0; i < STEPS; i++) {
        const op = Math.floor(rand() * 4);
        const amt = BigInt(1 + Math.floor(rand() * 50)) * parseEther("1");
        const fromIdx = 1 + Math.floor(rand() * 3);
        const toIdx = 1 + Math.floor(rand() * 3);

        if (op === 0) {
          // mint
          await adapter.mint(publicClient, wallets, deployed, holders[toIdx - 1], amt, PARTITION_TRANCHE_A);
          expectedSupply += amt;
        } else if (op === 1) {
          // transfer between eligible holders (if sufficient balance)
          const bal = await adapter.balanceOf(publicClient, deployed, holders[fromIdx - 1]);
          if (bal >= amt) {
            await adapter.transfer(
              publicClient,
              wallets,
              deployed,
              fromIdx,
              holders[toIdx - 1],
              amt,
              PARTITION_TRANCHE_A
            );
          }
        } else if (op === 2) {
          // attempt transfer to unverified MUST revert
          try {
            await adapter.transfer(
              publicClient,
              wallets,
              deployed,
              fromIdx,
              unverified,
              amt,
              PARTITION_TRANCHE_A
            );
            unverifiedZeroOk = false;
          } catch {
            // expected revert
          }
        } else {
          // attempt unauthorized forcedTransfer MUST revert
          try {
            await adapter.forceTransfer(
              publicClient,
              wallets,
              deployed,
              4,
              holders[fromIdx - 1],
              holders[toIdx - 1],
              amt,
              PARTITION_TRANCHE_A
            );
            unauthForcedBlockedOk = false;
          } catch {
            // expected revert
          }
        }

        // Check totalSupply == sum(holder balances)
        const totalSupply = (await publicClient.readContract({
          address: deployed.tokenAddress,
          abi: c.abi,
          functionName: "totalSupply",
        })) as bigint;
        let sumBal = 0n;
        for (const h of holders) {
          sumBal += await adapter.balanceOf(publicClient, deployed, h);
        }
        const unvBal = await adapter.balanceOf(publicClient, deployed, unverified);
        if (totalSupply !== expectedSupply || sumBal !== totalSupply) supplyOk = false;
        if (unvBal !== 0n) unverifiedZeroOk = false;
      }

      assert.equal(supplyOk, true, `${adapter.id}: totalSupply == sum(balances)`);
      assert.equal(unverifiedZeroOk, true, `${adapter.id}: unverified balance stays 0`);
      assert.equal(unauthForcedBlockedOk, true, `${adapter.id}: unauthorized forcedTransfer blocked`);

      invResults.push({
        standard: adapter.id,
        invariant: "totalSupply == sum(balances)",
        runs: STEPS,
        seed: SEED,
        status: supplyOk ? "PASS" : "FAIL",
        note: "verified after each randomized step",
      });
      invResults.push({
        standard: adapter.id,
        invariant: "transfer_to_unverified_never_succeeds",
        runs: STEPS,
        seed: SEED,
        status: unverifiedZeroOk ? "PASS" : "FAIL",
        note: "unverified balance remained 0 across all steps",
      });
      invResults.push({
        standard: adapter.id,
        invariant: "only_authorized_role_can_forceTransfer",
        runs: STEPS,
        seed: SEED,
        status: unauthForcedBlockedOk ? "PASS" : "FAIL",
        note: "unauthorized wallet reverted on all attempts",
      });

      // Check frozen balance invariant where native
      const bal1 = await adapter.balanceOf(publicClient, deployed, holders[0]);
      if (bal1 === 0n) {
        await adapter.mint(publicClient, wallets, deployed, holders[0], parseEther("10"), PARTITION_TRANCHE_A);
      }
      const curBal = await adapter.balanceOf(publicClient, deployed, holders[0]);
      const freezeRes = await adapter.freeze(publicClient, wallets, deployed, holders[0], curBal);
      if (freezeRes === "NA_NATIVE") {
        invResults.push({
          standard: adapter.id,
          invariant: "frozen_balance_cannot_be_transferred",
          runs: 0,
          seed: SEED,
          status: "NA_NATIVE",
          note: "ERC-1400 core does not expose native partial/address balance freeze",
        });
      } else {
        let blocked = false;
        try {
          await adapter.transfer(publicClient, wallets, deployed, 1, holders[1], parseEther("1"));
        } catch {
          blocked = true;
        }
        assert.equal(blocked, true, `${adapter.id}: frozen balance cannot transfer`);
        invResults.push({
          standard: adapter.id,
          invariant: "frozen_balance_cannot_be_transferred",
          runs: 1,
          seed: SEED,
          status: blocked ? "PASS" : "FAIL",
          note: "transfer reverted when full balance frozen",
        });
      }
    } finally {
      await conn.close();
    }
  });
}

after(() => {
  const outDir = join(process.cwd(), "results", "invariants");
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "property-fuzz-results.csv");
  const lines = ["standard,invariant,runs,seed,status,note"];
  for (const r of invResults) {
    lines.push(`${r.standard},${r.invariant},${r.runs},${r.seed},${r.status},"${r.note}"`);
  }
  writeFileSync(outFile, lines.join("\n") + "\n", "utf8");
  console.log(`\nWrote ${invResults.length} invariant rows to ${outFile}`);
});
