'use client';
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function HeroCountdown({ targetDate = "2025-12-05T00:00:00Z" }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hrs: 0, mins: 0, secs: 0 });

  useEffect(() => {
    function tick() {
      const now = new Date();
      const then = new Date(targetDate);
      const diff = Math.max(0, then - now);
      const days = Math.floor(diff / (1000*60*60*24));
      const hrs = Math.floor((diff / (1000*60*60)) % 24);
      const mins = Math.floor((diff / (1000*60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);
      setTimeLeft({ days, hrs, mins, secs });
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return (
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-6xl mx-auto px-4 py-16">
      <div className="bg-white/80 rounded-xl p-8 shadow-lg">
        <h1 className="text-4xl font-sans font-bold">Best of the West • West-Life Heritage Jam Splash</h1>
        <p className="mt-2 text-lg">Theme: Celebrating Iconic Legends of Western Region in Diversity</p>

        <div className="mt-6 grid grid-cols-4 gap-4 text-center">
          <div className="p-4 bg-[#FDF6F3] rounded"><span className="text-3xl font-bold">{timeLeft.days}</span><div className="text-xs">Days</div></div>
          <div className="p-4 bg-[#FFF4F2] rounded"><span className="text-3xl font-bold">{timeLeft.hrs}</span><div className="text-xs">Hours</div></div>
          <div className="p-4 bg-[#FFFBE8] rounded"><span className="text-3xl font-bold">{timeLeft.mins}</span><div className="text-xs">Minutes</div></div>
          <div className="p-4 bg-[#FFF0EE] rounded"><span className="text-3xl font-bold">{timeLeft.secs}</span><div className="text-xs">Seconds</div></div>
        </div>

        <div className="mt-6">
          <a href="#events" className="inline-block px-6 py-3 rounded shadow-lg bg-[#E03E36] text-white hover:scale-105 transition">Meet the legends and events</a>
        </div>
      </div>
    </motion.section>
  );
}
