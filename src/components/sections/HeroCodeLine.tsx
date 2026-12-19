"use client";

import React, { useState, useEffect } from "react";
import { useReducedMotion } from "motion/react";

const PHRASES = [
  "react, next.js & typescript",
  "clean api & state boundaries",
  "accessible, responsive ui",
];

export const HeroCodeLine: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(PHRASES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    const currentPhrase = PHRASES[phraseIdx];
    let delay = isDeleting ? 34 : 58;

    if (!isDeleting && charCount === currentPhrase.length) {
      delay = 2200;
    } else if (isDeleting && charCount === 0) {
      delay = 260;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charCount < currentPhrase.length) {
          setCharCount((prev) => prev + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charCount > 0) {
          setCharCount((prev) => prev - 1);
        } else {
          setIsDeleting(false);
          setPhraseIdx((prev) => (prev + 1) % PHRASES.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, phraseIdx, shouldReduceMotion]);

  const displayedText = shouldReduceMotion
    ? PHRASES[0]
    : PHRASES[phraseIdx].slice(0, charCount);

  return (
    <p
      className="font-mono text-xs sm:text-sm text-zinc-400 mb-8 min-h-[1.5rem] animate-hero-item"
      style={{ animationDelay: "130ms" }}
    >
      <span className="text-emerald-400 font-semibold">#</span>{" "}
      i craft interfaces with{" "}
      <span className="text-zinc-200">{displayedText}</span>
      <span
        aria-hidden="true"
        className="inline-block w-[2px] h-4 bg-fuchsia-400 align-middle ml-1 animate-cursor-blink"
      />
    </p>
  );
};
