import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Shield,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  FileText,
  HelpCircle,
  Phone,
  Clock,
  ShieldCheck,
  Check,
  CarFront,
  ShieldAlert,
  HeartPulse,
  Activity,
  Home,
  Building2,
  Briefcase,
  Plane,
  ShieldPlus,
  Truck,
  MapPin,
} from "lucide-react";
import { INSURANCE_PRODUCTS, AGENCY_INFO, TURKEY_CITIES } from "@/lib/constants";
import { constructMetadata, getProductSchema, getFaqSchema } from "@/lib/seo-config";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";

const iconMap: Record<string, React.ReactNode> = {
  CarFront: <CarFront className="w-6 h-6 text-blue-600" />,
  ShieldAlert: <ShieldAlert className="w-6 h-6 text-blue-600" />,
  HeartPulse: <HeartPulse className="w-6 h-6 text-blue-600" />,
  Activity: <Activity className="w-6 h-6 text-blue-600" />,
  Home: <Home className="w-6 h-6 text-blue-600" />,
  Building2: <Building2 className="w-6 h-6 text-blue-600" />,
  Briefcase: <Briefcase className="w-6 h-6 text-blue-600" />,
  Plane: <Plane className="w-6 h-6 text-blue-600" />,
  ShieldPlus: <ShieldPlus className="w-6 h-6 text-blue-600" />,
  Truck: <Truck className="w-6 h-6 text-blue-600" />,
};

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INSURANCE_PRODUCTS.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = INSURANCE_PRODUCTS.find((p) => p.slug === slug || p.id === slug);

  if (!product) {
    return {
      title: "Sigorta Ürünü Bulunamadı",
    };
  }

  return constructMetadata({
    title: `${product.title} Fiyatları & 6 Şirket Karşılaştırması 2026`,
    description: `${product.title} teklifi alın. 6 anlaşmalı sigorta şirketinin en uygun fiyat ve teminatlarını 15 dakikada karşılaştırın. 7/24 hasar danışmanlığı.`,
    path: `/sigorta/${product.slug}`,
    keywords: [
      product.title,
      `${product.title} fiyatları`,
      `${product.title} teklif al`,
      `${product.title} hesaplama`,
      `${product.title} şartları`,
      product.categoryName,
    ],
    image: product.image,
  });
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = INSURANCE_PRODUCTS.find((p) => p.slug === slug || p.id === slug);

  if (!product) {
    notFound();
  }

  const productSchema = getProductSchema(product);
  const faqSchema = product.faqs && product.faqs.length > 0 ? getFaqSchema(product.faqs) : null;
  const popularCities = TURKEY_CITIES.slice(0, 12);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Dynamic JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Breadcrumb Navigation Bar */}
      <div className="bg-slate-100 border-b border-slate-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "Sigorta Branşları", href: "/sigorta" },
              { label: product.title },
            ]}
          />
        </div>
      </div>

      {/* Product Hero Banner */}
      <section className="bg-white border-b border-slate-200 py-12 lg:py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left: Product Info */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
                  {product.categoryName}
                </span>
                {product.mandatory && (
                  <span className="px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-800 font-bold text-xs">
                    Yasal Zorunlu Poliçe
                  </span>
                )}
                {product.popular && (
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-emerald-600" />
                    En Çok Tercih Edilen
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                {product.title}
              </h1>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                {product.fullDesc}
              </p>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>6 Şirket Karşılaştırmalı</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>15 Dakikada Hızlı Teklif</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium flex items-center gap-2 col-span-2 sm:col-span-1">
                  <Shield className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span>7/24 Hasar Desteği</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link href={`/teklif-al?product=${product.slug}`}>
                  <Button size="xl" variant="primary" className="gap-2 font-bold text-sm uppercase tracking-wider shadow-lg shadow-blue-900/10">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Hemen Karşılaştırmalı Teklif Al</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>

                <a
                  href={`tel:${AGENCY_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-slate-300 hover:bg-slate-100 font-semibold text-sm text-slate-800 transition-colors"
                >
                  <Phone className="w-4 h-4 text-blue-600" />
                  <span>{AGENCY_INFO.phone}</span>
                </a>
              </div>
            </div>

            {/* Right: Product Image Box */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 aspect-[4/3]">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={`${product.title} - CMN Global Sigorta`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 500px"
                    priority
                  />
                ) : (
                  <div className="w-full h-full bg-slate-900 flex items-center justify-center">
                    {iconMap[product.icon] || <Shield className="w-20 h-20 text-blue-400" />}
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-6">
                  <div className="text-white space-y-1">
                    <p className="text-xs uppercase tracking-wider text-blue-300 font-bold">
                      Yetkili Kurumsal Acente
                    </p>
                    <p className="text-sm font-semibold">
                      TOBB Levha No: {AGENCY_INFO.tobbPlateNo}
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Content: Coverages, Benefits, Documents & FAQs */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left 8 Cols: Detailed Sections */}
            <div className="lg:col-span-8 space-y-12">
              
              {/* 1. Coverages List */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-2xl font-bold text-slate-900">
                    {product.title} Teminat Kapsamı
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Poliçeniz ile güvence altına alınan ana riskler ve ek asistans ayrıcalıkları
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.coverages.map((cov, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-2xl border transition-all ${
                        cov.included
                          ? "bg-slate-50/70 border-slate-200/80 hover:border-blue-300"
                          : "bg-red-50/40 border-red-100 opacity-80"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {cov.included ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                        )}
                        <div className="space-y-1">
                          <h3 className="text-sm font-bold text-slate-900">
                            {cov.title}
                          </h3>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {cov.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Benefits */}
              {product.benefits && product.benefits.length > 0 && (
                <div className="bg-gradient-to-br from-blue-900 to-indigo-950 rounded-3xl p-8 text-white space-y-6 shadow-xl">
                  <h2 className="text-2xl font-bold">
                    Neden CMN Global Sigorta ile {product.title}?
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {product.benefits.map((ben, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10">
                        <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-100 leading-snug">{ben}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. Required Documents */}
              {product.requiredDocs && product.requiredDocs.length > 0 && (
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <FileText className="w-6 h-6 text-blue-600" />
                    <h2 className="text-xl font-bold text-slate-900">
                      Teklif İçin Gerekli Bilgi ve Belgeler
                    </h2>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {product.requiredDocs.map((doc, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-sm text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 4. FAQs */}
              {product.faqs && product.faqs.length > 0 && (
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                  <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                    <HelpCircle className="w-6 h-6 text-blue-600" />
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">
                        {product.title} Sıkça Sorulan Sorular
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Merak ettiğiniz tüm yasal ve operasyonel detaylar
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {product.faqs.map((faq, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                        <h3 className="text-sm font-bold text-slate-900">
                          {faq.question}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 5. 81 İl Yerel İç Linkleme Ağı */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <h3 className="text-base font-bold text-slate-900">
                      {product.title} Hizmet Bölgelerimiz (81 İl)
                    </h3>
                  </div>
                  <Link href="/sehirler" className="text-xs font-bold text-blue-600 hover:underline">
                    Tüm Şehirleri Gör →
                  </Link>
                </div>
                <p className="text-xs text-slate-500">
                  CMN Global Sigorta, Türkiye&apos;nin tüm illerine online teklif ve hızlı poliçeleştirme hizmeti sunmaktadır:
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {popularCities.map((city) => (
                    <Link
                      key={city.slug}
                      href={`/sigorta-teklifi/${city.slug}`}
                      className="px-3 py-1 rounded-lg bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 text-xs font-medium text-slate-700 hover:text-blue-700 transition-colors"
                    >
                      {city.name} {product.title.split(" ")[0]}
                    </Link>
                  ))}
                </div>
              </div>

            </div>

            {/* Right 4 Cols: Sticky Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                
                {/* Fast Quote Card */}
                <div className="bg-slate-900 text-white rounded-3xl p-6 lg:p-8 space-y-5 shadow-2xl border border-slate-800">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-blue-400 uppercase tracking-widest">
                      Hemen Başvurun
                    </span>
                    <h3 className="text-xl font-bold">
                      {product.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Formu doldurun, 6 anlaşmalı sigorta şirketinin en uygun fiyatlarını 15 dakikada sunalım.
                  </p>

                  <Link href={`/teklif-al?product=${product.slug}`} className="block">
                    <Button size="xl" variant="primary" className="w-full gap-2 font-bold text-xs uppercase tracking-wider">
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>Online Teklif Al</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>

                  <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>%100 Ücretsiz ve Tarafsız</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>7/24 Hasar Danışmanlığı</span>
                    </div>
                  </div>
                </div>

                {/* Direct Call Box */}
                <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm text-center space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                    <Phone className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Telefonla Teklif Almak İster Misiniz?
                  </h4>
                  <p className="text-xs text-slate-500">
                    Uzman müşteri danışmanımız telefonda anında yardımcı olsun.
                  </p>
                  <a
                    href={`tel:${AGENCY_INFO.phoneRaw}`}
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-xs transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-blue-600" />
                    <span>{AGENCY_INFO.phone}</span>
                  </a>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
