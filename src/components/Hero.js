"use client";
import { motion } from "framer-motion";

export default function Hero({ data }) {
  return (
    <section
      id="hero"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src={data.videoUrl}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay (for text readability) */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#123C69]/70 via-[#123C69]/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 sm:px-8 max-w-3xl">
        <motion.h1
          className="font-afronik text-3xl sm:text-5xl md:text-6xl text-[#FAF8F2] leading-tight drop-shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {data.title}
        </motion.h1>

        <motion.p
          className="font-poppins text-[#FAF8F2]/90 mt-4 text-sm sm:text-base md:text-lg max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          {data.tagline}
        </motion.p>

        <motion.div
          className="mt-6 text-[#C49B32] font-afronik text-lg sm:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          {data.year}
        </motion.div>
      </div>
    </section>
  );
}
