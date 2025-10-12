"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function MediaPreview({ data }) {
  return (
    <section
      id="gallery"
      className="bg-[#FAF8F2] text-[#123C69] py-16 sm:py-24 px-6 sm:px-10"
    >
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          className="font-afronik text-3xl sm:text-4xl mb-8 text-[#123C69]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Gallery Preview
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
          {data.previewImages.map((img, i) => (
            <motion.div
              key={i}
              className="relative w-full h-48 sm:h-56 rounded-xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              viewport={{ once: true }}
            >
              <Image
                src={img}
                alt={`Gallery image ${i + 1}`}
                fill
                className="object-cover hover:scale-110 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Link
            href="/gallery"
            className="inline-block mt-6 text-[#FAF8F2] bg-[#123C69] font-poppins px-6 py-2 rounded-lg hover:bg-[#C49B32] transition"
          >
            View Full Gallery
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
