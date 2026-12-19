import React from "react";
import Image from "next/image";
import { SkillGroup } from "@/types";

interface SkillsSliderProps {
  groups: SkillGroup[];
  header: React.ReactNode;
}

export const SkillsSlider: React.FC<SkillsSliderProps> = ({
  groups,
  header,
}) => {
  const allSkills = groups.flatMap((group) =>
    group.skills.map((skill) => ({
      ...skill,
      category: group.category,
    }))
  );

  const durationSeconds = Math.max(24, Math.round(allSkills.length * 1.8));

  return (
    <div className="space-y-8">
      {header}

      {/* Unified Continuous Horizontal Marquee Strip (pauses on hover) */}
      <div
        aria-label="Technical skills logo marquee"
        className="relative overflow-hidden py-2"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#0F1016] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#0F1016] to-transparent z-10"
        />

        <div
          style={
            {
              "--marquee-duration": `${durationSeconds}s`,
            } as React.CSSProperties
          }
          className="flex w-max animate-marquee"
        >
          {[0, 1].map((copyIndex) => (
            <div
              key={copyIndex}
              aria-hidden={copyIndex === 1 ? "true" : undefined}
              className="flex items-center gap-4 sm:gap-5 pr-4 sm:pr-5 shrink-0"
            >
              {allSkills.map((skill, idx) => (
                <div
                  key={`${copyIndex}-${skill.category}-${skill.name}-${idx}`}
                  className="flex items-center gap-3.5 px-4 sm:px-5 py-3 bg-[#161822] border border-[#262938] rounded-xl hover:bg-[#1C1F2B] hover:border-[#F5A623]/50 transition-all duration-200 shrink-0"
                >
                  {skill.icon && (
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/95 border border-white/10 p-2 flex items-center justify-center shrink-0">
                      <Image
                        src={skill.icon}
                        alt={`${skill.name} logo`}
                        width={36}
                        height={36}
                        unoptimized
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                  <span className="text-sm sm:text-base font-semibold text-zinc-100 whitespace-nowrap">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
