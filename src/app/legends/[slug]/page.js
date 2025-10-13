import legendsData from "@/data/legends.json";
import Carousel from "@/components/Carousel";

export function generateStaticParams() {
  return legendsData.legends.map((l) => ({ slug: l.slug }));
}

export default function LegendPage({ params }) {
  const legend = legendsData.legends.find((l) => l.slug === params.slug);

  return (
    <main className="pt-24 max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold">{legend.name}</h1>
      <p className="text-sm text-slate-600">{legend.industry}</p>

      <div className="mt-6">
        <Carousel images={legend.images} alt={legend.name} />
      </div>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold mb-2">Biography</h2>
        <p>{legend.bio}</p>
        <h3 className="mt-4 font-semibold">Achievements</h3>
        <p className="mt-2">{legend.achievements}</p>
      </section>
    </main>
  );
}
