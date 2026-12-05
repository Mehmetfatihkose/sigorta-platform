import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  ShieldCheck,
  Building,
  Sparkles,
  ArrowRight,
  Shield,
  PhoneCall,
} from "lucide-react";
import { TURKEY_CITIES, AGENCY_INFO } from "@/lib/constants";
import { constructMetadata } from "@/lib/seo-config";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = constructMetadata({
  title: "81 İlde Sigorta Danışmanlığı & Hizmet Bölgelerimiz",
  description:
    "CMN Global Sigorta olarak Türkiye'nin 81 iline online teklif karşılaştırma, dijital poliçeleştirme ve 7/24 hasar danışmanlığı sunuyoruz. Şehrinizi seçin, 6 şirketin fiyatlarını karşılaştırın.",
  path: "/sehirler",
  keywords: [
    "81 il sigorta",
    "türkiye geneli sigorta acentesi",
    "online sigorta teklif al",
    "istanbul sigorta acentesi",
    "ankara sigorta",
    "izmir kasko teklif",
    "sivas sigorta",
  ],
});

const regions: Array<"Marmara" | "İç Anadolu" | "Ege" | "Akdeniz" | "Karadeniz" | "Güneydoğu Anadolu" | "Doğu Anadolu"> = [
  "Marmara",
  "İç Anadolu",
  "Ege",
  "Akdeniz",
  "Karadeniz",
  "Güneydoğu Anadolu",
  "Doğu Anadolu",
];

export default function CitiesIndexPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Breadcrumb */}
      <div className="bg-slate-900 border-b border-slate-800 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Hizmet Bölgelerimiz (81 İl)" }]} />
        </div>
      </div>

      {/* Hero Header with Background Image */}
      <section className="relative bg-[#091528] text-white py-20 lg:py-28 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1600&auto=format&fit=crop&q=80"
            alt="Türkiye Geneli 81 İl Sigorta Ağı"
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
            <MapPin className="w-4 h-4 text-emerald-400" />
            <span>Türkiye Geneli 81 İl Dijital Acente Ağı</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
            81 İlimize Kesintisiz Sigorta Güvencesi
          </h1>

          <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
            CMN Global Sigorta; &apos;Güvende Tutar&apos; anlayışıyla Edirne&apos;den Kars&apos;a Türkiye&apos;nin 81 ilindeki araç sahiplerine, ev sahiplerine ve işletmelere 6 şirketin karşılaştırmalı tekliflerini ve 7/24 hasar danışmanlığını sunar.
          </p>
        </div>
      </section>

      {/* Main Cities List Grouped by Region */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {regions.map((region) => {
            const citiesInRegion = TURKEY_CITIES.filter((c) => c.region === region);

            return (
              <div key={region} className="space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                  <div className="w-3 h-8 rounded-full bg-blue-600"></div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">
                      {region} Bölgesi
                    </h2>
                    <p className="text-xs text-slate-500">
                      {citiesInRegion.length} İl • Bölgesel risk profili ve 6 şirket karşılaştırması
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {citiesInRegion.map((city) => (
                    <Link
                      key={city.slug}
                      href={`/sigorta-teklifi/${city.slug}`}
                      className="group p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-500 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-xl bg-blue-50 group-hover:bg-blue-600 group-hover:text-white text-blue-700 font-bold text-xs flex items-center justify-center transition-colors">
                            {city.plateNumber}
                          </span>
                          <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                            {city.name}
                          </h3>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                      </div>

                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {city.description}
                      </p>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                        <span>Deprem: <b className="text-slate-700">{city.earthquakeZone.split(" ")[0]}</b></span>
                        <span>Trafik: <b className="text-slate-700">{city.trafficDensity}</b></span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Box */}
      <section className="bg-slate-900 text-white py-16 border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center mx-auto border border-blue-500/30">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-black">
            Şehriniz Neresi Olursa Olsun 15 Dakikada Yanınızdayız
          </h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto leading-relaxed">
            6 sigorta şirketinin güncel tarifelerini dijital ortamda karşılaştırıyor, poliçenizi anında e-devlet ve SBM onaylı olarak tanzim ediyoruz.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link href="/teklif-al">
              <Button size="xl" variant="primary" className="gap-2 font-bold text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Online Teklif Al</span>
              </Button>
            </Link>
            <a
              href={`tel:${AGENCY_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-slate-700 hover:bg-slate-800 font-semibold text-xs transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-blue-400" />
              <span>{AGENCY_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
