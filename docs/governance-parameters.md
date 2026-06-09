# Governance Parameters

Synarchy exposes governance defaults in `packages/config/src/index.ts` and stores
the deploy-time governance parameters in the Soroban governance contract. This
document explains what each parameter means, how it affects on-chain behavior,
and where the current implementation has intentionally documented gaps.

## Defaults

| Parameter | Default | Source |
| --- | --- | --- |
| `voting_period_secs` | 604,800 seconds / 7 days | Derived from `GOVERNANCE_DEFAULTS.VOTING_PERIOD_DAYS` |
| `quorum_bps` | 1,000 basis points / 10% | `GOVERNANCE_DEFAULTS.QUORUM_BPS` |
| `approval_bps` | 5,100 basis points / 51% | `GOVERNANCE_DEFAULTS.APPROVAL_BPS` |
| `ai_oracle_weight` | 0.2 / 20% advisory | `GOVERNANCE_DEFAULTS.AI_ORACLE_WEIGHT` |

The root README shows these defaults in contributor-friendly terms. The contract
stores only `voting_period_secs`, `quorum_bps`, and `approval_bps`; the AI oracle
weight is an off-chain policy value used by clients and API responses.

## `voting_period_secs`

`voting_period_secs` is stored as `DataKey::VotingPeriod` during
`governance.initialize(...)`.

When a proposal is submitted, the governance contract sets:

```text
voting_end = env.ledger().timestamp() + voting_period_secs
```

Soroban ledger timestamps are Unix timestamps in seconds. This means the voting
window is measured in ledger time, not wall-clock timers in the web app or API.
For the default 7-day period, deployments should pass `604800`.

On-chain effect:

- New proposals start with `status = Active`.
- Votes are rejected once `env.ledger().timestamp() > voting_end`.
- Finalization is rejected until `env.ledger().timestamp() >= voting_end`.

## `quorum_bps`

`quorum_bps` is stored as `DataKey::QuorumBps` during initialization. The
configuration name and README default describe the intended policy as a quorum
percentage, where `1000` basis points means 10%.

Current on-chain behavior is narrower: `finalize()` calculates:

```text
total = votes_for + votes_against
passed = total > 0 && ... && total >= quorum_bps
```

The contract does not currently read token total supply while finalizing, so the
stored value acts as a minimum absolute vote-weight threshold rather than a true
percentage of supply. Vote weight comes from the voting contract, which reads the
voter's token `balance` when `cast_vote(...)` is called.

What counts toward quorum today:

- `votes_for` counts toward `total`.
- `votes_against` counts toward `total`.
- Abstentions are not recorded as vote weight in the current voting contract.
- AI oracle recommendations do not add vote weight.

If the intended 10% supply quorum is implemented later, `finalize()` should
compare total recorded vote weight against total token supply multiplied by
`quorum_bps / 10000`.

## `approval_bps`

`approval_bps` is stored as `DataKey::ApprovalBps` during initialization. It is a
basis-point threshold over the votes that were actually cast.

Current on-chain behavior:

```text
approval_ratio = votes_for * 10000 / (votes_for + votes_against)
passed = approval_ratio >= approval_bps
```

With the default `5100`, a proposal needs at least 51% support among recorded
votes and must also satisfy the quorum check. Because integer division truncates,
borderline proposals should be tested with exact vote weights when changing
governance math.

What affects approval:

- Only `votes_for` and `votes_against` are included.
- A proposal with zero total votes cannot pass.
- The AI recommendation is stored on the proposal, but it is not included in the
  approval calculation.

## `ai_oracle_weight`

`ai_oracle_weight` is an off-chain advisory default exposed in
`packages/config/src/index.ts` and the API `/governance/config` response. The
governance contract stores an `ai_recommendation` symbol on each proposal, but
does not enforce a numeric oracle weight during `finalize()`.

Current on-chain behavior:

- `set_ai_recommendation(...)` is admin-gated and records `approve`, `reject`, or
  `abstain` style symbols on a proposal.
- `finalize()` ignores `ai_recommendation` and tallies only recorded votes.
- Clients may display the 20% advisory weight, but they should not claim it is a
  binding on-chain vote unless contract logic changes.

## Changing Parameters

The current governance contract accepts `voting_period_secs`, `quorum_bps`, and
`approval_bps` only during `initialize(...)`. There are no setter entrypoints in
the deployed contract interface shown in this repository.

To change these values for a deployment:

1. Choose the intended defaults in `packages/config/src/index.ts`.
2. Pass matching values when initializing a new governance contract deployment.
3. Update API and frontend defaults so the UI reflects the deployed contract.
4. Document any difference between off-chain display policy and on-chain
   finalization behavior.
