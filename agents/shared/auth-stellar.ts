import { discoverAgents } from "@/lib/stellar/registry";

export async function isAuthorizedEvaluator(fromPeerId: string): Promise<boolean> {
  try {
    const agents = await discoverAgents();
    const agent = agents.find((candidate) => candidate.axlPeerId === fromPeerId);
    console.log(
      `[auth] peer ${fromPeerId.slice(0, 12)}… → ${agent?.name ?? "none"} role=${agent?.role ?? "none"}`
    );
    return agent?.role === "evaluator";
  } catch (error) {
    console.error(
      "[auth] Stellar registry lookup failed:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}
