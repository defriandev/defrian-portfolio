"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { CertificateItem } from "@/types";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";

interface CertificateShowcaseProps {
  certificates: CertificateItem[];
}

export const CertificateShowcase: React.FC<CertificateShowcaseProps> = ({
  certificates,
}) => {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].experience;
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedCert) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedCert(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCert]);

  if (certificates.length === 0) {
    return null;
  }

  return (
    <div className="mt-12 pt-8 border-t border-[var(--border-main)] overflow-visible">
      <h3 className="text-xs font-mono uppercase tracking-widest text-[var(--text-3)] mb-4">
        {copy.certificatesHeading}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-visible">
        {certificates.map((cert) => (
          <div key={cert.id} className="relative group overflow-visible">
            {/* Compact Certificate Card Button */}
            <button
              type="button"
              onClick={() => setSelectedCert(cert)}
              aria-label={`Preview certificate: ${cert.name}`}
              className="w-full text-left flex items-center justify-between gap-3 p-3 bg-[var(--surface-1)] border border-[var(--border-main)] rounded-xl hover:bg-[var(--surface-2)] hover:border-[#F5A623]/50 transition-all duration-200 cursor-pointer active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-16 h-11 shrink-0 rounded border border-[var(--border-strong)] bg-white overflow-hidden">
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
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-[var(--text-1)] truncate group-hover:text-[var(--accent-text)] transition-colors">
                    {cert.name}
                  </p>
                  <p className="text-xs text-[var(--text-3)] mt-0.5 truncate">
                    {cert.issuer} • {cert.issuedDate}
                  </p>
                </div>
              </div>

              <span className="text-[11px] font-mono text-[var(--text-4)] group-hover:text-[var(--accent-text)] shrink-0 transition-colors">
                {copy.viewCert}
              </span>
            </button>

            {/* Desktop Hover Pop-up Preview */}
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-50 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 origin-bottom"
            >
              <div className="w-[420px] sm:w-[480px] bg-[var(--surface-1)] border border-[var(--border-strong)] rounded-xl shadow-2xl overflow-hidden p-2.5">
                <div className="aspect-[4/3] w-full rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-main)] overflow-hidden flex items-center justify-center">
                  <Image
                    src={cert.image}
                    alt={cert.alt}
                    width={cert.width}
                    height={cert.height}
                    sizes="480px"
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="px-1.5 pt-2.5 pb-1">
                  <p className="text-xs font-bold text-[var(--text-1)]">{cert.name}</p>
                  <p className="text-[11px] text-[var(--text-3)] mt-0.5">
                    {cert.issuer} • {cert.issuedDate}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.name}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-[var(--surface-1)] rounded-2xl border border-[var(--border-strong)] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-[var(--border-main)]">
              <div className="min-w-0">
                <h4 className="text-sm sm:text-base font-bold text-[var(--text-1)] truncate">
                  {selectedCert.name}
                </h4>
                <p className="text-xs text-[var(--text-3)]">
                  {selectedCert.issuer} • {selectedCert.issuedDate}
                  {selectedCert.credentialId
                    ? ` • ID: ${selectedCert.credentialId}`
                    : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="p-2 rounded-lg text-[var(--text-3)] hover:text-[var(--text-1)] hover:bg-[var(--surface-2)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 sm:p-6 bg-[var(--bg-secondary)] flex items-center justify-center max-h-[80vh] overflow-auto">
              <Image
                src={selectedCert.image}
                alt={selectedCert.alt}
                width={selectedCert.width}
                height={selectedCert.height}
                sizes="(max-width: 768px) 100vw, 768px"
                className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
