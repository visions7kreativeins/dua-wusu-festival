"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function StakeholderCard({ stakeholder }) {
  const website = stakeholder.website || null;
  const ariaLabel = website ? `Open ${stakeholder.name} website` : `${stakeholder.name}`;

  const content = (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-lg p-4 shadow flex gap-4 items-center hover:shadow-lg transition"
    >
      <div className="w-20 h-20 flex items-center justify-center">
        <Image src={stakeholder.logo} alt={`${stakeholder.name} logo`} className="max-w-full max-h-full object-contain" />
      </div>
      <div>
        <h3 className="font-semibold">{stakeholder.name}</h3>
        <p className="text-sm text-slate-600">{stakeholder.description}</p>
        {stakeholder.contact?.email && <p className="text-xs mt-2">Email: {stakeholder.contact.email}</p>}
        {stakeholder.contact?.tel && <p className="text-xs">Tel: {stakeholder.contact.tel}</p>}
      </div>
    </motion.div>
  );

  if (website) {
    return (
      <a href={website} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel}>
        {content}
      </a>
    );
  }

  return content;
}
