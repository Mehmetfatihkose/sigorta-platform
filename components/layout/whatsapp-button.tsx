"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";

export function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);
  const { agency } = useAdminStore();

  useEffect(() => {
    // Show gentle tooltip after 4 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  const whatsappLink = agency.whatsappNumber
    ? `https://wa.me/${agency.whatsappNumber}?text=Merhaba,%20${encodeURIComponent(agency.shortName || "CMN Sigorta")}%27dan%20teklif%20almak%20istiyorum.`
    : "https://wa.me/905058638285?text=Merhaba,%20CMN%20Global%20Sigorta%27dan%20teklif%20almak%20istiyorum.";

  return (
    <div className="fixed bottom-20 md:bottom-8 right-5 z-40 flex flex-col items-end group">
      {/* Tooltip bubble */}
      {showTooltip && (
        <div className="mb-2 bg-white text-slate-800 text-xs py-2 px-3.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300 max-w-[220px]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
          <p className="leading-snug font-medium">
            Hızlı teklif ve canlı destek için WhatsApp&apos;tan yazın!
          </p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            className="text-slate-400 hover:text-slate-600 ml-1 p-0.5"
            aria-label="Kapat"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-600/30 hover:scale-110 active:scale-95 transition-all duration-300 relative"
        aria-label="WhatsApp İle İletişime Geçin"
      >
        <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-25" />
        <MessageCircle className="w-7 h-7 fill-white stroke-none relative z-10" />
      </a>
    </div>
  );
}
