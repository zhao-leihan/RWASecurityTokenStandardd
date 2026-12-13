import {
  type Address,
  type Hex,
  encodeAbiParameters,
  keccak256,
  pad,
  stringToHex,
  zeroAddress,
  getContract,
} from "viem";
import { getCompiledContract } from "../../scripts/lib/artifacts.js";

export type StandardId = "ERC-3643" | "ERC-1400" | "ERC-7943";

export const ERC1820_REGISTRY_ADDRESS = "0x1820a4B7618BdE71Dce8cdc73aAB6C95905faD24" as Address;
export const PARTITION_TRANCHE_A = pad(stringToHex("TRANCHE_A"), { size: 32, dir: "right" });
export const PARTITION_TRANCHE_B = pad(stringToHex("TRANCHE_B"), { size: 32, dir: "right" });
export const CLAIM_TOPIC_KYC = 1n;
export const COUNTRY_ID = 360; // Indonesia ISO-3166 numeric

export interface DeployResult {
  standard: StandardId;
  tokenAddress: Address;
  registryAddress?: Address;
  validatorAddress?: Address;
  claimIssuerAddress?: Address;
  deployGasTotal: bigint;
  extra?: Record<string, any>;
}

export interface OnboardingResult {
  investorIdentity?: Address;
  gasUsed: bigint;
}

export interface SecurityTokenAdapter {
  id: StandardId;
  solcVersion: string;
  supportsPartition: boolean;
  deploy(publicClient: any, wallets: any[], testClient?: any): Promise<DeployResult>;
  onboardInvestor(
    publicClient: any,
    wallets: any[],
    deployed: DeployResult,
    investor: Address,
    country?: number
  ): Promise<OnboardingResult>;
  mint(
    publicClient: any,
    wallets: any[],
    deployed: DeployResult,
    to: Address,
    amount: bigint,
    partition?: Hex
  ): Promise<{ txHash: Hex; gasUsed: bigint }>;
  transfer(
    publicClient: any,
    wallets: any[],
    deployed: DeployResult,
    fromWalletIdx: number,
    to: Address,
    amount: bigint,
    partition?: Hex
  ): Promise<{ txHash: Hex; gasUsed: bigint }>;
  batchTransfer(
    publicClient: any,
    wallets: any[],
    deployed: DeployResult,
    fromWalletIdx: number,
    toList: Address[],
    amounts: bigint[]
  ): Promise<{ txHash: Hex; gasUsed: bigint } | "NA_NATIVE">;
  freeze(
    publicClient: any,
    wallets: any[],
    deployed: DeployResult,
    target: Address,
    amount: bigint
  ): Promise<{ txHash: Hex; gasUsed: bigint } | "NA_NATIVE">;
  unfreeze(
    publicClient: any,
    wallets: any[],
    deployed: DeployResult,
    target: Address,
    amount: bigint
  ): Promise<{ txHash: Hex; gasUsed: bigint } | "NA_NATIVE">;
  forceTransfer(
    publicClient: any,
    wallets: any[],
    deployed: DeployResult,
    callerWalletIdx: number,
    from: Address,
    to: Address,
    amount: bigint,
    partition?: Hex
  ): Promise<{ txHash: Hex; gasUsed: bigint }>;
  recoverWallet(
    publicClient: any,
    wallets: any[],
    deployed: DeployResult,
    lostWallet: Address,
    newWallet: Address,
    investorIdentity?: Address
  ): Promise<{ txHash: Hex; gasUsed: bigint } | "NA_NATIVE">;
  partitionTransfer(
    publicClient: any,
    wallets: any[],
    deployed: DeployResult,
    fromWalletIdx: number,
    to: Address,
    amount: bigint,
    partition: Hex
  ): Promise<{ txHash: Hex; gasUsed: bigint } | "NA_NATIVE">;
  balanceOf(
    publicClient: any,
    deployed: DeployResult,
    account: Address,
    partition?: Hex
  ): Promise<bigint>;
}

async function deployContractHelper(
  publicClient: any,
  walletClient: any,
  contractName: string,
  args: any[] = []
): Promise<{ address: Address; gasUsed: bigint; txHash: Hex }> {
  const c = getCompiledContract(contractName);
  const hash = await walletClient.deployContract({
    abi: c.abi,
    bytecode: c.bytecode,
    args,
  });
  const receipt = await publicClient.waitForTransactionReceipt({ hash });
  if (!receipt.contractAddress) {
    throw new Error(`Deployment failed for ${contractName}`);
  }
  return {
    address: receipt.contractAddress as Address,
    gasUsed: receipt.gasUsed as bigint,
    txHash: hash as Hex,
  };
}

