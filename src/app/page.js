// src/app/page.js
import Hero from "@/components/Hero";
import IntroSection from "@/components/IntroSection";
import LegendsSection from "@/components/LegendsSection";
import MediaPreview from "@/components/MediaPreview";
import SponsorsSection from "@/components/SponsorsSection";
import CTASection from "@/components/CTASection";
import festivalData from "@/data/festivalData.json";

export default function Home() {
  return (
    <>
      <Hero data={festivalData.hero} />
      <IntroSection data={festivalData.intro} />
      <LegendsSection data={festivalData.legends} />
      <MediaPreview data={festivalData.gallery} />   
      <SponsorsSection data={festivalData.sponsors} />
      <CTASection data={festivalData.cta} />
    </>
  );
}
// This code defines the main page of a festival website using React and Tailwind CSS. It imports various components and JSON data, then composes them in the Home function to create a structured layout for the page. The Tailwind CSS configuration extends the default theme with custom colors and fonts to match the festival's branding.

