// src/components/LegendsSection.js
"use client";
import Image from "next/image";
import Link from "next/link";

export default function LegendsSection({ data = [] }) {
  const featured = data.slice(0, 3); // ensure we show 3
  if (!Array.isArray(featured) || featured.length === 0) return null;

  return (
    <section id="legends" className="py-16 sm:py-24 px-6 sm:px-10 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="font-afronik text-2xl sm:text-3xl mb-6 text-[#123C69]">Our Living Legends</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {featured.map((l, i) => (
            <article key={i} className="bg-[#FAF8F2] rounded-xl p-4 shadow-sm">
              <div className="relative h-44 rounded-lg overflow-hidden">
                <Image src={l.portrait} alt={l.name} fill className="object-cover" sizes="(max-width: 640px) 100vw, 33vw" />
              </div>
              <h3 className="mt-4 font-afronik text-lg text-[#123C69]">{l.name}</h3>
              <p className="text-sm font-poppins text-[#123C69]/85 mt-2">{l.shortBio}</p>
              <div className="mt-4">
                <Link href={l.slug ? `/legends/${l.slug}` : "/legends"} className="inline-block text-sm font-poppins text-[#C49B32] hover:text-[#E76F51]">
                  Learn more →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <Link href="/legends" className="inline-block bg-[#C49B32] text-[#FAF8F2] px-5 py-2 rounded-full text-sm font-poppins">
            Meet the Legends
          </Link>
        </div>
      </div>
    </section>
  );
}
