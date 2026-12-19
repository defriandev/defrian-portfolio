import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Mail, ArrowUpRight, MessageSquare } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { EmailActions, WhatsAppActionButton } from "@/components/ui/ContactActions";
import { CONTACT_INFO } from "@/data/portfolio";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Primitives";

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 md:py-28 bg-[#0B0C11] border-t border-[#262938]/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            badge="Contact"
            title="Let's Build Something Together."
            description="Whether you have an upcoming project, an internship opening, or just want to connect, feel free to reach out."
          />
        </Reveal>

        <Stagger className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start" staggerDelay={0.07}>
          {/* Main Contact Card */}
          <StaggerItem className="md:col-span-7">
            <div className="bg-[#161822] border border-[#262938] rounded-2xl p-6 sm:p-8 hover:border-[#F5A623]/40 transition-all duration-300">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 mb-5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Open for Internship</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-zinc-100 mb-3">
                Direct Communication
              </h3>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-6">
                I am actively seeking a Frontend Developer internship in Indonesia for next semester.
                The fastest way to reach me is via email,{" "}
                <WhatsAppActionButton
                  label="WhatsApp"
                  className="text-[#F5A623] hover:underline font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded"
                />
                , or LinkedIn.
              </p>

              {/* Email Box */}
              <div className="p-4 bg-[#0F1016] rounded-xl border border-[#262938] flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 transition-colors hover:border-[#F5A623]/40">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#161822] border border-[#262938] text-[#F5A623]">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 font-medium block">Direct Email</span>
                    <span className="text-sm font-semibold text-zinc-200">
                      Protected against scrapers
                    </span>
                  </div>
                </div>

                <EmailActions />
              </div>

              <p className="text-xs text-zinc-500 font-mono">
                Typical response time: Within 24 hours on business days.
              </p>
            </div>
          </StaggerItem>

          {/* Social Profiles & Channels */}
          <StaggerItem className="md:col-span-5 space-y-4">
            {/* GitHub Card */}
            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-5 bg-[#161822] border border-[#262938] rounded-xl hover:border-[#F5A623]/50 hover:-translate-y-0.5 transition-all duration-200 group active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#0F1016] border border-[#2A2D3D] text-zinc-100 group-hover:border-[#F5A623]/40 transition-colors">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-zinc-100 group-hover:text-[#F5A623] transition-colors">
                    GitHub Profile
                  </h3>
                  <p className="text-xs text-zinc-400">{CONTACT_INFO.githubHandle} • Code repositories</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#F5A623] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true" />
            </a>

            {/* LinkedIn Card */}
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-5 bg-[#161822] border border-[#262938] rounded-xl hover:border-[#F5A623]/50 hover:-translate-y-0.5 transition-all duration-200 group active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#0A66C2]/15 border border-[#0A66C2]/30 text-[#38BDF8] group-hover:scale-105 transition-transform duration-200">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-zinc-100 group-hover:text-[#F5A623] transition-colors">
                    LinkedIn Network
                  </h3>
                  <p className="text-xs text-zinc-400">Professional profile &amp; background</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#F5A623] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true" />
            </a>

            {/* Quick Consultation / Chat Note */}
            <div className="p-5 bg-[#161822] border border-[#F5A623]/25 rounded-xl hover:border-[#F5A623]/50 transition-colors">
              <div className="flex items-start gap-3">
                <MessageSquare className="w-5 h-5 text-[#F5A623] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-mono font-bold text-[#F5A623] uppercase tracking-wider">
                    Internship Inquiries &amp; WhatsApp
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                    Looking for a Frontend Developer intern next semester? Reach out via email or{" "}
                    <WhatsAppActionButton
                      label="message me on WhatsApp"
                      className="inline-flex items-center gap-1 font-semibold text-zinc-200 underline decoration-[#F5A623]/60 hover:text-[#F5A623] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded"
                    />
                    .
                  </p>
                </div>
              </div>
            </div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
};
