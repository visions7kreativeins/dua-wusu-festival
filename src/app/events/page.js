import eventsData from "@/data/events/index.json";
import EventCarousel from "@/components/EventCarousel";
import Link from "next/link";
import Image from "next/image";

export const metadata = { title: "Events | Best of the West Festival 2025" };

export default function EventsPage() {
  const events = eventsData;

  return (
    <main className="pt-24 max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Festival Events</h1>

      {/* Mobile carousel */}
      <EventCarousel events={events} />

      {/* Desktop grid */}
      <div className="hidden md:grid md:grid-cols-2 gap-6">
        {events.map((ev) => (
          <Link key={ev.slug} href={`/events/${ev.slug}`} className="block bg-white rounded-xl shadow p-4 hover:shadow-lg transition">
            <div className="flex gap-4">
              <div className="w-36 h-28 relative flex-shrink-0 rounded overflow-hidden">
                <Image src={ev.images[0]} width={100} height={100} alt={`${ev.title} image`} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="font-semibold text-xl">{ev.title}</h3>
                <p className="text-sm text-slate-600 mt-1">{ev.date_range} • {ev.venue}</p>
                <p className="mt-2 text-sm line-clamp-4">{ev.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
