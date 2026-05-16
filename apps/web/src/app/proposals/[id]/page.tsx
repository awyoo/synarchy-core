import { ProposalDetail } from "@/components/ProposalDetail";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProposalPage({ params }: Props) {
  const { id } = await params;
  return (
    <main className="min-h-screen bg-synarchy-bg text-slate-200 p-8">
      <ProposalDetail id={id} />
    </main>
  );
}
