import { useState } from "react";
import PageBanner from "@/components/common/PageBanner";


// 4 Focused Portfolio Sections
import PortfolioFilterBar from "./components/PortfolioFilterBar";
import PortfolioMasonryGrid from "./components/PortfolioMasonryGrid";
import PortfolioHighlights from "./components/PortfolioHighlights";
import PortfolioBookingPrompt from "./components/PortfolioBookingPrompt";
import HomePortfolio from "../Home/components/HomePortfolio";

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="bg-[#100b24] text-white">
      {/* Dynamic Per-Route Page Banner */}
      <PageBanner
        title="Gallery"
        subtitle="Explore live moments of astonishment, vibrant balloon art, and celebration smiles"
        eyebrow="Moments In Action"
      />

      <HomePortfolio/>

      {/* Section 3: Event Highlights & Experience Pillars */}
      <PortfolioHighlights />

     

    </div>
  );
}