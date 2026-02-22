import React from "react";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { dailySchedule } from "@/lib/data";
import { useTheme } from "@/lib/ThemeContext";
import { cn } from "@/lib/utils";

const ScheduleSection: React.FC = () => {
  const { theme } = useTheme();

  return (
    <section id="schedule" className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
            Daily Routine
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D2D2A] mb-4">
            A Day at{" "}
            <span
              className={cn(
                "bg-gradient-to-r bg-clip-text text-transparent",
                theme.gradient
              )}
            >
              Nature's Nest
            </span>
          </h2>
          <p className="text-[#5A554E] max-w-2xl mx-auto text-lg">
            Our carefully structured day balances learning, play, rest, and
            nourishment for optimal development.
          </p>
        </motion.div>

        {/* Schedule Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div
            className={cn(
              "absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-0.5",
              theme.barColor
            )}
          />

          {dailySchedule.map((item, index) => (
            <motion.div
              key={item.time}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={cn(
                "relative flex items-center mb-8 last:mb-0",
                "md:justify-center"
              )}
            >
              {/* Content */}
              <div
                className={cn(
                  "ml-16 md:ml-0 w-full md:w-5/12",
                  index % 2 === 0 ? "md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"
                )}
              >
                <div className="p-4 rounded-xl bg-white/80 backdrop-blur-sm border border-[#138044]/10 hover:bg-white transition-all shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                    <Clock className={cn("w-4 h-4", theme.iconColor)} />
                    <span
                      className={cn("font-semibold text-sm", theme.text)}
                    >
                      {item.time}
                    </span>
                  </div>
                  <h3 className="text-[#2D2D2A] font-medium text-lg">
                    {item.activity}
                  </h3>
                </div>
              </div>

              {/* Timeline Dot */}
              <div
                className={cn(
                  "absolute left-6 md:left-1/2 w-4 h-4 rounded-full border-2 border-white -translate-x-1/2",
                  `bg-gradient-to-r ${theme.gradient}`
                )}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScheduleSection;
