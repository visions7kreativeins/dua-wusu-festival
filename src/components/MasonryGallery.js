"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function MasonryGallery({ images }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(images.map((img) => img.category))];

  const filteredImages =
    selectedCategory === "All"
      ? images
      : images.filter((img) => img.category === selectedCategory);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const nextImage = () =>
    setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
  const prevImage = () =>
    setLightboxIndex((lightboxIndex - 1 + filteredImages.length) % filteredImages.length);

  return (
    <section>
      {/* Category Filter Buttons */}
      <div className="flex flex-wrap gap-3 justify-center mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full border transition-all text-sm font-semibold ${
              selectedCategory === cat
                ? "bg-[#E03E36] text-white border-transparent shadow-md scale-105"
                : "border-[#8B5E3C] text-[#8B5E3C] hover:bg-[#FBB13C]/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry / Grid Layout */}
      <motion.div
        layout
        className="
          columns-1 sm:columns-2 lg:columns-3 
          gap-4 space-y-4
          [column-fill:_balance]
        "
      >
        <AnimatePresence>
          {filteredImages.map((img, index) => (
            <motion.div
              key={img.id}
              layout
              className="relative overflow-hidden rounded-2xl cursor-pointer group"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              onClick={() => openLightbox(index)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                className="w-full h-auto rounded-2xl transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent text-white text-xs sm:text-sm px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {img.category}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            className="fixed inset-0 bg-black/90 flex flex-col items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              key={lightboxIndex}
              className="relative max-w-5xl w-full px-4"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <Image
                src={filteredImages[lightboxIndex].full}
                alt={filteredImages[lightboxIndex].alt}
                width={1200}
                height={800}
                className="w-full h-auto rounded-lg shadow-2xl"
                priority
              />
              <p className="text-center text-white mt-4 text-sm max-w-3xl mx-auto">
                {filteredImages[lightboxIndex].alt}
              </p>
            </motion.div>

            {/* Controls */}
            <div className="absolute inset-x-0 bottom-12 flex justify-center gap-8 text-white text-2xl font-semibold">
              <button
                onClick={prevImage}
                aria-label="Previous image"
                className="hover:scale-110 transition-transform"
              >
                ‹
              </button>
              <button
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="hover:scale-110 transition-transform text-red-400"
              >
                ✕
              </button>
              <button
                onClick={nextImage}
                aria-label="Next image"
                className="hover:scale-110 transition-transform"
              >
                ›
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
