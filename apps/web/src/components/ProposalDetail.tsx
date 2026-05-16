"use client";

import useSWR from "swr";
import type { Proposal } from "@synarchy/types";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function ProposalDetail({ id }: { id: string }) {
  const { data: proposal, isLoading } = useSWR<Proposal>(`/api/proposals/${id}`, fetcher);

  if (isLoading) return <p className="text-synarchy-muted">Loading…</p>;
  if (!proposal) return <p className="text-red-400">Proposal not found.</p>;

  return (
    <article className="max-w-2xl">
      <h1 className="text-2xl font-mono font-bold text-violet-400 mb-2">{proposal.title}</h1>
      <p className="text-synarchy-muted text-sm mb-6">Proposed by {proposal.proposer}</p>
      <p className="text-slate-300 mb-8">{proposal.description}</p>

      {proposal.aiAnalysis && (
        <div className="bg-synarchy-surface border border-violet-800 rounded-lg p-4 mb-8">
          <p className="text-xs text-violet-400 uppercase tracking-wider mb-2">AI Oracle Analysis</p>
          <p className="text-slate-300 text-sm">{proposal.aiAnalysis}</p>
        </div>
      )}

      <div className="flex gap-4">
        <button className="px-6 py-2 bg-violet-700 hover:bg-violet-600 rounded font-mono text-sm transition-colors">
          Vote For
        </button>
        <button className="px-6 py-2 border border-synarchy-border hover:border-red-600 rounded font-mono text-sm transition-colors">
          Vote Against
        </button>
      </div>
    </article>
  );
}
