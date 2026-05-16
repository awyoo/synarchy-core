import Fastify from "fastify";
import cors from "@fastify/cors";
import { proposalRoutes } from "./routes/proposals.js";
import { governanceRoutes } from "./routes/governance.js";
import { oracleRoutes } from "./routes/oracle.js";

const app = Fastify({ logger: true });

await app.register(cors, { origin: true });
await app.register(proposalRoutes, { prefix: "/api/proposals" });
await app.register(governanceRoutes, { prefix: "/api/governance" });
await app.register(oracleRoutes, { prefix: "/api/oracle" });

app.get("/health", async () => ({ status: "ok", protocol: "synarchy" }));

const port = Number(process.env.PORT ?? 3001);

try {
  await app.listen({ port, host: "0.0.0.0" });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
