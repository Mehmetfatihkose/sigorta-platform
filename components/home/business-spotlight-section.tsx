"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Briefcase,
  Building2,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  Coins,
  Activity,
  Layers,
} from "lucide-react";
import { AGENCY_INFO } from "@/lib/constants";

export function BusinessSpotlightSection() {
  return (
    <section className="bg-white py-20 lg:py-28 border-b border-slate-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT: RICH BUSINESS & OFFICE COMPOSITE VISUAL */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/90 bg-slate-100 aspect-[4/3] sm:aspect-[16/11]">
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&auto=format&fit=crop&q=80"
                alt="Kurumsal İşyeri Sigortası Plaza ve Fabrika Risk Yönetimi"
                fill
                className="object-cover object-center hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent"></div>
            </div>

            {/* Floating Live Badge 1: Kar Kaybı Koruması (Top Left) */}
            <div className="absolute -top-4 -left-3 sm:-left-5 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 shadow-xl border border-slate-200/90 flex items-center space-x-3 z-20">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-slate-900 leading-tight">İş Durması & Kar Kaybı</div>
                <div className="text-[11px] text-slate-500 font-medium">Sabit Gider Güvencesi</div>
              </div>
            </div>

            {/* Floating Live Badge 2: %100 Vergi Avantajı (Bottom Right) */}
            <div className="absolute -bottom-5 -right-3 sm:right-6 bg-slate-900 text-white rounded-2xl p-4 shadow-xl border border-slate-800 flex items-center space-x-3 z-20">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                <Coins className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">%100 Gider Yazma</div>
                <div className="text-xs text-slate-300">Kurumlar Vergisi Matrah İndirimi</div>
              </div>
            </div>
          </div>

          {/* RIGHT: BUSINESS CONTENT & COVERAGE DETAILS */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-wider">
              <Briefcase className="w-3.5 h-3.5 text-blue-600" />
              <span>KURUMSAL & TİCARİ GÜVENCE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              İşletmenizi, Fabrikanızı ve Sermayenizi Güvenceye Alın
            </h2>

            <p className="text-slate-600 text-base leading-relaxed">
              KOBİ&apos;lerden büyük sanayi kuruluşlarına kadar; binanızı, demirbaşlarınızı, makine parkurunuzu, stoktaki emtianızı ve çalışanlarınızı 6 anlaşmalı sigorta şirketinin özel kurumsal şartlarıyla tek bir poliçede koruyoruz.
            </p>

            {/* 4 Core Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <div className="flex items-center space-x-2 text-xs font-bold text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Yangın, Su & Doğal Afet</span>
                </div>
                <p className="text-[11px] text-slate-500 pl-6">
                  Bina, dekorasyon, demirbaş ve stok mallara tam koruma.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <div className="flex items-center space-x-2 text-xs font-bold text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>İşveren Mali Mesuliyet</span>
                </div>
                <p className="text-[11px] text-slate-500 pl-6">
                  İş kazalarında personele ve SGK rücularına karşı kalkan.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <div className="flex items-center space-x-2 text-xs font-bold text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Makine Kırılması & Elektronik</span>
                </div>
                <p className="text-[11px] text-slate-500 pl-6">
                  Üretim makineleri, sunucular ve trafo arızaları güvencede.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <div className="flex items-center space-x-2 text-xs font-bold text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Ücretsiz Risk Mühendisliği</span>
                </div>
                <p className="text-[11px] text-slate-500 pl-6">
                  Yerinde tesis analizi ve doğru muafiyet optimizasyonu.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <Link
                href="/teklif-al?product=isyeri-sigortasi"
                className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5"
              >
                <span>İşyeri Teklifi Al</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={`tel:${AGENCY_INFO.phoneRaw}`}
                className="px-5 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-wider flex items-center space-x-2 transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-blue-600" />
                <span>Kurumsal Danışman: {AGENCY_INFO.phone}</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
