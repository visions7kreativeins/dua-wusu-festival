import eventsData from "@/data/events/index.json";
import legendsData from "@/data/legends.json";
import Carousel from "@/components/Carousel";
import Image from "next/image";

export function generateStaticParams() {
  return eventsData.map((event) => ({ slug: event.slug }));
}

export default function EventDetail({ params }) {
  const event = eventsData.find((e) => e.slug === params.slug);
  const legends = legendsData.legends;

  return (
    <main className="pt-24 max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold">{event.title}</h1>
      <p className="mt-1 text-sm text-slate-600">
        {event.date || event.date_range} • {event.venue}
      </p>

      <div className="mt-6">
        <Carousel images={event.images} alt={event.title} />
      </div>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold mb-2">Description</h2>
        <p>{event.description}</p>
      </section>

      {event.related_legends?.length > 0 && (
        <section className="mt-8">
          <h3 className="text-xl font-semibold mb-3">Related Legends</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {event.related_legends.map((name) => {
              const l = legends.find((x) => x.name === name);
              if (!l) return null;
              return (
                <div key={l.slug} className="bg-white rounded shadow p-3">
                  <Image
                    src={l.portrait}
                    alt={l.name}
                    className="w-full h-64 object-cover rounded"
                  />
                  <h4 className="mt-2 font-bold">{l.name}</h4>
                  <p className="text-xs">{l.industry}</p>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}
