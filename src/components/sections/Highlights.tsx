import React from "react";
import { CountUp, Stagger, StaggerItem } from "@/components/motion/Primitives";

const HIGHLIGHTS = [
  {
    value: 8,
    suffix: "+",
    label: "LMS Features Built",
    context: "Frontend Internship (React & Go APIs)",
  },
  {
    value: 7,
    suffix: "-person",
    label: "Cross-Functional Team",
    context: "Frontend, Backend, QA & PM",
  },
  {
    value: 135,
    suffix: "",
    label: "Students Onboarded",
    context: "PSDM HIMTI Orientation Program",
  },
];

export const Highlights: React.FC = () => {
  return (
    <section
      aria-label="Key Highlights"
      className="py-8 bg-white border-t border-slate-200/80"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Stagger
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6"
          staggerDelay={0.07}
        >
          {HIGHLIGHTS.map((item) => (
            <StaggerItem key={item.label}>
              <div className="p-4 sm:p-5 rounded-xl bg-slate-50/70 border border-slate-200/80 flex flex-col">
                <span className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-mono">
                  <CountUp value={item.value} suffix={item.suffix} />
                </span>
                <span className="text-sm font-semibold text-slate-800 mt-1">
                  {item.label}
                </span>
                <span className="text-xs text-slate-600 mt-0.5">
                  {item.context}
                </span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
};
