import type { FastifyPluginAsync } from "fastify";
import type { Proposal } from "@synarchy/types";

// In production these come from on-chain contract state via the SDK
const MOCK_PROPOSALS: Proposal[] = [
  {
    id: "1",
    title: "Allocate 10,000 XLM to AI Oracle Infrastructure",
    description:
      "Fund the decentralized AI oracle network that provides governance analysis.",
    proposer: "GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
    status: "active",
    votesFor: 1200,
    votesAgainst: 340,
    createdAt: new Date().toISOString(),
    aiAnalysis:
      "High alignment with protocol objectives. Risk: moderate. Recommendation: approve.",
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
      const trimmedTitle = title?.trim();
      const trimmedDescription = description?.trim();
      const trimmedProposer = proposer?.trim();

      if (!trimmedTitle || !trimmedDescription || !trimmedProposer) {
        return reply
          .status(400)
          .send({ error: "title, description, and proposer are required" });
      }

      if (trimmedTitle.length > 120) {
        return reply
          .status(400)
          .send({ error: "title must be 120 characters or fewer" });
      }

      if (trimmedDescription.length > 5000) {
        return reply
          .status(400)
          .send({ error: "description must be 5000 characters or fewer" });
      }

      const proposal: Proposal = {
        id: String(Date.now()),
        title: trimmedTitle,
        description: trimmedDescription,
        proposer: trimmedProposer,
        status: "pending",
        votesFor: 0,
        votesAgainst: 0,
        createdAt: new Date().toISOString(),
      };
      MOCK_PROPOSALS.push(proposal);
      return reply.status(201).send(proposal);
    },
  );
};
