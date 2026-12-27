"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  AnimatePresence,
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { Magnetic } from "@/components/motion/Magnetic";
import { LangFade } from "@/components/motion/LangFade";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { cn } from "@/lib/utils";

interface HeroProps {
  profileImageSrc?: string;
}

const SWATCHES = [
  { id: "amber", color: "bg-[#F5A623]", text: "text-[#F5A623]", stroke: "#F5A623" },
  { id: "zinc", color: "bg-zinc-200", text: "text-zinc-200", stroke: "#E4E4E7" },
  { id: "emerald", color: "bg-emerald-400", text: "text-emerald-400", stroke: "#34D399" },
  { id: "fuchsia", color: "bg-fuchsia-400", text: "text-fuchsia-400", stroke: "#E879F9" },
];

const EASE_SILK = [0.16, 1, 0.3, 1] as const;
const SPRING_SNAPPY = { type: "spring", stiffness: 500, damping: 30, mass: 0.7 } as const;

export const Hero: React.FC<HeroProps> = ({ profileImageSrc }) => {
  const shouldReduceMotion = useReducedMotion();
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].hero;

  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const glowY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.16]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  const [logicMode, setLogicMode] = useState<"logic" | "state">("logic");
  const [swatchIndex, setSwatchIndex] = useState(0);

  const activeSwatch = SWATCHES[swatchIndex];

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden"
    >
      {/* Scroll-linked subtle top radial ambient glow */}
      <m.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[360px] rounded-full blur-3xl -z-10 transition-colors duration-700"
        style={{
          y: shouldReduceMotion ? 0 : glowY,
          scale: shouldReduceMotion ? 1 : glowScale,
          background: `radial-gradient(circle at 50% 35%, ${activeSwatch.stroke}1c, transparent 70%)`,
        }}
      />

      <m.div
        style={
          shouldReduceMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Centered Editorial Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-[56px] font-bold tracking-tight text-zinc-100 leading-[1.22]">
          <m.span
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_SILK }}
            className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2"
          >
            <span className="relative inline-block">
              {copy.hi}
              <svg
                aria-hidden="true"
                viewBox="0 0 80 12"
                className="absolute -bottom-1 left-0 w-full h-3 overflow-visible"
              >
                <m.path
                  d="M2 8 Q 40 2 78 7"
                  fill="none"
                  stroke={activeSwatch.stroke}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.2, ease: EASE_SILK }}
                  className="transition-colors duration-300"
                />
              </svg>
            </span>

            <span>{copy.im}</span>

            {profileImageSrc && (
              <m.span
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.08, rotate: -3 }}
                transition={{ ...SPRING_SNAPPY, delay: 0.12 }}
                className="relative inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#161822] border border-[#2A2D3D] overflow-hidden align-middle shadow-lg -my-2 cursor-default"
              >
                <Image
                  src={profileImageSrc}
                  alt="Defrian Bagus avatar"
                  width={96}
                  height={96}
                  priority
                  unoptimized
                  className="w-full h-full object-cover object-top grayscale contrast-125"
                />
              </m.span>
            )}

            <span className="relative inline-block">
              Defrian.
              <svg
                aria-hidden="true"
                viewBox="0 0 180 12"
                className="absolute -bottom-1 left-0 w-full h-3 overflow-visible"
              >
                <m.path
                  d="M3 8 Q 90 1 177 8"
                  fill="none"
                  stroke={activeSwatch.stroke}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.32, ease: EASE_SILK }}
                  className="transition-colors duration-300"
                />
              </svg>
            </span>
          </m.span>

          {/* Line 2: Spring logic/state toggle */}
          <m.span
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE_SILK }}
            className="mt-3 sm:mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2"
          >
            <span>{copy.buildPrefix}</span>
            <span className="inline-flex min-w-[3.4ch] justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <m.span
                  key={`${lang}-${logicMode}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -14 }}
                  transition={{ duration: 0.2, ease: EASE_SILK }}
                  className={cn("inline-block transition-colors duration-300", activeSwatch.text)}
                >
                  {logicMode === "logic" ? copy.logic : copy.state}
                </m.span>
              </AnimatePresence>
            </span>
            <button
              type="button"
              onClick={() =>
                setLogicMode((prev) => (prev === "logic" ? "state" : "logic"))
              }
              aria-label="Toggle between logic and state"
              className="inline-flex items-center w-14 sm:w-16 h-8 sm:h-9 rounded-full bg-[#161822] border border-[#2A2D3D] p-1 cursor-pointer transition-colors hover:border-[#F5A623]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
            >
              <m.span
                layout
                transition={SPRING_SNAPPY}
                className={cn(
                  "w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-zinc-100 text-slate-950 font-mono text-[11px] font-bold flex items-center justify-center shadow-sm",
                  logicMode === "state" ? "ml-auto" : "mr-auto"
                )}
              >
                {logicMode === "logic" ? "{}" : "<>"}
              </m.span>
            </button>
          </m.span>

          {/* Line 3: Spring UI palette dots */}
          <m.span
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: EASE_SILK }}
            className="mt-2 sm:mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2"
          >
            <span>{copy.toUi}</span>
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#161822] border border-[#262938]"
              role="group"
              aria-label="Switch highlight color"
            >
              {SWATCHES.map((swatch, idx) => {
                const isSelected = idx === swatchIndex;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => setSwatchIndex(idx)}
                    aria-label={`Use ${swatch.id} highlight`}
                    className="relative flex items-center justify-center w-5 h-5 cursor-pointer"
                  >
                    {isSelected && (
                      <m.span
                        layoutId="heroSwatchRing"
                        transition={SPRING_SNAPPY}
                        className="absolute -inset-1 rounded-full border-2 border-white/60"
                      />
                    )}
                    <span
                      className={cn(
                        "w-4 h-4 rounded-full transition-opacity",
                        swatch.color,
                        isSelected ? "opacity-100" : "opacity-50 hover:opacity-90"
                      )}
                    />
                  </button>
                );
              })}
            </span>
          </m.span>
        </h1>

        {/* Playful Strikethrough Subline with LangFade */}
        <LangFade className="mt-8 space-y-2.5">
          <p className="text-sm sm:text-base text-zinc-400">
            {copy.startedOut}{" "}
            <span className="line-through text-zinc-500">{copy.strikeText}</span>{" "}
            <span className={cn("italic font-medium transition-colors duration-300", activeSwatch.text)}>
              {copy.nowText}
            </span>{" "}
            {copy.soYeah}{" "}
            <span className="relative inline-block text-lg sm:text-xl font-bold text-zinc-100">
              {copy.roleEnding}
              <svg
                aria-hidden="true"
                viewBox="0 0 110 10"
                className="absolute -bottom-1 left-0 w-full h-2.5 overflow-visible"
              >
                <m.path
                  d="M2 7 Q 55 1 108 6"
                  fill="none"
                  stroke={activeSwatch.stroke}
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.2, ease: EASE_SILK }}
                  className="transition-colors duration-300"
                />
              </svg>
            </span>
          </p>

          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mx-auto">
            {copy.proofLine}
          </p>
        </LangFade>

        {/* Magnetic Conversational CTA Row */}
        <LangFade className="mt-9 flex flex-wrap items-center justify-center gap-3 text-base sm:text-lg font-semibold text-zinc-200">
          <span>{copy.wanna}</span>
          <Magnetic>
            <m.div whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }} transition={SPRING_SNAPPY}>
              <Link
                href="/#projects"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-[#F5A623] text-slate-950 hover:bg-[#FBBF24] transition-colors shadow-lg shadow-amber-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
              >
                <span>{copy.seeWork}</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </m.div>
          </Magnetic>
          <span>{copy.firstOrJust}</span>
          <Magnetic>
            <m.div whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }} transition={SPRING_SNAPPY}>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-[#161822] text-zinc-100 border border-[#2A2D3D] hover:border-[#F5A623]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
              >
                <span>{copy.letsTalk}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#F5A623]" aria-hidden="true" />
              </Link>
            </m.div>
          </Magnetic>
        </LangFade>
      </m.div>
    </section>
  );
};
