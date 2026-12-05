import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  MapPin,
  ShieldCheck,
  Building2,
  CarFront,
  HeartPulse,
  Home,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Phone,
  AlertTriangle,
  Activity,
  Briefcase,
  HelpCircle,
} from "lucide-react";
import { TURKEY_CITIES, INSURANCE_PRODUCTS, AGENCY_INFO } from "@/lib/constants";
import { constructMetadata, getCityInsuranceSchema, getFaqSchema } from "@/lib/seo-config";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";

interface CityPageProps {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  return TURKEY_CITIES.map((c) => ({
    city: c.slug,
  }));
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = TURKEY_CITIES.find((c) => c.slug === citySlug);

  if (!city) {
    return {
      title: "Şehir Bulunamadı",
    };
  }

  return constructMetadata({
    title: `${city.name} Sigorta Teklif Al & 6 Şirket Karşılaştırması 2026`,
    description: `${city.name} genelinde Kasko, Zorunlu Trafik Sigortası, Tamamlayıcı Sağlık ve DASK fiyatlarını karşılaştırın. 6 anlaşmalı sigorta şirketinden 15 dakikada en uygun teklif.`,
    path: `/sigorta-teklifi/${city.slug}`,
    keywords: [
      `${city.name} sigorta acentesi`,
      `${city.name} kasko teklif al`,
      `${city.name} trafik sigortası fiyatları`,
      `${city.name} tamamlayıcı sağlık sigortası`,
      `${city.name} DASK deprem sigortası`,
      `${city.name} sigorta şirketleri`,
    ],
  });
}

