import test, { after } from "node:test";
import { execSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import hre from "hardhat";
import {
  type Address,
  type Hex,
  encodeAbiParameters,
  encodeFunctionData,
  keccak256,
  pad,
  parseEther,
  stringToHex,
  zeroAddress,
} from "viem";
import { getCompiledContract } from "../../scripts/lib/artifacts.js";
import {
  ALL_ADAPTERS,
  CLAIM_TOPIC_KYC,
  COUNTRY_ID,
  PARTITION_TRANCHE_A,
  PARTITION_TRANCHE_B,
  erc1400Adapter,
  erc3643Adapter,
  type SecurityTokenAdapter,
} from "../functional/adapters.js";

const REPS = 10;
const REPO_COMMIT = execSync("git rev-parse --short HEAD", { encoding: "utf8" }).trim();
const PARTITION_TRANCHE_C = pad(stringToHex("TRANCHE_C"), { size: 32, dir: "right" });

interface SuppGasRow {
  supplement_id: string;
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
  note: string;
}

const rows: SuppGasRow[] = [];

function push(
  supplement_id: string,
  standard: string,
  operation: string,
  state_size: string | number,
  param_variant: string,
  run: number,
  gas_used: bigint | string,
  cold_or_warm: string,
  solc_version: string,
  note = ""
) {
  rows.push({
    supplement_id,
    standard,
    operation,
    state_size: String(state_size),
    param_variant,
    run,
    gas_used: gas_used.toString(),
    cold_or_warm,
    solc_version,
    repo_commit: REPO_COMMIT,
    timestamp: new Date().toISOString(),
    note,
  });
}

function fakeInvestorAddress(idx: number): Address {
  return `0x${(0x100000 + idx).toString(16).padStart(40, "0")}` as Address;
}

async function deployContract(
  publicClient: any,
  walletClient: any,
  name: string,
  args: any[] = []
): Promise<{ address: Address; gasUsed: bigint }> {
  const c = getCompiledContract(name);
  const hash = await walletClient.deployContract({ abi: c.abi, bytecode: c.bytecode, args });
  const rec = await publicClient.waitForTransactionReceipt({ hash });
  return { address: rec.contractAddress as Address, gasUsed: rec.gasUsed as bigint };
}

async function sendTx(
  publicClient: any,
  walletClient: any,
  address: Address,
  name: string,
  functionName: string,
  args: any[] = []
): Promise<{ txHash: Hex; gasUsed: bigint }> {
  const c = getCompiledContract(name);
  const hash = await walletClient.writeContract({ address, abi: c.abi, functionName, args });
  const rec = await publicClient.waitForTransactionReceipt({ hash });
  return { txHash: hash as Hex, gasUsed: rec.gasUsed as bigint };
}

async function onboardERC3643MultiTopic(
  publicClient: any,
  admin: any,
  irAddr: Address,
  claimIssuerAddr: Address,
  investor: Address,
  topics: bigint[],
  country = COUNTRY_ID
): Promise<{ identity: Address; gasUsed: bigint }> {
  let gasUsed = 0n;
  const id = await deployContract(publicClient, admin, "Identity", [admin.account.address, false]);
  gasUsed += id.gasUsed;

  for (const topic of topics) {
    const data = stringToHex(`KYC_TOPIC_${topic}`);
    const dataHash = keccak256(
      encodeAbiParameters(
        [{ type: "address" }, { type: "uint256" }, { type: "bytes" }],
        [id.address, topic, data]
      )
    );
    const sig = await admin.signMessage({ message: { raw: dataHash } });
    gasUsed += (
      await sendTx(publicClient, admin, id.address, "Identity", "addClaim", [
        topic,
        1n,
        claimIssuerAddr,
        sig,
        data,
        "",
      ])
    ).gasUsed;
  }

  gasUsed += (
    await sendTx(publicClient, admin, irAddr, "IdentityRegistry", "registerIdentity", [
      investor,
      id.address,
      country,
    ])
  ).gasUsed;

  return { identity: id.address, gasUsed };
}

async function setupERC3643WithOptions(
  publicClient: any,
  wallets: any[],
  topics: bigint[] = [CLAIM_TOPIC_KYC],
  moduleCount: 0 | 1 | 3 = 0
) {
  const admin = wallets[0];
  const tir = await deployContract(publicClient, admin, "TrustedIssuersRegistry");
  const ctr = await deployContract(publicClient, admin, "ClaimTopicsRegistry");
  const irs = await deployContract(publicClient, admin, "IdentityRegistryStorage");
  const ir = await deployContract(publicClient, admin, "IdentityRegistry");
  const mc = await deployContract(publicClient, admin, "ModularCompliance");
  const token = await deployContract(publicClient, admin, "Token");
  const claimIssuer = await deployContract(publicClient, admin, "ClaimIssuer", [admin.account.address]);

  await sendTx(publicClient, admin, tir.address, "TrustedIssuersRegistry", "init");
  await sendTx(publicClient, admin, ctr.address, "ClaimTopicsRegistry", "init");
  await sendTx(publicClient, admin, irs.address, "IdentityRegistryStorage", "init");
  await sendTx(publicClient, admin, ir.address, "IdentityRegistry", "init", [
    tir.address,
    ctr.address,
    irs.address,
  ]);
  await sendTx(publicClient, admin, mc.address, "ModularCompliance", "init");
  await sendTx(publicClient, admin, token.address, "Token", "init", [
    ir.address,
    mc.address,
    "Obligasi Korporasi ID",
    "OBID",
    18,
    zeroAddress,
  ]);
  await sendTx(publicClient, admin, irs.address, "IdentityRegistryStorage", "bindIdentityRegistry", [
    ir.address,
  ]);
  await sendTx(publicClient, admin, mc.address, "ModularCompliance", "bindToken", [token.address]);

  for (const t of topics) {
    await sendTx(publicClient, admin, ctr.address, "ClaimTopicsRegistry", "addClaimTopic", [t]);
  }
  await sendTx(publicClient, admin, tir.address, "TrustedIssuersRegistry", "addTrustedIssuer", [
    claimIssuer.address,
    topics,
  ]);

  const adminKeyHash = keccak256(encodeAbiParameters([{ type: "address" }], [admin.account.address]));
  await sendTx(publicClient, admin, claimIssuer.address, "ClaimIssuer", "addKey", [adminKeyHash, 3n, 1n]);
  await sendTx(publicClient, admin, ir.address, "IdentityRegistry", "addAgent", [admin.account.address]);
  await sendTx(publicClient, admin, ir.address, "IdentityRegistry", "addAgent", [token.address]);
  await sendTx(publicClient, admin, token.address, "Token", "addAgent", [admin.account.address]);
  await sendTx(publicClient, admin, token.address, "Token", "unpause");

  if (moduleCount >= 1) {
    const cam = await deployContract(publicClient, admin, "CountryAllowModule");
    await sendTx(publicClient, admin, mc.address, "ModularCompliance", "addModule", [cam.address]);
    const camAbi = getCompiledContract("CountryAllowModule").abi;
    const callData = encodeFunctionData({
      abi: camAbi,
      functionName: "addAllowedCountry",
      args: [COUNTRY_ID],
    });
    await sendTx(publicClient, admin, mc.address, "ModularCompliance", "callModuleFunction", [
      callData,
      cam.address,
    ]);
  }
  if (moduleCount === 3) {
    const crm = await deployContract(publicClient, admin, "CountryRestrictModule");
    await sendTx(publicClient, admin, mc.address, "ModularCompliance", "addModule", [crm.address]);
    const slm = await deployContract(publicClient, admin, "SupplyLimitModule");
    await sendTx(publicClient, admin, mc.address, "ModularCompliance", "addModule", [slm.address]);
    const slmAbi = getCompiledContract("SupplyLimitModule").abi;
    const callData = encodeFunctionData({
      abi: slmAbi,
      functionName: "setSupplyLimit",
      args: [parseEther("1000000000")],
    });
    await sendTx(publicClient, admin, mc.address, "ModularCompliance", "callModuleFunction", [
      callData,
      slm.address,
    ]);
  }

  return {
    standard: "ERC-3643" as const,
    tokenAddress: token.address,
    registryAddress: ir.address,
    claimIssuerAddress: claimIssuer.address,
    mcAddress: mc.address,
    deployGasTotal: 0n,
  };
}

// =============================================================================
// A2a: Investor count variation N = 1, 10, 100 across all 3 standards
// =============================================================================
for (const adapter of ALL_ADAPTERS) {
  test(`A2a investor count (N=1,10,100): ${adapter.id}`, async () => {
    for (const N of [1, 10, 100]) {
      for (let run = 1; run <= REPS; run++) {
        const conn = await hre.network.connect();
        try {
          const publicClient = await conn.viem.getPublicClient();
          const wallets = await conn.viem.getWalletClients();
          const testClient = await conn.viem.getTestClient();
          const deployed = await adapter.deploy(publicClient, wallets, testClient);

          // Pre-register N investors: inv1 is wallets[1], inv2 is wallets[2] (for N>=2), rest synthetic
          const preAddrs: Address[] = [];
          for (let i = 1; i <= N; i++) {
            if (i === 1) preAddrs.push(wallets[1].account.address);
            else if (i === 2) preAddrs.push(wallets[2].account.address);
            else preAddrs.push(fakeInvestorAddress(i));
          }
          for (const a of preAddrs) {
            await adapter.onboardInvestor(publicClient, wallets, deployed, a);
          }

          // Measure onboarding investor N+1 while N are already registered
          const targetNew = N === 1 ? wallets[2].account.address : fakeInvestorAddress(N + 1);
          const onb = await adapter.onboardInvestor(publicClient, wallets, deployed, targetNew);
          push("A2a-investors", adapter.id, "onboardInvestor", N, `investors=${N}`, run, onb.gasUsed, "cold", adapter.solcVersion);

          const recipient = wallets[2].account.address;
          const m = await adapter.mint(publicClient, wallets, deployed, wallets[1].account.address, parseEther("1000"), PARTITION_TRANCHE_A);
          push("A2a-investors", adapter.id, "mint", N, `investors=${N}`, run, m.gasUsed, "cold", adapter.solcVersion);

          const xc = await adapter.transfer(publicClient, wallets, deployed, 1, recipient, parseEther("100"), PARTITION_TRANCHE_A);
          push("A2a-investors", adapter.id, "transfer_eligible", N, `investors=${N}`, run, xc.gasUsed, "cold", adapter.solcVersion);

          const xw = await adapter.transfer(publicClient, wallets, deployed, 1, recipient, parseEther("50"), PARTITION_TRANCHE_A);
          push("A2a-investors", adapter.id, "transfer_eligible", N, `investors=${N}`, run, xw.gasUsed, "warm", adapter.solcVersion);

          const fr = await adapter.freeze(publicClient, wallets, deployed, wallets[1].account.address, parseEther("100"));
          if (fr !== "NA_NATIVE") {
            push("A2a-investors", adapter.id, "freeze", N, `investors=${N}`, run, fr.gasUsed, "cold", adapter.solcVersion);
            const uf = await adapter.unfreeze(publicClient, wallets, deployed, wallets[1].account.address, parseEther("100"));
            if (uf !== "NA_NATIVE") {
              push("A2a-investors", adapter.id, "unfreeze", N, `investors=${N}`, run, uf.gasUsed, "warm", adapter.solcVersion);
            }
          }

          const ft = await adapter.forceTransfer(publicClient, wallets, deployed, 0, wallets[1].account.address, recipient, parseEther("10"), PARTITION_TRANCHE_A);
          push("A2a-investors", adapter.id, "forceTransfer", N, `investors=${N}`, run, ft.gasUsed, "warm", adapter.solcVersion);
        } finally {
          await conn.close();
        }
      }
    }
  });
}

// =============================================================================
// A2b: Batch transfer sizes B = 1, 10, 50, 100 (ERC-3643 only)
// =============================================================================
test("A2b batchTransfer (B=1,10,50,100): ERC-3643", async () => {
  for (const B of [1, 10, 50, 100]) {
    for (let run = 1; run <= REPS; run++) {
      const conn = await hre.network.connect();
      try {
        const publicClient = await conn.viem.getPublicClient();
        const wallets = await conn.viem.getWalletClients();
        const deployed = await erc3643Adapter.deploy(publicClient, wallets);
        await erc3643Adapter.onboardInvestor(publicClient, wallets, deployed, wallets[1].account.address);

        // Reuse single ONCHAINID identity for speed? No, keep identical per-investor onboarding so state is realistic!
        const recips: Address[] = [];
        const amts: bigint[] = [];
        for (let i = 1; i <= B; i++) {
          const addr = fakeInvestorAddress(1000 + i);
          await erc3643Adapter.onboardInvestor(publicClient, wallets, deployed, addr);
          recips.push(addr);
          amts.push(parseEther("1"));
        }
        await erc3643Adapter.mint(publicClient, wallets, deployed, wallets[1].account.address, parseEther("1000"));
        try {
          const br = await erc3643Adapter.batchTransfer(publicClient, wallets, deployed, 1, recips, amts);
          if (br !== "NA_NATIVE") {
            push("A2b-batch", "ERC-3643", "batchTransfer", B, `batch=${B}`, run, br.gasUsed, "cold", "0.8.17");
          }
        } catch (e: any) {
          push("A2b-batch", "ERC-3643", "batchTransfer", B, `batch=${B}`, run, 0n, "cold", "0.8.17", `FAILED: ${String(e.shortMessage ?? e.message).slice(0, 80)}`);
        }
      } finally {
        await conn.close();
      }
    }
  }
});

// =============================================================================
// A2c: Claim topic count K = 1, 3 (ERC-3643 only)
// =============================================================================
test("A2c claim topics (K=1,3): ERC-3643", async () => {
  for (const K of [1, 3]) {
    const topics = K === 1 ? [1n] : [1n, 2n, 3n];
    for (let run = 1; run <= REPS; run++) {
      const conn = await hre.network.connect();
      try {
        const publicClient = await conn.viem.getPublicClient();
        const wallets = await conn.viem.getWalletClients();
        const admin = wallets[0];
        const deployed = await setupERC3643WithOptions(publicClient, wallets, topics, 0);

        const o1 = await onboardERC3643MultiTopic(publicClient, admin, deployed.registryAddress, deployed.claimIssuerAddress, wallets[1].account.address, topics);
        await onboardERC3643MultiTopic(publicClient, admin, deployed.registryAddress, deployed.claimIssuerAddress, wallets[2].account.address, topics);
        push("A2c-topics", "ERC-3643", "onboardInvestor", 0, `claim_topics=${K}`, run, o1.gasUsed, "cold", "0.8.17");

        const m = await sendTx(publicClient, admin, deployed.tokenAddress, "Token", "mint", [wallets[1].account.address, parseEther("1000")]);
        push("A2c-topics", "ERC-3643", "mint", 2, `claim_topics=${K}`, run, m.gasUsed, "cold", "0.8.17");

        const tx = await sendTx(publicClient, wallets[1], deployed.tokenAddress, "Token", "transfer", [wallets[2].account.address, parseEther("100")]);
        push("A2c-topics", "ERC-3643", "transfer_eligible", 2, `claim_topics=${K}`, run, tx.gasUsed, "cold", "0.8.17");
      } finally {
        await conn.close();
      }
    }
  }
});

// =============================================================================
// A2d: Compliance module count M = 0, 1, 3 (ERC-3643 only)
// =============================================================================
test("A2d compliance modules (M=0,1,3): ERC-3643", async () => {
  for (const M of [0, 1, 3] as const) {
    for (let run = 1; run <= REPS; run++) {
      const conn = await hre.network.connect();
      try {
        const publicClient = await conn.viem.getPublicClient();
        const wallets = await conn.viem.getWalletClients();
        const admin = wallets[0];
        const deployed = await setupERC3643WithOptions(publicClient, wallets, [1n], M);

        for (let i = 1; i <= 5; i++) {
          await onboardERC3643MultiTopic(publicClient, admin, deployed.registryAddress, deployed.claimIssuerAddress, wallets[i].account.address, [1n]);
        }

        const m = await sendTx(publicClient, admin, deployed.tokenAddress, "Token", "mint", [wallets[1].account.address, parseEther("1000")]);
        push("A2d-modules", "ERC-3643", "mint", 5, `compliance_modules=${M}`, run, m.gasUsed, "cold", "0.8.17");

        const tx = await sendTx(publicClient, wallets[1], deployed.tokenAddress, "Token", "transfer", [wallets[2].account.address, parseEther("100")]);
        push("A2d-modules", "ERC-3643", "transfer_eligible", 5, `compliance_modules=${M}`, run, tx.gasUsed, "cold", "0.8.17");

        const bt = await sendTx(publicClient, wallets[1], deployed.tokenAddress, "Token", "batchTransfer", [
          [wallets[3].account.address, wallets[4].account.address, wallets[5].account.address],
          [parseEther("10"), parseEther("10"), parseEther("10")],
        ]);
        push("A2d-modules", "ERC-3643", "batchTransfer", 5, `compliance_modules=${M}`, run, bt.gasUsed, "cold", "0.8.17");
      } finally {
        await conn.close();
      }
    }
  }
});

// =============================================================================
// A2e: Partition count P = 1, 3 (ERC-1400 only)
// =============================================================================
test("A2e partitions (P=1,3): ERC-1400", async () => {
  for (const P of [1, 3]) {
    const parts = P === 1 ? [PARTITION_TRANCHE_A] : [PARTITION_TRANCHE_A, PARTITION_TRANCHE_B, PARTITION_TRANCHE_C];
    for (let run = 1; run <= REPS; run++) {
      const conn = await hre.network.connect();
      try {
        const publicClient = await conn.viem.getPublicClient();
        const wallets = await conn.viem.getWalletClients();
        const testClient = await conn.viem.getTestClient();
        const deployed = await erc1400Adapter.deploy(publicClient, wallets, testClient);
        await erc1400Adapter.onboardInvestor(publicClient, wallets, deployed, wallets[1].account.address);
        await erc1400Adapter.onboardInvestor(publicClient, wallets, deployed, wallets[2].account.address);

        // Pre-mint on P-1 partitions if P=3 so holder already owns balances across partitions
        for (let i = 0; i < P - 1; i++) {
          await erc1400Adapter.mint(publicClient, wallets, deployed, wallets[1].account.address, parseEther("100"), parts[i]);
        }

        const targetPart = parts[P - 1];
        const m = await erc1400Adapter.mint(publicClient, wallets, deployed, wallets[1].account.address, parseEther("500"), targetPart);
        push("A2e-partitions", "ERC-1400", "issueByPartition", 2, `partitions=${P}`, run, m.gasUsed, "cold", "0.8.17");

        const xc = await erc1400Adapter.transfer(publicClient, wallets, deployed, 1, wallets[2].account.address, parseEther("50"), targetPart);
        push("A2e-partitions", "ERC-1400", "transferByPartition", 2, `partitions=${P}`, run, xc.gasUsed, "cold", "0.8.17");

        const xw = await erc1400Adapter.transfer(publicClient, wallets, deployed, 1, wallets[2].account.address, parseEther("25"), targetPart);
        push("A2e-partitions", "ERC-1400", "transferByPartition", 2, `partitions=${P}`, run, xw.gasUsed, "warm", "0.8.17");
      } finally {
        await conn.close();
      }
    }
  }
});

// =============================================================================
// A3: Toolchain control baselines T2 (solc 0.8.29 / cancun / OZ 5.2.0)
// =============================================================================
for (const which of ["A", "B"] as const) {
  const name = which === "A" ? "BaselineERC20A_T2" : "BaselineERC20B_T2";
  const stdLabel = which === "A" ? "Baseline-ERC20A-T2" : "Baseline-ERC20B-T2";
  test(`A3 toolchain control: ${stdLabel}`, async () => {
    for (let run = 1; run <= REPS; run++) {
      const conn = await hre.network.connect();
      try {
        const publicClient = await conn.viem.getPublicClient();
        const wallets = await conn.viem.getWalletClients();
        const d = await deployContract(publicClient, wallets[0], name, [`Baseline ${which} T2`, `BT2${which}`]);
        push("toolchain-control", stdLabel, "deploy", 0, "solc_0.8.29_cancun_oz5", run, d.gasUsed, "cold", "0.8.29");

        const m = await sendTx(publicClient, wallets[0], d.address, name, "mint", [wallets[1].account.address, parseEther("1000")]);
        push("toolchain-control", stdLabel, "mint", 0, "solc_0.8.29_cancun_oz5", run, m.gasUsed, "cold", "0.8.29");

        const xc = await sendTx(publicClient, wallets[1], d.address, name, "transfer", [wallets[2].account.address, parseEther("100")]);
        push("toolchain-control", stdLabel, "transfer_eligible", 0, "solc_0.8.29_cancun_oz5", run, xc.gasUsed, "cold", "0.8.29");

        const xw = await sendTx(publicClient, wallets[1], d.address, name, "transfer", [wallets[2].account.address, parseEther("50")]);
        push("toolchain-control", stdLabel, "transfer_eligible", 0, "solc_0.8.29_cancun_oz5", run, xw.gasUsed, "warm", "0.8.29");
      } finally {
        await conn.close();
      }
    }
  });
}

// =============================================================================
// A4: Reverted transfer gas with explicit gas limit (mined receipt)
// =============================================================================
for (const adapter of ALL_ADAPTERS) {
  test(`A4 revert gas (explicit gasLimit): ${adapter.id}`, async () => {
    const abiName = adapter.id === "ERC-3643" ? "Token" : adapter.id === "ERC-1400" ? "ERC1400" : "uRWA20";
    const c = getCompiledContract(abiName);
    const FIXED_GAS = 500_000n;

    for (let run = 1; run <= REPS; run++) {
      const conn = await hre.network.connect();
      try {
        const publicClient = await conn.viem.getPublicClient();
        const wallets = await conn.viem.getWalletClients();
        const testClient = await conn.viem.getTestClient();
        const deployed = await adapter.deploy(publicClient, wallets, testClient);
        await adapter.onboardInvestor(publicClient, wallets, deployed, wallets[1].account.address);
        await adapter.mint(publicClient, wallets, deployed, wallets[1].account.address, parseEther("100"), PARTITION_TRANCHE_A);

        const data =
          adapter.id === "ERC-1400"
            ? encodeFunctionData({
                abi: c.abi,
                functionName: "transferByPartition",
                args: [PARTITION_TRANCHE_A, wallets[6].account.address, parseEther("10"), "0x"],
              })
            : encodeFunctionData({
                abi: c.abi,
                functionName: "transfer",
                args: [wallets[6].account.address, parseEther("10")],
              });

        try {
          // Try explicit gasLimit raw tx directly via walletClient (no estimateGas)
          const hash = await wallets[1].sendTransaction({
            to: deployed.tokenAddress,
            data,
            gas: FIXED_GAS,
          });
          const rec = await publicClient.waitForTransactionReceipt({ hash });
          push(
            "A4-revert-gas",
            adapter.id,
            "transfer_ineligible_revert",
            1,
            "revert_fixed_gaslimit",
            run,
            rec.gasUsed,
            "cold",
            adapter.solcVersion,
            `status=${rec.status};gasLimit=${FIXED_GAS}`
          );
        } catch (err1: any) {
          // Fallback approach 2: use eth_call/debug_traceCall or signTransaction? Try sendRawTransaction via impersonated unsigned tx with automine off
          try {
            const txHash = await testClient.request({
              method: "eth_sendTransaction",
              params: [
                {
                  from: wallets[1].account.address,
                  to: deployed.tokenAddress,
                  data,
                  gas: `0x${FIXED_GAS.toString(16)}`,
                },
              ],
            });
            const rec = await publicClient.waitForTransactionReceipt({ hash: txHash as Hex });
            push(
              "A4-revert-gas",
              adapter.id,
              "transfer_ineligible_revert",
              1,
              "revert_fixed_gaslimit",
              run,
              rec.gasUsed,
              "cold",
              adapter.solcVersion,
              `status=${rec.status};gasLimit=${FIXED_GAS};via=eth_sendTransaction`
            );
          } catch (err2: any) {
            push(
              "A4-revert-gas",
              adapter.id,
              "transfer_ineligible_revert",
              1,
              "revert_fixed_gaslimit",
              run,
              0n,
              "cold",
              adapter.solcVersion,
              `NO_RECEIPT: ${String(err2?.shortMessage ?? err1?.shortMessage ?? err2?.message).slice(0, 70)}`
            );
          }
        }
      } finally {
        await conn.close();
      }
    }
  });
}

after(() => {
  const outDir = join(process.cwd(), "results", "supplement");
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "gas-raw-supplement.csv");
  const header =
    "supplement_id,standard,operation,state_size,param_variant,run,gas_used,cold_or_warm,solc_version,repo_commit,timestamp,note";
  const lines = [header];
  for (const r of rows) {
    lines.push(
      `${r.supplement_id},${r.standard},${r.operation},${r.state_size},${r.param_variant},${r.run},${r.gas_used},${r.cold_or_warm},${r.solc_version},${r.repo_commit},${r.timestamp},"${r.note.replace(/"/g, '""')}"`
    );
  }
  writeFileSync(outFile, lines.join("\n") + "\n", "utf8");
  console.log(`\nWrote ${rows.length} rows to ${outFile}`);
});
