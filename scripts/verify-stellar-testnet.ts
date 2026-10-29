#!/usr/bin/env tsx
import { config } from "dotenv";
import { Horizon } from "@stellar/stellar-sdk";

config({ path: ".env.local" });
config();

const horizonUrl =
  process.env.STELLAR_HORIZON_URL ?? "https://horizon-testnet.stellar.org";
const accounts = (process.env.STELLAR_AGENT_ACCOUNTS ?? "")
  .split(",")
  .map((account) => account.trim())
  .filter(Boolean);

if (accounts.length !== 3) {
  throw new Error("Expected exactly 3 accounts in STELLAR_AGENT_ACCOUNTS");
}

async function main(): Promise<void> {
  const server = new Horizon.Server(horizonUrl);
  for (const accountId of accounts) {
    const account = await server.loadAccount(accountId);
    const name = account.data_attr["agent.name"]
      ? Buffer.from(account.data_attr["agent.name"], "base64").toString("utf8")
      : "unnamed";
    const role = account.data_attr["agent.role"]
      ? Buffer.from(account.data_attr["agent.role"], "base64").toString("utf8")
      : "missing-role";
    console.log(`${name} (${role}) ${accountId} — OK`);
  }

  console.log("All AgentMesh identities resolve on Stellar Testnet.");
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
