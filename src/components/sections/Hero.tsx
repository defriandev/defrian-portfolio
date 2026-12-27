"use client";

import React, { useEffect, useRef, useState } from "react";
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
import { HeroBackdrop } from "@/components/sections/HeroBackdrop";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { cn } from "@/lib/utils";

interface HeroProps {
  profileImageSrc?: string;
}

const SWATCHES = [
  { id: "amber", color: "bg-[#F5A623]", text: "text-[var(--accent-text)]", stroke: "#F5A623" },
  { id: "sky", color: "bg-sky-500", text: "text-sky-500", stroke: "#0EA5E9" },
  { id: "emerald", color: "bg-emerald-500", text: "text-emerald-500", stroke: "#10B981" },
  { id: "fuchsia", color: "bg-fuchsia-500", text: "text-fuchsia-500", stroke: "#D946EF" },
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
  const [showHello, setShowHello] = useState(false);

  useEffect(() => {
    if (!showHello) return;
    const timer = window.setTimeout(() => setShowHello(false), 3200);
    return () => window.clearTimeout(timer);
  }, [showHello]);

  const activeSwatch = SWATCHES[swatchIndex];

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    sectionRef.current.style.setProperty("--hx", `${e.clientX - rect.left}px`);
    sectionRef.current.style.setProperty("--hy", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handleHeroPointerMove}
      id="home"
      className="relative pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden"
    >
      <HeroBackdrop
        accentStroke={activeSwatch.stroke}
        glowY={glowY}
        glowScale={glowScale}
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
        <h1 className="text-3xl sm:text-5xl md:text-[56px] font-bold tracking-tight text-[var(--text-1)] leading-[1.22]">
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
              <span className="relative inline-flex items-center justify-center align-middle -my-2">
                <AnimatePresence>
                  {showHello && (
                    <m.div
                      role="status"
                      initial={
                        shouldReduceMotion
                          ? false
                          : { opacity: 0, scale: 0.55, y: 16 }
                      }
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={
                        shouldReduceMotion
                          ? undefined
                          : { opacity: 0, scale: 0.7, y: 10 }
                      }
                      transition={SPRING_SNAPPY}
                      className="pointer-events-none absolute bottom-[1px] left-1/2 -translate-x-1/2 z-30 flex items-end justify-center origin-bottom"
                    >
                      <div className="relative">
                        <div className="w-[46px] h-[80px] sm:w-[62px] sm:h-[108px] rounded-b-full overflow-hidden">
                          <Image
                            src={profileImageSrc}
                            alt="Defrian Bagus cutout greeting"
                            width={220}
                            height={294}
                            unoptimized
                            className="w-full h-full object-cover object-top"
                          />
                        </div>

                        <m.span
                          initial={
                            shouldReduceMotion
                              ? false
                              : { opacity: 0, scale: 0.6, x: -6 }
                          }
                          animate={{ opacity: 1, scale: 1, x: 0 }}
                          transition={{ ...SPRING_SNAPPY, delay: 0.06 }}
                          className="absolute top-0 left-full ml-1.5 px-3 py-1 rounded-full bg-[var(--speech-bg)] text-[var(--speech-text)] text-xs sm:text-sm font-bold tracking-tight whitespace-nowrap shadow-xl border border-[var(--border-main)]"
                        >
                          Hello!!
                          <span
                            aria-hidden="true"
                            className="absolute top-1/2 -left-1 -translate-y-1/2 w-2.5 h-2.5 bg-[var(--speech-bg)] rotate-45 rounded-[1px]"
                          />
                        </m.span>
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>

                <m.button
                  type="button"
                  onClick={() => setShowHello((prev) => !prev)}
                  aria-label="Greet Defrian"
                  aria-expanded={showHello}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={
                    shouldReduceMotion ? undefined : { scale: 1.09, rotate: -3 }
                  }
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                  transition={{ ...SPRING_SNAPPY, delay: 0.12 }}
                  className={cn(
                    "relative inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[var(--surface-3)] border overflow-hidden shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] transition-colors",
                    showHello
                      ? "border-[#F5A623] ring-2 ring-[#F5A623]/30"
                      : "border-[#F5A623]/45 hover:border-[#F5A623]"
                  )}
                >
                  <Image
                    src={profileImageSrc}
                    alt="Defrian Bagus avatar"
                    width={96}
                    height={96}
                    priority
                    unoptimized
                    className={cn(
                      "w-full h-full object-cover object-top scale-105 transition-opacity duration-150",
                      showHello ? "opacity-0" : "opacity-100"
                    )}
                  />
                </m.button>
              </span>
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

          {/* Line 2 */}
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
              className="inline-flex items-center w-14 sm:w-16 h-8 sm:h-9 rounded-full bg-[var(--surface-1)] border border-[var(--border-strong)] p-1 cursor-pointer transition-colors hover:border-[#F5A623]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
            >
              <m.span
                layout
                transition={SPRING_SNAPPY}
                className={cn(
                  "w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[var(--text-1)] text-[var(--bg-primary)] font-mono text-[11px] font-bold flex items-center justify-center shadow-sm",
                  logicMode === "state" ? "ml-auto" : "mr-auto"
                )}
              >
                {logicMode === "logic" ? "{}" : "<>"}
              </m.span>
            </button>
          </m.span>

          {/* Line 3 */}
          <m.span
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: EASE_SILK }}
            className="mt-2 sm:mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2"
          >
            <span>{copy.toUi}</span>
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--surface-1)] border border-[var(--border-main)]"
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
                        className="absolute -inset-1 rounded-full border-2 border-[var(--text-1)]/60"
                      />
                    )}
                    <span
                      className={cn(
                        "w-4 h-4 rounded-full transition-opacity",
                        swatch.color,
                        isSelected ? "opacity-100" : "opacity-55 hover:opacity-95"
                      )}
                    />
                  </button>
                );
              })}
            </span>
          </m.span>
        </h1>

        {/* Playful Strikethrough Subline */}
        <LangFade className="mt-8 space-y-2.5">
          <p className="text-sm sm:text-base text-[var(--text-3)]">
            {copy.startedOut}{" "}
            <span className="line-through text-[var(--text-4)]">{copy.strikeText}</span>{" "}
            <span className={cn("italic font-medium transition-colors duration-300", activeSwatch.text)}>
              {copy.nowText}
            </span>{" "}
            {copy.soYeah}{" "}
            <span className="relative inline-block text-lg sm:text-xl font-bold text-[var(--text-1)]">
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

          <p className="text-xs sm:text-sm text-[var(--text-3)] max-w-2xl mx-auto">
            {copy.proofLine}
          </p>
        </LangFade>

        {/* Magnetic CTA Row */}
        <LangFade className="mt-9 flex flex-wrap items-center justify-center gap-3 text-base sm:text-lg font-semibold text-[var(--text-2)]">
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
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-[var(--surface-1)] text-[var(--text-1)] border border-[var(--border-strong)] hover:border-[#F5A623]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
              >
                <span>{copy.letsTalk}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent-text)]" aria-hidden="true" />
              </Link>
            </m.div>
          </Magnetic>
        </LangFade>
      </m.div>
    </section>
  );
};
