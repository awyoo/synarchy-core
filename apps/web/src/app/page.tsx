import { ProposalList } from "@/components/ProposalList";
import { GovernanceStats } from "@/components/GovernanceStats";

export default function Home() {
  return (
    <main className="min-h-screen bg-synarchy-bg text-slate-200 p-8">
      <header className="mb-10">
        <h1 className="text-3xl font-mono font-bold text-violet-400 tracking-widest uppercase">
          Synarchy
        </h1>
        <p className="text-synarchy-muted text-sm mt-1">
          Synthetic Governance Protocol · Stellar Network
        </p>
      </header>
      <GovernanceStats />
      <ProposalList />
    </main>
  );
}
