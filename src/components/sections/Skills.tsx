import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SKILL_GROUPS } from "@/data/portfolio";
import { Code, Wrench, Database } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Primitives";

export const Skills: React.FC = () => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Frontend":
        return <Code className="w-5 h-5 text-blue-600" />;
      case "Backend & Data":
        return <Database className="w-5 h-5 text-blue-600" />;
      default:
        return <Wrench className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <section id="skills" className="py-20 md:py-28 bg-white border-t border-slate-200/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            badge="Technical Skills"
            title="Tools & Technologies."
            description="A curated overview of my frontend specializations, developer tooling, and complementary software engineering capabilities."
          />
        </Reveal>

        <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch" staggerDelay={0.07}>
          {SKILL_GROUPS.map((group) => (
            <StaggerItem key={group.category} className="flex">
              <div className="w-full flex flex-col bg-slate-50/70 border border-slate-200/90 rounded-2xl p-6 sm:p-7 hover:border-slate-300 hover:shadow-sm transition-all duration-300 group/card">
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs group-hover/card:scale-105 transition-transform duration-200">
                    {getCategoryIcon(group.category)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{group.category}</h3>
                    <span className="text-xs text-blue-600 font-medium">
                      {group.skills.length} Technologies
                    </span>
                  </div>
                </div>

                {/* Category Description */}
                <p className="text-xs sm:text-sm text-slate-600 mb-6 leading-relaxed">
                  {group.description}
                </p>

                {/* Skills List with Staggered Fade-in per group & subtle hover lift */}
                <Stagger className="flex-1 space-y-2.5" staggerDelay={0.06}>
                  {group.skills.map((skill) => (
                    <StaggerItem key={skill.name} yOffset={10}>
                      <div className="p-3 bg-white border border-slate-200/80 rounded-xl hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-xs transition-all duration-200 group cursor-default">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                            {skill.name}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 leading-normal">
                          {skill.description}
                        </p>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Working Style line */}
        <Reveal delay={0.1}>
          <div className="mt-8 p-4 bg-slate-50/70 border border-slate-200/80 rounded-xl text-xs sm:text-sm text-slate-600">
            <span className="font-semibold text-slate-900">Working Style:</span>{" "}
            Team leadership, cross-team coordination with backend/QA/PM, and cross-layer bug investigation.
          </div>
        </Reveal>
      </div>
    </section>
  );
};
