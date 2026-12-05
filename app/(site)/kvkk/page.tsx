import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import { AGENCY_INFO } from "@/lib/constants";
import { constructMetadata } from "@/lib/seo-config";

export const metadata: Metadata = constructMetadata({
  title: "KVKK Aydınlatma Metni & Kişisel Verilerin Korunması",
  description:
    "6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) uyarınca kişisel verilerinizin işlenmesi, korunması ve haklarınız hakkında bilgilendirme.",
  path: "/kvkk",
});

export default function KvkkPage() {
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
              <ShieldCheck className="w-4 h-4" />
              <span>Yasal Bilgilendirme</span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              6698 Sayılı KVKK Uyarınca Aydınlatma Metni
            </h1>
            <p className="text-xs text-slate-400">
              Son Güncelleme: 01 Ocak 2026 • {AGENCY_INFO.name}
            </p>
          </div>

          <div className="prose prose-slate max-w-none text-sm leading-relaxed text-slate-600 space-y-6">
            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900">1. Veri Sorumlusu Sıfatı</h2>
              <p>
                6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, <strong>{AGENCY_INFO.name}</strong> (“Acente”) olarak veri sorumlusu sıfatıyla kişisel verilerinizi kanuni sınırlar çerçevesinde işlemekteyiz.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900">2. Kişisel Verilerin İşlenme Amaçları</h2>
              <p>
                Toplanan kişisel verileriniz (Ad, Soyad, TCKN, Telefon, E-posta, Araç Plakası, Konut Adresi, Sağlık Bilgileri vb.);
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Sigorta tekliflerinin hazırlanması ve 6 anlaşmalı sigorta şirketi nezdinde sorgulanması,</li>
                <li>Sigorta poliçelerinin tanzimi, yürürlüğe konulması ve yenilenmesi,</li>
                <li>Hasar ihbarlarının alınması, eksper yönlendirilmesi ve tazminat takip süreçleri,</li>
                <li>Yasal mevzuattan kaynaklanan yükümlülüklerin yerine getirilmesi (SBM, Hazine ve Maliye Bakanlığı, MASAK).</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900">3. Kişisel Verilerin Aktarılması</h2>
              <p>
                Kişisel verileriniz, yukarıda belirtilen amaçların gerçekleştirilmesi doğrultusunda; anlaşmalı sigorta şirketlerine, Sigorta Bilgi ve Gözetim Merkezi&apos;ne (SBM), Hazine ve Maliye Bakanlığı&apos;na, bağımsız sigorta eksperlerine ve kanunen yetkili kamu kurum ve kuruluşlarına aktarılabilmektedir.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900">4. KVKK Madde 11 Kapsamındaki Haklarınız</h2>
              <p>
                KVKK&apos;nın 11. maddesi uyarınca; verilerinizin işlenip işlenmediğini öğrenme, işlenmişse buna ilişkin bilgi talep etme, işlenme amacına uygun kullanılıp kullanılmadığını öğrenme, eksik veya yanlış işlenmişse düzeltilmesini isteme ve silinmesini talep etme haklarına sahipsiniz.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900">5. İletişim ve Başvuru</h2>
              <p>
                Haklarınıza ilişkin taleplerinizi <strong>{AGENCY_INFO.email}</strong> adresine güvenli elektronik imzalı olarak veya <strong>{AGENCY_INFO.address}</strong> adresine yazılı dilekçe ile iletebilirsiniz.
              </p>
            </section>
          </div>

        </div>

      </div>
    </div>
  );
}
