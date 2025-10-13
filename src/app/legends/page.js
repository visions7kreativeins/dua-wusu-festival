import legendsData from "@/data/legends.json";
import LegendCard from "@/components/LegendCard";

export const metadata = { title: "Legends | Best of the West Festival 2025" };

export default function LegendsPage() {
  const legends = legendsData.legends;
  return (
    <main className="pt-24 max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Our Legends</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {legends.map((l) => (
          <LegendCard key={l.slug} legend={l} />
        ))}
      </div>
    </main>
  );
}
