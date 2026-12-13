import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { getCompiledContract } from "./lib/artifacts.js";

const OUT_FILE = join(process.cwd(), "results", "bytecode-size.csv");

const TARGETS = [
  "BaselineERC20A",
  "BaselineERC20B",
  "Token",
  "IdentityRegistry",
  "IdentityRegistryStorage",
  "ClaimTopicsRegistry",
  "TrustedIssuersRegistry",
  "ModularCompliance",
  "CountryAllowModule",
  "CountryRestrictModule",
  "TokenProxy",
  "IdentityRegistryProxy",
  "IdentityRegistryStorageProxy",
  "ClaimTopicsRegistryProxy",
  "TrustedIssuersRegistryProxy",
  "ModularComplianceProxy",
  "TREXImplementationAuthority",
  "Identity",
  "ClaimIssuer",
  "ERC1400",
  "ERC1400TokensValidator",
  "ERC1400TokensChecker",
  "uRWA20",
];

function main() {
  mkdirSync(join(process.cwd(), "results"), { recursive: true });
  const rows: string[] = [
    "contract_name,source_name,solc_version,creation_bytecode_bytes,deployed_bytecode_bytes,eip170_limit_bytes,pct_of_limit",
  ];

  for (const name of TARGETS) {
    try {
      const c = getCompiledContract(name);
      const creationBytes = (c.bytecode.length - 2) / 2;
      const deployedBytes = (c.deployedBytecode.length - 2) / 2;
      const pct = ((deployedBytes / 24576) * 100).toFixed(2);
      rows.push(
        `${c.contractName},"${c.sourceName}",${c.solcVersion},${creationBytes},${deployedBytes},24576,${pct}`
      );
    } catch (e: any) {
      console.warn(`SKIP ${name}: ${e.message}`);
    }
  }

  writeFileSync(OUT_FILE, rows.join("\n") + "\n", "utf8");
  console.log(`Wrote ${rows.length - 1} rows to ${OUT_FILE}`);
  for (const r of rows) console.log(r);
}

main();
