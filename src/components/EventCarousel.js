"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

/**
 * Props:
 *  - events: array of event objects (from /data/events/index.json)
 *
 * Behavior:
 *  - Desktop: hidden
 *  - Mobile: draggable horizontal carousel with snap
 */

export default function EventCarousel({ events }) {
  const carouselRef = useRef(null);

  // width constraint calculation handled by Framer Motion while dragging with dragConstraints via ref bounding box
  return (
    <div className="md:hidden">
      <motion.div
        ref={carouselRef}
        className="flex gap-4 overflow-x-auto no-scrollbar px-4 py-2 snap-x snap-mandatory"
        drag="x"
        dragConstraints={{ left: -1000, right: 0 }}
        whileTap={{ cursor: "grabbing" }}
        style={{ cursor: "grab" }}
      >
        {events.map((ev) => (
          <motion.article
            key={ev.slug}
            className="min-w-[86%] snap-center bg-white rounded-2xl shadow-md overflow-hidden"
            whileHover={{ scale: 1.01 }}
          >
            <div className="relative w-full h-48">
              <Image
                src={ev.images[0]}
                alt={`${ev.title} image`}
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 640px) 86vw, 33vw"
              />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-lg">{ev.title}</h3>
              <p className="text-xs text-slate-600 mt-1">{ev.date_range} • {ev.venue}</p>
              <p className="mt-2 text-sm line-clamp-3">{ev.description}</p>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {/* subtle left/right edge gradients */}
      <div className="pointer-events-none fixed left-0 bottom-40 w-12 h-40 bg-gradient-to-r from-white/90 to-transparent md:hidden" />
      <div className="pointer-events-none fixed right-0 bottom-40 w-12 h-40 bg-gradient-to-l from-white/90 to-transparent md:hidden" />
    </div>
  );
}
