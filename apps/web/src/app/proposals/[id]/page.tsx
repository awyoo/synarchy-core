import { ProposalDetail } from "@/components/ProposalDetail";

export default function ProposalPage({ params }: { params: { id: string } }) {
  return (
    <main className="min-h-screen bg-synarchy-bg text-slate-200 p-8">
      <ProposalDetail id={params.id} />
    </main>
  );
}
