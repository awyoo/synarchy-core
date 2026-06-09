# Contributing to Synarchy

Thank you for helping improve Synarchy, an AI-augmented governance protocol on
Stellar. This guide covers local setup, branch naming, commit style, and pull
request expectations for the monorepo.

## Prerequisites

- Node.js 20 or newer
- pnpm 9 or newer
- Rust with `cargo`
- The `wasm32-unknown-unknown` Rust target
- Stellar CLI for Soroban contract workflows

Install the Rust target with:

```bash
rustup target add wasm32-unknown-unknown
```

## Local Setup

Clone the repository and install workspace dependencies:

```bash
git clone https://github.com/Synarchy-Labs/synarchy-core.git
cd synarchy-core
pnpm install
```

Copy the API environment example before running the stack locally:

```bash
cp apps/api/.env.example apps/api/.env
```

Fill in the API values used by the backend:

```text
STELLAR_NETWORK=testnet
OPENAI_API_KEY=sk-...
GOVERNANCE_CONTRACT_ID=C...
VOTING_CONTRACT_ID=C...
TREASURY_CONTRACT_ID=C...
```

## Running the Full Stack

Start the web app and API through Turborepo:

```bash
pnpm dev
```

The web app runs from `apps/web` and the API runs from `apps/api`. Package-level
commands are also available when you need to focus on one surface:

```bash
pnpm --filter @synarchy/web dev
pnpm --filter @synarchy/api dev
```

## Contracts

Build the Soroban contracts from the contracts workspace:

```bash
cd contracts
cargo build --target wasm32-unknown-unknown --release
```

Run contract-specific tests from the relevant contract crate when changing
contract logic.

## Branch Naming

Use short branch names with one of these prefixes:

- `feat/` for new features
- `fix/` for bug fixes
- `docs/` for documentation-only changes
- `test/` for test-only changes
- `chore/` for tooling and maintenance

Examples:

```text
feat/proposal-comments
fix/oracle-symbol-validation
docs/contributing-guide
```

## Commit Messages

Use Conventional Commits:

```text
type(scope): summary
```

Common types include `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, and
`ci`. Keep the summary imperative and focused, for example:

```text
docs: add contributor guide
feat(web): show voting end time
fix(api): validate proposal title length
```

## Pull Request Checklist

Before opening a pull request, run the checks that match your change:

- `pnpm lint` for TypeScript and framework lint checks
- `pnpm test` for workspace tests
- `pnpm build` for package and app builds
- `cargo build --target wasm32-unknown-unknown --release` from `contracts/` when
  contract code changes
- Focused contract tests when changing a Soroban crate
- Documentation updates when public behavior, setup, or contributor workflow
  changes

In the pull request description, include:

- A short summary of what changed
- The issue number it closes, when applicable
- The commands you ran for verification
- Any known follow-up work or local limitations

## Review Expectations

Keep pull requests small and focused. Separate unrelated frontend, API, SDK, and
contract changes when possible so reviewers can evaluate risk by surface.

If a change crosses multiple packages, explain the dependency path clearly in
the PR summary.
