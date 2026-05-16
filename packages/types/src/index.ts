export type ProposalStatus = "pending" | "active" | "passed" | "rejected" | "executed";

export type AiRecommendation = "approve" | "reject" | "abstain";

export interface Proposal {
  id: string;
  title: string;
  description: string;
  proposer: string; // Stellar address
  status: ProposalStatus;
  votesFor: number;
  votesAgainst: number;
  createdAt: string;
  votingEnd?: string;
  aiAnalysis?: string;
  aiRecommendation?: AiRecommendation;
  treasuryRequest?: TreasuryRequest;
}

export interface TreasuryRequest {
  amount: string; // XLM
  recipient: string;
  description: string;
}

export interface GovernanceStats {
  activeProposals: number;
  totalVotes: number;
  oracleStatus: "online" | "offline" | "degraded";
  treasuryBalance: string;
}

export interface GovernanceConfig {
  votingPeriodDays: number;
  quorumPercent: number;
  approvalThresholdPercent: number;
  aiOracleWeight: number;
}

export interface OracleAnalysis {
  summary: string;
  riskLevel: "low" | "medium" | "high" | "unknown";
  recommendation: AiRecommendation;
  reasoning: string;
}

export interface VotePayload {
  proposalId: string;
  voter: string;
  support: boolean;
  signature: string;
}
