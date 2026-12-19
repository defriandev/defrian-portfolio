"use client";

import React, { useState } from "react";
import { TimelineItem } from "@/types";
import { GraduationCap, Briefcase, Users, MapPin } from "lucide-react";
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

export const TimelineInteractive: React.FC<TimelineInteractiveProps> = ({
  items,
}) => {
  // Order chronologically left-to-right like the reference timeline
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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "education":
        return <GraduationCap className="w-4 h-4 text-[#F5A623]" />;
      case "experience":
        return <Briefcase className="w-4 h-4 text-emerald-400" />;
      case "organization":
        return <Users className="w-4 h-4 text-fuchsia-400" />;
      default:
        return <Briefcase className="w-4 h-4 text-[#F5A623]" />;
    }
  };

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
      {/* Segmented Pill Timeline Bar (inspired by reference My Timeline) */}
      <div className="relative overflow-x-auto no-scrollbar pb-2">
        <div
          role="tablist"
          aria-label="Career and education milestones"
          className="relative flex items-end justify-between gap-2.5 sm:gap-3 min-w-max md:min-w-0 pt-6 pb-2"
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
                {/* Vertical pin marker on active pill */}
                {isActive && (
                  <div
                    aria-hidden="true"
                    className="flex flex-col items-center -mb-2.5 z-10"
                  >
                    <span className="w-2 h-2 rounded-full bg-fuchsia-400 shadow-[0_0_8px_rgba(232,121,249,0.75)]" />
                    <span className="w-px h-3.5 bg-fuchsia-400" />
                  </div>
                )}

                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "relative z-10 w-full px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]",
                    isActive
                      ? "bg-[#F5A623] text-slate-950 border-[#F5A623] font-semibold shadow-md shadow-amber-500/15"
                      : "bg-[#161822] text-zinc-300 border-[#2A2D3E] hover:border-[#F5A623]/60 hover:text-white"
                  )}
                >
                  {meta.label}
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
      <article
        key={activeItem.id}
        role="tabpanel"
        className="mt-6 bg-[#161822] border border-[#262938] rounded-2xl p-6 sm:p-8 transition-all duration-200"
      >
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-[#262938]">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 mb-2">
              {getTypeIcon(activeItem.type)}
              <span>{getTypeLabel(activeItem.type)}</span>
              <span className="text-zinc-600">•</span>
              <span className="text-fuchsia-400">{activeItem.period}</span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-zinc-100">
              {activeItem.title}
            </h3>
          </div>

          <div className="md:text-right shrink-0">
            <p className="text-sm font-semibold text-[#F5A623]">
              {activeItem.organization}
            </p>
            {activeItem.location && (
              <p className="inline-flex items-center gap-1 text-xs text-zinc-400 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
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
                className="text-xs px-2.5 py-1 bg-[#1E2130] border border-[#2C3044] rounded-md text-zinc-300 font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </article>
    </div>
  );
};
