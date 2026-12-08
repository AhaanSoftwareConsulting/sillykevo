import PageBanner from "@/components/common/PageBanner";
import AboutBioSection from "./components/AboutBioSection";
import AboutWhatIDo from "./components/AboutWhatIDo";
import AboutCraftTimeline from "./components/AboutCraftTimeline";
import AboutGratitudeCard from "./components/AboutGratitudeCard";


export default function About() {
  return (
    <div className="bg-[#100b24] text-white">
      {/* Page Banner */}
      <PageBanner
        title="About Us"
        subtitle="The story of Silly Kevo, balloon artistry, comedy clowning, and sharing wonder"
        eyebrow="Behind The Wand"
      />

      {/* 1. Who We Are / Biography (Concise, height-matched, no BG image) */}
      <AboutBioSection />

      {/* 2. What I Do: Creativity Meets Entertainment (Separate component, standalone big sparkle dividers) */}
      <AboutWhatIDo />

      {/* 3. The Journey: More Than Just Magic (6 expanded steps, sparkles precisely centered on vertical line) */}
      <AboutCraftTimeline />

      {/* 4. Gratitude Card ("A Little Wonder Goes A Long Way!") */}
      <AboutGratitudeCard />

     
    </div>
  );
}