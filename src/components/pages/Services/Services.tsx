import PageBanner from "@/components/common/PageBanner";
import CtaBand from "@/components/common/CtaBand";
import ServiceListSection from "./components/ServiceListSection";
import ServiceSpotlightSection from "./components/ServiceSpotlightSection";
import ServiceWorkflowSection from "./components/ServiceWorkflowSection";

export default function Services() {
  return (
    <div className="bg-[#100b24] text-white">
      <PageBanner
        title="Services"
        subtitle="Professional entertainment & magical experiences for celebrations of all sizes"
      />

      {/* Section 1: Full 7-service alternating list */}
      <ServiceListSection />

      {/* Section 2: Dark painted deckle-edge illusion showcases */}
      <ServiceSpotlightSection />

      {/* Section 3: 3-step booking flow */}
      <ServiceWorkflowSection />

     
    </div>
  );
}