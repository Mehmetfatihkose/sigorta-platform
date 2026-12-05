"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Star,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { CompanyLogo } from "@/components/ui/company-logo";

export function CompaniesContent() {
  const { companies } = useAdminStore();

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Breadcrumb */}
      <div className="bg-slate-900 border-b border-slate-800 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Anlaşmalı Sigorta Şirketleri" }]} />
        </div>
      </div>

      {/* 1. Top Banner with Background Image */}
      <section className="relative bg-[#091528] text-white py-20 lg:py-28 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&auto=format&fit=crop&q=80"
            alt="6 Anlaşmalı Sigorta Şirketi Reasürans Ağı"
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
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>T.C. Hazine &amp; SEDDK Akredite Temsilcilik</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
            Anlaşmalı {companies.length} Sigorta Şirketimiz
          </h1>
          <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
            Türkiye&apos;nin ve dünyanın en güçlü sigorta kuruluşları ile çalışıyor, tüm poliçe seçeneklerini şeffafça ve tek ekranda karşılaştırmanıza olanak sağlıyoruz.
          </p>
        </div>
      </section>

      {/* 2. Companies List Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companies.map((company) => (
              <div
                key={company.id}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar with Logo & Rating */}
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <CompanyLogo
                      companyId={company.id}
                      name={company.name}
                      shortName={company.shortName}
                      logoUrl={company.logo}
                      size="lg"
                    />

                    <div className="flex flex-col items-end">
                      <div className="flex items-center gap-1 text-amber-500 bg-amber-50 px-2.5 py-1 rounded-lg">
                        <Star className="w-3.5 h-3.5 fill-amber-500" />
                        <span className="text-xs font-bold">{company.rating?.toFixed(1) || "4.8"}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 mt-0.5 font-medium">
                        {company.reviewCount || 100}+ değerlendirme
                      </span>
                    </div>
                  </div>

                  {/* Company Info */}
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{company.name}</h3>
                  <p className="text-xs text-slate-500 mb-4 line-clamp-2 leading-relaxed">
                    {company.description}
                  </p>

                  {/* Strengths Tags */}
                  {company.strengths && company.strengths.length > 0 && (
                    <div className="space-y-1.5 mb-6">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                        Öne Çıkan Güçlü Yönler
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {company.strengths.map((str, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-50 text-slate-700 text-xs border border-slate-200/80 font-medium"
                          >
                            <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                            {str}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom CTA */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Doğrudan API Bağlantılı
                  </span>
                  <Link href={`/teklif-al?company=${company.slug}`}>
                    <Button size="sm" variant="primary" className="text-xs font-bold gap-1">
                      <span>Teklif Al</span>
                      <ArrowRight className="w-3 h-3" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
