import type { FastifyPluginAsync } from "fastify";

export const governanceRoutes: FastifyPluginAsync = async (app) => {
  app.get("/stats", async () => ({
    activeProposals: 3,
    totalVotes: 8420,
    oracleStatus: "online",
    treasuryBalance: "250,000",
  }));

  app.get("/config", async () => ({
    votingPeriodDays: 7,
    quorumPercent: 10,
    approvalThresholdPercent: 51,
    aiOracleWeight: 0.2,
  }));
};
