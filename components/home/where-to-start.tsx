"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Car, Home, Heart, Briefcase, Plane, User, ArrowRight, ChevronRight } from "lucide-react";

const options = [
  {
    id: "arac",
    icon: Car,
    label: "Aracımı",
    sub: "Kasko, Trafik, İMM",
    href: "/teklif-al?product=kasko",
    color: "blue",
  },
  {
    id: "ev",
    icon: Home,
    label: "Evimi",
    sub: "Konut, DASK, Eşya",
    href: "/teklif-al?product=konut-sigortasi",
    color: "emerald",
  },
  {
    id: "saglik",
    icon: Heart,
    label: "Sağlığımı",
    sub: "TSS, ÖSS, Ferdi Kaza",
    href: "/teklif-al?product=tamamlayici-saglik",
    color: "rose",
  },
  {
    id: "is",
    icon: Briefcase,
    label: "İşimi",
    sub: "İşyeri, Nakliyat, Sorumluluk",
    href: "/teklif-al?product=isyeri-sigortasi",
    color: "violet",
  },
  {
    id: "seyahat",
    icon: Plane,
    label: "Seyahatimi",
    sub: "Yurt Dışı, Schengen Vize",
    href: "/teklif-al?product=seyahat-saglik",
    color: "sky",
  },
  {
    id: "kendim",
    icon: User,
    label: "Kendimi",
    sub: "Ferdi Kaza, Yaşam",
    href: "/teklif-al?product=ferdi-kaza",
    color: "amber",
  },
];

const colorMap: Record<string, { ring: string; bg: string; icon: string; label: string }> = {
  blue:   { ring: "ring-blue-500",   bg: "bg-blue-600",   icon: "text-blue-600 bg-blue-50",   label: "text-blue-700" },
  emerald:{ ring: "ring-emerald-500",bg: "bg-emerald-600",icon: "text-emerald-600 bg-emerald-50",label: "text-emerald-700" },
  rose:   { ring: "ring-rose-500",   bg: "bg-rose-600",   icon: "text-rose-600 bg-rose-50",   label: "text-rose-700" },
  violet: { ring: "ring-violet-500", bg: "bg-violet-600", icon: "text-violet-600 bg-violet-50",label: "text-violet-700" },
  sky:    { ring: "ring-sky-500",    bg: "bg-sky-600",    icon: "text-sky-600 bg-sky-50",     label: "text-sky-700" },
  amber:  { ring: "ring-amber-500",  bg: "bg-amber-500",  icon: "text-amber-600 bg-amber-50", label: "text-amber-700" },
};

export function WhereToStart() {
  const [selected, setSelected] = useState<string | null>(null);
  const selectedOption = options.find((o) => o.id === selected);

  return (
    <section className="bg-slate-50 py-24 lg:py-32 border-b border-slate-100 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4"
          >
            Kişiselleştirilmiş Güvence
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight"
          >
            Nereden Başlayalım?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-4 text-base text-slate-500"
          >
            Korumak istediğinizi seçin, size özel seçenekleri birlikte değerlendirelim.
          </motion.p>
        </div>

        {/* Selection Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
          {options.map((opt, i) => {
            const Icon = opt.icon;
            const c = colorMap[opt.color];
            const isSelected = selected === opt.id;
            return (
              <motion.button
                key={opt.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                onClick={() => setSelected(isSelected ? null : opt.id)}
                className={`group flex flex-col items-center text-center p-6 rounded-2xl border-2 transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? `${c.ring} ring-2 bg-white border-transparent shadow-lg`
                    : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md"
                }`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 transition-all duration-200 ${
                  isSelected ? `${c.bg} text-white` : `${c.icon}`
                }`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className={`text-sm font-extrabold mb-1 transition-colors ${isSelected ? c.label : "text-slate-800"}`}>
                  {opt.label} korumak istiyorum
                </div>
                <div className="text-[11px] text-slate-400 font-medium">{opt.sub}</div>
              </motion.button>
            );
          })}
        </div>

        {/* CTA after selection */}
        <AnimatePresence>
          {selectedOption && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href={selectedOption.href}
                className={`inline-flex items-center space-x-2 px-8 py-4 rounded-xl ${colorMap[selectedOption.color].bg} text-white font-bold text-sm shadow-lg transition-all hover:-translate-y-0.5`}
              >
                <span>{selectedOption.label} için teklif al</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/sigorta"
                className="inline-flex items-center space-x-1.5 text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors"
              >
                <span>Tüm ürünleri incele</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
          )}
          {!selectedOption && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center"
            >
              <Link
                href="/teklif-al"
                className="inline-flex items-center space-x-2 text-sm font-semibold text-slate-400 hover:text-slate-700 transition-colors"
              >
                <span>Emin değilim, danışman yardımı istiyorum</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
