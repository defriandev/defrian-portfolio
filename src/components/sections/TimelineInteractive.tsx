"use client";

import React, { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { TimelineItem } from "@/types";
import { useLanguage } from "@/context/LanguageContext";
import { TIMELINE_ID_OVERRIDES, UI_COPY } from "@/data/translations";
import { cn } from "@/lib/utils";

interface TimelineInteractiveProps {
  items: TimelineItem[];
}

interface GanttRowConfig {
  id: string;
  orgLabel: string;
  plural: boolean;
  monogram: string;
  bars: {
    itemId: string;
    labelEn: string;
    labelId: string;
    leftPct: number;
    widthPct: number;
    tone: "amber" | "dark" | "muted" | "outline";
    activeDot?: boolean;
  }[];
}

const GANTT_ROWS: GanttRowConfig[] = [
  {
    id: "kuanta",
    orgLabel: "PT Kuanta Prima Indonesia",
    plural: false,
    monogram: "KP",
    bars: [
      {
        itemId: "pkl-experience",
        labelEn: "Frontend Intern (PKL)",
        labelId: "Magang Frontend (PKL)",
        leftPct: 76,
        widthPct: 24,
        tone: "amber",
        activeDot: true,
      },
    ],
  },
  {
    id: "kkn",
    orgLabel: "KKN-BBK 8 Universitas Airlangga",
    plural: false,
    monogram: "KK",
    bars: [
      {
        itemId: "kkn-bbk-8-2026",
        labelEn: "Group Leader",
        labelId: "Ketua Kelompok",
        leftPct: 68,
        widthPct: 16,
        tone: "dark",
      },
    ],
  },
  {
    id: "pkm",
    orgLabel: "PKM-KC Universitas Airlangga",
    plural: false,
    monogram: "PK",
    bars: [
      {
        itemId: "pkm-kc-2026",
        labelEn: "Team Leader",
        labelId: "Ketua Tim PKM",
        leftPct: 54,
        widthPct: 18,
        tone: "muted",
      },
    ],
  },
  {
    id: "himti",
    orgLabel: "HIMTI Universitas Airlangga",
    plural: true,
    monogram: "HM",
    bars: [
      {
        itemId: "org-inisialisasi-himti",
        labelEn: "Init",
        labelId: "Inisialisasi",
        leftPct: 6,
        widthPct: 14,
        tone: "outline",
      },
      {
        itemId: "org-psdm-himti",
        labelEn: "Head of PSDM",
        labelId: "Kepala PSDM",
        leftPct: 24,
        widthPct: 30,
        tone: "dark",
      },
    ],
  },
];

const EASE_SILK = [0.16, 1, 0.3, 1] as const;
const SPRING_BAR = { type: "spring", stiffness: 420, damping: 28 } as const;

export const TimelineInteractive: React.FC<TimelineInteractiveProps> = ({
  items,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].experience;
  const [selectedId, setSelectedId] = useState<string>("pkl-experience");

  const rawSelected =
    items.find((item) => item.id === selectedId) ?? items[0];

  const localized =
    rawSelected && lang === "id" && TIMELINE_ID_OVERRIDES[rawSelected.id]
      ? {
          ...rawSelected,
          ...TIMELINE_ID_OVERRIDES[rawSelected.id],
        }
      : rawSelected;

  const barToneClasses = {
    amber:
      "bg-[#F5A623] text-slate-950 font-semibold border border-[#F5A623] shadow-sm shadow-amber-500/20",
    dark: "bg-[#222536] text-zinc-100 border border-[#32364C] hover:border-[#F5A623]/60",
    muted:
      "bg-[#1B1E2B] text-zinc-200 border border-[#2C3044] hover:border-[#F5A623]/60",
    outline:
      "bg-transparent text-zinc-300 border border-[#3A3E54] hover:border-[#F5A623]/60",
  };

  return (
    <div className="space-y-6">
      {/* Gantt Matrix Card */}
      <div className="bg-[#161822] border border-[#262938] rounded-2xl overflow-hidden">
        <div className="overflow-x-auto no-scrollbar">
          <div className="min-w-[680px] p-5 sm:p-6">
            {/* Time Axis Header */}
            <div className="grid grid-cols-12 items-center pb-3 border-b border-[#262938] text-[11px] font-mono text-zinc-500">
              <div className="col-span-4">{copy.orgRoleHeader}</div>
              <div className="col-span-8 relative flex justify-between items-center pr-2">
                <span>2024</span>
                <span>2025</span>
                <span>2026</span>
                <span className="text-[#F5A623] font-semibold">{copy.today}</span>
              </div>
            </div>

            {/* Education Top Row */}
            <div
              onClick={() => setSelectedId("edu-unair")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedId("edu-unair");
                }
              }}
              className={cn(
                "grid grid-cols-12 items-center py-3.5 border-b border-[#262938]/80 cursor-pointer transition-colors rounded-lg px-1 -mx-1",
                selectedId === "edu-unair" ? "bg-[#F5A623]/[0.06]" : "hover:bg-[#1C1F2B]/50"
              )}
            >
              <div className="col-span-4 flex items-center gap-2.5 pr-3">
                <span className="w-7 h-7 rounded-lg bg-[#0F1016] border border-[#262938] text-[10px] font-mono font-bold text-[#F5A623] flex items-center justify-center shrink-0">
                  UA
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-zinc-300 truncate">
                    {copy.education}
                  </p>
                  <p className="text-[11px] text-zinc-500 font-mono">2023–2027</p>
                </div>
              </div>
              <div className="col-span-8 relative">
                <m.div
                  initial={shouldReduceMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.65, ease: EASE_SILK }}
                  style={{ transformOrigin: "0% 50%" }}
                  className={cn(
                    "w-full px-3 py-1.5 rounded-lg text-xs font-medium border truncate transition-colors",
                    selectedId === "edu-unair"
                      ? "bg-[#F5A623]/15 border-[#F5A623]/60 text-[#F5A623]"
                      : "bg-[#0F1016]/80 border-[#262938] text-zinc-300"
                  )}
                >
                  {copy.educationDegree}
                </m.div>
              </div>
            </div>

            {/* Experience & Organization Rows */}
            <div className="relative divide-y divide-[#262938]/70">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-[33.3333%] right-0 grid grid-cols-3"
              >
                <div className="border-l border-dashed border-[#262938]" />
                <div className="border-l border-dashed border-[#262938]" />
                <div className="border-l border-dashed border-[#262938] border-r-2 border-r-[#F5A623]/70" />
              </div>

              {GANTT_ROWS.map((row, rowIdx) => (
                <div
                  key={row.id}
                  className="grid grid-cols-12 items-center py-4 relative z-10"
                >
                  <div className="col-span-4 flex items-center gap-3 pr-3">
                    <span className="w-8 h-8 rounded-lg bg-[#0F1016] border border-[#262938] text-[11px] font-mono font-bold text-zinc-200 flex items-center justify-center shrink-0">
                      {row.monogram}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-zinc-100 truncate">
                        {row.orgLabel}
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        {row.plural ? copy.rolePlural : copy.roleSingle}
                      </p>
                    </div>
                  </div>

                  <div className="col-span-8 relative h-9 flex items-center">
                    {row.bars.map((bar, barIdx) => {
                      const isSelected = selectedId === bar.itemId;
                      return (
                        <m.button
                          key={bar.itemId}
                          type="button"
                          onClick={() => setSelectedId(bar.itemId)}
                          initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
                          whileInView={{ scaleX: 1, opacity: 1 }}
                          viewport={{ once: true, margin: "-40px" }}
                          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                          transition={{
                            scaleX: {
                              duration: 0.55,
                              delay: 0.08 * rowIdx + 0.06 * barIdx,
                              ease: EASE_SILK,
                            },
                            opacity: {
                              duration: 0.35,
                              delay: 0.08 * rowIdx + 0.06 * barIdx,
                            },
                            y: SPRING_BAR,
                            scale: SPRING_BAR,
                          }}
                          style={{
                            left: `${bar.leftPct}%`,
                            width: `${bar.widthPct}%`,
                            transformOrigin: "0% 50%",
                          }}
                          className={cn(
                            "absolute h-8 px-2.5 rounded-lg text-[11px] sm:text-xs flex items-center justify-between gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]",
                            barToneClasses[bar.tone],
                            isSelected &&
                              bar.tone !== "amber" &&
                              "ring-1 ring-[#F5A623] border-[#F5A623] text-white"
                          )}
                        >
                          <span className="truncate">
                            {lang === "id" ? bar.labelId : bar.labelEn}
                          </span>
                          {bar.activeDot && (
                            <span
                              aria-hidden="true"
                              className="w-2 h-2 rounded-full bg-[#0F1016] border-2 border-white shrink-0"
                            />
                          )}
                        </m.button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Role Detail Drawer */}
        {localized && (
          <div className="border-t border-[#262938] bg-[#12141D] p-5 sm:p-7">
            <AnimatePresence mode="wait">
              <m.div
                key={`${lang}-${localized.id}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: EASE_SILK }}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-zinc-100">
                      {localized.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-[#F5A623]">
                      {localized.organization}
                      {localized.location ? ` • ${localized.location}` : ""}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-zinc-400 shrink-0">
                    {localized.period}
                  </span>
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed list-disc list-outside ml-4">
                  {localized.description.map((desc, idx) => (
                    <li key={idx}>{desc}</li>
                  ))}
                </ul>

                {localized.technologies && localized.technologies.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-[#262938]/80 flex flex-wrap gap-1.5">
                    {localized.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2 py-0.5 bg-[#0F1016] border border-[#262938] rounded text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </m.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};
