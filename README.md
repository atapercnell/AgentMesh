# AgentMesh

<img align="right" src="./public/AgentMesh.jpg" alt="AgentMesh logo" width="124" />

**AgentMesh is a multi-agent payment workflow on Stellar Testnet.** Submit a task in plain English and three specialized agents take it from research to a go/no-go decision. If the evaluator approves, the executor sends a real testnet XLM payment and records an audit digest in the same signed transaction. The dashboard shows the evaluation as it happens and links to the confirmed transaction.

Built for **Stellar Meridian 2026**, AgentMesh uses Stellar account data as the agent registry and the Stellar ledger as the payment record. The repository also includes a **Gensyn AXL** demo for encrypted peer-to-peer messaging between independent agent processes.

[Quick start](#quick-start) · [Confirmed testnet transaction](#confirmed-testnet-transaction) · [Architecture](#architecture) · [AXL mesh demo](#axl-mesh-demo)

## Why AgentMesh?

An AI workflow can say it approved and sent a payment. An operator still needs to know which agents took part, what the evaluator decided, and whether the payment actually reached the ledger. AgentMesh brings those answers together in one task view. Stellar provides the agent roles and a public receipt where the payment and audit entries can be inspected together.

## From task to transaction

| Step | What happens |
| --- | --- |
| Discover | The orchestrator reads the configured Stellar accounts through Horizon and selects the researcher, evaluator, and executor by their registered roles. |
| Research | `research-alpha` turns the prompt into structured findings with `analyze_token`. |
| Evaluate | `risk-sentinel` scores the findings with `score_risk` and returns an approval or rejection with a rationale. A rejection ends the task without a payment. |
| Settle | On approval, the executor signs and submits a native XLM payment with three audit operations in the same transaction. |
| Inspect | The task page streams events and displays the transaction hash, confirmed ledger, and explorer link when settlement succeeds. |

The prompt guides research. The server configuration sets the payment amount and destination.

## Confirmed testnet transaction

The Meridian smoke test sent **0.0000001 XLM** (one stroop) in Stellar Testnet ledger **5973063**. The confirmed transaction contains a native payment and three `manageData` operations.

| Operation | Onchain record |
| --- | --- |
| Native XLM payment | `0.0000001 XLM` |
| Execution digest | `audit.meridiansmok.sha256` |
| Risk decision and score | `audit.meridiansmok.risk` |
| Participant digest | `audit.meridiansmok.agents` |

The memo `agentmesh:meridiansmok` links the receipt to the smoke task. Stellar commits all four operations atomically, so the payment and its audit entries share one transaction hash. The ledger stores the risk decision and score, a SHA-256 digest of the execution payload, and a separate digest of the participant list.

[Inspect the confirmed transaction on Stellar Expert](https://stellar.expert/explorer/testnet/tx/3892b4b5cc4f08d7c093a61ee5411e0712a3ea3a8725ba40ad85d78c7e2eb063) · [Read the four operations from Horizon](https://horizon-testnet.stellar.org/transactions/3892b4b5cc4f08d7c093a61ee5411e0712a3ea3a8725ba40ad85d78c7e2eb063/operations)

## Quick start

You'll need Node.js **22.12+**, pnpm, and a Groq or Anthropic API key to run the research and evaluation skills.

```bash
pnpm install
pnpm stellar:bootstrap
pnpm stellar:verify
```

Bootstrap creates or reuses four disposable Testnet accounts, funds missing accounts through Friendbot, and writes the three agent profiles to Stellar. It saves the testnet seeds in the ignored `.env.local` file. Add `GROQ_API_KEY` or `ANTHROPIC_API_KEY` to that file. If both are set, AgentMesh selects Groq.

Start the backend and web app together from the repository root.

```bash
pnpm dev:stack
```

To run them in separate terminals, use `pnpm server:dev` for Express and `pnpm dev` for Next.js.

Open the [local dashboard](http://localhost:3000/dashboard), select **Execution Request**, and submit a task.

- **Title** · Evaluate a one-stroop XLM transfer
- **Prompt** · Evaluate whether to approve the configured one-stroop XLM payment on Stellar Testnet. Summarize the relevant risks and explain the decision.

On the task page, follow discovery, research, and evaluation. An approved task shows the transaction and audit record once Horizon confirms settlement. The backend health endpoint is [localhost:4000/health](http://localhost:4000/health).

## Architecture

```mermaid
flowchart LR
    UI["Next.js dashboard"] <-->|"Task API and live events"| API["Express orchestrator"]
    API -->|"Read agent roles"| H["Stellar Horizon"]
    API --> R["research-alpha"]
    R --> E["risk-sentinel"]
    E -->|"Approved"| X["Stellar settlement client"]
    E -->|"Rejected"| Stop["End task"]
    X -->|"One signed transaction"| H
    H --> L["Stellar Testnet ledger"]
```

The dashboard sends task requests to Express, which invokes the skills directly and streams events back over Server-Sent Events. Task history lives in backend memory and clears on restart. Confirmed transactions are available separately on the Testnet ledger.

### Stellar agent registry

The registry resolves the G-addresses in `STELLAR_AGENT_ACCOUNTS` through Horizon and reads their `manageData` entries.

| Account data key | Used for |
| --- | --- |
| `agent.name` | Human-readable agent name |
| `agent.role` | Researcher, evaluator, or executor selection |
| `agent.capabilities` and `agent.skills` | Advertised capabilities and skill names |
| `axl.peer_id` | Mapping a Stellar account to a peer in the AXL mesh |

### AXL mesh demo

The separate mesh demo runs four AXL nodes for the orchestrator and the three agent processes. It uses the registered peer IDs to address agents over encrypted A2A transport. The dashboard quick start uses the Express pipeline shown above.

With Go **1.25.5** (or automatic Go toolchain downloads enabled) and Make installed, build and start the mesh from the project root.

```bash
make -C axl/source build
pnpm axl:start
pnpm axl:verify
pnpm agents:all
```

The topology check covers AXL nodes on ports `9002`–`9005`. The three agents listen for forwarded A2A requests on ports `8003`–`8005`.

## Configuration

| Variable | Purpose |
| --- | --- |
| `STELLAR_AGENT_ACCOUNTS` | Comma-separated Testnet G-addresses for the three agent accounts |
| `STELLAR_EXECUTOR_SECRET` | Server-side Testnet seed that signs the payment and audit transaction |
| `STELLAR_EXECUTION_DESTINATION` | Recipient G-address, set to the orchestrator account by bootstrap |
| `STELLAR_EXECUTION_AMOUNT_XLM` | Payment amount, defaulting to `0.0000001` |
| `STELLAR_HORIZON_URL` | Horizon endpoint, defaulting to public Stellar Testnet |
| `GROQ_API_KEY` or `ANTHROPIC_API_KEY` | LLM provider credentials for research and evaluation |
| `BACKEND_URL` | Express base URL used by Next.js, defaulting to `http://localhost:4000` |

See [.env.example](./.env.example) for the full environment template. Settlement is configured for Stellar Testnet.

## Development

```bash
pnpm typecheck
pnpm lint
pnpm build
```

| Path | Contents |
| --- | --- |
| [`app/`](./app) | Next.js dashboard, agent directory, and task views |
| [`server/`](./server) | Express workflow, task API, and event stream |
| [`agents/`](./agents) | Research, risk, and execution skills and A2A processes |
| [`lib/stellar/`](./lib/stellar) | Horizon-backed registry and signed settlement client |
| [`axl/`](./axl) | AXL source and local mesh configuration |
| [`scripts/`](./scripts) | Testnet bootstrap, identity verification, and mesh scripts |

[Architecture notes](./ARCHITECTURE.md) · [Stellar Testnet runbook](./STELLAR_TESTNET.md) · [AXL transport docs](./axl/source/README.md)
