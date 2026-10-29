import { config } from "dotenv";

config({ path: ".env.local" });
config();

export const env = {
  anthropicApiKey: process.env.ANTHROPIC_API_KEY ?? "",
  stellarExecutorSecret: process.env.STELLAR_EXECUTOR_SECRET ?? "",
  stellarExecutionDestination:
    process.env.STELLAR_EXECUTION_DESTINATION ?? "",
  stellarExecutionAmountXlm:
    process.env.STELLAR_EXECUTION_AMOUNT_XLM ?? "0.0000001",
  stellarHorizonUrl:
    process.env.STELLAR_HORIZON_URL ?? "https://horizon-testnet.stellar.org",
  nextAppUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
} as const;
