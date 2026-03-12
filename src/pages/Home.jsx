import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import ServicesSection from "../components/ServicesSection";
import ListingsSection from "../components/ListingsSection";
import TestimonialSection from "../components/TestimonialSection";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <ListingsSection />
      <TestimonialSection />
    </>
  );
}
