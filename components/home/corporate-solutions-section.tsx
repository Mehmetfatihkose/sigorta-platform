"use client";

import React from "react";
import Link from "next/link";
import {
  Building2,
  ShieldCheck,
  Truck,
  HardHat,
  Lock,
  Landmark,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
} from "lucide-react";
import { AGENCY_INFO } from "@/lib/constants";

export const CORPORATE_SERVICES = [
  {
    id: "filo",
    title: "Kurumsal Araç Filo Yönetimi",
    icon: Truck,
    description: "10 ve üzeri şirket aracınız için tavan filo iskontosu, tek merkezden hasar yönetimi ve kesintisiz ikame araç desteği.",
    points: ["Toplu filo fiyatlama avantajı", "Özel atanmış kurumsal hasar uzmanı", "Segmentine uygun ikame araç tedariği"],
  },
  {
    id: "fabrika",
    title: "Endüstriyel Tesis & Yangın All-Risk",
    icon: Building2,
    description: "Fabrika, üretim tesisi ve lojistik depolarınız için bina, makine parkuru, emtia ve iş durması/kar kaybı güvencesi.",
    points: ["Ücretsiz yerinde risk mühendisliği", "Kar kaybı ve sabit gider teminatı", "Uluslararası reasürans gücü"],
  },
  {
    id: "yonetici",
    title: "Yönetici Sorumluluk (D&O)",
    icon: ShieldCheck,
    description: "Yönetim kurulu üyeleri ve C-level yöneticilerin yönetsel kararlarından doğabilecek resmi ve hukuki davalara karşı tam koruma.",
    points: ["Kişisel mal varlığı koruması", "Yüksek hukuki savunma limitleri", "Hissedar ve regülatör davaları kapsamı"],
  },
  {
    id: "insaat",
    title: "İnşaat & Montaj All-Risk (CAR/EAR)",
    icon: HardHat,
    description: "Konut, altyapı ve sanayi inşaatı projelerinde şantiye, iş makineleri, doğal afetler ve 3. şahıs mali mesuliyet koruması.",
    points: ["Genişletilmiş bakım devresi teminatı", "Çevre yapılara verilen zarar güvencesi", "Şantiye iş makineleri kaskosu"],
  },
  {
    id: "siber",
    title: "Siber Riskler & Veri Koruma Sigortası",
    icon: Lock,
    description: "Fidye yazılım saldırıları, veri sızıntıları, sistem çökmesi ve KVKK idari para cezalarına karşı yeni nesil kurumsal kalkan.",
    points: ["Siber şantaj ve fidye tazminatı", "Adli bilişim ve kriz yönetimi", "KVKK idari para cezaları desteği"],
  },
  {
    id: "kefalet",
    title: "Finansal Kefalet Sigortası",
    icon: Landmark,
    description: "Kamu ve özel sektör ihalelerinde banka kredi limitlerinizi tüketmeyen, teminat mektubu yerine geçen Hazine onaylı kefalet senedi.",
    points: ["Banka kredi limitini bloke etmez", "Geçici ve kesin teminat mektubu", "Hızlı mali analiz ve onay"],
  },
];

export function CorporateSolutionsSection() {
  return (
    <section className="bg-slate-900 text-white py-20 lg:py-28 relative overflow-hidden">
      {/* Subtle Grid Lines */}
      <div className="absolute inset-0 corporate-grid-lines pointer-events-none opacity-30"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5" />
            <span>B2B & Endüstriyel Risk Yönetimi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Şirketiniz ve Sermayeniz İçin Kurumsal Kalkan
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            KOBİ&apos;lerden holdinglere kadar şirketinizin bilanço risklerini, ticari alacaklarını, fabrikalarını ve yönetici kadrosunu küresel sigorta reasüransı ile teminat altına alıyoruz.
          </p>
        </div>

        {/* Corporate Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORPORATE_SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="bg-slate-950/80 border border-slate-800 rounded-2xl p-7 hover:border-blue-500/50 hover:bg-slate-900/90 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-5 group-hover:scale-105 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="space-y-2.5 py-4 border-t border-slate-800/80">
                    {service.points.map((pt, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="font-medium">{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-800/80 mt-4">
                  <Link
                    href={`/teklif-al?product=isyeri-sigortasi`}
                    className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-blue-400 hover:text-blue-300 group-hover:translate-x-1 transition-all"
                  >
                    <span>Kurumsal Risk Analizi İste</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Corporate VIP Consultation Strip */}
        <div className="mt-12 bg-gradient-to-r from-blue-900/60 via-slate-900 to-blue-950/60 border border-blue-700/40 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-lg font-bold text-white">
              Şirketiniz İçin Özel Risk Mühendisi ve Portföy Yöneticisi Randevusu
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Merkez ofisimizde veya işletmenizde yerinde poliçe ve muafiyet denetimi gerçekleştiriyoruz.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`tel:${AGENCY_INFO.phoneRaw}`}
              className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider border border-slate-700 flex items-center space-x-2 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-amber-400" />
              <span>{AGENCY_INFO.phone}</span>
            </a>
            <Link
              href="/iletisim"
              className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-blue-600/30 flex items-center space-x-2 transition-all hover:-translate-y-0.5"
            >
              <span>Kurumsal Randevu Al</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
