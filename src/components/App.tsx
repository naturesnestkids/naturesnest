import React from "react";
import { ThemeProvider } from "@/lib/ThemeContext";
import GlassHeader from "@/components/GlassHeader";
import HeroSection from "@/components/HeroSection";
import ProgramsSection from "@/components/ProgramsSection";
import FeaturesSection from "@/components/FeaturesSection";
import GallerySection from "@/components/GallerySection";
import ScheduleSection from "@/components/ScheduleSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-b from-[#FFFDF5] via-[#FAF7F2] to-[#F5F1EA] relative overflow-hidden">
        {/* Background Elements */}
        <div className="fixed inset-0 pointer-events-none">
          {/* Soft Gradient Orbs - Logo Colors */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#138044]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#73421c]/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1aa356]/3 rounded-full blur-3xl" />
        </div>

        {/* Content */}
        <div className="relative z-10">
          <GlassHeader />
          <main>
            <HeroSection />
            <ProgramsSection />
            <FeaturesSection />
            <GallerySection />
            <ScheduleSection />
            <TestimonialsSection />
            <FAQSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </div>
    </ThemeProvider>
  );
};

export default App;
