'use client';
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Carousel({ images = [], alt = "carousel image" }) {
  const [index, setIndex] = useState(0);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  return (
    <div className="relative overflow-hidden rounded-lg">
      <motion.div key={index} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="w-full h-72 md:h-96">
        <Image src={images[index]} alt={`${alt} ${index+1}`} width={800} height={600} className="object-cover w-full h-full" />
      </motion.div>

      <button onClick={prev} aria-label="Previous" className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full p-2">◀</button>
      <button onClick={next} aria-label="Next" className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full p-2">▶</button>
    </div>
  );
}