export default async function CityInsurancePage({ params }: CityPageProps) {
  const { city: citySlug } = await params;
  const city = TURKEY_CITIES.find((c) => c.slug === citySlug);

  if (!city) {
    notFound();
  }

  const citySchema = getCityInsuranceSchema(city);

  const cityFaqs = [
    {
      question: `${city.name} ilinde kasko veya trafik sigortası fiyatları neye göre belirlenir?`,
      answer: `${city.name} ilinde araç sigortası primleri; ${city.plateNumber} plaka kodu, ilin trafik kaza frekansı, hasar basamağınız ve aracınızın kasko rayiç değerine göre Sigorta Bilgi Merkezi (SBM) üzerinden 6 şirket tarafından bağımsız hesaplanır. Acentemiz bu şirketlerin tavan ve indirimli fiyatlarını kıyaslayarak en uygun teklifi sunar.`,
    },
    {
      question: `${city.name} için DASK ve Konut Sigortası neden birlikte yaptırılmalıdır?`,
      answer: `${city.name} ili ${city.earthquakeZone} sınırları içerisindedir. DASK kanunen zorunlu olup binanın kaba inşaatını devlet limitleri dahilinde karşılar. Eşyalarınız, su basması, hırsızlık ve DASK'ı aşan bina yeniden yapım maliyeti için Konut Sigortası ile tamamlanmalıdır.`,
    },
    {
      question: `${city.name} ilinde Tamamlayıcı Sağlık Sigortası (TSS) hangi özel hastanelerde geçerlidir?`,
      answer: `${city.name} ve çevre illerde SGK anlaşması bulunan tüm A sınıfı özel hastanelerde yalnızca 15 TL devlet katılım payı ödeyerek fark ücreti olmadan muayene, tahlil ve yatarak ameliyat hizmeti alabilirsiniz.`,
    },
  ];

  const cityFaqSchema = getFaqSchema(cityFaqs);

  // Other cities in the same region for internal linking
  const neighborCities = TURKEY_CITIES.filter(
    (c) => c.region === city.region && c.slug !== city.slug
  ).slice(0, 8);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(citySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cityFaqSchema) }}
      />

      {/* Breadcrumb */}
      <div className="bg-slate-100 border-b border-slate-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "Hizmet Bölgelerimiz", href: "/sehirler" },
              { label: `${city.name} Sigorta Danışmanlığı` },
            ]}
          />
        </div>
      </div>

      {/* Hero Header */}
      <section className="bg-white border-b border-slate-200 py-12 lg:py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Col */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
                  {city.plateNumber} Plaka • {city.region} Bölgesi
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  6 Şirket Karşılaştırmalı
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                {city.name} Sigorta Teklif & Poliçe Danışmanlığı
              </h1>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                {city.name} genelindeki bireysel araç ve konut sahipleri ile kurumsal işletmeler için 6 anlaşmalı sigorta şirketinin Kasko, Trafik, Tamamlayıcı Sağlık, DASK ve İşyeri tekliflerini 15 dakikada tek ekranda karşılaştırıyoruz.
              </p>

              {/* Local Key Metrics Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Deprem Risk Bölgesi
                  </span>
                  <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    <span>{city.earthquakeZone}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Trafik Yoğunluğu
                  </span>
                  <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                    <CarFront className="w-4 h-4 text-blue-600" />
                    <span>{city.trafficDensity}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Hasar Masası Desteği
                  </span>
                  <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>7/24 Kesintisiz</span>
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link href={`/teklif-al?city=${encodeURIComponent(city.name)}`}>
                  <Button size="xl" variant="primary" className="gap-2 font-bold text-xs uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>{city.name} İçin Teklif Al</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>

                <a
                  href={`tel:${AGENCY_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-slate-300 hover:bg-slate-100 font-semibold text-xs text-slate-800 transition-colors"
                >
                  <Phone className="w-4 h-4 text-blue-600" />
                  <span>{AGENCY_INFO.phone}</span>
                </a>
              </div>
            </div>

            {/* Right Card */}
            <div className="lg:col-span-4">
              <div className="bg-gradient-to-br from-slate-900 to-blue-950 rounded-3xl p-6 lg:p-8 text-white space-y-4 shadow-xl border border-slate-800">
                <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">
                  {city.name} Bölgesel Risk Tavsiyesi
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {city.keyAdvice}
                </p>
                <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>TOBB Levha No: {AGENCY_INFO.tobbPlateNo}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>T.C. Hazine & SEDDK Lisanslı A Grubu Acente</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Popular Products in this City */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {city.name} İlinde En Çok Tercih Edilen Sigorta Branşları
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              6 sigorta şirketinin özel indirim ve taksit avantajlarıyla anında poliçeleştirin
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INSURANCE_PRODUCTS.slice(0, 4).map((product) => (
              <div
                key={product.slug}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:border-blue-400 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                    {product.categoryName}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">
                    {city.name} {product.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {product.shortDesc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/sigorta/${product.slug}`}
                    className="text-xs font-bold text-blue-600 hover:underline"
                  >
                    Detayları Gör
                  </Link>
                  <Link href={`/teklif-al?product=${product.slug}&city=${encodeURIComponent(city.name)}`}>
                    <Button size="sm" variant="primary" className="text-xs">
                      Teklif Al
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Localized FAQ Section */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6 max-w-4xl mx-auto">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <HelpCircle className="w-6 h-6 text-blue-600" />
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {city.name} Sigorta Sıkça Sorulan Sorular
                </h3>
                <p className="text-xs text-slate-500">
                  Bölgesel mevzuat, fiyatlama ve hasar süreçleri
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {cityFaqs.map((faq, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <h4 className="text-sm font-bold text-slate-900">
                    {faq.question}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Neighboring Cities Internal Linking */}
          {neighborCities.length > 0 && (
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900">
                {city.region} Bölgesindeki Diğer Hizmet Noktalarımız
              </h3>
              <div className="flex flex-wrap gap-2">
                {neighborCities.map((nc) => (
                  <Link
                    key={nc.slug}
                    href={`/sigorta-teklifi/${nc.slug}`}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 text-xs font-medium text-slate-700 hover:text-blue-700 transition-colors"
                  >
                    {nc.name} Sigorta Teklifi →
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>
    </div>
  );
}
