"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Mail, MessageCircle } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { WhatsAppWidget } from "@/components/ui/WhatsAppWidget";
import { CONTACT_INFO } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { LangFade } from "@/components/motion/LangFade";
import { Reveal } from "@/components/motion/Primitives";

const SPRING_CARD = { type: "spring", stiffness: 380, damping: 26 } as const;

export const Contact: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].contact;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleOpenWhatsApp = () => {
    const url = ["https://wa.me/", "62859", "1838", "75494"].join("");
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleEmailClick = async () => {
    const email = ["defrianbagus1", "gmail.com"].join("@");
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 1800);
      } else {
        window.location.href = `mailto:${email}?subject=Inquiry%20from%20Portfolio`;
      }
    } catch {
      window.location.href = `mailto:${email}?subject=Inquiry%20from%20Portfolio`;
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 md:py-28 bg-[var(--bg-closing)] border-t border-[var(--border-main)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-0 w-[440px] h-[440px] rounded-full bg-gradient-to-tl from-[#F5A623]/12 via-transparent to-transparent blur-3xl -z-0"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <Reveal className="lg:col-span-6">
            <LangFade>
              <p className="font-mono text-xs tracking-wider text-[var(--accent-text)] mb-2">
                {copy.eyebrow}
              </p>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-1)] leading-[1.08] mb-4">
                {copy.titleLine1}
                <br />
                {copy.titleLine2}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-3)] leading-relaxed mb-8 max-w-md">
                {copy.description}
              </p>
            </LangFade>

            {/* 2x2 Interactive Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <m.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={SPRING_CARD}
                onClick={handleOpenWhatsApp}
                className="text-left p-4 rounded-xl bg-[var(--surface-1)] border border-[#F5A623]/45 hover:border-[#F5A623] transition-colors group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
              >
                <div className="flex items-center justify-between mb-3">
                  <MessageCircle className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-4)] group-hover:text-[var(--accent-text)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true" />
                </div>
                <p className="text-sm font-bold text-[var(--text-1)]">WhatsApp</p>
                <p className="text-xs font-mono text-[var(--text-3)] mt-0.5">
                  {CONTACT_INFO.whatsappDisplay}
                </p>
                <p className="text-[11px] font-mono text-[var(--accent-text)] mt-1">
                  {copy.waSub}
                </p>
              </m.button>

              <m.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={SPRING_CARD}
                onClick={handleEmailClick}
                className="text-left p-4 rounded-xl bg-[var(--surface-1)] border border-[var(--border-main)] hover:border-[#F5A623]/60 transition-colors group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
              >
                <div className="flex items-center justify-between mb-3">
                  {copiedEmail ? (
                    <Check className="w-5 h-5 text-emerald-500" aria-hidden="true" />
                  ) : (
                    <Mail className="w-5 h-5 text-[var(--text-2)] group-hover:text-[var(--accent-text)] transition-colors" aria-hidden="true" />
                  )}
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-4)] group-hover:text-[var(--accent-text)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true" />
                </div>
                <p className="text-sm font-bold text-[var(--text-1)]">Email</p>
                <p className="text-xs font-mono text-[var(--text-3)] mt-0.5 truncate">
                  {copiedEmail ? copy.emailSubCopied : "defrianbagus1@gmail.com"}
                </p>
                <p className="text-[11px] font-mono text-[var(--text-4)] mt-1">
                  {copy.emailSubDefault}
                </p>
              </m.button>

              <m.a
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={SPRING_CARD}
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-[var(--surface-1)] border border-[var(--border-main)] hover:border-[#F5A623]/60 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
              >
                <div className="flex items-center justify-between mb-3">
                  <LinkedinIcon className="w-5 h-5 text-[var(--text-2)] group-hover:text-[var(--accent-text)] transition-colors" />
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-4)] group-hover:text-[var(--accent-text)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true" />
                </div>
                <p className="text-sm font-bold text-[var(--text-1)]">LinkedIn</p>
                <p className="text-xs font-mono text-[var(--text-3)] mt-0.5">in/defrian</p>
                <p className="text-[11px] font-mono text-[var(--text-4)] mt-1">
                  {copy.linkedinSub}
                </p>
              </m.a>

              <m.a
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={SPRING_CARD}
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-[var(--surface-1)] border border-[var(--border-main)] hover:border-[#F5A623]/60 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
              >
                <div className="flex items-center justify-between mb-3">
                  <GithubIcon className="w-5 h-5 text-[var(--text-2)] group-hover:text-[var(--accent-text)] transition-colors" />
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-4)] group-hover:text-[var(--accent-text)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true" />
                </div>
                <p className="text-sm font-bold text-[var(--text-1)]">GitHub</p>
                <p className="text-xs font-mono text-[var(--text-3)] mt-0.5">
                  {CONTACT_INFO.githubHandle}
                </p>
                <p className="text-[11px] font-mono text-[var(--text-4)] mt-1">
                  {copy.githubSub}
                </p>
              </m.a>
            </div>
          </Reveal>

          {/* Right Column: Interactive WhatsApp Chat Composer */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <WhatsAppWidget />
          </Reveal>
        </div>
      </div>
    </section>
  );
};
