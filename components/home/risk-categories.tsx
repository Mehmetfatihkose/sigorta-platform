"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Car, Home, Heart, Briefcase, ArrowRight,
  CarFront, ShieldAlert, Plane,
  HeartPulse, Activity, ShieldPlus,
  Building2, Truck,
} from "lucide-react";

const categories = [
  {
    id: "arac",
    icon: Car,
    label: "Araç & Yol",
    sub: "Kasko, Trafik, Seyahat",
    color: "blue",
    accentBg: "bg-blue-600",
    accentLight: "bg-blue-50 text-blue-700",
    accentText: "text-blue-600",
    borderActive: "border-blue-600",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=900&auto=format&fit=crop&q=70",
    headline: "Aracınız Her Koşulda Güvende",
    desc: "Kasko, Zorunlu Trafik ve Limitsiz İMM güvencesiyle 6 sigorta şirketinin en avantajlı tekliflerini karşılaştırıyoruz.",
    products: [
      { slug: "kasko", label: "Genişletilmiş Kasko", icon: CarFront, tag: "Popüler" },
      { slug: "trafik-sigortasi", label: "Zorunlu Trafik", icon: ShieldAlert, tag: "Zorunlu" },
      { slug: "seyahat-saglik", label: "Seyahat Sağlık", icon: Plane },
    ],
  },
  {
    id: "konut",
    icon: Home,
    label: "Konut & Yaşam",
    sub: "Konut, DASK, Eşya",
    color: "emerald",
    accentBg: "bg-emerald-600",
    accentLight: "bg-emerald-50 text-emerald-700",
    accentText: "text-emerald-600",
    borderActive: "border-emerald-600",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&auto=format&fit=crop&q=70",
    headline: "Eviniz ve Eşyalarınız Güvende",
    desc: "Yangın, su baskını, hırsızlık ve deprem risklerine karşı evinizi ve değerli eşyalarınızı koruyun.",
    products: [
      { slug: "konut-sigortasi", label: "Konut & Eşya", icon: Home, tag: "Popüler" },
      { slug: "dask", label: "DASK Deprem", icon: Building2, tag: "Zorunlu" },
    ],
  },
  {
    id: "saglik",
    icon: Heart,
    label: "Sağlık & Yaşam",
    sub: "TSS, ÖSS, Ferdi Kaza",
    color: "rose",
    accentBg: "bg-rose-600",
    accentLight: "bg-rose-50 text-rose-700",
    accentText: "text-rose-600",
    borderActive: "border-rose-600",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=900&auto=format&fit=crop&q=70",
    headline: "Sağlığınız Önceliğimiz",
    desc: "SGK anlaşmalı özel hastanelerde 0 TL fark ücreti ile A sınıfı tedavi. Ailenizi koruyun.",
    products: [
      { slug: "tamamlayici-saglik", label: "Tamamlayıcı Sağlık (TSS)", icon: HeartPulse, tag: "Vergi İndirimli" },
      { slug: "ozel-saglik", label: "Özel Sağlık (ÖSS)", icon: Activity },
      { slug: "ferdi-kaza", label: "Ferdi Kaza & Yaşam", icon: ShieldPlus },
    ],
  },
  {
    id: "isyeri",
    icon: Briefcase,
    label: "Kurumsal & İş",
    sub: "İşyeri, Nakliyat, Sorumluluk",
    color: "violet",
    accentBg: "bg-violet-600",
    accentLight: "bg-violet-50 text-violet-700",
    accentText: "text-violet-600",
    borderActive: "border-violet-600",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&auto=format&fit=crop&q=70",
    headline: "İşletmenizi Tam Kapsamlı Koruyun",
    desc: "Fabrika, plaza, depo ve ofislerinizi yangın, iş durması ve sorumluluk risklerine karşı güvenceye alın.",
    products: [
      { slug: "isyeri-sigortasi", label: "Kurumsal İşyeri", icon: Briefcase, tag: "Kurumsal" },
      { slug: "nakliyat-sigortasi", label: "Emtia Nakliyat", icon: Truck },
    ],
  },
];

export function RiskCategories() {
  const [active, setActive] = useState("arac");
  const current = categories.find((c) => c.id === active)!;

  return (
    <section className="bg-white py-24 lg:py-32 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-2xl mb-12">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[11px] font-bold text-blue-600 uppercase tracking-widest mb-4"
          >
            Güvence Kategorileri
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight"
          >
            Neyi Korumak
            <br />İstiyorsunuz?
          </motion.h2>
        </div>

        {/* Tab row */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = cat.id === active;
            return (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`flex items-center space-x-2.5 px-5 py-3 rounded-xl text-sm font-bold border-2 transition-all duration-200 ${
                  isActive
                    ? `${cat.accentBg} text-white border-transparent shadow-lg`
                    : `bg-white text-slate-600 border-slate-200 hover:border-slate-300`
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.label}</span>
                <span className={`text-[10px] font-medium hidden sm:block ${isActive ? "text-white/70" : "text-slate-400"}`}>
                  {cat.sub}
                </span>
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-5 gap-0 rounded-3xl overflow-hidden border border-slate-200 shadow-premium"
          >
            {/* Left: image */}
            <div className="lg:col-span-2 relative min-h-[240px] lg:min-h-0">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${current.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent lg:bg-gradient-to-b lg:from-transparent lg:via-transparent lg:to-slate-900/60" />
              <div className="absolute bottom-6 left-6">
                <div className={`inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg ${current.accentBg} text-white text-xs font-bold`}>
                  <current.icon className="w-3.5 h-3.5" />
                  <span>{current.label}</span>
                </div>
              </div>
            </div>

            {/* Right: content */}
            <div className="lg:col-span-3 bg-white p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">{current.headline}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-8 max-w-md">{current.desc}</p>

                <div className="space-y-2.5">
                  {current.products.map((prod, i) => {
                    const PIcon = prod.icon;
                    return (
                      <motion.div
                        key={prod.slug}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25, delay: i * 0.06 }}
                      >
                        <Link
                          href={`/sigorta/${prod.slug}`}
                          className="group flex items-center space-x-4 p-3.5 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-all duration-200"
                        >
                          <div className={`w-9 h-9 rounded-lg ${current.accentLight} flex items-center justify-center shrink-0`}>
                            <PIcon className="w-4.5 h-4.5 w-[18px] h-[18px]" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="text-sm font-bold text-slate-800 group-hover:text-slate-900">{prod.label}</span>
                            {prod.tag && (
                              <span className={`ml-2 text-[10px] font-bold px-2 py-0.5 rounded-md ${current.accentLight}`}>
                                {prod.tag}
                              </span>
                            )}
                          </div>
                          <ArrowRight className={`w-4 h-4 ${current.accentText} opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0`} />
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href="/sigorta"
                  className="text-sm text-slate-400 hover:text-slate-700 font-semibold transition-colors"
                >
                  Tüm ürünleri gör
                </Link>
                <Link
                  href={`/teklif-al?product=${current.products[0].slug}`}
                  className={`inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl ${current.accentBg} text-white font-bold text-sm shadow-lg transition-all hover:-translate-y-0.5`}
                >
                  <span>Teklif Al</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
