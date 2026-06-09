"use client";

import useSWR from "swr";
import Link from "next/link";
import type { Proposal } from "@synarchy/types";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function ProposalDetail({ id }: { id: string }) {
  const {
    data: proposal,
    isLoading,
    error,
  } = useSWR<Proposal>(`/api/proposals/${id}`, fetcher);

  if (isLoading) return <p className="text-synarchy-muted">Loading…</p>;
  if (error || !proposal)
    return <p className="text-red-400">Proposal not found.</p>;

  const votingClosed = proposal.status !== "active";
  const votingEnd = proposal.votingEnd
    ? new Intl.DateTimeFormat(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(proposal.votingEnd))
    : null;

  return (
    <article className="max-w-2xl">
      <Link
        href="/"
        className="text-xs text-synarchy-muted hover:text-violet-400 mb-6 inline-block transition-colors"
      >
        ← Back to proposals
      </Link>

      <h1 className="text-2xl font-mono font-bold text-violet-400 mb-2">
        {proposal.title}
      </h1>
      <div className="text-synarchy-muted text-sm mb-6">
        <p>Proposed by {proposal.proposer}</p>
        {votingEnd && <p className="mt-1">Voting ends: {votingEnd}</p>}
      </div>
      <p className="text-slate-300 mb-8">{proposal.description}</p>

      {proposal.aiAnalysis && (
        <div className="bg-synarchy-surface border border-violet-800 rounded-lg p-4 mb-8">
          <p className="text-xs text-violet-400 uppercase tracking-wider mb-2">
            AI Oracle Analysis
          </p>
          <p className="text-slate-300 text-sm">{proposal.aiAnalysis}</p>
        </div>
      )}

      <div className="flex gap-4">
        <button
          disabled={votingClosed}
          aria-label="Vote in favour of this proposal"
          className="px-6 py-2 bg-violet-700 hover:bg-violet-600 disabled:opacity-40 disabled:cursor-not-allowed rounded font-mono text-sm transition-colors"
        >
          Vote For
        </button>
        <button
          disabled={votingClosed}
          aria-label="Vote against this proposal"
          className="px-6 py-2 border border-synarchy-border hover:border-red-600 disabled:opacity-40 disabled:cursor-not-allowed rounded font-mono text-sm transition-colors"
        >
          Vote Against
        </button>
        {votingClosed && (
          <span className="self-center text-xs text-synarchy-muted font-mono">
            Voting closed
          </span>
        )}
      </div>
    </article>
  );
}
