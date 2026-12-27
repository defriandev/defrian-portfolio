"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Download, Sun, Moon } from "lucide-react";
import { AnimatePresence, m, useScroll, useReducedMotion } from "motion/react";
import { Magnetic } from "@/components/motion/Magnetic";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { UI_COPY } from "@/data/translations";
import { cn } from "@/lib/utils";

const SPRING_NAV = { type: "spring", stiffness: 420, damping: 32, mass: 0.8 } as const;

export const Navbar: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const copy = UI_COPY[lang].nav;

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { scrollYProgress } = useScroll();

  const navItems = [
    { label: copy.stack, href: "/#skills", id: "skills" },
    { label: copy.about, href: "/#about", id: "about" },
    { label: copy.experience, href: "/#experience", id: "experience" },
    { label: copy.projects, href: "/#projects", id: "projects" },
    { label: copy.contact, href: "/#contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const sectionIds = ["home", "skills", "about", "experience", "projects", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
      observer.disconnect();
    };
  }, []);

  const langSwitcher = (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center rounded-full bg-[var(--surface-2)] border border-[var(--border-main)] p-0.5 text-[11px] font-mono"
    >
      {(["id", "en"] as const).map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            className={cn(
              "relative px-2 py-1 rounded-full uppercase transition-colors cursor-pointer",
              active
                ? "text-[var(--bg-primary)] font-bold"
                : "text-[var(--text-3)] hover:text-[var(--text-1)]"
            )}
          >
            {active && (
              <m.span
                layoutId="navLangPill"
                transition={shouldReduceMotion ? { duration: 0 } : SPRING_NAV}
                className="absolute inset-0 rounded-full bg-[var(--text-1)] -z-0"
              />
            )}
            <span className="relative z-10">{code}</span>
          </button>
        );
      })}
    </div>
  );

  const themeToggle = (
    <m.button
      type="button"
      onClick={toggleTheme}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
      transition={SPRING_NAV}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Mode Siang (Light)" : "Mode Malam (Dark)"}
      className="w-8 h-8 rounded-full bg-[var(--surface-2)] border border-[var(--border-main)] hover:border-[#F5A623]/60 text-[var(--text-2)] hover:text-[var(--accent-text)] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
    >
      {theme === "dark" ? (
        <Sun className="w-3.5 h-3.5" aria-hidden="true" />
      ) : (
        <Moon className="w-3.5 h-3.5" aria-hidden="true" />
      )}
    </m.button>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Thin top scroll-progress bar */}
      <m.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress, transformOrigin: "0% 50%" }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#F5A623] z-50 pointer-events-none"
      />

      <div
        className={cn(
          "mx-auto transition-[max-width,padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] px-4 sm:px-6",
          isScrolled ? "max-w-4xl pt-3.5" : "max-w-5xl pt-5 lg:px-8"
        )}
      >
        <div
          className={cn(
            "pointer-events-auto flex items-center justify-between transition-[background-color,border-color,box-shadow,padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] rounded-full",
            isScrolled
              ? "backdrop-blur-md border border-[var(--border-strong)] shadow-xl shadow-black/15 px-4 sm:px-5 py-2"
              : "bg-transparent border border-transparent px-1 py-1"
          )}
          style={isScrolled ? { backgroundColor: "var(--nav-pill-bg)" } : undefined}
        >
          {/* Minimal Brand with Amber Dot */}
          <Link
            href="/#home"
            className="group inline-flex items-center gap-1 text-base font-bold tracking-tight text-[var(--text-1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded-full px-1 shrink-0"
          >
            <span>{isScrolled ? "db" : "defrianbagus"}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623] inline-block transition-transform duration-300 group-hover:scale-150" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-3 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]",
                    isActive
                      ? "text-[var(--accent-text)]"
                      : "text-[var(--text-3)] hover:text-[var(--text-1)]"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <m.span
                      layoutId="activeNavDot"
                      transition={shouldReduceMotion ? { duration: 0 } : SPRING_NAV}
                      className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-1.5 h-1.5 rounded-full bg-[#F5A623]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Language + Theme Toggle + Pill CTA */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            {langSwitcher}
            {themeToggle}
            <Magnetic>
              <m.a
                href="/cv/Defrian_Bagus_Dewanta_Putra_CV.pdf"
                download
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                transition={SPRING_NAV}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full bg-[#F5A623] text-slate-950 hover:bg-[#FBBF24] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
              >
                <span>{copy.downloadCv}</span>
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
              </m.a>
            </Magnetic>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-1.5">
            {langSwitcher}
            {themeToggle}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-[var(--text-3)] hover:text-[var(--text-1)] hover:bg-[var(--surface-3)] rounded-full focus:outline-none focus:ring-2 focus:ring-[#F5A623] transition-transform active:scale-[0.95] cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <m.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto md:hidden mt-3 pt-3 pb-4 px-2 bg-[var(--surface-1)]/98 backdrop-blur-lg border border-[var(--border-strong)] rounded-2xl shadow-2xl"
            >
              <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "px-4 py-2.5 text-sm font-medium rounded-xl transition-colors",
                        isActive
                          ? "text-[var(--accent-text)] bg-[#F5A623]/12"
                          : "text-[var(--text-2)] hover:bg-[var(--surface-3)]"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <div className="pt-2 mt-2 border-t border-[var(--border-main)] px-2">
                  <a
                    href="/cv/Defrian_Bagus_Dewanta_Putra_CV.pdf"
                    download
                    onClick={() => setIsOpen(false)}
                    className="w-full inline-flex items-center justify-center gap-1.5 text-sm font-semibold px-4 py-2.5 bg-[#F5A623] text-slate-950 rounded-full hover:bg-[#FBBF24] transition-colors active:scale-[0.98]"
                  >
                    <span>{copy.downloadCv}</span>
                    <Download className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </nav>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
