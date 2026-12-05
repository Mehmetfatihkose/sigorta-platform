"use client";

import React from "react";
import Link from "next/link";
import { AGENCY_INFO } from "@/lib/constants";
import { Sparkles, ArrowRight, PhoneCall, ShieldCheck, MapPin } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="bg-slate-950 text-white py-20 lg:py-28 relative overflow-hidden">
      {/* Subtle Pattern Grid */}
      <div className="absolute inset-0 corporate-grid-lines pointer-events-none opacity-30"></div>
      
      {/* Ambient Blue Backlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-blue-600/20 blur-[140px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl backdrop-blur-xl text-center max-w-4xl mx-auto space-y-8">
          
          {/* Institutional Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>T.C. Hazine & TOBB Akredite Güvence</span>
          </div>

          {/* Heading & Subtitle */}
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Geleceğinizi Şansa Bırakmayın,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-indigo-300">
                Kurumsal Güvenceye
              </span>{" "}
              Alın.
            </h2>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              6 anlaşmalı sigorta şirketinin tekliflerini 15 dakikada tek raporda kıyaslayın, en uygun primi bağımsız danışmanlık ve 7/24 hasar korumasıyla hemen başlatın.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/teklif-al"
              className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm uppercase tracking-wider flex items-center space-x-2 shadow-xl shadow-blue-600/30 transition-all hover:shadow-blue-500/40 hover:-translate-y-0.5"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>6 Şirketten Teklif Karşılaştır</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={`tel:${AGENCY_INFO.phoneRaw}`}
              className="px-7 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-sm flex items-center space-x-2 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-amber-400" />
              <span>{AGENCY_INFO.phone}</span>
            </a>
          </div>

          {/* Location & License Subtext */}
          <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <div className="flex items-center space-x-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              <span>{AGENCY_INFO.address}</span>
            </div>
            <span className="hidden sm:inline text-slate-700">•</span>
            <div>TOBB Levha No: {AGENCY_INFO.tobbPlateNo}</div>
            <span className="hidden sm:inline text-slate-700">•</span>
            <div className="text-emerald-400 font-semibold">T.C. Hazine Kayıtlı</div>
          </div>

        </div>
      </div>
    </section>
  );
}
