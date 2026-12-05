"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Award, Users, Building2, Clock } from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";

const credentials = [
  "T.C. Hazine ve Maliye Bakanlığı A Grubu Lisanslı",
  "TOBB Kayıtlı Yetkili Sigorta Acentesi",
  "6 Anlaşmalı Sigorta Şirketi ile Doğrudan Sözleşme",
  "7/24 Özel Hasar Masası ve Hukuk Danışmanlığı",
];

const stats = [
  { icon: Award,     value: "12+", label: "Yıl" },
  { icon: Users,     value: "5K+", label: "Müşteri" },
  { icon: Building2, value: "6",   label: "Şirket" },
  { icon: Clock,     value: "7/24",label: "Destek" },
];

export function AboutSection() {
  const { about } = useAdminStore();

  return (
    <section id="hakkimizda" className="bg-white py-24 lg:py-32 border-b border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* LEFT — image */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-slate-200 shadow-premium">
              <Image
                src={about.image}
                alt="CMN Global Sigorta Ofis"
                fill
                className="object-cover object-center hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent" />
            </div>

            {/* Stats overlay */}
            <div className="absolute -bottom-5 left-4 right-4 sm:left-6 sm:right-6">
              <div className="grid grid-cols-4 gap-2">
                {stats.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <motion.div
                      key={s.label}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
                      className="bg-white border border-slate-200 rounded-xl p-3 text-center shadow-md"
                    >
                      <Icon className="w-3.5 h-3.5 text-blue-500 mx-auto mb-1" />
                      <div className="text-sm font-black text-slate-900 leading-none">{s.value}</div>
                      <div className="text-[9px] text-slate-400 mt-0.5 font-medium">{s.label}</div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* RIGHT — content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="space-y-6 pt-8 lg:pt-0"
          >
            <div>
              <p className="text-[11px] font-bold text-blue-600 uppercase tracking-widest mb-4">
                {about.badge || "Biz Kimiz?"}
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight mb-4 whitespace-pre-line">
                {about.title || "Sigortada Güven, Bir Poliçeden Fazlasıdır."}
              </h2>
            </div>

            <div className="space-y-3 text-slate-600 text-sm leading-relaxed">
              <p>{about.paragraph1}</p>
              <p>{about.paragraph2}</p>
              {about.paragraph3 && <p>{about.paragraph3}</p>}
            </div>

            <div className="space-y-2.5 pt-1">
              {credentials.map((c, i) => (
                <motion.div
                  key={c}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.07 }}
                  className="flex items-start space-x-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-slate-700">{c}</span>
                </motion.div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/hakkimizda"
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold shadow-md transition-all hover:-translate-y-0.5"
              >
                <span>Hakkımızda</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/iletisim"
                className="inline-flex items-center px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold transition-colors"
              >
                İletişime Geç
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
