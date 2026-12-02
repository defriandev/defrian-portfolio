import React from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TIMELINE_ITEMS } from "@/data/portfolio";
import { CertificateItem } from "@/types";
import { GraduationCap, Briefcase, Users, Calendar, MapPin, Award } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/ScrollReveal";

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
    <section id="experience" className="py-20 md:py-28 bg-white border-t border-slate-200/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            badge="Experience & Education"
            title="Background & Milestones."
            description="Academic foundation, practical internship experience (PKL), and collaborative organizational activities in informatics and software development."
          />
        </ScrollReveal>

        <StaggerContainer className="relative border-l border-slate-200 ml-3 sm:ml-4 pl-6 sm:pl-8 space-y-10" staggerDelay={0.15}>
          {TIMELINE_ITEMS.map((item) => (
            <StaggerItem key={item.id} className="relative group">
              {/* Timeline marker node */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-white border-2 border-slate-300 group-hover:border-blue-600 flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-slate-400 group-hover:bg-blue-600 transition-colors" />
              </div>

              {/* Card Container */}
              <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-5 sm:p-6 transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-md">
                {/* Header metadata */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-white border border-slate-200 text-slate-700 shadow-2xs">
                    {getTypeIcon(item.type)}
                    <span>{getTypeLabel(item.type)}</span>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-slate-600 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Title and Organization */}
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600 font-medium mt-0.5 mb-4">
                  <span>{item.organization}</span>
                  {item.location && (
                    <>
                      <span className="text-slate-300">•</span>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-600">
                        <MapPin className="w-3 h-3 text-slate-500" />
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
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Certificates Compact Row (only rendered when image files exist in public/images/certs/) */}
        {certificates.length > 0 && (
          <ScrollReveal delay={0.15}>
            <div className="mt-10 pt-8 border-t border-slate-200/70">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-4 h-4 text-slate-500" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Certificates &amp; Training
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {certificates.map((cert) => (
                  <figure
                    key={cert.id}
                    className="flex items-center gap-3 p-3 bg-slate-50/50 border border-slate-200/70 rounded-lg"
                  >
                    <div className="w-16 h-11 shrink-0 rounded border border-slate-200 bg-white overflow-hidden">
                      <Image
                        src={cert.image}
                        alt={cert.alt}
                        width={cert.width}
                        height={cert.height}
                        sizes="64px"
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <figcaption className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-slate-800 truncate">
                        {cert.name}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {cert.issuer} • {cert.issuedDate}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
};
