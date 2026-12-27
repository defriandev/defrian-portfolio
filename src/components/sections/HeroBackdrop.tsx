"use client";

import React from "react";
import { m, MotionValue, useReducedMotion } from "motion/react";

interface HeroBackdropProps {
  accentStroke: string;
  glowY: MotionValue<number>;
  glowScale: MotionValue<number>;
}

export const HeroBackdrop: React.FC<HeroBackdropProps> = ({
  accentStroke,
  glowY,
  glowScale,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* 1. Base Architectural Dot-Grid with Radial Edge Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 opacity-55"
        style={{
          backgroundImage: "radial-gradient(var(--dot-grid) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 78% 72% at 50% 45%, black 25%, transparent 82%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 78% 72% at 50% 45%, black 25%, transparent 82%)",
        }}
      />

      {/* 2. Interactive Cursor-Revealed Accent Dot-Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 md:opacity-100 transition-opacity duration-300"
        style={{
          backgroundImage: `radial-gradient(${accentStroke}99 1.25px, transparent 1.25px)`,
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(230px circle at var(--hx, 50%) var(--hy, 45%), black 0%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(230px circle at var(--hx, 50%) var(--hy, 45%), black 0%, transparent 78%)",
        }}
      />

      {/* 3. Dual Top Spotlight Beam + Scroll-Linked Ambient Glow */}
      <m.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full blur-3xl -z-10 transition-colors duration-700"
        style={{
          y: shouldReduceMotion ? 0 : glowY,
          scale: shouldReduceMotion ? 1 : glowScale,
          background: `radial-gradient(ellipse at 50% 28%, ${accentStroke}24 0%, transparent 72%)`,
        }}
      />

      {/* 4. Blueprint Margin Guides (+ Crosshairs & Micro Coordinates) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-5xl px-4 sm:px-6 lg:px-8 -z-10"
      >
        <div className="relative h-full border-x border-[var(--border-main)]/65">
          <span className="absolute top-24 -left-[5px] text-[11px] font-mono leading-none text-[var(--text-4)] select-none">
            +
          </span>
          <span className="absolute top-24 -right-[5px] text-[11px] font-mono leading-none text-[var(--text-4)] select-none">
            +
          </span>

          <span className="absolute bottom-8 -left-[5px] text-[11px] font-mono leading-none text-[var(--text-4)] select-none">
            +
          </span>
          <span className="absolute bottom-8 -right-[5px] text-[11px] font-mono leading-none text-[var(--text-4)] select-none">
            +
          </span>

          <span className="hidden lg:block absolute bottom-9 left-4 font-mono text-[10px] tracking-widest uppercase text-[var(--text-4)]">
            7.2575° S, 112.7521° E • Surabaya
          </span>
          <span className="hidden lg:block absolute bottom-9 right-4 font-mono text-[10px] tracking-widest uppercase text-[var(--text-4)]">
            Frontend • React • Next.js
          </span>
        </div>
      </div>
    </>
  );
};
