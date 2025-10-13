import "./globals.css";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Best of the West Festival 2025 | West-Life Heritage Jam Splash",
  description: "Celebrating the iconic legends of Ghana’s Western Region through arts, culture, and sports.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#fffdf8] text-slate-900`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
