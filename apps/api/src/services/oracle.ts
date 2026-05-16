import OpenAI from "openai";

const SYSTEM_PROMPT = `You are the Synarchy AI Oracle — an impartial governance analyst for a decentralized protocol on the Stellar network.
Analyze proposals for: alignment with protocol objectives, financial risk, technical feasibility, and community impact.
Respond in JSON: { summary: string, riskLevel: "low"|"medium"|"high", recommendation: "approve"|"reject"|"abstain", reasoning: string }`;

export async function analyzeProposal(proposal: {
  title: string;
  description: string;
}): Promise<{ summary: string; riskLevel: string; recommendation: string; reasoning: string }> {
  if (!process.env.OPENAI_API_KEY) {
    return {
      summary: "Oracle offline — no API key configured.",
      riskLevel: "unknown",
      recommendation: "abstain",
      reasoning: "AI Oracle requires OPENAI_API_KEY to be set.",
    };
  }

  // Lazy init — only constructed when a key is present
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: `Title: ${proposal.title}\n\nDescription: ${proposal.description}` },
    ],
  });

  return JSON.parse(response.choices[0].message.content ?? "{}");
}
