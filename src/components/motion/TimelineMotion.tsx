"use client";

import React, { useRef } from "react";
import { m, useReducedMotion, useScroll } from "motion/react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const TimelineTrack: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  return (
    <div
      ref={containerRef}
      className="relative ml-3 sm:ml-4 pl-6 sm:pl-8 space-y-10"
    >
      {/* Static base track */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 bottom-0 w-px bg-slate-200"
      />
      {/* Scroll-progress vertical line using transform: scaleY */}
      {!shouldReduceMotion && (
        <m.div
          aria-hidden="true"
          style={{ scaleY: scrollYProgress, transformOrigin: "top" }}
          className="absolute left-0 top-0 bottom-0 w-[2px] -ml-[0.5px] bg-blue-600/80"
        />
      )}
      {children}
    </div>
  );
};

export const TimelineDot: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-white border-2 border-slate-300 group-hover:border-blue-600 flex items-center justify-center shadow-xs">
        <span className="w-2 h-2 rounded-full bg-slate-400 group-hover:bg-blue-600 transition-colors" />
      </div>
    );
  }

  return (
    <m.div
      initial={{ scale: 0.65, opacity: 0.5 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
      className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-white border-2 border-slate-300 group-hover:border-blue-600 flex items-center justify-center transition-colors duration-300 shadow-xs"
    >
      <span className="w-2 h-2 rounded-full bg-blue-600/80 group-hover:bg-blue-600 transition-colors" />
    </m.div>
  );
};
