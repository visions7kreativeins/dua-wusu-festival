"use client";
import { motion } from "framer-motion";

export default function CTASection({ data }) {
  return (
    <section
      id="cta"
      className="bg-[#123C69] text-[#FAF8F2] py-20 px-6 sm:px-10 text-center"
    >
      <motion.h2
        className="font-afronik text-3xl sm:text-4xl mb-4 text-[#C49B32]"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {data.heading}
      </motion.h2>

      <motion.p
        className="font-poppins text-[#FAF8F2]/90 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        viewport={{ once: true }}
      >
        {data.subtext}
      </motion.p>

      <motion.div
        className="mt-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        viewport={{ once: true }}
      >
        <a
          href="#"
          className="inline-block bg-[#C49B32] text-[#123C69] font-poppins font-semibold px-8 py-3 rounded-lg hover:bg-[#E76F51] hover:text-[#FAF8F2] transition"
        >
          Stay Updated
        </a>
      </motion.div>
    </section>
  );
}
