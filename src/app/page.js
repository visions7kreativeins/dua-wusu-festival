import aboutData from "@/data/about.json";
import legendsData from "@/data/legends.json";
import HeroCountdown from "@/components/HeroCountdown";
import Carousel from "@/components/Carousel";
import Link from "next/link";

export const metadata = { title: "Home | Best of the West Festival 2025" };

export default function HomePage() {
  const legends = legendsData.legends;
  const about = aboutData;

  return (
    <main className="pt-20">
      {/* Hero */}
      <header
        className="relative h-[70vh] bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero/hero-desktop.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold">West-Life Heritage Jam Splash 2025</h1>
          <p className="mt-2 text-lg">5 – 30 December 2025 • {about.subtitle}</p>
          <Link
            href="/legends"
            className="mt-6 inline-block bg-[#E03E36] hover:scale-105 transition px-6 py-3 rounded shadow"
          >
            Meet the legends & events
          </Link>
        </div>
      </header>

      <HeroCountdown targetDate="2025-12-05T00:00:00Z" />

      {/* Featured Legends */}
      <section id="featured-legends" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-4">Featured Legends</h2>
        <Carousel
          images={legends.slice(0, 4).map((l) => l.images[0] || l.portrait)}
          alt="featured legend"
        />
        <Link href="/legends" className="text-[#8B5E3C] underline mt-4 inline-block">
          View all legends
        </Link>
      </section>

      {/* Quick Links */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <h2 className="text-2xl font-bold mb-6">Quick Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/events" className="p-6 bg-white rounded shadow hover:shadow-lg transition">
            Events
          </Link>
          <Link href="/gallery" className="p-6 bg-white rounded shadow hover:shadow-lg transition">
            Gallery
          </Link>
          <Link href="/stakeholders" className="p-6 bg-white rounded shadow hover:shadow-lg transition">
            Stakeholders
          </Link>
        </div>
      </section>
    </main>
  );
}
