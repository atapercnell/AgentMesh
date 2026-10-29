export const AGENT_MESH = {
  network: "stellar-testnet",
  explorer: "https://stellar.expert/explorer/testnet",
  event: "Stellar Meridian 2026",
  axl: {
    orchestratorPort: 9002,
    researchPort: 9003,
    riskPort: 9004,
    executionPort: 9005,
  },
} as const;

export const PROTOCOL_COLORS = {
  stellar: {
    text: "text-stellar",
    bg: "bg-stellar",
    bgSoft: "bg-stellar-soft",
    border: "border-stellar/40",
    glow: "glow-stellar",
  },
  gensyn: {
    text: "text-gensyn",
    bg: "bg-gensyn",
    bgSoft: "bg-gensyn-soft",
    border: "border-gensyn/40",
    glow: "glow-gensyn",
  },
  settlement: {
    text: "text-settlement",
    bg: "bg-settlement",
    bgSoft: "bg-settlement-soft",
    border: "border-settlement/40",
    glow: "glow-settlement",
  },
} as const;

export type Protocol = keyof typeof PROTOCOL_COLORS;
