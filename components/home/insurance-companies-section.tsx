"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Star,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { CompanyLogo } from "@/components/ui/company-logo";
import { InsuranceCompany } from "@/types";

export function InsuranceCompaniesSection() {
  const { companies } = useAdminStore();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Filter companies based on category
  const filteredCompanies = companies.filter((company) => {
    if (selectedCategory === "all") return true;
    return company.supportedProducts?.some((p) => p.includes(selectedCategory));
  });

  // Split into 2 rows for balanced dual slider
  const halfLength = Math.ceil(filteredCompanies.length / 2);
  const row1 = filteredCompanies.slice(0, halfLength);
  const row2 = filteredCompanies.slice(halfLength);

  // Duplicated arrays for seamless infinite marquee loop (repeated multiple times for smooth continuous scroll)
  const row1Loop = Array(6).fill(row1).flat();
  const row2Loop = Array(6).fill(row2).flat();

  const renderCompanyCard = (company: InsuranceCompany, index: number) => {
    const mainStrength = company.strengths?.[0] || "Yetkili Akredite Şirket";

    return (
      <Link
        key={`${company.id}-${index}`}
        href={`/teklif-al?company=${company.slug}`}
        className="group relative flex items-center gap-3.5 px-4 py-3.5 mx-2 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-400 transition-all duration-300 w-[270px] shrink-0 cursor-pointer select-none"
      >
        {/* Brand Logo / SVG Emblem */}
        <CompanyLogo
          companyId={company.id}
          name={company.name}
          shortName={company.shortName}
          logoUrl={company.logo}
          size="md"
          className="shrink-0 group-hover:scale-110 transition-transform duration-300"
        />

        {/* Company Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-1">
            <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
              {company.shortName || company.name}
            </h4>
            <div className="flex items-center gap-0.5 text-[10px] text-amber-500 font-bold shrink-0">
              <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
              <span>{company.rating?.toFixed(1) || "4.8"}</span>
            </div>
          </div>

          <p className="text-[10px] text-slate-500 truncate mt-0.5">
            {mainStrength}
          </p>

          <div className="flex items-center gap-1.5 mt-1">
            <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-blue-50 text-blue-700 leading-tight">
              Anlık Teklif
            </span>
            {company.establishedYear && (
              <span className="text-[9px] text-slate-400">
                {company.establishedYear}&apos;den beri
              </span>
            )}
          </div>
        </div>

        {/* Hover Arrow Indicator */}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 shrink-0 text-blue-600">
          <ArrowRight className="w-3.5 h-3.5 -translate-x-1 group-hover:translate-x-0 transition-transform" />
        </div>
      </Link>
    );
  };

  return (
    <section className="bg-slate-50 py-20 lg:py-28 border-b border-slate-100 relative overflow-hidden">
      <div className="absolute inset-0 light-grid-lines pointer-events-none opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-100/80 border border-blue-200/80 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>6 Akredite Çözüm Ortağı</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight"
          >
            Anlaşmalı 6 Güçlü Sigorta Şirketi{" "}
            <span className="text-blue-600">Tek Ekranda</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-sm sm:text-base text-slate-500 leading-relaxed mt-2.5"
          >
            Bağımsız yetkili acente güvencesiyle 6 sigorta şirketinin güncel tarifelerini 15 dakikada karşılaştırın, en avantajlı poliçeye ulaşın.
          </motion.p>

          {/* Category Filter Pills & Pause Control */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {[
              { id: "all", label: `Tüm Şirketler (${companies.length})` },
              { id: "kasko", label: "Oto & Kasko" },
              { id: "saglik", label: "Sağlık (TSS/ÖSS)" },
              { id: "konut", label: "Konut & DASK" },
              { id: "isyeri", label: "Kurumsal & İşyeri" },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/20 scale-105"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 hover:border-slate-300"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Full-width Infinite Slider Rows with Edge Gradient Masks */}
      <div className="relative w-full overflow-hidden pause-on-hover py-2 space-y-4">
        {/* Left & Right Soft Fade Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-slate-50 via-slate-50/80 to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-slate-50 via-slate-50/80 to-transparent z-20 pointer-events-none" />

        {/* Row 1: Leftward Marquee Slider */}
        <div className="flex animate-marquee-left">
          {row1Loop.map((company, index) => renderCompanyCard(company, index))}
        </div>

        {/* Row 2: Rightward Marquee Slider */}
        <div className="flex animate-marquee-right">
          {row2Loop.map((company, index) => renderCompanyCard(company, index))}
        </div>
      </div>

      {/* Bottom Information Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-200">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-medium text-center sm:text-left">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Doğrudan Acente API Entegrasyonu
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-blue-500" />
              15 Dakikada Karşılaştırmalı Teklif
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-violet-500" />
              7/24 Bağımsız Hasar Desteği
            </span>
          </div>

          <Link
            href="/sigorta-sirketleri"
            className="inline-flex items-center space-x-2 text-xs font-bold text-blue-600 hover:text-blue-700 group shrink-0"
          >
            <span>Tüm 6 Şirketi & Detayları İncele</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
