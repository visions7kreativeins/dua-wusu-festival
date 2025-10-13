import stakeholdersData from "@/data/stakeholders.json";
import dynamic from "next/dynamic";
import StakeholderCardWrapper from "@/components/StakeholderCardWrapper";

export const metadata = { title: "Stakeholders | Best of the West Festival 2025" };

export default function StakeholdersPage() {
  const stakeholders = stakeholdersData.stakeholders || [];

  return (
    <main className="pt-24 max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Stakeholders & Partners</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stakeholders.map((s) => (
          <StakeholderCardWrapper key={s.slug} stakeholder={s} />
        ))}
      </div>
    </main>
  );
}
