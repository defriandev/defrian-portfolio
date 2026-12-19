"use client";

import React, { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { TimelineItem } from "@/types";
import { cn } from "@/lib/utils";

interface TimelineInteractiveProps {
  items: TimelineItem[];
}

const SHORT_LABELS: Record<string, { label: string; date: string }> = {
  "org-inisialisasi-himti": { label: "HIMTI Init", date: "APR 2024" },
  "org-psdm-himti": { label: "HIMTI PSDM", date: "JAN 2025" },
  "pkm-kc-2026": { label: "PKM-KC", date: "2026" },
  "kkn-bbk-8-2026": { label: "KKN-BBK 8", date: "JUL 2026" },
  "pkl-experience": { label: "Kuanta (PKL)", date: "AUG 2026" },
  "edu-unair": { label: "UNAIR D4", date: "2023–2027" },
};

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const TimelineInteractive: React.FC<TimelineInteractiveProps> = ({
  items,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const orderedIds = [
    "org-inisialisasi-himti",
    "org-psdm-himti",
    "pkm-kc-2026",
    "kkn-bbk-8-2026",
    "pkl-experience",
    "edu-unair",
  ];

  const orderedItems = [...items].sort((a, b) => {
    const idxA = orderedIds.indexOf(a.id);
    const idxB = orderedIds.indexOf(b.id);
    return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
  });

  const defaultId =
    orderedItems.find((item) => item.id === "pkl-experience")?.id ??
    orderedItems[0]?.id ??
    "";

  const [activeId, setActiveId] = useState<string>(defaultId);

  const activeItem =
    orderedItems.find((item) => item.id === activeId) ?? orderedItems[0];

  if (!activeItem) return null;

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "education":
        return "Education";
      case "experience":
        return "Practical Internship (PKL)";
      case "organization":
        return "Leadership & Community";
      default:
        return "Experience";
    }
  };

  return (
    <div>
      {/* Segmented Pill Timeline Bar */}
      <div className="relative overflow-x-auto no-scrollbar pb-2">
        <div
          role="tablist"
          aria-label="Career and education milestones"
          className="relative flex items-end justify-between gap-2.5 sm:gap-3 min-w-max md:min-w-0 pt-7 pb-2"
        >
          {/* Horizontal connecting track behind pills */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-4 right-4 bottom-[38px] h-px bg-[#262938]"
          />

          {orderedItems.map((item) => {
            const isActive = item.id === activeItem.id;
            const meta = SHORT_LABELS[item.id] ?? {
              label: item.organization,
              date: item.period,
            };

            return (
              <div
                key={item.id}
                className="relative flex-1 flex flex-col items-center gap-2.5 min-w-[118px]"
              >
                {/* Sliding vertical pin marker on active pill */}
                <div className="h-5 flex items-end justify-center -mb-2.5 z-10">
                  {isActive && (
                    <m.div
                      layoutId="timelineActivePin"
                      transition={{ duration: 0.35, ease: EASE_OUT }}
                      aria-hidden="true"
                      className="flex flex-col items-center"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400" />
                      <span className="w-px h-3 bg-fuchsia-400" />
                    </m.div>
                  )}
                </div>

                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "relative z-10 w-full px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]",
                    isActive
                      ? "text-slate-950 border-[#F5A623] font-semibold"
                      : "bg-[#161822] text-zinc-300 border-[#2A2D3E] hover:border-[#F5A623]/60 hover:text-white"
                  )}
                >
                  {isActive && (
                    <m.span
                      layoutId="timelineActivePill"
                      transition={{ duration: 0.35, ease: EASE_OUT }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[#F5A623] -z-10"
                    />
                  )}
                  <span className="relative z-10">{meta.label}</span>
                </button>

                <span
                  className={cn(
                    "text-[11px] font-mono tracking-wide uppercase transition-colors",
                    isActive ? "text-fuchsia-400 font-semibold" : "text-zinc-500"
                  )}
                >
                  {meta.date}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Milestone Detail Panel */}
      <AnimatePresence mode="wait">
        <m.article
          key={activeItem.id}
          role="tabpanel"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: EASE_OUT }}
          className="mt-6 bg-[#161822] border border-[#262938] rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-[#262938]">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-2">
                {getTypeLabel(activeItem.type)}
                <span className="text-zinc-600 mx-2">•</span>
                <span className="text-fuchsia-400">{activeItem.period}</span>
              </p>

              <h3 className="text-lg sm:text-xl font-bold text-zinc-100">
                {activeItem.title}
              </h3>
            </div>

            <div className="md:text-right shrink-0">
              <p className="text-sm font-semibold text-[#F5A623]">
                {activeItem.organization}
              </p>
              {activeItem.location && (
                <p className="text-xs text-zinc-400 mt-0.5">
                  {activeItem.location}
                </p>
              )}
            </div>
          </div>

          <ul className="mt-5 space-y-2.5 text-sm text-zinc-300 leading-relaxed list-disc list-outside ml-4">
            {activeItem.description.map((desc, idx) => (
              <li key={idx}>{desc}</li>
            ))}
          </ul>

          {activeItem.technologies && activeItem.technologies.length > 0 && (
            <div className="mt-6 pt-4 border-t border-[#262938] flex flex-wrap gap-2">
              {activeItem.technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] font-mono px-2.5 py-1 bg-[#0F1016] border border-[#262938] rounded text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </m.article>
      </AnimatePresence>
    </div>
  );
};
