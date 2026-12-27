"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { CONTACT_INFO } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";

export const Footer: React.FC = () => {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang];

  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-main)] py-12 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[var(--border-main)]">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <Link
              href="/#home"
              className="flex items-center gap-1 text-base font-bold tracking-tight"
            >
              <span className="text-[var(--accent-text)]">Defrian</span>
              <span className="text-[var(--text-3)] font-mono text-xs">.dev</span>
            </Link>
            <p className="text-xs text-[var(--text-3)] mt-1">{copy.footer.subtitle}</p>
          </div>

          {/* Quick Section Links */}
          <nav className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-[var(--text-3)]">
            <Link href="/#home" className="hover:text-[var(--accent-text)] transition-colors">
              {copy.footer.home}
            </Link>
            <Link href="/#skills" className="hover:text-[var(--accent-text)] transition-colors">
              {copy.nav.stack}
            </Link>
            <Link href="/#about" className="hover:text-[var(--accent-text)] transition-colors">
              {copy.nav.about}
            </Link>
            <Link href="/#experience" className="hover:text-[var(--accent-text)] transition-colors">
              {copy.nav.experience}
            </Link>
            <Link href="/#projects" className="hover:text-[var(--accent-text)] transition-colors">
              {copy.nav.projects}
            </Link>
            <Link href="/#contact" className="hover:text-[var(--accent-text)] transition-colors">
              {copy.nav.contact}
            </Link>
          </nav>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-2">
            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 text-[var(--text-3)] hover:text-[var(--text-1)] hover:bg-[var(--surface-3)] rounded-lg transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 text-[var(--text-3)] hover:text-[var(--accent-text)] hover:bg-[var(--surface-3)] rounded-lg transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <Link
              href="/#home"
              aria-label="Scroll back to top"
              className="p-2 text-[var(--text-3)] hover:text-[var(--text-1)] hover:bg-[var(--surface-3)] rounded-lg transition-colors ml-1"
            >
              <ArrowUp className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Copyright notice */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[var(--text-4)] gap-2">
          <p>{copy.footer.rights}</p>
          <p className="font-mono text-[11px] text-[var(--text-4)]">
            {copy.footer.builtWith}
          </p>
        </div>
      </div>
    </footer>
  );
};
