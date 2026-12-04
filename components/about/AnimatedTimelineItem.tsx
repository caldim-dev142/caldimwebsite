"use client";

import React from "react";
import { motion } from "framer-motion";
import { CALDIM_EASE, CALDIM_VIEWPORT } from "@/components/animations/Animations";

interface AnimatedTimelineItemProps {
  year: string;
  title: string;
  description: string;
  index: number;
}

export const AnimatedTimelineItem: React.FC<AnimatedTimelineItemProps> = ({
  year,
  title,
  description,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24, y: 16 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={CALDIM_VIEWPORT}
      transition={{ duration: 0.5, delay: index * 0.08, ease: CALDIM_EASE }}
      className="flex gap-8 pb-10 group"
    >
      <div className="relative flex flex-col items-center">
        {/* Animated glowing dot with pulsing halo on scroll */}
        <motion.div 
          whileInView={{ scale: [0.7, 1.25, 1] }}
          viewport={CALDIM_VIEWPORT}
          transition={{ duration: 0.55, delay: index * 0.08 + 0.08, ease: CALDIM_EASE }}
          className="relative w-8 h-8 rounded-full bg-[#27313A] flex items-center justify-center z-10 shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300"
        >
          <span className="absolute -inset-1 rounded-full bg-[#DCEAFF] opacity-40 animate-pulse" />
          <div className="w-2.5 h-2.5 rounded-full bg-white shadow-sm" />
        </motion.div>
      </div>
      <motion.div 
        whileHover={{ y: -4, transition: { duration: 0.2 } }}
        className="pb-6 bg-white p-7 rounded-3xl shadow-xs border border-[#D9E2EE] hover:border-[#2563EB]/40 hover:shadow-md transition-all duration-300 flex-1 ml-2 relative z-20"
      >
        <div className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-2">{year}</div>
        <h3 className="font-display font-bold text-[#27313A] text-xl mb-2.5">{title}</h3>
        <p className="font-sans text-[#56616D] text-sm md:text-base leading-relaxed font-normal">{description}</p>
      </motion.div>
    </motion.div>
  );
};
