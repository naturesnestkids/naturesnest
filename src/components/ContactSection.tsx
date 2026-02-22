import React from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { schoolInfo, socialLinks } from "@/lib/data";
import { useTheme } from "@/lib/ThemeContext";
import { cn } from "@/lib/utils";

const ContactSection: React.FC = () => {
  const { theme } = useTheme();

  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: schoolInfo.phone,
      href: `tel:${schoolInfo.phone}`,
    },
    {
      icon: Mail,
      label: "Email",
      value: schoolInfo.email,
      href: `mailto:${schoolInfo.email}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: schoolInfo.address,
      href: socialLinks.googleMaps,
    },
    {
      icon: Clock,
      label: "Hours",
      value: "Mon - Fri: 9:00 AM - 1:00 PM",
      href: null,
    },
  ];

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className={cn(
              "inline-block px-4 py-1 rounded-full text-sm font-medium mb-4",
              theme.iconBg,
              theme.text
            )}
          >
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D2D2A] mb-4">
            Contact{" "}
            <span
              className={cn(
                "bg-gradient-to-r bg-clip-text text-transparent",
                theme.gradient
              )}
            >
              Us Today
            </span>
          </h2>
          <p className="text-[#5A554E] max-w-2xl mx-auto text-lg">
            Ready to give your child the best start? Reach out to us for a tour
            or any questions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {contactInfo.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <GlassCard className="p-5 h-full">
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        item.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="block group"
                    >
                      <div
                        className={cn(
                          "w-10 h-10 rounded-lg flex items-center justify-center mb-3",
                          theme.iconBg
                        )}
                      >
                        <item.icon
                          className={cn("w-5 h-5", theme.iconColor)}
                        />
                      </div>
                      <div className="text-[#8C877D] text-xs mb-1">
                        {item.label}
                      </div>
                      <div className="text-[#2D2D2A] font-medium text-sm group-hover:underline flex items-center gap-1">
                        {item.value}
                        {item.href.startsWith("http") && (
                          <ExternalLink className="w-3 h-3" />
                        )}
                      </div>
                    </a>
                  ) : (
                    <>
                      <div
                        className={cn(
                          "w-10 h-10 rounded-lg flex items-center justify-center mb-3",
                          theme.iconBg
                        )}
                      >
                        <item.icon
                          className={cn("w-5 h-5", theme.iconColor)}
                        />
                      </div>
                      <div className="text-[#8C877D] text-xs mb-1">
                        {item.label}
                      </div>
                      <div className="text-[#2D2D2A] font-medium text-sm">
                        {item.value}
                      </div>
                    </>
                  )}
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <GlassCard className="p-8 h-full flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-[#2D2D2A] mb-4">
                Schedule a Visit
              </h3>
              <p className="text-[#5A554E] mb-6">
                We'd love to show you around! Call us or send an email to
                schedule a campus tour and learn more about our programs.
              </p>

              <div className="space-y-4">
                <a href={`tel:${schoolInfo.phone}`} className="block">
                  <Button
                    className={cn(
                      "w-full bg-gradient-to-r text-white shadow-xl",
                      theme.gradient,
                      theme.gradientHover
                    )}
                    size="lg"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Call Now
                  </Button>
                </a>

                <a href={`mailto:${schoolInfo.email}`} className="block">
                  <Button variant="outline" className="w-full" size="lg">
                    <Mail className="w-5 h-5 mr-2" />
                    Send Email
                  </Button>
                </a>
              </div>

              {/* Social Links */}
              <div className="mt-8 pt-6 border-t border-[#138044]/10">
                <div className="text-[#8C877D] text-sm mb-4">Follow Us</div>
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
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
