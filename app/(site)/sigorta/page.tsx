import React from "react";
import type { Metadata } from "next";
import { InsuranceProductsGrid } from "@/components/home/insurance-products-grid";
import { CtaBanner } from "@/components/home/cta-banner";
import { Sparkles, ShieldCheck } from "lucide-react";
import { constructMetadata } from "@/lib/seo-config";
import { Breadcrumb } from "@/components/ui/breadcrumb";

import Image from "next/image";

export const metadata: Metadata = constructMetadata({
  title: "Sigorta Branşları & Poliçe Kataloğu 2026",
  description:
    "Kasko, Trafik, Tamamlayıcı Sağlık, Özel Sağlık, DASK, Konut, İşyeri ve Nakliyat branşlarında 6 sigorta şirketinin en uygun fiyatlarını karşılaştırın.",
  path: "/sigorta",
  keywords: [
    "sigorta branşları",
    "sigorta kataloğu",
    "kasko teklif al",
    "trafik sigortası hesaplama",
    "sağlık sigortası",
    "DASK deprem",
    "işyeri sigortası paketleri",
  ],
});

export default function InsuranceCatalogPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Breadcrumb Bar */}
      <div className="bg-slate-900 border-b border-slate-800 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Sigorta Branşları" }]} />
        </div>
      </div>

      {/* 1. Executive Top Banner with Background Image */}
      <section className="relative bg-[#091528] text-white py-20 lg:py-28 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600&auto=format&fit=crop&q=80"
            alt="Sigorta Branşları ve Poliçe Portföyü"
            fill
            priority
            className="object-cover object-center opacity-25"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#091528] via-[#091528]/85 to-[#091528]/95" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#091528] via-transparent to-[#091528]" />
        </div>
        <div className="absolute inset-0 corporate-grid-lines pointer-events-none opacity-25 z-0" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-wider text-blue-300 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>6 Anlaşmalı Şirket Karşılaştırmalı Portföy</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
            Kurumsal ve Bireysel Sigorta Branşları
          </h1>
          <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
            Aracınızdan evinize, sağlığınızdan sanayi tesisinize kadar tüm riskleriniz için en uygun ve kapsamlı güvenceyi 6 anlaşmalı şirketin havuzundan keşfedin.
          </p>
        </div>
      </section>

      {/* 2. Catalog Grid */}
      <InsuranceProductsGrid />

      {/* 3. Action Banner */}
      <CtaBanner />
    </div>
  );
}
