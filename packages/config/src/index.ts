export const SYNARCHY_VERSION = "0.1.0";

export const STELLAR = {
  TESTNET_HORIZON: "https://horizon-testnet.stellar.org",
  MAINNET_HORIZON: "https://horizon.stellar.org",
  TESTNET_RPC: "https://soroban-testnet.stellar.org",
  MAINNET_RPC: "https://soroban.stellar.org",
} as const;

export const GOVERNANCE_DEFAULTS = {
  VOTING_PERIOD_DAYS: 7,
  QUORUM_BPS: 1000,       // 10%
  APPROVAL_BPS: 5100,     // 51%
  AI_ORACLE_WEIGHT: 0.2,  // 20% weight on AI recommendation
} as const;

export const API_ROUTES = {
  PROPOSALS: "/api/proposals",
  GOVERNANCE_STATS: "/api/governance/stats",
  GOVERNANCE_CONFIG: "/api/governance/config",
  ORACLE_ANALYZE: "/api/oracle/analyze",
} as const;
