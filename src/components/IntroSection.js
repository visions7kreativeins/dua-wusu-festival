"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function IntroSection({ data }) {
  return (
    <section
      id="about"
      className="bg-[#FAF8F2] text-[#123C69] py-16 sm:py-24 px-6 sm:px-10"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Left Accent */}
        <motion.div
          className="w-full md:w-1/2 flex justify-center md:justify-start"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="w-full h-64 md:h-80 bg-[#C49B32]/20 rounded-2xl flex items-center justify-center border border-[#C49B32]/40">
            <p className="text-[#C49B32] font-afronik text-lg md:text-xl tracking-wide">
              The Spirit of Dua Wusu
            </p>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          className="w-full md:w-1/2 text-center md:text-left"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-afronik text-2xl sm:text-3xl md:text-4xl text-[#123C69] mb-4">
            {data.heading}
          </h2>
          <p className="font-poppins text-[#123C69]/90 text-sm sm:text-base leading-relaxed mb-6">
            {data.paragraph}
          </p>

          <Link
            href="/about"
            className="inline-block bg-[#C49B32] text-[#FAF8F2] px-6 py-2 rounded-full text-sm font-poppins hover:bg-[#E76F51] transition"
          >
            Learn More
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
