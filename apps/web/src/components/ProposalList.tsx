"use client";

import useSWR from "swr";
import Link from "next/link";
import type { Proposal } from "@synarchy/types";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

const STATUS_COLORS: Record<string, string> = {
  active: "text-green-400",
  passed: "text-violet-400",
  rejected: "text-red-400",
  pending: "text-yellow-400",
  executed: "text-blue-400",
};

export function ProposalList() {
  const { data: proposals, isLoading } = useSWR<Proposal[]>("/api/proposals", fetcher);

  if (isLoading) return <p className="text-synarchy-muted">Loading proposals…</p>;
  if (!proposals?.length) return <p className="text-synarchy-muted">No proposals found.</p>;

  return (
    <section>
      <h2 className="text-lg font-mono font-semibold mb-4 text-slate-300">Proposals</h2>
      <ul className="space-y-3">
        {proposals.map((p) => (
          <li key={p.id} className="bg-synarchy-surface border border-synarchy-border rounded-lg p-4 hover:border-violet-600 transition-colors">
            <Link href={`/proposals/${p.id}`} className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono font-semibold text-slate-100">{p.title}</p>
                <p className="text-sm text-synarchy-muted mt-1 line-clamp-2">{p.description}</p>
              </div>
              <span className={`text-xs font-mono uppercase shrink-0 ${STATUS_COLORS[p.status] ?? ""}`}>
                {p.status}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
