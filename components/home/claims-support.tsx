"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { PhoneCall, FileText, Search, CheckCircle, ArrowRight, Clock } from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";

const steps = [
  {
    num: "01",
    icon: PhoneCall,
    title: "Hasarı Bildirin",
    desc: "7/24 hasar masamızı arayın. Kaza tutanağı ve ilk adımlar için anında rehberlik alın.",
    color: "blue",
  },
  {
    num: "02",
    icon: FileText,
    title: "Dosyanızı Oluşturalım",
    desc: "Gerekli belgeleri birlikte hazırlıyor, sigorta şirketine doğru ve eksiksiz bildirim yapıyoruz.",
    color: "violet",
  },
  {
    num: "03",
    icon: Search,
    title: "Süreci Takip Edelim",
    desc: "Eksper ataması, hasar değerlendirmesi ve tazminat sürecini şirket nezdinde biz yönetiyoruz.",
    color: "amber",
  },
  {
    num: "04",
    icon: CheckCircle,
    title: "Sonuca Ulaşalım",
    desc: "Hak ettiğiniz tazminatın eksiksiz ödenmesi için gerekirse hukuki destek de sağlıyoruz.",
    color: "emerald",
  },
];

const stepColors: Record<string, { bg: string; text: string; border: string }> = {
  blue:    { bg: "bg-blue-50",    text: "text-blue-600",    border: "border-blue-200" },
  violet:  { bg: "bg-violet-50",  text: "text-violet-600",  border: "border-violet-200" },
  amber:   { bg: "bg-amber-50",   text: "text-amber-600",   border: "border-amber-200" },
  emerald: { bg: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-200" },
};

export function ClaimsSupport() {
  const { agency } = useAdminStore();

  return (
    <section className="bg-white py-24 lg:py-32 border-b border-slate-100 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/3 h-full bg-slate-50/50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* LEFT */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[11px] font-bold text-blue-600 uppercase tracking-widest mb-5"
            >
              Hasar Desteği
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-6"
            >
              İhtiyacınız
              <br />Olduğunda
              <br />
              <span className="text-blue-600">Yanınızdayız.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-base text-slate-500 leading-relaxed mb-8 max-w-sm"
            >
              Kaza, hasar veya acil durumda ne yapacağınızı düşünmek zorunda kalmayın. Sürecin her aşamasında size rehberlik ediyoruz.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="space-y-3"
            >
              <a
                href={`tel:${agency.phoneRaw}`}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Hasar Hattı: {agency.phone}</span>
              </a>
              <Link
                href="/iletisim"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition-colors"
              >
                <span>Danışmana Ulaş</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <div className="mt-8 flex items-center space-x-2 text-xs text-slate-500 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>7/24 Kesintisiz Hasar Masası Aktif</span>
            </div>

            {/* Response time badge */}
            <div className="mt-6 inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <Clock className="w-4 h-4 text-blue-500" />
              <div>
                <div className="text-xs font-black text-slate-900">Ort. 18 Gün</div>
                <div className="text-[10px] text-slate-400">Hasar dosyası çözüm süresi</div>
              </div>
            </div>
          </div>

          {/* RIGHT: Steps */}
          <div className="lg:col-span-7 space-y-3">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const c = stepColors[step.color];
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className="group flex items-start space-x-5 p-6 rounded-2xl border border-slate-100 bg-white hover:border-slate-200 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex flex-col items-center shrink-0">
                    <div className={`w-11 h-11 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center transition-all duration-300`}>
                      <Icon className={`w-5 h-5 ${c.text}`} />
                    </div>
                    {i < steps.length - 1 && (
                      <div className="w-px h-5 bg-slate-200 mt-2" />
                    )}
                  </div>
                  <div className="pt-1 flex-1">
                    <div className="flex items-center space-x-2 mb-1.5">
                      <span className={`text-[11px] font-black font-mono ${c.text}`}>{step.num}</span>
                      <h3 className="text-sm font-bold text-slate-900">{step.title}</h3>
                    </div>
                    <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
