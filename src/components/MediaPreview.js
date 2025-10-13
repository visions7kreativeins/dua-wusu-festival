// src/components/MediaPreview.js
"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function MediaPreview({ data }) {
  if (!data || !Array.isArray(data.previewImages) || data.previewImages.length === 0) {
    return null;
  }

  return (
    <section id="gallery" className="bg-[#FAF8F2] text-[#123C69] py-16 sm:py-24 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="font-afronik text-2xl sm:text-3xl mb-6">Festival Moments</h2>
        <p className="font-poppins text-[#123C69]/80 max-w-2xl mx-auto text-sm sm:text-base mb-10">
          Experience the energy, the rhythm, and the cultural heartbeat of the Western Region.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
          {data.previewImages.map((src, i) => (
            <motion.div key={i} className="relative w-full h-48 sm:h-56 rounded-xl overflow-hidden" whileHover={{ scale: 1.03 }}>
              <Image
                src={src}
                alt={`Gallery image ${i + 1}`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 25vw"
                className="object-cover rounded-xl"
                priority={i < 2} // preload first two thumbnails
                loading={i < 2 ? "eager" : "lazy"}
              />
            </motion.div>
          ))}
        </div>

        <div className="mt-10">
          <Link href="/gallery" className="inline-block font-poppins text-[#C49B32] hover:text-[#E76F51] text-sm transition">
            View Full Gallery →
          </Link>
        </div>
      </div>
    </section>
  );
}
