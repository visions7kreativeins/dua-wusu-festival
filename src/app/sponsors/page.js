import stakeholdersData from "@/data/stakeholders.json";
import Image from "next/image";

export const metadata = { title: "Stakeholders | Best of the West Festival 2025" };

export default function StakeholdersPage() {
  const stakeholders = stakeholdersData.stakeholders;
  return (
    <main className="pt-24 max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Stakeholders & Partners</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stakeholders.map((s) => (
          <div key={s.slug} className="bg-white p-5 rounded shadow flex gap-4 items-center">
            <Image src={s.logo} alt={`${s.name} logo`} className="w-20 h-20 object-contain" />
            <div>
              <h3 className="font-bold">{s.name}</h3>
              <p className="text-sm">{s.description}</p>
              {s.contact?.email && <p className="text-xs mt-2">Email: {s.contact.email}</p>}
              {s.contact?.tel && <p className="text-xs">Tel: {s.contact.tel}</p>}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
