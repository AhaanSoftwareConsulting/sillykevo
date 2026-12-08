import Hero from "./components/Hero";
import ServiceCards from "../Services/ServiceCards";
import GalleryShowcase from "../Portfolio/GalleryShowcase";
import TestimonialSlider from "../Testimonials/TestimonialSlider";
import SectionTitle from "@/components/common/SectionTitle";
import LinkButton from "@/components/common/LinkButton";
import CtaBand from "@/components/common/CtaBand";
import MagicBg from "@/components/common/MagicBg";
import HomeServices from "./components/Service";
import HomePortfolio from "./components/HomePortfolio";
import Testimonials from "./components/HomeTestimonial";
import HomeAbout from "./components/HomeAbout";
import HomeAllStars from "./components/HomeAllStars";

export default function Home() {
  return (
    <>
      <Hero />

      <HomeServices/>

     <HomePortfolio/>
     <HomeAbout/>
    <HomeAllStars/>
     <Testimonials/>

   
    </>
  );
}
