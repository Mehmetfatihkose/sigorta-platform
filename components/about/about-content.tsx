"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Award,
  Building2,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Target,
  Eye,
  HeartHandshake,
  PhoneCall,
} from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { Breadcrumb } from "@/components/ui/breadcrumb";

export function AboutContent() {
  const { agency, about, stats } = useAdminStore();

  const phone = agency?.phone || "+90 (346) 221 82 82";
  const phoneRaw = agency?.phoneRaw || "+903462218282";
  const tobbPlateNo = agency?.tobbPlateNo || "T231127-TC4T";
  const agencyName = agency?.name || "CMN Global Sigorta Aracılık Hizmetleri";
  const heroImage = about?.image || "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&auto=format&fit=crop&q=80";

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Breadcrumb */}
      <div className="bg-slate-900 border-b border-slate-800 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Hakkımızda" }]} />
        </div>
      </div>

      {/* 1. Header Banner with Background Image */}
      <section className="relative bg-[#091528] text-white py-20 lg:py-28 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage}
            alt={`${agencyName} Genel Merkez ve Ekip`}
            fill
            priority
            className="object-cover object-center opacity-30"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#091528] via-[#091528]/85 to-[#091528]/95" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#091528] via-transparent to-[#091528]" />
        </div>
        <div className="absolute inset-0 corporate-grid-lines pointer-events-none opacity-25 z-0" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-wider text-blue-300 backdrop-blur-sm">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{about?.floatingBadgeTitle || "12 Yıllık Kurumsal Güven"} &amp; {about?.floatingBadgeSub || "SEGEM Lisansı"}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white whitespace-pre-line">
            {about?.title || "Geleneksel Sigortacılık Güvenini Kurumsal Risk Yönetimiyle Buluşturuyoruz"}
          </h1>

          <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
            Tek bir sigorta şirketine bağlı kalmadan; 6 anlaşmalı sigorta şirketinin reasürans gücünü müşterilerimizin tam menfaatine sunan lisanslı kurumsal çözüm ortağınızız.
          </p>
        </div>
      </section>

      {/* 2. Key Metrics Bar */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {stats.map((s) => (
              <div key={s.label} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-3xl sm:text-4xl font-black text-blue-600 font-sans">
                  {s.prefix}
                  {s.value}
                  {s.suffix}
                </span>
                <h4 className="text-sm font-bold text-slate-900 mt-1">{s.label}</h4>
                <p className="text-xs text-slate-700 mt-0.5">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Story & Philosophy */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5" />
                <span>{about?.badge || "Kurumsal Kimlik & Tarihçe"}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                {agencyName}
              </h2>
              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>{about?.paragraph1}</p>
                <p>{about?.paragraph2}</p>
                {about?.paragraph3 && <p>{about?.paragraph3}</p>}
              </div>

              {/* Accreditations Grid */}
              <div className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-4 text-xs font-semibold text-slate-800">
                <div className="flex items-center gap-2 p-3 rounded-lg bg-white border border-slate-200">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>TOBB Levha: {tobbPlateNo}</span>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-lg bg-white border border-slate-200">
                  <Award className="w-5 h-5 text-blue-600 shrink-0" />
                  <span>SEDDK &amp; Hazine Lisanslı A Grubu</span>
                </div>
              </div>
            </div>

            {/* Right Feature Showcase */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Misyonumuz</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Bireylerin ve kurumların tüm risklerini bilimsel yöntemlerle analiz ederek, en doğru teminatı en rekabetçi primle ve tam hasar korumasıyla sağlamak.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Eye className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Vizyonumuz</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Türkiye&apos;nin bağımsız sigorta brokerliği alanında en güvenilir, dijital hızı en yüksek ve hasar çözümleme oranı %99.8 olan lider kuruluşu olmak.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3 sm:col-span-2">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Temel Kurumsal Değerlerimiz</h3>
                <div className="grid grid-cols-2 gap-2.5 text-xs text-slate-700 font-semibold pt-1">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    Tam Bağımsız &amp; Şeffaf Danışmanlık
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    Özel Hasar Avukatı &amp; Eksper Takibi
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    6 Anlaşmalı Şirketten Fiyat Havuzu
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    7/24 Kesintisiz VIP Destek Masası
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bottom Executive CTA */}
      <section className="py-16 bg-slate-900 text-white border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <h3 className="text-2xl sm:text-3xl font-black text-white">
            Kurumsal Risklerinizi ve Bireysel Geleceğinizi Güvenceye Alın
          </h3>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            6 sigorta şirketinin güncel tekliflerini 15 dakikada ücretsiz karşılaştırmak için hemen online formu doldurun.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/teklif-al"
              className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-lg shadow-blue-600/30 transition-all hover:-translate-y-0.5"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>6 Şirketten Teklif Karşılaştır</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`tel:${phoneRaw}`}
              className="px-5 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs uppercase tracking-wider border border-slate-700 flex items-center space-x-2 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-amber-400" />
              <span>{phone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
