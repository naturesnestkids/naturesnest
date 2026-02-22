import React from "react";
import { motion } from "framer-motion";
import { Quote, Star, ExternalLink } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { testimonials, socialLinks } from "@/lib/data";
import { useTheme } from "@/lib/ThemeContext";
import { cn } from "@/lib/utils";

const TestimonialsSection: React.FC = () => {
  const { theme } = useTheme();

  return (
    <section id="testimonials" className="py-20 relative">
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
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D2D2A] mb-4">
            What Parents{" "}
            <span
              className={cn(
                "bg-gradient-to-r bg-clip-text text-transparent",
                theme.gradient
              )}
            >
              Say About Us
            </span>
          </h2>
          <p className="text-[#5A554E] max-w-2xl mx-auto text-lg">
            Hear from parents who have entrusted us with their children's early
            education journey.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard className="p-6 h-full flex flex-col">
                {/* Quote Icon */}
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center mb-4",
                    theme.iconBg
                  )}
                >
                  <Quote className={cn("w-5 h-5", theme.iconColor)} />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#c4956c] text-[#c4956c]"
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="text-[#5A554E] text-sm leading-relaxed flex-grow mb-4">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-[#138044]/10">
                  <img 
                    src={`/avatar-${(index % 3) + 1}.svg`}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <div className="text-[#2D2D2A] font-medium text-sm">
                      {testimonial.name}
                    </div>
                    <div className="text-[#8C877D] text-xs">
                      {testimonial.relation}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Google Reviews Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <a
            href={socialLinks.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r text-white font-medium transition-all hover:scale-105 hover:shadow-lg",
              theme.gradient
            )}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            See More Reviews on Google
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
