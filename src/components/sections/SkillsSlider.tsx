"use client";

import React, { useState } from "react";
import { HorizontalSlider } from "@/components/ui/HorizontalSlider";
import { SkillGroup } from "@/types";
import { cn } from "@/lib/utils";

type FilterOption = "All" | "Frontend" | "Backend & Data" | "Tools";

const FILTER_TABS: FilterOption[] = [
  "All",
  "Frontend",
  "Backend & Data",
  "Tools",
];

interface SkillsSliderProps {
  groups: SkillGroup[];
  header: React.ReactNode;
}

export const SkillsSlider: React.FC<SkillsSliderProps> = ({
  groups,
  header,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const visibleSkills = groups
    .filter((group) =>
      activeFilter === "All" ? true : group.category === activeFilter
    )
    .flatMap((group) =>
      group.skills.map((skill) => ({
        ...skill,
        category: group.category,
      }))
    );

  const filterBar = (
    <div
      className="flex flex-wrap items-center gap-2"
      role="tablist"
      aria-label="Filter skills by category"
    >
      {FILTER_TABS.map((tab) => {
        const isActive = activeFilter === tab;
        return (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => setActiveFilter(tab)}
            className={cn(
              "px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full border transition-all cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600",
              isActive
                ? "bg-slate-900 text-white border-slate-900 shadow-2xs"
                : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900"
            )}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );

  return (
    <HorizontalSlider
      header={header}
      subHeader={filterBar}
      scrollKey={activeFilter}
      ariaLabel="Technical skills horizontal slider"
    >
      <div className="flex gap-4 items-stretch pr-6">
        {visibleSkills.map((skill) => (
          <article
            key={`${skill.category}-${skill.name}`}
            className="min-w-[260px] sm:min-w-[280px] max-w-[280px] snap-start shrink-0 p-4 bg-slate-50/70 border border-slate-200/80 rounded-xl hover:-translate-y-0.5 hover:bg-white hover:border-blue-200 hover:shadow-sm transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="text-sm font-bold text-slate-900">
                  {skill.name}
                </h3>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60 shrink-0">
                  {skill.category}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {skill.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </HorizontalSlider>
  );
};
