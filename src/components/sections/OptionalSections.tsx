import React from "react";
import { ArrowUpRight, Quote } from "lucide-react";
import { RECOMMENDATIONS, CLIENT_WORK } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const Recommendations: React.FC = () => {
  if (RECOMMENDATIONS.length === 0) {
    return null;
  }

  return (
    <section
      id="recommendations"
      className="py-16 md:py-24 bg-[var(--bg-secondary)] border-t border-[var(--border-main)]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Recommendations"
          title="Colleague & Mentor Feedback."
          description="Direct feedback from teammates and supervisors."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {RECOMMENDATIONS.map((item, idx) => (
            <blockquote
              key={`${item.name}-${idx}`}
              className="p-6 bg-[var(--surface-1)] border border-[var(--border-main)] rounded-xl flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <Quote className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
                <p className="text-sm sm:text-base text-[var(--text-2)] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="pt-3 border-t border-[var(--border-main)]">
                <p className="text-sm font-semibold text-[var(--text-1)]">{item.name}</p>
                <p className="text-xs text-[var(--text-3)]">
                  {item.role}, {item.company}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

export const ClientWork: React.FC = () => {
  const visibleWork = CLIENT_WORK.filter((item) => item.permissionToShow);

  if (visibleWork.length === 0) {
    return null;
  }

  return (
    <section
      id="client-work"
      className="py-16 md:py-24 bg-[var(--bg-primary)] border-t border-[var(--border-main)]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Client Work"
          title="Selected Client Engagements."
          description="Published with client permission."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleWork.map((item, idx) => (
            <article
              key={`${item.name}-${idx}`}
              className="p-6 bg-[var(--surface-1)] border border-[var(--border-main)] rounded-xl flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-base font-bold text-[var(--text-1)]">{item.name}</h3>
                  <span className="text-xs font-medium text-[var(--text-3)] bg-[var(--surface-chip)] border border-[var(--border-chip)] px-2.5 py-0.5 rounded-full">
                    {item.industry}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-3)] mb-2">
                  <span className="font-semibold text-[var(--text-1)]">Scope:</span> {item.scope}
                </p>
                <p className="text-xs sm:text-sm text-[var(--text-3)]">
                  <span className="font-semibold text-[var(--text-1)]">Result:</span> {item.result}
                </p>
              </div>
              {item.link && (
                <div>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-text)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded"
                  >
                    <span>Visit project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
