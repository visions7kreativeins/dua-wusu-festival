'use client';
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed w-full z-50 bg-white/90 dark:bg-slate-900/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-sans text-xl font-bold">Best of the West</Link>
        <div className="hidden md:flex gap-6 items-center">
          <Link href="/events" className="hover:scale-105 transition">Events</Link>
          <Link href="/legends" className="hover:scale-105 transition">Legends</Link>
          <Link href="/gallery" className="hover:scale-105 transition">Gallery</Link>
          <Link href="/stakeholders" className="hover:scale-105 transition">Stakeholders</Link>
          <Link href="/about"className="rounded-lg px-3 py-2 bg-[#E03E36] text-white">About</Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded focus:outline-none"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <div className={`w-6 h-0.5 bg-black mb-1 transition ${open ? "rotate-45 translate-y-1" : ""}`}></div>
          <div className={`w-6 h-0.5 bg-black mb-1 transition ${open ? "opacity-0" : ""}`}></div>
          <div className={`w-6 h-0.5 bg-black transition ${open ? "-rotate-45 -translate-y-1" : ""}`}></div>
        </button>
      </div>

      {open && (
        <div className="md:hidden px-4 pb-4">
          <Link href="/events"><a className="block py-2">Events</a></Link>
          <Link href="/legends"><a className="block py-2">Legends</a></Link>
          <Link href="/gallery"><a className="block py-2">Gallery</a></Link>
          <Link href="/stakeholders"><a className="block py-2">Stakeholders</a></Link>
          <Link href="/about"><a className="block py-2">About</a></Link>
        </div>
      )}
    </nav>
  );
}
