import eventsData from "@/data/events/index.json";
import legendsData from "@/data/legends.json";
import Carousel from "@/components/Carousel";
import dynamic from "next/dynamic";
import Image from "next/image";
import AddToCalendarWrapper from "@/components/AddTo CalendarWrapper";
// AddToCalendarButton is a client component
//const AddToCalendarButton = dynamic(() => import("/components/AddToCalendarButton"), { ssr: false });

export function generateStaticParams() {
  return eventsData.map((ev) => ({ slug: ev.slug }));
}

export default function EventDetail({ params }) {
  const event = eventsData.find((e) => e.slug === params.slug);
  const legends = legendsData.legends || [];

  if (!event) {
    return <main className="pt-24 p-4">Event not found.</main>;
  }

  // simple timezone-agnostic start date (use full ISO if you have times)
  const startDate = event.date_range.split("–")[0]?.trim() || event.date_range;

  return (
    <main className="pt-24 max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold">{event.title}</h1>
      <p className="mt-1 text-sm text-slate-600">{event.date_range} • {event.venue}</p>

      <div className="mt-6">
        <Carousel images={event.images} alt={event.title} />
      </div>

      <section className="mt-8 flex flex-col md:flex-row md:gap-8">
        <div className="md:flex-1">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-2">{event.description}</p>

          <div className="mt-6 flex gap-3">
            <AddToCalendarWrapper
              title={event.title}
              description={event.description}
              location={event.venue}
              start={startDate}
            />
            <a
              href={event.map_embed}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 border rounded text-sm"
              aria-label="Open map in new tab"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-4.553M5 5h14v14H5z" />
              </svg>
              Open map
            </a>
          </div>
        </div>

        {/* Map embed */}
        <div className="mt-6 md:mt-0 md:w-96 md:flex-shrink-0">
          <h3 className="text-lg font-medium mb-2">Venue map</h3>
          <div className="w-full aspect-[4/3] rounded overflow-hidden shadow">
            <iframe
              src={event.map_embed}
              title={`Map for ${event.venue}`}
              loading="lazy"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      </section>

      {/* Related legends */}
      {event.related_legends?.length > 0 && (
        <section className="mt-10">
          <h3 className="text-xl font-semibold mb-3">Related Legends</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {event.related_legends.map((name) => {
              const l = legends.find((x) => x.name === name);
              if (!l) return null;
              return (
                <div key={l.slug} className="bg-white rounded p-3 shadow">
                  <Image src={l.portrait}  alt={l.name} className="w-full h-48 object-cover rounded" />
                  <h4 className="mt-2 font-bold">{l.name}</h4>
                  <p className="text-xs text-slate-600">{l.industry}</p>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}
