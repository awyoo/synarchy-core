# Security Policy

Synarchy coordinates governance, voting, treasury execution, and AI-assisted
recommendations on Stellar. Please report suspected vulnerabilities privately so
maintainers can investigate before public disclosure.

## In Scope

Security reports are welcome for:

- Soroban governance contracts, including proposal lifecycle and recommendation
  storage.
- Soroban voting contracts, including vote casting, vote weighting, quorum, and
  tally logic.
- Soroban treasury contracts, including allocation queueing and execution.
- The Fastify API oracle bridge that reads proposal data, calls OpenAI, and
  writes recommendations back on-chain.
- Frontend wallet integration, transaction construction, and signing flows in
  the governance dashboard.
- Shared SDK, types, and configuration that affect contract calls or security
  assumptions.

## Out of Scope

The following are outside this project's vulnerability program:

- Vulnerabilities in the Stellar network, Stellar Core, Horizon, Soroban RPC, or
  wallet providers themselves.
- Vulnerabilities in OpenAI APIs or models outside Synarchy's integration code.
- Social engineering, spam, phishing, or physical attacks.
- Denial-of-service tests against public infrastructure without prior approval.
- Issues that require leaked private keys, compromised maintainer accounts, or
  unsafe local configuration not shipped by this repository.

## Reporting a Vulnerability

Use GitHub private vulnerability reporting for this repository:

1. Open the repository's **Security** tab.
2. Select **Report a vulnerability**.
3. Include affected components, reproduction steps, expected impact, and any
   proof-of-concept code or transaction data.

If private vulnerability reporting is unavailable, open a public issue without
exploit details and ask maintainers to enable a private channel.

Please do not include private keys, seed phrases, production secrets, or live
user data in a report.

## Response Timeline

Maintainers aim to:

- Acknowledge new vulnerability reports within 48 hours.
- Provide an initial assessment and severity estimate within 5 business days.
- Patch or mitigate critical contract vulnerabilities within 14 days when a
  practical fix is available.
- Coordinate disclosure timing with the reporter after a fix or mitigation is
  released.

Complex issues may require more time, especially when contract upgrades,
governance coordination, or migration steps are needed.

## Safe Harbor

Good-faith security research is welcome when it:

- Uses local deployments, testnet deployments, or accounts controlled by the
  researcher.
- Avoids accessing, modifying, or deleting data that does not belong to the
  researcher.
- Avoids disrupting production services, public RPC providers, or other users.
- Reports findings promptly and privately.

## Acknowledgment and Bounties

Synarchy does not currently operate a standing paid bug bounty program. Reports
that improve user or treasury safety may be acknowledged in release notes or a
security advisory when the reporter wants public credit.

Any bounty, grant, or reward must be agreed to by maintainers before work begins
or before disclosure expectations change.
