import type { FastifyPluginAsync } from "fastify";
import { analyzeProposal } from "../services/oracle.js";

export const oracleRoutes: FastifyPluginAsync = async (app) => {
  app.post<{ Body: { proposalId: string; title: string; description: string } }>(
    "/analyze",
    async (req, reply) => {
      const { proposalId, title, description } = req.body;
      if (!proposalId || !title || !description) {
        return reply.status(400).send({ error: "proposalId, title, description required" });
      }
      const analysis = await analyzeProposal({ title, description });
      return { proposalId, analysis };
    }
  );
};
