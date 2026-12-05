"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, ArrowRight, Clock } from "lucide-react";

const guides = [
  {
    slug: "kasko-trafik-farki",
    category: "Oto Sigortası",
    title: "Kasko ile Trafik Sigortası Arasındaki Fark",
    excerpt: "Zorunlu trafik sigortası neleri karşılar, kasko neden gereklidir? İki poliçe arasındaki kritik farkları öğrenin.",
    readTime: "4 dk",
    color: "blue",
  },
  {
    slug: "dask-neleri-karsilar",
    category: "Konut & DASK",
    title: "DASK Neleri Karşılar, Neleri Karşılamaz?",
    excerpt: "Zorunlu deprem sigortasının kapsamı ve sınırları. Konut sigortasıyla farkı ve neden ikisine birden ihtiyaç duyulduğu.",
    readTime: "5 dk",
    color: "emerald",
  },
  {
    slug: "hasar-sonrasi-5-adim",
    category: "Hasar Yönetimi",
    title: "Hasar Sonrası İlk 5 Adım",
    excerpt: "Kaza veya hasar anında doğru adımları atmak tazminat sürecinizi doğrudan etkiler. İşte bilmeniz gerekenler.",
    readTime: "3 dk",
    color: "amber",
  },
  {
    slug: "tss-nasil-calisir",
    category: "Sağlık Sigortası",
    title: "Tamamlayıcı Sağlık Sigortası Nasıl Çalışır?",
    excerpt: "SGK'ya ek olarak özel hastanelerde 0 TL fark ücreti nasıl mümkün olur? TSS'nin avantajları ve vergi indirimi.",
    readTime: "6 dk",
    color: "rose",
  },
];

const colorMap: Record<string, { badge: string; arrow: string }> = {
  blue:   { badge: "bg-blue-50 text-blue-700",   arrow: "text-blue-600" },
  emerald:{ badge: "bg-emerald-50 text-emerald-700", arrow: "text-emerald-600" },
  amber:  { badge: "bg-amber-50 text-amber-700",  arrow: "text-amber-600" },
  rose:   { badge: "bg-rose-50 text-rose-700",    arrow: "text-rose-600" },
};

export function InsuranceGuide() {
  return (
    <section className="bg-slate-50 py-24 lg:py-32 border-b border-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4"
            >
              Sigorta Rehberi
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight"
            >
              Bilgili Karar Verin.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-3 text-base text-slate-500 max-w-lg"
            >
              Sigorta kararlarınızı doğru bilgiyle verin. Uzmanlarımızın hazırladığı rehberler.
            </motion.p>
          </div>
          <Link
            href="/rehber"
            className="inline-flex items-center space-x-2 text-sm font-bold text-blue-600 hover:text-blue-700 group shrink-0"
          >
            <span>Tüm Rehberleri Gör</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {guides.map((guide, i) => {
            const c = colorMap[guide.color];
            return (
              <motion.div
                key={guide.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
              >
                <Link
                  href={`/rehber/${guide.slug}`}
                  className="group flex flex-col h-full bg-white rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-lg p-6 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg ${c.badge}`}>
                      {guide.category}
                    </span>
                    <div className="flex items-center space-x-1 text-[11px] text-slate-400 font-medium">
                      <Clock className="w-3 h-3" />
                      <span>{guide.readTime}</span>
                    </div>
                  </div>

                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center mb-4 group-hover:bg-slate-200 transition-colors">
                    <BookOpen className="w-4 h-4 text-slate-500" />
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 leading-snug mb-3 group-hover:text-slate-700 transition-colors flex-1">
                    {guide.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 mb-5">
                    {guide.excerpt}
                  </p>

                  <div className={`flex items-center space-x-1.5 text-xs font-bold ${c.arrow} mt-auto`}>
                    <span>Okumaya Devam Et</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
