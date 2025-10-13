"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";

/**
 * Props:
 *  - title
 *  - description
 *  - location
 *  - start (ISO string or '2025-12-05')
 *  - end (optional ISO string)
 *
 * Generates a basic .ics file and triggers download.
 */

function formatDateForICS(iso) {
  // Convert to YYYYMMDDTHHMMSSZ (UTC)
  const d = new Date(iso);
  const year = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(d.getUTCDate()).padStart(2, "0");
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const min = String(d.getUTCMinutes()).padStart(2, "0");
  const ss = String(d.getUTCSeconds()).padStart(2, "0");
  return `${year}${mm}${dd}T${hh}${min}${ss}Z`;
}

export default function AddToCalendarButton({ title, description, location, start, end }) {
  const handleDownload = useCallback(() => {
    // fallback simple all-day event if start has no time portion
    const startIso = start.includes("T") ? start : `${start}T09:00:00Z`;
    const endIso = end ? (end.includes("T") ? end : `${end}T17:00:00Z`) : startIso;

    const uid = `${Date.now()}@best-of-the-west.local`;
    const dtstamp = formatDateForICS(new Date().toISOString());
    const dtstart = formatDateForICS(startIso);
    const dtend = formatDateForICS(endIso);

    const icsLines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Best of the West//EN",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      `UID:${uid}`,
      `DTSTAMP:${dtstamp}`,
      `DTSTART:${dtstart}`,
      `DTEND:${dtend}`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ];
    const blob = new Blob([icsLines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.replace(/\s+/g, "_")}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, [title, description, location, start, end]);

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={handleDownload}
      className="inline-flex items-center gap-2 px-4 py-2 bg-[#8B5E3C] text-white rounded shadow hover:shadow-lg"
      aria-label={`Add ${title} to calendar`}
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" />
      </svg>
      Add to calendar
    </motion.button>
  );
}