async function sendTx(
  publicClient: any,
  walletClient: any,
  address: Address,
  contractName: string,
  functionName: string,
  args: any[] = []
): Promise<{ txHash: Hex; gasUsed: bigint }> {
  const c = getCompiledContract(contractName);
  const hash = await walletClient.writeContract({
    address,
    abi: c.abi,
    functionName,
    args,
  });
  const receipt = await publicClient.waitForTransactionReceipt({ hash });
  return { txHash: hash as Hex, gasUsed: receipt.gasUsed as bigint };
}

export async function ensureERC1820Registry(publicClient: any, walletClient: any, testClient: any) {
  const existing = await publicClient.getCode({ address: ERC1820_REGISTRY_ADDRESS });
  if (existing && existing !== "0x") return;
  const mock = getCompiledContract("MockERC1820Registry");
  await testClient.setCode({
    address: ERC1820_REGISTRY_ADDRESS,
    bytecode: mock.deployedBytecode,
  });
}

// =============================================================================
// ADAPTER 1: ERC-3643 (T-REX 4.1.3 + ONCHAINID 2.2.1)
// =============================================================================
export const erc3643Adapter: SecurityTokenAdapter = {
  id: "ERC-3643",
  solcVersion: "0.8.17",
  supportsPartition: false,

  async deploy(publicClient, wallets) {
    const admin = wallets[0];
    let totalGas = 0n;

    const tir = await deployContractHelper(publicClient, admin, "TrustedIssuersRegistry");
    totalGas += tir.gasUsed;
    const ctr = await deployContractHelper(publicClient, admin, "ClaimTopicsRegistry");
    totalGas += ctr.gasUsed;
    const irs = await deployContractHelper(publicClient, admin, "IdentityRegistryStorage");
    totalGas += irs.gasUsed;
    const ir = await deployContractHelper(publicClient, admin, "IdentityRegistry");
    totalGas += ir.gasUsed;
    const mc = await deployContractHelper(publicClient, admin, "ModularCompliance");
    totalGas += mc.gasUsed;
    const token = await deployContractHelper(publicClient, admin, "Token");
    totalGas += token.gasUsed;
    const claimIssuer = await deployContractHelper(publicClient, admin, "ClaimIssuer", [
      admin.account.address,
    ]);
    totalGas += claimIssuer.gasUsed;

    // Initialize registries, compliance, and token
    totalGas += (await sendTx(publicClient, admin, tir.address, "TrustedIssuersRegistry", "init")).gasUsed;
    totalGas += (await sendTx(publicClient, admin, ctr.address, "ClaimTopicsRegistry", "init")).gasUsed;
    totalGas += (await sendTx(publicClient, admin, irs.address, "IdentityRegistryStorage", "init")).gasUsed;
    totalGas += (
      await sendTx(publicClient, admin, ir.address, "IdentityRegistry", "init", [
        tir.address,
        ctr.address,
        irs.address,
      ])
    ).gasUsed;
    totalGas += (await sendTx(publicClient, admin, mc.address, "ModularCompliance", "init")).gasUsed;
    totalGas += (
      await sendTx(publicClient, admin, token.address, "Token", "init", [
        ir.address,
        mc.address,
        "Obligasi Korporasi ID",
        "OBID",
        18,
        zeroAddress,
      ])
    ).gasUsed;

    // Wire permissions & claim topics
    totalGas += (
      await sendTx(publicClient, admin, irs.address, "IdentityRegistryStorage", "bindIdentityRegistry", [
        ir.address,
      ])
    ).gasUsed;
    totalGas += (
      await sendTx(publicClient, admin, mc.address, "ModularCompliance", "bindToken", [token.address])
    ).gasUsed;
    totalGas += (
      await sendTx(publicClient, admin, ctr.address, "ClaimTopicsRegistry", "addClaimTopic", [
        CLAIM_TOPIC_KYC,
      ])
    ).gasUsed;
    totalGas += (
      await sendTx(publicClient, admin, tir.address, "TrustedIssuersRegistry", "addTrustedIssuer", [
        claimIssuer.address,
        [CLAIM_TOPIC_KYC],
      ])
    ).gasUsed;

    // Grant CLAIM key (purpose 3) on ClaimIssuer to admin's signing key
    const adminKeyHash = keccak256(
      encodeAbiParameters([{ type: "address" }], [admin.account.address])
    );
    totalGas += (
      await sendTx(publicClient, admin, claimIssuer.address, "ClaimIssuer", "addKey", [
        adminKeyHash,
        3n,
        1n,
      ])
    ).gasUsed;

    // Make admin an agent of both IdentityRegistry and Token, and Token an agent of IdentityRegistry (required for recoveryAddress)
    totalGas += (
      await sendTx(publicClient, admin, ir.address, "IdentityRegistry", "addAgent", [
        admin.account.address,
      ])
    ).gasUsed;
    totalGas += (
      await sendTx(publicClient, admin, ir.address, "IdentityRegistry", "addAgent", [
        token.address,
      ])
    ).gasUsed;
    totalGas += (
      await sendTx(publicClient, admin, token.address, "Token", "addAgent", [admin.account.address])
    ).gasUsed;
    totalGas += (await sendTx(publicClient, admin, token.address, "Token", "unpause")).gasUsed;

    return {
      standard: "ERC-3643",
      tokenAddress: token.address,
      registryAddress: ir.address,
      claimIssuerAddress: claimIssuer.address,
      deployGasTotal: totalGas,
      extra: {
        tir: tir.address,
        ctr: ctr.address,
        irs: irs.address,
        mc: mc.address,
      },
    };
  },

  async onboardInvestor(publicClient, wallets, deployed, investor, country = COUNTRY_ID) {
    const admin = wallets[0];
    let gasUsed = 0n;

    const identity = await deployContractHelper(publicClient, admin, "Identity", [
      admin.account.address,
      false,
    ]);
    gasUsed += identity.gasUsed;

    const data = stringToHex("KYC_APPROVED");
    const dataHash = keccak256(
      encodeAbiParameters(
        [{ type: "address" }, { type: "uint256" }, { type: "bytes" }],
        [identity.address, CLAIM_TOPIC_KYC, data]
      )
    );
    const sig = await admin.signMessage({ message: { raw: dataHash } });

    gasUsed += (
      await sendTx(publicClient, admin, identity.address, "Identity", "addClaim", [
        CLAIM_TOPIC_KYC,
        1n,
        deployed.claimIssuerAddress!,
        sig,
        data,
        "",
      ])
    ).gasUsed;

    gasUsed += (
      await sendTx(publicClient, admin, deployed.registryAddress!, "IdentityRegistry", "registerIdentity", [
        investor,
        identity.address,
        country,
      ])
    ).gasUsed;

    return { investorIdentity: identity.address, gasUsed };
  },

  async mint(publicClient, wallets, deployed, to, amount) {
    return sendTx(publicClient, wallets[0], deployed.tokenAddress, "Token", "mint", [to, amount]);
  },

  async transfer(publicClient, wallets, deployed, fromWalletIdx, to, amount) {
    return sendTx(publicClient, wallets[fromWalletIdx], deployed.tokenAddress, "Token", "transfer", [
      to,
      amount,
    ]);
  },

  async batchTransfer(publicClient, wallets, deployed, fromWalletIdx, toList, amounts) {
    return sendTx(publicClient, wallets[fromWalletIdx], deployed.tokenAddress, "Token", "batchTransfer", [
      toList,
      amounts,
    ]);
  },

  async freeze(publicClient, wallets, deployed, target, amount) {
    return sendTx(publicClient, wallets[0], deployed.tokenAddress, "Token", "freezePartialTokens", [
      target,
      amount,
    ]);
  },

  async unfreeze(publicClient, wallets, deployed, target, amount) {
    return sendTx(publicClient, wallets[0], deployed.tokenAddress, "Token", "unfreezePartialTokens", [
      target,
      amount,
    ]);
  },

  async forceTransfer(publicClient, wallets, deployed, callerWalletIdx, from, to, amount) {
    return sendTx(
      publicClient,
      wallets[callerWalletIdx],
      deployed.tokenAddress,
      "Token",
      "forcedTransfer",
      [from, to, amount]
    );
  },

  async recoverWallet(publicClient, wallets, deployed, lostWallet, newWallet, investorIdentity) {
    // Per T-REX 4.1.3 spec: newWallet must be a management key (purpose=1) on investor's ONCHAINID
    const admin = wallets[0];
    const newWalletKeyHash = keccak256(encodeAbiParameters([{ type: "address" }], [newWallet]));
    const addKeyRes = await sendTx(publicClient, admin, investorIdentity!, "Identity", "addKey", [
      newWalletKeyHash,
      1n,
      1n,
    ]);
    const recRes = await sendTx(publicClient, admin, deployed.tokenAddress, "Token", "recoveryAddress", [
      lostWallet,
      newWallet,
      investorIdentity!,
    ]);
    return { txHash: recRes.txHash, gasUsed: addKeyRes.gasUsed + recRes.gasUsed };
  },

  async partitionTransfer() {
    return "NA_NATIVE";
  },

  async balanceOf(publicClient, deployed, account) {
    const c = getCompiledContract("Token");
    return (await publicClient.readContract({
      address: deployed.tokenAddress,
      abi: c.abi,
      functionName: "balanceOf",
      args: [account],
    })) as bigint;
  },
};

