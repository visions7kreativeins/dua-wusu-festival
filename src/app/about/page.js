import aboutData from "@/data/about.json";

export const metadata = { title: "About | Best of the West Festival 2025" };

export default function AboutPage() {
  const about = aboutData;
  return (
    <main className="pt-24 max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold">{about.title}</h1>
      <p className="mt-4">{about.intro}</p>

      <h2 className="mt-8 text-2xl font-semibold">Objectives</h2>
      <ul className="list-disc ml-6 mt-3 space-y-2">
        {about.objectives.map((o, i) => (
          <li key={i}>{o}</li>
        ))}
      </ul>

      <p className="mt-6 text-sm text-slate-600">Festival Dates: {about.proposed_date}</p>
      <p className="mt-2 text-xs text-slate-500">
        Source: Festival proposal document. :contentReference[oaicite:1]{index=1}
      </p>
    </main>
  );
}
