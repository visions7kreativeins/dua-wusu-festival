// src/components/Hero.js
"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Hero({ data }) {
  const [timeLeft, setTimeLeft] = useState({
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
  });

  useEffect(() => {
    // festival start date from the project doc: 5th December 2025. :contentReference[oaicite:4]{index=4}
    const targetDate = new Date("2025-12-05T00:00:00Z"); // UTC—consistent behaviour
    const tick = () => {
      const now = new Date();
      const diff = targetDate - now;
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Video background: keep <video> minimal. include poster in public/videos/hero-poster.jpg */}
      <video
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-full object-cover"
        src={data.videoUrl}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/videos/hero-poster.jpg"
      />

      {/* overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#123C69]/80 via-[#123C69]/40 to-transparent" />

      {/* content */}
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

        {/* countdown */}
        <motion.div
          className="mt-8 flex justify-center gap-6 text-[#C49B32] font-afronik text-sm sm:text-base"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="min-w-[64px]">
            <div className="text-2xl sm:text-3xl">{timeLeft.days}</div>
            <div className="text-xs font-poppins text-[#FAF8F2]/80">Days</div>
          </div>
          <div className="min-w-[48px]">
            <div className="text-2xl sm:text-3xl">{timeLeft.hours}</div>
            <div className="text-xs font-poppins text-[#FAF8F2]/80">Hours</div>
          </div>
          <div className="min-w-[48px]">
            <div className="text-2xl sm:text-3xl">{timeLeft.minutes}</div>
            <div className="text-xs font-poppins text-[#FAF8F2]/80">Mins</div>
          </div>
          <div className="min-w-[48px]">
            <div className="text-2xl sm:text-3xl">{timeLeft.seconds}</div>
            <div className="text-xs font-poppins text-[#FAF8F2]/80">Secs</div>
          </div>
        </motion.div>

        {/* CTAs: two actions previously agreed (Watch Highlights, Meet the Legends) */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/gallery" className="inline-block bg-[#E76F51] text-white px-5 py-2 rounded-full font-poppins text-sm shadow-sm hover:opacity-95">
            Watch Highlights
          </Link>
          <Link href="/legends" className="inline-block border-2 border-[#C49B32] text-[#C49B32] px-5 py-2 rounded-full font-poppins text-sm hover:bg-[#C49B32]/10">
            Meet the Legends
          </Link>
        </div>
      </div>
    </section>
  );
}
