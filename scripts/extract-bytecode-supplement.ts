import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { getCompiledContract } from "./lib/artifacts.js";

const OUT_FILE = join(process.cwd(), "results", "supplement", "bytecode-size-supplement.csv");
const TARGETS = ["SupplyLimitModule", "BaselineERC20A_T2", "BaselineERC20B_T2"];

function main() {
  mkdirSync(join(process.cwd(), "results", "supplement"), { recursive: true });
  const rows = [
    "contract_name,source_name,solc_version,creation_bytecode_bytes,deployed_bytecode_bytes,eip170_limit_bytes,pct_of_limit",
  ];
  for (const name of TARGETS) {
    const c = getCompiledContract(name);
    const creationBytes = (c.bytecode.length - 2) / 2;
    const deployedBytes = (c.deployedBytecode.length - 2) / 2;
    const pct = ((deployedBytes / 24576) * 100).toFixed(2);
    rows.push(`${c.contractName},"${c.sourceName}",${c.solcVersion},${creationBytes},${deployedBytes},24576,${pct}`);
  }
  writeFileSync(OUT_FILE, rows.join("\n") + "\n", "utf8");
  console.log(rows.join("\n"));
}

main();
