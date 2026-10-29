import { Horizon, StrKey } from "@stellar/stellar-sdk";
import { MOCK_AGENTS } from "@/lib/mock/seed";
import { configuredAgentAccounts, STELLAR_TESTNET } from "./config";
import type { Agent, AgentCapability, AgentRole } from "@/lib/types";

const server = new Horizon.Server(STELLAR_TESTNET.horizonUrl);

export async function discoverAgents(): Promise<Agent[]> {
  const accounts = configuredAgentAccounts();
  if (accounts.length === 0) {
    console.warn("[Stellar] STELLAR_AGENT_ACCOUNTS is not set — using testnet demo agents.");
    return MOCK_AGENTS;
  }

  const settled = await Promise.allSettled(accounts.map(loadAgent));
  const agents = settled.flatMap((result) =>
    result.status === "fulfilled" ? [result.value] : []
  );

  for (const result of settled) {
    if (result.status === "rejected") {
      console.error("[Stellar] Agent account load failed:", result.reason);
    }
  }

  if (agents.length === 0) {
    throw new Error("No configured Stellar testnet agent account could be resolved");
  }

  return agents;
}

async function loadAgent(stellarAccount: string): Promise<Agent> {
  if (!StrKey.isValidEd25519PublicKey(stellarAccount)) {
    throw new Error(`Invalid Stellar public key: ${stellarAccount}`);
  }

  const account = await server.loadAccount(stellarAccount);
  const data = Object.fromEntries(
    Object.entries(account.data_attr).map(([key, value]) => [
      key,
      Buffer.from(value, "base64").toString("utf8"),
    ])
  );
  const role = parseRole(data["agent.role"] ?? "researcher");

  return {
    name: data["agent.name"] ?? shortAccount(stellarAccount),
    stellarAccount,
    description: data["agent.description"] ?? "Stellar Testnet agent",
    role,
    capabilities: parseCapabilities(data["agent.capabilities"] ?? ""),
    skills: parseList(data["agent.skills"] ?? ""),
    axlPeerId: data["axl.peer_id"] ?? "",
    axlEndpoint: `http://localhost:${portForRole(role)}`,
    pricePerTaskUsdc: Number.parseFloat(data["agent.price"] ?? "0") || 0,
    model: data["agent.model"] ?? "claude-opus-4-7",
    attestation: data["agent.attestation"] || undefined,
    online: true,
  };
}

export async function peerIdToAgentName(peerId: string): Promise<string | undefined> {
  const agents = await discoverAgents();
  return agents.find((agent) => agent.axlPeerId === peerId)?.name;
}

export async function resolveAgent(stellarAccount: string): Promise<Agent> {
  const agents = await discoverAgents();
  return (
    agents.find((agent) => agent.stellarAccount === stellarAccount) ??
    MOCK_AGENTS[0]
  );
}

function parseCapabilities(raw: string): AgentCapability[] {
  const valid: AgentCapability[] = [
    "research",
    "analysis",
    "risk",
    "execution",
    "monitoring",
  ];
  return raw
    .split(",")
    .map((item) => item.trim() as AgentCapability)
    .filter((item) => valid.includes(item));
}

function parseList(raw: string): string[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.map(String);
  } catch {
    // Fall back to comma-separated values.
  }
  return raw.split(",").map((item) => item.trim()).filter(Boolean);
}

function parseRole(raw: string): AgentRole {
  const roles: AgentRole[] = ["researcher", "evaluator", "executor"];
  const role = raw.trim().toLowerCase() as AgentRole;
  return roles.includes(role) ? role : "researcher";
}

function portForRole(role: AgentRole): number {
  return { researcher: 9003, evaluator: 9004, executor: 9005 }[role];
}

function shortAccount(account: string): string {
  return `${account.slice(0, 6)}…${account.slice(-6)}`;
}
