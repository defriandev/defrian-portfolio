"use client";

import React, { useState, useMemo } from "react";
import { Flame } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { GitHubYearActivity, GitHubContributionDay } from "@/lib/github";
import { LangFade } from "@/components/motion/LangFade";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { Reveal } from "@/components/motion/Primitives";
import { CONTACT_INFO } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface GitHubActivityProps {
  yearsData: GitHubYearActivity[];
}

const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

const LEVEL_COLORS: Record<1 | 2 | 3 | 4, { top: string; front: string; side: string }> = {
  1: { top: "#B45309", front: "#92400E", side: "#78350F" },
  2: { top: "#D97706", front: "#B45309", side: "#78350F" },
  3: { top: "#F59E0B", front: "#D97706", side: "#92400E" },
  4: { top: "#FDE047", front: "#F5A623", side: "#B45309" },
};

const SPRING_PILL = { type: "spring", stiffness: 420, damping: 30 } as const;

function formatShortDate(isoDate: string, lang: "en" | "id"): string {
  const parts = isoDate.split("-").map(Number);
  if (parts.length !== 3) return isoDate;
  const [, month, day] = parts;
  const months = lang === "id" ? MONTHS_ID : MONTHS_EN;
  return `${day} ${months[(month - 1) % 12]}`;
}

function formatTooltipDate(isoDate: string, lang: "en" | "id"): string {
  const parts = isoDate.split("-").map(Number);
  if (parts.length !== 3) return isoDate;
  const d = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  return new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-US", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(d);
}

