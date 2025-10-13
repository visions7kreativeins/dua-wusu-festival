"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Button from "@/components/Button";
import { useEffect, useState, useRef } from "react";

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollY } = useScroll();

  // Parallax: transform background position as user scrolls
  const y = useTransform(scrollY, [0, 600], ["0%", "-15%"]); // Option A: Subtle Drift

  const festivalStart = new Date("2025-12-05T00:00:00");
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining());

  function getTimeRemaining() {
    const now = new Date();
    const diff = festivalStart - now;
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0 };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
    };
  }

  useEffect(() => {
    const interval = setInterval(() => setTimeLeft(getTimeRemaining()), 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={ref} className="relative h-[90vh] flex items-center justify-center text-center overflow-hidden">
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/hero-bg.jpg')",
          y,
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-3xl mx-auto text-white px-4"
      >
        <h1 className="font-display text-4xl md:text-6xl font-bold mb-3 drop-shadow-[0_3px_6px_rgba(0,0,0,0.5)]">
          West-Life Heritage Jam Splash Festival
        </h1>
        <p className="text-lg md:text-2xl text-accent mb-6">
          5th – 30th December 2025 • Western Region, Ghana
        </p>

        <div className="flex justify-center gap-3 mb-8">
          <Button variant="primary">Meet the Legends</Button>
          <Button variant="accent">View Events</Button>
        </div>

        {/* Countdown */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex justify-center gap-6 text-center"
        >
          {["Days", "Hours", "Minutes"].map((unit) => {
            const value =
              unit === "Days"
                ? timeLeft.days
                : unit === "Hours"
                ? timeLeft.hours
                : timeLeft.minutes;
            return (
              <div key={unit}>
                <div className="text-4xl md:text-5xl font-bold">{value}</div>
                <div className="text-sm md:text-base uppercase tracking-wide opacity-90">
                  {unit}
                </div>
              </div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Gradient bottom fade for smooth transition */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[var(--color-bg)] to-transparent" />
    </section>
  );
}
