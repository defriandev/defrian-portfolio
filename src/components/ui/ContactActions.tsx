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
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-all active:scale-[0.98] cursor-pointer shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        aria-label="Copy email address"
      >
        <span aria-live="polite" className="inline-flex items-center gap-1.5">
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              <span className="text-emerald-700 font-semibold">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </span>
      </button>

      <button
        type="button"
        onClick={handleSendEmail}
        className="inline-flex items-center justify-center gap-1.5 text-xs px-3 py-1.5 font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 shadow-sm transition-all cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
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
  className = "inline-flex items-center gap-1 font-semibold underline hover:text-blue-950 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded",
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
