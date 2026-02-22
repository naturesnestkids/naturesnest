import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { programs } from "@/lib/data";
import { useTheme } from "@/lib/ThemeContext";
import { cn } from "@/lib/utils";
import { Music, Palette, BookOpen, Activity } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  music: Music,
  palette: Palette,
  "book-open": BookOpen,
  activity: Activity,
};

const ProgramsSection: React.FC = () => {
  const { theme } = useTheme();

  return (
    <section id="programs" className="py-20 relative">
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
            Our Programs
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D2D2A] mb-4">
            Learning Through{" "}
            <span
              className={cn(
                "bg-gradient-to-r bg-clip-text text-transparent",
                theme.gradient
              )}
            >
              Play & Discovery
            </span>
          </h2>
          <p className="text-[#5A554E] max-w-2xl mx-auto text-lg">
            Our curriculum is designed to nurture young minds through creative
            exploration, hands-on activities, and meaningful experiences.
          </p>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => {
            const Icon = iconMap[program.icon] || BookOpen;
            return (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <GlassCard className="p-6 h-full">
                  <div
                    className={cn(
                      "w-14 h-14 rounded-xl flex items-center justify-center mb-4",
                      theme.iconBg
                    )}
                  >
                    <Icon className={cn("w-7 h-7", theme.iconColor)} />
                  </div>
                  <h3 className="text-xl font-semibold text-[#2D2D2A] mb-2">
                    {program.title}
                  </h3>
                  <p className="text-[#5A554E] text-sm leading-relaxed">
                    {program.description}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
