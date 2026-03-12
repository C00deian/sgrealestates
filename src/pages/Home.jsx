import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import ServicesSection from "../components/ServicesSection";
import ListingsSection from "../components/ListingsSection";
import TestimonialSection from "../components/TestimonialSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1d1e20]">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <ServicesSection />
        <ListingsSection />
        <TestimonialSection />
      </main>
      <Footer />
    </div>
  );
}
