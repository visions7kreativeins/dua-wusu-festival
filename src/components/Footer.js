"use client";
import Link from "next/link";
import { Facebook, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  const navLinks = [
    { name: "About", href: "/about" },
    { name: "Events", href: "/events" },
    { name: "Legends", href: "/legends" },
    { name: "Gallery", href: "/gallery" },
    { name: "Sponsors", href: "/sponsors" },
  ];

  const socials = [
    { name: "Facebook", icon: <Facebook size={18} />, href: "#" },
    { name: "Instagram", icon: <Instagram size={18} />, href: "#" },
    { name: "YouTube", icon: <Youtube size={18} />, href: "#" },
  ];

  return (
    <footer className="bg-[#3C2F2F] text-[#FAF8F2] pt-10 pb-6 mt-16 border-t border-[#C49B32]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-0">
          {/* About */}
          <div className="md:w-1/3">
            <h3 className="font-afronik text-lg mb-2 text-[#C49B32]">
              West Life Heritage Jam Splash
            </h3>
            <p className="text-sm leading-relaxed font-poppins text-[#FAF8F2]/90">
              A cultural and musical celebration organized by Savita House in
              partnership with the Western Regional Coordinating Council, Ghana
              Tourism Authority and the Centre for National Culture to honor
              creative legends of the Western Region.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:w-1/3 flex flex-col items-center justify-center space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-poppins hover:text-[#E76F51] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Socials */}
          <div className="md:w-1/3 flex flex-col items-center md:items-end justify-center space-y-3">
            <p className="font-afronik text-sm text-[#C49B32]">
              Connect with us
            </p>
            <div className="flex space-x-4">
              {socials.map((s) => (
                <Link
                  key={s.name}
                  href={s.href}
                  className="text-[#FAF8F2] hover:text-[#E76F51] transition"
                  aria-label={s.name}
                >
                  {s.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#C49B32]/20 my-6"></div>

        {/* Bottom Section */}
        <p className="text-xs text-[#FAF8F2]/70 text-center font-poppins">
          © 2025 West Life Heritage Jam Splash Festival. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
