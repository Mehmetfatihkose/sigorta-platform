import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Lock, ArrowLeft, ShieldCheck } from "lucide-react";
import { AGENCY_INFO } from "@/lib/constants";
import { constructMetadata } from "@/lib/seo-config";

export const metadata: Metadata = constructMetadata({
  title: "Gizlilik & Çerez Politikası",
  description:
    "CMN Global Sigorta gizlilik politikası, çerez yönetimi, web sitesi kullanım koşulları ve 256-bit SSL veri güvenliği standartları.",
  path: "/gizlilik",
});

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb / Back */}
        <Link
          href="/"
          className="inline-flex items-center space-x-2 text-xs font-bold text-blue-600 hover:text-blue-700 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ana Sayfaya Dön</span>
        </Link>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-sm space-y-8">
          
          <div className="border-b border-slate-100 pb-6 space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase">
              <Lock className="w-4 h-4" />
              <span>Veri Güvenliği Standartları</span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Gizlilik ve Çerez Politikası
            </h1>
            <p className="text-xs text-slate-400">
              Yürürlük Tarihi: 01 Ocak 2026 • {AGENCY_INFO.name}
            </p>
          </div>

          <div className="prose prose-slate max-w-none text-sm leading-relaxed text-slate-600 space-y-6">
            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900">1. Genel Gizlilik İlkesi</h2>
              <p>
                <strong>{AGENCY_INFO.name}</strong>, web sitemizi ziyaret eden tüm kullanıcıların kişisel gizliliğine ve bilgi güvenliğine en üst seviyede saygı duyar. Sitemiz üzerinden ilettiğiniz tüm veriler 256-Bit SSL şifreleme sertifikası ile korunmaktadır.
              </p>
            </section>

            <section id="cerez" className="space-y-2">
              <h2 className="text-base font-bold text-slate-900">2. Çerez (Cookie) Kullanımı</h2>
              <p>
                Web sitemizde kullanıcı deneyimini iyileştirmek, site performansını analiz etmek ve tercihlerinizi hatırlamak amacıyla zorunlu ve işlevsel çerezler kullanılmaktadır. Tarayıcı ayarlarınızdan dilediğiniz zaman çerez tercihlerinizi değiştirebilirsiniz.
              </p>
            </section>

            <section id="kullanim" className="space-y-2">
              <h2 className="text-base font-bold text-slate-900">3. Kullanım Koşulları ve Fikri Mülkiyet</h2>
              <p>
                Bu web sitesinde yer alan tüm ticari markalar, metinler, logolar, grafikler ve yazılım kodları {AGENCY_INFO.name}&apos;ne veya lisans verenlerine aittir. İzinsiz kopyalanamaz veya çoğaltılamaz.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900">4. Üçüncü Taraf Bağlantıları</h2>
              <p>
                Web sitemizden anlaşmalı sigorta şirketlerinin resmi sayfalarına verilen bağlantıların gizlilik uygulamalarından ilgili kurumlar sorumludur.
              </p>
            </section>
          </div>

        </div>

      </div>
    </div>
  );
}
