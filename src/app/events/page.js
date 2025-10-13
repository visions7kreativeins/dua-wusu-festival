import eventsData from "@/data/events/index.json";
import Link from "next/link";

export const metadata = { title: "Events | Best of the West Festival 2025" };

export default function EventsPage() {
  const events = eventsData;
  return (
    <main className="pt-24 max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Festival Events</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {events.map((ev) => (
          <Link
            key={ev.slug}
            href={`/events/${ev.slug}`}
            className="block bg-white p-4 rounded shadow hover:shadow-lg transition"
          >
            <h3 className="font-bold text-lg">{ev.title}</h3>
            <p className="text-sm text-slate-600 mt-1">
              {ev.date || ev.date_range} • {ev.venue}
            </p>
            <p className="mt-2 text-sm line-clamp-3">{ev.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
