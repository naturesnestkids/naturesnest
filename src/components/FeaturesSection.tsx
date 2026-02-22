import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { features } from "@/lib/data";
import { useTheme } from "@/lib/ThemeContext";
import { cn } from "@/lib/utils";
import {
  Shield,
  Heart,
  Brain,
  Users,
  Utensils,
  TreePine,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  shield: Shield,
  heart: Heart,
  brain: Brain,
  users: Users,
  utensils: Utensils,
  "tree-pine": TreePine,
};

const FeaturesSection: React.FC = () => {
  const { theme } = useTheme();

  return (
    <section id="features" className="py-20 relative">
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
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D2D2A] mb-4">
            What Makes Us{" "}
            <span
              className={cn(
                "bg-gradient-to-r bg-clip-text text-transparent",
                theme.gradient
              )}
            >
              Special
            </span>
          </h2>
          <p className="text-[#5A554E] max-w-2xl mx-auto text-lg">
            At Nature's Nest, we provide a nurturing environment where every
            child can grow, learn, and thrive.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon] || Heart;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <GlassCard className="p-6 h-full">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
                      theme.iconBg
                    )}
                  >
                    <Icon className={cn("w-6 h-6", theme.iconColor)} />
                  </div>
                  <h3 className="text-lg font-semibold text-[#2D2D2A] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-[#5A554E] text-sm leading-relaxed">
                    {feature.description}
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

export default FeaturesSection;
