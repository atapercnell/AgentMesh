import { config } from "dotenv";

config({ path: ".env.local" });
config();

export const STELLAR_TESTNET = {
  network: "stellar-testnet",
  horizonUrl:
    process.env.STELLAR_HORIZON_URL ?? "https://horizon-testnet.stellar.org",
  friendbotUrl:
    process.env.STELLAR_FRIENDBOT_URL ?? "https://friendbot.stellar.org",
  explorerUrl: "https://stellar.expert/explorer/testnet",
} as const;

export function configuredAgentAccounts(): string[] {
  return (process.env.STELLAR_AGENT_ACCOUNTS ?? "")
    .split(",")
    .map((account) => account.trim())
    .filter(Boolean);
}
