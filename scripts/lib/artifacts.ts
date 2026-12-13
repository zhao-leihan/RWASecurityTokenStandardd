import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Abi, Hex } from "viem";

export interface CompiledContract {
  contractName: string;
  sourceName: string;
  solcVersion: string;
  abi: Abi;
  bytecode: Hex;
  deployedBytecode: Hex;
}

let cache: Map<string, CompiledContract> | null = null;

function loadAll(): Map<string, CompiledContract> {
  if (cache) return cache;
  const map = new Map<string, CompiledContract>();
  const buildInfoDir = join(process.cwd(), "artifacts", "build-info");
  const files = readdirSync(buildInfoDir).filter((f) => f.endsWith(".output.json"));

  for (const file of files) {
    const match = file.match(/solc-(\d+_\d+_\d+)-/);
    const solcVersion = match ? match[1].replace(/_/g, ".") : "unknown";
    const json = JSON.parse(readFileSync(join(buildInfoDir, file), "utf8"));
    const contracts = json.output?.contracts ?? {};

    for (const [sourceName, sourceContracts] of Object.entries<Record<string, any>>(contracts)) {
      for (const [contractName, data] of Object.entries<any>(sourceContracts)) {
        const bytecodeHex: string = data.evm?.bytecode?.object ?? "";
        const deployedHex: string = data.evm?.deployedBytecode?.object ?? "";
        if (!bytecodeHex && !deployedHex) continue;
        // Prefer project/ files over npm/ duplicates, and larger deployed bytecode if tied
        const existing = map.get(contractName);
        const key = `${sourceName}:${contractName}`;
        const entry: CompiledContract = {
          contractName,
          sourceName,
          solcVersion,
          abi: (data.abi ?? []) as Abi,
          bytecode: (`0x${bytecodeHex}` as Hex),
          deployedBytecode: (`0x${deployedHex}` as Hex),
        };
        map.set(key, entry);
        if (
          !existing ||
          (sourceName.startsWith("project/") && !existing.sourceName.startsWith("project/")) ||
          deployedHex.length > existing.deployedBytecode.length - 2
        ) {
          // Only overwrite if same priority or project/ preferred
          if (
            !existing ||
            (sourceName.startsWith("project/") && !existing.sourceName.startsWith("project/")) ||
            (sourceName.startsWith("project/") === existing.sourceName.startsWith("project/") &&
              deployedHex.length > existing.deployedBytecode.length - 2)
          ) {
            map.set(contractName, entry);
          }
        }
      }
    }
  }
  cache = map;
  return map;
}

export function getCompiledContract(nameOrQualified: string): CompiledContract {
  const all = loadAll();
  const c = all.get(nameOrQualified);
  if (!c) {
    throw new Error(`Compiled contract not found in artifacts/build-info: ${nameOrQualified}`);
  }
  return c;
}

export function listAllCompiled(): CompiledContract[] {
  const seen = new Set<string>();
  const out: CompiledContract[] = [];
  for (const [k, v] of loadAll().entries()) {
    if (!k.includes(":")) continue;
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(v);
  }
  return out;
}
