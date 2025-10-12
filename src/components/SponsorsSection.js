"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function SponsorsSection({ data }) {
  return (
    <section
      id="sponsors"
      className="bg-[#C49B32]/10 text-[#123C69] py-16 sm:py-24 px-6 sm:px-10"
    >
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          className="font-afronik text-3xl sm:text-4xl mb-8 text-[#123C69]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Our Partners & Sponsors
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mt-10 items-center justify-center">
          {data.map((sponsor, i) => (
            <motion.div
              key={i}
              className="flex flex-col items-center justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="relative w-28 h-20 sm:w-32 sm:h-24 mb-2">
                <Image
                  src={sponsor.logo}
                  alt={sponsor.name}
                  fill
                  className="object-contain"
                />
              </div>
              <p className="font-poppins text-xs sm:text-sm text-[#123C69]/80">
                {sponsor.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
