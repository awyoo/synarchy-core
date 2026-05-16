import type { FastifyPluginAsync } from "fastify";
import type { Proposal } from "@synarchy/types";

// In production these come from on-chain contract state via the SDK
const MOCK_PROPOSALS: Proposal[] = [
  {
    id: "1",
    title: "Allocate 10,000 XLM to AI Oracle Infrastructure",
    description: "Fund the decentralized AI oracle network that provides governance analysis.",
    proposer: "GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
    status: "active",
    votesFor: 1200,
    votesAgainst: 340,
    createdAt: new Date().toISOString(),
    aiAnalysis: "High alignment with protocol objectives. Risk: moderate. Recommendation: approve.",
  },
];

export const proposalRoutes: FastifyPluginAsync = async (app) => {
  app.get("/", async () => MOCK_PROPOSALS);

  app.get<{ Params: { id: string } }>("/:id", async (req, reply) => {
    const proposal = MOCK_PROPOSALS.find((p) => p.id === req.params.id);
    if (!proposal) return reply.status(404).send({ error: "Not found" });
    return proposal;
  });

  app.post<{ Body: Pick<Proposal, "title" | "description" | "proposer"> }>(
    "/",
    async (req, reply) => {
      const { title, description, proposer } = req.body ?? {};

      if (!title?.trim() || !description?.trim() || !proposer?.trim()) {
        return reply.status(400).send({ error: "title, description, and proposer are required" });
      }

      const proposal: Proposal = {
        id: String(Date.now()),
        title: title.trim(),
        description: description.trim(),
        proposer: proposer.trim(),
        status: "pending",
        votesFor: 0,
        votesAgainst: 0,
        createdAt: new Date().toISOString(),
      };
      MOCK_PROPOSALS.push(proposal);
      return reply.status(201).send(proposal);
    }
  );
};