export const GitHubActivity: React.FC<GitHubActivityProps> = ({ yearsData }) => {
  const shouldReduceMotion = useReducedMotion();
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].activity;

  const [selectedYear, setSelectedYear] = useState<number>(
    yearsData[0]?.year ?? 2026
  );
  const [hoveredDay, setHoveredDay] = useState<GitHubContributionDay | null>(
    null
  );

  const activeData =
    yearsData.find((item) => item.year === selectedYear) ?? yearsData[0];

  const { orderedDays, maxCount, monthMarkers, activePinDay } = useMemo(() => {
    if (!activeData) {
      return {
        orderedDays: [] as GitHubContributionDay[],
        maxCount: 4,
        monthMarkers: [] as { label: string; weekIndex: number }[],
        activePinDay: null as GitHubContributionDay | null,
      };
    }

    // Back-to-front draw order: dayOfWeek 0..6, then weekIndex 0..52
    const sorted = [...activeData.days].sort((a, b) =>
      a.dayOfWeek !== b.dayOfWeek
        ? a.dayOfWeek - b.dayOfWeek
        : a.weekIndex - b.weekIndex
    );

    const maxC = Math.max(
      4,
      ...activeData.days.map((d) => d.count)
    );

    const monthsList = lang === "id" ? MONTHS_ID : MONTHS_EN;
    const seenMonth = new Set<number>();
    const markers: { label: string; weekIndex: number }[] = [];

    for (const day of [...activeData.days].sort((a, b) =>
      a.date.localeCompare(b.date)
    )) {
      const [y, m] = day.date.split("-").map(Number);
      if (y === activeData.year && !seenMonth.has(m)) {
        seenMonth.add(m);
        markers.push({
          label: monthsList[m - 1],
          weekIndex: day.weekIndex,
        });
      }
    }

    const peak = activeData.peakDay
      ? activeData.days.find((d) => d.date === activeData.peakDay?.date) ?? null
      : null;

    return {
      orderedDays: sorted,
      maxCount: maxC,
      monthMarkers: markers,
      activePinDay: peak,
    };
  }, [activeData, lang]);

  if (!activeData) return null;

  const focusedDay = hoveredDay ?? activePinDay;

  // Oblique 3D projection geometry matching reference
  const startX = 76;
  const startY = 96;
  const colStep = 15.6;
  const rowSkewX = -5.5;
  const rowStepY = 14.2;
  const barW = 11.2;
  const barSkewX = -4.2;
  const barSkewY = 9.5;

  const getBasePos = (weekIndex: number, dayOfWeek: number) => ({
    x: startX + weekIndex * colStep + dayOfWeek * rowSkewX,
    y: startY + dayOfWeek * rowStepY,
  });

  const getBarHeight = (count: number) => {
    if (count <= 0) return 0;
    return 12 + (count / maxCount) * 62;
  };

  return (
    <section
      id="activity"
      className="py-20 md:py-28 bg-[var(--bg-primary)] border-t border-[var(--border-main)]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10">
            <LangFade>
              <p className="font-mono text-xs tracking-wider text-[var(--accent-text)] mb-2">
                {copy.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-1)] leading-tight">
                {copy.titleLine1}
                <br />
                {copy.titleLine2}
              </h2>
            </LangFade>

            {/* Right: Year Switcher + Real Contribution Count */}
            <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
              <div
                role="tablist"
                aria-label="Select GitHub contribution year"
                className="inline-flex items-center rounded-xl bg-[var(--surface-1)] border border-[var(--border-main)] p-1 gap-1"
              >
                {yearsData.map((y) => {
                  const isActive = y.year === activeData.year;
                  return (
                    <button
                      key={y.year}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setSelectedYear(y.year);
                        setHoveredDay(null);
                      }}
                      className={cn(
                        "relative px-3 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer",
                        isActive
                          ? "text-slate-950 font-bold"
                          : "text-[var(--text-3)] hover:text-[var(--text-1)]"
                      )}
                    >
                      {isActive && (
                        <m.span
                          layoutId="activityYearPill"
                          transition={
                            shouldReduceMotion ? { duration: 0 } : SPRING_PILL
                          }
                          className="absolute inset-0 rounded-lg bg-[#F5A623] -z-0"
                        />
                      )}
                      <span className="relative z-10">{y.year}</span>
                    </button>
                  );
                })}
              </div>

              <div className="md:text-right">
                <p className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-1)] font-mono leading-none">
                  {activeData.total}
                </p>
                <p className="text-xs text-[var(--text-3)] mt-1.5 font-mono">
                  {copy.contributionsIn} {activeData.year}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Main 3D Oblique Contribution Graph Card */}
        <Reveal delay={0.08}>
          <div className="bg-[var(--surface-1)] border border-[var(--border-main)] rounded-2xl p-4 sm:p-6 overflow-hidden">
            {/* Top Meta Row: Streak + Active Day Callout */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="inline-flex items-center gap-2">
                {activeData.longestStreak.days > 0 && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5A623]/10 border border-[#F5A623]/30 text-xs font-mono text-[var(--accent-text)]">
                    <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {activeData.longestStreak.days}
                      {copy.streakSuffix}
                    </span>
                    <span className="text-[var(--text-3)] hidden sm:inline">
                      ({formatShortDate(activeData.longestStreak.startDate, lang)} –{" "}
                      {formatShortDate(activeData.longestStreak.endDate, lang)})
                    </span>
                  </span>
                )}
              </div>

              {focusedDay && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--surface-chip)] border border-[var(--border-chip)] text-xs font-mono">
                  <span className="text-[var(--text-1)] font-semibold">
                    {formatTooltipDate(focusedDay.date, lang)}
                  </span>
                  <span className="text-[var(--text-4)]">•</span>
                  <span className="text-[var(--accent-text)]">
                    {focusedDay.count === 0
                      ? copy.noContributions
                      : `${focusedDay.count} ${
                          focusedDay.count === 1
                            ? copy.contributionSingular
                            : copy.contributionPlural
                        }`}
                  </span>
                </div>
              )}
            </div>

            {/* 3D Isometric Oblique Calendar SVG */}
            <div className="overflow-x-auto no-scrollbar">
              <div className="min-w-[720px]">
                <svg
                  viewBox="0 0 920 222"
                  className="w-full h-auto select-none overflow-visible"
                  role="img"
                  aria-label={`GitHub 3D contribution graph for ${activeData.year}`}
                >
                  {/* Day-of-week labels along left slant */}
                  {[
                    { row: 1, label: "Mon" },
                    { row: 3, label: "Wed" },
                    { row: 5, label: "Fri" },
                  ].map((d) => {
                    const pos = getBasePos(0, d.row);
                    return (
                      <text
                        key={d.label}
                        x={pos.x - 14}
                        y={pos.y + 8}
                        textAnchor="end"
                        fill="var(--text-4)"
                        className="text-[10px] font-mono"
                      >
                        {d.label}
                      </text>
                    );
                  })}

                  {/* Render cells back-to-front */}
                  {orderedDays.map((day) => {
                    const { x, y } = getBasePos(day.weekIndex, day.dayOfWeek);
                    const h = getBarHeight(day.count);
                    const isFocused = focusedDay?.date === day.date;

                    const basePts = `${x},${y} ${x + barW},${y} ${x + barW + barSkewX},${y + barSkewY} ${x + barSkewX},${y + barSkewY}`;

                    if (h === 0 || day.level === 0) {
                      return (
                        <polygon
                          key={day.date}
                          points={basePts}
                          fill={isFocused ? "var(--border-strong)" : "var(--gantt-empty)"}
                          stroke="var(--surface-1)"
                          strokeWidth={0.8}
                          onMouseEnter={() => setHoveredDay(day)}
                          onClick={() => setHoveredDay(day)}
                          className="cursor-pointer transition-colors"
                        />
                      );
                    }

                    const colors = LEVEL_COLORS[day.level];
                    const topPts = `${x},${y - h} ${x + barW},${y - h} ${x + barW + barSkewX},${y + barSkewY - h} ${x + barSkewX},${y + barSkewY - h}`;
                    const frontPts = `${x + barSkewX},${y + barSkewY - h} ${x + barW + barSkewX},${y + barSkewY - h} ${x + barW + barSkewX},${y + barSkewY} ${x + barSkewX},${y + barSkewY}`;
                    const sidePts = `${x + barW},${y - h} ${x + barW},${y} ${x + barW + barSkewX},${y + barSkewY} ${x + barW + barSkewX},${y + barSkewY - h}`;

                    return (
                      <g
                        key={day.date}
                        onMouseEnter={() => setHoveredDay(day)}
                        onClick={() => setHoveredDay(day)}
                        className="cursor-pointer"
                      >
                        {/* Front face */}
                        <polygon
                          points={frontPts}
                          fill={colors.front}
                          stroke={isFocused ? "var(--text-1)" : "var(--bg-primary)"}
                          strokeWidth={isFocused ? 0.9 : 0.4}
                        />
                        {/* Right side face */}
                        <polygon
                          points={sidePts}
                          fill={colors.side}
                          stroke={isFocused ? "var(--text-1)" : "var(--bg-primary)"}
                          strokeWidth={isFocused ? 0.9 : 0.4}
                        />
                        {/* Top face */}
                        <polygon
                          points={topPts}
                          fill={colors.top}
                          stroke={isFocused ? "var(--text-1)" : "var(--bg-primary)"}
                          strokeWidth={isFocused ? 1 : 0.4}
                        />
                        {/* Active pin marker */}
                        {isFocused && (
                          <g className="pointer-events-none">
                            <line
                              x1={x + barW / 2 + barSkewX / 2}
                              y1={y + barSkewY / 2 - h}
                              x2={x + barW / 2 + barSkewX / 2}
                              y2={y + barSkewY / 2 - h - 18}
                              stroke="var(--accent-text)"
                              strokeWidth={1.2}
                            />
                            <circle
                              cx={x + barW / 2 + barSkewX / 2}
                              cy={y + barSkewY / 2 - h - 20}
                              r={2.8}
                              fill="var(--accent-text)"
                            />
                          </g>
                        )}
                      </g>
                    );
                  })}

                  {/* Month labels along bottom axis */}
                  {monthMarkers.map((mItem) => {
                    const pos = getBasePos(mItem.weekIndex, 6);
                    return (
                      <text
                        key={mItem.label}
                        x={pos.x}
                        y={pos.y + 24}
                        fill="var(--text-4)"
                        className="text-[10px] font-mono"
                      >
                        {mItem.label}
                      </text>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Footer Attribution */}
            <div className="mt-3 pt-3 border-t border-[var(--border-main)] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[var(--text-4)]">
              <span>
                {activeData.source === "graphql"
                  ? copy.graphqlSource
                  : copy.publicSource}
              </span>
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-3)] hover:text-[var(--accent-text)] transition-colors"
              >
                github.com/{CONTACT_INFO.githubHandle.replace("@", "")} &rarr;
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
