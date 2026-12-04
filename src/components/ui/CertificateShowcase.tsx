"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Award, X, Maximize2 } from "lucide-react";
import { CertificateItem } from "@/types";

interface CertificateShowcaseProps {
  certificates: CertificateItem[];
}

export const CertificateShowcase: React.FC<CertificateShowcaseProps> = ({
  certificates,
}) => {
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
    <div className="mt-10 pt-8 border-t border-slate-200/70 overflow-visible">
      <div className="flex items-center gap-2 mb-4">
        <Award className="w-4 h-4 text-slate-500" aria-hidden="true" />
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-600">
          Certificates &amp; Training
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-visible">
        {certificates.map((cert) => (
          <div key={cert.id} className="relative group overflow-visible">
            {/* Compact Certificate Card Button */}
            <button
              type="button"
              onClick={() => setSelectedCert(cert)}
              aria-label={`Preview certificate: ${cert.name}`}
              className="w-full text-left flex items-center justify-between gap-3 p-3 bg-slate-50/60 border border-slate-200/80 rounded-lg hover:bg-white hover:border-blue-200 hover:shadow-xs transition-all duration-200 cursor-pointer active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-16 h-11 shrink-0 rounded border border-slate-200 bg-white overflow-hidden">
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
                  <p className="text-xs sm:text-sm font-semibold text-slate-800 truncate group-hover:text-blue-600 transition-colors">
                    {cert.name}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5 truncate">
                    {cert.issuer} • {cert.issuedDate}
                  </p>
                </div>
              </div>

              <Maximize2
                className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 shrink-0 transition-colors"
                aria-hidden="true"
              />
            </button>

            {/* Desktop Hover Pop-up Preview (pointer-events-none to prevent flicker) */}
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-50 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 origin-bottom"
            >
              <div className="w-[420px] sm:w-[480px] bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden p-2.5">
                <div className="aspect-[4/3] w-full rounded-lg bg-slate-50 border border-slate-100 overflow-hidden flex items-center justify-center">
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
                  <p className="text-xs font-bold text-slate-900">{cert.name}</p>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    {cert.issuer} • {cert.issuedDate}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal (Click / Touch / Keyboard) */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.name}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-200/80">
              <div className="min-w-0">
                <h4 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                  {selectedCert.name}
                </h4>
                <p className="text-xs text-slate-600">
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
                className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 sm:p-6 bg-slate-50 flex items-center justify-center max-h-[80vh] overflow-auto">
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
