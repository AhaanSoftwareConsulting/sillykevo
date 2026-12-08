import PageBanner from "@/components/common/PageBanner";


// 1. Top Section
import ReviewsStatsOverview from "./components/ReviewsStatsOverview";

// 2. Middle Section (Reused directly from Home)
import HomeTestimonials from "@/components/pages/Home/components/HomeTestimonial";

// 3. Bottom Section
import ReviewsWallGrid from "./components/ReviewsWallGrid";

export default function Testimonials() {
  return (
    <div className="bg-[#100b24] text-white">
      {/* Dynamic Themed Page Banner */}
      <PageBanner
        title="Reviews"
        subtitle="Our greatest magic is the happiness and wonder we bring to every celebration"
        eyebrow="Client Love & Reviews"
      />

      {/* Top Section: Metrics, Rating stats, verified badges */}
      <ReviewsStatsOverview />

      {/* Middle Section: Called directly from your Home Review slider with 5.0 badge & caret controls */}
      <HomeTestimonials />

      {/* Bottom Section: Full guest review card wall & story invitation */}
      <ReviewsWallGrid />

      
    </div>
  );
}