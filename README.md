# Synarchy

**Synthetic Governance Protocol** — AI-augmented collective governance on the Stellar network.

> A Synarchy is a system where everyone rules together. Synarchy makes that machine-legible.

---

## Architecture

```
synarchy-core/
├── apps/
│   ├── web/          # Next.js governance dashboard
│   └── api/          # Fastify governance engine + AI oracle bridge
├── contracts/
│   ├── governance/   # Soroban — proposal lifecycle, AI recommendation storage
│   ├── voting/       # Soroban — token-weighted vote casting
│   └── treasury/     # Soroban — fund allocation execution
└── packages/
    ├── types/        # Shared TypeScript types
    ├── sdk/          # Stellar/Soroban client wrapper
    └── config/       # Shared constants and governance defaults
```

## Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14, Tailwind CSS, SWR |
| Backend | Node.js, Fastify, OpenAI |
| Smart Contracts | Rust, Soroban SDK (Stellar) |
| Blockchain | Stellar (Testnet / Mainnet) |
| Monorepo | pnpm workspaces, Turborepo |

## How It Works

1. **Proposal** — Any token holder submits a governance proposal on-chain via the `governance` contract.
2. **AI Oracle** — The backend calls OpenAI to analyze the proposal and writes a recommendation (`approve` / `reject` / `abstain`) back to the contract.
3. **Voting** — Token holders cast votes through the `voting` contract; weight is proportional to token balance.
4. **Finalization** — After the voting period, `governance.finalize()` tallies votes against quorum and approval thresholds.
5. **Execution** — Passed proposals with treasury requests trigger `treasury.queue_allocation()` → `execute_allocation()`.

## Getting Started

### Prerequisites
- Node.js ≥ 20, pnpm ≥ 9
- Rust + `cargo` with `wasm32-unknown-unknown` target
- Stellar CLI (`stellar`)

### Install

```bash
pnpm install
```

### Develop

```bash
pnpm dev          # starts web (3000) + api (3001) concurrently
```

### Build Contracts

```bash
cd contracts
cargo build --target wasm32-unknown-unknown --release
```

### Environment

Copy `apps/api/.env.example` to `apps/api/.env` and fill in:

```
STELLAR_NETWORK=testnet
OPENAI_API_KEY=sk-...
GOVERNANCE_CONTRACT_ID=C...
VOTING_CONTRACT_ID=C...
TREASURY_CONTRACT_ID=C...
```

## Governance Parameters (defaults)

| Parameter | Value |
|---|---|
| Voting period | 7 days |
| Quorum | 10% of supply |
| Approval threshold | 51% |
| AI oracle weight | 20% advisory |

See [Governance Parameters](./docs/governance-parameters.md) for the on-chain
effect of each setting and the current advisory-only AI oracle behavior.
