"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Send } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { cn } from "@/lib/utils";

const getWhatsAppNumber = () => ["62859", "1838", "75494"].join("");
const SPRING_CHAT = { type: "spring", stiffness: 360, damping: 26 } as const;

export const WhatsAppWidget: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].contact;

  const [selectedTopic, setSelectedTopic] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const handleSelectTopic = (topic: { label: string; text: string }) => {
    setSelectedTopic(topic.label);
    setMessage(topic.text);
  };

  const handleSend = () => {
    const finalMsg =
      message.trim() ||
      (lang === "id"
        ? "Halo Defrian, saya lihat portofolio kamu dan ingin diskusi lebih lanjut."
        : "Hi Defrian, I saw your portfolio and would like to connect.");
    const url = `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(finalMsg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="bg-[var(--surface-1)] border border-[var(--border-strong)] rounded-2xl shadow-2xl overflow-hidden">
      {/* Chat Header */}
      <div className="px-5 py-3.5 bg-[var(--surface-2)] border-b border-[var(--border-main)] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[var(--surface-chip)] border border-[#F5A623]/30 overflow-hidden shrink-0">
            <Image
              src="/images/hero-avatar.png"
              alt="Defrian avatar"
              width={48}
              height={48}
              unoptimized
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div>
            <p className="text-sm font-semibold text-[var(--text-1)] leading-none">
              Defrian
            </p>
            <p className="text-[11px] text-emerald-500 mt-1 flex items-center gap-1.5 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
              <span>{copy.chatStatus}</span>
            </p>
          </div>
        </div>

        <span className="text-xs font-mono text-[var(--text-4)]">WhatsApp</span>
      </div>

      {/* Preview Chat Bubbles */}
      <div className="p-5 space-y-3 bg-[var(--bg-primary)] border-b border-[var(--border-main)]">
        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ ...SPRING_CHAT, delay: 0.08 }}
          className="flex justify-end"
        >
          <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[var(--bubble-visitor-bg)] text-[var(--bubble-visitor-text)] px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed shadow-sm">
            <p>{copy.bubbleVisitor}</p>
            <span className="block text-[10px] opacity-70 text-right mt-1">
              09:12
            </span>
          </div>
        </m.div>

        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ ...SPRING_CHAT, delay: 0.22 }}
          className="flex justify-start"
        >
          <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[var(--surface-chip)] border border-[var(--border-chip)] text-[var(--text-2)] px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed">
            <p>{copy.bubbleReply}</p>
            <span className="block text-[10px] text-[var(--text-4)] mt-1">09:14</span>
          </div>
        </m.div>
      </div>

      {/* Quick Topic Chips + Composer */}
      <div className="p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap gap-2">
          {copy.topics.map((topic) => {
            const isSelected = selectedTopic === topic.label;
            return (
              <m.button
                key={topic.label}
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                transition={SPRING_CHAT}
                onClick={() => handleSelectTopic(topic)}
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer",
                  isSelected
                    ? "bg-[#F5A623]/15 text-[var(--accent-text)] border-[#F5A623]/60"
                    : "bg-[var(--surface-chip)] text-[var(--text-2)] border-[var(--border-chip)] hover:border-[#F5A623]/50"
                )}
              >
                {topic.label}
              </m.button>
            );
          })}
        </div>

        <div className="rounded-xl bg-[var(--surface-2)] border border-[var(--border-main)] focus-within:border-[#F5A623]/60 transition-colors p-3">
          <textarea
            rows={2}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={copy.placeholder}
            aria-label="Message for Defrian on WhatsApp"
            className="w-full bg-transparent text-xs sm:text-sm text-[var(--text-1)] placeholder:text-[var(--text-4)] resize-none focus:outline-none"
          />

          <div className="mt-2 pt-2 border-t border-[var(--border-main)] flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono text-[var(--text-4)]">
              {copy.enterHint}
            </span>

            <m.button
              type="button"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              transition={SPRING_CHAT}
              onClick={handleSend}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#F5A623] hover:bg-[#FBBF24] text-slate-950 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.sendBtn}</span>
            </m.button>
          </div>
        </div>
      </div>
    </div>
  );
};