// =============================================================================
// ADAPTER 2: ERC-1400 (ConsenSys UniversalToken @ 54320c6)
// =============================================================================
export const erc1400Adapter: SecurityTokenAdapter = {
  id: "ERC-1400",
  solcVersion: "0.8.17",
  supportsPartition: true,

  async deploy(publicClient, wallets, testClient) {
    const admin = wallets[0];
    await ensureERC1820Registry(publicClient, admin, testClient);
    let totalGas = 0n;

    const token = await deployContractHelper(publicClient, admin, "ERC1400", [
      "Obligasi Korporasi ID",
      "OBID",
      1n,
      [admin.account.address],
      [PARTITION_TRANCHE_A, PARTITION_TRANCHE_B],
    ]);
    totalGas += token.gasUsed;

    const validator = await deployContractHelper(publicClient, admin, "ERC1400TokensValidator");
    totalGas += validator.gasUsed;

    totalGas += (
      await sendTx(publicClient, admin, token.address, "ERC1400", "setTokenExtension", [
        validator.address,
        "ERC1400TokensValidator",
        true,
        true,
        true,
      ])
    ).gasUsed;

    totalGas += (
      await sendTx(publicClient, admin, validator.address, "ERC1400TokensValidator", "registerTokenSetup", [
        token.address,
        0, // CertificateValidation.None
        true, // allowlistActivated
        false, // blocklistActivated
        false, // granularityByPartitionActivated
        false, // holdsActivated
        [admin.account.address],
      ])
    ).gasUsed;

    return {
      standard: "ERC-1400",
      tokenAddress: token.address,
      validatorAddress: validator.address,
      deployGasTotal: totalGas,
    };
  },

  async onboardInvestor(publicClient, wallets, deployed, investor) {
    const res = await sendTx(
      publicClient,
      wallets[0],
      deployed.validatorAddress!,
      "ERC1400TokensValidator",
      "addAllowlisted",
      [deployed.tokenAddress, investor]
    );
    return { gasUsed: res.gasUsed };
  },

  async mint(publicClient, wallets, deployed, to, amount, partition = PARTITION_TRANCHE_A) {
    return sendTx(publicClient, wallets[0], deployed.tokenAddress, "ERC1400", "issueByPartition", [
      partition,
      to,
      amount,
      "0x",
    ]);
  },

  async transfer(publicClient, wallets, deployed, fromWalletIdx, to, amount, partition = PARTITION_TRANCHE_A) {
    return sendTx(
      publicClient,
      wallets[fromWalletIdx],
      deployed.tokenAddress,
      "ERC1400",
      "transferByPartition",
      [partition, to, amount, "0x"]
    );
  },

  async batchTransfer() {
    return "NA_NATIVE";
  },

  async freeze() {
    return "NA_NATIVE";
  },

  async unfreeze() {
    return "NA_NATIVE";
  },

  async forceTransfer(
    publicClient,
    wallets,
    deployed,
    callerWalletIdx,
    from,
    to,
    amount,
    partition = PARTITION_TRANCHE_A
  ) {
    return sendTx(
      publicClient,
      wallets[callerWalletIdx],
      deployed.tokenAddress,
      "ERC1400",
      "operatorTransferByPartition",
      [partition, from, to, amount, "0x", "0x"]
    );
  },

  async recoverWallet() {
    return "NA_NATIVE";
  },

  async partitionTransfer(publicClient, wallets, deployed, fromWalletIdx, to, amount, partition) {
    return sendTx(
      publicClient,
      wallets[fromWalletIdx],
      deployed.tokenAddress,
      "ERC1400",
      "transferByPartition",
      [partition, to, amount, "0x"]
    );
  },

  async balanceOf(publicClient, deployed, account, partition) {
    const c = getCompiledContract("ERC1400");
    if (partition) {
      return (await publicClient.readContract({
        address: deployed.tokenAddress,
        abi: c.abi,
        functionName: "balanceOfByPartition",
        args: [partition, account],
      })) as bigint;
    }
    return (await publicClient.readContract({
      address: deployed.tokenAddress,
      abi: c.abi,
      functionName: "balanceOf",
      args: [account],
    })) as bigint;
  },
};

