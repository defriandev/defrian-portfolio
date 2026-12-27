"use client";

import React from "react";
import { m, useReducedMotion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";

interface LangFadeProps {
  children: React.ReactNode;
  className?: string;
}

export const LangFade: React.FC<LangFadeProps> = ({ children, className }) => {
  const { lang } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      key={lang}
      initial={{ opacity: 0.35, filter: "blur(3px)", y: 2 }}
      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </m.div>
  );
};
