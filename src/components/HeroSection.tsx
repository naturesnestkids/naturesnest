import React from "react";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { schoolInfo, ageGroups } from "@/lib/data";
import { useTheme } from "@/lib/ThemeContext";
import { cn } from "@/lib/utils";

const HeroSection: React.FC = () => {
  const { theme } = useTheme();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-12"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-4 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#138044]/10 border border-[#138044]/20 mb-6"
          >
            <Leaf className="w-4 h-4 text-[#138044]" />
            <span className="text-sm font-medium text-[#138044]">
              Nature-Inspired Learning
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2D2D2A] mb-6 leading-tight"
          >
            Welcome to{" "}
            <span className="text-[#138044]">{schoolInfo.name}</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg text-[#5A554E] mb-8 max-w-xl mx-auto lg:mx-0"
          >
            Where little minds blossom and curious hearts grow! We provide a
            nurturing, nature-inspired learning environment that encourages
            creativity, exploration, and holistic development for your precious
            little ones.
          </motion.p>

          {/* Age Groups */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-2 justify-center lg:justify-start mb-8"
          >
            {ageGroups.map((group) => (
              <span
                key={group.name}
                className="px-3 py-1 text-sm rounded-full bg-[#138044]/10 text-[#138044] border border-[#138044]/20"
              >
                {group.name} ({group.ageRange})
              </span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <Button
              size="lg"
              className="bg-[#138044] hover:bg-[#0f6636] text-white shadow-lg"
              onClick={() => scrollToSection("#contact")}
            >
              Schedule a Visit
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[#138044] text-[#138044] hover:bg-[#138044]/10"
              onClick={() => scrollToSection("#programs")}
            >
              Explore Programs
            </Button>
          </motion.div>
          </div>

          {/* Hero Images */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="order-1 lg:order-2 flex items-center justify-center relative"
          >
            {/* Curved background blob - organic shape like template */}
            <div className="absolute -inset-8 -z-10">
              <svg viewBox="0 0 600 600" className="w-full h-full" preserveAspectRatio="none">
                <path 
                  d="M450,100 C550,150 580,300 520,420 C460,540 300,580 180,520 C60,460 20,300 80,180 C140,60 350,50 450,100 Z" 
                  fill="#d4f1f4" 
                />
              </svg>
            </div>
            
            <div className="relative w-full max-w-lg lg:max-w-xl h-[400px] lg:h-[500px]">
              {/* Boy with mask - left, higher */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute left-0 top-4 w-[58%] z-10"
              >
                <img 
                  src="/naturesnest/hero-boy.jpg" 
                  alt="Boy playing with green mask" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </motion.div>
              
              {/* Girl with bubbles - right, lower, overlapping */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute right-0 top-[30%] w-[58%] z-20"
              >
                <img 
                  src="/naturesnest/hero-girl.jpg" 
                  alt="Girl playing with bubbles" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
