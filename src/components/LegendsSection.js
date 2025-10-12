"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function LegendsSection({ data }) {
  return (
    <section
      id="legends"
      className="bg-[#123C69] text-[#FAF8F2] py-16 sm:py-24 px-6 sm:px-10"
    >
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          className="font-afronik text-3xl sm:text-4xl mb-8 text-[#C49B32]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Honoring Our Legends
        </motion.h2>

        <div className="grid gap-10 md:grid-cols-3 mt-10">
          {data.map((legend, i) => (
            <motion.div
              key={i}
              className="bg-[#FAF8F2]/10 p-6 rounded-2xl border border-[#C49B32]/30 backdrop-blur-sm"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="relative w-full h-64 mb-4 rounded-xl overflow-hidden">
                <Image
                  src={legend.portrait}
                  alt={legend.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="font-afronik text-xl text-[#C49B32] mb-2">
                {legend.name}
              </h3>
              <p className="font-poppins text-sm text-[#FAF8F2]/90 leading-relaxed">
                {legend.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
