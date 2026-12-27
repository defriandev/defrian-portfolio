"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { SkillGroup } from "@/types";
import { LangFade } from "@/components/motion/LangFade";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { cn } from "@/lib/utils";

interface SkillsSliderProps {
  groups: SkillGroup[];
}

const SPRING_STACK = { type: "spring", stiffness: 380, damping: 28 } as const;

export const SkillsSlider: React.FC<SkillsSliderProps> = ({ groups }) => {
  const shouldReduceMotion = useReducedMotion();
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].stack;

  const diagramRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: diagramRef,
    offset: ["start end", "end start"],
  });
  const diagramY = useTransform(scrollYProgress, [0, 1], [14, -14]);

  const [activeCategory, setActiveCategory] = useState<string>(
    groups[0]?.category ?? "Frontend"
  );

  const layerPositions = [42, 90, 138];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      {/* Left Column */}
      <div className="lg:col-span-5">
        <LangFade>
          <p className="font-mono text-xs tracking-wider text-[var(--accent-text)] mb-2">
            {copy.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-1)] leading-tight">
            {copy.titleLine1}
            <br />
            {copy.titleLine2}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[var(--text-3)] leading-relaxed max-w-md">
            {copy.description}
          </p>
        </LangFade>

        {/* Scroll-linked Isometric Layer Diagram */}
        <m.div
          ref={diagramRef}
          style={shouldReduceMotion ? undefined : { y: diagramY }}
          className="mt-8 flex items-center gap-4 select-none"
        >
          <svg
            viewBox="0 0 180 210"
            className="w-36 sm:w-44 h-auto shrink-0 overflow-visible"
            aria-label="Interactive architecture stack diagram"
          >
            {[...groups].reverse().map((group, revIdx) => {
              const idx = groups.length - 1 - revIdx;
              const y = layerPositions[idx] ?? 42 + idx * 48;
              const isActive = group.category === activeCategory;
              return (
                <m.g
                  key={group.category}
                  initial={false}
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { y: isActive ? -6 : 0, scale: isActive ? 1.03 : 1 }
                  }
                  transition={SPRING_STACK}
                  style={{ transformOrigin: `90px ${y}px` }}
                  onMouseEnter={() => setActiveCategory(group.category)}
                  onClick={() => setActiveCategory(group.category)}
                  className="cursor-pointer"
                >
                  <polygon
                    points={`90,${y - 26} 166,${y} 90,${y + 26} 14,${y}`}
                    fill={isActive ? "rgba(245, 166, 35, 0.22)" : "var(--surface-1)"}
                    stroke={isActive ? "#F5A623" : "var(--border-strong)"}
                    strokeWidth={isActive ? 2 : 1.2}
                    className="transition-colors duration-300"
                  />
                  {isActive && (
                    <polygon
                      points={`90,${y - 18} 146,${y} 90,${y + 18} 34,${y}`}
                      fill="rgba(245, 166, 35, 0.28)"
                      className="pointer-events-none"
                    />
                  )}
                </m.g>
              );
            })}
          </svg>

          {/* Layer Legend */}
          <div className="flex-1 space-y-4">
            {groups.map((group) => {
              const isActive = group.category === activeCategory;
              const layerLabel =
                copy.layers[group.category] ?? group.category.toLowerCase();

              return (
                <button
                  key={group.category}
                  type="button"
                  onMouseEnter={() => setActiveCategory(group.category)}
                  onClick={() => setActiveCategory(group.category)}
                  className={cn(
                    "relative w-full flex items-center gap-2 text-left font-mono text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded py-1",
                    isActive
                      ? "text-[var(--text-1)] font-semibold"
                      : "text-[var(--text-4)] hover:text-[var(--text-2)]"
                  )}
                >
                  <span className="whitespace-nowrap">
                    {layerLabel} <span className="opacity-50">·</span>{" "}
                    <span className={isActive ? "text-[var(--accent-text)]" : "text-[var(--text-4)]"}>
                      {group.skills.length}
                    </span>
                  </span>
                  {isActive && (
                    <m.span
                      layoutId="stackConnectorLine"
                      transition={shouldReduceMotion ? { duration: 0 } : SPRING_STACK}
                      aria-hidden="true"
                      className="hidden sm:flex flex-1 items-center"
                    >
                      <span className="flex-1 border-b border-dashed border-[#F5A623]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623] shrink-0" />
                    </m.span>
                  )}
                </button>
              );
            })}
          </div>
        </m.div>
      </div>

      {/* Right Column: Stack Rows */}
      <div className="lg:col-span-7 divide-y divide-[var(--border-main)] border-y border-[var(--border-main)]">
        {groups.map((group) => {
          const isActive = group.category === activeCategory;
          const catLabel = copy.categories[group.category] ?? group.category;
          return (
            <div
              key={group.category}
              onMouseEnter={() => setActiveCategory(group.category)}
              onClick={() => setActiveCategory(group.category)}
              className="relative py-5 px-4 sm:px-5 cursor-pointer flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6"
            >
              {isActive && (
                <m.div
                  layoutId="stackActiveRow"
                  transition={shouldReduceMotion ? { duration: 0 } : SPRING_STACK}
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#F5A623]/[0.09] border-l-2 border-l-[#F5A623] pointer-events-none"
                />
              )}

              <div className="relative z-10 sm:w-32 shrink-0 pt-0.5">
                <h3
                  className={cn(
                    "font-mono text-xs sm:text-sm font-semibold transition-colors duration-200",
                    isActive ? "text-[var(--accent-text)]" : "text-[var(--text-4)]"
                  )}
                >
                  {catLabel}
                </h3>
              </div>

              <div className="relative z-10 flex-1 flex flex-wrap gap-x-5 gap-y-3">
                {group.skills.map((skill) => (
                  <m.div
                    key={skill.name}
                    whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.04 }}
                    transition={{ type: "spring", stiffness: 450, damping: 25 }}
                    className="inline-flex items-center gap-2 group/item"
                  >
                    {skill.icon && (
                      <div className="w-6 h-6 rounded-md bg-white border border-slate-200/80 p-1 flex items-center justify-center shrink-0 shadow-2xs">
                        <Image
                          src={skill.icon}
                          alt={`${skill.name} logo`}
                          width={18}
                          height={18}
                          unoptimized
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}
                    <span className="text-sm font-medium text-[var(--text-2)] group-hover/item:text-[var(--text-1)] transition-colors whitespace-nowrap">
                      {skill.name}
                    </span>
                  </m.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
