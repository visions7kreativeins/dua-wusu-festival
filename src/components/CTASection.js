// src/components/CTASection.js
import Link from "next/link";

export default function CTASection({ data }) {
  if (!data) return null;
  return (
    <section className="py-12 px-6 bg-[#E76F51] text-white text-center">
      <div className="max-w-4xl mx-auto">
        <h3 className="font-afronik text-2xl mb-2">{data.heading}</h3>
        <p className="font-poppins mb-4">{data.subtext}</p>
        <Link href={data.actionLink || "#"} className="inline-block bg-white text-[#E76F51] px-5 py-2 rounded-full font-poppins">
          {data.actionText || "Stay Updated"}
        </Link>
      </div>
    </section>
  );
}
