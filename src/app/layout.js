// src/app/layout.js
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Poppins } from "next/font/google";

// Import Google Font: Poppins
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

// Global site metadata (shared across all pages)
export const metadata = {
  title: {
    default: "West Life Heritage Jam Splash (Dua Wusu)",
    template: "%s | West Life Heritage Jam Splash 2025",
  },
  description:
    "The West Life Heritage Jam Splash (Dua Wusu) celebrates Ghana’s Western Region through music, arts, sports, and the honoring of creative legends.",
  keywords: [
    "West Life Heritage Jam Splash",
    "Dua Wusu",
    "Western Region Festival",
    "Ghana Culture",
    "Savita House",
    "Best of the West",
    "Ghana Tourism Authority",
  ],
  authors: [{ name: "Savita House" }],
  metadataBase: new URL("https://westlifeheritagefest.com"), // update later
  openGraph: {
    title: "West Life Heritage Jam Splash 2025 (Dua Wusu)",
    description:
      "Celebrating the legends, art, and cultural rhythm of Ghana’s Western Region.",
    url: "https://westlifeheritagefest.com",
    siteName: "West Life Heritage Jam Splash",
    images: [
      {
        url: "/images/og-image.jpg", // Add this to public/images/
        width: 1200,
        height: 630,
        alt: "West Life Heritage Jam Splash Festival",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

// Root layout structure
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} bg-[#FAF8F2] text-[#123C69] font-poppins antialiased relative`}
      >
        {/* Sticky Navbar */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-[#123C69]/90 backdrop-blur-md shadow-md">
          <Navbar />
        </div>

        {/* Page Content (with navbar height offset) */}
        <main className="pt-20 min-h-screen">{children}</main>

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
