'use client';
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function LegendCard({ legend }) {
  return (
    <motion.article whileHover={{ scale: 1.02 }} className="rounded overflow-hidden shadow hover:shadow-lg transition">
      <Link href={`/legends/${legend.slug}`} className="block">
          <div className="w-full h-[500px]">
            <Image src={legend.portrait} alt={`${legend.name} portrait`} width={400} height={500} className="object-cover w-full h-full" />
          </div>
          <div className="p-4 bg-white">
            <h3 className="font-bold">{legend.name}</h3>
            <p className="text-sm text-slate-600">{legend.industry}</p>
            <p className="mt-2 text-sm line-clamp-3">{legend.bio}</p>
          </div>
      </Link>
    </motion.article>
  );
}
