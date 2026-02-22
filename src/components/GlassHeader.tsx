import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, Leaf } from "lucide-react";
import { navItems, schoolInfo } from "@/lib/data";
import { useTheme } from "@/lib/ThemeContext";
import { cn } from "@/lib/utils";

const GlassHeader: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-[#138044]/10 shadow-lg"
          : "bg-white/80 backdrop-blur-sm"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.a
            href="#home"
            className="flex items-center gap-3"
            whileHover={{ scale: 1.02 }}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#home");
            }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-white/10 rounded-xl blur-sm" />
              <img 
                src="/naturesnest/logo.png" 
                alt={schoolInfo.name} 
                className="relative h-20 w-auto drop-shadow-lg"
              />
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <motion.button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className={cn(
                  "px-4 py-2 text-sm text-[#2D2D2A]/80 hover:text-[#138044] rounded-lg transition-all",
                  theme.textHover
                )}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.name}
              </motion.button>
            ))}
          </nav>

          {/* Contact Info & Mobile Menu */}
          <div className="flex items-center gap-4">
            <a
              href={`tel:${schoolInfo.phone}`}
              className="hidden lg:flex items-center gap-2 text-[#138044] hover:text-[#1aa356] text-sm transition-colors font-medium"
            >
              <Phone className="w-4 h-4" />
              <span>{schoolInfo.phone}</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-[#2D2D2A]/80 hover:text-[#138044]"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-t border-[#138044]/10"
          >
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <motion.button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="w-full text-left px-4 py-3 text-[#2D2D2A]/80 hover:text-[#138044] hover:bg-[#138044]/5 rounded-lg transition-all"
                  whileTap={{ scale: 0.98 }}
                >
                  {item.name}
                </motion.button>
              ))}
              <div className="pt-4 border-t border-[#138044]/10 space-y-2">
                <a
                  href={`tel:${schoolInfo.phone}`}
                  className="flex items-center gap-2 px-4 py-2 text-[#138044]"
                >
                  <Phone className="w-4 h-4" />
                  <span>{schoolInfo.phone}</span>
                </a>
                <a
                  href={`mailto:${schoolInfo.email}`}
                  className="flex items-center gap-2 px-4 py-2 text-[#138044]"
                >
                  <Mail className="w-4 h-4" />
                  <span>{schoolInfo.email}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default GlassHeader;