// =============================================================================
// ADAPTER 3: ERC-7943 (uRWA20, vendored from ethereum/ERCs)
// =============================================================================
export const erc7943Adapter: SecurityTokenAdapter = {
  id: "ERC-7943",
  solcVersion: "0.8.29",
  supportsPartition: false,

  async deploy(publicClient, wallets) {
    const admin = wallets[0];
    const token = await deployContractHelper(publicClient, admin, "uRWA20", [
      "Obligasi Korporasi ID",
      "OBID",
      admin.account.address,
    ]);
    return {
      standard: "ERC-7943",
      tokenAddress: token.address,
      deployGasTotal: token.gasUsed,
    };
  },

  async onboardInvestor(publicClient, wallets, deployed, investor) {
    const admin = wallets[0];
    let gasUsed = 0n;
    gasUsed += (
      await sendTx(publicClient, admin, deployed.tokenAddress, "uRWA20", "changeSendWhitelist", [
        investor,
        true,
      ])
    ).gasUsed;
    gasUsed += (
      await sendTx(publicClient, admin, deployed.tokenAddress, "uRWA20", "changeReceiveWhitelist", [
        investor,
        true,
      ])
    ).gasUsed;
    return { gasUsed };
  },

  async mint(publicClient, wallets, deployed, to, amount) {
    return sendTx(publicClient, wallets[0], deployed.tokenAddress, "uRWA20", "mint", [to, amount]);
  },

  async transfer(publicClient, wallets, deployed, fromWalletIdx, to, amount) {
    return sendTx(publicClient, wallets[fromWalletIdx], deployed.tokenAddress, "uRWA20", "transfer", [
      to,
      amount,
    ]);
  },

  async batchTransfer() {
    return "NA_NATIVE";
  },

  async freeze(publicClient, wallets, deployed, target, amount) {
    return sendTx(publicClient, wallets[0], deployed.tokenAddress, "uRWA20", "setFrozenTokens", [
      target,
      amount,
    ]);
  },

  async unfreeze(publicClient, wallets, deployed, target, _amount) {
    return sendTx(publicClient, wallets[0], deployed.tokenAddress, "uRWA20", "setFrozenTokens", [
      target,
      0n,
    ]);
  },

  async forceTransfer(publicClient, wallets, deployed, callerWalletIdx, from, to, amount) {
    return sendTx(
      publicClient,
      wallets[callerWalletIdx],
      deployed.tokenAddress,
      "uRWA20",
      "forcedTransfer",
      [from, to, amount]
    );
  },

  async recoverWallet() {
    return "NA_NATIVE";
  },

  async partitionTransfer() {
    return "NA_NATIVE";
  },

  async balanceOf(publicClient, deployed, account) {
    const c = getCompiledContract("uRWA20");
    return (await publicClient.readContract({
      address: deployed.tokenAddress,
      abi: c.abi,
      functionName: "balanceOf",
      args: [account],
    })) as bigint;
  },
};

export const ALL_ADAPTERS: SecurityTokenAdapter[] = [
  erc3643Adapter,
  erc1400Adapter,
  erc7943Adapter,
];

export async function deployBaseline(
  publicClient: any,
  walletClient: any,
  which: "A" | "B"
): Promise<{ address: Address; gasUsed: bigint }> {
  const name = which === "A" ? "BaselineERC20A" : "BaselineERC20B";
  const res = await deployContractHelper(publicClient, walletClient, name, [
    `Baseline ${which}`,
    `BSL${which}`,
  ]);
  return { address: res.address, gasUsed: res.gasUsed };
}

export async function getBaselineContract(publicClient: any, address: Address, which: "A" | "B") {
  const c = getCompiledContract(which === "A" ? "BaselineERC20A" : "BaselineERC20B");
  return getContract({ address, abi: c.abi, client: publicClient });
}
