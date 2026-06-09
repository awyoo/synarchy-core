"use client";

import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function GovernanceStats() {
  const { data } = useSWR("/api/governance/stats", fetcher);
  const isLoading = data === undefined;

  const stats = [
    { label: "Active Proposals", value: data?.activeProposals },
    { label: "Total Votes Cast", value: data?.totalVotes },
    { label: "AI Oracle Status", value: data?.oracleStatus },
    { label: "Treasury (XLM)", value: data?.treasuryBalance },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
      {stats.map((s) => (
        <div
          key={s.label}
          className="bg-synarchy-surface border border-synarchy-border rounded-lg p-4"
        >
          <p className="text-xs text-synarchy-muted uppercase tracking-wider">
            {s.label}
          </p>
          {isLoading ? (
            <div className="mt-2 h-8 w-20 animate-pulse rounded bg-synarchy-border" />
          ) : (
            <p className="text-2xl font-mono font-bold text-violet-400 mt-1">
              {s.value}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
