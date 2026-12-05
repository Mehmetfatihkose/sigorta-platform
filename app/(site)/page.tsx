import React from "react";
import { HeroSection } from "@/components/home/hero-section";
import { TrustCenter } from "@/components/home/trust-center";
import { RiskCategories } from "@/components/home/risk-categories";
import { InsuranceProductsGrid } from "@/components/home/insurance-products-grid";
import { WhyUsSection } from "@/components/home/why-us-section";
import { HowItWorks } from "@/components/home/how-it-works";
import { AboutSection } from "@/components/home/about-section";
import { InsuranceCompaniesSection } from "@/components/home/insurance-companies-section";
import { CaseStudiesSection } from "@/components/home/case-studies-section";
import { ClaimsSupport } from "@/components/home/claims-support";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { FaqSection } from "@/components/home/faq-section";
import { FinalCtaSection } from "@/components/home/final-cta-section";
import { CallbackWidget } from "@/components/layout/callback-widget";
import { SchemaOrg } from "@/components/layout/schema-org";

export default function HomePage() {
  return (
    <>
      <SchemaOrg />
      <div className="flex flex-col min-h-screen bg-white">

        {/* 01 — Hero (Koyu Navy, slider & admin hero text & hızlı teklif) */}
        <HeroSection />

        {/* 02 — Güven Sinyalleri & İstatistikler (Beyaz, dinamik sayaçlar) */}
        <TrustCenter />

        {/* 03 — Risk Kategorileri (Beyaz) */}
        <RiskCategories />

        {/* 04 — Sigorta Branşları Kataloğu (Slate-50) */}
        <InsuranceProductsGrid />

        {/* 05 — Neden Biz? Standartlarımız (#neden-biz, Admin'den yönetilen 4 kart) */}
        <WhyUsSection />

        {/* 07 — 4 Adımda Süreç Yönetimi (Admin'den yönetilen 4 adım) */}
        <HowItWorks />

        {/* 08 — Anlaşmalı 6 Sigorta Şirketi Slayderı (Slate-50) */}
        <InsuranceCompaniesSection />

        {/* 09 — Hakkımızda & Kurumsal Kimlik (Beyaz) */}
        <AboutSection />

        {/* 10 — Gerçek Hasar Çözümleri & Vaka Analizleri (Beyaz) */}
        <CaseStudiesSection />

        {/* 11 — 7/24 Hasar & Eksper Masası Desteği (Beyaz / Slate-50) */}
        <ClaimsSupport />

        {/* 12 — Müşteri Deneyimleri & Yorumlar (Koyu Navy) */}
        <TestimonialsSection />

        {/* 13 — Sıkça Sorulan Sorular (Admin'den yönetilen FAQ) */}
        <FaqSection />

        {/* 14 — Final Harekete Geçirme CTA (Koyu #060d1a) */}
        <FinalCtaSection />

      </div>

      {/* Sizi 15 Saniyede Arayalım Widget'ı */}
      <CallbackWidget />
    </>
  );
}
