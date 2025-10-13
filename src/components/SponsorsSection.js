// src/components/SponsorsSection.js
import Image from "next/image";
import Link from "next/link";

export default function SponsorsSection({ data = [] }) {
  if (!Array.isArray(data) || data.length === 0) return null;

  return (
    <section id="sponsors" className="py-12 px-6 sm:py-16 sm:px-10 bg-[#3C2F2F]">
      <div className="max-w-6xl mx-auto text-center">
        <h3 className="font-afronik text-xl text-[#C49B32] mb-6">Our Partners</h3>
        <div className="flex items-center justify-center space-x-6 overflow-x-auto py-4">
          {data.map((s, i) => (
            <div key={i} className="flex-shrink-0 w-36 h-20 flex items-center justify-center bg-white/5 rounded-md p-2">
              <Image src={s.logo} alt={s.name} width={140} height={60} className="object-contain" />
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Link href="/sponsors" className="inline-block bg-[#FAF8F2] text-[#3C2F2F] px-5 py-2 rounded-full font-poppins">
            View All Sponsors
          </Link>
        </div>
      </div>
    </section>
  );
}
