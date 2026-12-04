import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HorizontalSlider } from "@/components/ui/HorizontalSlider";
import { CertificateShowcase } from "@/components/ui/CertificateShowcase";
import { TIMELINE_ITEMS } from "@/data/portfolio";
import { CertificateItem } from "@/types";
import { GraduationCap, Briefcase, Users, Calendar, MapPin } from "lucide-react";
import { Reveal } from "@/components/motion/Primitives";

interface ExperienceProps {
  certificates?: CertificateItem[];
}

export const Experience: React.FC<ExperienceProps> = ({ certificates = [] }) => {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "education":
        return <GraduationCap className="w-4 h-4 text-blue-600" />;
      case "experience":
        return <Briefcase className="w-4 h-4 text-emerald-600" />;
      case "organization":
        return <Users className="w-4 h-4 text-indigo-600" />;
      default:
        return <Briefcase className="w-4 h-4 text-blue-600" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "education":
        return "Education";
      case "experience":
        return "Practical Internship (PKL)";
      case "organization":
        return "Organization";
      default:
        return "Experience";
    }
  };

  return (
    <section
      id="experience"
      className="py-20 md:py-28 bg-white border-t border-slate-200/80 overflow-visible"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 overflow-visible">
        <HorizontalSlider
          ariaLabel="Background and milestones horizontal timeline"
          header={
            <Reveal>
              <SectionHeading
                badge="Experience & Education"
                title="Background & Milestones."
                description="Academic foundation, practical internship experience (PKL), and collaborative organizational activities in informatics and software development."
              />
            </Reveal>
          }
        >
          {/* Horizontal Timeline Track with top line & dots */}
          <div className="relative flex gap-6 items-stretch pt-7 pr-6 min-w-max">
            {/* Horizontal connecting line along the top */}
            <div
              aria-hidden="true"
              className="absolute left-6 right-6 top-2.5 h-px bg-slate-200"
            />

            {TIMELINE_ITEMS.map((item) => (
              <article
                key={item.id}
                className="relative min-w-[88vw] sm:min-w-[460px] md:min-w-[520px] max-w-[520px] snap-start shrink-0 flex flex-col group"
              >
                {/* Top Timeline Dot */}
                <div
                  aria-hidden="true"
                  className="absolute left-6 -top-7 w-5 h-5 rounded-full bg-white border-2 border-slate-300 group-hover:border-blue-600 flex items-center justify-center transition-colors duration-200 shadow-xs z-10"
                >
                  <span className="w-2 h-2 rounded-full bg-blue-600/80 group-hover:bg-blue-600 transition-colors" />
                </div>

                {/* Uniform-height Milestone Card */}
                <div className="flex-1 flex flex-col justify-between bg-slate-50/70 border border-slate-200/80 rounded-xl p-5 sm:p-6 transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-md">
                  <div>
                    {/* Header metadata */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-white border border-slate-200 text-slate-700 shadow-2xs">
                        {getTypeIcon(item.type)}
                        <span>{getTypeLabel(item.type)}</span>
                      </div>

                      <div className="flex items-center gap-1 text-xs text-slate-600 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                        <span>{item.period}</span>
                      </div>
                    </div>

                    {/* Title and Organization */}
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600 font-medium mt-0.5 mb-4">
                      <span>{item.organization}</span>
                      {item.location && (
                        <>
                          <span className="text-slate-300">•</span>
                          <span className="inline-flex items-center gap-1 text-xs text-slate-600">
                            <MapPin className="w-3 h-3 text-slate-500" aria-hidden="true" />
                            {item.location}
                          </span>
                        </>
                      )}
                    </div>

                    {/* Bullet points description */}
                    <ul className="space-y-2 mb-4 text-xs sm:text-sm text-slate-600 list-disc list-outside ml-4 leading-relaxed">
                      {item.description.map((desc, idx) => (
                        <li key={idx}>{desc}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Relevant technologies */}
                  {item.technologies && item.technologies.length > 0 && (
                    <div className="pt-3 border-t border-slate-200/60 flex flex-wrap gap-1.5">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-2 py-0.5 bg-white border border-slate-200 rounded text-slate-700 font-medium shadow-2xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </HorizontalSlider>

        {/* Certificates Compact Row with Hover Preview & Click Lightbox */}
        <CertificateShowcase certificates={certificates} />
      </div>
    </section>
  );
};
