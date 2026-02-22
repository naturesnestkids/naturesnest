import React from "react";
import { motion } from "framer-motion";
import {
  Leaf,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Heart,
} from "lucide-react";
import { schoolInfo, socialLinks, navItems } from "@/lib/data";
import { useTheme } from "@/lib/ThemeContext";
import { cn } from "@/lib/utils";

const Footer: React.FC = () => {
  const { theme } = useTheme();
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-[#F5F1EA] backdrop-blur-xl border-t border-[#138044]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div
                className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center",
                  theme.iconBg
                )}
              >
                <Leaf className={cn("w-6 h-6", theme.iconColor)} />
              </div>
              <div>
                <span className="text-[#2D2D2A] font-bold text-lg">
                  {schoolInfo.name}
                </span>
              </div>
            </motion.div>
            <p className="text-[#5A554E] text-sm max-w-md mb-6">
              {schoolInfo.mission}
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center transition-all",
                  theme.iconBg,
                  "hover:scale-110"
                )}
              >
                <Instagram className={cn("w-5 h-5", theme.iconColor)} />
              </a>
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center transition-all",
                  theme.iconBg,
                  "hover:scale-110"
                )}
              >
                <Facebook className={cn("w-5 h-5", theme.iconColor)} />
              </a>
              <a
                href={socialLinks.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center transition-all",
                  theme.iconBg,
                  "hover:scale-110"
                )}
              >
                <MapPin className={cn("w-5 h-5", theme.iconColor)} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#2D2D2A] font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className="text-[#5A554E] hover:text-[#138044] text-sm transition-colors"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-[#2D2D2A] font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${schoolInfo.phone}`}
                  className="flex items-center gap-2 text-[#5A554E] hover:text-[#138044] text-sm transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  {schoolInfo.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${schoolInfo.email}`}
                  className="flex items-center gap-2 text-[#5A554E] hover:text-[#138044] text-sm transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  {schoolInfo.email}
                </a>
              </li>
              <li>
                <a
                  href={socialLinks.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-[#5A554E] hover:text-[#138044] text-sm transition-colors"
                >
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{schoolInfo.address}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-[#138044]/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[#8C877D] text-sm">
              © {currentYear} {schoolInfo.name}. All rights reserved.
            </p>
            <p className="text-[#8C877D] text-sm flex items-center gap-1">
              Made with{" "}
              <Heart className="w-4 h-4 text-red-400 fill-red-400" /> for little
              learners
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
