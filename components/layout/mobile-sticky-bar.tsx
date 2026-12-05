"use client";

import React from "react";
import Link from "next/link";
import { Phone, Sparkles, MessageCircle } from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";

export function MobileStickyBar() {
  const { agency } = useAdminStore();

  const whatsappLink = agency.whatsappNumber
    ? `https://wa.me/${agency.whatsappNumber}?text=Merhaba,%20${encodeURIComponent(agency.shortName || "CMN Sigorta")}%27dan%20teklif%20almak%20istiyorum.`
    : "https://wa.me/905058638285?text=Merhaba,%20CMN%20Global%20Sigorta%27dan%20teklif%20almak%20istiyorum.";

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 px-3 py-2.5 shadow-2xl flex items-center gap-2">
      <a
        href={`tel:${agency.phoneRaw}`}
        className="flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-slate-100 text-slate-800 font-bold text-xs hover:bg-slate-200 transition-colors"
      >
        <Phone className="w-4 h-4 text-blue-600" />
        <span>Hemen Ara</span>
      </a>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
      </a>

      <Link
        href="/teklif-al"
        className="flex-1 flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs shadow-md shadow-blue-600/20 active:scale-[0.98] transition-transform"
      >
        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
        <span>Teklif Al</span>
      </Link>
    </div>
  );
}
