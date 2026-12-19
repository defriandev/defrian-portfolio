"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";

const getEmailAddress = () => ["defrianbagus1", "gmail.com"].join("@");
const getWhatsAppUrl = () =>
  ["https://wa.me/", "62859", "1838", "75494"].join("");

export const EmailActions: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const email = getEmailAddress();
    try {
      if (
        typeof navigator !== "undefined" &&
        navigator.clipboard &&
        window.isSecureContext
      ) {
        await navigator.clipboard.writeText(email);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = email;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        textArea.remove();
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const handleSendEmail = () => {
    const email = getEmailAddress();
    window.location.href = `mailto:${email}?subject=Inquiry%20from%20Portfolio`;
  };

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopyEmail}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 bg-[#161822] border border-[#2A2D3D] rounded-lg hover:bg-[#1C1F2B] hover:text-white transition-all active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
        aria-label="Copy email address"
      >
        <span aria-live="polite" className="inline-flex items-center gap-1.5">
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span className="text-emerald-400 font-semibold">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </span>
      </button>

      <button
        type="button"
        onClick={handleSendEmail}
        className="inline-flex items-center justify-center gap-1.5 text-xs px-3 py-1.5 font-semibold rounded-lg bg-[#F5A623] text-slate-950 hover:bg-[#FBBF24] shadow-sm transition-all cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
      >
        <span>Send Email</span>
        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
};

export const WhatsAppActionButton: React.FC<{
  label?: string;
  className?: string;
}> = ({
  label = "Message on WhatsApp",
  className = "inline-flex items-center gap-1 font-semibold text-[#F5A623] underline hover:text-[#FBBF24] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded",
}) => {
  const handleOpenWhatsApp = () => {
    window.open(getWhatsAppUrl(), "_blank", "noopener,noreferrer");
  };

  return (
    <button
      type="button"
      onClick={handleOpenWhatsApp}
      className={className}
    >
      {label}
    </button>
  );
};
