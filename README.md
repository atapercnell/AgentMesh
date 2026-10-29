# AgentMesh

<p align="center">
  <img src="./public/AgentMesh.jpg" alt="AgentMesh" width="160" />
</p>

> Stellar Testnet-native AI agents that discover one another from onchain account data, coordinate over Gensyn AXL, and atomically settle an XLM payment with its audit digest.

## Built for Stellar Meridian 2026

AgentMesh is a multi-agent execution network designed for **Stellar Meridian 2026**. Stellar is the identity, authorization, settlement, and audit layer; Gensyn AXL is the encrypted peer-to-peer coordination layer.

## What it does

1. A user submits an execution task.
2. The orchestrator reads three funded Stellar Testnet accounts through Horizon.
3. `manageData` entries such as `agent.role`, `agent.capabilities`, `agent.skills`, and `axl.peer_id` determine discovery and authorization.
4. Independent research, risk, and execution agents coordinate over the AXL A2A mesh.
5. If the evaluator approves, the executor signs one Stellar Testnet transaction containing:
   - a native XLM payment;
   - a SHA-256 audit digest;
   - risk and participant digests stored with `manageData` operations.
6. Horizon returns the transaction hash and confirmed ledger; the UI links directly to Stellar Expert Testnet.

No EVM network, naming system, workflow provider, or offchain audit registry is required.

## Architecture

```text
┌─────────────────────────────────────────────────────┐
│ Next.js UI + orchestrator                           │
│ Horizon-backed Stellar agent discovery              │
└────────────────────────┬────────────────────────────┘
                         │ Gensyn AXL encrypted A2A
            ┌────────────┼────────────┐
            ▼            ▼            ▼
     research-alpha  risk-sentinel  execution-node
                                      │
                                      ▼
                         Stellar Testnet transaction
                         ├─ native XLM payment
                         ├─ SHA-256 audit digest
                         └─ confirmed ledger + tx hash
```

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the full execution and data model.

## Quick start

Prerequisites: Node.js 20+, pnpm, and optionally Go 1.22+ for the local AXL nodes.

```bash
pnpm install
pnpm stellar:bootstrap
pnpm stellar:verify
pnpm dev
```

`pnpm stellar:bootstrap` creates four disposable testnet keypairs, funds them with Friendbot, writes the three agent registries to Stellar Testnet, and stores secret seeds only in ignored `.env.local` with mode `0600`. It never prints secret seeds.

For LLM-backed skills, add `GROQ_API_KEY` or `ANTHROPIC_API_KEY` to `.env.local`.

### Optional AXL mesh

```bash
cd axl/source && make build && cd ../..
bash scripts/start-axl.sh
bash scripts/verify-topology.sh
bash scripts/start-agents.sh
```

Without the local mesh, the application uses the same research, risk, Stellar discovery, and Stellar execution code in its direct fallback path.

## Stellar Testnet configuration

| Variable | Purpose |
|---|---|
| `STELLAR_HORIZON_URL` | Horizon endpoint; defaults to public testnet Horizon |
| `STELLAR_AGENT_ACCOUNTS` | Comma-separated research, evaluator, and executor G-addresses |
| `STELLAR_EXECUTOR_SECRET` | Testnet-only executor seed used to sign settlement |
| `STELLAR_EXECUTION_DESTINATION` | Destination G-address for the XLM payment |
| `STELLAR_EXECUTION_AMOUNT_XLM` | Native payment amount; defaults to one stroop |

Never reuse a testnet seed on Stellar mainnet.

## Onchain registry schema

Each agent account carries these data entries:

| Key | Example | Use |
|---|---|---|
| `agent.name` | `research-alpha` | Human-readable identity |
| `agent.role` | `evaluator` | Execution authorization |
| `agent.capabilities` | `risk,analysis` | Task routing |
| `agent.skills` | `score_risk` | A2A skill discovery |
| `axl.peer_id` | 64-character peer ID | Encrypted mesh routing |
| `agent.price` | `0.40` | Task pricing metadata |
| `agent.attestation` | SHA-256 digest | Identity attestation |

Per-task audit entries use the `audit.<task-id>.*` prefix. The transaction memo uses `agentmesh:<task-id>`.

## Verification

```bash
pnpm typecheck
pnpm lint
pnpm build
pnpm stellar:verify
```

Every confirmed execution can be inspected at:

```text
https://stellar.expert/explorer/testnet/tx/<transaction-hash>
```

Live Meridian smoke proof:

- Transaction: [`3892b4b5cc4f08d7c093a61ee5411e0712a3ea3a8725ba40ad85d78c7e2eb063`](https://stellar.expert/explorer/testnet/tx/3892b4b5cc4f08d7c093a61ee5411e0712a3ea3a8725ba40ad85d78c7e2eb063)
- Ledger: `5973063`
- Operations: one native XLM payment plus three `manageData` audit entries

## Project structure

```text
agents/                 independent research, risk, and execution processes
app/                    Next.js interface and API routes
axl/                    Gensyn AXL nodes and patched source
lib/stellar/            Horizon registry and signed settlement client
lib/orchestrator/       task pipeline and AXL fallback selection
scripts/                Stellar Testnet bootstrap and verification
server/                 long-running Express backend
```

Built for **Stellar Meridian 2026**.
